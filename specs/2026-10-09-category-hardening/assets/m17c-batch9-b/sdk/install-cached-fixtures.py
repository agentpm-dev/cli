import json
import tarfile
import hashlib
import threading
import subprocess
import os
import tempfile
import io
import shutil
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

old = Path(json.loads(Path("/tmp/m17c-batch6-b-location.json").read_text())["root"])
W = Path("/Users/zackhine/projects/agentpm-project")
OUT = W / "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/sdk"
R = Path(tempfile.mkdtemp(prefix="agentpm-batch9-b-sdk-"))
(R / "metadata").mkdir()
(R / "node_modules").symlink_to(Path("/tmp/m17c-batch6-runtime/node_modules"))
(OUT / "workspace.json").write_text(json.dumps({"root": str(R)}, indent=2) + "\n")
items = []
archives = {}
for p in (old / "metadata/.agentpm/cache").glob("*.tgz"):
    with tarfile.open(p) as t:
        m = json.load(t.extractfile("agent.json"))
    name = "@zack/" + m["name"]
    digest = hashlib.sha256(p.read_bytes()).hexdigest()
    items.append(
        dict(kind=m["kind"], name=name, version=m["version"], integrity=digest)
    )
    archives[digest] = p
# One source-derived Tool fixture adds deterministic timeout and environment observations.
manifest = {
    "standard": {"id": "agentpm", "version": "1.0.0"},
    "kind": "tool",
    "name": "sdk-echo",
    "version": "1.0.0",
    "description": "Deterministic local SDK transport fixture",
    "files": ["echo.cjs"],
    "runtime": {"type": "node", "version": "20"},
    "entrypoint": {
        "command": "node",
        "args": ["echo.cjs"],
        "env": {"LAYER": "entrypoint"},
    },
    "environment": {
        "vars": {
            "DEFAULTED": {
                "required": True,
                "description": "Fixture default",
                "default": "fallback",
            }
        }
    },
    "inputs": {"type": "object"},
    "outputs": {"type": "object"},
}
script = b"const fs=require('node:fs');const p=JSON.parse(fs.readFileSync(0,'utf8'));setTimeout(()=>console.log(JSON.stringify({layer:process.env.LAYER,defaulted:process.env.DEFAULTED})),p.pause?3000:0);"
p = R / "echo.tgz"
with tarfile.open(p, "w:gz") as tar:
    for name, data in [
        ("agent.json", json.dumps(manifest).encode()),
        ("echo.cjs", script),
    ]:
        info = tarfile.TarInfo(name)
        info.size = len(data)
        tar.addfile(info, io.BytesIO(data))
digest = hashlib.sha256(p.read_bytes()).hexdigest()
items.append(
    dict(kind="tool", name="@fixture/sdk-echo", version="1.0.0", integrity=digest)
)
archives[digest] = p
calls = []


class Registry(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def send(self, b):
        self.send_response(200)
        self.send_header("Content-Length", str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers.get("Content-Length", "0"))))
        calls.append(dict(path=self.path, body=body))
        if self.path.endswith("/resolve"):
            value = {"items": items}
        elif self.path.endswith("/init"):
            value = {
                "session_id": "sdk-local-cache",
                "expires_at": "2099-01-01T00:00:00Z",
                "artifacts": [
                    {
                        **i,
                        "presigned_url": f"http://127.0.0.1:{self.server.server_port}/"
                        + i["integrity"],
                    }
                    for i in items
                ],
            }
        elif self.path.endswith("/finalize"):
            value = {}
        else:
            self.send_error(500)
            return
        self.send(json.dumps(value).encode())

    def do_GET(self):
        calls.append(dict(path=self.path))
        p = archives.get(self.path[1:])
        self.send(p.read_bytes()) if p else self.send_error(404)


s = ThreadingHTTPServer(("127.0.0.1", 0), Registry)
threading.Thread(target=s.serve_forever, daemon=True).start()
env = {
    k: v
    for k, v in os.environ.items()
    if not any(
        x in k.upper() for x in ["TOKEN", "SECRET", "OPENAI", "ANTHROPIC", "CLERK"]
    )
}
env.update(
    AGENTPM_TELEMETRY="0",
    AGENTPM_BASE_URL=f"http://127.0.0.1:{s.server_port}",
    XDG_CONFIG_HOME=str(R / "config"),
)
p = subprocess.run(
    [
        "/opt/homebrew/bin/agentpm",
        "install",
        "@zack/devwork-copilot@0.1.11",
        "--machine",
    ],
    cwd=R / "metadata",
    env=env,
    capture_output=True,
    text=True,
    timeout=90,
)
(OUT / "local-cache-install.json").write_text(
    json.dumps(
        dict(
            exit=p.returncode,
            stdout=p.stdout,
            stderr=p.stderr,
            requests=calls,
            qualification="Local fixture registry serves unchanged cached published archive bytes with archive digests as legacy fixture integrity; not production release/provenance verification.",
        ),
        indent=2,
    )
    + "\n"
)
print(p.returncode, p.stdout, p.stderr)
s.shutdown()
assert p.returncode == 0
# Preserve cache installation's original target-selection receipts for these exact unchanged bytes.
markers = []
for src in (old / "metadata/.agentpm/tools").rglob("*.selection.json"):
    dest = (
        R / "metadata/.agentpm/tools" / src.relative_to(old / "metadata/.agentpm/tools")
    )
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(src, dest)
    markers.append(
        dict(source=str(src), sha256=hashlib.sha256(src.read_bytes()).hexdigest())
    )
(OUT / "reused-selection-receipts.json").write_text(
    json.dumps(markers, indent=2) + "\n"
)
