// Actual local production build; browser Back is not a real-device swipe.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const require = createRequire("/private/tmp/agentpm-m12c-browser/package.json");
process.env.PLAYWRIGHT_BROWSERS_PATH = "/private/tmp/agentpm-m12c-browsers";
const engines = require("playwright");
const output = process.argv[2] ?? "/private/tmp/agentpm-m13a/browser";
const base = process.argv[3] ?? "http://localhost:3305";
if (!["localhost", "127.0.0.1"].includes(new URL(base).hostname))
  throw Error("Local app only");
mkdirSync(output, { recursive: true });
const components =
  "/explore?kind=tools&kind=skills&kind=knowledge&kind=memory&kind=profiles&kind=loops";
const report = {
  status: "incomplete",
  scope:
    "Actual local production build, anonymous read-only UI. Automated Back is not Pixel/iOS swipe acceptance.",
  cases: [],
  failures: [],
};
const save = () =>
  writeFileSync(
    join(output, "report.json"),
    JSON.stringify(report, null, 2) + "\n",
  );
const assert = (v, message) => {
  if (!v) throw Error(message);
};
async function ready(p) {
  await p.locator('#catalog-results[aria-busy="false"]').waitFor();
  await p.waitForFunction(() => !document.querySelector("#search")?.disabled);
}
async function stable(p) {
  await p.evaluate(
    () =>
      new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
  );
}
async function record(p) {
  await p.evaluate(() => {
    window.__frames = [];
    window.__record = true;
  });
}
async function frames(p) {
  await p.waitForTimeout(180);
  return p.evaluate(() => {
    window.__record = false;
    return window.__frames;
  });
}
const init = () => {
  window.__frames = [];
  window.__record = false;
  function frame() {
    const root = document.querySelector("#catalog-results"),
      input = document.querySelector("#search");
    if (window.__record)
      window.__frames.push({
        url: location.pathname + location.search,
        y: scrollY,
        ready: root?.getAttribute("aria-busy") === "false" && !input?.disabled,
        root: root?.getBoundingClientRect().top,
        header: parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--site-header-height",
          ),
        ),
      });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
};
for (const name of (
  process.env.M13A_BROWSERS ?? "chromium,firefox,webkit"
).split(",")) {
  const browser = await engines[name].launch(
    name === "chromium" ? { channel: "chrome" } : {},
  );
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
    extraHTTPHeaders: { DNT: "1" },
  });
  await ctx.addInitScript(init);
  await ctx.route("**/*", (route) =>
    ["GET", "HEAD"].includes(route.request().method())
      ? route.continue()
      : route.abort(),
  );
  const page = await ctx.newPage();
  async function check(label, fn) {
    if (
      process.env.M13A_CASE_PATTERN &&
      !new RegExp(process.env.M13A_CASE_PATTERN).test(label)
    )
      return;
    try {
      const evidence = await fn();
      report.cases.push({ browser: name, label, status: "pass", ...evidence });
    } catch (e) {
      report.failures.push({
        browser: name,
        label,
        error: String(e).slice(0, 300),
      });
      await page
        .screenshot({
          path: join(output, `${name}-${report.failures.length}-failure.png`),
          fullPage: true,
        })
        .catch(() => {});
    }
    save();
  }
  try {
    if (name === "chromium")
      for (const width of [320, 390, 768, 1440])
        for (const [label, path] of [
          ["browse", "/explore"],
          ["query", "/explore?q=zack"],
          ["components", components],
          ["agents", "/explore?type=agents"],
          ["templates", "/explore?type=templates"],
        ]) {
          await check(`${width}-${label}`, async () => {
            await page.setViewportSize({ width, height: 900 });
            await page.goto(base + path, { waitUntil: "networkidle" });
            await ready(page);
            const count = await page.locator("[data-package-kind]").count();
            assert(count > 0, "populated public results");
            assert(
              await page.evaluate(
                () => document.documentElement.scrollWidth <= innerWidth + 1,
              ),
              "body overflow",
            );
            assert(
              await page
                .locator("[data-package-kind] a")
                .evaluateAll((es) =>
                  es.every((e) => e.scrollWidth <= e.clientWidth + 1),
                ),
              "clipped package name",
            );
            await page.screenshot({
              path: join(output, `${width}-${label}.png`),
              fullPage: true,
            });
            return {
              width,
              rows: count,
              summary: await page.locator('[aria-live="polite"]').innerText(),
            };
          });
        }
    await page.setViewportSize({ width: 390, height: 844 });
    for (const [label, selector, kind] of [
      ["landing-agents", 'a[href="/explore?type=agents"]', "agent"],
      [
        "landing-components",
        'a[href*="/explore?kind=tools&kind=skills"]',
        null,
      ],
      ["landing-templates", 'a[href="/explore?type=templates"]', "template"],
    ])
      await check(label, async () => {
        await page.goto(base, { waitUntil: "networkidle" });
        await page.locator(selector).first().click();
        await ready(page);
        const kinds = await page
          .locator("[data-package-kind]")
          .evaluateAll((es) => [
            ...new Set(es.map((e) => e.dataset.packageKind)),
          ]);
        assert(kinds.length > 0, "empty group journey");
        assert(
          kind
            ? kinds.every((k) => k === kind)
            : kinds.every((k) =>
                [
                  "tool",
                  "skill",
                  "knowledge",
                  "memory",
                  "profile",
                  "loop",
                ].includes(k),
              ),
          "wrong group",
        );
        assert(
          ["Trending", "Newest"].includes(
            await page.getByLabel("Sort").inputValue(),
          ),
          "no-query default sort",
        );
        assert(
          (await page
            .getByRole("option", { name: "Sort: Trending", exact: true })
            .count()) === 1,
          "Trending option missing",
        );
        assert(
          (await page
            .getByRole("option", { name: /Recently published/ })
            .count()) === 0,
          "invented sort option",
        );
        await page.reload({ waitUntil: "networkidle" });
        await ready(page);
        assert(
          (await page.locator("[data-package-kind]").count()) > 0,
          "reload lost results",
        );
        return { kinds };
      });
    await check("group-shortcuts-filter-context", async () => {
      await page.goto(base + "/explore", { waitUntil: "networkidle" });
      await ready(page);
      await page
        .getByRole("group", { name: "Browse by artifact group" })
        .getByRole("button", { name: /Components/ })
        .click();
      await ready(page);
      await page.getByRole("button", { name: "Show filters" }).click();
      await ready(page);
      assert(
        await page
          .getByRole("checkbox", { name: "Components", exact: true })
          .isChecked(),
        "shortcut not real filters",
      );
      await page
        .getByRole("checkbox", { name: "Tools", exact: true })
        .first()
        .click();
      await page.waitForURL(
        (u) => !u.searchParams.getAll("kind").includes("tools"),
      );
      await ready(page);
      assert(
        !(await page
          .getByRole("checkbox", { name: "Components", exact: true })
          .isChecked()),
        "parent not synced",
      );
      assert(
        !(await page
          .locator('[aria-live="polite"] h2')
          .innerText()
          .then((t) => t === "Reusable Components")),
        "context stale",
      );
      return { url: new URL(page.url()).search };
    });
    await check("filter-disclosure-chevron", async () => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(base + "/explore", { waitUntil: "networkidle" });
      await ready(page);
      const summary = page
          .locator("summary")
          .filter({ hasText: "Tool runtime" }),
        arrow = summary.locator('span[aria-hidden="true"]');
      const before = await arrow.evaluate((e) => getComputedStyle(e).transform);
      await summary.click();
      await stable(page);
      const after = await arrow.evaluate((e) => getComputedStyle(e).transform);
      assert(before !== after, "chevron unchanged");
      return { before, after };
    });
    await check("query-and-sort", async () => {
      await page.goto(base + "/explore?type=agents", {
        waitUntil: "networkidle",
      });
      await ready(page);
      await page.getByLabel("Sort").selectOption("Trending");
      await ready(page);
      assert(
        new URL(page.url()).searchParams.get("sort") === "Trending",
        "explicit Trending was replaced",
      );
      assert(
        (await page.getByLabel("Sort").inputValue()) === "Trending",
        "explicit Trending selection not retained",
      );
      await page.goto(base + "/explore", { waitUntil: "networkidle" });
      await ready(page);
      await page.getByLabel("search", { exact: true }).fill("summarize");
      await page.getByLabel("search", { exact: true }).press("Enter");
      await ready(page);
      assert(
        (await page.getByLabel("Sort").inputValue()) === "Relevance",
        "new query lost relevance default",
      );
      await page.getByLabel("Sort").selectOption("Newest");
      await ready(page);
      assert(
        new URL(page.url()).searchParams.get("sort") === "Newest",
        "sort not applied",
      );
      return {};
    });
    await check("no-results-clear", async () => {
      await page.goto(
        base + "/explore?q=m13a-no-such-package-xyz&kind=tools&runtime=python",
        { waitUntil: "networkidle" },
      );
      await ready(page);
      assert(
        (await page
          .getByRole("link", { name: "Clear filters", exact: true })
          .count()) === 1,
        "missing clear filters",
      );
      assert(
        (await page
          .getByRole("link", { name: "Browse Templates", exact: true })
          .count()) === 1,
        "missing Template path",
      );
      return {};
    });
    for (const width of [390, 1440])
      for (const origin of ["/", "/pricing"])
        await check(
          `global-query-reset-${width}-${origin === "/" ? "home" : "pricing"}`,
          async () => {
            await page.setViewportSize({ width, height: 900 });
            await page.goto(base + origin, { waitUntil: "networkidle" });
            const label =
              width < 1024 ? "Global search (mobile)" : "Global search";
            await page.getByLabel(label, { exact: true }).fill("zack");
            await page.getByLabel(label, { exact: true }).press("Enter");
            await page.waitForURL((u) => u.pathname === "/explore");
            await ready(page);
            assert(
              (await page
                .getByLabel("search", { exact: true })
                .inputValue()) === "zack",
              "Explore lost query",
            );
            await record(page);
            if (origin === "/")
              await page
                .getByRole("link", { name: "AgentPM home", exact: true })
                .click();
            else
              await page
                .getByRole("navigation", { name: "Primary", exact: true })
                .getByRole("link", { name: "Pricing", exact: true })
                .click();
            await page.waitForURL((u) => u.pathname === origin);
            await page.getByLabel(label, { exact: true }).waitFor();
            assert(
              (await page.getByLabel(label, { exact: true }).inputValue()) ===
                "",
              "header query retained",
            );
            return { width, origin };
          },
        );
    await check("template-facet-preserves-namespaces", async () => {
      await page.goto(
        base +
          "/explore?q=zack&kind=templates&kind=namespaces&sort=Relevance&filters=open",
        { waitUntil: "networkidle" },
      );
      await ready(page);
      const namespaceLinks = page.locator(
        'ul[aria-label="Registry results"] a[href^="/namespaces/"]',
      );
      const before = await namespaceLinks.count();
      assert(before > 0, "expected public Namespace fixture");
      await page
        .locator("summary")
        .filter({ hasText: /^.*Template/ })
        .click();
      await page
        .getByRole("checkbox", { name: "agentpm run", exact: true })
        .click();
      await page.waitForURL(
        (u) => u.searchParams.get("surface") === "agentpm-run",
      );
      await ready(page);
      const after = await namespaceLinks.count();
      assert(after === before, "Template facet removed Namespace results");
      return { before, after };
    });
    await check("retained-facet-pill-visibility", async () => {
      await page.goto(
        base + "/explore?type=agents&runtime=python&includes=skills",
        { waitUntil: "networkidle" },
      );
      await ready(page);
      assert(
        new URL(page.url()).searchParams.get("runtime") === "python",
        "URL facet removed",
      );
      assert(
        (await page
          .getByRole("button", {
            name: "Remove Tool runtime: python",
            exact: true,
          })
          .count()) === 0,
        "inactive Tool pill shown",
      );
      assert(
        (await page
          .getByRole("button", { name: "Remove Includes: skills", exact: true })
          .count()) === 1,
        "active Agent pill hidden",
      );
      await page.goto(
        base + "/explore?type=tools&runtime=python&includes=skills",
        { waitUntil: "networkidle" },
      );
      await ready(page);
      assert(
        (await page
          .getByRole("button", {
            name: "Remove Tool runtime: python",
            exact: true,
          })
          .count()) === 1,
        "retained Tool pill did not return",
      );
      return {};
    });
    await page.setViewportSize({ width: 390, height: 844 });
    for (const group of (process.env.M13A_REPEAT_GROUPS ?? "components").split(
      ",",
    ))
      for (let attempt = 1; attempt <= 10; attempt++)
        await check(`repeat-back-${group}-${attempt}`, async () => {
          const listing =
            group === "components" ? components : `/explore?type=${group}`;
          await page.goto(base + listing, { waitUntil: "networkidle" });
          await ready(page);
          const rowLinks = page.locator("[data-package-kind] a");
          const link = rowLinks.nth(Math.min(7, (await rowLinks.count()) - 1));
          await link.scrollIntoViewIfNeeded();
          await stable(page);
          const expected = await page.evaluate(() => scrollY),
            source = new URL(page.url()).pathname + new URL(page.url()).search;
          await link.click();
          await page.locator("[data-package-detail]").waitFor();
          await stable(page);
          await record(page);
          await page.goBack({ waitUntil: "commit" });
          await ready(page);
          const trace = await frames(page),
            visible = trace.filter((f) => f.url === source && f.ready);
          assert(visible.length > 0, "no first-paint frames");
          assert(
            visible.every((f) => Math.abs(f.y - expected) <= 8),
            "reading restoration moved after/before first paint",
          );
          return {
            expected,
            first: visible[0],
            last: visible.at(-1),
            frames: trace,
          };
        });
    await check("pagination-results-start-and-back", async () => {
      await page.goto(base + components, { waitUntil: "networkidle" });
      await ready(page);
      const next = page.getByRole("button", { name: "Next", exact: true });
      await next.scrollIntoViewIfNeeded();
      await stable(page);
      const oldY = await page.evaluate(() => scrollY);
      await record(page);
      await next.click();
      await page.waitForFunction(() =>
        new URL(location.href).searchParams.has("cursor"),
      );
      await ready(page);
      const trace = await frames(page),
        visible = trace.filter((f) => f.ready && f.url.includes("cursor="));
      assert(visible.length > 0, "no pagination frames");
      assert(
        visible.every((f) => Math.abs(f.root - (f.header + 16)) <= 8),
        "pagination did not align first paint",
      );
      await record(page);
      await page.goBack({ waitUntil: "commit" });
      await ready(page);
      const back = await frames(page),
        shown = back.filter((f) => f.ready && !f.url.includes("cursor="));
      assert(
        shown.length > 0 && shown.every((f) => Math.abs(f.y - oldY) <= 8),
        "pagination Back lost reading position",
      );
      return { oldY, frames: trace, back };
    });
  } finally {
    await ctx.close();
    await browser.close();
  }
}
report.status = report.failures.length ? "fail" : "pass";
save();
console.log(
  JSON.stringify({
    status: report.status,
    cases: report.cases.length,
    failures: report.failures,
  }),
);
if (report.failures.length) process.exitCode = 1;
