"""Fresh released-CLI journeys using deployed recipes; no production publication."""

import hashlib
import json
import os
import re
import subprocess
import time
from pathlib import Path

from dotenv import dotenv_values

WORKSPACE = Path("/Users/zackhine/projects/agentpm-project")
OUT = Path(__file__).resolve().parent
ROOT = Path("/tmp/agentpm-band5-live-path").read_text().strip()
ROOT = Path(ROOT)
CLI = str(ROOT / "agentpm")
RUN_ROOT = ROOT / "journeys"
RUN_ROOT.mkdir()
ENV = dict(os.environ)
for variable in [
    "AGENTPM_BASE_URL",
    "OPENAI_API_KEY",
    "ANTHROPIC_API_KEY",
    "OPENAI_BASE_URL",
    "GITHUB_TOKEN",
    "SLACK_BOT_TOKEN",
]:
    ENV.pop(variable, None)
ENV["AGENTPM_TELEMETRY"] = "0"
ENV["PATH"] = str(ROOT) + os.pathsep + ENV["PATH"]
ENV["AGENTPM_PYTHON"] = subprocess.check_output(
    ["uv", "python", "find", "3.11"], text=True
).strip()
KEY = dotenv_values(
    WORKSPACE / "agentpm-examples/agent-app-devwork-python/.env.local"
).get("OPENAI_API_KEY")
assert KEY, "No configured model key; actual execution would remain unverified."
commands = []
result = {
    "status": "running",
    "cli": CLI,
    "commands": commands,
    "production_publications": 0,
    "workspaces": {},
}


def save():
    (OUT / "cli-journeys.json").write_text(json.dumps(result, indent=2) + "\n")


def run(label, args, cwd, expected=0, model=False):
    environment = dict(ENV)
    if model:
        environment["OPENAI_API_KEY"] = KEY
    start = time.monotonic()
    child = subprocess.run(
        args, cwd=cwd, env=environment, capture_output=True, text=True, timeout=180
    )
    for suffix, text in [("stdout", child.stdout), ("stderr", child.stderr)]:
        text = text.replace(KEY, "<redacted>")
        text = re.sub(r"apm_[A-Za-z0-9_.…-]+", "<redacted-agentpm-token>", text)
        (OUT / f"{label}.{suffix}").write_text(text)
    commands.append(
        {
            "label": label,
            "argv": args,
            "exit_code": child.returncode,
            "expected_exit_code": expected,
            "seconds": round(time.monotonic() - start, 3),
        }
    )
    save()
    print(label, child.returncode, flush=True)
    assert child.returncode == expected, f"{label}: see redacted logs"
    return child


def frozen(label, folder, spec=None):
    before = (folder / "agent.lock").read_bytes()
    run(label, [CLI, "install", *([spec] if spec else []), "--frozen"], folder)
    assert (folder / "agent.lock").read_bytes() == before
    return hashlib.sha256(before).hexdigest()


def live(label, folder, args):
    run(label, args, folder, model=True)
    report = json.loads((folder / "first-run.json").read_text())
    assert report["terminal_status"] in ["handed_off", "ended"]
    return {"terminal_status": report["terminal_status"], "usage": report["usage"]}


