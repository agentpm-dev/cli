"""Prepare visible M2A cases; run only the exact command requested by the operator."""

import argparse
from collections import Counter
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path
import shlex
import shutil
import subprocess
import sys

SOURCE = Path(__file__).resolve()
REPO = SOURCE.parents[5]
BASE = REPO / "s3-m2a-test"
OWNER = "agentpm-s3-m2a-manual-v1"
STANDARD = {"id": "agentpm", "version": "1.0.0"}
URN = b"urn:agentpm:apds:1.1.0:candidate:manifest"
CASES = (
    "legacy-phases",
    "legacy-together",
    "additive",
    "candidate-phases",
    "candidate-inherited",
    "candidate-additive",
    "candidate-partial-pin",
    "candidate-bare",
    "ambiguous",
    "undeclared",
    "hidden",
    "old-selector",
    "interactive",
)
PROMPT = "Check exact Tool versions."


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def write(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, indent=2) + "\n", encoding="utf-8")


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def environment(root):
    env = dict(os.environ)
    for name in [
        "OPENAI_API_KEY",
        "ANTHROPIC_API_KEY",
        "AGENTPM_TOKEN",
        "AGENTPM_CONFIG",
        "PYTHONPATH",
        "AGENTPM_M2A_RESULTS_DIR",
    ]:
        env.pop(name, None)
    env.update(
        AGENTPM_TELEMETRY="0",
        AGENTPM_BASE_URL="http://127.0.0.1:9",
        AGENTPM_PYTHON=sys.executable,
        PYTHONDONTWRITEBYTECODE="1",
    )
    for name, directory in [
        ("XDG_CONFIG_HOME", "config"),
        ("XDG_CACHE_HOME", "cache"),
        ("APPDATA", "config"),
        ("LOCALAPPDATA", "cache"),
    ]:
        env[name] = str(root / "isolation" / directory)
    return env


def input_hashes(root):
    files = [root / "expectations.json", root / "paths.sh"]
    files += list((root / "runtime").glob("*")) + list((root / "bin").glob("*"))
    for case in (root / "cases").iterdir():
        files += [
            case / name
            for name in [
                "agent.json",
                "agent.lock",
                "agentpm.harness.json",
                "case.json",
            ]
        ]
        if (case / "selected-graph.json").exists():
            files.append(case / "selected-graph.json")
        files += [p for p in (case / ".agentpm").rglob("*") if p.is_file()]
    return {str(p.relative_to(root)): sha(p) for p in sorted(files) if p.is_file()}


def guard(root):
    require(
        not root.is_symlink() and root.parent == BASE and not BASE.is_symlink(),
        "Wrong or symlinked manual-run directory",
    )
    session = read(root / "session.json")
    require(
        session["owner"] == OWNER and session["root"] == str(root),
        "Not this fixture's owned run",
    )
    require(
        input_hashes(root) == session["input_hashes"],
        "Prepared inputs/binaries changed; prepare a fresh run",
    )
    for path, digest in session["source_pins"].items():
        require(
            sha(Path(path)) == digest,
            f"Source/helper changed: {path}; prepare a fresh run",
        )
    return session


