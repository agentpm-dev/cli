import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const require = createRequire(resolve("package.json"));
const playwright = createRequire(
  "/tmp/agentpm-m17c-batch6-c-browser-tools/package.json",
)("playwright");
const { buildAccessibilityFixture } = await import(
  pathToFileURL(resolve("scripts/build-accessibility-fixture.mjs")).href
);
const postcss = require("postcss"),
  tailwindcss = require("tailwindcss"),
  autoprefixer = require("autoprefixer");
const bundle = await buildAccessibilityFixture();
const css = (
  await postcss([
    tailwindcss({ config: "tailwind.config.ts" }),
    autoprefixer,
  ]).process(readFileSync("src/styles/globals.css", "utf8"), {
    from: "src/styles/globals.css",
  })
).css;
const mutations = [];
const server = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (!["GET", "HEAD"].includes(req.method)) {
    mutations.push({ method: req.method, path: url.pathname });
    res.writeHead(503, { "content-type": "application/json" });
    return res.end('{"error":"Fixture mutation denied"}');
  }
  if (url.pathname === "/fixture.js") {
    res.setHeader("content-type", "application/javascript");
    return res.end(bundle);
  }
  if (url.pathname === "/fixture.css") {
    res.setHeader("content-type", "text/css");
    return res.end(css);
  }
  if (url.pathname.startsWith("/api/me/")) {
    res.setHeader("content-type", "application/json");
    return res.end('{"members":[],"signers":[]}');
  }
  res.setHeader("content-type", "text/html");
  res.end(
    '<!doctype html><html lang="en"><head><title>Isolated signer controls</title><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/fixture.css"></head><body><div id="fixture-root"></div><script src="/fixture.js"></script></body></html>',
  );
});
const out = "/tmp/agentpm-batch9-signers-browser";
mkdirSync(out, { recursive: true });
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const signerId = "cccccccc-cccc-4ccc-8ccc-cccccccccccc";
const command =
  'agentpm namespace add-signer --namespace fixture --label "My laptop" --pubkey pub.txt';
