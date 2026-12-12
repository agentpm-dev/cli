// Offline source/reference audit for the M16B planning handoff. No network calls.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const evidence = dirname(fileURLToPath(import.meta.url));
const spec = resolve(evidence, "../..");
const workspace = resolve(spec, "../../..");
const documents = [
  "agentpm-developer-handoff.md",
  "m16b-comprehension-walkthrough.md",
  "m16b-observations.md",
  "m16b-verification.md",
];
let relativeLinks = 0;
const publicDocRoutes = new Set();
for (const name of documents) {
  const body = readFileSync(resolve(spec, name), "utf8");
  for (const match of body.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
    const target = match[1];
    if (/^(?:[a-z]+:|#)/i.test(target)) continue;
    const path = decodeURIComponent(target.split("#")[0]);
    assert.ok(existsSync(resolve(spec, path)), `${name}: missing ${target}`);
    relativeLinks++;
  }
  for (const match of body.matchAll(
    /https:\/\/agentpackagemanager\.com\/docs\/latest\/([a-z0-9/-]+)/g,
  )) {
    const route = match[1];
    assert.ok(
      existsSync(resolve(workspace, "agentpm-api/docs/v0.1", `${route}.mdx`)),
      `No local public-doc source for ${route}`,
    );
    publicDocRoutes.add(route);
  }
}
const baseline = JSON.parse(
  readFileSync(resolve(evidence, "source-baseline.json"), "utf8"),
);
let sourceFiles = 0;
for (const [repo, state] of Object.entries(baseline.repositories)) {
  for (const [path, expected] of Object.entries(state.files)) {
    const actual = createHash("sha256")
      .update(readFileSync(resolve(workspace, repo, path)))
      .digest("hex");
    assert.equal(actual, expected, `Audited source changed: ${repo}/${path}`);
    sourceFiles++;
  }
}
const report = {
  status: "pass",
  command:
    "node specs/2026-10-09-category-hardening/assets/m16b/check-documents.mjs",
  working_directory: "agentpm",
  documents,
  relative_links_checked: relativeLinks,
  public_doc_routes_with_local_sources: [...publicDocRoutes].sort(),
  source_hashes_matched: sourceFiles,
  limitations:
    "Offline reference/source integrity only; not public availability, participant comprehension or independent review.",
};
writeFileSync(
  resolve(evidence, "document-checks.json"),
  JSON.stringify(report, null, 2) + "\n",
);
process.stdout.write(JSON.stringify(report, null, 2) + "\n");
