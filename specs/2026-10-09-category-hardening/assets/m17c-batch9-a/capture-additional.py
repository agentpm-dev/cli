"""Actual additional CLI calls in disposable workspaces; no remote mutations."""
import json
import os
import subprocess
import tempfile
from pathlib import Path

binary = Path("/Users/zackhine/projects/agentpm-project/agentpm/target/debug/agentpm")
records = []
with tempfile.TemporaryDirectory(prefix="agentpm-batch9-a-") as directory:
    root = Path(directory)
    env = dict(os.environ)
    for key in [
        "AGENTPM_TOKEN",
        "AGENTPM_KEY_PASSPHRASE",
        "AGENTPM_NODE",
        "AGENTPM_PYTHON",
        "RUST_LOG",
    ]:
        env.pop(key, None)
    env.update(
        AGENTPM_TELEMETRY="0",
        AGENTPM_BASE_URL="http://127.0.0.1:1",
        NO_COLOR="1",
        TERM="dumb",
    )
    for key, relative in {
        "HOME": "home",
        "USERPROFILE": "home",
        "APPDATA": "home/roaming",
        "LOCALAPPDATA": "home/local",
        "XDG_CONFIG_HOME": "home/config",
        "XDG_DATA_HOME": "home/data",
    }.items():
        p = root / relative
        p.mkdir(parents=True, exist_ok=True)
        env[key] = str(p)

    def run(label, args, cwd=None, expected=0):
        result = subprocess.run(
            [str(binary), *args],
            cwd=cwd or root,
            env=env,
            input="",
            capture_output=True,
            text=True,
            timeout=30,
        )
        row = dict(
            label=label,
            argv=args,
            exit_code=result.returncode,
            stdout=result.stdout.replace(str(root.resolve()), "<workspace>").replace(
                str(root), "<workspace>"
            ),
            stderr=result.stderr.replace(str(root.resolve()), "<workspace>").replace(
                str(root), "<workspace>"
            ),
        )
        records.append(row)
        assert result.returncode == expected, row
        return result

    for kind in [
        "agent",
        "tool",
        "skill",
        "knowledge",
        "memory",
        "profile",
        "loop",
        "template",
    ]:
        target = root / kind
        run("init-" + kind, ["init", "--kind", kind, "--out-dir", str(target)])
        run("lint-" + kind, ["lint"], target)
    run("memory-not-built", ["memory", "inspect", ".", "--json"], root / "memory")
    run("memory-build", ["memory", "build"], root / "memory")
    result = run("memory-fresh", ["memory", "inspect", ".", "--json"], root / "memory")
    run("local-agent-install", ["install", "--machine"], root / "agent")
    run("local-agent-frozen", ["install", "--frozen", "--machine"], root / "agent")
    run("dry-run-no-credentials", ["publish", "--dry-run"], root / "agent", 1)
    env["AGENTPM_TOKEN"] = "apm_fixture.docs_only"
    run("agent-dry-run", ["publish", "--dry-run"], root / "agent")
    env.pop("AGENTPM_TOKEN")
    run("fresh-agent-preflight", ["harness", "--json"], root / "agent", 1)
    run(
        "harness-json-headless-conflict",
        ["harness", "--json", "--headless"],
        root / "agent",
        1,
    )
    run(
        "harness-json-machine-conflict",
        ["harness", "--json", "--machine"],
        root / "agent",
        1,
    )
    run("local-template-new", ["new", str(root / "template"), str(root / "generated")])
    run("generated-workspace-lint", ["lint"], root / "generated")
    run("generated-workspace-install", ["install", "--machine"], root / "generated")
    run(
        "workspace-rejects-direct-spec",
        ["install", "@fixture/tool@1.0.0", "--machine"],
        root / "generated",
        1,
    )
    run(
        "run-missing-lock",
        ["run", "@fixture/missing@1.0.0", "--machine", "--input", "{}"],
        root,
        1,
    )
    run("serve-missing-required-flag", ["serve"], root / "agent", 2)
    run(
        "namespace-no-token-add",
        [
            "namespace",
            "add-signer",
            "--namespace",
            "fixture",
            "--label",
            "Fixture",
            "--pubkey",
            "absent.txt",
        ],
    )
    run(
        "namespace-no-token-revoke",
        [
            "namespace",
            "revoke-signer",
            "--namespace",
            "fixture",
            "--signer-id",
            "00000000-0000-0000-0000-000000000000",
        ],
    )
    run("keys-empty-list", ["keys", "list"])
    run(
        "keys-unknown-public-export",
        ["keys", "export", "--key-id", "missing"],
        expected=1,
    )
    lock = root / "agent/agent.lock"
    if lock.exists():
        records.append(
            dict(
                label="actual-zero-dependency-lock", value=json.loads(lock.read_text())
            )
        )
    payload = dict(
        boundary="Local temporary workspaces; Registry set to loopback closed port; no credentials, published changes, providers or real network service.",
        cases=records,
    )
    Path("/tmp/agentpm-batch9-a-additional.json").write_text(
        json.dumps(payload, indent=2)
        .replace(str(root.resolve()), "<workspace>")
        .replace(str(root), "<workspace>")
        + "\n"
    )
print(len(records), "additional actual CLI/lock observations passed")
