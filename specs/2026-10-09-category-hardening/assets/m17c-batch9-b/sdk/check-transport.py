import json
import os
import subprocess
from pathlib import Path

W = Path("/Users/zackhine/projects/agentpm-project")
OUT = W / "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/sdk"
R = Path(json.loads((OUT / "workspace.json").read_text())["root"])
js = """import {load} from '@agentpm/sdk';import assert from 'node:assert/strict';
process.env.LAYER='process';const entry=await load('@fixture/sdk-echo@1.0.0');assert.deepEqual(await entry({}),{layer:'entrypoint',defaulted:'fallback'});
const caller=await load('@fixture/sdk-echo@1.0.0',{env:{LAYER:'caller'}});assert.deepEqual(await caller({}),{layer:'caller',defaulted:'fallback'});
const timeout=await load('@fixture/sdk-echo@1.0.0',{timeoutMs:100});await assert.rejects(timeout({pause:true}),/AgentPM timeout:/);console.log('env/defaults/real CLI timeout passed');"""
py = """import os
from agentpm import load
os.environ['LAYER']='process';entry=load('@fixture/sdk-echo@1.0.0');assert entry({})=={'layer':'entrypoint','defaulted':'fallback'}
caller=load('@fixture/sdk-echo@1.0.0',env={'LAYER':'caller'});assert caller({})=={'layer':'caller','defaulted':'fallback'}
timeout=load('@fixture/sdk-echo@1.0.0',timeout=0.1)
try:timeout({'pause':True})
except TimeoutError as e:assert 'AgentPM timeout:' in str(e)
else:raise AssertionError('expected TimeoutError')
print('env/defaults/real CLI TimeoutError passed')
"""
env = {
    k: v
    for k, v in os.environ.items()
    if not any(
        x in k.upper() for x in ["TOKEN", "SECRET", "OPENAI", "ANTHROPIC", "CLERK"]
    )
}
env.update(
    AGENTPM="/opt/homebrew/bin/agentpm",
    AGENTPM_TELEMETRY="0",
    AGENTPM_BASE_URL="http://127.0.0.1:1",
)
rows = []
for name, src, exe in [
    ("node", js, "/opt/homebrew/bin/node"),
    ("python", py, "/tmp/m17c-batch6-python-sdk/bin/python"),
]:
    p = R / "metadata" / ("transport." + ("mjs" if name == "node" else "py"))
    p.write_text(src)
    q = subprocess.run(
        [exe, str(p)],
        cwd=R / "metadata",
        env=env,
        capture_output=True,
        text=True,
        timeout=30,
    )
    rows.append(
        dict(language=name, exit=q.returncode, stdout=q.stdout, stderr=q.stderr)
    )
    print(rows[-1])
    assert q.returncode == 0
(OUT / "transport-checks.json").write_text(json.dumps(rows, indent=2) + "\n")
