const {
  chromium,
} = require("/private/tmp/agentpm-m14b-browser/node_modules/playwright");
const fs = require("node:fs"),
  assert = require("node:assert/strict");
const out =
    "/Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m16a",
  mode = "/private/tmp/m16a-browser-mode.json";
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const checks = [];
  try {
    for (const width of [1440, 1024, 390, 320]) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        permissions: ["clipboard-read", "clipboard-write"],
        reducedMotion: "reduce",
        extraHTTPHeaders: { DNT: "1" },
      });
      await context.route("**/*", (route) => {
        const u = new URL(route.request().url());
        if (!["127.0.0.1", "localhost"].includes(u.hostname))
          return route.abort();
        if (!["GET", "HEAD"].includes(route.request().method()))
          return route.fulfill({ status: 204 });
        return route.continue();
      });
      const page = await context.newPage();
      fs.writeFileSync(mode, JSON.stringify("available"));
      const fit = async () =>
        assert(
          await page.evaluate(
            () =>
              document.documentElement.scrollWidth <=
              document.documentElement.clientWidth + 1,
          ),
          "viewport overflow",
        );
      await page.goto("http://127.0.0.1:4328/");
      const section = page.locator(
        'section[aria-labelledby="starter-paths-heading"]',
      );
      await section
        .getByRole("heading", { name: "Start from where you are" })
        .waitFor();
      await section.scrollIntoViewIfNeeded();
      const cards = section.locator(":scope > div > div");
      assert.equal(await cards.count(), 3);
      if (width >= 1024) {
        const geometry = await cards.evaluateAll((nodes) =>
          nodes.map((el) => ({
            heading: el.querySelector("h3").getBoundingClientRect().top,
            description: el.querySelector("p").getBoundingClientRect().top,
            code: el.querySelector("pre").getBoundingClientRect().top,
            action: el.querySelector("a").getBoundingClientRect().top,
          })),
        );
        for (const key of ["heading", "description", "code", "action"])
          assert(
            Math.max(...geometry.map((x) => x[key])) -
              Math.min(...geometry.map((x) => x[key])) <
              2,
            JSON.stringify(geometry),
          );
        checks.push({ width, desktop_alignment: geometry });
      }
      await section
        .getByRole("button", { name: "Copy Create from Template" })
        .click();
      const command = await page.evaluate(() => navigator.clipboard.readText());
      assert(
        command.includes(
          "agentpm new @zack/cli-automation-worker@0.1.1 my-project",
        ),
      );
      assert(command.includes("--var 'project_name=my-project'"));
      assert(command.endsWith("\ncd my-project"));
      await fit();
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({
        path: out + "/homepage-" + width + ".png",
        fullPage: true,
      });
      await section
        .getByRole("link", { name: "Use this Template →", exact: true })
        .click();
      await page
        .getByRole("heading", { name: "Turn local notes into a daily brief" })
        .waitFor();
      for (const [title, expected] of [
        [
          "Create project",
          "agentpm new @zack/cli-automation-worker@0.1.1 my-project",
        ],
        ["Set environment variables", "export OPENAI_API_KEY='your-key'"],
        ["Run the workflow", "bash scripts/run-daily-brief.sh"],
        ["Inspect the output", "cat outputs/daily-brief.md"],
      ]) {
        await page
          .getByRole("button", { name: "Copy " + title, exact: true })
          .click();
        assert(
          (await page.evaluate(() => navigator.clipboard.readText())).includes(
            expected,
          ),
        );
      }
      await page
        .getByRole("heading", { name: "5. Run and inspect the result" })
        .waitFor();
      await fit();
      const pre = await page
        .locator("main .not-prose pre")
        .evaluateAll((nodes) =>
          nodes.map((el) => ({
            y: getComputedStyle(el).overflowY,
            border: getComputedStyle(el).borderWidth,
          })),
        );
      assert(pre.every((s) => s.y === "hidden" && s.border === "0px"));
      assert.equal(await page.locator("main .not-prose .copy-btn").count(), 0);
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({
        path: out + "/template-guide-" + width + ".png",
        fullPage: true,
      });
      await page.goto(
        "http://127.0.0.1:4328/docs/latest/getting-started/build-an-agent",
      );
      await page
        .getByRole("heading", { name: /^Build an Agent Package/, level: 1 })
        .waitFor();
      await page.getByRole("button", { name: "Windows", exact: true }).click();
      await page
        .getByRole("button", { name: "Copy Set model credential", exact: true })
        .click();
      assert.equal(
        await page.evaluate(() => navigator.clipboard.readText()),
        "$env:OPENAI_API_KEY = 'your-key'",
      );
      await page
        .getByRole("button", { name: "macOS & Linux", exact: true })
        .click();
      const tui = page
        .locator("details")
        .filter({
          has: page.getByText("Or use the interactive TUI", { exact: true }),
        });
      assert.equal(await tui.getAttribute("open"), null);
      await tui.locator("summary").click();
      assert.equal(
        (await tui.locator("pre code").innerText()).trim(),
        "agentpm harness",
      );
      await fit();
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({
        path: out + "/build-guide-" + width + ".png",
        fullPage: true,
      });
      await page.goto(
        "http://127.0.0.1:4328/explore?kind=tools&runtime=python&q=missing",
      );
      await page
        .getByRole("link", { name: "Clear filters", exact: true })
        .waitFor();
      assert(
        (
          await page
            .getByRole("link", { name: "Build an Agent Package", exact: true })
            .getAttribute("href")
        ).endsWith("/getting-started/build-an-agent"),
      );
      assert(
        (
          await page
            .getByRole("link", { name: "Start from a Template", exact: true })
            .getAttribute("href")
        ).endsWith("/getting-started/start-from-a-template"),
      );
      await fit();
      if (width === 390) {
        fs.writeFileSync(mode, JSON.stringify("other"));
        await page.goto(
          "http://127.0.0.1:4328/docs/latest/getting-started/start-from-a-template",
        );
        await page
          .getByRole("link", { name: "@other/starter@2.0.0", exact: true })
          .waitFor();
        assert(
          (await page.locator("main").innerText()).includes("cd other-project"),
        );
        fs.writeFileSync(mode, JSON.stringify("empty"));
        await page.reload();
        await page
          .getByText("No starter Template is currently available.")
          .waitFor();
        assert.equal(await page.locator("main pre").count(), 0);
        await page.goto("http://127.0.0.1:4328/");
        assert.equal(
          await page
            .getByRole("button", { name: "Copy Create from Template" })
            .count(),
          0,
        );
        await page
          .getByRole("link", {
            name: "Runner setup & next steps →",
            exact: true,
          })
          .click();
        await page
          .getByRole("heading", { name: "Prepare a maintainer handoff" })
          .waitFor();
        checks.push({
          width,
          swap_and_empty: "pass",
          agent_selection_independent: "pass",
        });
      }
      if (width === 320) {
        fs.writeFileSync(mode, JSON.stringify("long"));
        for (const slug of ["try-an-agent", "start-from-a-template"]) {
          await page.goto(
            "http://127.0.0.1:4328/docs/latest/getting-started/" + slug,
          );
          const link = page.getByRole("link", {
            name: /@very-long-namespace\/an-extremely-long-package-name-for-mobile-wrapping/,
          });
          await link.waitFor();
          const geometry = await link.evaluate((el) => ({
            whiteSpace: getComputedStyle(el).whiteSpace,
            overflowWrap: getComputedStyle(el).overflowWrap,
            width: el.clientWidth,
            scrollWidth: el.scrollWidth,
          }));
          assert.equal(geometry.whiteSpace, "normal");
          assert.equal(geometry.overflowWrap, "anywhere");
          assert(geometry.scrollWidth <= geometry.width + 1);
          await fit();
          await page.evaluate(() => scrollTo(0, 0));
          await page.screenshot({
            path: out + "/long-" + slug + "-320.png",
            fullPage: true,
          });
        }
        checks.push({ width, long_package_names_wrap_on_both_guides: "pass" });
        fs.writeFileSync(mode, JSON.stringify("available"));
      }
      checks.push({
        width,
        homepage_links: "pass",
        template_create_env_run_inspect_copy: "pass",
        build_toggle_and_tui: "pass",
        explore_recovery_guidance: "pass",
        viewport_overflow: false,
      });
      await context.close();
    }
    fs.writeFileSync(
      out + "/browser-verification.json",
      JSON.stringify(
        {
          status: "pass",
          engine: "Chrome",
          scope:
            "Actual isolated production Next routes with local fixtures; not a real account/model session.",
          checks,
        },
        null,
        2,
      ) + "\n",
    );
    console.log(
      "PASS M16A browser journeys, alignment, clipboard, credential toggles, TUI disclosure, selection swap and unavailable states.",
    );
  } finally {
    await browser.close();
    fs.writeFileSync(mode, JSON.stringify("available"));
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
