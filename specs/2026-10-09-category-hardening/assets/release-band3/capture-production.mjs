// Release Band 3 anonymous production after-captures.
// Isolated Chrome profile; all requests except GET/HEAD are blocked.
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const directory = process.argv[2];
if (!directory)
  throw new Error(
    "Usage: node capture-band3-production.mjs <output-directory>",
  );
const baseUrl = new URL("https://agentpackagemanager.com");
if (baseUrl.origin !== "https://agentpackagemanager.com")
  throw new Error("Only the approved public production origin is allowed");
mkdirSync(directory, { recursive: true });
const blockedMethods = [];
let blockHydrationScripts = false;
const browser = spawn(
  process.env.CHROME_BIN ??
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  [
    "--headless=new",
    "--disable-background-timer-throttling",
    "--disable-renderer-backgrounding",
    "--disable-backgrounding-occluded-windows",
    "--remote-debugging-pipe",
    `--user-data-dir=${mkdtempSync(join(tmpdir(), "m10b-browser-"))}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-background-networking",
    "--disable-gpu",
  ],
  { stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] },
);
let nextId = 0;
let buffer = "";
const pending = new Map();
const events = new Map();
browser.stdio[4].on("data", (chunk) => {
  buffer += chunk.toString();
  let end;
  while ((end = buffer.indexOf("\0")) >= 0) {
    const message = JSON.parse(buffer.slice(0, end));
    buffer = buffer.slice(end + 1);
    if (message.method === "Fetch.requestPaused") {
      const request = message.params;
      const method = request.request.method;
      const blockScript =
        blockHydrationScripts && request.resourceType === "Script";
      const operation =
        !blockScript && (method === "GET" || method === "HEAD")
          ? call(
              "Fetch.continueRequest",
              { requestId: request.requestId },
              message.sessionId,
            )
          : call(
              "Fetch.failRequest",
              { requestId: request.requestId, errorReason: "BlockedByClient" },
              message.sessionId,
            );
      if (method !== "GET" && method !== "HEAD") blockedMethods.push(method);
      operation.catch(() => {});
    }
    const request = pending.get(message.id);
    if (request) {
      pending.delete(message.id);
      clearTimeout(request.timer);
      message.error
        ? request.reject(new Error(message.error.message))
        : request.resolve(message.result);
    }
    const eventKey = `${message.sessionId}:${message.method}`;
    const event = events.get(eventKey);
    if (event) {
      events.delete(eventKey);
      clearTimeout(event.timer);
      event.resolve(message.params);
    }
  }
});
browser.on("error", (error) => {
  for (const request of pending.values()) {
    clearTimeout(request.timer);
    request.reject(error);
  }
  pending.clear();
});
function call(method, params = {}, sessionId) {
  return new Promise((resolve, reject) => {
    const id = ++nextId;
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`CDP timed out: ${method}`));
    }, 45000);
    pending.set(id, { resolve, reject, timer });
    browser.stdio[3].write(
      JSON.stringify({
        id,
        method,
        params,
        ...(sessionId ? { sessionId } : {}),
      }) + "\0",
    );
  });
}
function once(method, sessionId) {
  return new Promise((resolve, reject) => {
    const key = `${sessionId}:${method}`;
    events.set(key, {
      resolve,
      timer: setTimeout(() => {
        events.delete(key);
        reject(new Error(`CDP event timed out: ${method}`));
      }, 45000),
    });
  });
}
const results = [];
writeFileSync(
  join(directory, "report.json"),
  JSON.stringify({
    status: "incomplete",
    scope: "Local read-only browser check has started",
  }) + "\n",
);
try {
  const { targetId } = await call("Target.createTarget", {
    url: "about:blank",
  });
  const { sessionId } = await call("Target.attachToTarget", {
    targetId,
    flatten: true,
  });
  await call("Page.enable", {}, sessionId);
  await call("Page.bringToFront", {}, sessionId);
  await call(
    "Fetch.enable",
    { patterns: [{ urlPattern: "*", requestStage: "Request" }] },
    sessionId,
  );
  await call(
    "Emulation.setFocusEmulationEnabled",
    { enabled: true },
    sessionId,
  );
  const evaluate = async (expression) => {
    const r = await call(
      "Runtime.evaluate",
      {
        expression,
        returnByValue: true,
        awaitPromise: true,
        includeCommandLineAPI: true,
      },
      sessionId,
    );
    if (r.exceptionDetails)
      throw new Error(
        r.exceptionDetails.exception?.description ?? r.exceptionDetails.text,
      );
    return r.result.value;
  };
  // Poll from Node: Chrome's injected command-line API is scoped to each evaluation,
  // so retaining getEventListeners in an asynchronous page callback can hang.
  const poll = async (expression, timeout = 10000) => {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      if (await evaluate(expression)) return;
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    throw new Error("Timed out waiting for " + expression);
  };
  const load = async (url, width) => {
    console.log("Checking", width, url);
    await call(
      "Emulation.setDeviceMetricsOverride",
      { width, height: 1100, deviceScaleFactor: 1, mobile: false },
      sessionId,
    );
    const loaded = once("Page.loadEventFired", sessionId);
    const navigation = await call("Page.navigate", { url }, sessionId);
    // Removing a hash can be same-document navigation. This helper promises a
    // fresh document and readiness checks, so explicitly reload in that case.
    if (!navigation.loaderId) await call("Page.reload", {}, sessionId);
    await loaded;
    await poll('Boolean(document.querySelector("main h1"))', 30000);
  };
  const key = async (key, code, modifiers = 0) => {
    await call(
      "Input.dispatchKeyEvent",
      {
        type: "keyDown",
        key,
        code,
        modifiers,
        windowsVirtualKeyCode: {
          Enter: 13,
          Tab: 9,
          Escape: 27,
          KeyA: 65,
          KeyK: 75,
          Slash: 191,
        }[code],
        ...(key === "Enter" ? { text: "\r" } : {}),
        ...(code === "KeyA" && modifiers ? { commands: ["selectAll"] } : {}),
      },
      sessionId,
    );
    await call(
      "Input.dispatchKeyEvent",
      { type: "keyUp", key, code, modifiers },
      sessionId,
    );
  };
  const click = async (selector) => {
    const box = await evaluate(
      `(()=>{const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}})()`,
    );
    await call(
      "Input.dispatchMouseEvent",
      { type: "mousePressed", button: "left", clickCount: 1, ...box },
      sessionId,
    );
    await call(
      "Input.dispatchMouseEvent",
      { type: "mouseReleased", button: "left", clickCount: 1, ...box },
      sessionId,
    );
  };
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };

  const picture = async (name) => {
    const shot = await call(
      "Page.captureScreenshot",
      { format: "png" },
      sessionId,
    );
    writeFileSync(
      join(directory, name + ".png"),
      Buffer.from(shot.data, "base64"),
    );
  };

  const pages = [
    { page: "home", path: "/" },
    { page: "explore", path: "/explore?type=tools&q=github" },
    { page: "apds", path: "/standards/agentpm/1.0.0" },
  ];
  for (const { page, path } of pages) {
    for (const width of [1440, 768, 390]) {
      await load(new URL(path, baseUrl).href, width);
      await evaluate(
        `document.fonts.ready.then(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))`,
      );
      await poll(
        `Boolean(document.documentElement.style.getPropertyValue('--site-header-height'))`,
        20000,
      );
      const facts = await evaluate(
        `(()=>({url:location.href,title:document.title,heading:document.querySelector('main h1')?.textContent,viewport:innerWidth,documentWidth:document.documentElement.scrollWidth,headerCount:document.querySelectorAll('body header').length,footerCount:document.querySelectorAll('body footer').length,headerHeight:document.querySelector('body header')?.getBoundingClientRect().height,canonical:document.querySelector('link[rel="canonical"]')?.href,firstRule:!!document.getElementById('apds-id-001')}))()`,
      );
      assert(
        facts.documentWidth <= width,
        "No page-wide overflow: " + page + " " + width,
      );
      assert(
        facts.headerCount === 1 && facts.footerCount === 1,
        "One shared header/footer: " + page + " " + width,
      );
      assert(
        !/not found|404|application error/i.test(facts.heading ?? ""),
        "Expected public page content",
      );
      if (page === "apds")
        assert(facts.firstRule, "Deployed APDS rule anchors available");
      await picture(page + "-" + width);
      results.push({
        page,
        width,
        status: "pass",
        screenshot: page + "-" + width + ".png",
        ...facts,
      });
      if (page === "home") {
        await evaluate(
          `document.querySelector('body footer').scrollIntoView({block:'end'})`,
        );
        await picture("footer-" + width);
        results.push({
          page: "footer",
          width,
          status: "captured",
          screenshot: "footer-" + width + ".png",
        });
      }
    }
  }
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(
      {
        status: "pass",
        capturedAt: new Date().toISOString(),
        scope:
          "Anonymous public production after-captures in an isolated Chrome profile; only GET/HEAD allowed. Layout/availability captures, not a new all-kind, authenticated/private or Runner acceptance run.",
        blockedMethods,
        results,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(
    "PASS: 12 production after-captures at desktop/tablet/narrow widths",
  );
} catch (error) {
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(
      {
        status: "failed",
        capturedAt: new Date().toISOString(),
        error: String(error),
        results,
        blockedMethods,
      },
      null,
      2,
    ) + "\n",
  );
  throw error;
} finally {
  await call("Browser.close").catch(() => browser.kill());
}
