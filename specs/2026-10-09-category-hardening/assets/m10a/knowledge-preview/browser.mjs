// Optional T-WEB-12 verification against an already running local web app.
// Isolated Chrome profile; all requests except GET/HEAD are blocked.
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const directory = process.argv[2];
if (!directory)
  throw new Error(
    "Usage: node scripts/check-agent-detail-browser.mjs <output-directory> [local-base-url]",
  );
const baseUrl = new URL(process.argv[3] ?? "http://localhost:3000");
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
    `--user-data-dir=${mkdtempSync(join(tmpdir(), "m9a-browser-"))}`,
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
  const path =
    "/knowledge/66666666-6666-4666-8666-666666666666/v1.0.0/overview";
  for (const width of [1440, 768, 390, 320]) {
    await load(new URL(path, baseUrl).href, width);
    const dimensions = await evaluate(
      `({canvas:document.documentElement.clientWidth,body:document.documentElement.scrollWidth})`,
    );
    assert(dimensions.body <= dimensions.canvas, "No body overflow " + width);
    assert(
      await evaluate(
        `document.querySelector('#package-top').textContent.includes('Context mode')`,
      ),
      "Declared context badge",
    );
    assert(
      await evaluate(
        `!document.body.textContent.includes('agentpm run ')&&!document.body.textContent.includes('agentpm harness ')&&![...document.querySelectorAll('button')].some(b=>b.textContent==='Query')`,
      ),
      "No standalone Run or context Query",
    );
    await picture("header-" + width);
    await evaluate(
      `(()=>{navigator.clipboard.writeText=async text=>{window.lastCopy=text};document.querySelector('[aria-label="Copy Install"]').focus()})()`,
    );
    await key("Enter", "Enter");
    await poll(
      `window.lastCopy==='agentpm install @fixture/support-playbook@1.0.0'`,
    );
    await evaluate(
      `document.querySelector('#knowledge-content').scrollIntoView()`,
    );
    await picture("content-" + width);
    await evaluate(`location.hash='source'`);
    await poll(`document.activeElement.id==='source'`);
    const jump = await evaluate(
      `({target:document.activeElement.getBoundingClientRect().top,tabs:document.querySelector('[data-package-tabs]').getBoundingClientRect().bottom})`,
    );
    assert(jump.target >= jump.tabs - 2, "Source jump clears sticky bars");
    await picture("source-" + width);
    results.push({ width, dimensions, jump, keyboardCopy: true });
  }
  for (const width of [1440, 390, 320]) {
    await load(new URL(path + "?vector", baseUrl).href, width);
    assert(
      await evaluate(
        `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
      ),
      "Vector no overflow",
    );
    assert(
      await evaluate(
        `document.querySelector('#package-top').textContent.includes('Vector mode')`,
      ),
      "Declared vector badge",
    );
    await evaluate(
      `document.querySelector('#get-started [aria-label="Copy Inspect / query"]').scrollIntoView()`,
    );
    await evaluate(
      `Array.from(document.querySelectorAll('button')).find(b=>b.textContent==='Query').click()`,
    );
    assert(
      await evaluate(
        `document.body.textContent.includes('agentpm knowledge query @fixture/support-playbook@1.0.0 --vector-json query.json')`,
      ),
      "Actual compatible-vector CLI command",
    );
    await picture("vector-header-" + width);
    await evaluate(
      `document.querySelector('#knowledge-content').scrollIntoView()`,
    );
    await picture("vector-content-" + width);
    results.push({ width, mode: "vector", status: "pass" });
  }
  for (const mode of [
    "legacy",
    "unsupported",
    "empty",
    "private",
    "dense",
    "unknown",
  ]) {
    await load(new URL(path + "?" + mode, baseUrl).href, 390);
    assert(
      await evaluate(
        `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
      ),
      "No overflow " + mode,
    );
    if (mode === "unsupported" || mode === "unknown")
      assert(
        await evaluate(
          `!document.querySelector('#knowledge-content')&&!document.querySelector('[aria-label="Copy Load"]')`,
        ),
        "Unknown/unsupported interpretation withheld",
      );
    if (mode === "empty")
      assert(
        await evaluate(
          `document.querySelector('#knowledge-provenance').textContent.includes('No build provenance declared for this version.') && document.querySelector('#knowledge-provenance').textContent.includes('Not declared')`,
        ),
        "Absent provenance remains visible",
      );
    if (mode === "private")
      assert(
        await evaluate(
          `!document.querySelector('#evidence').textContent.includes('Passed')`,
        ),
        "Unavailable evidence remains qualified",
      );
    if (mode === "dense") {
      await evaluate(
        `document.querySelector('#knowledge-content details').open=true;document.querySelector('#knowledge-content').scrollIntoView()`,
      );
      assert(
        await evaluate(
          `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
        ),
        "Expanded long paths wrap",
      );
    }
    await picture(mode + "-390");
    results.push({ mode, status: "pass" });
  }
  await load(
    new URL(path.replace("/overview", "/readme") + "#readme-usage", baseUrl)
      .href,
    390,
  );
  await poll(`document.activeElement.id==='readme-usage'`);
  assert(
    await evaluate(
      `document.activeElement.getBoundingClientRect().top>=document.querySelector('[data-package-tabs]').getBoundingClientRect().bottom-2`,
    ),
    "README heading clears both bars",
  );
  await picture("readme-390");
  results.push({ tab: "readme", status: "pass" });
  await load(new URL(path, baseUrl).href, 1440);
  await evaluate(
    `document.querySelector('[data-package-title-row] select').value='v2.0.0';document.querySelector('[data-package-title-row] select').dispatchEvent(new Event('change',{bubbles:true}));`,
  );
  await poll(
    `document.body.textContent.includes('agentpm install @fixture/support-playbook@2.0.0')`,
  );
  assert(
    await evaluate(
      `document.querySelector('#source a').getAttribute('href').includes('/2.0.0/')`,
    ),
    "Exact selected source updates",
  );
  results.push({ versionSwitch: "2.0.0", status: "pass" });
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(
      {
        status: "pass",
        scope:
          "Actual production Knowledge components and CSS with synthetic data/router/auth/analytics adapters; not live Next/API/auth or query execution verification",
        results,
        blockedMethods,
      },
      null,
      2,
    ) + "\n",
  );
  console.log("PASS Knowledge visual/keyboard/anchor/version checks");
} catch (error) {
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(
      { status: "failed", error: String(error), results, blockedMethods },
      null,
      2,
    ) + "\n",
  );
  throw error;
} finally {
  await call("Browser.close").catch(() => browser.kill());
}
