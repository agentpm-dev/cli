// Anonymous deployed journey/content checks. No account writes or publication.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const output = dirname(fileURLToPath(import.meta.url));
const workspace = resolve(output, "../../../../../..");
const require = createRequire("/private/tmp/agentpm-m14b-browser/package.json");
const web = "https://agentpackagemanager.com";
const api = "https://api.agentpackagemanager.com";
const report = {
  observed_utc: new Date().toISOString(),
  status: "running",
  api: [],
  pages: [],
  blocked: [],
};
const save = () =>
  writeFileSync(
    resolve(output, "report.json"),
    JSON.stringify(report, null, 2) + "\n",
  );
const browser = await require("playwright").chromium.launch({
  channel: "chrome",
  headless: true,
});
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    permissions: ["clipboard-read", "clipboard-write"],
    reducedMotion: "reduce",
    extraHTTPHeaders: { DNT: "1" },
  });
  await context.route("**/*", (route) => {
    const request = route.request();
    if (["GET", "HEAD"].includes(request.method())) return route.continue();
    report.blocked.push({
      method: request.method(),
      path: new URL(request.url()).pathname,
    });
    return route.abort();
  });
  async function get(path) {
    const response = await context.request.get(api + path);
    assert.equal(response.status(), 200, path);
    const value = await response.json();
    report.api.push({ path, status: response.status() });
    return value;
  }
  const featured = await get("/stats/featured-agent");
  const starter = await get("/stats/first-run-agent");
  const template = await get("/stats/first-run-template");
  for (const [name, payload, subject] of [
    ["featured-agent", featured, featured.agent],
    ["first-run-agent", starter, starter.agent],
    ["first-run-template", template, template.template],
  ]) {
    assert.ok(subject, `${name} is unavailable`);
    const config = JSON.parse(
      readFileSync(
        resolve(workspace, "agentpm-api/config", `${name}.json`),
        "utf8",
      ),
    );
    const selection = config.landing_hero ?? config.first_run;
    assert.equal(subject.package_id, selection.package_id);
    assert.equal(subject.version, selection.version);
    writeFileSync(
      resolve(output, `${name}.json`),
      JSON.stringify(payload, null, 2) + "\n",
    );
  }
  assert.equal(starter.context_path, "maintainer-context.md");
  assert.equal(template.run_command, "bash scripts/run-daily-brief.sh");
  const sidebar = await get("/docs/versions/latest/sidebar");
  const guides = sidebar.sidebar.find(
    (section) => section.section === "Guides",
  );
  assert.ok(guides);
  for (const slug of [
    "try-an-agent",
    "build-an-agent",
    "start-from-a-template",
  ]) {
    assert.ok(
      guides.pages.some((page) => page.slug === `getting-started/${slug}`),
    );
    const payload = await get(
      `/docs/versions/latest/pages/getting-started/${slug}`,
    );
    const raw = readFileSync(
      resolve(workspace, `agentpm-api/docs/v0.1/getting-started/${slug}.mdx`),
      "utf8",
    );
    const body = raw.replace(/^---\n[\s\S]*?\n---\n/, "").trim();
    assert.equal(payload.mdx.trim(), body, `${slug} content differs`);
    assert.equal(payload.meta.section, "Guides");
    writeFileSync(
      resolve(output, `${slug}.json`),
      JSON.stringify(payload, null, 2) + "\n",
    );
    report.api.at(-1).content_sha256 = createHash("sha256")
      .update(body)
      .digest("hex");
  }
  const page = await context.newPage();
  page.setDefaultTimeout(20000);
  const agentSpec = `${starter.agent.package_slug}@${starter.agent.version}`;
  const templateSpec = `${template.template.package_slug}@${template.template.version}`;
  const guidePaths = [
    "try-an-agent",
    "build-an-agent",
    "start-from-a-template",
  ].map((s) => `/docs/latest/getting-started/${s}`);
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const path of [
      "/",
      "/agent-package-management",
      "/status",
      ...guidePaths,
    ]) {
      const response = await page.goto(web + path, {
        waitUntil: "domcontentloaded",
      });
      assert.equal(response.status(), 200, path);
      await page.locator("main h1").first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      const text = await page.locator("main").innerText();
      assert.ok(
        !text.includes("No starter Agent Package is currently available"),
      );
      assert.ok(!text.includes("No starter Template is currently available"));
      if (path === "/") {
        for (const href of guidePaths)
          assert.ok(await page.locator(`main a[href="${href}"]`).count());
        assert.ok(text.includes(agentSpec) && text.includes(templateSpec));
        const feature = page.getByRole("region", {
          name: "Featured Agent Package",
          exact: true,
        });
        await feature
          .getByRole("button", { name: "Copy install command", exact: true })
          .click();
        assert.equal(
          await page.evaluate(() => navigator.clipboard.readText()),
          `agentpm install ${agentSpec}`,
        );
        assert.equal(
          await feature
            .getByRole("link", {
              name: starter.agent.package_slug,
              exact: true,
            })
            .getAttribute("href"),
          `/agents/${starter.agent.package_id}/v${starter.agent.version}/overview`,
        );
      }
      if (path === "/agent-package-management")
        assert.ok(text.includes(featured.agent.package_slug));
      if (path === "/status") assert.ok(text.includes("Latest: v0.1.48"));
      if (path.endsWith("/try-an-agent")) assert.ok(text.includes(agentSpec));
      if (path.endsWith("/start-from-a-template"))
        assert.ok(
          text.includes(templateSpec) && text.includes(template.run_command),
        );
      if (guidePaths.includes(path)) {
        for (const summary of await page
          .locator("main details > summary")
          .all())
          await summary.click();
      }
      const geometry = await page.evaluate(() => ({
        width: innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      assert.ok(
        geometry.scrollWidth <= width + 1,
        `${path} overflow at ${width}`,
      );
      report.pages.push({ path, width, status: response.status(), geometry });
      save();
    }
  }
  report.status = "pass";
  report.scope =
    "Anonymous production API/content and Chrome desktop/mobile viewport checks; not native-device, authenticated or model execution evidence.";
  save();
  process.stdout.write(
    `Production checks passed: ${report.api.length} API reads and ${report.pages.length} rendered pages.\n`,
  );
} catch (error) {
  report.status = "failed";
  report.error = String(error);
  save();
  throw error;
} finally {
  await browser.close();
}
