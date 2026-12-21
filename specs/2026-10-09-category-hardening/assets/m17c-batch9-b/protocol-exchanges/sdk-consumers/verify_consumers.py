"""Verify extracted protocol SDK consumers against published SDKs and a real CLI.

The relay transparently records raw lines; it never supplies synthetic responses.
Use --guide-baseline to capture the unchanged existing deterministic guide host.
The default verifies the two authored consumer pairs from harness-protocols.mdx.
"""

import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--guide-baseline", action="store_true")
parser.add_argument("--page", type=Path)
parser.add_argument(
    "--check-fences",
    action="store_true",
    help="Only compare current canonical fences with executed authored receipts; do not start SDK/CLI processes",
)
parser.add_argument(
    "--unready",
    action="store_true",
    help="Remove only the disposable Loop manifest to exercise the authored typed-error branch",
)
parser.add_argument("--lifecycle-title", default="Control a Harness Session")
parser.add_argument("--callback-title", default="Handle an approval request")
parser.add_argument(
    "--node-package",
    type=Path,
    default=Path("/tmp/m17c-batch6-runtime/node_modules/@agentpm/sdk"),
)
parser.add_argument("--python", default="/tmp/m17c-batch6-python-sdk/bin/python")
parser.add_argument("--cli", default="/opt/homebrew/bin/agentpm")
args = parser.parse_args()
out = Path(__file__).resolve().parent
w = next(p for p in out.parents if (p / "agentpm-api").is_dir())
root = Path(tempfile.mkdtemp(prefix="harness-protocol-sdk-"))
page = args.page or w / "agentpm-api/docs/v0.2/reference/harness-protocols.mdx"
source = page.read_text()
if args.check_fences:
    expected = json.loads((out / "authored-summary.json").read_text())[
        "authored_snippet_sha256"
    ]
    current = {
        (language, title): body
        for language, title, body in re.findall(
            r'```(typescript|python) title="([^"]+)"\n(.*?)\n```', source, re.S
        )
    }
    for title, languages in expected.items():
        for language, digest in languages.items():
            assert (
                hashlib.sha256(current[(language, title)].encode()).hexdigest()
                == digest
            ), (title, language)
    receipt = {
        "page_sha256": hashlib.sha256(source.encode()).hexdigest(),
        "authored_snippet_sha256": expected,
        "all_four_executed_fences_unchanged": True,
        "runtime_repeated": False,
    }
    (out / "authored-current-fence-check.json").write_text(
        json.dumps(receipt, indent=2) + "\n"
    )
    print(json.dumps(receipt, indent=2))
    raise SystemExit(0)
fixture = w / "agentpm-api/docs/v0.2/_fixtures/sdk-integration"
saved = out.parents[1] / "harness-sdk"
node_package = args.node_package.resolve()
python = args.python
mode = "guide-baseline" if args.guide_baseline else "draft" if args.page else "authored"
if args.unready:
    assert not args.guide_baseline
    mode += "-unready"
env = {
    k: v
    for k, v in os.environ.items()
    if not any(
        t in k.upper()
        for t in ("TOKEN", "SECRET", "PASSWORD", "OPENAI", "ANTHROPIC", "PYTHONPATH")
    )
}
env.update(AGENTPM_NO_TELEMETRY="1", AGENTPM_TELEMETRY="0", SDK_EXCHANGE_CLI=args.cli)
assert json.loads((node_package / "package.json").read_text())["version"] == "0.1.18"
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
wrapper = root / "relay"
wrapper.write_text(
    "#!"
    + python
    + "\nimport runpy\nrunpy.run_path("
    + repr(str(out / "relay.py"))
    + ", run_name='__main__')\n"
)
wrapper.chmod(0o700)
env["AGENTPM"] = str(wrapper)
blocks = {
    (lang, title): body
    for lang, title, body in re.findall(
        r'```(typescript|python) title="([^"]+)"\n(.*?)\n```', source, re.S
    )
}
results = []


def run(name, argv, cwd, extra=None):
    p = subprocess.run(
        argv,
        cwd=cwd,
        env={**env, **(extra or {})},
        capture_output=True,
        text=True,
        timeout=60,
    )
    result = {
        "name": name,
        "argv": [str(a) for a in argv],
        "cwd": str(cwd),
        "exit": p.returncode,
        "stdout": p.stdout,
        "stderr": p.stderr,
    }
    results.append(result)
    (out / (mode + "-checks.json")).write_text(json.dumps(results, indent=2) + "\n")
    assert p.returncode == 0, result
    print(name, "PASS", p.stdout.strip()[:250], flush=True)
    return p


