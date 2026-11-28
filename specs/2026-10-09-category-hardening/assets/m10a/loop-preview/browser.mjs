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

  const path = "/loops/99999999-9999-4999-8999-999999999999/v1.0.0/";
  for (const width of [1440, 768, 390, 320]) {
    await load(new URL(path + "overview", baseUrl).href, width);
    assert(
      await evaluate(
        `Boolean(document.querySelector('[aria-label="Workflow summary"]')) && !document.querySelector('details[open]')`,
      ),
      "Actual workflow, metadata initially closed",
    );
    assert(
      await evaluate(
        `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
      ),
      "No body overflow",
    );
    assert(
      await evaluate(
        `[...document.querySelectorAll('[aria-label="Workflow summary"] a[aria-label^="Inspect "]')].map(h=>h.textContent).join(',')==='assess,investigate,respond'`,
      ),
      "Entry-first reading order, independent of declaration order",
    );
    assert(
      await evaluate(
        `document.body.innerText.includes('display order is not execution order')&&document.querySelector('#loop-phase-respond [title="Denied by Loop"]').classList.contains('line-through')&&document.body.innerText.includes('16 steps')`,
      ),
      "Flow, access and limit qualifiers",
    );
    assert(
      await evaluate(
        `document.querySelector('button[aria-label="Copy Install"]').closest('.border-l-2').classList.contains('border-lime-500/70')`,
      ),
      "Install accent uses Loop lime",
    );
    const manifest = await evaluate(
      `JSON.parse(document.querySelector('#source pre').textContent)`,
    );
    if (width === 1440)
      writeFileSync(
        join(directory, "agent.json"),
        JSON.stringify(manifest, null, 2) + "\n",
      );
    await picture("overview-" + width);
    await evaluate(
      `document.querySelector('button[aria-label="Copy Install"]').focus()`,
    );
    await key("Enter", "Enter");
    await poll(
      `document.querySelector('button[aria-label="Copy Install"]').title==='Copied'`,
    );
    assert(
      await evaluate(
        `navigator.clipboard.readText().then(t=>t==='agentpm install @fixture/support-workflow@1.0.0')`,
      ),
      "Exact selected install copied",
    );
    await evaluate(
      `[...document.querySelectorAll('h2')].find(h=>h.textContent==='Phases & transitions').scrollIntoView()`,
    );
    await picture("workflow-" + width);
    await evaluate(
      `document.querySelector('a[href="#loop-phase-respond"]').focus()`,
    );
    await key("Enter", "Enter");
    await poll(`document.activeElement.id==='loop-phase-respond'`);
    await poll(
      `document.querySelector('#loop-phase-respond').getBoundingClientRect().top>=document.querySelector('[data-package-tabs]').getBoundingClientRect().bottom-2`,
    );
    await picture("phase-focus-" + width);
    await evaluate(`location.hash='#source'`);
    await poll(`document.activeElement.id==='source'`);
    await poll(
      `document.querySelector('#source').getBoundingClientRect().top>=document.querySelector('[data-package-tabs]').getBoundingClientRect().bottom-2`,
    );
    results.push({
      width,
      mode: "overview",
      status: "pass",
      checks: [
        "real branching/cyclic workflow",
        "entry-first, not execution sequence",
        "collapsed access/raw source",
        "exact selected copy",
        "lime install accent",
        "keyboard phase/source focus below both docks",
        "no overflow",
      ],
    });
    await load(
      new URL(path + "phases#loop-contract-phase-respond", baseUrl).href,
      width,
    );
    await poll(`document.activeElement.id==='loop-contract-phase-respond'`);
    assert(
      await evaluate(
        `document.body.innerText.includes('Yield control to another system.')&&!document.querySelector('details[open]')`,
      ),
      "Outcome descriptions retained, raw/access disclosures closed",
    );
    assert(
      await evaluate(
        `(()=>{const row=[...document.querySelectorAll('#loop-contract-phase-respond [aria-label="respond outcomes"] > li')].find(r=>r.querySelector('code').textContent==='escalate');return row.querySelectorAll('code').length===1&&row.innerText.includes('Yield control to another system.')&&row.innerText.includes('$handoff')})()`,
      ),
      "Single outcome row includes description and exact destination",
    );
    assert(
      await evaluate(
        `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
      ),
      "Merged outcome contracts fit the viewport",
    );
    await picture("contracts-" + width);
    await evaluate(
      `document.querySelector('#loop-contract-phase-respond summary').focus()`,
    );
    await key("Enter", "Enter");
    assert(
      await evaluate(
        `document.querySelector('#loop-contract-phase-respond details').open&&document.querySelector('#loop-contract-phase-respond details').innerText.includes('Denied by Loop')`,
      ),
      "Access inspected by keyboard, explicit false retained",
    );
    await picture("access-" + width);
    await evaluate(
      `document.querySelector('#loop-contract-phase-assess summary').focus()`,
    );
    await key("Enter", "Enter");
    assert(
      await evaluate(
        `document.querySelector('#loop-contract-phase-assess details').innerText.includes('No Loop access restrictions declared for this phase.')&&!document.querySelector('#loop-contract-phase-assess details').innerText.includes('Not declared')`,
      ),
      "Unspecified access uses one qualified message",
    );
    await picture("undeclared-access-" + width);
    results.push({ width, mode: "phases", status: "pass" });
  }
  for (const mode of [
    "minimal",
    "dense",
    "legacy",
    "unsupported",
    "unknown",
    "unreachable",
    "no-terminal",
    "withheld",
  ]) {
    await load(new URL(path + "overview?" + mode, baseUrl).href, 390);
    assert(
      await evaluate(
        `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
      ),
      "State fits narrow page: " + mode,
    );
    if (mode === "minimal")
      assert(
        await evaluate(
          `document.querySelector('[aria-label="one outcome destinations"]').innerText.includes('complete')&&!document.body.innerText.includes('Failure handling')`,
        ),
        "Implicit complete, absent optional policies",
      );
    if (mode === "dense") {
      await evaluate(`location.hash='#loop-phase-phase-19'`);
      await poll(`document.activeElement.id==='loop-phase-phase-19'`);
      assert(
        await evaluate(
          `document.querySelector('#loop-phase-phase-19').closest('details').open&&document.body.innerText.includes('phase-19: Long authored')`,
        ),
        "Cross-phase anchor expands long workflow",
      );
    }
    if (["unsupported", "unknown", "unreachable", "no-terminal"].includes(mode))
      assert(
        await evaluate(
          `!document.querySelector('[aria-label="Workflow summary"]')&&Boolean(document.querySelector('#source pre'))`,
        ),
        "Invalid workflow unavailable with full source",
      );
    if (mode === "legacy")
      assert(
        await evaluate(
          `document.body.innerText.includes('Legacy Loop interpretation; not verified APDS conformance.')`,
        ),
        "Legacy qualified",
      );
    await picture(mode + "-390");
    results.push({ mode, width: 390, status: "pass" });
  }
  await load(new URL(path + "readme#readme-usage", baseUrl).href, 390);
  await poll(`document.activeElement.id==='readme-usage'`);
  assert(
    await evaluate(
      `document.body.innerText.includes('Synthetic author prose.')`,
    ),
    "Author README retained",
  );
  await picture("readme-390");
  results.push({ mode: "readme", status: "pass" });
  await load(
    new URL(path.replace("v1.0.0", "v2.0.0") + "overview", baseUrl).href,
    1440,
  );
  assert(
    await evaluate(
      `document.querySelector('#source pre').textContent.includes('"version": "2.0.0"')&&document.body.innerText.includes('@fixture/support-workflow@2.0.0')`,
    ),
    "Actual selected release reflected in source/install",
  );
  results.push({ mode: "version-switch", status: "pass" });
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(
      {
        status: "pass",
        scope:
          "Production Loop route/components/styles with explicit synthetic RSC/router/auth adapters; no real Registry authorization, SDK execution or model/provider calls.",
        results,
        blockedMethods,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(
    "PASS Loop responsive workflow, policies, exact source/version, invalid/dense states and keyboard anchors",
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
