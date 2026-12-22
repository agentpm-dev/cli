from pathlib import Path
import re
import json
import subprocess

W = Path("/Users/zackhine/projects/agentpm-project")
OUT = W / "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/sdk"
D = W / "agentpm-api/docs/v0.2/reference/sdk"
R = Path(json.loads((OUT / "workspace.json").read_text())["root"])
blocks = re.findall(r"```typescript\n(.*?)\n```", (D / "node.mdx").read_text(), re.S)
# Type-check the reference declarations together, and exact executable blocks separately.
decls = []
for b in blocks:
    if b.startswith("function "):
        decls.append(re.sub(r"^function ", "declare function ", b, flags=re.M))
    if b.startswith("export type ") or b.startswith("type "):
        decls.append(b)
(R / "reference.d.ts").write_text("\n".join(decls) + "\n")
# Compile exact authored executable examples (one module per block).
files = [str(R / "reference.d.ts")]
for page in ["node", "discovery"]:
    for i, src in enumerate(
        re.findall(
            r"```typescript\n(.*?)\n```", (D / (page + ".mdx")).read_text(), re.S
        )
    ):
        if not src.startswith("import "):
            continue
        p = R / f"{page}-{i}.mts"
        p.write_text(src + "\n")
        files.append(str(p))
# Prove literal overload discrimination and reject a boolean union not covered by the published overloads.
p = R / "overloads.mts"
p.write_text(
    """import {load, type JsonValue, type ToolMeta} from '@agentpm/sdk';
const a: (x:JsonValue)=>Promise<JsonValue> = await load('x@1.0.0');
const b: {func:(x:JsonValue)=>Promise<JsonValue>;meta:ToolMeta} = await load('x@1.0.0',{withMeta:true});
const choose: boolean = Math.random()>0.5;
// @ts-expect-error Published overloads require a literal discriminant.
await load('x@1.0.0',{withMeta:choose});
"""
)
files.append(str(p))
args = [
    str(W / "agentpm-sdk-node/node_modules/.bin/tsc"),
    "--noEmit",
    "--strict",
    "--module",
    "NodeNext",
    "--target",
    "ES2022",
    "--moduleResolution",
    "NodeNext",
    "--skipLibCheck",
    "false",
    "--typeRoots",
    str(W / "agentpm-sdk-node/node_modules/@types"),
    "--types",
    "node",
    *files,
]
p = subprocess.run(args, capture_output=True, text=True)
(OUT / "typescript-check.json").write_text(
    json.dumps(
        dict(argv=args, exit=p.returncode, stdout=p.stdout, stderr=p.stderr), indent=2
    )
    + "\n"
)
print(p.returncode, p.stdout, p.stderr)

assert p.returncode == 0
