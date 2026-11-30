// Isolated, read-only actual-browser navigation evidence. No application test route.
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";
const directory = process.argv[2];
const mode = process.argv[3] ?? "baseline";
if (!directory)
  throw Error(
    "Usage: node navigation.mjs <evidence-dir> baseline|after [local-url]",
  );
const base = new URL(process.argv[4] ?? "http://localhost:3000");
if (!["localhost", "127.0.0.1", "[::1]"].includes(base.hostname))
  throw Error("Local app only");
process.env.PLAYWRIGHT_BROWSERS_PATH ??= "/private/tmp/agentpm-m12c-browsers";
const require = createRequire(
  resolve(
    process.env.M12C_PLAYWRIGHT_ROOT ??
      "/private/tmp/agentpm-m12c-browser/package.json",
  ),
);
const { chromium, firefox, webkit } = require("playwright");
const names = (process.env.M12C_BROWSERS ?? "chromium").split(",");
const repetitions = Number(process.env.M12C_REPETITIONS ?? 30);
mkdirSync(directory, { recursive: true });
const report = {
  status: "incomplete",
  build: JSON.parse(
    readFileSync(new URL("./build.json", import.meta.url), "utf8"),
  ),
  mode,
  repetitions,
  results: [],
  failures: [],
  scope:
    "Actual local app with read-only requests; automated Back is not a native Pixel/iOS swipe",
};
const save = () =>
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(report, null, 2) + "\n",
  );
save();
for (const name of names) {
  for (
    let session = 1;
    session <= Number(process.env.M12C_SESSIONS ?? 1);
    session++
  ) {
    const browser = await { chromium, firefox, webkit }[name].launch(
      name === "chromium"
        ? { channel: "chrome", headless: true }
        : { headless: true },
    );
    try {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        reducedMotion: "reduce",
        recordVideo: {
          dir: join(directory, "video"),
          size: { width: 390, height: 844 },
        },
      });
      await context.route("**/*", (route) =>
        ["GET", "HEAD"].includes(route.request().method())
          ? route.continue()
          : route.abort(),
      );
      await context.addInitScript(() => {
        window.__m12cFrames = [];
        window.__m12cEvents = [];
        window.__m12cRecording = false;
        function frame(t) {
          if (window.__m12cRecording) {
            window.__m12cFrames.push({
              t,
              y: scrollY,
              url: location.pathname + location.search + location.hash,
              detail: !!document.querySelector("[data-package-detail]"),
              height: document.documentElement.scrollHeight,
              persisted: window.__m12cPersisted ?? false,
            });
            if (window.__m12cFrames.length > 600) window.__m12cFrames.shift();
          }
          requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
        addEventListener(
          "pageshow",
          (e) => (window.__m12cPersisted = e.persisted),
        );
        for (const type of [
          "popstate",
          "pageshow",
          "pagehide",
          "hashchange",
          "scroll",
        ])
          addEventListener(type, (e) => {
            if (window.__m12cRecording)
              window.__m12cEvents.push({
                type,
                t: performance.now(),
                y: scrollY,
                url: location.pathname + location.search + location.hash,
                persisted: e.persisted ?? null,
              });
          });
        try {
          new PerformanceObserver((list) => {
            for (const e of list.getEntries())
              if (window.__m12cRecording)
                window.__m12cEvents.push({
                  type: "layout-shift",
                  t: e.startTime,
                  value: e.value,
                  recentInput: e.hadRecentInput,
                });
          }).observe({ type: "layout-shift", buffered: true });
        } catch {
          /* Not implemented in every browser. */
        }
      });
      const page = await context.newPage();
      await page.goto(base.href, { waitUntil: "commit" });
      await page.waitForSelector("[data-composition-reveal] a");
      await page.waitForFunction(
        () =>
          !!document.documentElement.style.getPropertyValue(
            "--site-header-height",
          ),
      );
      const selector =
        process.env.M12C_JOURNEY === "discovery"
          ? 'section:has(#home-discovery-heading) a[href^="/tools/"]'
          : "[data-composition-reveal] a";
      await page.waitForSelector(selector);
      const destination = await page
        .locator(selector)
        .first()
        .getAttribute("href");
      for (let i = 0; i < repetitions; i++) {
        await page.evaluate((sel) => {
          const el = document.querySelector(sel);
          window.scrollTo(0, scrollY + el.getBoundingClientRect().top - 250);
        }, selector);
        await page.waitForTimeout(100);
        const expected = await page.evaluate(() => scrollY);
        await page.evaluate(() => {
          window.__m12cFrames = [];
          window.__m12cEvents = [];
          window.__m12cRecording = true;
        });
        // DOM activation uses the actual React/Next link without Playwright auto-scrolling.
        await page
          .locator(selector)
          .first()
          .evaluate((el) => el.click());
        await page.waitForURL(
          (u) => u.pathname === new URL(destination, base).pathname,
        );
        await page.waitForSelector("[data-package-detail]");
        await page.waitForTimeout(350);
        const arrival = await page.evaluate(() => ({
          y: scrollY,
          frames: window.__m12cFrames,
          events: window.__m12cEvents,
        }));
        await page.evaluate(() => {
          window.__m12cFrames = [];
          window.__m12cEvents = [];
        });
        await page.goBack({ waitUntil: "commit" });
        await page.waitForSelector(selector);
        await page.waitForTimeout(350);
        const back = await page.evaluate(() => ({
          y: scrollY,
          frames: window.__m12cFrames,
          events: window.__m12cEvents,
        }));
        const arrivalFrames = arrival.frames.filter(
          (f) => f.detail && f.url === destination,
        );
        const backFrames = back.frames.filter(
          (f) => !f.detail && f.url === "/",
        );
        const unstableArrival =
          arrivalFrames.some((f) => f.y > 2) || !arrivalFrames.length;
        const unstableBack =
          backFrames.some((f) => Math.abs(f.y - expected) > 3) ||
          !backFrames.length;
        const result = {
          browser: name,
          session,
          cache: i === 0 ? "fresh-browser-context" : "reused-route-cache",
          cycle: i + 1,
          expected,
          arrival: arrival.y,
          back: back.y,
          unstableArrival,
          unstableBack,
          arrivalFrames: arrival.frames,
          backFrames: back.frames,
          arrivalEvents: arrival.events,
          backEvents: back.events,
        };
        report.results.push(result);
        if (
          arrival.y > 2 ||
          Math.abs(back.y - expected) > 3 ||
          unstableArrival ||
          unstableBack
        ) {
          report.failures.push({
            browser: name,
            session,
            cycle: i + 1,
            expected,
            arrival: arrival.y,
            back: back.y,
            unstableArrival,
            unstableBack,
          });
          if (report.failures.length <= 3)
            await page.screenshot({
              path: join(
                directory,
                `${name}-session-${session}-failure-${i + 1}.png`,
              ),
            });
        }
        save();
      }
      report[name] = {
        version: browser.version(),
        destination,
        cycles: repetitions,
      };
      console.log(
        name,
        repetitions,
        "cycles, failures:",
        report.failures.filter((f) => f.browser === name).length,
      );
      await context.close();
    } finally {
      await browser.close();
    }
  }
}
report.status = report.failures.length ? "findings" : "pass";
save();
if (mode === "after" && report.failures.length) process.exitCode = 1;
