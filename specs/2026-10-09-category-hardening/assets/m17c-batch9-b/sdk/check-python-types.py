from pathlib import Path
import json
import re
import subprocess

W = Path("/Users/zackhine/projects/agentpm-project")
OUT = W / "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/sdk"
R = Path(json.loads((OUT / "workspace.json").read_text())["root"])
D = W / "agentpm-api/docs/v0.2/reference/sdk"
files = []
for page in ["python", "discovery"]:
    for i, src in enumerate(
        re.findall(r"```python\n(.*?)\n```", (D / (page + ".mdx")).read_text(), re.S)
    ):
        if not src.startswith("from agentpm import"):
            continue
        p = R / f"{page}_example_{i}.py"
        p.write_text(src + "\n")
        files.append(str(p))
args = [
    str(W / "agentpm-sdk-python/.venv/bin/mypy"),
    "--strict",
    "--follow-imports=silent",
    "--python-version",
    "3.11",
    "--python-executable",
    "/tmp/m17c-batch6-python-sdk/bin/python",
    *files,
]
p = subprocess.run(args, capture_output=True, text=True)
(OUT / "python-types-check.json").write_text(
    json.dumps(
        dict(argv=args, exit=p.returncode, stdout=p.stdout, stderr=p.stderr), indent=2
    )
    + "\n"
)
print(p.returncode, p.stdout, p.stderr)
assert p.returncode == 0
