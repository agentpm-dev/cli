"""Deterministic documentation/schema/wire checks against released and candidate CLI."""

import copy
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import jsonschema

HERE = Path(__file__).resolve().parent
CLI = HERE.parents[4]
WORKSPACE = CLI.parent
API = WORKSPACE / "agentpm-api"
SCHEMA = json.loads((CLI / "schemas/agentpm.harness.schema.json").read_text())
VALIDATOR = jsonschema.Draft202012Validator(SCHEMA)
PAGES = [
    API / "docs/v0.2/reference" / (name + ".mdx")
    for name in ["harness-config", "harness-protocols"]
]
SOURCES = [
    CLI / "schemas/agentpm.harness.schema.json",
    CLI / "crates/agentpm-cli/src/harness_config.rs",
    CLI / "crates/agentpm-cli/src/harness_observability.rs",
]
SOURCES += sorted((CLI / "crates/agentpm-cli/src/harness_runtime").rglob("*.rs"))
SOURCES += [
    CLI / "crates/agentpm-cli/src/commands" / name
    for name in [
        "harness.rs",
        "run.rs",
        "knowledge.rs",
        "serve.rs",
        "harness/host_services.rs",
    ]
]
SOURCES += [
    CLI / "crates/agentpm-cli" / name
    for name in [
        "src/commands/harness/tests.rs",
        "tests/run_machine.rs",
        "src/harness_plan.rs",
        "src/harness_engine.rs",
        "src/harness_engine/persistence_review.rs",
        "src/harness_runtime/action.rs",
    ]
]
SOURCES += [
    API / "docs/v0.1/advanced" / (name + ".mdx")
    for name in ["harness-config", "harness-protocols", "harness-providers"]
]


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def command(args, cwd):
    env = {
        key: value
        for key, value in os.environ.items()
        if not any(
            secret in key for secret in ["TOKEN", "API_KEY", "SECRET", "DATABASE_URL"]
        )
    }
    env.update(AGENTPM_TELEMETRY="0", AGENTPM_PYTHON=sys.executable)
    result = subprocess.run(
        args, cwd=cwd, env=env, input="", text=True, capture_output=True, timeout=30
    )
    return {
        "args": [str(arg) for arg in args[1:]],
        "exit": result.returncode,
        "stdout": result.stdout,
        "stderr": result.stderr,
    }


def write(root, path, value):
    target = root / path
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(value))


def workspace(root):
    standard = {"id": "agentpm", "version": "1.0.0"}
    write(
        root,
        "agent.json",
        {
            "kind": "agent",
            "name": "consumer",
            "version": "1.0.0",
            "description": "Local protocol fixture.",
            "standard": standard,
            "loop": "@fixture/workflow@1.0",
        },
    )
    write(
        root,
        "agent.lock",
        {
            "lockfile_version": 4,
            "generated": "2026-11-21T00:00:00Z",
            "packages": {
                "loop:@fixture/workflow@1.0.0": {
                    "kind": "loop",
                    "name": "@fixture/workflow",
                    "version": "1.0.0",
                    "integrity": "fixture",
                    "standard": standard,
                    "standard_origin": "declared",
                }
            },
            "roots": {
                "local:agent": {
                    "name": "consumer",
                    "version": "1.0.0",
                    "standard": standard,
                    "standard_origin": "declared",
                    "loop": "loop:@fixture/workflow@1.0.0",
                }
            },
        },
    )
    write(
        root,
        ".agentpm/loops/fixture/workflow/1.0.0/agent.json",
        {
            "kind": "loop",
            "name": "workflow",
            "version": "1.0.0",
            "description": "Single phase.",
            "standard": standard,
            "loop": {
                "entry_phase": "execute",
                "phases": [{"id": "execute", "objective": "Answer."}],
                "transitions": [{"from": "execute", "on": "complete", "to": "$end"}],
            },
        },
    )


