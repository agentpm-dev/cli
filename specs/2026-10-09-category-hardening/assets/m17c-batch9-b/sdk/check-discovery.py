import json
import subprocess
import os
from pathlib import Path

W = Path("/Users/zackhine/projects/agentpm-project")
OUT = W / "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/sdk"
R = Path(json.loads((OUT / "workspace.json").read_text())["root"])
root = R / "metadata"
# Synthetic version directories exercise lookup only; never presented as released versions.
for base, versions in [("first", ["1.0.0", "1.1.0-beta.1"]), ("second", ["2.0.0"])]:
    for v in versions:
        p = root / base / "probe/style" / v
        p.mkdir(parents=True, exist_ok=True)
        (p / "agent.json").write_text(
            json.dumps(dict(kind="profile", name="style", version=v, profile={}))
        )
js = """import * as s from '@agentpm/sdk';import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';
const root=process.cwd();process.env.AGENTPM_PROFILE_DIR=path.join(root,'second');const opts={profileDirOverride:path.join(root,'first')};const out={};
for(const selector of ['latest','1.0.0','2.0.0','>=1.0.0 <2.0.0','^1.0.0','1.x',' ']){try{out[selector]=(await s.loadProfile('@probe/style@'+selector,opts)).version}catch(e){out[selector]=e.constructor.name}}
assert.equal(out.latest,'1.1.0-beta.1');assert.equal(out['2.0.0'],'2.0.0');assert.equal(out['>=1.0.0 <2.0.0'],'1.0.0');assert.equal(out['1.x'],'1.0.0');assert.equal(out[' '],'1.0.0');
assert.equal((await s.loadProfile('@probe/style@latest')).version,'2.0.0');
const a=await s.loadAgent('@zack/devwork-copilot@0.1.11');const saved=fs.readFileSync('agent.lock');const lock=JSON.parse(saved);for(const v of [2,3,4]){lock.lockfile_version=v;fs.writeFileSync('agent.lock',JSON.stringify(lock));assert((await s.loadAgent('@zack/devwork-copilot@0.1.11')).resolvedTools.length);}lock.lockfile_version=99;fs.writeFileSync('agent.lock',JSON.stringify(lock));await assert.rejects(s.loadAgent('@zack/devwork-copilot@0.1.11'),/Unsupported lockfile/);fs.writeFileSync('agent.lock',saved);
const ref=a.resolvedTools[0];fs.renameSync(ref.root,ref.root+'.held');try{const r=(await s.loadAgent('@zack/devwork-copilot@0.1.11')).resolvedTools[0];assert.equal(r.root,null);assert.equal(r.manifestPath,null);}finally{fs.renameSync(ref.root+'.held',ref.root);}
const f=await s.load('@zack/json-transform@0.1.2',{withMeta:true});assert.equal(f.meta.runtime,undefined);await assert.rejects(f.func({}),/schema/);const bad=await s.load('@zack/json-transform@0.1.2',{timeoutMs:0});await assert.rejects(bad({}),/positive finite/);
console.log(JSON.stringify(out));"""
py = """import os,json
from pathlib import Path
from agentpm import load_profile,load_agent,load
root=Path.cwd();os.environ['AGENTPM_PROFILE_DIR']=str(root/'second');out={}
for selector in ['latest','1.0.0','2.0.0','>=1.0.0 <2.0.0','^1.0.0','1.x',' ']:
 try:out[selector]=load_profile('@probe/style@'+selector,profile_dir_override=str(root/'first'))['version']
 except Exception as e:out[selector]=type(e).__name__
assert out['latest']=='1.1.0-beta.1';assert out['2.0.0']=='2.0.0';assert out['>=1.0.0 <2.0.0']=='1.1.0-beta.1';assert out['1.x'] in ['ValueError','FileNotFoundError'];assert out[' ']=='1.1.0-beta.1'
assert load_profile('@probe/style@latest')['version']=='2.0.0'
p=root/'agent.lock';saved=p.read_bytes();lock=json.loads(saved)
try:
 for v in [2,3,4]:
  lock['lockfile_version']=v;p.write_text(json.dumps(lock));assert load_agent('@zack/devwork-copilot@0.1.11')['resolvedTools']
 lock['lockfile_version']=99;p.write_text(json.dumps(lock))
 try:load_agent('@zack/devwork-copilot@0.1.11')
 except ValueError as e:assert 'Unsupported lockfile' in str(e)
 else:raise AssertionError('expected unsupported lock')
finally:p.write_bytes(saved)
a=load_agent('@zack/devwork-copilot@0.1.11');p=Path(a['resolvedTools'][0]['root']);p.rename(str(p)+'.held')
try:
 r=load_agent('@zack/devwork-copilot@0.1.11')['resolvedTools'][0];assert r['root'] is None and r['manifestPath'] is None
finally:Path(str(p)+'.held').rename(p)
f=load('@zack/json-transform@0.1.2',with_meta=True);assert 'runtime' not in f['meta']
try:f['func']({})
except RuntimeError as e:assert 'schema' in str(e)
else:raise AssertionError('expected schema failure')
bad=load('@zack/json-transform@0.1.2',timeout=0)
try:bad({})
except ValueError as e:assert 'positive finite' in str(e)
else:raise AssertionError('expected timeout failure')
print(json.dumps(out))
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
    p = root / ("discovery-edges." + ("mjs" if name == "node" else "py"))
    p.write_text(src)
    q = subprocess.run(
        [exe, str(p)], cwd=root, env=env, capture_output=True, text=True, timeout=60
    )
    rows.append(
        dict(language=name, exit=q.returncode, stdout=q.stdout, stderr=q.stderr)
    )
    print(rows[-1])
    assert q.returncode == 0
(OUT / "discovery-checks.json").write_text(json.dumps(rows, indent=2) + "\n")
