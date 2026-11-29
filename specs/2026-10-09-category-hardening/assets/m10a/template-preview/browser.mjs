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

  const path = "/templates/aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa/v1.0.0/";
  for (const width of [1440, 768, 390, 320]) {
    await load(new URL(path + "overview", baseUrl).href, width);
    assert(
      await evaluate(
        `document.documentElement.scrollWidth<=document.documentElement.clientWidth&&!document.querySelector('details[open]')`,
      ),
      "Viewport fits; raw/entrypoint disclosures closed",
    );
    assert(
      await evaluate(
        `document.querySelector('[data-package-title-row]').closest('.space-y-3').parentElement.querySelector('svg path[d^="M 20 8 H 62"]')!==null`,
      ),
      "Approved folded-corner identity present",
    );
    assert(
      await evaluate(
        `document.querySelector('#get-started').innerText.includes('cat README.md')&&!document.querySelector('#get-started').innerText.includes('python app.py')&&document.querySelector('#get-started').querySelectorAll('[aria-label="Next steps format"]').length===0`,
      ),
      "First authored next step only in Get Started",
    );
    await picture("overview-" + width);
    await evaluate(
      `document.querySelector('button[aria-label="Copy Next step"]').focus()`,
    );
    await key("Enter", "Enter");
    await poll(
      `document.querySelector('button[aria-label="Copy Next step"]').title==='Copied'`,
    );
    const nextCommand = await evaluate(`navigator.clipboard.readText()`);
    assert(
      nextCommand === "cd my-project &&\ncat README.md",
      "Suggested command enters the matching generated directory",
    );
    if (width === 1440)
      writeFileSync(join(directory, "next-command.txt"), nextCommand + "\n");
    const manifest = await evaluate(
      `JSON.parse(document.querySelector('#source pre').textContent)`,
    );
    if (width === 1440)
      writeFileSync(
        join(directory, "agent.json"),
        JSON.stringify(manifest, null, 2) + "\n",
      );
    await evaluate(
      `document.querySelector('button[aria-label="Copy Create project"]').focus()`,
    );
    await key("Enter", "Enter");
    await poll(
      `document.querySelector('button[aria-label="Copy Create project"]').title==='Copied'`,
    );
    assert(
      await evaluate(
        `navigator.clipboard.readText().then(t=>t==='agentpm new @fixture/support-starter@1.0.0 my-project')`,
      ),
      "Copies exact selected bootstrap with destination",
    );
    await evaluate(
      `[...document.querySelectorAll('#get-started a')].find(a=>a.textContent.includes('View all suggested commands')).focus()`,
    );
    await key("Enter", "Enter");
    await poll(
      `document.activeElement.id==='template-entrypoints'&&document.querySelector('#template-entrypoints').open`,
    );
    await poll(
      `document.querySelector('#template-entrypoints').getBoundingClientRect().top>=document.querySelector('[data-package-tabs]').getBoundingClientRect().bottom-2`,
    );
    assert(
      await evaluate(
        `document.querySelector('#template-entrypoints').innerText.includes('Start development')&&document.querySelector('#template-entrypoints').innerText.includes('python app.py')`,
      ),
      "Anchor opens full authored commands",
    );
    await picture("entrypoints-" + width);
    await evaluate(
      `document.querySelector('#template-entrypoints button[aria-label="Copy Start development"]').focus()`,
    );
    await key("Enter", "Enter");
    await poll(
      `document.querySelector('#template-entrypoints button[aria-label="Copy Start development"]').title==='Copied'`,
    );
    assert(
      await evaluate(
        `navigator.clipboard.readText().then(t=>t==='python app.py')`,
      ),
      "Copies exact authored command without executing",
    );
    await evaluate(
      `document.querySelector('#source').scrollIntoView();location.hash='#source'`,
    );
    await poll(`document.activeElement.id==='source'`);
    assert(
      await evaluate(
        `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
      ),
      "Expanded entries fit page",
    );
    results.push({
      width,
      mode: "overview",
      status: "pass",
      checks: [
        "approved identity",
        "first next step only",
        "exact selected create/copy",
        "entrypoint link opens/focuses below both docks",
        "all command labels retained",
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
    "incomplete",
    "withheld",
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
          `!document.body.innerText.includes('Variables & suggested commands')&&!document.body.innerText.includes('Declared dependencies')`,
        ),
        "Empty optional groups omitted",
      );
    if (mode === "dense") {
      await evaluate(
        `for(const summary of document.querySelectorAll('summary'))if(summary.textContent.includes('Show 14 more variables'))summary.parentElement.open=true;location.hash='#template-entrypoints'`,
      );
      await poll(
        `document.activeElement.id==='template-entrypoints'&&document.querySelector('#template-entrypoints').open`,
      );
      assert(
        await evaluate(
          `document.body.innerText.includes('var_19')&&document.querySelector('#template-entrypoints').innerText.includes('Command 19')&&document.querySelector('#get-started').querySelectorAll('button[aria-label="Copy Next step"]').length===1&&document.querySelector('#get-started').innerText.includes('echo 0')&&!document.querySelector('#get-started').innerText.includes('echo 19')`,
        ),
        "All 20 variables/commands retained; Get Started still concise: " +
          JSON.stringify(
            await evaluate(
              `({var19:document.body.innerText.includes('var_19'),cmd19:document.querySelector('#template-entrypoints').innerText.includes('Command 19'),buttons:document.querySelector('#get-started').querySelectorAll('button[aria-label="Copy Next step"]').length,first:document.querySelector('#get-started').innerText.includes('echo 0'),last:document.querySelector('#get-started').innerText.includes('echo 19')})`,
            ),
          ),
      );
    }
    if (["unsupported", "unknown"].includes(mode))
      assert(
        await evaluate(
          `![...document.querySelectorAll('h2')].some(h=>h.textContent==='Scaffold overview')&&Boolean(document.querySelector('#source pre'))`,
        ),
        "Unknown definition keeps source without inferred project",
      );
    if (mode === "incomplete" || mode === "withheld")
      assert(
        await evaluate(
          `!document.querySelector('a[href^="/tools/10000001-"]')&&document.body.innerText.includes('@fixture/echo@1.0')`,
        ),
        "Unavailable graph keeps authored refs, hides resolved identity",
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
    "Author README preserved",
  );
  await picture("readme-390");
  results.push({ mode: "readme", status: "pass" });
  await load(
    new URL(path.replace("v1.0.0", "v2.0.0") + "overview", baseUrl).href,
    1440,
  );
  assert(
    await evaluate(
      `document.querySelector('#source pre').textContent.includes('"version": "2.0.0"')&&document.body.innerText.includes('@fixture/support-starter@2.0.0')`,
    ),
    "Selected release reflected in source/actions",
  );
  results.push({ mode: "version-switch", status: "pass" });
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(
      {
        status: "pass",
        scope:
          "Production Template routes/components/styles with synthetic RSC/router/auth adapters; no live Registry authorization, scaffold/command execution or provider calls.",
        results,
        blockedMethods,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(
    "PASS Template responsive identity, bootstrap, first-next-step, entrypoint disclosure, exact source and unavailable/dense states",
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
