"""M2A direct/Skill-inherited graph shared by both SDKs; synthetic local state."""

import json
import os
import subprocess
import sys
from pathlib import Path

STANDARD = {"id": "agentpm", "version": "1.0.0"}
AGENT = "agent:@fixture/consumer@1.0.0"
SKILL = "skill:@fixture/instructions@1.0.0"
TOOL1 = "tool:@fixture/marker@1.0.0"
TOOL2 = "tool:@fixture/marker@2.0.0"
LOOP = "loop:@fixture/workflow@1.0.0"
MODES = (
    "phases",
    "ambiguous",
    "skill-range",
    "skill-bare-root",
    "skill-bare-ambiguous",
    "candidate-phases",
    "candidate-together",
    "candidate-partial",
    "candidate-undeclared",
)


def write(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, indent=2) + "\n", encoding="utf-8")


def manifest(kind, name, version="1.0.0", **fields):
    return dict(
        kind=kind,
        name=name,
        version=version,
        description="Synthetic SDK identity fixture.",
        standard=STANDARD,
        **fields,
    )


def prepare(root, mode="phases"):
    if mode not in MODES:
        raise ValueError(f"Unknown fixture mode: {mode}")
    root = Path(root).resolve()
    root.mkdir(parents=True, exist_ok=True)
    packages = {}
    for kind, name, version in [
        ("agent", "consumer", "1.0.0"),
        ("skill", "instructions", "1.0.0"),
        ("loop", "workflow", "1.0.0"),
        ("tool", "marker", "1.0.0"),
        ("tool", "marker", "2.0.0"),
    ]:
        packages[f"{kind}:@fixture/{name}@{version}"] = dict(
            kind=kind,
            name=f"@fixture/{name}",
            version=version,
            integrity="synthetic-not-registry-provenance",
            standard=STANDARD,
            standard_origin="declared",
        )
    for major in (1, 2):
        version = f"{major}.0.0"
        folder = root / f".agentpm/tools/fixture/marker/{version}"
        write(
            folder / "agent.json",
            manifest(
                "tool",
                "marker",
                version,
                runtime={"type": "python", "version": "3.11"},
                entrypoint={"command": "python3", "args": ["marker.py"]},
                inputs={"type": "object"},
                outputs={"type": "object"},
                files=["marker.py"],
            ),
        )
        (folder / "marker.py").write_text(
            "import json,sys\nfrom pathlib import Path\n"
            "request=json.load(sys.stdin)\n"
            f"value={{'version':{version!r},'marker':'MARKER-V{major}','phase':request.get('phase')}}\n"
            f"with Path({str(root / 'tool-invocations.jsonl')!r}).open('a',encoding='utf-8') as stream: stream.write(json.dumps(value)+'\\n')\n"
            "print(json.dumps(value))\n",
            encoding="utf-8",
        )
    skill_ref = "@fixture/marker@2.0.0"
    if mode == "skill-range":
        skill_ref = {"name": "@fixture/marker", "version": "2.0"}
    if mode.startswith("skill-bare"):
        skill_ref = "@fixture/marker"
    skill = manifest(
        "skill",
        "instructions",
        tools=[skill_ref],
        skill={"entrypoint": "SKILL.md", "scripts": ["not-automatic.py"]},
    )
    skill_folder = root / ".agentpm/skills/fixture/instructions/1.0.0"
    write(skill_folder / "agent.json", skill)
    (skill_folder / "SKILL.md").write_text(
        "Use the selected marker dependency.\n", encoding="utf-8"
    )
    (skill_folder / "not-automatic.py").write_text(
        "raise RuntimeError('Skill scripts must not execute while loading')\n",
        encoding="utf-8",
    )
    candidate = mode.startswith("candidate-")
    together = mode in ("ambiguous", "candidate-together", "candidate-partial")
    scope = {"tools": ["@fixture/marker"], "skills": ["@fixture/instructions"]}
    bindings = (
        {"global": scope}
        if together
        else {
            "phases": {
                "inspect": {"tools": ["@fixture/marker"]},
                "build": {"skills": ["@fixture/instructions"]},
            }
        }
    )
    if candidate:
        if together:
            scope["tools"] = ["@fixture/marker@1.0.0"]
            if mode == "candidate-together":
                scope["tools"].append("@fixture/marker@2.0.0")
        else:
            bindings["phases"]["inspect"]["tools"] = ["@fixture/marker@1.0.0"]
            bindings["phases"]["build"]["tools"] = [
                (
                    "@fixture/marker@2.0.0"
                    if mode != "candidate-undeclared"
                    else "@fixture/marker@9.0.0"
                )
            ]
    agent = manifest(
        "agent",
        "consumer",
        tools=[{"name": "@fixture/marker", "version": "1.0"}],
        skills=["@fixture/instructions@1.0.0"],
        loop="@fixture/workflow@1.0.0",
        bindings=bindings,
    )
    if candidate:
        agent["standard"] = {"id": "agentpm", "version": "1.1.0"}
        packages[AGENT]["standard"] = agent["standard"]
    phases = [{"id": "inspect", "objective": "Call the selected marker Tool."}]
    transitions = [{"from": "inspect", "on": "complete", "to": "$end"}]
    if not together:
        phases.append({"id": "build", "objective": "Call the Skill's marker Tool."})
        transitions = [
            {"from": "inspect", "on": "complete", "to": "build"},
            {"from": "build", "on": "complete", "to": "$end"},
        ]
    write(
        root / ".agentpm/loops/fixture/workflow/1.0.0/agent.json",
        manifest(
            "loop",
            "workflow",
            loop={
                "entry_phase": "inspect",
                "phases": phases,
                "transitions": transitions,
            },
        ),
    )
    write(root / ".agentpm/agents/fixture/consumer/1.0.0/agent.json", agent)
    roots = {
        AGENT: dict(
            name="@fixture/consumer",
            version="1.0.0",
            standard=agent["standard"],
            standard_origin="declared",
            tools=[TOOL1],
            skills=[SKILL],
            loop=LOOP,
        )
    }
    if mode == "skill-bare-root":
        roots[SKILL] = dict(tools=[TOOL2], standard=STANDARD, standard_origin="declared")
    write(
        root / "agent.lock",
        dict(
            lockfile_version=4,
            generated="2027-01-02T00:00:00Z",
            packages=packages,
            roots=roots,
        ),
    )
    write(
        root / "agentpm.harness.json",
        {
            "version": 1,
            "model": {"provider": "sdk-model", "model": "deterministic"},
            "providers": {"models": {"sdk-model": {"implementation": {"type": "host"}}}},
            "trace": {"content": "full"},
        },
    )
    write(
        root / "expected-identity.json",
        {
            "agent_key": AGENT,
            "skill_key": SKILL,
            "direct_tools": [TOOL1],
            "skill_tools": [TOOL2],
            "authored_bindings": bindings,
            "candidate": candidate,
            "expected_phase_calls": (
                [["inspect", "1.0.0"], ["inspect", "2.0.0"]]
                if together
                else [["inspect", "1.0.0"], ["build", "2.0.0"]]
            ),
            "source": "M2A direct marker v1 plus Skill-inherited marker v2; exact owner edges and additive scopes.",
        },
    )
    return root


def inspect(root, cli):
    cli = Path(cli).resolve()
    lint = []
    for path in sorted(root.glob(".agentpm/**/agent.json")):
        checked = subprocess.run(
            [str(cli), "lint", str(path), "--format", "json"],
            cwd=root,
            env={**os.environ, "AGENTPM_TELEMETRY": "0"},
            text=True,
            encoding="utf-8",
            capture_output=True,
            timeout=30,
        )
        lint.append(
            {
                "file": str(path.relative_to(root)),
                "exit_code": checked.returncode,
                "result": json.loads(checked.stdout),
            }
        )
    write(root / "cli-lint.json", lint)
    result = subprocess.run(
        [str(cli), "harness", "@fixture/consumer@1.0.0", "--json"],
        cwd=root,
        env={**os.environ, "AGENTPM_TELEMETRY": "0"},
        text=True,
        encoding="utf-8",
        capture_output=True,
        timeout=30,
    )
    report = json.loads(result.stdout)
    write(root / "cli-preflight.json", {"exit_code": result.returncode, "report": report})
    return report


if __name__ == "__main__":
    folder = prepare(sys.argv[1], sys.argv[2])
    if len(sys.argv) > 3:
        inspect(folder, sys.argv[3])
