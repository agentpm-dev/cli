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

  const path = "/profiles/88888888-8888-4888-8888-888888888888/v1.0.0/";
  for (const width of [1440, 768, 390, 320]) {
    await load(new URL(path + "overview", baseUrl).href, width);
    assert(
      await evaluate(
        `Boolean(document.querySelector('#profile-guidance')) && Boolean(document.querySelector('#profile-constraints'))`,
      ),
      "Both semantic panels render",
    );
    assert(
      await evaluate(`!document.querySelector('details[open]')`),
      "Writing/audience/principles/source all initially closed",
    );
    assert(
      await evaluate(
        `!document.querySelector('#profile-constraints').innerText.includes('Not asserted')&&!document.querySelector('#profile-constraints').innerText.includes('Multimodal input')&&document.body.innerText.includes('do not prohibit capabilities')&&document.body.innerText.includes('Required')&&document.body.innerText.includes('Preferred')`,
      ),
      "Compatibility flags and intent are qualified",
    );
    assert(
      await evaluate(
        `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
      ),
      "No page overflow",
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
      `document.querySelector('button[aria-label="Copy Install"]').getAttribute('title')==='Copied'`,
    );
    assert(
      await evaluate(
        `navigator.clipboard.readText().then(t=>t==='agentpm install @fixture/support-response-style@1.0.0')`,
      ),
      "Install copies selected release exactly",
    );
    await evaluate(
      `document.querySelector('#profile-guidance').scrollIntoView()`,
    );
    await picture("guidance-" + width);
    assert(
      await evaluate(
        `(()=>{const headings=[...document.querySelectorAll('#profile-guidance h3')].map(h=>h.textContent);return headings.indexOf('Principles')>headings.indexOf('Objectives')&&headings.indexOf('Principles')<headings.indexOf('Communication')&&document.querySelector('#profile-guidance').innerText.includes('Prefer evidence over speculation.')})()`,
      ),
      "Principles visible before communication",
    );
    assert(
      await evaluate(
        `Boolean(document.querySelector('a[href="/docs/v0.1/agent.json/profiles#use-in-an-agent-package"]'))`,
      ),
      "Lightweight Agent usage documentation link",
    );
    await evaluate(
      `document.querySelector('#profile-guidance summary').focus()`,
    );
    await key("Enter", "Enter");
    assert(
      await evaluate(
        `document.querySelector('#profile-guidance details').open && document.querySelector('#profile-guidance').innerText.includes('Preferred vocabulary')`,
      ),
      "Writing details opens by keyboard",
    );
    await evaluate(
      `document.querySelector('#source').scrollIntoView();document.querySelector('#source').focus()`,
    );
    await poll(
      `document.querySelector('#source').getBoundingClientRect().top>=document.querySelector('[data-package-tabs]').getBoundingClientRect().bottom-2`,
    );
    await picture("source-" + width);
    results.push({
      width,
      mode: "overview",
      status: "pass",
      checks: [
        "semantic panels",
        "collapsed disclosures",
        "required/preferred intent",
        "unasserted rows hidden; exact source preserved",
        "full source",
        "keyboard",
        "no overflow",
      ],
    });
  }
  for (const mode of [
    "empty",
    "dense",
    "legacy",
    "unsupported",
    "unknown",
    "private",
    "recommended-only",
    "false-only",
  ]) {
    await load(new URL(path + "overview?" + mode, baseUrl).href, 390);
    assert(
      await evaluate(
        `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
      ),
      "State fits narrow page: " + mode,
    );
    if (mode === "empty")
      assert(
        await evaluate(
          `Boolean(document.querySelector('#profile-guidance'))&&!document.querySelector('#profile-constraints')&&!document.querySelector('#profile-guidance details')`,
        ),
        "Optional empty sections disappear",
      );
    if (mode === "dense") {
      await evaluate(
        `for(const s of document.querySelectorAll('summary'))if(s.textContent.includes('Show '))s.parentElement.open=true`,
      );
      assert(
        await evaluate(
          `document.querySelector('#profile-guidance').innerText.includes('Objective 19:')&&document.querySelector('#profile-constraints').innerText.includes('Instruction 11:')`,
        ),
        "All authored instructions retained",
      );
    }
    if (mode === "unsupported" || mode === "unknown")
      assert(
        await evaluate(
          `!document.querySelector('#profile-guidance')&&Boolean(document.querySelector('#source pre'))`,
        ),
        "Uninterpreted full source retained without inferred guidance",
      );
    if (mode === "recommended-only")
      assert(
        await evaluate(
          `document.querySelector('#profile-constraints').innerText.includes('No required capability expectations declared.')&&!document.querySelector('#profile-constraints').innerText.includes('Structured output')&&document.querySelector('#profile-constraints').innerText.includes('Tool use')`,
        ),
        "Only asserted recommendations listed",
      );
    if (mode === "false-only")
      assert(
        await evaluate(
          `!document.querySelector('#profile-constraints')&&JSON.parse(document.querySelector('#source pre').textContent).profile.compatibility.requires.structured_output===false`,
        ),
        "False-only compatibility omitted with complete source preserved",
      );
    if (mode === "legacy")
      assert(
        await evaluate(
          `document.body.innerText.includes('legacy compatibility only')`,
        ),
        "Legacy qualified",
      );
    if (mode === "dense")
      await evaluate(
        `document.querySelector('#profile-constraints').scrollIntoView()`,
      );
    await picture(mode + "-390");
    results.push({ mode, width: 390, status: "pass" });
  }
  await load(new URL(path + "readme#readme-usage", baseUrl).href, 390);
  await poll(`document.activeElement.id==='readme-usage'`);
  assert(
    await evaluate(
      `document.body.innerText.includes('Synthetic author prose.')&&document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
    ),
    "Selected README/anchor preserved",
  );
  await picture("readme-390");
  results.push({ mode: "readme", width: 390, status: "pass" });
  await load(
    new URL(path.replace("v1.0.0", "v2.0.0") + "overview", baseUrl).href,
    1440,
  );
  assert(
    await evaluate(
      `document.querySelector('#source pre').textContent.includes('"version": "2.0.0"')&&document.body.innerText.includes('@fixture/support-response-style@2.0.0')`,
    ),
    "Actual selected release reflected in source/install",
  );
  results.push({ mode: "version-switch", width: 1440, status: "pass" });
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(
      {
        status: "pass",
        scope:
          "Production Profile route/components/styles with explicit synthetic RSC/router/auth adapters; no real Registry authorization, SDK execution or model/provider calls.",
        results,
        blockedMethods,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(
    "PASS Profile responsive disclosures, exact source/version, advisory compatibility and unavailable states",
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
