import json, os, subprocess, time, urllib.request
from pathlib import Path
from dotenv import dotenv_values

w = Path("/Users/zackhine/projects/agentpm-project")
out = w / "agentpm/specs/2026-10-09-category-hardening/assets/m16a"
rows = []
for name in ["cli-automation-worker", "harness-minimal-agent", "triage-worker-python"]:
    old = json.loads(
        (
            w
            / f"agentpm/specs/2026-10-09-category-hardening/assets/m15a1/templates/{name}/published-definition.json"
        ).read_text()
    )
    url = f"https://api.agentpackagemanager.com/tools/{old['tool_id']}/{old['version']}"
    with urllib.request.urlopen(url, timeout=30) as response:
        payload = json.load(response)
    (out / f"{name}-public-definition.json").write_text(
        json.dumps(payload, indent=2) + "\n"
    )
    rows.append(
        {
            "name": name,
            "package_id": old["tool_id"],
            "version": old["version"],
            "url": url,
            "public_read": True,
        }
    )
(out / "template-candidates.json").write_text(json.dumps(rows, indent=2) + "\n")
result = json.loads((out / "template-evaluation.json").read_text())
project = Path(result["workspace"])
env = {
    **os.environ,
    "AGENTPM_TELEMETRY": "0",
    "AGENTPM_BASE_URL": "https://api.agentpackagemanager.com",
}
env.pop("OPENAI_BASE_URL", None)
env["OPENAI_API_KEY"] = dotenv_values(
    w / "agentpm-examples/agent-app-devwork-python/.env.local"
)["OPENAI_API_KEY"]
env["AGENTPM_PYTHON"] = subprocess.check_output(
    ["uv", "python", "find", "3.11"], text=True
).strip()
for label, args in [
    ("template-plain-lint", ["/opt/homebrew/bin/agentpm", "lint"]),
    ("template-live", ["bash", "scripts/run-daily-brief.sh"]),
]:
    start = time.monotonic()
    r = subprocess.run(
        args, cwd=project, env=env, capture_output=True, text=True, timeout=180
    )
    (out / f"{label}.stdout").write_text(r.stdout)
    (out / f"{label}.stderr").write_text(
        "\n".join(x for x in r.stderr.splitlines() if "using apm_" not in x) + "\n"
    )
    result["commands"].append(
        {
            "label": label,
            "argv": args,
            "exit_code": r.returncode,
            "elapsed_seconds": round(time.monotonic() - start, 3),
        }
    )
    print(label, r.returncode, flush=True)
    assert r.returncode == 0, r.stderr[-1200:]
report = (project / "outputs/daily-brief.md").read_text()
assert "# Daily Brief" in report and "Source: sample-inputs/daily-notes.md" in report
(out / "template-example-output.md").write_text(report)
result["status"] = "pass"
result["live_model_requests"] = 1
result["external_saas_requests"] = 0
result["model_usage"] = json.loads((project / ".tmp/summary.json").read_text()).get(
    "usage"
)
(out / "template-evaluation.json").write_text(json.dumps(result, indent=2) + "\n")
