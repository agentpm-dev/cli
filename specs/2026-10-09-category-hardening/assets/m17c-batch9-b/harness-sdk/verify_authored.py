import argparse
import hashlib
import tempfile
import json
import os
import re
import shutil
import subprocess
from pathlib import Path

parser = argparse.ArgumentParser(
    description="Extract final authored Harness snippets, typecheck and execute against exact SDKs and real offline CLI fixtures."
)
parser.add_argument(
    "--node-package",
    type=Path,
    default=Path("/tmp/m17c-batch6-runtime/node_modules/@agentpm/sdk"),
)
parser.add_argument("--python", default="/tmp/m17c-batch6-python-sdk/bin/python")
parser.add_argument("--released-cli", default="/opt/homebrew/bin/agentpm")
parser.add_argument("--candidate-cli", type=Path)
parser.add_argument("--tsc", type=Path)
args = parser.parse_args()
out = Path(__file__).resolve().parent
w = next(parent for parent in out.parents if (parent / "agentpm-api").is_dir())
r = Path(tempfile.mkdtemp(prefix="agentpm-batch9-harness-authored-"))
doc = w / "agentpm-api/docs/v0.2/reference/sdk/harness.mdx"
text = doc.read_text()
node = args.node_package.resolve()
python = args.python
fixture = w / "agentpm-api/docs/v0.2/_fixtures/sdk-integration"
cli = str(args.candidate_cli or w / "agentpm/target/debug/agentpm")
tsc = str(args.tsc or w / "agentpm-sdk-node/node_modules/.bin/tsc")
assert json.loads((node / "package.json").read_text())["version"] == "0.1.18"
assert (
    subprocess.check_output(
        [
            python,
            "-c",
            "import importlib.metadata; print(importlib.metadata.version('agentpm'))",
        ],
        text=True,
    ).strip()
    == "0.1.18"
)
env = {
    k: v
    for k, v in os.environ.items()
    if not any(
        x in k.upper()
        for x in ["TOKEN", "SECRET", "PASSWORD", "OPENAI", "ANTHROPIC", "PYTHONPATH"]
    )
}
env.update(AGENTPM=cli, AGENTPM_NO_TELEMETRY="1", AGENTPM_TELEMETRY="0")
results = []


def run(name, argv, cwd, overrides=None, expected=0):
    p = subprocess.run(
        argv,
        cwd=cwd,
        env={**env, **(overrides or {})},
        capture_output=True,
        text=True,
        timeout=45,
    )
    result = dict(
        name=name,
        argv=argv,
        cwd=str(cwd),
        exit=p.returncode,
        stdout=p.stdout,
        stderr=p.stderr,
        expected_exit=expected,
    )
    results.append(result)
    (out / "authored-checks.json").write_text(json.dumps(results, indent=2) + "\n")
    assert p.returncode == expected, result
    print(name, p.returncode, p.stdout.strip()[:300], flush=True)
    return p


blocks = re.findall(r'```(typescript|python) title="([^"]+)"\n(.*?)\n```', text, re.S)
for i, (lang, title, body) in enumerate(blocks):
    if title not in [
        "Inspect readiness",
        "Run a configured local host",
        "Register a hook",
    ]:
        continue
    suffix = ".ts" if lang == "typescript" else ".py"
    target = r / ("authored-" + str(i) + suffix)
    if lang == "typescript":
        preamble = (
            ""
            if "import " in body
            else f'import {{ HarnessClient }} from "{node}/dist/index.js";\ndeclare const client: HarnessClient;\n'
        )
        target.write_text(
            preamble
            + body.replace('"@agentpm/sdk"', f'"{node}/dist/index.js"')
            + "\nexport {};\n"
        )
        run(
            "typecheck-" + title,
            [
                tsc,
                "--noEmit",
                "--strict",
                "--target",
                "es2022",
                "--module",
                "esnext",
                "--moduleResolution",
                "bundler",
                "--skipLibCheck",
                "--types",
                "node",
                "--typeRoots",
                str(w / "agentpm-sdk-node/node_modules/@types"),
                str(target),
            ],
            r,
        )
    else:
        target.write_text(body + "\n")
        run(
            "syntax-" + title,
            [
                python,
                "-c",
                "import ast,sys; ast.parse(open(sys.argv[1]).read())",
                str(target),
            ],
            r,
        )

