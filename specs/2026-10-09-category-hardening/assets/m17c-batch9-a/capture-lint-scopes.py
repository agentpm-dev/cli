"""Exercise the documented lint scopes with a real public Tool installation."""

import json
import os
import subprocess
import tempfile
from pathlib import Path

BINARY = Path("/Users/zackhine/projects/agentpm-project/agentpm/target/debug/agentpm")
receipts = []
with tempfile.TemporaryDirectory(prefix="agentpm-reference-lint-") as directory:
    root = Path(directory)
    env = dict(os.environ)
    env.pop("AGENTPM_TOKEN", None)
    env.update(
        AGENTPM_TELEMETRY="0",
        AGENTPM_BASE_URL="https://api.agentpackagemanager.com",
        NO_COLOR="1",
        TERM="dumb",
    )
    for key, suffix in [
        ("HOME", "home"),
        ("USERPROFILE", "home"),
        ("XDG_CONFIG_HOME", "config"),
        ("XDG_DATA_HOME", "data"),
        ("XDG_CACHE_HOME", "cache"),
        ("APPDATA", "roaming"),
        ("LOCALAPPDATA", "local"),
    ]:
        path = root / suffix
        path.mkdir(parents=True, exist_ok=True)
        env[key] = str(path)

    def run(label, arguments, expected=0):
        result = subprocess.run(
            [str(BINARY), *arguments],
            cwd=root,
            env=env,
            input="",
            capture_output=True,
            text=True,
            timeout=180,
        )
        receipt = dict(
            label=label,
            argv=arguments,
            exit_code=result.returncode,
            stdout=result.stdout.replace(str(root), "<workspace>"),
            stderr=result.stderr.replace(str(root), "<workspace>"),
        )
        receipts.append(receipt)
        assert result.returncode == expected, receipt
        print(label, result.returncode, flush=True)
        return result

    run("init-example", ["init", "--name", "validation-example"])
    run("install-exact-tool", ["install", "@zack/json-transform@0.1.2"])
    target = ".agentpm/tools/zack/json-transform/0.1.2/agent.json"
    assert (root / target).is_file(), list(
        (root / ".agentpm/tools").rglob("agent.json")
    )
    graph = dict(
        complete=True,
        artifacts=[
            dict(
                id="json-transform",
                identity="@zack/json-transform",
                kind="tool",
                version="0.1.2",
                manifest=target,
            )
        ],
        edges=[dict(**{"from": "root"}, field="/tools/0", to="json-transform")],
    )
    (root / "selected-graph.json").write_text(json.dumps(graph, indent=2) + "\n")
    run(
        "resolved-graph",
        ["lint", "agent.json", "--apds", "resolved", "--graph", "selected-graph.json"],
    )
    run("resolved-missing-graph", ["lint", "agent.json", "--apds", "resolved"], 1)
    run(
        "packaged-root",
        [
            "lint",
            target,
            "--apds",
            "packaged",
            "--package-root",
            ".agentpm/tools/zack/json-transform/0.1.2",
        ],
    )
    run("packaged-missing-root", ["lint", target, "--apds", "packaged"], 1)
    run("init-local-tool", ["init", "--kind", "tool", "--out-dir", "my-tool"])
    run(
        "packaged-local-tool",
        [
            "lint",
            "my-tool/agent.json",
            "--apds",
            "packaged",
            "--package-root",
            "my-tool",
        ],
    )
    receipts.append(dict(label="selected-graph", value=graph))
    Path("/tmp/agentpm-batch9-lint-scopes.json").write_text(
        json.dumps(receipts, indent=2) + "\n"
    )