def specifications(root):
    specs = {}

    def add(label, case, binary, args, mode, exit=0):
        specs[label] = {
            "case": case,
            "binary": binary,
            "args": args,
            "mode": mode,
            "exit": exit,
        }

    add(
        "owner-preflight",
        "legacy-phases",
        "default",
        ["harness", "--json"],
        "preflight",
    )
    for label, case, binary in [
        ("owner-run", "legacy-phases", "default"),
        ("together-block", "legacy-together", "default"),
        ("additive-block", "additive", "default"),
        ("candidate-phases-run", "candidate-phases", "candidate"),
        ("candidate-inherited-run", "candidate-inherited", "candidate"),
        ("candidate-additive-run", "candidate-additive", "candidate"),
        ("partial-pin-block", "candidate-partial-pin", "candidate"),
        ("candidate-bare-run", "candidate-bare", "candidate"),
        ("hidden-block", "hidden", "default"),
        ("ambiguous-block", "ambiguous", "candidate"),
        ("undeclared-block", "undeclared", "candidate"),
    ]:
        add(
            label,
            case,
            binary,
            [
                "harness",
                "--headless",
                "--input",
                PROMPT,
                "--report",
                str(root / "evidence" / f"{label}.report.json"),
            ],
            (
                "hidden"
                if case == "hidden"
                else (
                    "blocked"
                    if case in ["ambiguous", "undeclared"]
                    else (
                        "collision"
                        if case
                        in ["legacy-together", "additive", "candidate-partial-pin"]
                        else "run"
                    )
                )
            ),
            (
                1
                if case
                in [
                    "hidden",
                    "ambiguous",
                    "undeclared",
                    "legacy-together",
                    "additive",
                    "candidate-partial-pin",
                ]
                else 0
            ),
        )
    add(
        "candidate-lint",
        "candidate-phases",
        "candidate",
        ["lint", "--apds", "standalone", "--format", "json", "agent.json"],
        "lint",
    )
    add(
        "inherited-resolved-lint",
        "candidate-inherited",
        "candidate",
        [
            "lint",
            "--apds",
            "resolved",
            "--graph",
            "selected-graph.json",
            "--format",
            "json",
            "agent.json",
        ],
        "lint",
    )
    add(
        "old-reader",
        "candidate-phases",
        "default",
        ["lint", "--apds", "standalone", "--format", "json", "agent.json"],
        "unsupported",
        1,
    )
    add(
        "old-selector",
        "old-selector",
        "default",
        ["lint", "--apds", "standalone", "--format", "json", "agent.json"],
        "invalid-selector",
        1,
    )
    return specs


