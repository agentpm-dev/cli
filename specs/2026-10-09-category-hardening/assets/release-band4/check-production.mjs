// Bounded anonymous deployed smoke. No account action, publication or load test.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const output = resolve(process.argv[2]);
const web = "https://agentpackagemanager.com";
const api = "https://api.agentpackagemanager.com";
const id = "3199cd1c-dfe1-4f08-92a9-fdebef838c86";
const version = "0.1.10";
const slug = "@zack/devwork-copilot";
const require = createRequire("/private/tmp/agentpm-m14b-browser/package.json");
const browser = await require("playwright").chromium.launch({
  channel: "chrome",
});
mkdirSync(output, { recursive: true });
const report = {
  captured_utc: new Date().toISOString(),
  status: "running",
  browser: browser.version(),
  scope:
    "Anonymous production reads and local clipboard/keyboard operations; no native-device or live auth acceptance.",
  api: [],
  pages: [],
  images: [],
  blocked: [],
};
const save = () =>
  writeFileSync(
    resolve(output, "report.json"),
    JSON.stringify(report, null, 2),
  );
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
    permissions: ["clipboard-read", "clipboard-write"],
    extraHTTPHeaders: { DNT: "1" },
  });
  await context.route("**/*", (route) => {
    const r = route.request();
    if (["GET", "HEAD"].includes(r.method())) return route.continue();
    report.blocked.push({
      method: r.method(),
      path: new URL(r.url()).pathname,
    });
    return route.abort();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(20000);
  for (const path of [
    "/health",
    "/stats/featured-agent",
    `/tools/${id}/${version}/card`,
  ]) {
    const response = await context.request.get(api + path);
    assert.equal(response.status(), 200, path);
    const content = await response.text();
    const value = path === "/health" ? content : JSON.parse(content);
    report.api.push({ path, status: response.status(), value });
    if (path === "/stats/featured-agent") {
      assert.equal(value.agent.package_id, id);
      assert.equal(value.agent.version, version);
    }
    if (path.endsWith("/card")) assert.equal(value.kind, "agent");
  }
  const featured = report.api.find((r) => r.path === "/stats/featured-agent")
    .value.agent;
  const routes = [
    ["landing", "/"],
    ["explore", "/explore"],
    ["namespace", `/namespaces/${featured.namespace_id}`],
    ["agent", `/agents/${id}/v${version}/overview`],
    ["security", `/agents/${id}/v${version}/security`],
    ["tool", "/tools/b36a9384-ed1b-4379-80ce-736f520dcd5c/v0.1.11/overview"],
    ["category", "/agent-package-management"],
    ["pricing", "/pricing"],
    ["docs", "/docs/latest/getting-started/introduction"],
  ];
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [name, path] of routes.filter(
      ([n]) =>
        width === 1440 ||
        ["landing", "explore", "agent", "security"].includes(n),
    )) {
      const response = await page.goto(web + path, {
        waitUntil: "domcontentloaded",
      });
      assert.equal(response.status(), 200, path);
      await page.locator("main h1").waitFor();
      await page.evaluate(() => document.fonts.ready);
      await page.waitForFunction(
        () =>
          !!document.documentElement.style.getPropertyValue(
            "--site-header-height",
          ),
      );
      const row = {
        name,
        path,
        width,
        status: response.status(),
        title: await page.title(),
        geometry: await page.evaluate(() => ({
          width: innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
        })),
        landmarks: await page.getByRole("banner").count(),
        footer: await page.getByRole("contentinfo").count(),
        canonical: await page
          .locator('link[rel="canonical"]')
          .getAttribute("href"),
        robots: await page
          .locator('meta[name="robots"]')
          .getAttribute("content"),
      };
      assert.ok(
        row.geometry.scrollWidth <= width + 1,
        `${name} overflow at ${width}`,
      );
      assert.equal(row.landmarks, 1);
      assert.equal(row.footer, 1);
      if (name === "landing") {
        const feature = page.getByRole("region", {
          name: "Featured Agent Package",
          exact: true,
        });
        await feature
          .getByRole("button", { name: "Copy install command", exact: true })
          .click();
        await feature
          .getByRole("status")
          .filter({ hasText: "Copied!" })
          .waitFor();
        row.copied = await page.evaluate(() => navigator.clipboard.readText());
        assert.equal(row.copied, `agentpm install ${slug}@${version}`);
        row.featureLink = await feature
          .getByRole("link", { name: slug, exact: true })
          .getAttribute("href");
        assert.equal(row.featureLink, `/agents/${id}/v${version}/overview`);
      }
      if (name === "agent") {
        const schemas = await page
          .locator('script[type="application/ld+json"]')
          .evaluateAll((nodes) => nodes.map((n) => JSON.parse(n.textContent)));
        const work = schemas.find((s) => s["@type"] === "CreativeWork");
        assert.equal(work.version, version);
        row.structuredData = {
          type: work["@type"],
          name: work.name,
          version: work.version,
        };
        await page
          .getByRole("link", { name: "Health & Security", exact: true })
          .focus();
        await page.keyboard.press("Enter");
        await page.waitForURL("**/security");
        await page.waitForFunction(
          () =>
            !!document.documentElement.style.getPropertyValue(
              "--site-header-height",
            ),
        );
        const alignment = await page.evaluate(() => {
          const anchor = document.querySelector("#package-tab-content");
          return anchor
            ? {
                top: anchor.getBoundingClientRect().top,
                offset: getComputedStyle(anchor).scrollMarginTop,
              }
            : null;
        });
        row.keyboardTab = {
          destination: new URL(page.url()).pathname,
          alignment,
        };
      }
      await page.screenshot({
        path: resolve(output, `${name}-${width}.png`),
        fullPage: false,
      });
      report.pages.push(row);
      save();
      await page.waitForTimeout(500);
    }
  }
  for (const [selector, variant, size] of [
    [version, "", [1200, 630]],
    ["latest", "", [1200, 630]],
    [version, "?variant=thumbnail", [1200, 1200]],
  ]) {
    const path = `/packages/${id}/${selector}/card.png${variant}`;
    const response = await context.request.get(web + path);
    const bytes = await response.body();
    assert.equal(response.status(), 200);
    assert.match(response.headers()["content-type"], /image\/png/);
    assert.deepEqual(
      [...bytes.subarray(0, 8)],
      [137, 80, 78, 71, 13, 10, 26, 10],
    );
    assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], size);
    report.images.push({
      path,
      status: response.status(),
      dimensions: size,
      bytes: bytes.length,
      etag: response.headers().etag,
    });
  }
  report.status = "pass";
} catch (error) {
  report.status = "findings";
  report.error = error.stack;
  throw error;
} finally {
  save();
  await browser.close();
}
