process.env.PLAYWRIGHT_BROWSERS_PATH = "/private/tmp/agentpm-m12c-browsers";
const {
  webkit,
} = require("/private/tmp/agentpm-m12c-browser/node_modules/playwright");
(async () => {
  for (const native of [true, false]) {
    const b = await webkit.launch();
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    let replaced = 0;
    await p.route("**/*", (r) =>
      ["GET", "HEAD"].includes(r.request().method()) ? r.continue() : r.abort(),
    );
    if (native)
      await p.route("**/_next/static/chunks/**/*.js", async (route) => {
        const response = await route.fetch();
        let body = await response.text();
        body = body.replace(
          /function (\w+)\(\)\{(\w+)=function\(\)\{let e,t=arguments.length>0/g,
          (match, a, c) => {
            replaced++;
            return `function ${a}(){return ()=>{};${c}=function(){let e,t=arguments.length>0`;
          },
        );
        await route.fulfill({ response, body });
      });
    await p.goto("http://localhost:3305/docs/v0.1/getting-started/quickstart", {
      waitUntil: "load",
    });
    await p.waitForFunction(
      () =>
        !!document.documentElement.style.getPropertyValue(
          "--site-header-height",
        ),
    );
    const id = await p
      .locator("#doc-article h2[id]")
      .first()
      .getAttribute("id");
    await p.locator(`aside a[href="#${id}"]`).click();
    await p.waitForTimeout(200);
    const before = await p.evaluate(() => scrollY);
    await p.reload({ waitUntil: "load" });
    await p.waitForSelector("#doc-article");
    await p.waitForTimeout(300);
    console.log(
      JSON.stringify({
        native,
        replaced,
        before,
        after: await p.evaluate(() => scrollY),
      }),
    );
    await b.close();
  }
})();
