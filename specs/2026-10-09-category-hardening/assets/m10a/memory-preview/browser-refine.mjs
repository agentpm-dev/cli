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

  const path = "/memory/77777777-7777-4777-8777-777777777777/v1.0.0/";
  for (const width of [1440, 768, 390, 320]) {
    await load(
      new URL(path + "contracts?contract=profile%3Apreference", baseUrl).href,
      width,
    );
    await evaluate(`document.querySelector('main h2').scrollIntoView()`);
    assert(
      await evaluate(`!document.querySelector('details[open]')`),
      "All contract/path/schema disclosures initially collapsed",
    );
    assert(
      await evaluate(
        `Array.from(document.querySelectorAll('h3')).some(h=>h.textContent==='Blueprint content fields') && document.querySelector('#memory-contract-envelope').compareDocumentPosition(Array.from(document.querySelectorAll('h3')).find(h=>h.textContent==='Blueprint content fields')) & Node.DOCUMENT_POSITION_PRECEDING`,
      ),
      "Authored content precedes envelope",
    );
    assert(
      await evaluate(
        `document.body.innerText.includes('Restricted')&&document.body.innerText.includes('A Yes annotation does not override other restrictions.')`,
      ),
      "Negative/positive governance is qualified",
    );
    assert(
      await evaluate(
        `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
      ),
      "No page overflow",
    );
    await picture("contracts-default-" + width);
    await evaluate(
      `document.querySelector('#memory-contract-envelope summary').focus()`,
    );
    await key("Enter", "Enter");
    assert(
      await evaluate(
        `document.querySelector('#memory-contract-envelope').open`,
      ),
      "Keyboard envelope inspection",
    );
    await evaluate(
      `document.querySelector('#memory-contract-envelope').open=false;document.querySelector('[aria-label="Field-level governance table"] summary').focus()`,
    );
    await key("Enter", "Enter");
    assert(
      await evaluate(
        `document.querySelector('[aria-label="Field-level governance table"] details').open && document.querySelector('[aria-label="Field-level governance table"]').innerText.includes('/properties/content/properties/summary')`,
      ),
      "Exact annotation pointer remains keyboard accessible",
    );
    await picture("governance-path-" + width);
    await load(
      new URL(
        path + "contracts?contract=profile%3Apreference&governance",
        baseUrl,
      ).href,
      width,
    );
    await evaluate(
      `document.querySelector('[aria-label="Field-level governance table"]').scrollIntoView()`,
    );
    assert(
      await evaluate(
        `document.querySelectorAll('[aria-label="Field-level governance table"] tbody tr').length===32`,
      ),
      "All 32 annotations retained in compact table",
    );
    assert(
      await evaluate(
        `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
      ),
      "Large governance table fits the page",
    );
    assert(
      await evaluate(
        `(()=>{const region=document.querySelector('[aria-label="Field-level governance table"]');return region.scrollWidth<=region.clientWidth+1})()`,
      ),
      "All four governance columns fit without horizontal scrolling: " +
        JSON.stringify(
          await evaluate(
            `(()=>{const r=document.querySelector('[aria-label="Field-level governance table"]');return {client:r.clientWidth,scroll:r.scrollWidth}})()`,
          ),
        ),
    );
    await picture("governance-dense-" + width);
    await load(
      new URL(path + "lifecycle#memory-operation-refresh_profile", baseUrl)
        .href,
      width,
    );
    await poll(
      `document.activeElement.id==='memory-operation-refresh_profile'`,
    );
    assert(
      await evaluate(
        `document.activeElement.innerText.includes('Every 14 days')&&document.activeElement.innerText.includes('P14D')&&document.activeElement.innerText.includes('Authored eligibility')`,
      ),
      "Human interval retains exact declaration and runtime qualifier",
    );
    assert(
      await evaluate(
        `!document.querySelector('details[open]')&&document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
      ),
      "Operation JSON begins closed and page fits",
    );
    await picture("lifecycle-interval-" + width);
    results.push({
      width,
      status: "pass",
      checks: [
        "content first",
        "collapsed metadata/envelope/raw schema",
        "32 governance annotations",
        "exact pointers",
        "qualified positive sharing",
        "human interval with original value",
        "keyboard/no body overflow",
      ],
    });
  }
  await load(new URL(path + "overview", baseUrl).href, 390);
  assert(
    await evaluate(`!document.querySelector('details[open]')`),
    "Build metadata/index and all other Overview disclosures begin closed",
  );
  await evaluate(`document.querySelector('#memory-technical summary').focus()`);
  await key("Enter", "Enter");
  assert(
    await evaluate(
      `Array.from(document.querySelectorAll('#memory-technical details')).every(d=>!d.open)`,
    ),
    "Opening technical details does not expand build/index JSON",
  );
  results.push({
    tab: "overview",
    status: "pass",
    checks: ["raw build/index closed independently"],
  });
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(
      {
        status: "pass",
        scope:
          "Actual production Memory components/CSS with synthetic adapters; content/envelope/governance/trigger visual refinement only. No runtime execution or live private Registry claim.",
        results,
        blockedMethods,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(
    "PASS refined Memory content-first contracts, compact governance, trigger readability and default-collapsed raw data",
  );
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