def make_case(root, name):
    case = root / "cases" / name
    case.mkdir()
    candidate = name.startswith("candidate-") or name in ["ambiguous", "undeclared"]
    explicit = candidate and name not in [
        "candidate-bare",
        "candidate-inherited",
        "candidate-additive",
        "candidate-partial-pin",
    ]
    together = name in [
        "legacy-together",
        "candidate-inherited",
        "candidate-partial-pin",
    ]
    additive = name in ["additive", "candidate-additive"]
    agent = {
        "kind": "agent",
        "name": "consumer",
        "version": "1.0.0",
        "description": "Synthetic exact-version selection fixture.",
        "standard": {"id": "agentpm", "version": "1.1.0" if candidate else "1.0.0"},
        "loop": "@fixture/workflow@1.0.0",
        "tools": ["@fixture/marker@1.0.0"],
    }
    if explicit:
        agent["tools"].append("@fixture/marker@2.0.0")
        scopes = {
            "inspect": {"tools": ["@fixture/marker@1.0.0"]},
            "build": {"tools": ["@fixture/marker@2.0.0"]},
        }
        agent["bindings"] = (
            {"global": {"tools": agent["tools"]}} if together else {"phases": scopes}
        )
    else:
        agent["skills"] = ["@fixture/instructions@1.0.0"]
        agent["bindings"] = (
            {
                "global": {
                    "tools": ["@fixture/marker"],
                    "skills": ["@fixture/instructions"],
                }
            }
            if together
            else {
                "phases": {
                    "inspect": {"tools": ["@fixture/marker"]},
                    "build": {"skills": ["@fixture/instructions"]},
                }
            }
        )
    if additive:
        agent["bindings"]["global"] = {"tools": ["@fixture/marker"]}
    if name == "candidate-inherited":
        agent["bindings"]["global"]["tools"] = [
            "@fixture/marker@1.0.0",
            "@fixture/marker@2.0.0",
        ]
    if name == "candidate-additive":
        agent["bindings"]["global"]["tools"] = ["@fixture/marker@1.0.0"]
        agent["bindings"]["phases"]["build"]["tools"] = ["@fixture/marker@2.0.0"]
    if name == "candidate-partial-pin":
        agent["bindings"]["global"]["tools"] = ["@fixture/marker@1.0.0"]
    if name == "ambiguous":
        agent["bindings"] = {"global": {"tools": ["@fixture/marker"]}}
    if name == "undeclared":
        agent["bindings"] = {"global": {"tools": ["@fixture/marker@3.0.0"]}}
    if name == "old-selector":
        agent["bindings"]["phases"]["inspect"]["tools"] = ["@fixture/marker@1.0.0"]
    write(case / "agent.json", agent)
    phases = ["inspect"] if together else ["inspect", "build"]
    loop = {
        "kind": "loop",
        "name": "workflow",
        "version": "1.0.0",
        "description": "Call selected Tools, then complete.",
        "standard": STANDARD,
        "loop": {
            "entry_phase": "inspect",
            "phases": [
                {
                    "id": p,
                    "objective": "Call the available marker Tools, then complete.",
                }
                for p in phases
            ],
            "transitions": [
                {
                    "from": p,
                    "on": "complete",
                    "to": phases[i + 1] if i + 1 < len(phases) else "$end",
                }
                for i, p in enumerate(phases)
            ],
        },
    }
    write(case / ".agentpm/loops/fixture/workflow/1.0.0/agent.json", loop)
    packages = {}
    for kind, identity, version in [
        ("loop", "workflow", "1.0.0"),
        ("tool", "marker", "1.0.0"),
        ("tool", "marker", "2.0.0"),
    ]:
        packages[f"{kind}:@fixture/{identity}@{version}"] = {
            "kind": kind,
            "name": f"@fixture/{identity}",
            "version": version,
            "integrity": "synthetic-manual-fixture-not-a-release-digest",
            "standard": STANDARD,
            "standard_origin": "declared",
        }
    for major in [1, 2]:
        folder = case / f".agentpm/tools/fixture/marker/{major}.0.0"
        write(
            folder / "agent.json",
            {
                "kind": "tool",
                "name": "marker",
                "version": f"{major}.0.0",
                "description": "Returns an implementation-specific marker.",
                "standard": STANDARD,
                "runtime": {"type": "python", "version": "3.11"},
                "entrypoint": {"command": "python3", "args": ["marker.py"]},
                "inputs": {
                    "type": "object",
                    "properties": {"phase": {"type": "string"}},
                    "required": ["phase"],
                    "additionalProperties": False,
                },
                "outputs": {
                    "type": "object",
                    "required": ["marker", "version", "phase"],
                    "properties": {
                        key: {"type": "string"}
                        for key in ["marker", "version", "phase"]
                    },
                    "additionalProperties": False,
                },
                "files": ["marker.py"],
            },
        )
        (folder / "marker.py").write_text(
            "import json, sys\nfrom pathlib import Path\n"
            f"value = {{'marker': 'MARKER-V{major}', 'version': '{major}.0.0', 'phase': json.load(sys.stdin)['phase']}}\n"
            "with (Path(__file__).resolve().parents[5] / 'tool-invocations.jsonl').open('a') as log:\n"
            "    log.write(json.dumps(value) + '\\n')\nprint(json.dumps(value))\n",
            encoding="utf-8",
        )
    if not explicit:
        folder = case / ".agentpm/skills/fixture/instructions/1.0.0"
        write(
            folder / "agent.json",
            {
                "kind": "skill",
                "name": "instructions",
                "version": "1.0.0",
                "description": "Inherits the second exact Tool implementation.",
                "standard": STANDARD,
                "tools": ["@fixture/marker@2.0.0"],
                "skill": {"entrypoint": "SKILL.md"},
            },
        )
        (folder / "SKILL.md").write_text(
            "Use the available marker Tool before completing the phase.\n",
            encoding="utf-8",
        )
        packages["skill:@fixture/instructions@1.0.0"] = {
            "kind": "skill",
            "name": "@fixture/instructions",
            "version": "1.0.0",
            "integrity": "synthetic-manual-fixture-not-a-release-digest",
            "standard": STANDARD,
            "standard_origin": "declared",
        }
    root_entry = {
        "name": "consumer",
        "version": "1.0.0",
        "standard": agent["standard"],
        "standard_origin": "declared",
        "loop": "loop:@fixture/workflow@1.0.0",
        "tools": ["tool:" + t for t in agent["tools"]],
    }
    if not explicit:
        root_entry["skills"] = ["skill:@fixture/instructions@1.0.0"]
    write(
        case / "agent.lock",
        {
            "lockfile_version": 4,
            "generated": "2027-01-01T00:00:00Z",
            "packages": packages,
            "roots": {"local:agent": root_entry},
        },
    )
    graph_artifacts = []
    for key, package in packages.items():
        plural = {"tool": "tools", "skill": "skills", "loop": "loops"}[package["kind"]]
        graph_artifacts.append(
            {
                "id": key,
                "identity": package["name"],
                "kind": package["kind"],
                "version": package["version"],
                "manifest": f".agentpm/{plural}/{package['name'][1:]}/{package['version']}/agent.json",
            }
        )
    graph_edges = [{"from": "root", "field": "/loop", "to": root_entry["loop"]}]
    for field in ["tools", "skills"]:
        graph_edges += [
            {"from": "root", "field": f"/{field}/{i}", "to": target}
            for i, target in enumerate(root_entry.get(field, []))
        ]
    if not explicit:
        graph_edges.append(
            {
                "from": "skill:@fixture/instructions@1.0.0",
                "field": "/tools/0",
                "to": "tool:@fixture/marker@2.0.0",
            }
        )
    write(
        case / "selected-graph.json",
        {"complete": True, "artifacts": graph_artifacts, "edges": graph_edges},
    )
    write(
        case / "agentpm.harness.json",
        {
            "version": 1,
            "model": {"provider": "manual-local", "model": "deterministic"},
            "providers": {
                "models": {
                    "manual-local": {
                        "implementation": {
                            "type": "process",
                            "command": sys.executable,
                            "args": [
                                str(root / "runtime/model_service.py"),
                                str(case / "model-requests.jsonl"),
                                "hidden" if name == "hidden" else "normal",
                            ],
                            "startup_timeout_ms": 5000,
                            "request_timeout_ms": 5000,
                        }
                    }
                }
            },
            "trace": {"content": "full"},
        },
    )
    expected = [("inspect", "1.0.0"), ("inspect" if together else "build", "2.0.0")]
    if additive:
        expected.append(("build", "1.0.0"))
    if name in [
        "hidden",
        "ambiguous",
        "undeclared",
        "old-selector",
        "legacy-together",
        "additive",
        "candidate-partial-pin",
    ]:
        expected = []
    write(
        case / "case.json",
        {
            "classification": "internal-product",
            "case": name,
            "standard": agent["standard"]["version"],
            "expected_calls": expected,
            "synthetic_installed_state": True,
        },
    )


