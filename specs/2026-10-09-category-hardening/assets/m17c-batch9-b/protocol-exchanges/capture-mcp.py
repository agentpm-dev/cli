"""Capture real local MCP requests and the separate machine stdout channel."""

import hashlib
import json
import os
import queue
import signal
import subprocess
import threading
from pathlib import Path
from urllib.request import Request, urlopen

OUT = Path(__file__).resolve().parent
WORKSPACE = next(parent for parent in OUT.parents if (parent / "agentpm-api").is_dir())
FIXTURE = (
    Path(json.loads((OUT.parent / "sdk/workspace.json").read_text())["root"])
    / "metadata"
)
CLI = Path("/opt/homebrew/bin/agentpm")
events = []
diagnostics = []
inbox = queue.Queue()
exchanges = []
env = {
    key: value
    for key, value in os.environ.items()
    if not any(
        word in key.upper() for word in ["TOKEN", "SECRET", "PASSWORD", "API_KEY"]
    )
}
env.update(
    AGENTPM_TELEMETRY="0",
    AGENTPM_NO_TELEMETRY="1",
    AGENTPM_BASE_URL="http://127.0.0.1:1",
)
process = subprocess.Popen(
    [
        str(CLI),
        "serve",
        "--mcp",
        "--machine",
        "--host",
        "127.0.0.1",
        "--port",
        "0",
        "--tools",
        "@zack/github-issues",
    ],
    cwd=FIXTURE,
    env=env,
    stdin=subprocess.DEVNULL,
    stdout=subprocess.PIPE,
    stderr=subprocess.PIPE,
    text=True,
    bufsize=1,
)


def read_stdout():
    for line in process.stdout:
        event = json.loads(line)
        events.append(event)
        inbox.put(event)
    inbox.put(None)


def read_stderr():
    diagnostics.extend(process.stderr.readlines())


stdout_thread = threading.Thread(target=read_stdout, daemon=True)
stderr_thread = threading.Thread(target=read_stderr, daemon=True)
stdout_thread.start()
stderr_thread.start()
try:
    while True:
        event = inbox.get(timeout=20)
        assert event is not None, diagnostics
        if event["event"] == "ready":
            endpoint = event["fields"]["endpoint"]
            break

    def request(value):
        with urlopen(
            Request(
                endpoint,
                data=json.dumps(value).encode(),
                headers={"Content-Type": "application/json"},
            ),
            timeout=20,
        ) as response:
            raw = response.read()
            result = json.loads(raw) if raw else None
            exchanges.append(
                {"request": value, "http_status": response.status, "response": result}
            )
            return result

    initialized = request(
        {
            "jsonrpc": "2.0",
            "id": 1,
            "method": "initialize",
            "params": {
                "protocolVersion": "2025-06-18",
                "clientInfo": {"name": "docs-capture", "version": "1"},
                "capabilities": {},
            },
        }
    )
    assert initialized["result"]["protocolVersion"] == "2025-03-26"
    assert initialized["id"] == 1
    assert request({"jsonrpc": "2.0", "method": "notifications/initialized"}) is None
    listed = request({"jsonrpc": "2.0", "id": 2, "method": "tools/list", "params": {}})
    assert len(listed["result"]["tools"]) == 1
    assert listed["result"]["tools"][0]["name"]
    result = request(
        {
            "jsonrpc": "2.0",
            "id": 3,
            "method": "tools/call",
            "params": {
                "name": "missing-tool",
                "arguments": {},
            },
        }
    )
    assert result["error"]["code"] == -32602
    unknown = request({"jsonrpc": "2.0", "id": 4, "method": "missing", "params": {}})
    assert unknown["error"]["code"] == -32601
finally:
    if process.poll() is None:
        process.send_signal(signal.SIGINT)
        try:
            process.wait(timeout=5)
        except subprocess.TimeoutExpired:
            process.kill()
            process.wait(timeout=5)
    stdout_thread.join(timeout=2)
    stderr_thread.join(timeout=2)
    payload = {
        "cli": {
            "path": str(CLI),
            "sha256": hashlib.sha256(CLI.read_bytes()).hexdigest(),
        },
        "fixture_boundary": "Cached locked SDK installation; real local CLI/MCP metadata and error handling. No Tool execution, production reads/writes or model requests. Does not prove release provenance.",
        "http_exchanges": exchanges,
        "machine_stdout_events": events,
        "stderr": diagnostics,
    }
    (OUT / "mcp-capture.json").write_text(json.dumps(payload, indent=2) + "\n")

assert {"starting", "ready"} <= {event["event"] for event in events}
print(
    "MCP initialize, notification, list, unknown-Tool and unknown-method checks pass; advertised version is 2025-03-26."
)
