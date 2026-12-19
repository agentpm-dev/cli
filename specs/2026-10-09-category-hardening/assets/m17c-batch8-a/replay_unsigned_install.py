"""Replay test_security_docs.py's public fixture proof through a real CLI.

Run: python3 replay_unsigned_install.py /path/to/agentpm
No public service, real token, artifact upload or scanner is used.
"""

import json
import os
import subprocess
import sys
import tempfile
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

directory = Path(__file__).resolve().parent
fixture = json.loads((directory / "unsigned-publication.json").read_text())
item = fixture["install_item"]
requests = []


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *_args):
        pass

    def do_POST(self):  # noqa: N802 - BaseHTTPRequestHandler's interface
        self.rfile.read(int(self.headers.get("Content-Length", "0")))
        requests.append(self.path)
        if self.path == "/v1/tools/install/resolve":
            body = {"items": [{k: v for k, v in item.items() if k != "verification"}]}
        elif self.path == "/v1/tools/install/init":
            body = {
                "session_id": "isolated-unsigned-docs-fixture",
                "expires_at": "2030-01-01T00:00:00Z",
                "artifacts": [
                    {
                        **item,
                        "presigned_url": f"http://127.0.0.1:{self.server.server_port}/artifact",
                    }
                ],
            }
        else:
            self.send_error(500, "Unexpected operation")
            return
        data = json.dumps(body).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):  # noqa: N802 - a strict rejection must precede download
        requests.append(self.path)
        self.send_error(500, "Artifact download must not happen")


server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
thread = threading.Thread(target=server.serve_forever, daemon=True)
thread.start()
try:
    with tempfile.TemporaryDirectory(prefix="agentpm-unsigned-policy-") as workspace:
        command = [
            sys.argv[1],
            "--base-url",
            f"http://127.0.0.1:{server.server_port}",
            "install",
            f"{item['name']}@{item['version']}",
            "--require-signature",
            "--token",
            "not-a-real-token-local-fixture-only",
        ]
        result = subprocess.run(  # nosec B603 - explicit caller-selected local CLI
            command,
            cwd=workspace,
            env={**os.environ, "AGENTPM_TELEMETRY": "0"},
            text=True,
            capture_output=True,
            timeout=30,
            check=False,
        )
        receipt = {
            "scope": "Real CLI against isolated publication's verification material; no production requests",
            "command": command,
            "cli_version": subprocess.check_output(
                [sys.argv[1], "--version"], text=True
            ).strip(),
            "exit_code": result.returncode,
            "stdout": result.stdout,
            "stderr": result.stderr,
            "requests": requests,
            "lock_exists": Path(workspace, "agent.lock").exists(),
            "installed_directory_exists": Path(workspace, ".agentpm").exists(),
        }
        assert result.returncode != 0, receipt
        assert (
            "at least one valid trusted author signature is required" in result.stderr
        ), receipt
        assert requests == [
            "/v1/tools/install/resolve",
            "/v1/tools/install/init",
        ], receipt
        assert (
            not receipt["lock_exists"] and not receipt["installed_directory_exists"]
        ), receipt
        (directory / "unsigned-strict-install.json").write_text(
            json.dumps(receipt, indent=2) + "\n"
        )
        print(
            "Unsigned fixture rejected before download, finalize, lock or installed files."
        )
finally:
    server.shutdown()
    server.server_close()
    thread.join()