if not args.guide_baseline:
    ts_files = []
    for i, title in enumerate([args.lifecycle_title, args.callback_title]):
        body = blocks[("typescript", title)]
        path = root / ("snippet-" + str(i) + ".ts")
        # The page states that an application-configured client is supplied.
        preamble = f'import {{HarnessClient,HarnessProtocolError}} from "{node_package}/dist/index.js";\ndeclare const client: HarnessClient;\n'
        path.write_text(preamble + body + "\nexport {};\n")
        ts_files.append(path)
    run(
        "strict-typescript-two-authored-consumers",
        [
            w / "agentpm-sdk-node/node_modules/.bin/tsc",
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
            w / "agentpm-sdk-node/node_modules/@types",
            *ts_files,
        ],
        root,
    )
    (root / "node-snippets.json").write_text(
        json.dumps(
            {
                title: blocks[("typescript", title)]
                for title in [args.lifecycle_title, args.callback_title]
            }
        )
    )
    transpile = """import fs from 'node:fs';import ts from './agentpm-sdk-node/node_modules/typescript/lib/typescript.js';let p=process.argv[1],d=JSON.parse(fs.readFileSync(p,'utf8'));for(let k of Object.keys(d))d[k]=ts.transpileModule(d[k],{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText;fs.writeFileSync(p,JSON.stringify(d));"""
    subprocess.run(
        [
            "node",
            "--input-type=module",
            "-e",
            transpile,
            str(root / "node-snippets.json"),
        ],
        cwd=w,
        check=True,
    )
    js_blocks = json.loads((root / "node-snippets.json").read_text())

