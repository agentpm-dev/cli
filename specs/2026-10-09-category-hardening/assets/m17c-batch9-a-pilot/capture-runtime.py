"""Run isolated CLI reference fixtures; no publication, real token or provider calls."""
import argparse
import hashlib
import json
import os
import shlex
import struct
import subprocess
import sys
import tempfile
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument("binary", type=Path)
parser.add_argument("output", type=Path)
args = parser.parse_args()
binary = args.binary.resolve()
args.output.mkdir(parents=True, exist_ok=True)
records = []
with tempfile.TemporaryDirectory(prefix="agentpm-reference-pilot-") as temp:
    root = Path(temp)
    env = dict(os.environ)
    for key in ["AGENTPM_TOKEN", "AGENTPM_KEY_PASSPHRASE", "RUST_LOG"]:
        env.pop(key, None)
    for key, value in {
        "HOME": root / "home",
        "USERPROFILE": root / "home",
        "APPDATA": root / "home/roaming",
        "LOCALAPPDATA": root / "home/local",
        "XDG_CONFIG_HOME": root / "home/config",
        "XDG_DATA_HOME": root / "home/data",
        "AGENTPM_TELEMETRY": "0",
        "AGENTPM_BASE_URL": "http://127.0.0.1:1",
        "NO_COLOR": "1",
        "TERM": "dumb",
        "COLUMNS": "100",
    }.items():
        env[key] = str(value)
    for name in ["home", "home/roaming", "home/local", "home/config", "home/data"]:
        (root / name).mkdir(parents=True, exist_ok=True)

    def scrub(text):
        return text.replace(str(root), "<workspace>")

    def run(label, command, cwd=None, expected=0, stdin=None):
        result = subprocess.run(
            [str(binary), *command],
            cwd=cwd or root,
            env=env,
            input=stdin,
            text=True,
            capture_output=True,
            timeout=30,
        )
        record = dict(
            label=label,
            argv=command,
            exit_code=result.returncode,
            stdout=scrub(result.stdout),
            stderr=scrub(result.stderr),
        )
        records.append(record)
        assert result.returncode == expected, record
        return result

    version = run("version", ["--version"]).stdout.strip()
    run("whoami-no-token", ["whoami"])

    class Identity(BaseHTTPRequestHandler):
        def do_GET(self):
            assert self.path == "/v1/whoami"
            status = (
                200
                if self.headers.get("Authorization") == "Bearer apm_fixture.valid"
                else 401
            )
            body = json.dumps(
                dict(
                    kind="pat",
                    sub="reference-fixture",
                    email="reader@example.test",
                    scopes=["packages:publish"],
                )
                if status == 200
                else dict(error="unauthorized")
            ).encode()
            self.send_response(status)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def log_message(self, *_):
            pass

    server = ThreadingHTTPServer(("127.0.0.1", 0), Identity)
    worker = threading.Thread(target=server.serve_forever, daemon=True)
    worker.start()
    origin = f"http://127.0.0.1:{server.server_port}"
    try:
        run(
            "whoami-valid-fixture-token",
            ["--base-url", origin, "whoami", "--token", "apm_fixture.valid"],
        )
        run(
            "whoami-rejected-fixture-token",
            ["--base-url", origin, "whoami", "--token", "apm_fixture.invalid"],
            expected=1,
        )
    finally:
        server.shutdown()
        worker.join()
        server.server_close()
    run("whoami-invalid-flag", ["whoami", "--json"], expected=2)

    def manifest(folder, kind, extra):
        folder.mkdir(parents=True, exist_ok=True)
        value = dict(
            standard=dict(id="agentpm", version="1.0.0"),
            kind=kind,
            name=f"pilot-{folder.name}",
            version="0.1.0",
            description="Isolated reference verification.",
        )
        value[
            "$schema"
        ] = "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json"
        value.update(extra)
        (folder / "agent.json").write_text(json.dumps(value, indent=2) + "\n")
        return value

    context = root / "context"
    manifest(
        context,
        "knowledge",
        dict(
            knowledge=dict(
                mode="context",
                documents=[
                    dict(
                        path="context.md", content_type="text/markdown", role="context"
                    )
                ],
            )
        ),
    )
    (context / "context.md").write_text(
        "# Reference context\n\nUse these prepared notes.\n"
    )
    run("context-lint", ["lint"], context)
    run("context-build", ["knowledge", "build"], context)
    run(
        "context-build-explicit-manifest",
        ["knowledge", "build", "--manifest", "./agent.json"],
        context,
    )
    original = (context / "agent.json").read_bytes()
    inspected = run(
        "context-inspect-json",
        ["knowledge", "inspect", "./agent.json", "--json"],
        context,
    )
    assert json.loads(inspected.stdout)["manifest_metadata_fresh"] is True
    assert (context / "agent.json").read_bytes() == original
    run("context-inspect-human", ["knowledge", "inspect", "."], context)
    run(
        "context-query-rejected",
        ["knowledge", "query", ".", "--vector-json", "-"],
        context,
        1,
        "[1,0,0]",
    )
    (context / "context.md").unlink()
    run("context-missing-document", ["knowledge", "build"], context, 1)
    assert (context / "agent.json").read_bytes() == original

    vector = root / "vector"
    manifest(
        vector,
        "knowledge",
        dict(
            knowledge=dict(
                mode="vector",
                corpus=dict(
                    chunks_path="knowledge/chunks.jsonl",
                    sources_path="knowledge/sources.jsonl",
                ),
                embedding=dict(
                    id="default",
                    provider="fixture",
                    model="three-dimensional",
                    dimensions=3,
                    metric="cosine",
                    normalized=True,
                    vectors_path="knowledge/default.f32",
                ),
                retrieval=dict(strategy="vector", default_top_k=2),
            )
        ),
    )
    (vector / "knowledge").mkdir()
    chunks = [
        dict(id="alpha", source_id="source", text="Alpha text"),
        dict(
            id="beta", source_id="source", text="Beta text", metadata=dict(topic="beta")
        ),
        dict(id="gamma", source_id="source", text="Gamma text"),
    ]
    (vector / "knowledge/chunks.jsonl").write_text(
        "".join(json.dumps(v) + "\n" for v in chunks)
    )
    (vector / "knowledge/sources.jsonl").write_text(
        json.dumps(
            dict(id="source", title="Fixture source", uri="https://example.test/source")
        )
        + "\n"
    )
    (vector / "knowledge/default.f32").write_bytes(
        struct.pack("<9f", 1, 0, 0, 0, 1, 0, 0.6, 0.8, 0)
    )
    (vector / "query.json").write_text("[1,0,0]\n")
    run("vector-lint", ["lint"], vector)
    run("vector-build", ["knowledge", "build"], vector)
    fresh = (vector / "agent.json").read_bytes()
    run("vector-inspect", ["knowledge", "inspect", ".", "--json"], vector)
    result = run(
        "vector-query-file",
        [
            "knowledge",
            "query",
            ".",
            "--vector-json",
            "query.json",
            "--top-k",
            "3",
            "--include-text",
            "--include-metadata",
            "--json",
        ],
        vector,
    )
    assert [v["chunk_id"] for v in json.loads(result.stdout)["results"]] == [
        "alpha",
        "gamma",
        "beta",
    ]
    run(
        "vector-query-stdin",
        ["knowledge", "query", ".", "--vector-json", "-", "--json"],
        vector,
        stdin="[1,0,0]",
    )
    run(
        "vector-query-human",
        [
            "knowledge",
            "query",
            ".",
            "--vector-json",
            "query.json",
            "--top-k",
            "3",
            "--include-text",
        ],
        vector,
    )
    run(
        "vector-query-default-top-k",
        ["knowledge", "query", ".", "--vector-json", "query.json", "--json"],
        vector,
    )
    run(
        "vector-input-wins-over-adapter",
        [
            "knowledge",
            "query",
            ".",
            "--vector-json",
            "query.json",
            "--embedding-command",
            "nonexistent-fixture-adapter",
            "--json",
        ],
        vector,
    )
    run(
        "query-top-k-zero",
        ["knowledge", "query", ".", "--vector-json", "query.json", "--top-k", "0"],
        vector,
        1,
    )
    run(
        "query-top-k-invalid",
        ["knowledge", "query", ".", "--top-k", "invalid"],
        vector,
        2,
    )
    run("query-missing-vector", ["knowledge", "query", "."], vector, 1)
    run(
        "query-adapter-without-text",
        [
            "knowledge",
            "query",
            ".",
            "--embedding-command",
            "nonexistent-fixture-adapter",
        ],
        vector,
        1,
    )
    run(
        "query-wrong-dimensions",
        ["knowledge", "query", ".", "--vector-json", "-"],
        vector,
        1,
        "[1,0]",
    )
    run(
        "query-provider-mismatch",
        ["knowledge", "query", ".", "--vector-json", "-"],
        vector,
        1,
        '{"vector":[1,0,0],"provider":"other"}',
    )
    adapter = vector / "embed-query.py"
    adapter.write_text(
        'import json, sys\nrequest = json.load(sys.stdin)\nassert request["text"] == "How does authentication work?"\nassert request["embedding"]["dimensions"] == 3\nprint(json.dumps({"vector": [1,0,0], "provider": "fixture", "model": "three-dimensional", "dimensions": 3}))\n'
    )
    adapter_command = f'"{sys.executable}" "{adapter}"'
    run(
        "query-adapter",
        [
            "knowledge",
            "query",
            ".",
            "How does authentication work?",
            "--embedding-command",
            adapter_command,
            "--json",
        ],
        vector,
    )
    (vector / "knowledge/chunks.jsonl").write_text(
        (vector / "knowledge/chunks.jsonl")
        .read_text()
        .replace("Alpha text", "Changed text")
    )
    stale = run(
        "inspect-stale-is-success", ["knowledge", "inspect", ".", "--json"], vector
    )
    assert json.loads(stale.stdout)["manifest_metadata_fresh"] is False
    assert (vector / "agent.json").read_bytes() == fresh
    run(
        "query-stale-fails",
        ["knowledge", "query", ".", "--vector-json", "query.json"],
        vector,
        1,
    )
    run("vector-rebuild", ["knowledge", "build"], vector)
    (vector / "knowledge/indexes/default/metadata.json").unlink()
    run(
        "query-index-missing",
        ["knowledge", "query", ".", "--vector-json", "query.json"],
        vector,
        1,
    )

    package = root / "package"
    manifest(package, "agent", dict(tools=[], readme="README.md"))
    (package / "README.md").write_text(
        "# Reference fixture\n\nAn isolated Agent Package definition.\n"
    )
    run("package-lint", ["lint"], package)
    before = (package / "agent.json").read_bytes()
    result = run(
        "package-structured-success",
        ["package", "--strict", "--machine", "--output", "target/agentpm/build"],
        package,
    )
    data = json.loads(result.stdout)
    assert data["schema_version"] == 1 and data["status"] == "success"
    build = data["build"]
    assert build["type"] == "agentpm.package.build.v1" and build["target"] is None
    descriptor = package / data["descriptor_path"]
    assert json.loads(descriptor.read_text()) == build
    archive = descriptor.parent / build["artifact_path"]
    assert (
        build["artifact_sha256"]
        == "sha256:" + hashlib.sha256(archive.read_bytes()).hexdigest()
    )
    assert build["artifact_size"] == archive.stat().st_size
    assert (package / "agent.json").read_bytes() == before and not (
        package / "agent.lock"
    ).exists()
    run("package-human-success", ["package"], package)
    run(
        "package-hidden-schema-rejected",
        ["package", "--machine", "--schema", "anything.json"],
        package,
        1,
    )
    run("package-legacy-flag-rejected", ["package", "--legacy"], package, 2)
    invalid = json.loads(before)
    invalid.pop("standard")
    (package / "agent.json").write_text(json.dumps(invalid))
    failed = run("package-missing-standard", ["package", "--machine"], package, 1)
    assert json.loads(failed.stdout)["status"] == "error"
    (package / "agent.json").write_bytes(before)
    (package / "README.md").unlink()
    failed = run("package-missing-file", ["package", "--machine"], package, 1)
    assert json.loads(failed.stdout)["status"] == "error"
    run("inspect-missing-argument", ["knowledge", "inspect"], vector, 2)

    payload = dict(
        binary=str(binary),
        binary_sha256=hashlib.sha256(binary.read_bytes()).hexdigest(),
        version=version,
        boundary="Isolated local files and loopback identity fixture; no live credentials, publication, network provider or model calls.",
        cases=records,
    )
    raw = json.dumps(payload, indent=2) + "\n"
    raw = raw.replace(str(root), "<workspace>").replace(origin, "<loopback-registry>")
    (args.output / "runtime-receipts.json").write_text(raw)
    print(f"{version}: {len(records)} actual CLI cases passed")
