"""Readable Python consumer of the local SDK; invoked once per manual check."""

import json
import os
from pathlib import Path
import sys

ROOT = Path(sys.argv[1]).resolve()
CASE = sys.argv[2]
OUTPUT = Path(sys.argv[3])
SESSION = json.loads((ROOT / "session.json").read_text())
# Use the editable local SDK, not a published PyPI version.
sys.path.insert(0, SESSION["python_sdk"] + "/src")
import agentpm  # noqa: E402
from agentpm import (
    HarnessClient,
    HarnessProtocolError,
    load,
    load_agent,
    load_skill,
)  # noqa: E402

WORK = ROOT / "cases/python" / CASE
AGENT = "@fixture/consumer@1.0.0"
SKILL = "@fixture/instructions@1.0.0"
CLI = (
    SESSION["candidate_cli"] if CASE in {"candidate", "unavailable"} else SESSION["cli"]
)
OPTIONS = {
    "agent_dir_override": str(WORK / ".agentpm/agents"),
    "tool_dir_override": str(WORK / ".agentpm/tools"),
    "skill_dir_override": str(WORK / ".agentpm/skills"),
    "loop_dir_override": str(WORK / ".agentpm/loops"),
    "lockfile_override": str(WORK / "agent.lock"),
}
SKILL_OPTIONS = {
    k: v
    for k, v in OPTIONS.items()
    if k not in {"agent_dir_override", "loop_dir_override"}
}
print("Local Python SDK:", agentpm.__file__)
print("Scenario:", CASE, "\nWorkspace:", WORK)


def metadata():
    # These calls inspect installed definitions. They do not evaluate phase bindings.
    agent = load_agent(AGENT, **OPTIONS)
    skill = load_skill(SKILL, **SKILL_OPTIONS)
    return {
        "direct": [p["packageKey"] for p in agent["resolvedTools"]],
        "inherited": [p["packageKey"] for p in skill["resolvedTools"]],
        "bindings": agent["manifest"]["bindings"],
    }


def witnesses():
    path = WORK / "tool-invocations.jsonl"
    return (
        [json.loads(line) for line in path.read_text().splitlines()]
        if path.exists()
        else []
    )


result = {
    "classification": "internal-product",
    "language": "python",
    "scenario": CASE,
    "sdk_file": str(Path(agentpm.__file__).resolve()),
    "model_calls": 0,
}

if CASE == "inspect":
    result.update(status="inspected", **metadata())
elif CASE == "lookup":
    # A bare declaration is unambiguous with a selected Skill owner edge to v2.
    result.update(status="lookup-checked", **metadata())
    other = ROOT / "cases/python/lookup-ambiguous"
    try:
        load_skill(
            SKILL,
            skill_dir_override=str(other / ".agentpm/skills"),
            tool_dir_override=str(other / ".agentpm/tools"),
            lockfile_override=str(other / "agent.lock"),
        )
    except ValueError as error:
        result["ambiguous_lookup_error"] = str(error)
    else:
        raise AssertionError(
            "Bare lookup guessed a version without a unique owner edge"
        )
elif CASE == "callable":
    # The returned callable invokes the actual CLI and Python Tool process.
    os.environ["AGENTPM"] = CLI
    values = []
    for major in (1, 2):
        invoke = load(
            f"@fixture/marker@{major}.0.0",
            tool_dir_override=str(WORK / ".agentpm/tools"),
            env={"AGENTPM_PYTHON": sys.executable, "AGENTPM_TELEMETRY": "0"},
        )
        values.append(invoke({"phase": "external-consumer"}))
    result.update(status="called", outputs=values)
else:
    result.update(metadata())
    client = HarnessClient(
        agentpm_path=CLI,
        cwd=str(WORK),
        agent=AGENT,
        env={"AGENTPM_TELEMETRY": "0", "AGENTPM_PYTHON": sys.executable},
    )
    turns = {}
    catalogs = []

    def model(payload):
        # This deterministic callback asks for real Tools; it never supplies their outputs.
        request = payload["request"]
        phase = request["phase_id"]
        tools = request["effective_phase"]["active_tools"]
        catalogs.append({"phase": phase, "tools": tools})
        turn = turns.get(phase, 0)
        assert turn < 2, "Unexpected model loop"
        turns[phase] = turn + 1
        actions = (
            [
                {
                    "id": f"tool-{i}",
                    "action": {
                        "type": "agent_pm_tool",
                        "tool": tool["identity"],
                        "arguments": {"phase": phase},
                    },
                }
                for i, tool in enumerate(tools)
            ]
            if turn == 0
            else [
                {
                    "id": "done",
                    "action": {"type": "phase_completion", "output": {"phase": phase}},
                }
            ]
        )
        return {"actions": actions}

    client.register_model_provider("sdk-model", model)
    try:
        initialized = client.initialize()
        result["preflight"] = initialized["preflight"]
        try:
            run = client.run("Check exact Tool versions.")
        except HarnessProtocolError as error:
            if CASE not in {"ambiguous", "unavailable", "reader"}:
                raise
            assert error.code == "preflight_not_ready", error
            result.update(status="blocked", error_code=error.code)
        else:
            assert CASE in {
                "phases",
                "candidate",
            }, "Invalid definition unexpectedly ran"
            result.update(status="executed", run=run)
        client.shutdown()
    finally:
        client.stop()
    result.update(model_calls=len(catalogs), catalogs=catalogs)

result["witnesses"] = witnesses()
# Exclusive output prevents a second attempt overwriting earlier evidence.
with OUTPUT.open("x", encoding="utf-8") as out:
    out.write(json.dumps(result, indent=2) + "\n")
brief = {k: v for k, v in result.items() if k not in {"preflight", "run", "catalogs"}}
if "preflight" in result:
    brief["diagnostics"] = result["preflight"]["diagnostics"]
if "run" in result:
    brief["run_status"] = result["run"]["status"]
    brief["trace_path"] = result["run"]["report"]["trace_path"]
brief["full_result"] = str(OUTPUT)
print(json.dumps(brief, indent=2))