def prepare(root, default, candidate, actor="operator"):
    require(sys.version_info >= (3, 11), "Python 3.11+ required")
    require(
        root.parent == BASE and not BASE.is_symlink() and not root.is_symlink(),
        f"Choose a direct child of {BASE}",
    )
    require(
        not root.exists(),
        "Existing runs are never overwritten; choose a fresh timestamp directory",
    )
    binaries = {
        "default": default.resolve(strict=True),
        "candidate": candidate.resolve(strict=True),
    }
    for mode, path in binaries.items():
        require(
            (URN in path.read_bytes()) == (mode == "candidate"),
            f"{mode} binary has wrong candidate feature; rebuild it in the documented target directory",
        )
    root.mkdir(parents=True, mode=0o700)
    for name in [
        "bin",
        "runtime",
        "cases",
        "evidence",
        "templates",
        "isolation/config",
        "isolation/cache",
    ]:
        (root / name).mkdir(parents=True)
    for mode, source in binaries.items():
        shutil.copy2(
            source,
            root / "bin" / ("agentpm" if mode == "default" else "agentpm-candidate"),
        )
    for name in ["model_service.py", "shell.sh"]:
        shutil.copy2(SOURCE.with_name(name), root / "runtime" / name)
    for name in CASES:
        make_case(root, name)
    specs = specifications(root)
    write(
        root / "expectations.json",
        {"classification": "internal-product", "commands": specs},
    )
    env = {
        "M2A_ROOT": root,
        "M2A_REPO": REPO,
        "M2A_PYTHON": sys.executable,
        "M2A_HELPER": SOURCE,
    }
    (root / "paths.sh").write_text(
        "".join(f"export {k}={shlex.quote(str(v))}\n" for k, v in env.items())
        + f"source {shlex.quote(str(root / 'runtime/shell.sh'))}\n",
        encoding="utf-8",
    )
    preparation = []

    def call(binary, cwd, args, expected):
        argv = [
            str(
                root
                / "bin"
                / ("agentpm" if binary == "default" else "agentpm-candidate")
            ),
            "--base-url",
            "http://127.0.0.1:9",
            *args,
        ]
        result = subprocess.run(
            argv,
            cwd=cwd,
            env=environment(root),
            text=True,
            capture_output=True,
            timeout=30,
        )
        preparation.append(
            {
                "command": argv,
                "cwd": str(cwd),
                "exit": result.returncode,
                "stdout": result.stdout,
                "stderr": result.stderr,
            }
        )
        require(
            result.returncode == expected,
            f"Preparation command failed: {shlex.join(argv)}\n{result.stdout}\n{result.stderr}",
        )
        return result

    # Real CLI scaffold baselines make the origin inspectable. Deliberately invalid
    # bindings/locks require synthetic installed state rather than Registry releases.
    for kind in ["agent", "tool", "skill", "loop"]:
        call(
            "default",
            root / "templates",
            [
                "init",
                "--kind",
                kind,
                "--name",
                "m2a-" + kind,
                "--out-dir",
                str(root / "templates" / kind),
            ],
            0,
        )
    for name in CASES:
        case = root / "cases" / name
        binary = (
            "candidate"
            if read(case / "case.json")["standard"] == "1.1.0"
            else "default"
        )
        standalone = call(
            binary,
            case,
            ["lint", "--apds", "standalone", "--format", "json", "agent.json"],
            (
                1
                if name
                in [
                    "ambiguous",
                    "undeclared",
                    "old-selector",
                    "candidate-inherited",
                    "candidate-additive",
                ]
                else 0
            ),
        )
        if name in ["candidate-inherited", "candidate-additive"]:
            require(
                json.loads(standalone.stdout)[0]["apds"]["status"] == "incomplete",
                "Inherited selector needs graph evidence, not a different standalone failure",
            )
            call(
                binary,
                case,
                [
                    "lint",
                    "--apds",
                    "resolved",
                    "--graph",
                    "selected-graph.json",
                    "--format",
                    "json",
                    "agent.json",
                ],
                0,
            )
        for path in sorted((case / ".agentpm").rglob("agent.json")):
            call(
                "default",
                case,
                ["lint", "--apds", "standalone", "--format", "json", str(path)],
                0,
            )
    write(
        root / "evidence/preparation.json",
        {
            "classification": "internal-product",
            "commands": preparation,
            "agent_runs_started": 0,
        },
    )
    tracked = subprocess.check_output(
        ["git", "ls-files", "crates", "standards/agentpm", "Cargo.toml", "Cargo.lock"],
        cwd=REPO,
        text=True,
    ).splitlines()
    pins = [
        REPO / name
        for name in tracked
        if name.endswith((".rs", ".toml", ".json")) or name == "Cargo.lock"
    ]
    pins += [SOURCE, SOURCE.with_name("model_service.py"), SOURCE.with_name("shell.sh")]
    session = {
        "classification": "internal-product",
        "owner": OWNER,
        "root": str(root),
        "actor": actor,
        "source_revision": subprocess.check_output(
            ["git", "rev-parse", "HEAD"], cwd=REPO, text=True
        ).strip(),
        "source_pins": {str(p): sha(p) for p in pins},
        "input_hashes": input_hashes(root),
        "created_at_utc": datetime.now(timezone.utc).isoformat(),
        "model": "local deterministic process fixture",
        "reasoning_effort": "not applicable",
        "external_model_calls": 0,
        "binary_versions": {
            mode: subprocess.check_output(
                [
                    str(
                        root
                        / "bin"
                        / ("agentpm" if mode == "default" else "agentpm-candidate")
                    ),
                    "--version",
                ],
                text=True,
                env=environment(root),
            ).strip()
            for mode in binaries
        },
    }
    write(root / "session.json", session)
    require(
        not list((root / "cases").glob("*/model-requests.jsonl")),
        "Preparation must not start model execution",
    )
    print(
        f"Prepared {len(CASES)} visible cases / {len(specs)} command checks; no Agent Runs started.\nsource {shlex.quote(str(root / 'paths.sh'))}"
    )