try:
    version = run("released-version", [CLI, "--version"], ROOT)
    assert "0.1.48" in version.stdout
    starter = json.loads((OUT / "first-run-agent.json").read_text())
    agent, guide = starter["agent"], starter["guide"]
    spec = f"{agent['package_slug']}@{agent['version']}"
    trial = RUN_ROOT / "try"
    trial.mkdir()
    result["workspaces"]["try"] = str(trial)
    run(
        "try-install",
        [CLI, "install", spec, "--require-signature", "--require-attestation"],
        trial,
    )
    config = {
        "version": 1,
        "model": guide["model"],
        "scopes": guide["scopes"],
        "runtime": {
            "limits": {
                **guide["limits"],
                "max_tool_call_repairs": 0,
                "max_structured_output_repairs": 0,
                "max_memory_operation_repairs": 0,
            }
        },
        "trace": {"enabled": True, "level": "normal", "content": "redacted"},
    }
    (trial / "agentpm.harness.json").write_text(json.dumps(config, indent=2) + "\n")
    (trial / starter["context_path"]).write_text(guide["consumer_context"] + "\n")
    (trial / "starter-prompt.txt").write_text(guide["prompt"] + "\n")
    missing = run(
        "try-missing-key", [CLI, "harness", spec, "--json"], trial, expected=1
    )
    assert "model_provider_not_ready" in missing.stdout
    run("try-ready", [CLI, "harness", spec, "--json"], trial, model=True)
    result["try"] = live(
        "try-run",
        trial,
        [
            CLI,
            "harness",
            spec,
            "--headless",
            "--input-file",
            "starter-prompt.txt",
            "--report",
            "first-run.json",
        ],
    )
    result["try"]["lock_sha256"] = frozen("try-frozen", trial, spec)

    build = RUN_ROOT / "build"
    build.mkdir()
    result["workspaces"]["build"] = str(build)
    doc = json.loads((OUT / "build-an-agent.json").read_text())["mdx"]
    run("build-init", [CLI, "init", "--name", "my-note-assistant"], build)
    run("build-initial-lint", [CLI, "lint"], build)
    run("build-no-loop", [CLI, "harness", "--json"], build, expected=1)
    json_blocks = re.findall(r"```json\n(.*?)\n```", doc, re.S)
    text_blocks = re.findall(r"```text\n(.*?)\n```", doc, re.S)
    readme = re.search(r"```markdown\n(.*?)\n```", doc, re.S).group(1)
    for name, body in [
        ("agent.json", json_blocks[0]),
        ("agentpm.harness.json", json_blocks[1]),
        ("maintainer-context.md", text_blocks[0]),
        ("prompt.txt", text_blocks[1]),
        ("README.md", readme),
    ]:
        (build / name).write_text(body + "\n")
    run("build-lint", [CLI, "lint", "--strict"], build)
    run("build-install", [CLI, "install"], build)
    missing = run("build-missing-key", [CLI, "harness", "--json"], build, expected=1)
    assert "model_provider_not_ready" in missing.stdout
    run("build-ready", [CLI, "harness", "--json"], build, model=True)
    result["build"] = live(
        "build-run",
        build,
        [
            CLI,
            "harness",
            "--headless",
            "--input-file",
            "prompt.txt",
            "--report",
            "first-run.json",
        ],
    )
    result["build"]["lock_sha256"] = frozen("build-frozen", build)
    run("build-package", [CLI, "publish", "--dry-run"], build)
    (OUT / "build-evaluation.json").write_text(
        json.dumps(
            {
                "status": "pass",
                "workspace": str(build),
                "publication": "dry-run; staged finalization checked separately",
            },
            indent=2,
        )
        + "\n"
    )

    selected = json.loads((OUT / "first-run-template.json").read_text())
    template, guide = selected["template"], selected["guide"]
    parent = RUN_ROOT / "template"
    parent.mkdir()
    args = [
        CLI,
        "new",
        f"{template['package_slug']}@{template['version']}",
        guide["destination"],
    ]
    for name, value in guide["variables"].items():
        args.extend(["--var", f"{name}={value}"])
    run("template-create", args, parent)
    project = parent / guide["destination"]
    result["workspaces"]["template"] = str(project)
    run("template-lint", [CLI, "lint", "--strict"], project)
    run(
        "template-tests",
        ["python3", "-m", "unittest", "discover", "-s", "tests", "-p", "test_*.py"],
        project,
    )
    result["template"] = {"lock_sha256": frozen("template-frozen", project)}
    missing = run(
        "template-missing-key",
        ["bash", "scripts/run-daily-brief.sh"],
        project,
        expected=1,
    )
    assert "OPENAI_API_KEY" in missing.stdout + missing.stderr
    run("template-run", ["bash", "scripts/run-daily-brief.sh"], project, model=True)
    first_output = (project / "outputs/daily-brief.md").read_text()
    assert (
        "# Daily Brief" in first_output
        and "Source: sample-inputs/daily-notes.md" in first_output
    )
    (OUT / "template-initial-output.md").write_text(first_output)
    (project / "sample-inputs/daily-notes.md").write_text(
        "Release check: The worker generated a daily brief successfully. Next, verify that edited notes produce a new brief.\n"
    )
    run(
        "template-customized-run",
        ["bash", "scripts/run-daily-brief.sh"],
        project,
        model=True,
    )
    changed = (project / "outputs/daily-brief.md").read_text()
    assert "# Daily Brief" in changed and changed != first_output
    (OUT / "template-customized-output.md").write_text(changed)
    result["template"]["customized_output_changed"] = True
    result["status"] = "pass"
    result["scope"] = (
        "Fresh workspaces, actual published CLI, deployed recipes and real bounded model requests; no GitHub/Slack action or production publication."
    )
    save()
except Exception as error:
    result["status"] = "failed"
    result["error"] = str(error).replace(KEY, "<redacted>")
    save()
    raise
