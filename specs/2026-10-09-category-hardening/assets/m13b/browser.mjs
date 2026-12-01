// Read-only local browser verification. Native swipe acceptance remains a release check.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const require = createRequire("/private/tmp/agentpm-m12c-browser/package.json");
process.env.PLAYWRIGHT_BROWSERS_PATH = "/private/tmp/agentpm-m12c-browsers";
const engines = require("playwright");
const out = process.argv[2] ?? "/private/tmp/agentpm-m13b/browser";
const base = process.argv[3] ?? "http://127.0.0.1:3305";
const namespace = "/namespaces/e6363bd8-e70c-4c11-928b-ebee22de7ede";
if (!["localhost", "127.0.0.1"].includes(new URL(base).hostname))
  throw Error("Local app only");
mkdirSync(out, { recursive: true });
const report = {
  status: "running",
  scope:
    "Actual local web/API, anonymous read-only. Not native Pixel/iOS swipe acceptance.",
  cases: [],
  failures: [],
};
const save = () =>
  writeFileSync(
    join(out, "report.json"),
    JSON.stringify(report, null, 2) + "\n",
  );
const assert = (ok, text) => {
  if (!ok) throw Error(text);
};
async function ready(p) {
  await p.locator('#catalog-results[aria-busy="false"]').waitFor();
  await p.waitForFunction(() => {
    const params = new URLSearchParams(location.search);
    params.sort();
    return (
      !document.querySelector("#namespace-search")?.disabled &&
      document
        .querySelector("[data-catalog-query]")
        ?.getAttribute("data-catalog-query") === params.toString()
    );
  });
  await p.evaluate(
    () =>
      new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
  );
  // Respect the existing scoped-search limiter while driving controls faster than a person.
  await p.waitForTimeout(Number(process.env.M13B_PACE_MS ?? 250));
}
async function geometry(p) {
  return p.evaluate(() => ({
    y: scrollY,
    header: (
      document.querySelector("body > header") ??
      document.querySelector("header")
    )?.getBoundingClientRect().bottom,
    identity: document
      .querySelector("[data-namespace-identity]")
      ?.getBoundingClientRect().height,
    results: document.getElementById("catalog-results")?.getBoundingClientRect()
      .top,
  }));
}
for (const engine of (
  process.env.M13B_BROWSERS ?? "chromium,firefox,webkit"
).split(",")) {
  const browser = await engines[engine].launch({
    headless: true,
    ...(engine === "chromium" ? { channel: "chrome" } : {}),
  });
  const context = await browser.newContext({
    viewport: { width: 390, height: 900 },
    extraHTTPHeaders: { DNT: "1" },
  });
  await context.route("**/*", (route) =>
    ["GET", "HEAD"].includes(route.request().method())
      ? route.continue()
      : route.abort(),
  );
  await context.addInitScript(() => {
    window.__frames = [];
    window.__record = false;
    function frame() {
      const params = new URLSearchParams(location.search);
      params.sort();
      if (window.__record)
        window.__frames.push({
          url: location.pathname + location.search,
          y: scrollY,
          query: document
            .querySelector("[data-catalog-query]")
            ?.getAttribute("data-catalog-query"),
          ready:
            document
              .getElementById("catalog-results")
              ?.getAttribute("aria-busy") === "false" &&
            document
              .querySelector("[data-catalog-query]")
              ?.getAttribute("data-catalog-query") === params.toString(),
          results: document
            .getElementById("catalog-results")
            ?.getBoundingClientRect().top,
        });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
  const page = await context.newPage();
  const check = async (name, fn) => {
    if (
      process.env.M13B_CASE_PATTERN &&
      !new RegExp(process.env.M13B_CASE_PATTERN).test(name)
    )
      return;
    try {
      const evidence = await fn();
      report.cases.push({ engine, name, status: "pass", evidence });
    } catch (e) {
      report.failures.push({
        engine,
        name,
        error: String(e),
        geometry: await geometry(page).catch(() => null),
        visibleResults: await page
          .locator("#catalog-results")
          .innerText()
          .then((s) => s.slice(0, 1000))
          .catch(() => null),
      });
    }
    save();
  };
  await check(
    "responsive shared catalog, identity and full-width activity",
    async () => {
      const captures = [];
      for (const width of [320, 390, 768, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(base + namespace);
        await ready(page);
        assert(
          (await page.locator("[data-package-kind]").count()) > 0,
          "No public packages",
        );
        assert(
          (await page.getByRole("combobox", { name: "Sort" }).inputValue()) ===
            "Newest",
          "Namespace default sort changed",
        );
        assert(
          (await page
            .getByRole("link", { name: /Manage namespace settings/ })
            .count()) === 0,
          "Anonymous management controls",
        );
        assert(
          (await page
            .getByRole("button", { name: "Pin", exact: true })
            .count()) === 0,
          "Anonymous pin action",
        );
        assert(
          (await page.getByText("Publisher top ↑").count()) === 0,
          "Redundant top action",
        );
        const boxes = await page.evaluate(() => {
          const box = (s) => {
            const r = document.querySelector(s)?.getBoundingClientRect();
            return r && { x: r.x, y: r.y, width: r.width, height: r.height };
          };
          return {
            overflow: document.documentElement.scrollWidth > innerWidth,
            root: box("[data-namespace-detail]"),
            activity: box('[aria-label="Recent activity"]'),
            input: box("#namespace-search"),
            sort: box("#explore-sort"),
          };
        });
        assert(!boxes.overflow, `Horizontal overflow at ${width}`);
        if (boxes.activity)
          assert(
            Math.abs(boxes.activity.width - boxes.root.width) < 2,
            "Activity is constrained to result column",
          );
        if (width < 640) {
          assert(
            boxes.sort.y >= boxes.input.y + boxes.input.height,
            "Mobile fields not stacked",
          );
          assert(
            Math.abs(boxes.sort.width - boxes.input.width) < 2,
            "Mobile fields not full-width",
          );
        }
        if (engine === "chromium")
          await page.screenshot({
            path: join(out, `after-${width}.png`),
            fullPage: true,
          });
        captures.push({ width, ...boxes });
      }
      return captures;
    },
  );
  await page.setViewportSize({ width: 390, height: 900 });
  await check(
    "shared pinned-card layout with varied descriptions and management footer",
    async () => {
      await page.setViewportSize({ width: 1440, height: 1000 });
      await page.goto(base + namespace);
      await ready(page);
      const measurements = await page.evaluate(() => {
        const grid = document.querySelector(
          '[aria-label="Pinned by the publisher"] ul',
        );
        if (!grid?.firstElementChild)
          throw Error("No real shared pinned card to exercise");
        const source = grid.firstElementChild;
        const cards = Array.from({ length: 6 }, (_, i) => {
          const card = source.cloneNode(true);
          const p = card.querySelector("p");
          if (p)
            p.textContent =
              i % 2
                ? "A much longer authored description with different wrapping. ".repeat(
                    30,
                  )
                : "Short description.";
          if (i % 3 === 0)
            card.querySelector('[aria-label="Composed of"]')?.remove();
          const footer = card.lastElementChild;
          const controls = document.createElement("div");
          controls.className = "grid w-full grid-cols-3 gap-1 pt-1";
          for (const label of ["Move up", "Move down", "Remove"]) {
            const button = document.createElement("button");
            button.textContent = label;
            button.className =
              "rounded-md border border-slate-700 px-2 py-1 text-xs";
            controls.append(button);
          }
          footer.append(controls);
          return card;
        });
        grid.replaceChildren(...cards);
        return cards.map((card) => {
          const box = card.getBoundingClientRect(),
            footer = card.lastElementChild.getBoundingClientRect();
          return {
            height: box.height,
            top: box.top,
            footer: footer.top - box.top,
            buttons: card.querySelectorAll("button").length,
          };
        });
      });
      assert(
        Math.max(...measurements.map((m) => m.height)) -
          Math.min(...measurements.map((m) => m.height)) <
          2,
        "Pinned card heights differ",
      );
      assert(
        Math.max(...measurements.map((m) => m.footer)) -
          Math.min(...measurements.map((m) => m.footer)) <
          2,
        "Pinned footer divider heights differ",
      );
      assert(
        measurements.every((m) => m.buttons === 3),
        "Management footer clipped or missing",
      );
      if (engine === "chromium")
        await page.screenshot({
          path: join(out, "synthetic-pin-layout-1440.png"),
          fullPage: false,
        });
      await page.reload();
      await ready(page);
      await page.setViewportSize({ width: 390, height: 900 });
      return {
        scope:
          "Synthetic DOM layout stress on actual shared card markup/CSS; permission and PUT behavior covered by component/API tests",
        measurements,
      };
    },
  );
  await check(
    "group buttons and shared hierarchical multi-select stay scoped",
    async () => {
      await page.goto(base + namespace);
      await ready(page);
      await page
        .getByRole("button", { name: /Components Reusable building blocks/ })
        .click();
      await ready(page);
      let url = new URL(page.url());
      assert(
        url.pathname === namespace &&
          url.searchParams.getAll("kind").length === 6,
        "Group scope or six kinds lost",
      );
      assert(
        (await page
          .getByRole("button", { name: /Components Reusable/ })
          .getAttribute("aria-pressed")) === "true",
        "Group state",
      );
      await page.getByRole("button", { name: "Show filters" }).click();
      await ready(page);
      assert(
        await page
          .getByRole("checkbox", { name: "Components", exact: true })
          .isChecked(),
        "Parent not checked",
      );
      await page.getByRole("checkbox", { name: "Tools", exact: true }).click();
      await ready(page);
      assert(
        await page
          .getByRole("checkbox", { name: "Components", exact: true })
          .evaluate((el) => el.indeterminate),
        "Parent not mixed",
      );
      await page
        .getByRole("checkbox", { name: "Templates", exact: true })
        .click();
      await ready(page);
      url = new URL(page.url());
      assert(
        url.searchParams.getAll("kind").includes("templates"),
        "Multi-kind checkbox lost",
      );
      assert(url.pathname === namespace, "Escaped namespace");
      await page.reload();
      await ready(page);
      assert(
        await page
          .getByRole("checkbox", { name: "Templates", exact: true })
          .isChecked(),
        "Reload lost type",
      );
    },
  );
  await check(
    "facets/chips retain applicability and explicit sort",
    async () => {
      await page.goto(
        base + namespace + "?kind=tools&filters=open&sort=Trending",
      );
      await ready(page);
      await page.getByRole("checkbox", { name: "Python", exact: true }).click();
      await ready(page);
      assert(
        (await page
          .getByRole("button", { name: "Remove Tool runtime: python" })
          .count()) === 1,
        "Missing active facet",
      );
      await page
        .getByRole("button", { name: /Agent Packages Complete agent systems/ })
        .click();
      await ready(page);
      const url = new URL(page.url());
      assert(
        url.searchParams.get("runtime") === "python",
        "Lost retained URL facet",
      );
      assert(
        url.searchParams.get("sort") === "Trending",
        "Lost explicit namespace sort",
      );
      assert(
        (await page
          .getByRole("button", { name: "Remove Tool runtime: python" })
          .count()) === 0,
        "Inapplicable chip",
      );
    },
  );
  await check(
    "query default, immediate sort and scoped empty recovery",
    async () => {
      await page.goto(base + namespace);
      await ready(page);
      const input = page.getByRole("textbox", {
        name: "Search packages in namespace",
      });
      await input.fill("devwork");
      await input.press("Enter");
      await ready(page);
      assert(
        new URL(page.url()).searchParams.get("q") === "devwork",
        "Query missing",
      );
      assert(
        (await page.getByRole("combobox", { name: "Sort" }).inputValue()) ===
          "Relevance",
        "Query default",
      );
      await page
        .getByRole("combobox", { name: "Sort" })
        .selectOption("Most downloaded");
      await ready(page);
      assert(
        new URL(page.url()).searchParams.get("sort") === "Most downloaded",
        "Sort not applied immediately",
      );
      await page.goto(
        base +
          namespace +
          "?q=qqqzzzxxyyvv93847561029384&kind=tools&runtime=python",
      );
      await ready(page);
      const href = await page
        .getByRole("link", { name: "Clear filters", exact: true })
        .getAttribute("href");
      assert(href.startsWith(namespace), "Empty recovery left publisher");
      assert(
        new URL(href, base).searchParams.get("q") ===
          "qqqzzzxxyyvv93847561029384",
        "Recovery lost query",
      );
      await page
        .getByRole("link", { name: "Clear filters", exact: true })
        .click();
      await ready(page);
      assert(new URL(page.url()).pathname === namespace, "Recovery scope");
    },
  );
  await check(
    "mobile dock includes global search row and namespace name returns to top",
    async () => {
      await page.goto(base + namespace);
      await ready(page);
      await page.locator("#catalog-results").scrollIntoViewIfNeeded();
      await page.waitForFunction(
        () =>
          document
            .querySelector("[data-namespace-identity]")
            ?.getAttribute("data-docked") === "true",
      );
      const box = await page.locator("[data-namespace-identity]").boundingBox();
      const g = await geometry(page);
      assert(
        Math.abs(box.y - g.header) < 2,
        "Dock overlaps mobile global header",
      );
      await page.locator('[data-namespace-identity] a[href="#nt"]').click();
      await page.waitForFunction(
        () =>
          document.querySelector("h1")?.getBoundingClientRect().top >=
          (document.querySelector("header")?.getBoundingClientRect().bottom ??
            0),
      );
      await page.waitForFunction(
        () =>
          document
            .querySelector("[data-namespace-identity]")
            ?.getAttribute("data-docked") === "false",
      );
      assert(
        (await page
          .locator("[data-namespace-identity]")
          .getAttribute("data-docked")) === "false",
        "Dock did not reverse",
      );
      return g;
    },
  );
  await check(
    "pagination begins below both sticky surfaces; Back restores reading position",
    async () => {
      await page.goto(base + namespace);
      await ready(page);
      const next = page.getByRole("button", { name: "Next", exact: true });
      if (await next.isVisible()) {
        await next.scrollIntoViewIfNeeded();
        const before = await geometry(page);
        await page.evaluate(() => {
          window.__frames = [];
          window.__record = true;
        });
        await next.click();
        await ready(page);
        const after = await geometry(page);
        assert(
          after.results >= after.header + after.identity - 2 &&
            after.results < after.header + after.identity + 40,
          "Pagination target obscured or far below header",
        );
        const frames = await page.evaluate(() => {
          window.__record = false;
          return window.__frames;
        });
        await page.goBack();
        await ready(page);
        const restored = await geometry(page);
        assert(
          Math.abs(restored.y - before.y) < 3,
          "Pagination Back lost reading position",
        );
        return { before, after, restored, frames };
      }
      throw Error(
        "Real catalog no longer has a second page; fixture coverage required",
      );
    },
  );
  for (let i = 0; i < Number(process.env.M13B_REPEATS ?? 10); i++)
    await check(`repeated exact release Back ${i + 1}`, async () => {
      await page.goto(base + namespace);
      await ready(page);
      const links = page.locator('ul[aria-label="Packages in @zack"] a');
      const link = links.nth(Math.min(7, (await links.count()) - 1));
      await link.scrollIntoViewIfNeeded();
      const before = await geometry(page);
      await link.click();
      await page.waitForURL((url) => !url.pathname.startsWith("/namespaces/"));
      await page.evaluate(() => {
        window.__frames = [];
        window.__record = true;
      });
      await page.goBack();
      await ready(page);
      const after = await geometry(page);
      assert(
        Math.abs(after.y - before.y) < 3,
        "Detail Back lost entry position",
      );
      return {
        before,
        after,
        frames: await page.evaluate(() => {
          window.__record = false;
          return window.__frames;
        }),
      };
    });
  await check(
    "activity exact version links and keyboard reachability",
    async () => {
      await page.goto(base + namespace);
      await ready(page);
      const activity = page.getByRole("region", { name: "Recent activity" });
      const links = activity.locator("a");
      assert(
        (await links.count()) > 0,
        "Activity API has no exact link identities",
      );
      for (const href of await links.evaluateAll((els) =>
        els.map((el) => el.getAttribute("href")),
      ))
        assert(
          /^\/(tools|agents|skills|knowledge|memory|profiles|loops|templates)\/[^/]+\/v[^/]+\/overview$/.test(
            href,
          ),
          "Activity guessed an invalid version route",
        );
      const reached = new Set();
      await page.evaluate(() => {
        document.activeElement?.blur();
        window.scrollTo(0, 0);
      });
      for (let i = 0; i < 80; i++) {
        await page.keyboard.press("Tab");
        reached.add(
          await page.evaluate(
            () =>
              document.activeElement?.id ||
              document.activeElement?.getAttribute("aria-label") ||
              document.activeElement?.textContent?.trim(),
          ),
        );
      }
      assert(
        reached.has("namespace-search") && reached.has("explore-sort"),
        "Keyboard cannot reach catalog controls",
      );
      return { activity_links: await links.count(), reached: reached.size };
    },
  );
  await browser.close();
}
report.status = report.failures.length ? "failed" : "pass";
save();
console.log(
  JSON.stringify({
    status: report.status,
    passed: report.cases.length,
    failures: report.failures,
  }),
);
process.exitCode = report.failures.length ? 1 : 0;
