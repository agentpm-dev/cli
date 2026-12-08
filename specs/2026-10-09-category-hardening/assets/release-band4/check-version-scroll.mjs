// Local real-page checks for both version pickers; no fixture/database writes.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const output = resolve(process.argv[2]);
const baseline = process.env.VERSION_SCROLL_BASELINE === "1";
const engine = process.env.VERSION_SCROLL_ENGINE ?? "chromium";
const require = createRequire("/private/tmp/agentpm-m14b-browser/package.json");
const browser = await require("playwright")[engine].launch({
  ...(engine === "chromium" ? { channel: "chrome" } : {}),
});
const report = {
  status: "running",
  engine,
  browser: browser.version(),
  baseline,
  rows: [],
  scope:
    "Actual local Tool releases and actual header/sticky selectors; unit cases cover all eight kinds.",
};
mkdirSync(output, { recursive: true });
const save = () =>
  writeFileSync(
    resolve(output, "report.json"),
    JSON.stringify(report, null, 2),
  );
try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
    });
    await page.route("**/*", (r) =>
      ["GET", "HEAD"].includes(r.request().method()) ? r.continue() : r.abort(),
    );
    for (const picker of ["primary-tool-version", "compact-tool-version"]) {
      const row = { width, picker };
      report.rows.push(row);
      try {
        const path =
          "/tools/0389c42e-03ad-40df-a651-2063eb3899cb/v2.0.0/overview?inspection=retained";
        await page.goto("http://127.0.0.1:3316" + path);
        await page.waitForFunction(
          () =>
            !!document.documentElement.style.getPropertyValue(
              "--site-header-height",
            ),
        );
        const select = page.locator(`#${picker}`);
        await select.waitFor({ state: "attached" });
        const alternate = await select
          .locator("option")
          .evaluateAll((options) =>
            options.map((o) => o.value).find((v) => v !== "v2.0.0"),
          );
        assert.ok(alternate, "test requires a second actual published release");
        if (picker.startsWith("compact")) {
          await page.evaluate(() => scrollTo(0, 1800));
          await page.waitForFunction(
            () =>
              document
                .querySelector("[data-package-identity]")
                ?.getAttribute("data-docked") === "true",
          );
        }
        await select.selectOption(alternate);
        await page.waitForURL(`**/${alternate}/overview?inspection=retained`);
        await page.locator("main h1").waitFor();
        await page.evaluate(
          () =>
            new Promise((done) =>
              requestAnimationFrame(() => requestAnimationFrame(done)),
            ),
        );
        row.destination =
          new URL(page.url()).pathname + new URL(page.url()).search;
        row.scrollY = await page.evaluate(() => scrollY);
        if (!baseline)
          assert.ok(
            row.scrollY <= 1,
            "explicit version selection must start at page top",
          );
      } catch (error) {
        row.error = error.message;
      }
      save();
    }
    await page.close();
  }
  report.status = baseline
    ? "baseline_captured"
    : report.rows.some((r) => r.error)
      ? "findings"
      : "pass";
  assert.ok(report.rows.every((r) => !r.error));
} finally {
  save();
  await browser.close();
}
