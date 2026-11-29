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

  const path = "/memory/77777777-7777-4777-8777-777777777777/v1.0.0/overview";
  for (const width of [1440, 768, 390, 320]) {
    await load(new URL(path, baseUrl).href, width);
    await poll(`Boolean(document.querySelector('#memory-spaces'))`);
    assert(
      await evaluate(
        `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
      ),
      "Header no overflow " + width,
    );
    assert(
      await evaluate(
        `!document.body.innerText.includes('agentpm run ')&&!document.body.innerText.includes('agentpm harness ')`,
      ),
      "No execution command for declarative Blueprint",
    );
    await picture("header-" + width);
    await evaluate(
      `navigator.clipboard.writeText=async value=>window.lastCopy=value;document.querySelector('[aria-label="Copy Install"]').focus()`,
    );
    await key("Enter", "Enter");
    await poll(
      `window.lastCopy==='agentpm install @fixture/conversation-state@1.0.0'`,
    );
    await evaluate(`document.querySelector('#memory-spaces').scrollIntoView()`);
    await picture("overview-" + width);
    const contractLink = await evaluate(
      `Array.from(document.querySelectorAll('#memory-spaces a')).find(a=>a.textContent.trim().startsWith('preference')).getAttribute('href')`,
    );
    assert(
      contractLink.endsWith("/v1.0.0/contracts?contract=profile%3Apreference"),
      "Exact space/record/version contract link",
    );
    await evaluate(
      `document.querySelector('#memory-spaces details summary').focus()`,
    );
    await key("Enter", "Enter");
    assert(
      await evaluate(
        `document.querySelector('#memory-spaces details').open&&document.querySelector('#memory-spaces').innerText.includes('20 records')`,
      ),
      "Keyboard policy inspection",
    );
    await evaluate(
      `document.querySelector('#memory-technical summary').focus()`,
    );
    await key("Enter", "Enter");
    assert(
      await evaluate(`document.querySelector('#memory-technical').open`),
      "Build details disclosure",
    );
    await evaluate(`document.querySelector('[data-full-hash] button').focus()`);
    await key("Enter", "Enter");
    await poll(
      `document.querySelector('[data-full-hash] button').title==='Copied'`,
    );
    assert(
      await evaluate(
        `window.lastCopy===document.querySelector('[data-full-hash]').dataset.fullHash&&!document.querySelector('[data-full-hash] button').querySelector('rect')`,
      ),
      "Full build hash with copy/checkmark",
    );
    await poll(
      `Boolean(document.querySelector('[data-full-hash] button').querySelector('rect'))`,
    );
    assert(
      await evaluate(
        `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
      ),
      "Expanded build metadata wraps",
    );
    await picture("technical-" + width);
    await evaluate(`location.hash='source'`);
    await poll(`document.activeElement.id==='source'`);
    assert(
      await evaluate(
        `document.activeElement.getBoundingClientRect().top>=document.querySelector('[data-package-tabs]').getBoundingClientRect().bottom-2`,
      ),
      "Source clears sticky bars",
    );
    await picture("source-" + width);
    results.push({
      width,
      tab: "overview",
      status: "pass",
      copy: "exact install/full hash + icon/check/reset",
      policies: "keyboard accessible",
    });
  }
  for (const tab of ["lifecycle", "contracts"])
    for (const width of [1440, 390, 320]) {
      const suffix =
        tab === "contracts"
          ? "?contract=profile%3Apreference"
          : "#memory-operation-delete_profile";
      await load(
        new URL(path.replace("/overview", "/" + tab) + suffix, baseUrl).href,
        width,
      );
      if (tab === "lifecycle") {
        await poll(
          `document.activeElement.id==='memory-operation-delete_profile'`,
        );
        assert(
          await evaluate(
            `document.activeElement.innerText.includes('Cascade derived records')&&document.activeElement.innerText.includes('false')`,
          ),
          "Delete policy false preserved",
        );
        assert(
          await evaluate(
            `document.activeElement.getBoundingClientRect().top>=document.querySelector('[data-package-tabs]').getBoundingClientRect().bottom-2`,
          ),
          "Operation anchor clears bars",
        );
      } else {
        assert(
          await evaluate(
            `window.contractReads.length===1&&window.contractReads[0].version==='1.0.0'&&window.contractReads[0].space==='profile'&&window.contractReads[0].type==='preference'`,
          ),
          "Exact selected contract read",
        );
        await evaluate(
          `document.querySelector('#memory-contract-schema summary').focus()`,
        );
        await key("Enter", "Enter");
        assert(
          await evaluate(
            `document.querySelector('#memory-contract-schema').open&&document.querySelector('#memory-contract-schema pre').textContent.includes('x-agentpm-shareable')`,
          ),
          "Complete schema retained",
        );
        await evaluate(`document.querySelector('main h2').scrollIntoView()`);
      }
      assert(
        await evaluate(
          `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
        ),
        "Specialized tab has no body overflow",
      );
      await picture(tab + "-" + width);
      results.push({ width, tab, status: "pass" });
    }
  for (const mode of [
    "empty",
    "unknown",
    "legacy",
    "unsupported",
    "private",
    "dense",
  ]) {
    await load(new URL(path + "?" + mode, baseUrl).href, 390);
    if (mode === "empty")
      assert(
        await evaluate(
          `!document.querySelector('#memory-lifecycle')&&document.querySelector('#memory-spaces').innerText.includes('No spaces declared.')`,
        ),
        "No competing empty operations panel",
      );
    if (mode === "unknown" || mode === "unsupported")
      assert(
        await evaluate(
          `!document.querySelector('#memory-spaces')&&Boolean(document.querySelector('#source'))`,
        ),
        "Unavailable interpretation retains exact source",
      );
    if (mode === "dense") {
      await evaluate(
        `Array.from(document.querySelectorAll('#memory-spaces details')).find(d=>d.querySelector('summary').textContent.includes('Show')).open=true;Array.from(document.querySelectorAll('#memory-lifecycle details')).find(d=>d.querySelector('summary').textContent.includes('Show')).open=true;document.querySelector('#memory-spaces').scrollIntoView()`,
      );
      assert(
        await evaluate(
          `document.querySelector('#memory-spaces').innerText.includes('19')&&document.querySelector('#memory-lifecycle').innerText.includes('operation_11')`,
        ),
        "All twenty spaces and twelve operations retained",
      );
    }
    if (mode === "private")
      assert(
        await evaluate(
          `!document.querySelector('#evidence').innerText.includes('Passed')`,
        ),
        "Unavailable evidence does not become passing",
      );
    assert(
      await evaluate(
        `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
      ),
      "State has no body overflow",
    );
    await picture(mode + "-390");
    results.push({ mode, width: 390, status: "pass" });
  }
  for (const fault of ["broken", "mismatch"]) {
    await load(
      new URL(
        path.replace("/overview", "/contracts") +
          "?contract=profile%3Apreference&" +
          fault,
        baseUrl,
      ).href,
      390,
    );
    assert(
      await evaluate(
        `!document.body.innerText.includes('Field-level governance')&&document.body.innerText.includes('could not be rendered')`,
      ),
      "Unavailable/mismatched contract does not project governance",
    );
    results.push({ contractFault: fault, status: "pass" });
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
    "README anchor clears bars",
  );
  await picture("readme-390");
  results.push({ tab: "readme", status: "pass" });
  await load(new URL(path, baseUrl).href, 1440);
  await evaluate(
    `document.querySelector('[data-package-title-row] select').value='v2.0.0';document.querySelector('[data-package-title-row] select').dispatchEvent(new Event('change',{bubbles:true}));`,
  );
  await poll(
    `document.body.innerText.includes('agentpm install @fixture/conversation-state@2.0.0')`,
  );
  assert(
    await evaluate(
      `Array.from(document.querySelectorAll('#memory-spaces a')).every(a=>a.href.includes('/v2.0.0/'))&&document.querySelector('#source a').getAttribute('href').includes('/2.0.0/')`,
    ),
    "Version switch updates contract/source links and commands",
  );
  results.push({ versionSwitch: "2.0.0", status: "pass" });
  const manifest = await evaluate(
    `JSON.parse(document.querySelector('#source pre').textContent)`,
  );
  manifest.version = "1.0.0";
  writeFileSync(
    join(directory, "fixture-manifest.json"),
    JSON.stringify(manifest, null, 2) + "\n",
  );
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(
      {
        status: "pass",
        scope:
          "Actual Memory route/components/CSS with synthetic fixture/router/auth/analytics adapters. No live private authorization, storage, lifecycle, SDK or model execution.",
        results,
        blockedMethods,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(
    "PASS Memory Blueprint responsive/keyboard/contract/policy/version checks",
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
