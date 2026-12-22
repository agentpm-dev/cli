import json
import os
import re
import subprocess
from pathlib import Path

root = Path("/Users/zackhine/projects/agentpm-project")
source = (root / "agentpm-api/docs/v0.2/reference/environment.mdx").read_text()
work = Path("/tmp/agentpm-batch9-d/sdk-workspace")
receipts = []
env = {**os.environ, "AGENTPM": "/opt/homebrew/bin/agentpm", "AGENTPM_TELEMETRY": "0"}
for language, filename, cmd in [
    ("typescript", "example.mjs", ["node"]),
    ("python", "example.py", ["/tmp/agentpm-batch9-d/python-sdk/bin/python"]),
]:
    body = re.search(
        r"```"
        + language
        + r' title="Load with caller environment overrides"\n(.*?)\n```',
        source,
        re.S,
    )[1]
    if language == "python":
        # Preserve the authored call, use JSON solely for an unambiguous test receipt.
        body = body.replace("print(result)", "import json\nprint(json.dumps(result))")
    (work / filename).write_text(body + "\n")
    if language == "typescript":
        (work / "package.json").write_text(
            json.dumps(
                {"type": "module", "dependencies": {"@agentpm/sdk": "0.1.18"}}, indent=2
            )
            + "\n"
        )
        body = body.replace(
            "console.log(result);", "console.log(JSON.stringify(result));"
        )
        (work / filename).write_text(body + "\n")
    result = subprocess.run(
        cmd + [filename], cwd=work, env=env, text=True, capture_output=True, timeout=45
    )
    assert result.returncode == 0, result.stderr
    value = json.loads(result.stdout)
    assert value["result"]["name"] == "Ada", value
    receipts.append(
        {
            "language": language,
            "command": cmd + [filename],
            "exit_code": result.returncode,
            "output": value,
            "source_file": "agentpm-api/docs/v0.2/reference/environment.mdx",
            "paid_model_request": False,
        }
    )
(
    root
    / "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-d/sdk-example-receipts.json"
).write_text(json.dumps(receipts, indent=2) + "\n")
print("Both source-extracted SDK examples returned Ada through the released CLI.")
