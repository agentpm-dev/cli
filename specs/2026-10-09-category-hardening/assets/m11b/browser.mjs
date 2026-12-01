// M11B actual Next navigation and sharing checks against the synthetic local preview.
// Isolated Chrome profile; all requests except GET/HEAD are blocked.
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const directory = process.argv[2];
if (!directory)
  throw new Error(
    "Usage: node browser.mjs <output-directory> [local-base-url]",
  );
const baseUrl = new URL(process.argv[3] ?? "http://127.0.0.1:3000");
if (!["localhost", "127.0.0.1", "[::1]"].includes(baseUrl.hostname))
  throw new Error("Use a local app; this check does not target production");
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
    `--user-data-dir=${mkdtempSync(join(tmpdir(), "m11b-browser-"))}`,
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
    await poll('Boolean(document.querySelector("h2"))', 30000);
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

  await call("Browser.grantPermissions", {
    origin: baseUrl.origin,
    permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"],
  });
  let copies = 0;
  for (const width of [320, 390, 768, 1440]) {
    await load(baseUrl.origin + "/", width);
    await poll(
      "Boolean(document.querySelector('[data-agent-package-card] a[href^=\"/agents/\"]'))",
      30000,
    );
    const link = await evaluate(
      "document.querySelector('[data-agent-package-card] a[href^=\"/agents/\"]').getAttribute('href')",
    );
    assert(
      !link.includes("#t"),
      "Card navigation must not focus the whole page container",
    );
    await evaluate(
      "document.querySelector('[data-agent-package-card]').scrollIntoView({block:'center'})",
    );
    await evaluate(
      "new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))",
    );
    const facts = await evaluate(
      `(()=>{const card=document.querySelector('[data-agent-package-card]'),r=card.getBoundingClientRect();return{scrollWidth:document.documentElement.scrollWidth,right:r.right,left:r.left,command:card.querySelector('code')?.textContent}})()`,
    );
    assert(
      facts.scrollWidth <= width &&
        facts.right <= width + 1 &&
        facts.left >= -1,
      "Card stays in viewport",
    );
    const shot = await call(
      "Page.captureScreenshot",
      { format: "png" },
      sessionId,
    );
    if (width === 390 || width === 1440)
      writeFileSync(
        join(directory, "web-card-" + width + ".png"),
        Buffer.from(shot.data, "base64"),
      );
    await click('[data-agent-package-card] a[href^="/agents/"]');
    await poll("Boolean(document.getElementById('t'))", 30000);
    await poll("document.readyState==='complete'", 30000);
    const focus = await evaluate(
      `(()=>{const root=document.getElementById('t'),css=getComputedStyle(root);return{hash:location.hash,active:document.activeElement.tagName,rootFocused:document.activeElement===root,outline:css.outlineStyle,width:css.outlineWidth}})()`,
    );
    assert(
      focus.hash !== "#t",
      "Canonical navigation avoids page-container fragment focus",
    );
    assert(
      focus.outline === "none" || focus.width === "0px",
      "No full-page focus halo",
    );
    await evaluate(
      "document.getElementById('package-top').scrollIntoView({block:'start'})",
    );
    if (width === 1440) {
      const shot = await call(
        "Page.captureScreenshot",
        { format: "png" },
        sessionId,
      );
      writeFileSync(
        join(directory, "detail-navigation.png"),
        Buffer.from(shot.data, "base64"),
      );
    }
    const summary = await evaluate(
      "[...document.querySelectorAll('summary')].find(s=>s.textContent==='Share this Agent Package')?.textContent",
    );
    assert(!!summary, "Public detail offers sharing");
    await evaluate(
      "[...document.querySelectorAll('summary')].find(s=>s.textContent==='Share this Agent Package').click()",
    );
    await poll(
      "Boolean(document.querySelector('button[aria-label=\"Copy Share Agent Package Card\"]'))",
    );
    await evaluate(
      "document.querySelector('button[aria-label=\"Copy Share Agent Package Card\"]').scrollIntoView({block:'center'})",
    );
    for (const mode of ["latest", "1.0.0"]) {
      await evaluate(
        `(()=>{const s=document.querySelector('select[aria-label="Card version"]');s.value=${JSON.stringify(mode)};s.dispatchEvent(new Event('change',{bubbles:true}));})()`,
      );
      for (const format of ["Markdown", "HTML", "BBCode"]) {
        await evaluate(
          `(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent===${JSON.stringify(format)});b.click();})()`,
        );
        await evaluate("new Promise(resolve=>requestAnimationFrame(resolve))");
        const expected = await evaluate(
          "document.querySelector('button[aria-label=\"Copy Share Agent Package Card\"]').parentElement.querySelector('code').textContent",
        );
        assert(
          expected.includes("/" + mode + "/card.png"),
          "Snippet selector binds image",
        );
        assert(
          expected.includes("/v" + mode + "/overview"),
          "Snippet selector binds destination",
        );
        await click('button[aria-label="Copy Share Agent Package Card"]');
        await poll(
          "document.querySelector('button[aria-label=\"Copy Share Agent Package Card\"]').title==='Copied'",
        );
        assert(
          (await evaluate("navigator.clipboard.readText()")) === expected,
          "Full wrapper copied intact",
        );
        copies++;
      }
    }
    const full = await evaluate("document.documentElement.scrollWidth");
    assert(full <= width, "Expanded sharing has no page overflow");
    results.push({
      width,
      card: facts,
      navigationFocus: focus,
      expandedScrollWidth: full,
    });
    if (width === 390) {
      const shot = await call(
        "Page.captureScreenshot",
        { format: "png" },
        sessionId,
      );
      writeFileSync(
        join(directory, "sharing-mobile.png"),
        Buffer.from(shot.data, "base64"),
      );
    }
  }
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(
      {
        status: "pass",
        scope:
          "Actual local Next.js app and Registry; no production requests or package execution. Anonymous isolated Chrome; non-read HTTP methods blocked.",
        results,
        exactClipboardComparisons: copies,
        blockedMethods,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(
    JSON.stringify({ checks: results.length, copies, blockedMethods }),
  );
} catch (error) {
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(
      { status: "failed", error: String(error), results },
      null,
      2,
    ) + "\n",
  );
  throw error;
} finally {
  await call("Browser.close").catch(() => browser.kill());
}
