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
const baseUrl = new URL(process.argv[3] ?? "http://127.0.0.1:3040");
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

  const baseline = process.argv.includes("--baseline");
  const cases = baseline
    ? [
        { kind: "template", query: "" },
        { kind: "tool", query: "" },
      ]
    : [
        { kind: "template", query: "" },
        { kind: "template", query: "?dense" },
        { kind: "tool", query: "" },
        { kind: "tool", query: "?complex" },
      ];
  let copies = 0;
  const failures = [];
  for (const item of cases) {
    for (const width of baseline ? [390] : [320, 390, 768, 1440]) {
      const route =
        item.kind === "tool"
          ? "/tools/fixture/v1.0.0/overview"
          : "/templates/fixture/v1.0.0/overview";
      await load(new URL(route + item.query, baseUrl).href, width);
      await poll(
        `!!document.querySelector('${item.kind === "tool" ? "#tool-interface" : "#template-entrypoints"}')`,
      );
      const names =
        item.kind === "tool"
          ? ["Complete input schema", "Complete output schema"]
          : ["Suggested commands"];
      for (const name of names) {
        const original = await evaluate(
          `(()=>{const summaries=[...document.querySelectorAll('summary')];const summary=summaries.find(s=>s.textContent.startsWith(${JSON.stringify(name)}));const details=summary.parentElement;summary.focus();return [...details.querySelectorAll('pre')].map(p=>p.textContent);})()`,
        );
        await key("Enter", "Enter");
        const metrics = await evaluate(
          `(()=>{const summary=[...document.querySelectorAll('summary')].find(s=>s.textContent.startsWith(${JSON.stringify(name)}));const details=summary.parentElement;const section=${item.kind === "tool" ? "document.querySelector('#tool-interface')" : "document.querySelector('#template-entrypoints').closest('section')"};return {opened:details.open,viewport:innerWidth,documentWidth:document.documentElement.scrollWidth,sectionWidth:section.getBoundingClientRect().width,pres:[...details.querySelectorAll('pre')].map(p=>({text:p.textContent,width:p.clientWidth,contentWidth:p.scrollWidth,overflow:getComputedStyle(p).overflowX}))};})()`,
        );
        const contained =
          metrics.documentWidth <= width && metrics.sectionWidth <= width;
        if (!contained)
          failures.push({
            kind: item.kind,
            query: item.query,
            width,
            name,
            documentWidth: metrics.documentWidth,
            sectionWidth: metrics.sectionWidth,
          });
        if (!baseline) {
          assert(
            contained,
            "Expanded content must stay within page: " +
              JSON.stringify(failures),
          );
          assert(metrics.opened, "Keyboard expands disclosure");
          assert(
            JSON.stringify(metrics.pres.map((p) => p.text)) ===
              JSON.stringify(original),
            "Complete authored content preserved",
          );
          for (let i = 0; i < metrics.pres.length; i++) {
            if (metrics.pres[i].contentWidth > metrics.pres[i].width) {
              assert(
                metrics.pres[i].overflow === "auto" ||
                  metrics.pres[i].overflow === "scroll",
                "Overflow belongs to code block",
              );
              assert(
                await evaluate(
                  `(()=>{const d=[...document.querySelectorAll('summary')].find(s=>s.textContent.startsWith(${JSON.stringify(name)})).parentElement;const p=d.querySelectorAll('pre')[${i}];p.scrollLeft=p.scrollWidth;return p.scrollLeft>0;})()`,
                ),
                "Full command/schema reachable by scrolling",
              );
            }
          }
          if (item.kind === "template") {
            for (let i = 0; i < metrics.pres.length; i++) {
              await evaluate(
                `(()=>{const b=document.querySelector('#template-entrypoints').querySelectorAll('button')[${i}];b.scrollIntoView({block:'center'});b.focus();})()`,
              );
              await key("Enter", "Enter");
              await poll(
                `document.querySelector('#template-entrypoints').querySelectorAll('button')[${i}].title==='Copied'`,
              );
              assert(
                (await evaluate("navigator.clipboard.readText()")) ===
                  original[i],
                "Copied command retains exact authored bytes",
              );
              copies++;
            }
          }
        }
        await evaluate(
          `(()=>{const d=[...document.querySelectorAll('summary')].find(s=>s.textContent.startsWith(${JSON.stringify(name)})).parentElement;d.scrollIntoView({block:'center'});})()`,
        );
        await picture(
          item.kind +
            (item.query ? "-" + item.query.slice(1) : "") +
            "-" +
            width +
            "-" +
            name.replaceAll(" ", "-"),
        );
        results.push({
          kind: item.kind,
          query: item.query,
          width,
          name,
          status: contained ? "pass" : "overflow",
          ...metrics,
        });
        await evaluate(
          `(()=>{const s=[...document.querySelectorAll('summary')].find(s=>s.textContent.startsWith(${JSON.stringify(name)}));s.focus();})()`,
        );
        await key("Enter", "Enter");
      }
    }
  }
  if (!baseline) assert(failures.length === 0, "No overflows");
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(
      {
        status: baseline ? "baseline_reproduced" : "pass",
        scope:
          "Actual production Tool/Template routes/layouts/styles with explicit synthetic fetch/auth/router adapters. Template commands are copied from a public production release. No commands execute.",
        results,
        failures,
        exactClipboardComparisons: copies,
        blockedMethods,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(
    JSON.stringify({
      baseline,
      checks: results.length,
      failures,
      exactClipboardComparisons: copies,
    }),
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
