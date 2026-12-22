"""Exercise actual CI entrypoints with disposable negative fixtures."""
import json
import os
import shutil
import subprocess
import tempfile
from pathlib import Path

workspace = Path("/Users/zackhine/projects/agentpm-project")
cli = workspace / "agentpm"
api = workspace / "agentpm-api"
out = cli / "specs/2026-10-09-category-hardening/assets/m17c-batch9-a"
out.mkdir(parents=True, exist_ok=True)
rows = []
with tempfile.TemporaryDirectory(prefix="agentpm-reference-drift-") as directory:
    root = Path(directory)
    baseline = json.loads(
        (cli / "crates/agentpm-cli/tests/fixtures/cli-reference.json").read_text()
    )
    stale = json.loads(json.dumps(baseline))
    who = next(c for c in stale["commands"] if c["path"] == ["agentpm", "whoami"])
    who["arguments"] = [a for a in who["arguments"] if a["long"] != "token"]
    expected = root / "stale.json"
    expected.write_text(json.dumps(stale))
    env = dict(
        os.environ,
        AGENTPM_CLI_REFERENCE_SNAPSHOT=str(expected),
        AGENTPM_UPDATE_CLI_REFERENCE="0",
    )
    r = subprocess.run(
        [
            "cargo",
            "test",
            "-p",
            "agentpm-cli",
            "--bin",
            "agentpm",
            "public_cli_reference_contract_matches_checked_snapshot",
        ],
        cwd=cli,
        env=env,
        capture_output=True,
        text=True,
        timeout=180,
    )
    assert r.returncode != 0 and "CLI Reference contract drift" in r.stdout, (
        r.returncode,
        r.stdout,
        r.stderr,
    )
    rows.append(
        dict(
            gate="CLI actual CI test",
            mutation="Expected snapshot omits whoami --token",
            exit_code=r.returncode,
            stdout=r.stdout,
            stderr=r.stderr,
        )
    )
    edition = root / "v0.2"
    shutil.copytree(
        api / "docs/v0.2",
        edition,
        ignore=shutil.ignore_patterns("node_modules", ".venv", "__pycache__"),
    )
    p = edition / "reference/cli/whoami.mdx"
    p.write_text(p.read_text().replace("| `--token`", "| `--unsupported`", 1))
    env = dict(os.environ, PYTHONPATH=str(api))
    r = subprocess.run(
        [
            str(api / ".venv/bin/python"),
            "scripts/check_cli_reference.py",
            "--edition",
            str(edition),
        ],
        cwd=api,
        env=env,
        capture_output=True,
        text=True,
        timeout=30,
    )
    assert (
        r.returncode != 0 and "coverage" in r.stderr and "--unsupported" in r.stderr
    ), (r.returncode, r.stdout, r.stderr)
    rows.append(
        dict(
            gate="Registry actual CI checker",
            mutation="Authored Whoami option renamed to unsupported flag",
            exit_code=r.returncode,
            stdout=r.stdout,
            stderr=r.stderr,
        )
    )
    for row in rows:
        row["stdout"] = row["stdout"].replace(str(root), "<fixture>")
        row["stderr"] = row["stderr"].replace(str(root), "<fixture>")
(out / "negative-gates.json").write_text(json.dumps(rows, indent=2) + "\n")
print(
    "Both actual CI entrypoints rejected intentional drift using disposable fixtures; tracked sources unchanged."
)
