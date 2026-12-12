// Local release-candidate guide supplement; no model/account/publication actions.
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const output = dirname(fileURLToPath(import.meta.url));
const external = createRequire(
  "/private/tmp/agentpm-m14b-browser/package.json",
);
const { chromium } = external("playwright");
const axe = readFileSync(external.resolve("axe-core/axe.min.js"), "utf8");
const base = new URL(process.argv[2] ?? "http://127.0.0.1:3317");
assert.ok(["localhost", "127.0.0.1"].includes(base.hostname));
const browser = await chromium.launch({ channel: "chrome", headless: true });
const results = [];
try {
  for (const width of [1440, 390, 320]) {
    const context = await browser.newContext({
      viewport: { width, height: 1000 },
      permissions: ["clipboard-read", "clipboard-write"],
      reducedMotion: "reduce",
      extraHTTPHeaders: { DNT: "1" },
    });
    await context.route("**/*", (route) =>
      ["GET", "HEAD"].includes(route.request().method())
        ? route.continue()
        : route.abort(),
    );
    const page = await context.newPage();
    for (const slug of [
      "try-an-agent",
      "build-an-agent",
      "start-from-a-template",
    ]) {
      const response = await page.goto(
        new URL(`/docs/latest/getting-started/${slug}`, base).href,
      );
      assert.equal(response.status(), 200);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator("h1").count(), 1);
      assert.ok((await page.locator("main").innerText()).includes("agentpm"));
      if (slug === "build-an-agent") {
        const windows = page.getByRole("button", {
          name: "Windows",
          exact: true,
        });
        await windows.click();
        assert.equal(await windows.getAttribute("aria-pressed"), "true");
      }
      for (const summary of await page
        .locator("main details > summary")
        .all()) {
        await summary.click();
      }
      const geometry = await page.evaluate(() => ({
        width: innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      assert.ok(
        geometry.scrollWidth <= width + 1,
        `${slug}: page overflow at ${width}`,
      );
      await page.addScriptTag({ content: axe });
      const audit = await page.evaluate(() =>
        window.axe.run(document, {
          runOnly: {
            type: "tag",
            values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"],
          },
        }),
      );
      assert.deepEqual(
        audit.violations,
        [],
        `${slug}: accessibility violations`,
      );
      results.push({
        width,
        slug,
        expanded: true,
        geometry,
        axe_violations: 0,
      });
    }
    await context.close();
  }
  const response = await fetch(new URL("/status", base));
  const status = await response.text();
  assert.equal(response.status, 200);
  assert.ok(status.includes("Latest: v0.1.48"));
  writeFileSync(
    resolve(output, "guides-browser.json"),
    JSON.stringify(
      {
        status: "pass",
        scope:
          "Isolated production web build with local Registry selections; not production or participant/model acceptance",
        results,
        status_page_cli: "0.1.48",
      },
      null,
      2,
    ) + "\n",
  );
} finally {
  await browser.close();
}
