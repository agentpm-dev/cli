"""Capture an actual nonempty v4 lock through public CLI installation."""

import json
import os
import subprocess
import tempfile
from pathlib import Path

workspace = Path("/Users/zackhine/projects/agentpm-project")
binary = workspace / "agentpm/target/debug/agentpm"
output = workspace / "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-a"
with tempfile.TemporaryDirectory(prefix="agentpm-reference-lock-") as directory:
    root = Path(directory)
    env = dict(os.environ)
    env.pop("AGENTPM_TOKEN", None)
    env.update(
        AGENTPM_TELEMETRY="0",
        AGENTPM_BASE_URL="https://api.agentpackagemanager.com",
        NO_COLOR="1",
        TERM="dumb",
    )
    for key, relative in [
        ("HOME", "home"),
        ("USERPROFILE", "home"),
        ("XDG_CONFIG_HOME", "config"),
        ("XDG_DATA_HOME", "data"),
        ("APPDATA", "roaming"),
        ("LOCALAPPDATA", "local"),
    ]:
        target = root / relative
        target.mkdir(parents=True, exist_ok=True)
        env[key] = str(target)
    receipts = []
    for arguments in [
        ["init"],
        ["install", "@zack/devwork-maintainer-style@0.1.1"],
        ["install", "--frozen"],
    ]:
        result = subprocess.run(
            [str(binary), *arguments],
            cwd=root,
            env=env,
            input="",
            capture_output=True,
            text=True,
            timeout=90,
        )
        receipt = dict(
            argv=arguments,
            exit_code=result.returncode,
            stdout=result.stdout.replace(str(root.resolve()), "<workspace>").replace(
                str(root), "<workspace>"
            ),
            stderr=result.stderr.replace(str(root.resolve()), "<workspace>").replace(
                str(root), "<workspace>"
            ),
        )
        receipts.append(receipt)
        assert result.returncode == 0, receipt
    payload = dict(
        commands=receipts,
        manifest=json.loads((root / "agent.json").read_text()),
        lock=json.loads((root / "agent.lock").read_text()),
    )
    (output / "installed-profile-lock.json").write_text(
        json.dumps(payload, indent=2) + "\n"
    )
    print(json.dumps(payload["lock"], indent=2))
