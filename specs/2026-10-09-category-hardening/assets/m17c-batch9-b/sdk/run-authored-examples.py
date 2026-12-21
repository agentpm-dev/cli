import json
import os
import subprocess
import re
from pathlib import Path

W = Path("/Users/zackhine/projects/agentpm-project")
OUT = W / "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/sdk"
D = W / "agentpm-api/docs/v0.2/reference/sdk"
R = Path(json.loads((OUT / "workspace.json").read_text())["root"])
PYEX = "/tmp/m17c-batch6-python-sdk/bin/python"
NODE = "/opt/homebrew/bin/node"
CLI = "/opt/homebrew/bin/agentpm"
env = {
    k: v
    for k, v in os.environ.items()
    if not any(
        x in k.upper()
        for x in ["TOKEN", "PASSWORD", "SECRET", "OPENAI", "ANTHROPIC", "CLERK"]
    )
}
env.update(
    AGENTPM=CLI,
    AGENTPM_TELEMETRY="0",
    AGENTPM_BASE_URL="http://127.0.0.1:1",
    NO_COLOR="1",
)
rows = []


def run(label, args, cwd=None, extra=None, ok=True):
    p = subprocess.run(
        args,
        cwd=cwd or R / "metadata",
        env={**env, **(extra or {})},
        capture_output=True,
        text=True,
        timeout=60,
    )
    row = dict(
        label=label, argv=args, exit=p.returncode, stdout=p.stdout, stderr=p.stderr
    )
    rows.append(row)
    (OUT / "runtime.json").write_text(
        json.dumps(rows, indent=2).replace(str(R), "<workspace>") + "\n"
    )
    assert (p.returncode == 0) == ok, row
    print(label, p.returncode, flush=True)
    return p


# Existing install replay via real CLI; network deliberately disabled.
run(
    "metadata-frozen-without-consumer-rejected",
    [CLI, "install", "--frozen", "--machine"],
    ok=False,
)
local = R / "empty-consumer"
local.mkdir(exist_ok=True)
(local / "agent.json").write_text(
    json.dumps(
        {
            "kind": "agent",
            "name": "sdk-fixture",
            "version": "1.0.0",
            "description": "Local SDK install fixture",
            "standard": {"id": "agentpm", "version": "1.0.0"},
        }
    )
)
run("local-cli-install", [CLI, "install", "--machine"], cwd=local)
run("local-cli-frozen", [CLI, "install", "--frozen", "--machine"], cwd=local)
# Extract exact authored executable blocks, not declaration/type-only reference blocks.
for page in ["node", "python", "discovery"]:
    text = (D / (page + ".mdx")).read_text()
    for i, (lang, src) in enumerate(
        re.findall(r"```(typescript|python)\n(.*?)\n```", text, re.S)
    ):
        if not (src.startswith("import ") or src.startswith("from agentpm import")):
            continue
        # Skip type import fragments; executable examples use public package imports.
        path = R / "metadata" / f'{page}-{i}.{"ts" if lang=="typescript" else "py"}'
        path.write_text(src + "\n")
        if lang == "typescript":
            js = src.replace("memory.contracts[0]!", "memory.contracts[0]")
            path.with_suffix(".mjs").write_text(js + "\n")
            run(
                f"{page}-block-{i}",
                [NODE, str(path.with_suffix(".mjs"))],
                cwd=R / "metadata",
                ok="to_langchain_tool" not in src,
            )
        else:
            run(
                f"{page}-block-{i}",
                [PYEX, str(path)],
                cwd=R / "metadata",
                ok="to_langchain_tool" not in src,
            )
