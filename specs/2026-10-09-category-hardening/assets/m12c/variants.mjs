// Read-only, real-route production-build checks, separate from identical cycles.
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";
const directory = process.argv[2];
const base = new URL(process.argv[3] ?? "http://localhost:3305");
if (!directory || !["localhost", "127.0.0.1", "[::1]"].includes(base.hostname))
  throw Error("Local output directory and app URL required");
process.env.PLAYWRIGHT_BROWSERS_PATH ??= "/private/tmp/agentpm-m12c-browsers";
const require = createRequire(
  resolve(
    process.env.M12C_PLAYWRIGHT_ROOT ??
      "/private/tmp/agentpm-m12c-browser/package.json",
  ),
);
const browsers = require("playwright");
const routes = {
  agents: "/agents/e5ac9c75-3ba3-42fa-b283-03f40136f1ab/v1.0.0/overview",
  tools: "/tools/0389c42e-03ad-40df-a651-2063eb3899cb/v2.0.0/overview",
  skills: "/skills/aa08107e-61c4-4902-a3a9-bbccf4e38e4d/v1.0.0/overview",
  knowledge: "/knowledge/9172bbc6-fbce-402c-8661-5cb928083aa9/v1.0.0/overview",
  memory: "/memory/e6e4ced0-b558-48ca-88fb-8ae33f84e9be/v1.0.0/overview",
  profiles: "/profiles/77752e3d-5c08-4789-b844-36528aeb8f73/v1.0.0/overview",
  loops: "/loops/c5b5c822-e301-4d33-8003-f8a028e49983/v1.0.0/overview",
  templates: "/templates/b9f06ff5-7dda-4add-be2e-d05d1069c213/v0.1.0/overview",
};
mkdirSync(directory, { recursive: true });
class PlatformReloadLimitation extends Error {}
const report = {
  status: "incomplete",
  build: JSON.parse(
    readFileSync(new URL("./build.json", import.meta.url), "utf8"),
  ),
  results: [],
  failures: [],
  known_platform_limitations: [],
  limitations: [
    "Scripted browser actions, not native device gestures",
    "No authenticated account writes; signed-in account forms and native bfcache acceptance remain manual",
  ],
};
const save = () =>
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(report, null, 2) + "\n",
  );
