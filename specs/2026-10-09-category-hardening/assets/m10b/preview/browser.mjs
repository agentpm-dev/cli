// M10B responsive Health checks against the synthetic local preview.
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

  const kinds = [
    "agents",
    "tools",
    "skills",
    "knowledge",
    "memory",
    "profiles",
    "loops",
    "templates",
  ];
  for (const route of kinds) {
    for (const width of [1440, 768, 390, 320]) {
      await load(
        new URL("/" + route + "/fixture/v1.0.0/security", baseUrl).href,
        width,
      );
      await poll(`Boolean(document.querySelector('[data-health-detail]'))`);
      assert(
        await evaluate(`document.documentElement.scrollWidth<=innerWidth`),
        "No page overflow: " + route + " " + width,
      );
      assert(
        await evaluate(
          `document.querySelectorAll('[data-health-detail] details[open]').length===0`,
        ),
        "Evidence disclosures collapsed",
      );
      assert(
        await evaluate(
          `document.querySelector('[data-health-detail]').textContent.includes('Manifest structure and rules that can be checked without dependencies.')&&document.querySelector('[data-health-detail]').textContent.includes('Required files inside the published artifact and their declared relationships.')&&document.querySelector('[data-health-detail]').textContent.includes('Selected dependency versions and the relationships between them.')`,
        ),
        "Shared exact scope captions",
      );
      assert(
        await evaluate(
          `document.querySelector('[data-health-detail] header p strong')===null&&getComputedStyle(document.querySelector('[data-health-detail] header p code')).fontWeight==='600'&&document.querySelector('[data-health-detail] header').innerText.includes('Every row names the check')&&document.querySelector('[data-health-detail] header time').innerText.endsWith('UTC')`,
        ),
        "Final mock-aligned introduction and readable retrieval time",
      );
      assert(
        await evaluate(
          `!document.querySelector('[data-health-detail] aside').textContent.match(/Objectives declared|Documents declared|Spaces declared|Phases declared|Suggested commands declared/)`,
        ),
        "Health sidebar does not duplicate Overview inventory",
      );
      if (!["agents", "tools"].includes(route))
        assert(
          await evaluate(
            `JSON.stringify([...document.querySelectorAll('[data-health-detail] aside h3')].map(h=>h.textContent))===JSON.stringify(['Verify it yourself'])`,
          ),
          "Declarative sidebar only offers verification guidance",
        );
      assert(
        await evaluate(
          `![...document.querySelectorAll('[data-health-detail] summary')].some(s=>/^(Deprecation|Vulnerability report)/.test(s.textContent.trim()))`,
        ),
        "Unsupported global checks omitted",
      );
      if (route !== "tools")
        assert(
          await evaluate(
            `!document.querySelector('[aria-labelledby="health-metadata"]').textContent.includes('Tool target support')`,
          ),
          "Tool-only target support omitted for other kinds",
        );
      if (!["agents", "skills", "templates"].includes(route))
        assert(
          await evaluate(
            `!document.querySelector('[aria-labelledby="health-metadata"]').textContent.includes('Current dependency inspection')`,
          ),
          "Package dependency inspection omitted for non-dependency kinds",
        );
      assert(
        await evaluate(
          `![...document.querySelectorAll('[aria-labelledby="health-metadata"] pre')].some(p=>p.textContent.trim()==='{}')`,
        ),
        "No empty metadata JSON",
      );
      await evaluate(
        `const h=document.querySelector('[data-health-detail] h2');scrollTo(0,h.getBoundingClientRect().top+scrollY-250)`,
      );
      if (route === "agents" || route === "tools" || width === 390)
        await picture(route + "-" + width);
      await evaluate(
        `[...document.querySelectorAll('[data-health-detail] summary')].find(s=>s.textContent.includes('What do these checks mean?')).focus()`,
      );
      await key("Enter", "Enter");
      assert(
        await evaluate(
          `[...document.querySelectorAll('[data-health-detail] details')].find(d=>d.querySelector('summary').textContent.includes('What do these checks mean?')).open`,
        ),
        "Keyboard opens scope help",
      );
      if (route === "templates")
        assert(
          await evaluate(
            `![...document.querySelectorAll('[data-health-detail] button')].some(b=>b.getAttribute('aria-label')==='Copy Verification command')&&document.querySelector('[data-health-detail]').innerText.includes('no equivalent strict install-verification command')`,
          ),
          "Template does not offer unsupported install verification",
        );
      else {
        await evaluate(
          `document.querySelector('button[aria-label="Copy Verification command"]').scrollIntoView({block:'center'});document.querySelector('button[aria-label="Copy Verification command"]').focus()`,
        );
        await key("Enter", "Enter");
        await poll(
          `document.querySelector('button[aria-label="Copy Verification command"]').title==='Copied'`,
        );
        assert(
          (await evaluate(`navigator.clipboard.readText()`)).match(
            /^agentpm install @[^ ]+@1\.0\.0 --require-signature --require-attestation$/,
          ),
          "Exact selected verification clipboard",
        );
      }
      await evaluate(
        `document.querySelector('[data-health-detail] button[aria-label^="Copy full"]').scrollIntoView({block:'center'});document.querySelector('[data-health-detail] button[aria-label^="Copy full"]').focus()`,
      );
      await key("Enter", "Enter");
      await poll(
        `document.querySelector('[data-health-detail] button[aria-label^="Copy full"]').title==='Copied'`,
      );
      assert(
        (await evaluate(`navigator.clipboard.readText()`)) ===
          "sha256:" + "a".repeat(64),
        "Full digest copied from shortened display",
      );
      assert(
        await evaluate(`document.documentElement.scrollWidth<=innerWidth`),
        "Expanded help fits narrow viewport",
      );
      results.push({
        route,
        width,
        status: "pass",
        checks: [
          "shared scopes",
          "closed disclosure defaults",
          "keyboard help",
          "exact verification copy or honest Template limit",
          "full digest copy",
          "no page overflow",
        ],
      });
    }
  }
  for (const mode of [
    "legacy",
    "mixed",
    "partial",
    "failed",
    "expired",
    "unavailable",
    "empty",
    "unknown",
    "dense",
    "long",
  ]) {
    await load(
      new URL("/tools/fixture/v1.0.0/security?" + mode, baseUrl).href,
      320,
    );
    await poll(`Boolean(document.querySelector('[data-health-detail]'))`);
    assert(
      await evaluate(`document.documentElement.scrollWidth<=innerWidth`),
      "State fits: " + mode,
    );
    if (mode === "mixed")
      assert(
        await evaluate(
          `document.querySelector('[data-health-detail]').innerText.includes('Why did packaged content validation fail?')&&document.querySelector('[data-health-detail]').innerText.includes('Why is resolved composition incomplete?')`,
        ),
        "Known failure remains beside incomplete context",
      );
    if (mode === "expired")
      assert(
        await evaluate(
          `!document.querySelector('[data-health-detail]').innerText.includes('Registry attestation verified by Registry')&&document.querySelector('[data-health-detail]').innerText.includes('Verification unavailable')`,
        ),
        "Expired trust no longer supplies verification",
      );
    if (mode === "partial")
      assert(
        await evaluate(
          `[...document.querySelectorAll('[data-health-detail] summary')].find(s=>s.textContent.includes('Recorded malware scan')).textContent.includes('Incomplete')`,
        ),
        "Partial scan cannot pass",
      );
    if (mode === "failed")
      assert(
        await evaluate(
          `[...document.querySelectorAll('[data-health-detail] summary')].find(s=>s.textContent.includes('Recorded malware scan')).textContent.includes('Failed')`,
        ),
        "Target threat cannot hide under aggregate pass",
      );
    if (mode === "unavailable" || mode === "empty")
      assert(
        await evaluate(
          `!document.querySelector('[data-health-detail] .text-emerald-300')`,
        ),
        "Missing evidence no green claims",
      );
    await evaluate(
      `for(const d of document.querySelectorAll('[data-health-detail] details'))d.open=true;const h=document.querySelector('[data-health-detail] h2');scrollTo(0,h.getBoundingClientRect().top+scrollY-250)`,
    );
    assert(
      await evaluate(`document.documentElement.scrollWidth<=innerWidth`),
      "Expanded records fit: " + mode,
    );
    await picture(mode + "-320");
    results.push({ mode, width: 320, status: "pass" });
  }
  await load(new URL("/tools/fixture/v1.0.0/security", baseUrl).href, 390);
  await poll(`Boolean(document.querySelector('[data-health-detail]'))`);
  const resolutionHref = await evaluate(
    `document.querySelector('a[href$="overview#tool-resolved-environment"]').href`,
  );
  assert(
    await evaluate(
      `![...document.querySelectorAll('[data-health-detail] summary')].some(s=>s.textContent.includes('distributions pinned'))`,
    ),
    "Python distributions not repeated on Health",
  );
  await load(resolutionHref, 390);
  await poll(
    `Boolean(document.querySelector('#tool-resolved-environment')?.open)`,
  );
  assert(
    await evaluate(`document.activeElement.id==='tool-resolved-environment'`),
    "Overview link opens and focuses exact resolution disclosure",
  );
  assert(
    await evaluate(`document.documentElement.scrollWidth<=innerWidth`),
    "Resolution disclosure fits mobile",
  );
  await picture("tool-resolution-overview-390");
  results.push({ mode: "python-resolution-overview-link", status: "pass" });
  await load(new URL("/agents/fixture/v2.0.0/security", baseUrl).href, 390);
  await poll(`Boolean(document.querySelector('[data-health-detail]'))`);
  assert(
    await evaluate(
      `document.querySelector('[data-health-detail]').textContent.includes('@2.0.0')&&!document.querySelector('[data-health-detail]').textContent.includes('fixture-key')`,
    ),
    "Selected version replaced provenance/actions",
  );
  results.push({ mode: "selected-version", status: "pass" });
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(
      {
        status: "pass",
        scope:
          "Actual production Health routes/layouts/components/styles with explicit synthetic fetch/router/auth/RSC adapters. No live private Registry, scan, model, install or local verification executed.",
        results,
        blockedMethods,
      },
      null,
      2,
    ) + "\n",
  );
  console.log("PASS M10B browser cases: " + results.length);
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
