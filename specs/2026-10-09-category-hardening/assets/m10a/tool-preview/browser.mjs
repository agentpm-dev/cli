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
  const path = "/tools/11111111-1111-4111-8111-111111111111/v1.0.0/overview";
  if (process.argv.includes("--before-only")) {
    for (const width of [1440, 390]) {
      await load(new URL(path + "?before", baseUrl).href, width);
      await picture("before-" + width);
      results.push({ width, mode: "before" });
    }
  } else {
    for (const width of [1440, 768, 390, 320]) {
      await load(new URL(path, baseUrl).href, width);
      await poll("Boolean(document.querySelector('[data-package-detail]'))");
      const dimensions = await evaluate(
        `({canvas:document.documentElement.clientWidth,body:document.documentElement.scrollWidth,heading:document.querySelector('h1').textContent})`,
      );
      assert(dimensions.body <= dimensions.canvas, "Body overflow at " + width);
      assert(
        await evaluate(
          `document.querySelector('#package-top').textContent.includes('python 3.11')`,
        ),
        "Runtime badge is visible",
      );
      assert(
        await evaluate(
          `document.querySelector('#package-top').textContent.includes('Pinned distributions')`,
        ),
        "Recorded pins appear at a glance",
      );
      assert(
        await evaluate(
          `![...document.querySelectorAll('summary')].some(el=>el.textContent.includes('Other shells'))`,
        ),
        "No duplicate other-shell disclosure",
      );
      await picture("header-" + width);
      await evaluate(
        `document.querySelector('#tool-interface').scrollIntoView()`,
      );
      await picture("interface-" + width);
      await evaluate(
        `(()=>{const summary=[...document.querySelectorAll('#tool-runtime summary')].find(el=>el.textContent.includes('Resolved environment'));summary.click();summary.scrollIntoView()})()`,
      );
      await picture("resolved-" + width);
      assert(
        await evaluate(
          `document.querySelector('#tool-runtime').textContent.includes('sha256:'+'a'.repeat(64))`,
        ),
        "Full resolution hashes retained",
      );
      await evaluate(
        `document.querySelector('a[href="#tool-runtime-environment"]').click()`,
      );
      await poll(`document.activeElement.id==='tool-runtime-environment'`);
      const jump = await evaluate(
        `({target:document.activeElement.getBoundingClientRect().top,tabs:document.querySelector('[data-package-tabs]').getBoundingClientRect().bottom})`,
      );
      assert(
        jump.target >= jump.tabs - 2,
        "Environment jump clears sticky tabs",
      );
      await evaluate(
        `(()=>{navigator.clipboard.writeText=async text=>{window.lastCopy=text};document.querySelector('[aria-label="Copy variable name DEMO_API_KEY"]').focus()})()`,
      );
      await poll(
        `document.activeElement.getAttribute('aria-label')==='Copy variable name DEMO_API_KEY'`,
      );
      await key("Enter", "Enter");
      await poll(`window.lastCopy==='DEMO_API_KEY'`);
      assert(
        await evaluate(`window.lastCopy==='DEMO_API_KEY'`),
        "Variable copying is name only",
      );
      await picture("environment-" + width);
      await evaluate(`location.hash='source'`);
      await poll(`document.activeElement.id==='source'`);
      assert(
        await evaluate(
          `document.querySelector('#source pre').textContent.includes('"kind": "tool"')`,
        ),
        "Full source retained",
      );
      await picture("source-" + width);
      results.push({ width, dimensions, jump, keyboardEnvironmentCopy: true });
    }
    for (const mode of ["legacy", "unsupported", "empty", "complex", "node"]) {
      await load(new URL(path + "?" + mode, baseUrl).href, 390);
      const state = await evaluate(
        `({canvas:document.documentElement.clientWidth,body:document.documentElement.scrollWidth,hasRun:!!document.querySelector('[aria-label="Copy Run"]'),hasInterface:!!document.querySelector('#tool-interface'),source:!!document.querySelector('#source')})`,
      );
      assert(state.body <= state.canvas, "Negative overflow " + mode);
      if (mode === "unsupported")
        assert(
          !state.hasRun && !state.hasInterface,
          "Unsupported standard is not interpreted",
        );
      assert(state.source, "Source remains available");
      if (mode === "node") {
        assert(
          await evaluate(
            `document.querySelector('#package-top').textContent.includes('node 20')`,
          ),
          "Node runtime badge is visible",
        );
        assert(
          await evaluate(
            `!document.querySelector('#package-top').textContent.includes('Pinned distributions')`,
          ),
          "Node pins are not invented",
        );
      }
      await picture(mode + "-390");
      results.push({ mode, ...state });
    }
    await load(new URL(path, baseUrl).href, 1440);
    await evaluate(
      `document.querySelector('[data-package-title-row] select').value='v2.0.0';document.querySelector('[data-package-title-row] select').dispatchEvent(new Event('change',{bubbles:true}));`,
    );
    await poll(
      `document.querySelector('[data-package-title-row] select')?.value==='v2.0.0' && document.body.textContent.includes('agentpm install @fixture/summarize-text@2.0.0')`,
    );
    assert(
      await evaluate(
        `document.querySelector('#source a').getAttribute('href').includes('/2.0.0/')`,
      ),
      "Version selection updates exact source",
    );
    results.push({ versionSwitch: "2.0.0", status: "pass" });
    await load(
      new URL(path.replace("/overview", "/readme") + "#readme-setup", baseUrl)
        .href,
      390,
    );
    await poll(`document.activeElement.id==='readme-setup'`);
    const readmeJump = await evaluate(
      `({target:document.activeElement.getBoundingClientRect().top,tabs:document.querySelector('[data-package-tabs]').getBoundingClientRect().bottom})`,
    );
    assert(
      readmeJump.target >= readmeJump.tabs - 2,
      "README jump clears both docks",
    );
    await picture("readme-390");
    results.push({ readmeJump });
  }
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(
      {
        status: "pass",
        scope:
          "Actual Tool route/components/CSS with isolated synthetic data, Next router/link, Clerk and analytics adapters; not live Next/auth/API verification",
        blockedMethods,
        results,
      },
      null,
      2,
    ) + "\n",
  );
  console.log("PASS Tool visual/keyboard/anchor/version checks");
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
