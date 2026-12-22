"""Capture a local Tool fixture through released CLI; no Registry or model calls."""

import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

out = Path(__file__).resolve().parent
with tempfile.TemporaryDirectory(prefix="protocol-tool-") as temp:
    root = Path(temp)
    tool = root / ".agentpm/tools/fixture/echo/1.0.0"
    tool.mkdir(parents=True)
    (root / "agent.lock").write_text(
        json.dumps(
            {
                "lockfile_version": 1,
                "generated": "2026-05-03T00:00:00Z",
                "dependencies": {
                    "@fixture/echo": {"version": "1.0.0", "integrity": "fixture"}
                },
            }
        )
    )
    manifest = {
        "kind": "tool",
        "name": "echo",
        "version": "1.0.0",
        "description": "Local protocol fixture.",
        "runtime": {"type": "python"},
        "entrypoint": {
            "command": "python3",
            "args": ["script.py"],
            "cwd": ".",
            "timeout_ms": 5000,
            "env": {},
        },
        "inputs": {
            "type": "object",
            "required": ["message"],
            "properties": {"message": {"type": "string"}},
        },
        "outputs": {
            "type": "object",
            "required": ["message"],
            "properties": {"message": {"type": "string"}},
        },
    }
    (tool / "agent.json").write_text(json.dumps(manifest))
    (tool / "script.py").write_text(
        'import json,sys\npayload=json.load(sys.stdin)\nprint(json.dumps({"message":payload["message"]}))\n'
    )
    records = []
    for label, args, data in [
        (
            "success",
            ["run", "@fixture/echo", "--machine", "--input", '{"message":"hello"}'],
            "",
        ),
        ("invalid-input", ["run", "@fixture/echo", "--machine", "--input", "{}"], ""),
        (
            "sdk-request",
            ["run", "@fixture/echo@1.0.0", "--machine", "--sdk-request"],
            json.dumps(
                {
                    "schema_version": 1,
                    "input": {"message": "hello"},
                    "environment": {},
                    "tool_directory": str(tool),
                }
            ),
        ),
    ]:
        p = subprocess.run(
            ["/opt/homebrew/Cellar/agentpm/0.1.48/bin/agentpm", *args],
            cwd=root,
            env=dict(os.environ, AGENTPM_TELEMETRY="0", AGENTPM_PYTHON=sys.executable),
            input=data,
            text=True,
            capture_output=True,
            timeout=20,
        )
        frame = json.loads(p.stdout)
        assert (p.returncode == 0) == (label != "invalid-input"), (p.stdout, p.stderr)
        assert frame["status"] == ("error" if label == "invalid-input" else "success")
        if label != "invalid-input":
            assert frame["output"] == {"message": "hello"}
        records.append(
            {
                "label": label,
                "argv": args,
                "stdin": data,
                "stdout": frame,
                "stderr": p.stderr,
                "exit": p.returncode,
            }
        )
(out / "builder-tool-receipts.json").write_text(json.dumps(records, indent=2) + "\n")
print("Real Tool machine success, schema error and exact SDK-request transport passed.")