def resolve_command(root, alias, args):
    require(alias in ["m2a", "m2ac"], "Use m2a (default) or m2ac (candidate)")
    return [
        str(root / "bin" / ("agentpm" if alias == "m2a" else "agentpm-candidate")),
        "--base-url",
        "http://127.0.0.1:9",
        *args,
    ]


def rows(path):
    return (
        [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines()]
        if path.exists()
        else []
    )


def check_output(root, spec, label, output, errors):
    case = root / "cases" / spec["case"]
    info = read(case / "case.json")
    if spec["mode"] in ["lint", "unsupported", "invalid-selector"]:
        reports = json.loads(output)
        apds = reports[0]["apds"]
        require(
            apds["status"]
            == {
                "lint": "conformant",
                "unsupported": "unsupported",
                "invalid-selector": "nonconformant",
            }[spec["mode"]],
            "Unexpected APDS result",
        )
        require(
            not rows(case / "tool-invocations.jsonl")
            or spec["case"] == "candidate-phases",
            "Lint unexpectedly executed a Tool",
        )
        return {"apds_status": apds["status"]}
    if spec["mode"] == "preflight":
        value = json.loads(output)
        require(
            value["apds"]["status"] == "conformant", "Expected conformant definition"
        )
        require(
            not rows(case / "model-requests.jsonl"), "Preflight must not call the model"
        )
        return {"apds_status": value["apds"]["status"]}
    if spec["mode"] in ["blocked", "collision"]:
        require(
            not (root / "evidence" / f"{label}.report.json").exists(),
            "Invalid definition unexpectedly started a Run",
        )
        require(
            not rows(case / "model-requests.jsonl")
            and not rows(case / "tool-invocations.jsonl"),
            "Blocked definition executed code",
        )
        # Validate this command's reason; an unrelated nonzero exit is not a pass.
        if spec["mode"] == "collision":
            require(
                "ambiguous_locked_component" in output + errors,
                "Expected the same-phase version-collision diagnostic",
            )
            return {"collision_rejected": True, "tool_calls": 0}
        require(
            "APDS-BIND-001" in output + errors,
            "Expected the binding-membership diagnostic",
        )
        return {"apds_status": "nonconformant", "tool_calls": 0}
    report_path = root / "evidence" / f"{label}.report.json"
    report = read(report_path)
    trace_path = Path(report["trace_path"])
    trace = rows(trace_path)
    completed = [e for e in trace if e["event_type"] == "tool_completed"]
    witness = rows(case / "tool-invocations.jsonl")
    requests = rows(case / "model-requests.jsonl")
    if spec["mode"] == "hidden":
        require(
            report["terminal_status"] == "failed" and requests,
            "Expected a real rejected Run",
        )
        require(
            not witness and not completed and report["usage"]["tool_calls"] == 0,
            "Hidden Tool executed",
        )
        require(
            "not available" in json.dumps(trace),
            "Expected unavailable-target rejection, not an unrelated failure",
        )
    else:
        require(report["terminal_status"] == "ended", "Run did not end successfully")
        expected = Counter(map(tuple, info["expected_calls"]))
        require(
            Counter((v["phase"], v["version"]) for v in witness) == expected,
            "Actual Tool-process witness differs from expected phase/version calls",
        )
        require(
            len(completed) == sum(expected.values()) == report["usage"]["tool_calls"],
            "Unexpected trace/report Tool-call count",
        )
        phases = {
            p["phase_execution_id"]: p["phase_id"] for p in report["phase_summaries"]
        }
        require(
            Counter(
                (
                    phases[e["phase_execution_id"]],
                    e["payload"]["fields"]["resolved_package"]["version"],
                )
                for e in completed
            )
            == expected,
            "Trace has wrong exact phase/version",
        )
        for event in completed:
            fields = event["payload"]["fields"]
            package = fields["resolved_package"]
            version = package["version"]
            marker = "MARKER-V" + version[0]
            require(
                package["kind"] == "tool" and package["name"] == "@fixture/marker",
                "Wrong package kind/name",
            )
            require(
                package["root"]
                == str((case / f".agentpm/tools/fixture/marker/{version}").resolve()),
                "Wrong selected package root",
            )
            require(
                event["payload"]["identity"] == f"@fixture/marker@{version}",
                "Wrong exact action identity",
            )
            require(
                fields["result"]["marker"] == marker,
                "Wrong implementation returned a result",
            )
            print(
                f"  {phases[event['phase_execution_id']]} -> {package['name']}@{version} -> {marker}"
            )
        for request in requests:
            expected_tools = {
                f"@fixture/marker@{version}"
                for phase, version in expected
                if phase == request["phase_id"]
            }
            actual_tools = {
                t.get("identity") or t["name"]
                for t in request["effective_phase"]["active_tools"]
            }
            require(
                actual_tools == expected_tools,
                "Model catalog does not match phase scope",
            )
    return {
        "terminal_status": report["terminal_status"],
        "tool_calls": len(witness),
        "report_sha256": sha(report_path),
        "trace_path": str(trace_path),
        "trace_sha256": sha(trace_path),
        "witness": witness,
        "witness_sha256": sha(case / "tool-invocations.jsonl") if witness else None,
        "model_requests_sha256": sha(case / "model-requests.jsonl"),
    }


