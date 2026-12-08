// Local real-page regression: in-content package tab links must not reload.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const output = resolve(process.argv[2]);
const base = new URL("http://127.0.0.1:3316");
const baseline = process.env.CROSS_TAB_BASELINE === "1";
const engine = process.env.CROSS_TAB_ENGINE ?? "chromium";
const require = createRequire("/private/tmp/agentpm-m14b-browser/package.json");
const browser = await require("playwright")[engine].launch({
  ...(engine === "chromium" ? { channel: "chrome" } : {}),
});
const selected = JSON.parse(
  readFileSync(
    "../agentpm/specs/2026-10-09-category-hardening/assets/m14b/selected-packages.json",
    "utf8",
  ),
);
selected.agent = {
  id: "e5ac9c75-3ba3-42fa-b283-03f40136f1ab",
  version: "1.0.0",
};
const route = (kind, prefix, tab = "overview") =>
  `/${prefix}/${selected[kind].id}/v${selected[kind].version}/${tab}`;
const cases = [
  [
    "agent-bindings",
    route("agent", "agents"),
    'a[href$="/bindings"]',
    "#execution",
  ],
  [
    "agent-evidence",
    route("agent", "agents"),
    'a[href$="/security"]',
    "#evidence",
  ],
  [
    "knowledge-evidence",
    route("knowledge", "knowledge"),
    'a[href$="/security"]',
    "#evidence",
  ],
  [
    "memory-contracts",
    route("memory", "memory"),
    'a[href$="/contracts"]',
    "#memory-spaces",
  ],
  [
    "memory-selected-contract",
    route("memory", "memory"),
    'a[href*="/contracts?contract="]',
    "#memory-spaces",
  ],
  [
    "memory-lifecycle",
    route("memory", "memory"),
    'a[href$="/lifecycle"]',
    "#memory-lifecycle",
  ],
  [
    "memory-operation-anchor",
    route("memory", "memory"),
    'a[href*="/lifecycle#"]',
    "#memory-lifecycle",
  ],
  [
    "skill-instructions",
    route("skill", "skills"),
    'a[href$="/manual"]',
    "main",
  ],
  [
    "loop-phase-contracts",
    route("loop", "loops"),
    'a[href$="/phases"]',
    "main",
  ],
  ["loop-phase-anchor", route("loop", "loops"), 'a[href*="/phases#"]', "main"],
  [
    "template-entrypoints",
    route("template", "templates", "readme"),
    'a[href$="/overview#template-entrypoints"]',
    "main",
  ],
];
const report = {
  status: "running",
  engine,
  browser: browser.version(),
  baseline,
  rows: [],
  blocked: [],
  scope:
    "Local anonymous selected-release pages; no native-device or production mutation claim.",
};
mkdirSync(output, { recursive: true });
const save = () =>
  writeFileSync(
    resolve(output, "report.json"),
    JSON.stringify(report, null, 2),
  );
try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
      extraHTTPHeaders: { DNT: "1" },
    });
    await context.route("**/*", (route) => {
      if (["GET", "HEAD"].includes(route.request().method()))
        return route.continue();
      report.blocked.push(route.request().method());
      return route.abort();
    });
    const page = await context.newPage();
    let documentRequests = 0;
    page.on("request", (request) => {
      if (request.isNavigationRequest() && request.frame() === page.mainFrame())
        documentRequests++;
    });
    for (const [name, path, selector, scope] of cases.filter(
      ([n]) =>
        !baseline ||
        ["agent-bindings", "knowledge-evidence", "memory-contracts"].includes(
          n,
        ),
    )) {
      const row = { name, width, path };
      report.rows.push(row);
      try {
        await page.goto(new URL(path, base).href);
        await page.locator("main h1").waitFor();
        await page.waitForFunction(
          () =>
            !!document.documentElement.style.getPropertyValue(
              "--site-header-height",
            ),
        );
        const link = page.locator(scope).locator(selector).first();
        if (["memory-lifecycle", "memory-operation-anchor"].includes(name)) {
          if (!(await page.locator("#memory-lifecycle").count())) {
            row.notEvaluated =
              "Selected local Memory release declares no lifecycle operations; real component link behavior is covered by unit fixtures.";
            save();
            continue;
          }
        }
        await link.scrollIntoViewIfNeeded();
        const destination = new URL(await link.getAttribute("href"), base);
        documentRequests = 0;
        await link.click();
        await page.waitForURL(destination.href);
        await page.waitForFunction(
          () =>
            !!document.documentElement.style.getPropertyValue(
              "--site-header-height",
            ),
        );
        await page
          .locator(
            `#${destination.hash ? decodeURIComponent(destination.hash.slice(1)) : "package-tab-content"}`,
          )
          .waitFor();
        await page.evaluate(
          () =>
            new Promise((done) =>
              requestAnimationFrame(() => requestAnimationFrame(done)),
            ),
        );
        row.destination =
          destination.pathname + destination.search + destination.hash;
        row.documentRequests = documentRequests;
        row.position = await page.evaluate((hash) => {
          const target = document.getElementById(
            hash ? decodeURIComponent(hash.slice(1)) : "package-tab-content",
          );
          return {
            top: target.getBoundingClientRect().top,
            offset: parseFloat(getComputedStyle(target).scrollMarginTop),
            scrollY,
            scrollWidth: document.documentElement.scrollWidth,
            disclosuresOpen: [
              ...(function* () {
                for (let e = target; e; e = e.parentElement)
                  if (e.tagName === "DETAILS") yield e.open;
              })(),
            ].every(Boolean),
          };
        }, destination.hash);
        if (!baseline) {
          assert.equal(
            row.documentRequests,
            0,
            "cross-tab content link must use client navigation",
          );
          assert.ok(
            Math.abs(row.position.top - row.position.offset) <= 2,
            "destination must align at its sticky offset",
          );
          assert.ok(
            row.position.disclosuresOpen,
            "explicit anchors reveal disclosures",
          );
          assert.ok(row.position.scrollWidth <= width + 1);
        }
      } catch (error) {
        row.error = error.message;
      }
      save();
      await page.waitForTimeout(500);
    }
    await context.close();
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
