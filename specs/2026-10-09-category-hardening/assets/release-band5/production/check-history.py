"""Public stored-evidence audit plus actual historical CLI install/frozen samples."""

import hashlib
import json
import os
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

OUT = Path(__file__).resolve().parent
ASSETS = OUT.parents[1]
BASELINE = ASSETS / "m15a1/package-closeout/registry-audit.json"
rows = json.loads((OUT / "current-sample-inputs.json").read_text())
ids = {row["identity"]: row["package_id"] for row in rows}
history = json.loads(BASELINE.read_text())
environment = dict(os.environ)
environment.pop("AGENTPM_BASE_URL", None)
environment["AGENTPM_TELEMETRY"] = "0"
root = Path(Path("/tmp/agentpm-band5-live-path").read_text().strip())
cli = str(root / "agentpm")
results = {"status": "running", "current": [], "historical": [], "installs": []}
install_only = "--install-only" in sys.argv
if install_only:
    results = json.loads((OUT / "history.json").read_text())
    assert len(results["current"]) == len(results["historical"]) == 28
    results["installs"] = []
    results["metadata_reads_reused_from_completed_attempt"] = True


def save():
    (OUT / "history.json").write_text(json.dumps(results, indent=2) + "\n")


def health(identity, version):
    pid = ids[identity]
    url = f"https://api.agentpackagemanager.com/tools/{pid}/{version}/health"
    with urllib.request.urlopen(url, timeout=30) as response:
        data = json.load(response)
    assert data["package_id"] == pid and data["version"] == version
    time.sleep(0.15)
    return data


for row in ([] if install_only else rows):
    data = health(row["identity"], row["version"])
    expected = "sha256:" + row["archive_sha256"].removeprefix("sha256:")
    assert expected in [artifact["digest"] for artifact in data["artifacts"]]
    signals = {signal["signal_key"]: signal for signal in data["signals"]}
    declaration = signals["apds_declaration"]["value"]
    assert declaration["standard_origin"] == "declared"
    levels = signals["apds_conformance"]["value"]["levels"]
    actual = {key: value["status"] for key, value in levels.items()}
    assert actual == row["baseline_levels"], (row["identity"], actual)
    assert actual["standalone"] == actual["packaged"] == "conformant"
    results["current"].append(
        {
            "identity": row["identity"],
            "version": row["version"],
            "expected_digest_unchanged": True,
            "archive_sha256": expected,
            "levels": actual,
            "origin": declaration["standard_origin"],
        }
    )
    save()

for row in (
    []
    if install_only
    else history["original_releases"] + history["intermediate_node_releases"]
):
    data = health(row["identity"], row["version"])
    assert row["digest"] in [artifact["digest"] for artifact in data["artifacts"]]
    declaration = next(
        (
            signal.get("value")
            for signal in data["signals"]
            if signal["signal_key"] == "apds_declaration"
        ),
        None,
    )
    results["historical"].append(
        {
            "identity": row["identity"],
            "version": row["version"],
            "recorded_digest": row["digest"],
            "expected_digest_unchanged": True,
            "declaration": declaration,
        }
    )
    save()

for identity, version in [
    ("@zack/devwork-copilot", "0.1.10"),
    ("@zack/cli-automation-worker", "0.1.0"),
    ("@zack/document-convert", "0.1.0"),
]:
    folder = root / ("history-accepted-" + identity.split("/")[1])
    folder.mkdir()
    spec = identity + "@" + version
    is_template = identity == "@zack/cli-automation-worker"
    project = folder / "project" if is_template else folder
    operations = (
        [
            (
                [
                    cli,
                    "new",
                    spec,
                    "project",
                    "--var",
                    "project_name=project",
                    "--var",
                    "workflow_label=Daily Brief",
                ],
                folder,
            ),
            ([cli, "install", "--frozen"], project),
        ]
        if is_template
        else [
            (
                [cli, "install", spec, "--require-signature", "--require-attestation"],
                folder,
            ),
            ([cli, "install", spec, "--frozen"], folder),
        ]
    )
    for args, cwd in operations:
        locked = (
            (cwd / "agent.lock").read_bytes() if (cwd / "agent.lock").exists() else None
        )
        child = subprocess.run(
            args,
            cwd=cwd,
            env=environment,
            capture_output=True,
            text=True,
            timeout=180,
        )
        assert (
            child.returncode == 0
        ), f"{spec}: historical install failed; exit {child.returncode}"
        if locked is not None:
            assert (cwd / "agent.lock").read_bytes() == locked
    if is_template:
        package = json.loads((project / ".agentpm/template.json").read_text())
        assert package["version"] == version
    else:
        lock = json.loads((project / "agent.lock").read_text())
        _, package = next(
            (key, package)
            for key, package in lock["packages"].items()
            if key.endswith(":" + spec)
        )
    original = next(
        row
        for row in history["original_releases"]
        if row["identity"] == identity and row["version"] == version
    )
    digest = "sha256:" + package.get("integrity", package.get("sha256")).removeprefix(
        "sha256:"
    )
    assert digest == original["digest"], (spec, digest)
    results["installs"].append(
        {
            "identity": identity,
            "version": version,
            "install": "pass",
            "action": "new" if is_template else "install",
            "signature_and_attestation_required": not is_template,
            "frozen_lock_unchanged": True,
            "archive_digest": digest,
            "lock_sha256": hashlib.sha256(
                (project / "agent.lock").read_bytes()
            ).hexdigest(),
        }
    )
    save()

results["status"] = "pass"
results["scope"] = (
    "28 current and 28 historical stored digest/evidence reads; two historical signature/attestation-required installs plus historical Template generation with recorded origin integrity, all with byte-identical frozen replays. API digest declarations alone are not a fresh hash of all 56 archives."
)
save()
print(
    "History passes:",
    len(results["current"]),
    "current,",
    len(results["historical"]),
    "historical,",
    len(results["installs"]),
    "actual install samples.",
)
