process.env.PLAYWRIGHT_BROWSERS_PATH = "/private/tmp/agentpm-m12c-browsers";
const { createServer } = require("node:http");
const {
  webkit,
  chromium,
} = require("/private/tmp/agentpm-m12c-browser/node_modules/playwright");
(async () => {
  const server = createServer((req, res) => {
    res.setHeader("Content-Type", "text/html");
    res.end(
      '<!doctype html><html><head><title>Native reload control</title></head><body><a href="#target">Jump to target</a><div style="height:1400px"></div><h2 id="target">Target</h2><div style="height:1400px"></div></body></html>',
    );
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  try {
    for (const name of ["chromium", "webkit"]) {
      const b = await { chromium, webkit }[name].launch(
        name === "chromium" ? { channel: "chrome" } : {},
      );
      const page = await b.newPage({ viewport: { width: 390, height: 844 } });
      await page.goto(`http://127.0.0.1:${server.address().port}`, {
        waitUntil: "load",
      });
      await page.getByRole("link").click();
      const before = await page.evaluate(() => scrollY);
      await page.reload({ waitUntil: "load" });
      await page.waitForTimeout(300);
      console.log(
        JSON.stringify({
          browser: name,
          version: b.version(),
          case: "script-free native HTML anchor then reload",
          before,
          after: await page.evaluate(() => scrollY),
          mode: await page.evaluate(() => history.scrollRestoration),
        }),
      );
      await b.close();
    }
  } finally {
    server.close();
  }
})();