const assert = (condition, message) => {
  if (!condition) throw Error(message);
};
for (const name of (
  process.env.M12C_BROWSERS ?? "chromium,firefox,webkit"
).split(",")) {
  const browser = await browsers[name].launch(
    name === "chromium" ? { channel: "chrome" } : {},
  );
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
    recordVideo: {
      dir: join(directory, "video"),
      size: { width: 1440, height: 900 },
    },
  });
  let delay = false;
  let delayedRequests = 0;
  if (!process.env.M12C_NORMAL_NETWORK)
    await context.route("**/*", async (route) => {
      const request = route.request();
      if (!["GET", "HEAD"].includes(request.method())) return route.abort();
      if (
        delay &&
        request.url().startsWith(base.origin) &&
        (["font", "image"].includes(request.resourceType()) ||
          request.headers().rsc === "1")
      ) {
        delayedRequests++;
        await new Promise((r) => setTimeout(r, 250));
      }
      return route.continue();
    });
  await context.addInitScript(() => {
    Object.defineProperty(navigator, "doNotTrack", {
      value: "1",
      configurable: true,
    });
    window.__events = [];
    window.__frames = [];
    window.__record = false;
    window.navigation?.addEventListener("navigate", (e) => {
      if (window.__record)
        window.__events.push({
          type: "navigate-api",
          navigationType: e.navigationType,
          destination: e.destination.url,
          sameDocument: e.destination.sameDocument,
          canIntercept: e.canIntercept,
        });
    });
    window.__persisted = false;
    addEventListener("pageshow", (e) => (window.__persisted = e.persisted));
    for (const type of ["keydown", "input", "change", "submit"])
      document.addEventListener(
        type,
        (event) => {
          if (window.__record) {
            const field = document.querySelector("input#search");
            window.__events.push({
              type,
              key: event.key,
              target: event.target.tagName,
              readyState: document.readyState,
              value: field?.value,
              controlledValue:
                field?.[
                  Object.keys(field).find((k) => k.startsWith("__reactProps$"))
                ]?.value,
              disabled: field?.disabled,
            });
          }
        },
        true,
      );
    const scroll = window.scrollTo.bind(window);
    window.scrollTo = (...args) => {
      if (window.__record)
        window.__events.push({
          type: "application-scrollTo",
          args,
          t: performance.now(),
          stack: new Error().stack,
        });
      return scroll(...args);
    };
    const into = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function (...args) {
      if (window.__record)
        window.__events.push({
          type: "application-scrollIntoView",
          id: this.id,
          args,
          t: performance.now(),
          stack: new Error().stack,
        });
      return into.apply(this, args);
    };
    for (const type of [
      "scroll",
      "popstate",
      "pageshow",
      "pagehide",
      "hashchange",
    ])
      addEventListener(type, (e) => {
        if (window.__record)
          window.__events.push({
            type,
            t: performance.now(),
            y: scrollY,
            url: location.href,
            modernEntryKeyAvailable: !!window.navigation?.currentEntry?.key,
            ownFallbackIdPresent: !!history.state?.__agentpmScrollEntry,
            persisted: e.persisted ?? null,
          });
      });
    try {
      new PerformanceObserver((list) => {
        if (window.__record)
          for (const e of list.getEntries())
            window.__events.push({
              type: "layout-shift",
              t: e.startTime,
              value: e.value,
            });
      }).observe({ type: "layout-shift", buffered: true });
    } catch {}
    function frame(t) {
      if (window.__record)
        window.__frames.push({
          t,
          y: scrollY,
          url: location.pathname + location.search + location.hash,
          detail: !!document.querySelector("[data-package-detail]"),
          height: document.documentElement.scrollHeight,
        });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
  const page = await context.newPage();
  const appWrites = [];
  page.on("request", (request) => {
    if (
      request.url().startsWith(base.origin) &&
      !["GET", "HEAD"].includes(request.method())
    )
      appWrites.push({
        method: request.method(),
        path: new URL(request.url()).pathname,
      });
  });
  page.on("pageerror", (error) => {
    page
      .evaluate(
        (message) => window.__events?.push({ type: "pageerror", message }),
        error.message,
      )
      .catch(() => {});
  });
  page.on("request", (request) => {
    if (
      request.url().startsWith(base.origin) &&
      request.url().includes("/explore?") &&
      request.headers().rsc === "1"
    )
      page
        .evaluate(
          (url) => window.__events?.push({ type: "route-request", url }),
          request.url(),
        )
        .catch(() => {});
  });
  for (const type of ["requestfinished", "requestfailed"])
    page.on(type, (request) => {
      if (
        request.url().startsWith(base.origin) &&
        request.url().includes("/explore?") &&
        request.headers().rsc === "1"
      )
        page
          .evaluate((value) => window.__events?.push(value), {
            type,
            url: request.url(),
            failure: request.failure()?.errorText,
          })
          .catch(() => {});
    });
  page.on("response", (response) => {
    if (
      response.url().startsWith(base.origin) &&
      response.url().includes("/explore?") &&
      response.request().headers().rsc === "1"
    )
      page
        .evaluate((value) => window.__events?.push(value), {
          type: "route-response",
          url: response.url(),
          status: response.status(),
          contentType: response.headers()["content-type"],
        })
        .catch(() => {});
  });

  const ready = async (path, selector = "main h1") => {
    await page.goto(new URL(path, base).href, { waitUntil: "commit" });
    await page.waitForSelector(selector);
    await page.waitForFunction(
      () =>
        !!document.documentElement.style.getPropertyValue(
          "--site-header-height",
        ),
    );
  };
  const activate = async (selector) =>
    page
      .locator(selector)
      .first()
      .evaluate((el) => el.click());
  const record = async () =>
    page.evaluate(() => {
      window.__frames = [];
      window.__events = [];
      window.__record = true;
    });
  const check = async (label, fn) => {
    if (
      process.env.M12C_LABELS &&
      !process.env.M12C_LABELS.split(",").includes(label)
    )
      return;
    let result = {
      browser: name,
      label,
      network: process.env.M12C_NORMAL_NETWORK
        ? "normal-cache-and-SDK-initialization"
        : "intercepted-GET-HEAD-only",
    };
    try {
      Object.assign(result, await fn(), { status: "pass" });
      assert(
        appWrites.length === 0,
        "Read-only UI unexpectedly sent an application write request",
      );
    } catch (error) {
      result.status =
        error instanceof PlatformReloadLimitation
          ? "known_platform_limitation"
          : "failed";
      result.error = String(error);
      const item = { browser: name, label, error: String(error) };
      if (error instanceof PlatformReloadLimitation)
        report.known_platform_limitations.push(item);
      else report.failures.push(item);
      await page
        .screenshot({
          path: join(
            directory,
            `${name}-${label.replace(/[^a-z0-9-]/gi, "-")}.png`,
          ),
          timeout: 5000,
        })
        .catch(() => {});
    }
    Object.assign(
      result,
      await page
        .evaluate(() => ({
          url: location.href,
          modernEntryKeyAvailable: !!window.navigation?.currentEntry?.key,
          ownFallbackIdPresent: !!history.state?.__agentpmScrollEntry,
          y: scrollY,
          frames: window.__frames,
          events: window.__events,
          search: (() => {
            const input = document.querySelector("input#search");
            if (!input) return null;
            return {
              value: input.value,
              disabled: input.disabled,
              controlledValue:
                input[
                  Object.keys(input).find((k) => k.startsWith("__reactProps$"))
                ]?.value,
            };
          })(),
        }))
        .catch(() => ({})),
    );
    report.results.push(result);
    save();
  };
  const tabAlignment = async () => {
    await page.waitForTimeout(150);
    const geometry = await page.evaluate(() => ({
      top: document
        .getElementById("package-tab-content")
        .getBoundingClientRect().top,
      bottom: document
        .querySelector("[data-package-tabs]")
        .getBoundingClientRect().bottom,
      focus: document.activeElement?.tagName,
    }));
    assert(
      geometry.top >= geometry.bottom - 2 &&
        geometry.top <= geometry.bottom + 32,
      `Tab not below sticky surfaces: ${JSON.stringify(geometry)}`,
    );
    return geometry;
  };
  try {
    for (const width of process.env.M12C_SKIP_TABS ? [] : [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const [kind, path] of Object.entries(routes))
        await check(`tabs-${kind}-${width}`, async () => {
          await ready(path, "#package-tab-content");
          const second = page.locator("[data-package-tabs] a").nth(1);
          const destination = await second.getAttribute("href");
          await page.evaluate(() => scrollTo(0, 550));
          await page.waitForTimeout(80);
          const expected = await page.evaluate(() => scrollY);
          await record();
          await second.evaluate((el) => el.click());
          await page.waitForURL((u) => u.pathname === destination, {
            waitUntil: "commit",
          });
          await page.waitForSelector(
            '[data-package-tabs] a[aria-current="page"]',
          );
          const first = await tabAlignment();
          const count = await page.evaluate(() => history.length);
          await page.evaluate(() => scrollBy(0, 180));
          await activate('[data-package-tabs] a[aria-current="page"]');
          const repeated = await tabAlignment();
          assert(
            (await page.evaluate(() => history.length)) === count,
            "Active tab created another history entry",
          );
          await page.goBack({ waitUntil: "commit" });
          await page.waitForURL((u) => u.pathname === path, {
            waitUntil: "commit",
          });
          await page.waitForTimeout(180);
          assert(
            Math.abs((await page.evaluate(() => scrollY)) - expected) <= 3,
            "Tab Back did not restore reading position",
          );
          return { first, repeated, expected };
        });
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await check("old-fragment-reading-return", async () => {
      await ready(routes.tools + "#source", "#source");
      await page.waitForTimeout(200);
      await page.evaluate(() => scrollTo(0, 650));
      await page.waitForTimeout(80);
      const expected = await page.evaluate(() => scrollY);
      await record();
      await activate('header a[href="/"]');
      await page.waitForURL((u) => u.pathname === "/", { waitUntil: "commit" });
      await page.waitForSelector("#home-discovery-heading");
      await page.goBack({ waitUntil: "commit" });
      await page.waitForSelector("#source");
      await page.waitForTimeout(250);
      assert(
        Math.abs((await page.evaluate(() => scrollY)) - expected) <= 3,
        "Historic hash overrode saved reading position",
      );
      return { expected };
    });
    if (process.env.M12C_ONLY_HASH) continue;
    await check("hard-load-apds-anchor", async () => {
      await ready("/standards/agentpm/1.0.0#apds-id-001", "#apds-id-001");
      await page.waitForTimeout(300);
      const geometry = await page.evaluate(() => ({
        top: document.getElementById("apds-id-001").getBoundingClientRect().top,
        header: document.querySelector("header").getBoundingClientRect().bottom,
      }));
      assert(
        geometry.top >= geometry.header && geometry.top <= geometry.header + 40,
        JSON.stringify(geometry),
      );
      return geometry;
    });
    await check("docs-anchor-and-native-reload", async () => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await ready("/docs/v0.1/getting-started/quickstart", "#doc-article");
      const heading = page.locator("#doc-article h2[id]").first();
      const id = await heading.getAttribute("id");
      assert(id, "No documentation anchor");
      const link = page.locator(`aside a[href="#${id}"]`).first();
      await link.click();
      await page.waitForTimeout(150);
      const expected = await page.evaluate(() => scrollY);
      await page.reload({ waitUntil: "load" });
      await page.waitForSelector("#doc-article");
      await page.waitForTimeout(300);
      const after = await page.evaluate(() => scrollY);
      const controls = readFileSync(
        new URL("./diagnostics/static-reload.jsonl", import.meta.url),
        "utf8",
      )
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line));
      const baseline = controls.find(
        (row) => row.browser === name && row.version === browser.version(),
      );
      if (
        name === "webkit" &&
        expected > 0 &&
        after === 0 &&
        baseline?.before > 0 &&
        baseline?.after === 0 &&
        baseline?.mode === "auto"
      )
        throw new PlatformReloadLimitation(
          "WebKit " +
            browser.version() +
            " also reloads a script-free native anchor at zero; see diagnostics/static-reload.jsonl. Native Safari acceptance remains open.",
        );
      assert(Math.abs(after - expected) <= 3, "Reload did not retain anchor");
      return { id, expected };
    });
    await check("explore-query-and-history", async () => {
      await page.setViewportSize({ width: 390, height: 844 });
      await ready("/explore?q=zack");
      await page.evaluate(() => scrollTo(0, 450));
      const input = page.getByLabel("search", { exact: true });
      await page.waitForFunction(() =>
        Object.hasOwn(document.querySelector("input#search"), "value"),
      );
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      );
      await page.waitForTimeout(150);
      await input.fill("m5b");
      await page.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(resolve)),
      );
      assert(
        (await input.inputValue()) === "m5b",
        "Query was overwritten before submission; hydration precondition failed",
      );
      await record();

      await input.press("Enter");
      await page.waitForURL((u) => u.searchParams.get("q") === "m5b", {
        waitUntil: "commit",
      });
      await page.waitForFunction(
        () => document.querySelector("input#search")?.disabled === false,
      );
      await page.waitForTimeout(200);
      assert(
        (await page.evaluate(() => scrollY)) <= 2,
        "New query inherited catalog position",
      );
      return { query: new URL(page.url()).search };
    });
    await check("namespace-detail-back", async () => {
      await ready("/namespaces/e6363bd8-e70c-4c11-928b-ebee22de7ede");
      const selector = 'main a[href^="/tools/"]';
      await page.waitForSelector(selector);
      await page
        .locator(selector)
        .first()
        .evaluate((el) =>
          scrollTo(0, scrollY + el.getBoundingClientRect().top - 250),
        );
      await page.waitForTimeout(80);
      const expected = await page.evaluate(() => scrollY);
      await record();
      await activate(selector);
      await page.waitForSelector("[data-package-detail]");
      await page.waitForTimeout(150);
      assert(
        (await page.evaluate(() => scrollY)) <= 2,
        "Namespace link inherited offset",
      );
      await page.goBack({ waitUntil: "commit" });
      await page.waitForSelector(selector);
      await page.waitForTimeout(200);
      assert(
        Math.abs((await page.evaluate(() => scrollY)) - expected) <= 3,
        "Namespace Back lost position",
      );
      return { expected };
    });
    await check("slow-route-source-scroll", async () => {
      delay = true;
      const delayedBefore = delayedRequests;
      await ready("/");
      const selector =
        'section:has(#home-discovery-heading) a[href^="/tools/"]';
      await page.waitForSelector(selector);
      await page
        .locator(selector)
        .first()
        .evaluate((el) =>
          scrollTo(0, scrollY + el.getBoundingClientRect().top - 250),
        );
      await record();
      await activate(selector);
      const sourceScroll = await page.evaluate(() => {
        const path = location.pathname;
        const before = scrollY;
        scrollBy(0, -100);
        return { path, before, after: scrollY };
      });
      assert(
        sourceScroll.path === "/" && sourceScroll.before !== sourceScroll.after,
        "The slow-load variant did not exercise scrolling in the pending source",
      );
      await page.waitForSelector("[data-package-detail]");
      await page.waitForTimeout(500);
      assert(
        (await page.evaluate(() => scrollY)) <= 2,
        "Scrolling pending source suppressed new-page top",
      );
      delay = false;
      assert(
        delayedRequests > delayedBefore,
        "No font/image/RSC request was actually delayed",
      );
      return { sourceScroll, delayedRequests: delayedRequests - delayedBefore };
    });
    await check("account-redirect-no-stale-anchor", async () => {
      await ready("/profile#billing");
      await page.waitForTimeout(200);
      return {
        observation: await page.locator("h1").allTextContents(),
        authenticated: false,
      };
    });
    await check("repeated-url-distinct-entries", async () => {
      await ready("/");
      const selector =
        'section:has(#home-discovery-heading) a[href^="/tools/"]';
      await page.waitForSelector(selector);
      await page
        .locator(selector)
        .first()
        .evaluate((el) =>
          scrollTo(0, scrollY + el.getBoundingClientRect().top - 250),
        );
      await page.waitForTimeout(80);
      const first = await page.evaluate(() => scrollY);
      await activate(selector);
      await page.waitForSelector("[data-package-detail]");
      await page.waitForTimeout(150);
      await activate('header a[href="/"]');
      await page.waitForSelector(selector);
      await page.evaluate((y) => scrollTo(0, y - 100), first);
      await page.waitForTimeout(80);
      const second = await page.evaluate(() => scrollY);
      await record();
      await activate(selector);
      await page.waitForSelector("[data-package-detail]");
      await page.waitForTimeout(100);
      await page.goBack({ waitUntil: "commit" });
      await page.waitForSelector(selector);
      await page.waitForTimeout(150);
      assert(
        Math.abs((await page.evaluate(() => scrollY)) - second) <= 3,
        "Second URL entry lost its own position",
      );
      await page.goBack({ waitUntil: "commit" });
      await page.waitForSelector("[data-package-detail]");
      await page.waitForTimeout(150);
      await page.goBack({ waitUntil: "commit" });
      await page.waitForSelector(selector);
      await page.waitForTimeout(150);
      assert(
        Math.abs((await page.evaluate(() => scrollY)) - first) <= 3,
        "First URL entry was overwritten by second entry",
      );
      return { first, second };
    });
    await check("pagination-starts-results-keeps-history", async () => {
      await ready("/explore?q=zack");
      await page.waitForTimeout(200);
      const next = page.getByRole("button", { name: "Next", exact: true });
      await next.scrollIntoViewIfNeeded();
      await page.waitForTimeout(80);
      const expected = await page.evaluate(() => scrollY);
      await record();
      await next.click();
      await page.waitForURL((u) => u.searchParams.has("cursor"), {
        waitUntil: "commit",
      });
      await page.waitForFunction(
        () =>
          document
            .querySelector("#catalog-results")
            ?.getAttribute("aria-busy") !== "true",
      );
      await page.waitForTimeout(200);
      const geometry = await page.evaluate(() => ({
        top: document.getElementById("catalog-results").getBoundingClientRect()
          .top,
        header: document.querySelector("header").getBoundingClientRect().bottom,
      }));
      assert(
        new URL(page.url()).searchParams.get("q") === "zack",
        "Pagination lost query",
      );
      assert(
        geometry.top >= geometry.header - 2 &&
          geometry.top <= geometry.header + 32,
        "Next did not show start of results: " + JSON.stringify(geometry),
      );
      await page.goBack({ waitUntil: "commit" });
      await page.waitForURL((u) => !u.searchParams.has("cursor"), {
        waitUntil: "commit",
      });
      await page.waitForTimeout(200);
      assert(
        Math.abs((await page.evaluate(() => scrollY)) - expected) <= 3,
        "Cursor Back lost original bottom position",
      );
      await page.goForward({ waitUntil: "commit" });
      await page.waitForURL((u) => u.searchParams.has("cursor"), {
        waitUntil: "commit",
      });
      await page.waitForTimeout(150);
      const previous = page.getByRole("button", {
        name: "Previous",
        exact: true,
      });
      await previous.scrollIntoViewIfNeeded();
      await previous.click();
      await page.waitForFunction(
        () =>
          document
            .querySelector("#catalog-results")
            ?.getAttribute("aria-busy") !== "true",
      );
      await page.waitForTimeout(150);
      const previousTop = await page
        .locator("#catalog-results")
        .evaluate((el) => el.getBoundingClientRect().top);
      assert(
        previousTop >= geometry.header - 2 &&
          previousTop <= geometry.header + 32,
        "Previous did not show start of results",
      );
      return { expected, geometry, previousTop };
    });
    await check("filter-preserves-position", async () => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await ready("/explore?q=zack");
      await page.waitForTimeout(200);
      await page.evaluate(() => scrollTo(0, 350));
      await page.waitForTimeout(80);
      const expected = await page.evaluate(() => scrollY);
      await record();
      await page
        .getByRole("checkbox", { name: "Tools", exact: true })
        .first()
        .evaluate((el) => el.click());
      await page.waitForURL(
        (u) => u.searchParams.getAll("kind").includes("tools"),
        { waitUntil: "commit" },
      );
      await page.waitForTimeout(200);
      assert(
        Math.abs(
          (await page.evaluate(() => scrollY)) -
            Math.min(
              expected,
              await page.evaluate(
                () => document.documentElement.scrollHeight - innerHeight,
              ),
            ),
        ) <= 3,
        "Filtering moved beyond the available document position",
      );
      return { expected };
    });
    await check("selected-version-content-start", async () => {
      await ready(routes.tools, "#package-tab-content");
      await page.waitForTimeout(200);
      const select = page.locator("[data-package-title-row] select");
      const values = await select
        .locator("option")
        .evaluateAll((es) => es.map((e) => e.value));
      const current = await select.inputValue();
      const other = values.find((v) => v !== current);
      assert(other, "Real fixture needs two selectable releases");
      await record();
      await select.selectOption(other);
      await page.waitForURL((u) => u.pathname.includes("/" + other + "/"), {
        waitUntil: "commit",
      });
      return { selected: other, geometry: await tabAlignment() };
    });
    await check("full-document-return", async () => {
      await ready(routes.tools + "#source", "#source");
      await page.waitForTimeout(250);
      await page.evaluate(() => scrollTo(0, 650));
      await page.waitForTimeout(100);
      const expected = await page.evaluate(() => scrollY);
      await page.goto(new URL("/pricing", base).href, { waitUntil: "commit" });
      await page.waitForSelector("main h1");
      await page.goBack({ waitUntil: "commit" });
      await page.waitForSelector("#source");
      await page.waitForTimeout(300);
      const restored = await page.evaluate(() => ({
        y: scrollY,
        persisted: window.__persisted,
        navigation: performance.getEntriesByType("navigation")[0]?.type,
      }));
      assert(
        Math.abs(restored.y - expected) <= 3,
        "Full document return lost reading position",
      );
      return { expected, ...restored };
    });
    console.log(
      name,
      report.results.filter((r) => r.browser === name).length,
      "variant cases; failures",
      report.failures.filter((r) => r.browser === name).length,
    );
  } finally {
    await context.close();
    await browser.close();
  }
}
report.status = report.failures.length
  ? "findings"
  : report.known_platform_limitations.length
    ? "local_checks_pass_with_platform_limitation"
    : "pass";
save();
if (report.failures.length) process.exitCode = 1;
