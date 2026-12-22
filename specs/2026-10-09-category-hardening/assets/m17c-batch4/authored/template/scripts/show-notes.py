import json
import subprocess
from pathlib import Path

root = Path(__file__).resolve().parents[1]
source = (root / "inputs" / "notes.html").resolve()
command = [
    "agentpm", "run", "@zack/document-convert@0.1.1",
    "--input", json.dumps({"path": str(source), "to_format": "markdown"}),
]
completed = subprocess.run(
    command, cwd=root, text=True, capture_output=True, check=True
)
result = json.loads(completed.stdout)
if not result.get("ok"):
    raise SystemExit(result.get("error", {}).get("message", "Conversion failed"))
print(result["content"])
