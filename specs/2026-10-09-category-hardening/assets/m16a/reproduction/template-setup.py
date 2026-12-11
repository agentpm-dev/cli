import json, os, subprocess, tempfile, time, urllib.request
from pathlib import Path

w = Path("/Users/zackhine/projects/agentpm-project")
out = w / "agentpm/specs/2026-10-09-category-hardening/assets/m16a"
rows = []
for name in ["cli-automation-worker", "harness-minimal-agent", "triage-worker-python"]:
    saved = json.loads(
        (
            w
            / f"agentpm/specs/2026-10-09-category-hardening/assets/m15a1/templates/{name}/published-definition.json"
        ).read_text()
    )
    url = f"https://api.agentpackagemanager.com/tools/{saved['tool_id']}/{saved['version']}"
    try:
        with urllib.request.urlopen(url, timeout=30) as r:
            payload = json.load(r)
        (out / f"{name}-public-definition.json").write_text(
            json.dumps(payload, indent=2) + "\n"
        )
        rows.append(
            {
                "name": name,
                "version": saved["version"],
                "url": url,
                "public_read": True,
                "package_id": saved["tool_id"],
            }
        )
    except Exception as e:
        rows.append({"name": name, "url": url, "error": str(e)})
(out / "template-candidates.json").write_text(json.dumps(rows, indent=2) + "\n")
root = Path(tempfile.mkdtemp(prefix="m16a-template-"))
env = {
    **os.environ,
    "AGENTPM_TELEMETRY": "0",
    "AGENTPM_BASE_URL": "https://api.agentpackagemanager.com",
    "OPENAI_API_KEY": "",
}
env["AGENTPM_PYTHON"] = subprocess.check_output(
    ["uv", "python", "find", "3.11"], text=True
).strip()
runs = []


def run(label, args, cwd, required=True):
    start = time.monotonic()
    r = subprocess.run(
        args, cwd=cwd, env=env, capture_output=True, text=True, timeout=180
    )
    (out / f"{label}.stdout").write_text(r.stdout)
    (out / f"{label}.stderr").write_text(
        "\n".join(x for x in r.stderr.splitlines() if "using apm_" not in x) + "\n"
    )
    runs.append(
        {
            "label": label,
            "argv": args,
            "exit_code": r.returncode,
            "elapsed_seconds": round(time.monotonic() - start, 3),
        }
    )
    print(label, r.returncode, flush=True)
    if required:
        assert r.returncode == 0, r.stderr[-1500:]
    return r


cli = "/opt/homebrew/bin/agentpm"
run(
    "template-new",
    [
        cli,
        "new",
        "@zack/cli-automation-worker@0.1.1",
        "my-project",
        "--var",
        "project_name=my-project",
        "--var",
        "workflow_label=Daily Brief",
    ],
    root,
)
project = root / "my-project"
run("template-lint", [cli, "lint"], project, False)
run("template-frozen", [cli, "install", "--frozen"], project)
run(
    "template-tests",
    ["python3", "-m", "unittest", "discover", "-s", "tests", "-p", "test_*.py"],
    project,
)
run("template-no-key", ["bash", "scripts/run-daily-brief.sh"], project, False)
(out / "template-evaluation.json").write_text(
    json.dumps({"workspace": str(project), "commands": runs}, indent=2) + "\n"
)
