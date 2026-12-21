"""Exercise actual paired CI entrypoints with disposable intentional deviations."""

import json
import os
import shutil
import subprocess
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[4]
API, CLI = ROOT / "agentpm-api", ROOT / "agentpm"


def main():
    """Never mutate the working source or checked fixtures to test a gate."""
    receipts = []

    def check(name, cmd, cwd, expected, environment=None, diagnostic=None):
        env = {**os.environ, "PYTHONPATH": str(API), **(environment or {})}
        result = subprocess.run(
            cmd, cwd=cwd, env=env, capture_output=True, text=True, check=False
        )
        output = result.stdout + result.stderr
        assert (result.returncode == 0) == expected, (name, output)
        if diagnostic:
            assert diagnostic in output, (name, output)
        (HERE / (name + ".log")).write_text(output)
        receipts.append(
            {
                "name": name,
                "argv": cmd,
                "exit": result.returncode,
                "expected_success": expected,
                "expected_diagnostic": diagnostic,
            }
        )

    python = str(API / ".venv/bin/python")
    registry = [python, "scripts/check_cli_reference.py", "--cli-root", str(CLI)]
    test = ["cargo", "test", "-p", "agentpm-cli", "--bin", "agentpm"]
    check("registry-positive", registry, API, True)
    check(
        "cli-positive",
        test + ["public_cli_reference_contract_matches_checked_snapshot"],
        CLI,
        True,
    )
    with tempfile.TemporaryDirectory(prefix="agentpm-e-drift-") as folder:
        temp = Path(folder)
        edition = temp / "v0.2"
        shutil.copytree(API / "docs/v0.2", edition)
        page = edition / "reference/cli/whoami.mdx"
        text = page.read_text()
        assert text.count("| `--token`") == 1
        page.write_text(text.replace("| `--token`", "| `--unsupported-checkpoint-e`"))
        check(
            "registry-rejects-authored-drift",
            registry + ["--edition", str(edition)],
            API,
            False,
            diagnostic="CLI Reference drift",
        )
        snapshot = json.loads(
            (CLI / "crates/agentpm-cli/tests/fixtures/cli-reference.json").read_text()
        )
        snapshot["commands"].pop()
        changed = temp / "stale-snapshot.json"
        changed.write_text(json.dumps(snapshot))
        check(
            "cli-rejects-stale-snapshot",
            test + ["public_cli_reference_contract_matches_checked_snapshot"],
            CLI,
            False,
            {"AGENTPM_CLI_REFERENCE_SNAPSHOT": str(changed)},
            "CLI Reference contract drift",
        )
        argv = temp / "bad-argv.json"
        argv.write_text(
            json.dumps([["agentpm", "whoami", "--unsupported-checkpoint-e"]])
        )
        check(
            "cli-rejects-invalid-example",
            test + ["reference_examples_parse_with_the_actual_cli"],
            CLI,
            False,
            {"AGENTPM_DOCS_ARGV_FIXTURE": str(argv)},
            "failed parser validation",
        )
    (HERE / "drift-gate-receipts.json").write_text(
        json.dumps(receipts, indent=2) + "\n"
    )
    print(
        "Both CI entrypoints pass; all three disposable deviations fail for the expected reason."
    )


if __name__ == "__main__":
    main()
