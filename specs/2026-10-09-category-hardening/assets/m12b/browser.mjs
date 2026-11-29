// M12B rendered text contrast and keyboard focus audit. Reuses the M12A CDP pattern.
// Isolated Chrome profile; all requests except GET/HEAD are blocked.
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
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
let fixtureDocument = null;
const browser = spawn(
  process.env.CHROME_BIN ??
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  [
    "--headless=new",
    "--disable-background-timer-throttling",
    "--disable-renderer-backgrounding",
    "--disable-backgrounding-occluded-windows",
    "--remote-debugging-pipe",
    `--user-data-dir=${mkdtempSync(join(tmpdir(), "m12b-browser-"))}`,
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
      if (
        fixtureDocument &&
        request.resourceType === "Document" &&
        new URL(request.request.url).pathname === "/__m12b-fixture"
      ) {
        call(
          "Fetch.fulfillRequest",
          {
            requestId: request.requestId,
            responseCode: 200,
            responseHeaders: [{ name: "Content-Type", value: "text/html" }],
            body: Buffer.from(fixtureDocument).toString("base64"),
          },
          message.sessionId,
        ).catch(() => {});
        continue;
      }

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
const require = createRequire(resolve("../agentpm-web/package.json"));
const sharp = require("sharp");
const results = [];
writeFileSync(
  join(directory, "report.json"),
  JSON.stringify({ status: "incomplete" }) + "\n",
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
  await call(
    "Emulation.setEmulatedMedia",
    { features: [{ name: "prefers-reduced-motion", value: "reduce" }] },
    sessionId,
  );
  const evaluate = async (expression) => {
    const r = await call(
      "Runtime.evaluate",
      { expression, returnByValue: true, awaitPromise: true },
      sessionId,
    );
    if (r.exceptionDetails)
      throw new Error(
        r.exceptionDetails.exception?.description ?? r.exceptionDetails.text,
      );
    return r.result.value;
  };
  const poll = async (expression) => {
    for (let i = 0; i < 300; i++) {
      if (await evaluate(expression)) return;
      await new Promise((r) => setTimeout(r, 100));
    }
    throw Error(
      "Readiness timeout: " +
        JSON.stringify(
          await evaluate(
            '({title:document.title,headings:[...document.querySelectorAll("h2")].map(e=>e.textContent),header:document.querySelector("header")?getComputedStyle(document.querySelector("header")).position:null,styles:[...document.querySelectorAll("link[rel=stylesheet]")].map(e=>({href:e.getAttribute("href"),loaded:!!e.sheet}))})',
          ),
        ),
    );
  };
  const shot = async (name) => {
    const { cssContentSize: s } = await call(
      "Page.getLayoutMetrics",
      {},
      sessionId,
    );
    const r = await call(
      "Page.captureScreenshot",
      {
        format: "png",
        captureBeyondViewport: true,
        clip: {
          x: 0,
          y: 0,
          width: await evaluate("innerWidth"),
          height: s.height,
          scale: 1,
        },
      },
      sessionId,
    );
    const buffer = Buffer.from(r.data, "base64");
    writeFileSync(join(directory, name), buffer);
    return sharp(buffer)
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
  };
  const lum = (rgb) =>
    rgb
      .map((x) => x / 255)
      .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
      .reduce((s, x, i) => s + x * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) =>
    (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
  const cssRgb = (s) => [...s.matchAll(/[\d.]+/g)].map((x) => Number(x[0]));
  const frames = await Promise.all(
    ["anonymous", "signed-in", "profile-unavailable", "no-featured"].map(
      async (state) => ({
        state,
        html: readFileSync(
          join(directory, "fixtures", state + ".html"),
          "utf8",
        ),
      }),
    ),
  );
  for (const width of (process.env.M12B_WIDTHS ?? "320,390,768,1440")
    .split(",")
    .map(Number)) {
    await call(
      "Emulation.setDeviceMetricsOverride",
      { width, height: 1000, deviceScaleFactor: 1, mobile: false },
      sessionId,
    );
    await call("Page.navigate", { url: baseUrl.href }, sessionId);
    await poll(
      'document.querySelector("#starter-paths-heading") && document.querySelector("#home-discovery-heading") && getComputedStyle(document.querySelector("header")).position==="sticky"',
    );
    await poll(
      'Boolean(document.documentElement.style.getPropertyValue("--site-header-height"))',
    );
    await evaluate("document.fonts.ready.then(() => true)");
    const rootClass = await evaluate("document.documentElement.className");
    const styleLinks = await evaluate(
      '[...document.querySelectorAll("link[rel=stylesheet]")].map(x=>x.href)',
    );
    for (const state of process.env.M12B_LIVE_ONLY === "1"
      ? ["live"]
      : process.env.M12B_FIXTURES_ONLY === "1"
        ? frames.map((x) => x.state)
        : ["live", ...frames.map((x) => x.state)]) {
      if (state !== "live") {
        const html = frames.find((x) => x.state === state).html;
        fixtureDocument =
          '<!doctype html><html lang="en" class="' +
          rootClass +
          '"><head><meta name="viewport" content="width=device-width,initial-scale=1">' +
          styleLinks
            .map((h) => '<link rel="stylesheet" href="' + h + '">')
            .join("") +
          "</head><body>" +
          html +
          "</body></html>";
        await call(
          "Page.navigate",
          { url: new URL("/__m12b-fixture", baseUrl).href },
          sessionId,
        );
        await poll(
          'document.querySelector("main h1") && getComputedStyle(document.querySelector("main h1")).fontSize!=="32px"',
        );
        await evaluate("document.fonts.ready.then(() => true)");
      }
      await evaluate(
        `(()=>{window.scrollTo(0,0);if(!document.querySelector('#m12b-devtools')){const s=document.createElement('style');s.id='m12b-devtools';s.textContent='nextjs-portal {display:none!important}';document.head.append(s)}})()`,
      );
      // Full-page Chrome captures temporarily resize the viewport. Keep the
      // already-rendered root geometry stable while sampling text/backgrounds.
      await evaluate(
        `(()=>{const root=document.documentElement,c=getComputedStyle(root);const s=document.createElement('style');s.id='m12b-capture-geometry';s.textContent='html {overflow-y:scroll!important} :root {'+['--site-canvas-width','--site-content-gutter','--site-header-height'].map(k=>k+':'+c.getPropertyValue(k)+'!important').join(';')+'}';document.head.append(s);return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))})()`,
      );
      const entry = {
        state,
        width,
        scope:
          state === "live"
            ? "Actual anonymous local app"
            : "Server-rendered real components with stubbed session boundary; no Clerk login",
      };
      entry.geometry = await evaluate(
        '({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,header:document.querySelector("header").getBoundingClientRect().height})',
      );
      await shot(`${state}-${width}.png`);
      const text = await evaluate(`(()=>{
        const rows=[]; const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
        while(walker.nextNode()){
          const node=walker.currentNode,el=node.parentElement;if(!node.textContent.trim()||!el||el.closest('script,style,svg,[aria-hidden=true],.sr-only,nextjs-portal'))continue;
          const s=getComputedStyle(el);if(s.visibility!=='visible'||s.display==='none')continue;
          let opacity=1;for(let p=el;p;p=p.parentElement)opacity*=Number(getComputedStyle(p).opacity);
          if(opacity===0)continue;
          const range=document.createRange();range.selectNodeContents(node);
          const rects=[...range.getClientRects()].filter(r=>r.width>2&&r.height>2).map(r=>({x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height}));
          if(!rects.length)continue;
          const gradient=s.color==='rgba(0, 0, 0, 0)'&&s.backgroundClip==='text'?s.backgroundImage:null;
          if(gradient)el.setAttribute('data-m12b-gradient','');
          rows.push({text:node.textContent.trim(),tag:el.tagName,classes:el.className,color:s.color,gradient,fontSize:parseFloat(s.fontSize),weight:parseFloat(s.fontWeight),opacity,rects});
        }
        return rows;
      })()`);
      await evaluate(
        `(()=>{const s=document.createElement('style');s.id='m12b-hide-text';s.textContent='* {color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important} [data-m12b-gradient] {background-image:none!important}';document.head.append(s)})()`,
      );
      const hiddenGeometry = await evaluate(
        '({height:document.documentElement.scrollHeight,main:document.querySelector("main").getBoundingClientRect().toJSON()})',
      );
      const pixels = await shot(`${state}-${width}-background.png`);
      await evaluate('document.querySelector("#m12b-hide-text").remove()');
      const checked = text.map((t) => {
        const colors = t.gradient
          ? [...t.gradient.matchAll(/rgba?\([^)]+\)/g)].map((x) => cssRgb(x[0]))
          : [cssRgb(t.color)];
        let min = Infinity;
        let background;
        for (const r of t.rects)
          for (const fx of [0.15, 0.5, 0.85])
            for (const fy of [0.25, 0.5, 0.75]) {
              const x = Math.min(
                  pixels.info.width - 1,
                  Math.max(0, Math.floor(r.x + r.width * fx)),
                ),
                y = Math.min(
                  pixels.info.height - 1,
                  Math.max(0, Math.floor(r.y + r.height * fy)),
                );
              const offset = (y * pixels.info.width + x) * pixels.info.channels,
                bg = [...pixels.data.subarray(offset, offset + 3)];
              for (const fg of colors) {
                const a = (fg[3] ?? 1) * t.opacity;
                const effective = fg
                  .slice(0, 3)
                  .map((v, i) => v * a + bg[i] * (1 - a));
                const current = ratio(effective, bg);
                if (current < min) {
                  min = current;
                  background = bg;
                }
              }
            }
        return {
          ...t,
          ratio: Number(min.toFixed(3)),
          threshold:
            t.fontSize >= 24 || (t.fontSize >= 18.6667 && t.weight >= 700)
              ? 3
              : 4.5,
          background,
        };
      });
      entry.hiddenGeometry = hiddenGeometry;
      entry.contrast = {
        checked: checked.length,
        failures: checked.filter((t) => t.ratio < t.threshold),
        method:
          "WCAG relative luminance; computed foreground + alpha against 9 sampled rendered-background pixels per text fragment; gradient endpoints; small text 4.5:1 / large 3:1. Not a formal accessibility certification.",
      };
      const focus = [];
      const seen = new Set();
      await evaluate("document.activeElement?.blur();window.scrollTo(0,0)");
      for (let n = 0; n < 180; n++) {
        await call(
          "Input.dispatchKeyEvent",
          {
            type: "keyDown",
            key: "Tab",
            code: "Tab",
            windowsVirtualKeyCode: 9,
            nativeVirtualKeyCode: 9,
          },
          sessionId,
        );
        await call(
          "Input.dispatchKeyEvent",
          {
            type: "keyUp",
            key: "Tab",
            code: "Tab",
            windowsVirtualKeyCode: 9,
            nativeVirtualKeyCode: 9,
          },
          sessionId,
        );
        if (state !== "live")
          await evaluate(
            "document.activeElement?.scrollIntoView({block:'nearest',inline:'nearest'})",
          );
        await evaluate(
          "new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))",
        );
        const f = await evaluate(
          `(()=>{const el=document.activeElement;if(!el||el===document.body||el.tagName==='NEXTJS-PORTAL')return null;const s=getComputedStyle(el),r=el.getBoundingClientRect();let rings=[];for(let p=el;p;p=p.parentElement){const c=getComputedStyle(p);if((c.outlineStyle!=='none'&&parseFloat(c.outlineWidth)>0)||c.boxShadow!=='none')rings.push({tag:p.tagName,outline:c.outline,shadow:c.boxShadow});}let clip={left:0,top:0,right:innerWidth,bottom:innerHeight};for(let p=el.parentElement;p;p=p.parentElement){if(p===document.documentElement)continue;const c=getComputedStyle(p),q=p.getBoundingClientRect();if(/hidden|auto|scroll|clip/.test(c.overflowX)){clip.left=Math.max(clip.left,q.left);clip.right=Math.min(clip.right,q.right);}if(/hidden|auto|scroll|clip/.test(c.overflowY)){clip.top=Math.max(clip.top,q.top);clip.bottom=Math.min(clip.bottom,q.bottom);}}const d=parseFloat(s.outlineOffset)+parseFloat(s.outlineWidth)/2;const o={left:r.left-d,right:r.right+d,top:r.top-d,bottom:r.bottom+d};const inside=(v,a,b)=>v>=a&&v<=b;const h=Math.max(0,Math.min(o.right,clip.right)-Math.max(o.left,clip.left));const v=Math.max(0,Math.min(o.bottom,clip.bottom)-Math.max(o.top,clip.top));const perimeter=2*((o.right-o.left)+(o.bottom-o.top));const visible=(inside(o.top,clip.top,clip.bottom)?h:0)+(inside(o.bottom,clip.top,clip.bottom)?h:0)+(inside(o.left,clip.left,clip.right)?v:0)+(inside(o.right,clip.left,clip.right)?v:0);const outlineFraction=Number.isFinite(visible/perimeter)?visible/perimeter:0;const header=document.querySelector('header').getBoundingClientRect();return{outlineFraction,key:(()=>{window.__m12bFocusIds??=new WeakMap();window.__m12bNextFocusId??=0;if(!window.__m12bFocusIds.has(el))window.__m12bFocusIds.set(el,++window.__m12bNextFocusId);return window.__m12bFocusIds.get(el)})(),tag:el.tagName,name:el.getAttribute('aria-label')||el.getAttribute('title')||el.textContent.trim().slice(0,100),focusVisible:el.matches(':focus-visible'),rings,rect:r.toJSON(),underStickyHeader:!el.closest('header')&&r.top<header.bottom-1,insideViewport:r.width>0&&r.height>0&&r.bottom>0&&r.top<innerHeight};})()`,
        );
        if (!f) {
          if (focus.length) break;
          continue;
        }
        if (seen.has(f.key)) break;
        seen.add(f.key);
        focus.push(f);
        if (
          state === "live" &&
          f.rect.top < 150 &&
          [
            "Pricing",
            "Search kind",
            "Global search",
            "Global search (mobile)",
          ].includes(f.name)
        ) {
          const capture = await call(
            "Page.captureScreenshot",
            { format: "png" },
            sessionId,
          );
          writeFileSync(
            join(
              directory,
              "focus-" +
                f.name.toLowerCase().replace(/[^a-z]+/g, "-") +
                "-" +
                width +
                ".png",
            ),
            Buffer.from(capture.data, "base64"),
          );
        }
      }
      const requiredFocus = await evaluate(
        `(()=>{window.__m12bFocusIds??=new WeakMap();window.__m12bNextFocusId??=0;return [...document.querySelectorAll('a[href],button,input,select,summary,[tabindex]')].filter(el=>!el.disabled&&el.tabIndex>=0&&el.getClientRects().length&&getComputedStyle(el).visibility==='visible'&&!el.closest('nextjs-portal')).map(el=>{if(!window.__m12bFocusIds.has(el))window.__m12bFocusIds.set(el,++window.__m12bNextFocusId);return {key:window.__m12bFocusIds.get(el),name:el.getAttribute('aria-label')||el.textContent.trim().slice(0,80)}})})()`,
      );
      const missingFocus = requiredFocus.filter((el) => !seen.has(el.key));
      entry.focus = {
        method:
          state === "live"
            ? "Native Tab traversal of hydrated local app"
            : "Tab-selected static component fixture, explicitly scrolled into view to inspect focus styling; not a hydrated/session keyboard journey",
        count: focus.length,
        required: requiredFocus.length,
        missing: missingFocus,
        items: focus,
        failures: focus.filter(
          (f) =>
            !f.focusVisible ||
            !f.rings.length ||
            !f.insideViewport ||
            f.underStickyHeader ||
            f.outlineFraction < 0.5,
        ),
      };
      // Inspect search/input and a middle page focus ring at narrow/desktop widths.
      if (state === "live") await shot(`focus-${width}.png`);
      results.push(entry);
      writeFileSync(
        join(directory, "report.json"),
        JSON.stringify({ status: "incomplete", results }, null, 2) + "\n",
      );
      console.log(
        state,
        width,
        "contrast",
        entry.contrast.failures.length,
        "focus",
        entry.focus.failures.length,
      );
    }
  }
  const failures = results.flatMap((r) =>
    r.contrast.failures.map((f) => ({ state: r.state, width: r.width, ...f })),
  );
  const focusFailures = results.flatMap((r) =>
    r.focus.failures.map((f) => ({ state: r.state, width: r.width, ...f })),
  );
  const pass =
    !failures.length &&
    !focusFailures.length &&
    results.every(
      (r) =>
        r.geometry.scrollWidth <= r.width &&
        r.focus.missing.length === 0 &&
        r.focus.count >= 20,
    );
  writeFileSync(
    join(directory, "report.json"),
    JSON.stringify(
      {
        status: pass ? "pass" : "findings",
        results,
        failures,
        focusFailures,
        blockedMethods,
        limitations: [
          "Signed-in cases use actual components with a stubbed server session; a real user session requires operator confirmation.",
          "Text-background sampling and focus metrics supplement visual inspection, not every WCAG criterion.",
        ],
      },
      null,
      2,
    ) + "\n",
  );
  console.log(
    JSON.stringify({
      status: pass ? "pass" : "findings",
      states: results.length,
      textFailures: failures.length,
      focusFailures: focusFailures.length,
    }),
  );
  if (!pass) process.exitCode = 1;
} finally {
  await call("Browser.close").catch(() => {});
  browser.kill();
}