const results = [];
const axe = readFileSync(
  "/tmp/agentpm-m17c-batch5-axe/node_modules/axe-core/axe.min.js",
  "utf8",
);
try {
  for (const engine of ["chromium", "webkit", "firefox"]) {
    const browser = await playwright[engine].launch({
      headless: true,
      ...(engine === "chromium" ? { channel: "chrome" } : {}),
    });
    try {
      for (const width of [1440, 390, 320]) {
        const context = await browser.newContext({
          viewport: { width, height: 1000 },
          reducedMotion: "reduce",
        });
        await context.addInitScript(() =>
          Object.defineProperty(navigator, "clipboard", {
            configurable: true,
            value: {
              writeText: async (value) => {
                if (window.__denySignerClipboard)
                  throw new Error("Clipboard denied");
                window.__signerClipboard = value;
              },
            },
          }),
        );
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (error) => errors.push(error.message));
        await page.goto(base + "/?state=account");
        await page.getByRole("button", { name: "Manage", exact: true }).focus();
        await page.keyboard.press("Enter");
        const dialog = page.getByRole("dialog", {
          name: "Manage namespace",
          exact: true,
        });
        await dialog.waitFor();
        assert.ok(
          await dialog
            .getByRole("heading", { name: "Manage namespace", exact: true })
            .evaluate((e) => e === document.activeElement),
        );
        assert.equal(
          await dialog
            .getByRole("group", { name: "Signer command code" })
            .textContent(),
          command,
        );
        const region = dialog.getByRole("region", {
          name: "Namespace signing keys",
        });
        assert.equal(
          await region.getByText(signerId, { exact: true }).count(),
          1,
        );
        assert.ok(
          (await region.getByText(signerId, { exact: true }).boundingBox())
            .width >= 90,
          "Signer ID must retain a readable column width",
        );
        const copy = region.getByRole("button", {
          name: "Copy signer ID for Fixture laptop",
        });
        await copy.focus();
        await page.keyboard.press("Space");
        await dialog.getByText("Copied signer ID.", { exact: true }).waitFor();
        assert.equal(
          await page.evaluate(() => window.__signerClipboard),
          signerId,
        );
        assert.ok(await copy.evaluate((e) => e === document.activeElement));
        assert.equal(await copy.textContent(), "Copied");
        const fingerprintCopy = region.getByRole("button", {
          name: "Copy fingerprint for Fixture laptop",
        });
        await fingerprintCopy.click();
        await dialog
          .getByText("Copied fingerprint.", { exact: true })
          .waitFor();
        assert.match(
          await page.evaluate(() => window.__signerClipboard),
          /^SHA256:/,
        );
        assert.equal(await fingerprintCopy.textContent(), "Copied");
        assert.equal(await copy.textContent(), "Copy");
        await page.evaluate(() => (window.__denySignerClipboard = true));
        await copy.click();
        await dialog
          .getByText("Could not copy signer ID. Select and copy it manually.", {
            exact: true,
          })
          .waitFor();
        assert.equal(await copy.textContent(), "Copy failed");
        await page.evaluate(() => (window.__denySignerClipboard = false));
        await copy.click();
        await dialog.getByText("Copied signer ID.", { exact: true }).waitFor();
        assert.equal(await copy.textContent(), "Copied");
        await dialog
          .getByRole("button", { name: "Copy Signer command" })
          .click();
        assert.equal(
          await page.evaluate(() => window.__signerClipboard),
          command,
        );
        const revoke = region.getByRole("button", {
          name: "Revoke",
          exact: true,
        });
        assert.ok(await revoke.isEnabled());
        await revoke.scrollIntoViewIfNeeded();
        const buttonBounds = await revoke.boundingBox(),
          regionBounds = await region.boundingBox();
        assert.ok(
          buttonBounds.x >= regionBounds.x - 1 &&
            buttonBounds.x + buttonBounds.width <=
              regionBounds.x + regionBounds.width + 1,
        );
        const fit = await page.evaluate(() => ({
          page: document.documentElement.scrollWidth <= innerWidth + 1,
          modal:
            document.querySelector("dialog").getBoundingClientRect().width <=
            innerWidth,
        }));
        assert.deepEqual(fit, { page: true, modal: true });
        let accessibility = [];
        if (engine === "chromium") {
          await page.addScriptTag({ content: axe });
          accessibility = await page.evaluate(async () => {
            const result = await window.axe.run(
              document.querySelector("dialog"),
              {
                runOnly: {
                  type: "tag",
                  values: ["wcag2a", "wcag2aa", "wcag21aa"],
                },
              },
            );
            return result.violations.map((v) => ({
              id: v.id,
              impact: v.impact,
              targets: v.nodes.map((n) => n.target),
            }));
          });
          assert.deepEqual(accessibility, []);
          await region.evaluate((e) => {
            e.scrollLeft = 0;
          });
          await dialog.screenshot({
            path: `${out}/signer-controls-${width}.png`,
          });
        }
        assert.deepEqual(errors, []);
        results.push({
          engine,
          width,
          keyboardCopy: true,
          visibleCopyFeedback: true,
          failureAndRetry: true,
          exactSignerId: true,
          distinctFingerprint: true,
          correctCommand: true,
          noOverflow: true,
          axe: accessibility,
        });
        await page.keyboard.press("Escape");
        await dialog.waitFor({ state: "detached" });
        assert.ok(
          await page
            .getByRole("button", { name: "Manage", exact: true })
            .evaluate((e) => e === document.activeElement),
        );
        await context.close();
      }
    } finally {
      await browser.close();
    }
  }
} finally {
  await new Promise((resolve) => server.close(resolve));
}
assert.deepEqual(mutations, []);
const parserHelp = execFileSync(
  resolve("../agentpm/target/debug/agentpm"),
  [
    "namespace",
    "add-signer",
    "--namespace",
    "fixture",
    "--label",
    "My laptop",
    "--pubkey",
    "pub.txt",
    "--help",
  ],
  { encoding: "utf8", env: { ...process.env, AGENTPM_TELEMETRY: "0" } },
);
assert.match(parserHelp, /namespace add-signer/);
writeFileSync(
  out + "/results.json",
  JSON.stringify(
    {
      boundary:
        "Real profile components, synthetic authorized account data; clipboard intercepted; API writes denied. No real account/signer/credential mutation.",
      results,
      mutations,
      actualCliParserHelp: true,
    },
    null,
    2,
  ) + "\n",
);
console.log(
  "Passed",
  results.length,
  "signer dialog browser/viewport checks; native CLI parser accepted the example.",
);
