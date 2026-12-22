import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const ts = createRequire(resolve("agentpm-sdk-node/package.json"))(
  "typescript",
);
const sources = new Map();
for (const name of readdirSync("agentpm-sdk-node/src").filter((x) =>
  x.endsWith(".ts"),
)) {
  const file = ts.createSourceFile(
    name,
    readFileSync("agentpm-sdk-node/src/" + name, "utf8"),
    ts.ScriptTarget.Latest,
    true,
  );
  for (const node of file.statements)
    if (ts.isTypeAliasDeclaration(node)) sources.set(node.name.text, node);
}
function shape(node) {
  const children = [];
  ts.forEachChild(node, (child) => {
    children.push(shape(child));
  });
  return [
    node.kind,
    typeof node.text === "string" ? node.text : null,
    children,
  ];
}
const md = readFileSync(
  "agentpm-api/docs/v0.2/reference/sdk/harness.mdx",
  "utf8",
);
const checked = [];
for (const match of md.matchAll(
  /```typescript title="([^"]+) declaration"\n([\s\S]*?)\n```/g,
)) {
  const file = ts.createSourceFile(
    match[1] + ".ts",
    match[2],
    ts.ScriptTarget.Latest,
    true,
  );
  for (const node of file.statements)
    if (ts.isTypeAliasDeclaration(node)) {
      assert.ok(sources.has(node.name.text), node.name.text);
      assert.deepEqual(
        shape(node),
        shape(sources.get(node.name.text)),
        node.name.text,
      );
      checked.push(node.name.text);
    }
}
assert.equal(checked.length, 95);
assert.equal(new Set(checked).size, 95);
const result = {
  source_exact_node_type_aliases: checked.length,
  comparison:
    "TypeScript AST structure and literal values; ignores source positions, comments and quote style",
  names: checked,
};
writeFileSync(
  "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/type-declaration-equivalence.json",
  JSON.stringify(result, null, 2) + "\n",
);
console.log(
  "All",
  checked.length,
  "Harness TypeScript aliases match the SDK source AST.",
);
