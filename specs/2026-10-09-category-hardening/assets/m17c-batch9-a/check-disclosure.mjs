import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
const require = createRequire(
  "/tmp/agentpm-m17c-batch6-c-browser-tools/package.json",
);
const playwright = require("playwright");
const pages = JSON.parse(
  readFileSync("/tmp/agentpm-batch9-a-final-capture/pages.json", "utf8"),
);
const route = "/docs-preview/v0.2/reference/cli/lint";
const html = pages[route];
const server = createServer((_req, res) =>
  res.end('<!doctype html><html lang="en"><body>' + html + "</body></html>"),
);
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const url = `http://127.0.0.1:${server.address().port}${route}`;
const results = [];
try {
  for (const engine of ["chromium", "webkit", "firefox"]) {
    const browser = await playwright[engine].launch({
      headless: true,
      ...(engine === "chromium" ? { channel: "chrome" } : {}),
    });
    try {
      for (const javaScriptEnabled of [false, true]) {
        const context = await browser.newContext({ javaScriptEnabled });
        const page = await context.newPage();
        await page.goto(url);
        const details = page.locator("[data-docs-disclosure]");
        assert.equal(await details.getAttribute("open"), null);
        const summary = details.locator("summary");
        await summary.focus();
        await page.keyboard.press("Space");
        assert.notEqual(await details.getAttribute("open"), null);
        assert.ok(await details.locator("#resolved-validation").isVisible());
        assert.ok(await details.locator("#packaged-validation").isVisible());
        assert.ok((await details.locator("pre").count()) === 4);
        await page.keyboard.press("Enter");
        assert.equal(await details.getAttribute("open"), null);
        await page.goto(url + "#resolved-validation");
        const revealed = await details
          .locator("#resolved-validation")
          .isVisible();
        assert.ok(
          revealed,
          `${engine}: direct fragment must reveal the collapsed example`,
        );
        results.push({
          engine,
          javaScriptEnabled,
          collapsedByDefault: true,
          keyboardOpenClose: true,
          directFragmentReveals: true,
        });
        await context.close();
      }
    } finally {
      await browser.close();
    }
  }
} finally {
  await new Promise((resolve) => server.close(resolve));
}
writeFileSync(
  "/tmp/agentpm-batch9-disclosure.json",
  JSON.stringify(results, null, 2) + "\n",
);
console.log(
  "Native keyboard and fragment behavior passed in",
  results.length,
  "engine/JS combinations",
);