def execute(root, label, expected, tokens):
    guard(root)
    spec = specifications(root)[label]
    require(expected == spec["exit"], "Incorrect expected exit for this check")
    alias = "m2a" if spec["binary"] == "default" else "m2ac"
    require(
        tokens == [alias, *spec["args"]],
        "Command differs from the walkthrough's exact expectation",
    )
    case = root / "cases" / spec["case"]
    require(Path.cwd().resolve() == case, f"cd into {case} first")
    record = root / "evidence" / f"{label}.json"
    require(
        not record.exists() and not record.with_suffix(".started").exists(),
        "Check already attempted; choose a fresh run to retry",
    )
    record.with_suffix(".started").write_text(label, encoding="utf-8")
    argv = resolve_command(root, alias, spec["args"])
    print("COMMAND: " + shlex.join(argv), flush=True)
    result = subprocess.run(
        argv,
        cwd=case,
        env=environment(root),
        text=True,
        capture_output=True,
        timeout=60,
    )
    stdout = root / "evidence" / f"{label}.stdout.txt"
    stderr = root / "evidence" / f"{label}.stderr.txt"
    stdout.write_text(result.stdout, encoding="utf-8")
    stderr.write_text(result.stderr, encoding="utf-8")
    print(result.stdout, end="")
    print(result.stderr, end="", file=sys.stderr)
    print(f"ACTUAL exit {result.returncode} | EXPECTED exit {expected} | {label}")
    require(result.returncode == expected, "Unexpected exit; inspect saved streams")
    evidence = check_output(root, spec, label, result.stdout, result.stderr)
    guard(root)
    write(
        record,
        {
            "classification": "internal-product",
            "label": label,
            "case": spec["case"],
            "command": argv,
            "exit": result.returncode,
            "passed": True,
            "stdout_sha256": sha(stdout),
            "stderr_sha256": sha(stderr),
            "checks": evidence,
        },
    )
    print("PASS " + label)


