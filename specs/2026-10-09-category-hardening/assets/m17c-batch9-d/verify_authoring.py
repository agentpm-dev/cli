import json
import os
import re
import subprocess
import tempfile
from pathlib import Path

root = Path("/Users/zackhine/projects/agentpm-project")
cli = "/opt/homebrew/bin/agentpm"
work = Path(tempfile.mkdtemp(prefix="agentpm-batch9-d-author-"))
env = {**os.environ, "AGENTPM_TELEMETRY": "0"}
receipts = []


def run(args, ok=True):
    result = subprocess.run(
        [cli] + args, cwd=work, env=env, capture_output=True, text=True, timeout=150
    )
    receipts.append(
        {
            "args": args,
            "exit_code": result.returncode,
            "stdout": result.stdout,
            "stderr": result.stderr,
        }
    )
    assert (result.returncode == 0) == ok, (args, result.stderr)
    return result


run(["init", "--kind", "tool", "--name", "dependency-reference"])
p = work / "agent.json"
manifest = json.loads(p.read_text())
source = (root / "agentpm-api/docs/v0.2/reference/python-dependencies.mdx").read_text()
excerpt = json.loads(re.search(r"```json\n(.*?)\n```", source, re.S)[1])
manifest.update(excerpt)
p.write_text(json.dumps(manifest, indent=2) + "\n")
run(["lint", "--strict"])
run(["publish", "--dry-run", "--refresh-python"])
lock = json.loads((work / "agent.lock").read_text())
assert lock["lockfile_version"] == 4
run(["package", "--output", str(work / "build")])
manifest["runtime"]["dependencies"] = ["pydantic>=2.9,<3"]
p.write_text(json.dumps(manifest, indent=2) + "\n")
run(["package", "--output", str(work / "stale-build")], ok=False)
# A mislabeled binary must fail before an archive/publish can succeed.
manifest["runtime"].pop("dependencies")
manifest["files"].append("bad.png")
p.write_text(json.dumps(manifest, indent=2) + "\n")
(work / "bad.png").write_bytes(b"GIF89a" + bytes(32))
run(["package", "--output", str(work / "bad-build")], ok=False)
out = (
    root
    / "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-d/authoring-receipts.json"
)
out.write_text(
    json.dumps(
        {
            "workdir": str(work),
            "cli": cli,
            "receipts": receipts,
            "lockfile_version": 4,
            "publication": False,
        },
        indent=2,
    )
    + "\n"
)
print(
    "Actual Python resolution/build, stale-lock rejection and mislabeled-binary rejection verified."
)