# Real published CJS and ESM export inventory.
p = run(
    "node-exports",
    [
        NODE,
        "--input-type=module",
        "-e",
        "import * as sdk from '@agentpm/sdk';import {createRequire} from 'node:module';const cjs=createRequire(import.meta.url)('@agentpm/sdk');if(Object.keys(sdk).sort().join()!=Object.keys(cjs).sort().join())throw Error('export mismatch');console.log(JSON.stringify(Object.keys(sdk).sort()))",
    ],
)
(OUT / "node-exports.json").write_text(p.stdout)
run(
    "node-unexported-adapter",
    [
        NODE,
        "--input-type=module",
        "-e",
        "try{await import('@agentpm/sdk/adapters/langchain');throw Error('unexpected')}catch(e){if(e.code!=='ERR_PACKAGE_PATH_NOT_EXPORTED')throw e;console.log(e.code)}",
    ],
)
run(
    "python-exports",
    [
        PYEX,
        "-c",
        "import agentpm,json,inspect;print(json.dumps({'version':agentpm.__version__,'exports':agentpm.__all__,'signatures':{n:str(inspect.signature(getattr(agentpm,n))) for n in agentpm.__all__ if n.startswith('load')}}))",
    ],
)
# Focused loader error, deferred execution, contract and discovery probes.
js = """import assert from 'node:assert/strict';import fs from 'node:fs';import * as s from '@agentpm/sdk';
const agent=await s.loadAgent('@zack/devwork-copilot@0.1.11');assert(agent.resolvedTools.length);assert(agent.resolvedSkills.length);assert(agent.resolvedLoop);
for(const n of ['Agent','Skill','Knowledge','Memory','Profile','Loop']) assert.equal(typeof s['load'+n],'function');
await assert.rejects(s.load('@zack/summarize-text@0.1.11'),/Missing environment variable/);
await assert.rejects(s.loadSkill('@zack/issue-triage-playbook@99.0.0'),/not found/);
const m=await s.loadMemory('@zack/devwork-maintainer-state@0.1.1');assert.equal(s.loadMemoryContract(m,{space:m.contracts[0].space,recordType:m.contracts[0].recordType}).type,'object');assert.throws(()=>s.loadMemoryContract(m,{space:'absent',recordType:'absent'}),/was not found/);
const original=process.env.AGENTPM;process.env.AGENTPM='/no-such-cli';const loaded=await s.load('@zack/summarize-text@0.1.11',{env:{OPENAI_API_KEY:'synthetic-unused'}});await assert.rejects(loaded({}),/Install AgentPM CLI/);process.env.AGENTPM=original;
const k=agent.resolvedKnowledge[0];const saved=fs.readFileSync(k.manifestPath);try{fs.writeFileSync(k.manifestPath,JSON.stringify({version:k.version}));await assert.rejects(s.loadAgent('@zack/devwork-copilot@0.1.11'),/not a knowledge/);}finally{fs.writeFileSync(k.manifestPath,saved);}
console.log('loader negative/deferred/contract/metadata checks passed');"""
(R / "metadata/edges.mjs").write_text(js)
run("node-edges", [NODE, str(R / "metadata/edges.mjs")])
py = """import os,json
from pathlib import Path
from agentpm import *
def raises(cls, fn, needle):
 try:fn()
 except cls as e:assert needle in str(e),str(e)
 else:raise AssertionError('expected exception')
a=load_agent('@zack/devwork-copilot@0.1.11')
raises(ValueError,lambda:load('@zack/summarize-text@0.1.11'),'Missing environment variable')
raises(FileNotFoundError,lambda:load_skill('@zack/issue-triage-playbook@99.0.0'),'not found')
m=load_memory('@zack/devwork-maintainer-state@0.1.1');raises(ValueError,lambda:load_memory_contract(m,space='absent',record_type='absent'),'was not found')
os.environ['AGENTPM']='/no-such-cli';f=load('@zack/summarize-text@0.1.11',env={'OPENAI_API_KEY':'synthetic-unused'});raises(RuntimeError,lambda:f({}),'Install AgentPM CLI')
k=Path(a['resolvedKnowledge'][0]['manifestPath']);saved=k.read_bytes()
try:
 k.write_text(json.dumps({'version':a['resolvedKnowledge'][0]['version']}));raises(ValueError,lambda:load_agent('@zack/devwork-copilot@0.1.11'),'not a knowledge')
finally:k.write_bytes(saved)
print('loader negative/deferred/contract/metadata checks passed')
"""
(R / "metadata/edges.py").write_text(py)
run("python-edges", [PYEX, str(R / "metadata/edges.py")])
print("Workspace", R)