def main():
    config_text = PAGES[0].read_text()
    excerpts = []
    for match in re.finditer(r"```json\n(.*?)\n```", config_text, re.S):
        excerpts.append(
            {
                "section": re.findall(r"^## (.+)$", config_text[: match.start()], re.M)[
                    -1
                ],
                "line": config_text[: match.start()].count("\n") + 1,
                "code_sha256": hashlib.sha256(match[1].encode()).hexdigest(),
                "value": json.loads(match[1]),
            }
        )
    snippets = [excerpt["value"] for excerpt in excerpts]
    pinned_schema = subprocess.check_output(
        ["git", "-C", str(CLI), "show", "v0.1.48:schemas/agentpm.harness.schema.json"]
    )
    assert pinned_schema == (CLI / "schemas/agentpm.harness.schema.json").read_bytes()
    for value in snippets:
        VALIDATOR.validate(value)
    import runpy

    groups = runpy.run_path(str(HERE / "build_config_tables.py"))["GROUPS"]
    for title, key in groups:
        obj = SCHEMA["$defs"][key] if key else SCHEMA
        section = config_text.split("## " + title + "\n", 1)[1].split("\n## ", 1)[0]
        for variant in obj.get("oneOf", [obj]):
            for field in variant.get("properties", {}):
                assert re.search(
                    r"^\|\s*`" + re.escape(field) + r"`\s*\|", section, re.M
                ), (key, field)
    negative = [
        {},
        {"version": 2},
        {"version": 1, "extra": True},
        {"version": 1, "runtime": {"limits": {"max_steps": 0}}},
        {
            "version": 1,
            "providers": {
                "models": {
                    "bad": {"implementation": {"type": "host", "command": "python3"}}
                }
            },
        },
        {
            "version": 1,
            "mcp": {"imports": {"bad": {"transport": "stdio", "command": "python3"}}},
        },
        {"version": 1, "memory": {"write_review": {"points": ["run_end", "run_end"]}}},
    ]
    derived_negatives = []
    for excerpt in excerpts:

        def leaves(value, path=()):
            if isinstance(value, dict):
                for key, child in value.items():
                    yield from leaves(child, (*path, key))
            elif isinstance(value, list):
                for index, child in enumerate(value):
                    yield from leaves(child, (*path, index))
            else:
                yield path

        for path in sorted(leaves(excerpt["value"]), key=len, reverse=True):
            invalid = copy.deepcopy(excerpt["value"])
            parent = invalid
            for key in path[:-1]:
                parent = parent[key]
            parent[path[-1]] = {"invalid_type": True}
            if list(VALIDATOR.iter_errors(invalid)):
                derived_negatives.append(
                    {
                        "section": excerpt["section"],
                        "mutated_path": path,
                        "value": invalid,
                    }
                )
                break
        else:
            raise AssertionError(f"No schema-constrained field in {excerpt['section']}")
    negative.extend(case["value"] for case in derived_negatives)
    for value in negative:
        assert list(VALIDATOR.iter_errors(value)), value
    docs_wires = []
    for language, block in re.findall(
        r"```(json|jsonl)\n(.*?)\n```", PAGES[1].read_text(), re.S
    ):
        docs_wires += (
            [json.loads(block)]
            if language == "json"
            else [json.loads(line) for line in block.splitlines() if line.strip()]
        )
    (HERE / "wire-examples.json").write_text(json.dumps(docs_wires, indent=2) + "\n")
    (HERE / "schema-fixtures.json").write_text(
        json.dumps(
            {
                "source": str(PAGES[0].relative_to(WORKSPACE)),
                "source_sha256": digest(PAGES[0]),
                "pinned_schema_ref": "v0.1.48",
                "pinned_schema_sha256": hashlib.sha256(pinned_schema).hexdigest(),
                "positive": snippets,
                "negative": negative,
                "source_excerpts": excerpts,
                "source_derived_negatives": derived_negatives,
            },
            indent=2,
        )
        + "\n"
    )
    binaries = {
        "released": Path("/opt/homebrew/Cellar/agentpm/0.1.48/bin/agentpm"),
        "candidate": CLI / "target/debug/agentpm",
    }
    receipts = {}
    for label, binary in binaries.items():
        cases = []
        with tempfile.TemporaryDirectory(prefix="harness-b9-") as temp:
            root = Path(temp)
            workspace(root)
            for index, value in enumerate(snippets + negative):
                write(root, "agentpm.harness.json", value)
                receipt = command([str(binary), "harness", "--json"], root)
                if index < len(snippets):
                    report = json.loads(receipt["stdout"])
                    assert {
                        "status",
                        "apds",
                        "local_readiness",
                    } <= report.keys(), receipt
                    assert (
                        "Harness config validation failed" not in receipt["stderr"]
                    ), receipt
                    receipt["source_excerpt"] = excerpts[index]
                    receipt["configuration_accepted"] = True
                else:
                    assert (
                        receipt["exit"] != 0
                        and "Harness config validation failed" in receipt["stderr"]
                    ), receipt
                cases.append(receipt)
            # A ready host-backed Session needs no network or paid provider.
            write(
                root,
                "agentpm.harness.json",
                {
                    "version": 1,
                    "model": {"provider": "fixture", "model": "local"},
                    "providers": {
                        "models": {"fixture": {"implementation": {"type": "host"}}}
                    },
                },
            )
            frames = []
            for index, method in enumerate(
                [
                    "start_run",
                    "initialize",
                    "preflight",
                    "not_a_method",
                    "memory_operation",
                    "shutdown",
                ]
            ):
                frames.append(
                    {
                        "protocol": "agentpm-harness-machine",
                        "version": 1,
                        "kind": "request",
                        "id": str(index),
                        "method": method,
                        "payload": {"input": "hello"},
                    }
                )
            frames.insert(0, dict(frames[0], version=2, id="bad-version"))
            result = subprocess.run(
                [str(binary), "harness", "--machine"],
                cwd=root,
                env=dict(os.environ, AGENTPM_TELEMETRY="0"),
                input="\n".join(json.dumps(frame) for frame in frames) + "\n",
                text=True,
                capture_output=True,
                timeout=20,
            )
            output = [json.loads(line) for line in result.stdout.splitlines()]
            by_id = {
                frame.get("id"): frame for frame in output if frame["kind"] != "event"
            }
            for identity, code in [
                ("bad-version", "protocol_error"),
                ("0", "not_initialized"),
                ("3", "unknown_method"),
                ("4", "memory_operation_no_active_run"),
            ]:
                assert by_id[identity]["error"]["code"] == code, output
            assert by_id["5"]["payload"] == {"shutdown": True}, output
            assert by_id["1"]["payload"]["session"]["version"] == 1, output
            process_cases = []
            for bad in [False, True]:
                implementation = {
                    "type": "process",
                    "command": sys.executable,
                    "args": [str(HERE / "model_service.py")],
                    "env": ["FIXTURE_BAD_VERSION"] if bad else [],
                    "restart": {"max_attempts": 0},
                }
                write(
                    root,
                    "agentpm.harness.json",
                    {
                        "version": 1,
                        "model": {"provider": "fixture", "model": "local"},
                        "providers": {
                            "models": {"fixture": {"implementation": implementation}}
                        },
                    },
                )
                process_env = dict(os.environ, AGENTPM_TELEMETRY="0")
                process_env.pop("FIXTURE_BAD_VERSION", None)
                if bad:
                    process_env["FIXTURE_BAD_VERSION"] = "1"
                wire_path = root / "service-wire.jsonl"
                wire_path.write_text("")
                run = subprocess.run(
                    [str(binary), "harness", "--headless", "--input", "hello"],
                    cwd=root,
                    env=process_env,
                    text=True,
                    capture_output=True,
                    timeout=20,
                )
                wire = [json.loads(line) for line in wire_path.read_text().splitlines()]
                assert wire, (run.stdout, run.stderr)
                assert (run.returncode == 0) != bad, (run.stdout, run.stderr)
                if not bad:
                    assert any(
                        row["request"]["method"] == "generate" for row in wire
                    ), wire
                    model_example = next(
                        frame for frame in docs_wires if "actions" in frame
                    )
                    assert any(
                        row["response"]["result"] == model_example for row in wire
                    ), wire
                process_cases.append(
                    {
                        "bad_version": bad,
                        "exit": run.returncode,
                        "stdout": run.stdout,
                        "stderr": run.stderr,
                        "wire": wire,
                    }
                )
            receipts[label] = {
                "path": str(binary),
                "sha256": digest(binary),
                "version": command([str(binary), "--version"], root),
                "config_cases": cases,
                "machine_requests": frames,
                "machine_output": output,
                "machine_exit": result.returncode,
                "process_cases": process_cases,
            }
    (HERE / "runtime-receipts.json").write_text(json.dumps(receipts, indent=2) + "\n")
    owners = []
    for source in SOURCES:
        repo = CLI if source.is_relative_to(CLI) else API
        relative = str(source.relative_to(repo))
        row = {
            "repo": repo.name,
            "path": relative,
            "sha256": digest(source),
            "head": subprocess.check_output(
                ["git", "-C", str(repo), "rev-parse", "HEAD"], text=True
            ).strip(),
        }
        if repo == CLI:
            release = subprocess.run(
                ["git", "-C", str(repo), "show", "v0.1.48:" + relative],
                capture_output=True,
                check=True,
            ).stdout
            row["release_sha256"] = hashlib.sha256(release).hexdigest()
            row["release_equal_candidate"] = row["release_sha256"] == row["sha256"]
        owners.append(row)
    (HERE / "source-owners.json").write_text(json.dumps(owners, indent=2) + "\n")
    headings = {
        p.name: re.findall(r"^#{1,3} (.+)$", p.read_text(), re.M) for p in PAGES
    }
    (HERE / "headings.json").write_text(json.dumps(headings, indent=2) + "\n")
    print(
        json.dumps(
            {
                "schema_positive": len(snippets),
                "schema_negative": len(negative),
                "wire_examples": len(docs_wires),
                "binary_config_cases_each": len(snippets) + len(negative),
                "machine_requests_each": len(frames),
                "source_owners": len(owners),
                "source_derived_negative_cases": len(derived_negatives),
                "config_source_sha256": digest(PAGES[0]),
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
