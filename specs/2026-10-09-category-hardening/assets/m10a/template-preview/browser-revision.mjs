// Optional T-WEB-12 verification against an already running local web app.
// Isolated Chrome template; all requests except GET/HEAD are blocked.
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
  const exportHtml = async (mode) => {
    const html = await evaluate(
      `(()=>{const clone=document.documentElement.cloneNode(true);clone.querySelectorAll('script,link[rel="modulepreload"]').forEach(s=>s.remove());clone.querySelectorAll('.experiment-bar a').forEach(a=>{const href=a.getAttribute('href');if(href==='?context')a.setAttribute('href','context.html#knowledge-content');if(href==='?vector')a.setAttribute('href','vector.html#knowledge-content');if(href==='?dense')a.setAttribute('href','dense.html#knowledge-content')});return '<!doctype html>'+clone.outerHTML})()`,
    );
    const script = `<script>const initial='<rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 5.5v-2a1.5 1.5 0 0 0-1.5-1.5H3.5A1.5 1.5 0 0 0 2 3.5v5.5a1.5 1.5 0 0 0 1.5 1.5h2"/>';document.addEventListener('click',async event=>{const button=event.target.closest('button');if(!button)return;const hash=button.closest('[data-full-hash]');const block=button.parentElement?.querySelector('pre code');const value=hash?.dataset.fullHash??block?.textContent;if(value===undefined)return;try{await navigator.clipboard.writeText(value);const svg=button.querySelector('svg'),status=button.querySelector('[role="status"]');if(svg)svg.innerHTML='<path d="m3 8 3 3 7-7"/>';if(status)status.textContent='Copied!';button.title='Copied';setTimeout(()=>{if(svg)svg.innerHTML=initial;if(status)status.textContent='Copy';button.title=button.getAttribute('aria-label')??'Copy'},1200)}catch{}});</script>`;
    writeFileSync(
      join(directory, mode + ".html"),
      html.replace("</body>", script + "</body>"),
    );
  };
  for (const mode of ["context", "vector", "dense"]) {
    for (const width of [1440, 768, 390, 320]) {
      await load(new URL(path + "?" + mode, baseUrl).href, width);
      await poll(`Boolean(document.querySelector('#knowledge-technical'))`);
      await evaluate(
        `document.querySelector('#knowledge-content').scrollIntoView()`,
      );
      assert(
        await evaluate(
          `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
        ),
        "No overflow " + mode + " " + width,
      );
      assert(
        await evaluate(`!document.querySelector('#knowledge-technical').open`),
        "Technical metadata starts collapsed",
      );
      assert(
        await evaluate(
          `!document.querySelector('#knowledge-content').innerText.includes('Not declared')`,
        ),
        "No absent optional rows in main presentation",
      );
      if (mode === "context") {
        await evaluate(
          `document.querySelector('#knowledge-content details summary').focus()`,
        );
        await key("Enter", "Enter");
        assert(
          await evaluate(
            `document.querySelector('#knowledge-content details').open && document.querySelector('#knowledge-content').innerText.includes('Content preview unavailable.') && !document.querySelector('#knowledge-content pre')`,
          ),
          "Document shows truthful unavailable state, no representative content",
        );
        await picture("context-document-" + width);
        await evaluate(
          `document.querySelector('#knowledge-content details').open=false`,
        );
      }
      if (mode === "vector") {
        assert(
          await evaluate(
            `document.querySelectorAll('[aria-label="Declared corpus organization"] li').length===4 && document.querySelector('#knowledge-content').innerText.includes('fixture-embedding') && document.querySelector('#knowledge-content').innerText.includes('Unnormalized')`,
          ),
          "Vector stages and explicit false data",
        );
        await evaluate(
          `document.querySelector('#knowledge-content details').open=true`,
        );
        assert(
          await evaluate(
            `document.querySelector('#knowledge-content').innerText.includes('File contents are unavailable on this page.') && document.querySelector('#knowledge-content').innerText.includes('knowledge/chunks.jsonl')`,
          ),
          "View corpus files honestly exposes path metadata",
        );
        await evaluate(
          `document.querySelector('#knowledge-content details').open=false`,
        );
      }
      if (mode === "dense") {
        await evaluate(
          `Array.from(document.querySelectorAll('#knowledge-content details')).find(d=>d.querySelector('summary').textContent.includes('Show')).open=true`,
        );
        assert(
          await evaluate(
            `Array.from(document.querySelectorAll('#knowledge-content details')).filter(d=>d.classList.contains('group/file')).length===20 && document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
          ),
          "Twenty paths retained without overflow",
        );
        await picture("dense-expanded-" + width);
        await evaluate(
          `Array.from(document.querySelectorAll('#knowledge-content details')).find(d=>d.querySelector('summary').textContent.includes('Show')).open=false`,
        );
      }
      await picture(mode + "-" + width);
      if (width === 1440) await exportHtml(mode);
      await evaluate(
        `document.querySelector('#knowledge-technical summary').focus()`,
      );
      await key("Enter", "Enter");
      assert(
        await evaluate(
          `document.querySelector('#knowledge-technical').open && Boolean(document.querySelector('#knowledge-provenance'))`,
        ),
        "Complete metadata and provenance remain",
      );
      assert(
        await evaluate(
          `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
        ),
        "Expanded metadata wraps",
      );
      await evaluate(
        `document.querySelector('[data-full-hash] button').focus();navigator.clipboard.writeText=async value=>window.copiedHash=value`,
      );
      await key("Enter", "Enter");
      await poll(
        `document.querySelector('[data-full-hash] button').title==='Copied'`,
      );
      const copyState = await evaluate(
        `({copied:window.copiedHash,full:document.querySelector('[data-full-hash]').dataset.fullHash,rect:!!document.querySelector('[data-full-hash] button').querySelector('rect'),title:document.querySelector('[data-full-hash] button').title})`,
      );
      assert(
        copyState.copied === copyState.full && !copyState.rect,
        "Full hash copied with checkmark: " + JSON.stringify(copyState),
      );
      await poll(
        `Boolean(document.querySelector('[data-full-hash] button').querySelector('rect'))`,
      );
      if (width === 390) await picture(mode + "-technical-390");
      results.push({
        mode,
        width,
        status: "pass",
        keyboardHashCopy: "full value + copy/check/reset",
        fileInspection: "metadata/unavailable only",
      });
    }
  }
  for (const mode of [
    "vector-no-index",
    "no-provenance",
    "legacy",
    "unsupported",
    "unknown",
    "private",
  ]) {
    await load(new URL(path + "?" + mode, baseUrl).href, 390);
    if (mode === "vector-no-index")
      assert(
        await evaluate(
          `document.querySelectorAll('[aria-label="Declared corpus organization"] li').length===3 && !Array.from(document.querySelectorAll('[aria-label="Declared corpus organization"] li')).some(n=>n.textContent.includes('Indexes'))`,
        ),
        "Optional index is absent, not a placeholder",
      );
    if (mode === "no-provenance")
      assert(
        await evaluate(
          `!document.querySelector('#knowledge-technical').open && !document.querySelector('#knowledge-content').innerText.includes('Not declared')`,
        ),
        "Missing provenance not a primary empty section",
      );
    if (mode === "unsupported" || mode === "unknown")
      assert(
        await evaluate(
          `!document.querySelector('#knowledge-content')&&!document.querySelector('[aria-label="Copy Load"]')`,
        ),
        "No guessed interpretation for unknown contract",
      );
    assert(
      await evaluate(
        `document.documentElement.scrollWidth<=document.documentElement.clientWidth`,
      ),
      "No state overflow",
    );
    await picture(mode + "-390");
    results.push({ mode, width: 390, status: "pass" });
  }
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(
      {
        status: "pass",
        scope:
          "Actual production Knowledge components/styles with synthetic data/router/auth/analytics adapters; not a live private authorization or file-reader/retrieval test. No fabricated content.",
        results,
        blockedMethods,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(
    "PASS final Knowledge hierarchy: desktop/mobile, optional index, truthful file state, keyboard copy/check/reset",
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