for lang, ext, exe in [
    ("node", "mjs", "/opt/homebrew/bin/node"),
    ("python", "py", python),
]:
    cwd = r / ("host-" + lang)
    cwd.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(out / "fixture-agent.lock", cwd / "agent.lock")
    if lang == "node" and not (cwd / "node_modules").exists():
        (cwd / "node_modules/@agentpm").mkdir(parents=True, exist_ok=True)
        (cwd / "node_modules/@agentpm/sdk").symlink_to(node)
    for f in ["agent.json", "agentpm.sdk.harness.json", "host." + ext]:
        shutil.copyfile(fixture / f, cwd / f)
    target = cwd / ".agentpm/loops/zack/react-loop/0.1.0"
    target.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(out / "fixture-loop-agent.json", target / "agent.json")
    shutil.copyfile(out / "fixture-loop-readme.md", target / "README.md")
    # Fresh guide host run captures full terminal report, callbacks and events.
    run(lang + "-fresh-guide-host", [exe, "host." + ext], cwd)
    for file in ["result.json", "preflight.json", "callbacks.json", "events.jsonl"]:
        raw = (cwd / "capture" / file).read_text().replace(str(cwd), "<workspace>")
        (out / (lang + "-" + file)).write_text(raw)
    result = json.loads((cwd / "capture/result.json").read_text())
    assert (
        result["status"] == "ended" and result["report"]["terminal_status"] == "ended"
    )
    callbacks = json.loads((cwd / "capture/callbacks.json").read_text())
    assert (
        callbacks.count("before_model_request") == 3
        and callbacks.count("approve-next-action") == 1
    )
    # Insert exact authored lifecycle snippet after the unchanged guide callback setup.
    body = next(
        b
        for language, title, b in blocks
        if title == "Run a configured local host"
        and language == ("typescript" if lang == "node" else "python")
    )
    source = (fixture / ("host." + ext)).read_text()
    prefix = source.split(
        'fs.mkdirSync("capture"' if lang == "node" else 'capture = Path("capture")'
    )[0]
    (cwd / ("authored." + ext)).write_text(prefix + body + "\n")
    p = run(lang + "-authored-real-CLI-lifecycle", [exe, "authored." + ext], cwd)
    assert p.stdout.strip() == "ended"
    # Execute the exact authored hook registration in place of guide tracking code.
    hook = next(
        b
        for language, title, b in blocks
        if title == "Register a hook"
        and language == ("typescript" if lang == "node" else "python")
    )
    hook_prefix = prefix
    if lang == "node":
        begin = hook_prefix.index("client.onBeforeModelRequest(")
        end = hook_prefix.index("client.onApproval(", begin)
        hook_prefix = hook_prefix[:begin] + hook + "\n" + hook_prefix[end:]
    else:
        hook_prefix = hook_prefix.replace(
            'client.on_before_model_request(before_model, registry_id="session-hook")',
            hook,
        )
    (cwd / ("hook-authored." + ext)).write_text(hook_prefix + body + "\n")
    run(lang + "-authored-hook-real-CLI", [exe, "hook-authored." + ext], cwd)
    # Readiness sample uses shared no-network ready fixture, against released CLI.
    ready = r / ("ready-" + lang)
    run(
        lang + "-prepare-ready",
        [
            python,
            str(w / "agentpm/crates/agentpm-sdk/contracts/sdk-v1/harness_fixture.py"),
            str(ready),
            args.released_cli,
            "ready",
        ],
        r,
    )
    if lang == "node" and not (ready / "node_modules").exists():
        (ready / "node_modules/@agentpm").mkdir(parents=True)
        (ready / "node_modules/@agentpm/sdk").symlink_to(node)
    body = next(
        b
        for language, title, b in blocks
        if title == "Inspect readiness"
        and language == ("typescript" if lang == "node" else "python")
    )
    (ready / ("readiness." + ext)).write_text(body + "\n")
    run(
        lang + "-authored-released-CLI-readiness",
        [exe, "readiness." + ext],
        ready,
        {"AGENTPM": args.released_cli},
    )
    # Recheck the historical limitation rather than assume it persists.
    run(
        lang + "-released-CLI-deterministic-lifecycle",
        [exe, "authored." + ext],
        cwd,
        {"AGENTPM": args.released_cli},
    )

(out / "authored-source.json").write_text(
    json.dumps(
        {
            "page_sha256": hashlib.sha256(doc.read_bytes()).hexdigest(),
            "snippet_titles": [
                "Inspect readiness",
                "Run a configured local host",
                "Register a hook",
            ],
            "node_typecheck": "exact published declarations, strict TypeScript",
            "host_fixture": "unchanged Batch6 sdk-integration source + fresh isolated workspace",
            "candidate_qualification": "fresh deterministic host lifecycle passed against both pinned released and candidate CLI binaries; historical Batch6 limitation is not reproduced",
        },
        indent=2,
    )
    + "\n"
)
