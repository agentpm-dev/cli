// M12A actual local homepage captures and responsive checks.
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
const baseUrl = new URL(process.argv[3] ?? "http://127.0.0.1:3000");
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
    `--user-data-dir=${mkdtempSync(join(tmpdir(), "m12a-browser-"))}`,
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
    scope: "Local browser verification started",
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
  const captureOnly = process.env.M12A_CAPTURE_ONLY === "1";
  let copies = 0;
  await call(
    "Page.addScriptToEvaluateOnNewDocument",
    {
      source: `window.__composeStarts=[];document.addEventListener('animationstart',e=>{if(e.animationName.startsWith('landing-compose-'))window.__composeStarts.push(e.animationName);},true);`,
    },
    sessionId,
  );
  for (const motion of captureOnly
    ? ["no-preference"]
    : ["no-preference", "reduce"]) {
    await call(
      "Emulation.setEmulatedMedia",
      { features: [{ name: "prefers-reduced-motion", value: motion }] },
      sessionId,
    );
    for (const width of captureOnly
      ? [390, 768, 1440]
      : [320, 390, 768, 1440]) {
      await load(baseUrl.href, width);
      await evaluate("document.fonts.ready");
      await evaluate(
        "new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))",
      );
      const facts = await evaluate(
        `(()=>{const hero=document.querySelector('section[aria-label="AgentPM — Agent Package Manager"]');const roles=document.querySelector('#management-roles-heading')?.closest('section');return {title:document.querySelector('h1')?.textContent,width:innerWidth,scrollWidth:document.documentElement.scrollWidth,heroGap:hero?parseFloat(getComputedStyle(hero).columnGap):null,roleLinkY:roles?[...roles.querySelectorAll('a')].map(a=>a.getBoundingClientRect().y):[],lifecycle:[...document.querySelectorAll('main dl>div')].map(row=>({dt:row.querySelector('dt').getBoundingClientRect().toJSON(),dd:row.querySelector('dd').getBoundingClientRect().toJSON()})),headings:[...document.querySelectorAll('main h2')].map(x=>x.textContent)}})()`,
      );
      if (!captureOnly) {
        assert(facts.scrollWidth <= width, "No page overflow at " + width);
        assert(
          facts.title.includes(
            "Build AI agents the way software is supposed to be built.",
          ),
          "Approved headline",
        );
        if (width >= 1024) {
          assert(facts.heroGap >= 64, "Room between hero columns");
          assert(
            Math.max(...facts.roleLinkY) - Math.min(...facts.roleLinkY) < 1,
            "Role links align",
          );
        }
        if (width < 640)
          assert(
            facts.lifecycle.length === 5 &&
              facts.lifecycle.every((x) => x.dd.top >= x.dt.bottom - 1),
            "All five mobile lifecycle rows stack",
          );
        const heroSelector =
          'section[aria-label="AgentPM — Agent Package Manager"]';
        await evaluate(
          `document.querySelector(${JSON.stringify(heroSelector)}).scrollIntoView({block:'start'})`,
        );
        for (const os of ["macOS & Linux", "Windows"]) {
          const active = await evaluate(
            `[...document.querySelectorAll(${JSON.stringify(heroSelector + " button")})].find(b=>b.textContent.trim()===${JSON.stringify(os)})?.outerHTML`,
          );
          assert(
            active,
            "CLI OS option exists: " +
              os +
              "; " +
              JSON.stringify(
                await evaluate(
                  `[...document.querySelectorAll('main button')].map(b=>b.textContent)`,
                ),
              ),
          );
          await evaluate(
            `[...document.querySelectorAll(${JSON.stringify(heroSelector + " button")})].find(b=>b.textContent.trim()===${JSON.stringify(os)}).click()`,
          );
          await evaluate("new Promise(r=>requestAnimationFrame(r))");
          const selector =
            heroSelector + ' button[aria-label="Copy Install the CLI"]';
          await evaluate(
            `document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center'})`,
          );
          await click(selector);
          const expected =
            os === "Windows"
              ? "scoop bucket add agentpm https://github.com/agentpm-dev/scoop-bucket\nscoop install agentpm"
              : "brew tap agentpm-dev/tap\nbrew install agentpm";
          assert(
            (await evaluate("navigator.clipboard.readText()")) ===
              expected.replace(/\n/g, "\n"),
            "Full CLI command copy",
          );
          copies++;
        }
        await evaluate(
          `[...document.querySelectorAll(${JSON.stringify(heroSelector + " button")})].find(b=>b.textContent.trim()==='macOS & Linux').click()`,
        );
        const commandSelectors = [
          'button[aria-label="Copy install command"]',
          'button[aria-label="Copy Agent Package install and preflight"]',
          'button[aria-label="Copy Initialize Agent Package"]',
          'button[aria-label="Copy Create from Template"]',
        ];
        for (const selector of commandSelectors) {
          if (
            !(await evaluate(
              `Boolean(document.querySelector(${JSON.stringify(selector)}))`,
            ))
          )
            continue;
          const command = await evaluate(
            `document.querySelector(${JSON.stringify(selector)}).parentElement.querySelector('code').textContent`,
          );
          await evaluate(
            `document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center'})`,
          );
          await click(selector);
          assert(
            (await evaluate("navigator.clipboard.readText()")) === command,
            "Complete command copied",
          );
          copies++;
        }
        await evaluate(
          `document.querySelector('[data-composition-reveal]')?.scrollIntoView({block:'center'})`,
        );
        if (
          await evaluate(
            `Boolean(document.querySelector('[data-composition-reveal]'))`,
          )
        ) {
          if (motion === "no-preference")
            await poll(
              `document.querySelector('[data-composition-reveal]').dataset.revealed==='true'`,
            );
          await evaluate("new Promise(r=>setTimeout(r,1900))");
          const animation = await evaluate(
            `(()=>{const root=document.querySelector('[data-composition-reveal]');return {revealed:root.dataset.revealed,starts:window.__composeStarts.slice(),nodes:[...root.querySelectorAll('.compose-node')].map(n=>({opacity:getComputedStyle(n).opacity,animation:getComputedStyle(n).animationName})),running:root.getAnimations({subtree:true}).filter(a=>a.playState==='running').length}})()`,
          );
          assert(
            animation.nodes.every((n) => n.opacity === "1") &&
              animation.running === 0,
            "Composition settles fully visible",
          );
          if (motion === "reduce")
            assert(
              animation.revealed === "false" && animation.starts.length === 0,
              "Reduced motion stays static",
            );
          await evaluate("window.scrollTo(0,0)");
          await evaluate(
            "new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))",
          );
          await evaluate(
            `document.querySelector('[data-composition-reveal]').scrollIntoView({block:'center'})`,
          );
          await evaluate("new Promise(r=>setTimeout(r,100))");
          assert(
            (await evaluate("window.__composeStarts.length")) ===
              animation.starts.length,
            "No animation replay",
          );
          facts.animation = animation;
          const thesisShot = await call(
            "Page.captureScreenshot",
            { format: "png" },
            sessionId,
          );
          if (width === 390 || width === 1440)
            writeFileSync(
              join(directory, `thesis-${motion}-${width}.png`),
              Buffer.from(thesisShot.data, "base64"),
            );
        }
      }
      await evaluate("window.scrollTo(0,0)");
      await evaluate("new Promise(r=>requestAnimationFrame(r))");
      const layout = await call("Page.getLayoutMetrics", {}, sessionId);
      const png = await call(
        "Page.captureScreenshot",
        {
          format: "png",
          captureBeyondViewport: true,
          clip: {
            x: 0,
            y: 0,
            width: layout.cssContentSize.width,
            height: Math.min(layout.cssContentSize.height, 5000),
            scale: 1,
          },
        },
        sessionId,
      );
      writeFileSync(
        join(directory, `${motion}-${width}.png`),
        Buffer.from(png.data, "base64"),
      );
      results.push({ motion, ...facts });
    }
  }
  if (process.env.M12A_CHECK_HERO_HEIGHT === "1") {
    await load(baseUrl.href, 1440);
    const measure = () =>
      evaluate(
        `(()=>{const hero=document.querySelector('section[aria-label="AgentPM — Agent Package Manager"]');const pre=hero.querySelector('pre');return {boxHeight:pre.parentElement.parentElement.getBoundingClientRect().height,cardTop:hero.querySelector('[data-agent-package-card]').getBoundingClientRect().top,codeClientHeight:pre.clientHeight,codeScrollHeight:pre.scrollHeight}})()`,
      );
    const heights = {};
    for (const os of ["macOS & Linux", "Windows"]) {
      await evaluate(
        `[...document.querySelectorAll('section[aria-label="AgentPM — Agent Package Manager"] button')].find(b=>b.textContent.trim()===${JSON.stringify(os)}).click()`,
      );
      await evaluate(
        "new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))",
      );
      heights[os] = await measure();
    }
    writeFileSync(
      join(directory, "hero-height.json"),
      JSON.stringify(heights, null, 2) + "\n",
    );
    assert(
      Math.abs(heights.Windows.boxHeight - heights["macOS & Linux"].boxHeight) <
        1,
      "CLI block height is stable across OS tabs",
    );
    assert(
      Math.abs(heights.Windows.cardTop - heights["macOS & Linux"].cardTop) < 1,
      "Featured Card does not shift across OS tabs",
    );
    assert(
      heights.Windows.codeScrollHeight <= heights.Windows.codeClientHeight + 1,
      "Both Windows command lines fit vertically",
    );
    results.push({ heroHeight: heights });
  }
  if (process.env.M12A_CHECK_COMPONENT_LINK === "1") {
    await load(baseUrl.href, 1440);
    const selector = 'a[href^="/explore?kind=tools&kind=skills"]';
    await evaluate(
      `document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center'})`,
    );
    await click(selector);
    await poll(
      `location.pathname==='/explore' && [...document.querySelectorAll('input[type="checkbox"]')].some(x=>x.labels?.[0]?.textContent.trim()==='Components')`,
    );
    const selection = await evaluate(
      `Object.fromEntries([...document.querySelectorAll('input[type="checkbox"]')].map(x=>[x.labels?.[0]?.textContent.trim(),x.checked]))`,
    );
    for (const name of [
      "Components",
      "Tools",
      "Skills",
      "Knowledge",
      "Memory Blueprints",
      "Instruction Profiles",
      "Loops",
    ])
      assert(selection[name] === true, "Selected " + name);
    for (const name of ["All Artifacts", "Agent Packages", "Templates"])
      assert(selection[name] === false, "Unselected " + name);
    results.push({ componentLink: true, selection });
    const shot = await call(
      "Page.captureScreenshot",
      { format: "png" },
      sessionId,
    );
    writeFileSync(
      join(directory, "components-selected.png"),
      Buffer.from(shot.data, "base64"),
    );
  }
  if (!captureOnly) {
    blockHydrationScripts = true;
    await load(baseUrl.href, 390);
    const ssr = await evaluate(
      `({nodes:[...document.querySelectorAll('.compose-node')].map(n=>getComputedStyle(n).opacity),revealed:document.querySelector('[data-composition-reveal]')?.dataset.revealed,heading:document.querySelector('h1')?.textContent})`,
    );
    assert(
      ssr.nodes.every((n) => n === "1") && ssr.revealed === "false",
      "No-script SSR stays fully composed",
    );
    results.push({ noScripts: true, ...ssr });
  }
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(
      {
        status: "pass",
        scope:
          "Anonymous actual local Next/Registry; all non-read requests blocked; no production requests or execution",
        results,
        exactClipboardComparisons: copies,
        blockedMethods,
      },
      null,
      2,
    ) + "\n",
  );
} finally {
  browser.kill();
}
