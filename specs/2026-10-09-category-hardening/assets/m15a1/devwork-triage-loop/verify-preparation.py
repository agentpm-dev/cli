from pathlib import Path
import hashlib
import json
import os
import subprocess
import tarfile

ROOT = Path('/Users/zackhine/projects/agentpm-project')
PKG = ROOT / 'agentpm-examples/loop-packages/devwork-triage-loop'
EV = Path(__file__).resolve().parent
CLI = ROOT / 'agentpm/target/debug/agentpm'
ENV = {**os.environ, 'AGENTPM_TELEMETRY': '0', 'AGENTPM_BASE_URL': 'https://api.agentpackagemanager.com'}

before_text = (EV / 'source-before.agent.json').read_text()
after_text = (PKG / 'agent.json').read_text()
before, after = json.loads(before_text), json.loads(after_text)
changed = sorted(k for k in before.keys() | after.keys() if before.get(k) != after.get(k))
assert changed == ['$schema', 'standard', 'version'], changed
assert before['version'] == '0.1.0' and after['version'] == '0.1.1'
assert after['standard'] == {'id': 'agentpm', 'version': '1.0.0'}
assert after['$schema'] == 'https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json'
assert before['loop'] == after['loop']

def raw_loop(text):
    start = text.index('"loop": ') + len('"loop": ')
    _, length = json.JSONDecoder().raw_decode(text[start:])
    return text[start:start + length]

assert raw_loop(before_text) == raw_loop(after_text), 'Loop JSON text changed'
loop = after['loop']
assert 'checkpoints' not in loop
assert loop['limits'] == {'max_steps': 10}
assert loop['error_policy'] == {'tool_failure': {'action': 'handoff'}, 'phase_failure': {'action': 'abort'}}
assert len(loop['phases']) == 3 and len(loop['transitions']) == 7
assert loop['phases'][2]['access']['tools'] is False
outcomes = {(p['id'], o['id']) for p in loop['phases'] for o in p['outcomes']}
assert outcomes == {(t['from'], t['on']) for t in loop['transitions']}
reached = {loop['entry_phase']}
while True:
    expanded = reached | {t['to'] for t in loop['transitions'] if t['from'] in reached}
    if expanded == reached:
        break
    reached = expanded
assert {p['id'] for p in loop['phases']} <= reached
assert {'$end', '$handoff'} <= reached
readme = (PKG / 'README.md').read_text()
for t in loop['transitions']:
    cells = [f"`{t[k]}`" for k in ('from', 'on', 'to')]
    assert any([c.strip() for c in line.split('|')[1:-1]] == cells for line in readme.splitlines())
assert (PKG / after['readme']).is_file()
assert 'card.agentpackagemanager' not in readme

build = json.loads((EV / 'build/package-build.json').read_text())
archive = EV / 'build' / build['artifact_path']
digest = hashlib.sha256(archive.read_bytes()).hexdigest()
assert build['artifact_sha256'] == 'sha256:' + digest
unpacked = EV / 'unpacked'
unpacked.mkdir(exist_ok=True)
with tarfile.open(archive) as tar:
    members = tar.getmembers()
    names = [m.name for m in members]
    assert set(names) == {'agent.json', 'README.md'}, names
    for m in members:
        assert m.isfile()
        contents = tar.extractfile(m).read()
        assert contents == (PKG / m.name).read_bytes(), m.name
        (unpacked / m.name).write_bytes(contents)

commands = json.loads((EV / 'commands.json').read_text())
def run(label, args, cwd):
    p = subprocess.run([str(a) for a in args], cwd=cwd, env=ENV, capture_output=True, text=True)
    (EV / (label + '.stdout.txt')).write_text(p.stdout)
    (EV / (label + '.stderr.txt')).write_text(p.stderr)
    commands.append({'label': label, 'argv': [str(a) for a in args], 'cwd': str(cwd), 'environment': {'AGENTPM_TELEMETRY': '0', 'AGENTPM_BASE_URL': ENV['AGENTPM_BASE_URL']}, 'exit_code': p.returncode, 'stdout': label + '.stdout.txt', 'stderr': label + '.stderr.txt'})
    print(label, 'exit', p.returncode)
    assert p.returncode == 0, p.stdout + p.stderr

run('lint-archive', [CLI, 'lint', '--strict', '--apds', 'packaged', '--package-root', unpacked, '--format', 'json'], unpacked)
run('format-check', [ROOT / 'agentpm-web/node_modules/.bin/prettier', '--check', PKG / 'agent.json', PKG / 'README.md'], ROOT / 'agentpm-web')
for label in ['lint-standalone', 'lint-packaged', 'lint-archive']:
    report = json.loads((EV / (label + '.stdout.txt')).read_text())[0]
    assert report['ok'] and report['issues'] == []
    assert report['apds']['status'] == 'conformant'
    assert report['apds']['unevaluated'] == []
    assert 'APDS-LOOP-002' in report['apds']['evaluated_rules']
    assert report['apds']['runner_evaluated'] is False
assert all(c['exit_code'] == 0 for c in commands)
(EV / 'commands.json').write_text(json.dumps(commands, indent=2) + '\n')
summary = {'status': 'locally_prepared_before_owner_publication', 'changed_manifest_keys': changed, 'loop_payload_semantically_identical': True, 'loop_payload_text_identical': True, 'phase_count': 3, 'transition_count': 7, 'reachable': sorted(reached), 'checkpoints': 'absent before and after', 'source_issues': [], 'packaged_issues': [], 'archive_members': names, 'archive_matches_source_bytes': True, 'artifact_sha256': digest, 'artifact_size': archive.stat().st_size, 'graph_validation': 'APDS-LOOP-002 evaluated and conformant in standalone, packaged-source and unpacked-archive lint', 'runner_evaluated': False, 'root_readme_impact': 'Existing root README links to this directory without a version or execution claim; no edit required for this package. Main owns downstream Agent pin and resolved-composition checks.', 'publication_gates': ['Main verifies live target-version availability and old-version baselines.', 'Owner signs and publishes 0.1.1 with namespace zack.', 'Independent Registry APDS/signature/attestation/scan and published README/link verification.', 'Trusted clean install, frozen replay and old-release digest/installability checks.', 'Main validates the republished Agent composition against this exact Loop.']}
(EV / 'verification.json').write_text(json.dumps(summary, indent=2) + '\n')
print(json.dumps(summary, indent=2))