correlation = []
for lang, ext, exe in [("node", "mjs", "node"), ("python", "py", python)]:
    cwd = root / lang
    cwd.mkdir()
    (cwd / "node_modules/@agentpm").mkdir(parents=True)
    (cwd / "node_modules/@agentpm/sdk").symlink_to(node_package)
    for name in ["agent.json", "agentpm.sdk.harness.json"]:
        shutil.copyfile(fixture / name, cwd / name)
    shutil.copyfile(saved / "fixture-agent.lock", cwd / "agent.lock")
    loop = cwd / ".agentpm/loops/zack/react-loop/0.1.0"
    loop.mkdir(parents=True)
    shutil.copyfile(saved / "fixture-loop-agent.json", loop / "agent.json")
    shutil.copyfile(saved / "fixture-loop-readme.md", loop / "README.md")
    if args.unready:
        (loop / "agent.json").unlink()
    guide = (fixture / ("host." + ext)).read_text()
    if args.guide_baseline:
        program = guide
    else:
        prefix = guide.split(
            'fs.mkdirSync("capture"' if lang == "node" else 'capture = Path("capture")'
        )[0]
        if lang == "node":
            prefix = prefix.replace(
                "import { HarnessClient }",
                "import { HarnessClient, HarnessProtocolError }",
            )
            program = (
                prefix
                + "\n"
                + js_blocks[args.callback_title]
                + "\n"
                + js_blocks[args.lifecycle_title]
            )
        else:
            prefix = prefix.replace(
                "from agentpm import HarnessClient",
                "from agentpm import HarnessClient, HarnessProtocolError",
            )
            program = (
                prefix
                + "\n"
                + blocks[("python", args.callback_title)]
                + "\n"
                + blocks[("python", args.lifecycle_title)]
            )
    target = cwd / ("consumer." + ext)
    target.write_text(program + "\n")
    capture = out / (mode + "-" + lang + ".frames.jsonl")
    run(
        lang + "-" + mode + "-real-cli",
        [exe, target],
        cwd,
        {"SDK_EXCHANGE_CAPTURE": str(capture)},
    )
    records = [json.loads(line) for line in capture.read_text().splitlines()]
    for direction in ["sdk-to-cli", "cli-to-sdk"]:
        raw = [r["raw"] for r in records if r["direction"] == direction]
        (out / (mode + "-" + lang + "-" + direction + ".jsonl")).write_text(
            "\n".join(raw) + "\n"
        )
    control = [
        r
        for r in records
        if r["direction"] == "sdk-to-cli" and r["frame"]["kind"] == "request"
    ]
    responses = {
        r["frame"]["id"]: r
        for r in records
        if r["direction"] == "cli-to-sdk"
        and r["frame"]["kind"] in ["response", "error"]
    }
    control_pairs = []
    for request in control:
        frame = request["frame"]
        response = responses[frame["id"]]
        assert request["sequence"] < response["sequence"]
        assert response["frame"]["kind"] == (
            "error" if args.unready and frame["method"] == "start_run" else "response"
        ), response
        control_pairs.append(
            {
                "method": frame["method"],
                "id": frame["id"],
                "request_sequence": request["sequence"],
                "response_sequence": response["sequence"],
            }
        )
    required = {
        "initialize",
        "register_host_service",
        "preflight",
        "start_run",
        "shutdown",
    }
    assert required <= {p["method"] for p in control_pairs}
    host_requests = [
        r
        for r in records
        if r["direction"] == "cli-to-sdk"
        and r["frame"]["kind"] == "request"
        and r["frame"].get("method") == "host_service"
    ]
    host_responses = {
        r["frame"]["id"]: r
        for r in records
        if r["direction"] == "sdk-to-cli"
        and r["frame"]["kind"] in ["response", "error"]
    }
    host_pairs = []
    for request in host_requests:
        response = host_responses[request["frame"]["id"]]
        assert request["sequence"] < response["sequence"]
        assert response["frame"]["kind"] == "response"
        service = request["frame"]["payload"]
        host_pairs.append(
            {
                "id": request["frame"]["id"],
                "role": service["role"],
                "registry_id": service["registry_id"],
                "method": service["method"],
                "request_sequence": request["sequence"],
                "response_sequence": response["sequence"],
            }
        )
        if service["role"] == "approval":
            assert service["method"] == "request_approval"
            assert service["payload"]["checkpoint"]["id"] == "approve-next-action"
            assert response["frame"]["payload"] == {"decision": "approve"}
    if not args.unready:
        assert [p["role"] for p in host_pairs].count("approval") == 1
    run_id = next(
        r["frame"]["id"] for r in control if r["frame"]["method"] == "start_run"
    )
    if args.unready:
        error = responses[run_id]["frame"]["error"]
        assert error["code"] == "preflight_not_ready"
        output = results[-1]["stdout"] + results[-1]["stderr"]
        assert error["code"] in output
        assert not host_requests
        (out / (mode + "-" + lang + "-typed-error.json")).write_text(
            json.dumps(error, indent=2) + "\n"
        )
        correlation.append(
            {
                "language": lang,
                "control_requests": control_pairs,
                "host_requests": host_pairs,
                "observed_typed_error": error,
                "cleanup_shutdown_correlated": True,
                "source_boundaries": "real CLI, only disposable Loop manifest removed; authored HarnessProtocolError branch executes and reports actual error code",
            }
        )
        continue
    result = responses[run_id]["frame"]["payload"]
    assert result["status"] == result["report"]["terminal_status"] == "ended"
    events = [
        r["frame"]
        for r in records
        if r["direction"] == "cli-to-sdk"
        and r["frame"]["kind"] == "event"
        and r["frame"].get("method") == "harness_event"
    ]
    terminal = next(f for f in events if f["payload"]["event_type"] == "run_completed")
    event = terminal["payload"]
    assert event["run_id"] == result["report"]["run_id"]
    assert event["session_id"] == result["report"]["session_id"]
    assert event["payload"]["payload_type"] == "terminal"
    assert event["payload"]["status"] == "ended"
    assert result["report"]["usage"]["model_calls"] == 3
    assert result["report"]["usage"]["tool_calls"] == 0
    (out / (mode + "-" + lang + "-result.json")).write_text(
        json.dumps(result, indent=2) + "\n"
    )
    approval_pair = next(p for p in host_pairs if p["role"] == "approval")
    selected = [r for r in records if r["frame"].get("id") == approval_pair["id"]]
    (out / (mode + "-" + lang + "-approval-exchange.jsonl")).write_text(
        "\n".join(r["raw"] for r in selected) + "\n"
    )
    correlation.append(
        {
            "language": lang,
            "control_requests": control_pairs,
            "host_requests": host_pairs,
            "terminal_event": event,
            "result_status": result["status"],
            "source_boundaries": "real CLI with saved deterministic local Agent Package/Loop and local SDK callbacks; no mock responses or external model calls",
        }
    )

summary = {
    "mode": mode,
    "page_sha256": hashlib.sha256(source.encode()).hexdigest(),
    "page_sha256_at_finish": hashlib.sha256(page.read_bytes()).hexdigest(),
    "page_path": str(page),
    "sdk_version": "0.1.18",
    "cli": {
        "path": args.cli,
        "version": subprocess.check_output([args.cli, "--version"], text=True).strip(),
        "sha256": hashlib.sha256(Path(args.cli).read_bytes()).hexdigest(),
    },
    "temporary_root": str(root),
    "correlation": correlation,
}
if not args.guide_baseline:
    summary["authored_titles"] = [args.lifecycle_title, args.callback_title]
    summary["authored_snippet_sha256"] = {
        title: {
            language: hashlib.sha256(blocks[(language, title)].encode()).hexdigest()
            for language in ["typescript", "python"]
        }
        for title in summary["authored_titles"]
    }
(out / (mode + "-summary.json")).write_text(json.dumps(summary, indent=2) + "\n")
print(mode, "real CLI request/response and terminal report/event correlation PASS")