def audit(root):
    session = guard(root)
    specs = specifications(root)
    for label in specs:
        result = read(root / "evidence" / f"{label}.json")
        require(
            result["passed"] is True and result["exit"] == specs[label]["exit"],
            "Incomplete or failed check",
        )
        spec = specs[label]
        alias = "m2a" if spec["binary"] == "default" else "m2ac"
        require(
            result["label"] == label
            and result["case"] == spec["case"]
            and result["command"] == resolve_command(root, alias, spec["args"]),
            "Saved check identity/command changed",
        )
        for stream in ["stdout", "stderr"]:
            require(
                sha(root / "evidence" / f"{label}.{stream}.txt")
                == result[f"{stream}_sha256"],
                "Saved command output changed",
            )
        evidence = result["checks"]
        if "trace_sha256" in evidence:
            require(
                sha(Path(evidence["trace_path"])) == evidence["trace_sha256"],
                "Trace changed",
            )
            require(
                sha(root / "evidence" / f"{label}.report.json")
                == evidence["report_sha256"],
                "Report changed",
            )
            case = root / "cases" / specs[label]["case"]
            witness_path = case / "tool-invocations.jsonl"
            require(
                (sha(witness_path) if witness_path.exists() else None)
                == evidence["witness_sha256"],
                "Tool-process witness changed",
            )
            require(
                sha(case / "model-requests.jsonl") == evidence["model_requests_sha256"],
                "Model requests changed",
            )
    write(
        root / "evidence/audit.json",
        {
            "classification": "internal-product",
            "actor": session["actor"],
            "command_checks_passed": len(specs),
            "owner_acceptance_inferred": False,
            "interactive_observation": "optional-separate",
        },
    )
    print(
        f"{len(specs)}/{len(specs)} command checks verified; actor={session['actor']}. This audit does not infer owner acceptance or TUI observations."
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="action", required=True)
    p = sub.add_parser("prepare")
    p.add_argument("root", type=Path)
    p.add_argument("--cli", type=Path, required=True)
    p.add_argument("--candidate", type=Path, required=True)
    p.add_argument("--actor", choices=["operator", "builder"], default="operator")
    for action in ["audit", "describe", "launch", "execute"]:
        p = sub.add_parser(action)
        p.add_argument("root", type=Path)
        p.add_argument("args", nargs=argparse.REMAINDER)
    args = parser.parse_args()
    root = args.root.absolute()
    if args.action == "prepare":
        prepare(root, args.cli, args.candidate, args.actor)
    elif args.action == "audit":
        audit(root)
    elif args.action == "describe":
        guard(root)
        print(json.dumps(read(root / "cases" / args.args[0] / "case.json"), indent=2))
    elif args.action == "execute":
        execute(root, args.args[0], int(args.args[1]), args.args[2:])
    else:
        guard(root)
        require(
            Path.cwd().resolve().parent == root / "cases",
            "cd into this run's case first",
        )
        alias = "m2a" if args.args[0] == "default" else "m2ac"
        argv = resolve_command(root, alias, args.args[1:])
        raise SystemExit(subprocess.call(argv, env=environment(root)))


if __name__ == "__main__":
    main()
