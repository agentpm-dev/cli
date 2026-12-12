import hashlib, json, os, re, subprocess, tempfile, time
from pathlib import Path
from dotenv import dotenv_values

w = Path("/Users/zackhine/projects/agentpm-project")
out = w / "agentpm/specs/2026-10-09-category-hardening/assets/m16a"
doc = (w / "agentpm-api/docs/v0.1/getting-started/build-an-agent.mdx").read_text()
root = Path(tempfile.mkdtemp(prefix="m16a-build-"))
cli = str(w / "agentpm/target/debug/agentpm")
env = {
    **os.environ,
    "AGENTPM_TELEMETRY": "0",
    "AGENTPM_BASE_URL": "https://api.agentpackagemanager.com",
    "OPENAI_API_KEY": "",
    "GITHUB_TOKEN": "",
    "SLACK_BOT_TOKEN": "",
}
env.pop("OPENAI_BASE_URL", None)
env["AGENTPM_PYTHON"] = subprocess.check_output(
    ["uv", "python", "find", "3.11"], text=True
).strip()
commands = []


def run(label, args, required=True):
    start = time.monotonic()
    r = subprocess.run(
        args, cwd=root, env=env, capture_output=True, text=True, timeout=180
    )
    (out / f"{label}.stdout").write_text(r.stdout)
    (out / f"{label}.stderr").write_text(
        "\n".join(x for x in r.stderr.splitlines() if "using apm_" not in x) + "\n"
    )
    commands.append(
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


run("build-init", [cli, "init", "--name", "my-note-assistant"])
run("build-default-lint", [cli, "lint"])
r = run("build-default-not-runnable", [cli, "harness", "--json"], False)
assert r.returncode != 0
jsons = re.findall(r"```json\n(.*?)\n```", doc, re.S)
texts = re.findall(r"```text\n(.*?)\n```", doc, re.S)
markdown = re.search(r"```markdown\n(.*?)\n```", doc, re.S).group(1)
for name, content in [
    ("agent.json", jsons[0]),
    ("agentpm.harness.json", jsons[1]),
    ("maintainer-context.md", texts[0]),
    ("prompt.txt", texts[1]),
    ("README.md", markdown),
]:
    (root / name).write_text(content + "\n")
run("build-composed-lint", [cli, "lint", "--strict"])
run("build-install", [cli, "install"])
locked = (root / "agent.lock").read_bytes()
run("build-frozen", [cli, "install", "--frozen"])
assert locked == (root / "agent.lock").read_bytes()
r = run("build-no-key", [cli, "harness", "--json"], False)
assert r.returncode != 0 and "model_provider_not_ready" in r.stdout
env["OPENAI_API_KEY"] = dotenv_values(
    w / "agentpm-examples/agent-app-devwork-python/.env.local"
)["OPENAI_API_KEY"]
run("build-preflight", [cli, "harness", "--json"])
run(
    "build-live",
    [
        cli,
        "harness",
        "--headless",
        "--input-file",
        "prompt.txt",
        "--report",
        "first-run.json",
    ],
)
report = json.loads((root / "first-run.json").read_text())
assert report["terminal_status"] in ["handed_off", "ended"]
run("build-package-dry-run", [cli, "publish", "--dry-run"])
(out / "build-run-report.json").write_text(json.dumps(report, indent=2) + "\n")
(out / "build-evaluation.json").write_text(
    json.dumps(
        {
            "status": "pass",
            "workspace": str(root),
            "commands": commands,
            "terminal_status": report["terminal_status"],
            "usage": report["usage"],
            "lock_sha256": hashlib.sha256(locked).hexdigest(),
            "publication": "No Registry publication; dry-run only so far.",
        },
        indent=2,
    )
    + "\n"
)
