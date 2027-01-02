"""Prepare M2B SDK programs, capture one requested command, and audit its evidence."""

import argparse
from collections import Counter
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path
import re
import shlex
import shutil
import subprocess
import sys

SOURCE = Path(__file__).resolve()
REPO = SOURCE.parents[5]
WORKSPACE = REPO.parent
BASE = REPO / "s3-m2b-test"
OWNER = "agentpm-s3-m2b-manual-v1"
SHARED = REPO / "crates/agentpm-sdk/contracts/sdk-v1/exact_identity_fixture.py"
GUIDE = SOURCE.parents[2] / "M2B_MANUAL_TESTS.md"
SCENARIOS = {
    "inspect": "phases",
    "lookup": "skill-bare-root",
    "phases": "phases",
    "ambiguous": "ambiguous",
    "candidate": "candidate-together",
    "unavailable": "candidate-undeclared",
    "reader": "candidate-together",
    "callable": "phases",
}
DIAGNOSTICS = {
    "ambiguous": {"ambiguous_locked_component"},
    "unavailable": {"unresolved_capability_binding", "apds_nonconformant"},
    "reader": {"unsupported_standard"},
}


def require(value, message):
    if not value:
        raise RuntimeError(message)


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def write(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("x", encoding="utf-8") as out:
        out.write(json.dumps(value, indent=2) + "\n")


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def rows(path):
    return (
        [json.loads(s) for s in path.read_text().splitlines()] if path.exists() else []
    )


def environment(root, python):
    env = {
        k: v
        for k, v in os.environ.items()
        if not k.startswith("AGENTPM_")
        and k
        not in {
            "OPENAI_API_KEY",
            "ANTHROPIC_API_KEY",
            "PYTHONPATH",
            "PYTHONHOME",
            "NODE_OPTIONS",
        }
    }
    env.update(
        AGENTPM_TELEMETRY="0",
        AGENTPM_BASE_URL="http://127.0.0.1:9",
        AGENTPM_PYTHON=str(python),
        PYTHONDONTWRITEBYTECODE="1",
        XDG_CONFIG_HOME=str(root / "isolation/config"),
        XDG_CACHE_HOME=str(root / "isolation/cache"),
        APPDATA=str(root / "isolation/config"),
        LOCALAPPDATA=str(root / "isolation/cache"),
    )
    return env


def revision(repo):
    return subprocess.check_output(
        ["git", "rev-parse", "HEAD"], cwd=repo, text=True
    ).strip()


def source_files():
    files = [
        SOURCE,
        SOURCE.with_name("consumer.py"),
        SOURCE.with_name("consumer.mjs"),
        GUIDE,
        SHARED,
        REPO / "scripts/test_s3_m2b_manual.py",
    ]
    for repo, folders, suffix in [
        (REPO, ["crates/agentpm-cli/src", "crates/agentpm-sdk/src"], ".rs"),
        (WORKSPACE / "agentpm-sdk-node", ["src", "dist"], ""),
        (WORKSPACE / "agentpm-sdk-python", ["src"], ".py"),
    ]:
        for folder in folders:
            files.extend(
                p
                for p in (repo / folder).rglob("*")
                if p.is_file()
                and "__pycache__" not in p.parts
                and (not suffix or p.suffix == suffix)
            )
    files += [
        REPO / name
        for name in [
            "Cargo.toml",
            "Cargo.lock",
            "crates/agentpm-cli/Cargo.toml",
            "crates/agentpm-sdk/Cargo.toml",
            "standards/agentpm/1.0.0/manifest.schema.json",
            "standards/agentpm/1.1.0/manifest.schema.json",
        ]
    ]
    files += [
        WORKSPACE / "agentpm-sdk-node/package.json",
        WORKSPACE / "agentpm-sdk-python/pyproject.toml",
    ]
    return sorted(set(files))


def guard(root):
    require(
        root.parent == BASE and not root.is_symlink() and not BASE.is_symlink(),
        "Choose an owned direct child of the M2B test directory",
    )
    session = read(root / "session.json")
    require(
        session["owner"] == OWNER and session["root"] == str(root),
        "Not an owned M2B run",
    )
    for name, digest in session["source_pins"].items():
        require(
            Path(name).is_file() and sha(Path(name)) == digest,
            f"Source/build/helper changed: {name}; prepare a fresh run",
        )
    for name, digest in session["input_pins"].items():
        path = root / name
        require(
            path.resolve().is_relative_to(root)
            and path.is_file()
            and sha(path) == digest,
            f"Prepared input/binary changed: {name}; prepare a fresh run",
        )
    return session


def prepare(root, cli, candidate, python, actor="operator"):
    require(
        root.parent == BASE and not root.is_symlink() and not BASE.is_symlink(),
        f"Choose a direct child of {BASE}",
    )
    require(
        not root.exists(), "Existing runs are never overwritten; choose a new timestamp"
    )
    python = python.absolute()
    # Preserve a venv executable's path: resolving its symlink loses venv package discovery.
    require(python.is_file(), "Local Python SDK virtualenv executable is missing")
    require(shutil.which("node"), "Node 20+ is required")
    node = Path(shutil.which("node"))
    require(
        int(
            subprocess.check_output([str(node), "--version"], text=True)
            .lstrip("v")
            .split(".")[0]
        )
        >= 20,
        "Node 20+ required",
    )
    require(
        subprocess.run(
            [str(python), "-c", "import sys; assert sys.version_info >= (3,11)"],
            capture_output=True,
        ).returncode
        == 0,
        "Python 3.11+ required",
    )
    require(
        (WORKSPACE / "agentpm-sdk-node/dist/index.js").is_file(),
        "Build the local Node SDK first",
    )
    root.mkdir(parents=True)
    suffix = ".exe" if os.name == "nt" else ""
    for name, original in [("default", cli), ("candidate", candidate)]:
        target = root / "bin" / name / f"agentpm{suffix}"
        target.parent.mkdir(parents=True)
        shutil.copy2(original.resolve(strict=True), target)
        has_candidate = (
            b"urn:agentpm:apds:1.1.0:candidate:manifest" in target.read_bytes()
        )
        require(
            has_candidate == (name == "candidate"),
            f"Wrong default/candidate binary: {original}",
        )
    for language, source in [("python", "consumer.py"), ("node", "consumer.mjs")]:
        shutil.copy2(SOURCE.with_name(source), root / source)
    default = root / f"bin/default/agentpm{suffix}"
    opt_in = root / f"bin/candidate/agentpm{suffix}"
    for language in ["node", "python"]:
        for label, mode in {
            **SCENARIOS,
            "lookup-ambiguous": "skill-bare-ambiguous",
        }.items():
            case = root / "cases" / language / label
            # Real lint/preflight receipts only; this starts no model/Tool/Agent Runs.
            process = subprocess.run(
                [
                    str(python),
                    "-B",
                    str(SHARED),
                    str(case),
                    mode,
                    str(opt_in if label in {"candidate", "unavailable"} else default),
                ],
                cwd=root,
                env=environment(root, python),
                text=True,
                capture_output=True,
                timeout=60,
            )
            require(
                process.returncode == 0,
                "Fixture preparation failed: " + process.stdout + process.stderr,
            )
    script = [f"export M2B_ROOT={shlex.quote(str(root))}"]
    script += [
        f'm2b_{language}() {{ {shlex.quote(str(python))} -B {shlex.quote(str(SOURCE))} run "$M2B_ROOT" {language} "$@"; }}'
        for language in ["node", "python"]
    ]
    script += [
        f'm2b_audit() {{ {shlex.quote(str(python))} -B {shlex.quote(str(SOURCE))} audit "$M2B_ROOT"; }}'
    ]
    (root / "paths.sh").write_text("\n".join(script) + "\n")
    inputs = [p for p in root.rglob("*") if p.is_file()]
    session = {
        "classification": "internal-product",
        "owner": OWNER,
        "actor": actor,
        "root": str(root),
        "prepared_at_utc": datetime.now(timezone.utc).isoformat(),
        "agent_runs_started": 0,
        "node": str(node),
        "python": str(python),
        "cli": str(default),
        "candidate_cli": str(opt_in),
        "node_sdk": str(WORKSPACE / "agentpm-sdk-node"),
        "python_sdk": str(WORKSPACE / "agentpm-sdk-python"),
        "source_revisions": {
            name: revision(WORKSPACE / name)
            for name in ["agentpm", "agentpm-sdk-node", "agentpm-sdk-python"]
        },
        "source_pins": {str(p): sha(p) for p in source_files()},
        "input_pins": {str(p.relative_to(root)): sha(p) for p in inputs},
        "expected_checks": [
            f"{lang}-{case}" for lang in ["node", "python"] for case in SCENARIOS
        ],
        "model": "Deterministic SDK host callback; no external model API or model-quality claim",
        "synthetic_installed_state": True,
    }
    write(root / "session.json", session)
    print(
        f"Prepared {len(session['expected_checks'])} manual checks; no Agent Runs or Tool calls started."
    )
    print(f"source {shlex.quote(str(root / 'paths.sh'))}")
    return session


def check_result(root, language, case, result):
    work = root / "cases" / language / case
    require(
        result["scenario"] == case and result["language"] == language,
        "Wrong result identity",
    )
    session = read(root / "session.json")
    expected_sdk = (
        Path(session["node_sdk"]) / "dist/index.js"
        if language == "node"
        else Path(session["python_sdk"]) / "src/agentpm/__init__.py"
    )
    require(
        Path(result["sdk_file"]).resolve() == expected_sdk.resolve(), "Wrong SDK loaded"
    )
    expected = read(work / "expected-identity.json")
    if case != "callable":
        require(
            result["direct"] == ["tool:@fixture/marker@1.0.0"]
            and result["inherited"] == ["tool:@fixture/marker@2.0.0"],
            "Wrong inspected owner dependency",
        )
        require(
            result["bindings"] == expected["authored_bindings"],
            "Loader rewrote bindings",
        )
    observed = rows(work / "tool-invocations.jsonl")
    require(result["witnesses"] == observed, "Tool-process witness changed")
    if case in DIAGNOSTICS:
        require(
            result["status"] == "blocked"
            and result["error_code"] == "preflight_not_ready",
            "Negative did not fail with preflight_not_ready",
        )
        codes = {d["code"] for d in result["preflight"]["diagnostics"]}
        require(
            bool(codes & DIAGNOSTICS[case]),
            f"Missing expected diagnostic: {DIAGNOSTICS[case]}",
        )
        require(
            result["model_calls"] == 0 and not observed,
            "Blocked case executed a model/Tool",
        )
    elif case in {"inspect", "lookup"}:
        require(
            result["status"]
            == ("inspected" if case == "inspect" else "lookup-checked"),
            "Wrong inspect status",
        )
        require(
            result["model_calls"] == 0 and not observed, "Loading executed a model/Tool"
        )
        if case == "lookup":
            require(
                re.search(
                    r"uniqu|ambig", result.get("ambiguous_lookup_error", ""), re.I
                ),
                "Ambiguous lookup failed for an unrelated reason",
            )
    else:
        wanted = (
            [("external-consumer", "1.0.0"), ("external-consumer", "2.0.0")]
            if case == "callable"
            else [
                ("inspect", "1.0.0"),
                ("inspect" if case == "candidate" else "build", "2.0.0"),
            ]
        )
        require(
            Counter((x["phase"], x["version"]) for x in observed) == Counter(wanted),
            "Wrong actual Tool versions/phases",
        )
        require(
            all(x["marker"] == "MARKER-V" + x["version"][0] for x in observed),
            "Wrong Tool output marker",
        )
        if case == "callable":
            require(
                result["status"] == "called" and result["outputs"] == observed,
                "Callable outputs differ from Tool witnesses",
            )
        else:
            require(
                result["status"] == "executed" and result["run"]["status"] == "ended",
                "Run did not end successfully",
            )
            require(
                result["preflight"]["apds"]["selected_edges"]
                == read(work / "cli-preflight.json")["report"]["apds"][
                    "selected_edges"
                ],
                "SDK and CLI selected edges disagree",
            )
            report = result["run"]["report"]
            trace_path = Path(report["trace_path"])
            require(trace_path.resolve().is_relative_to(work), "Trace escapes fixture")
            completed = [
                r for r in rows(trace_path) if r["event_type"] == "tool_completed"
            ]
            require(len(completed) == len(observed), "Trace/Tool witness counts differ")
            for event in completed:
                fields = event["payload"]["fields"]
                selected = fields["resolved_package"]
                require(
                    fields["result"] in observed
                    and selected["version"] == fields["result"]["version"],
                    "Trace version/result mismatch",
                )
                require(
                    Path(selected["root"]).resolve()
                    == (
                        work / f".agentpm/tools/fixture/marker/{selected['version']}"
                    ).resolve(),
                    "Trace resolved the wrong package root",
                )
            for catalog in result["catalogs"]:
                phase = catalog["phase"]
                require(
                    sorted(t["version"] for t in catalog["tools"])
                    == sorted(v for p, v in wanted if p == phase),
                    "Wrong phase Tool catalog",
                )
    return result


def run(root, language, case):
    session = guard(root)
    require(case in SCENARIOS, f"Choose one of: {', '.join(SCENARIOS)}")
    label = f"{language}-{case}"
    evidence = root / "evidence"
    evidence.mkdir(exist_ok=True)
    attempt = evidence / f"{label}.attempt.json"
    require(
        not attempt.exists(),
        "Attempt already exists; never overwrite results; prepare a fresh run to retry",
    )
    summary = evidence / f"{label}.summary.json"
    command = (
        [session["node"], str(root / "consumer.mjs")]
        if language == "node"
        else [session["python"], "-B", str(root / "consumer.py")]
    ) + [str(root), case, str(summary)]
    write(
        attempt,
        {
            "classification": "internal-product",
            "actor": session["actor"],
            "command": command,
        },
    )
    print("Executing:", shlex.join(command), flush=True)
    process = subprocess.run(
        command,
        cwd=root,
        env=environment(root, session["python"]),
        text=True,
        capture_output=True,
        timeout=45,
    )
    stdout, stderr = evidence / f"{label}.stdout.txt", evidence / f"{label}.stderr.txt"
    stdout.write_text(process.stdout)
    stderr.write_text(process.stderr)
    print(process.stdout, end="")
    print(process.stderr, end="", file=sys.stderr)
    require(
        process.returncode == 0,
        f"SDK program failed with exit {process.returncode}; retain this run for diagnosis",
    )
    result = check_result(root, language, case, read(summary))
    guard(root)
    files = [attempt, summary, stdout, stderr]
    work = root / "cases" / language / case
    files += [
        p
        for p in work.rglob("*")
        if p.is_file() and str(p.relative_to(root)) not in session["input_pins"]
    ]
    write(
        evidence / f"{label}.receipt.json",
        {
            "classification": "internal-product",
            "label": label,
            "actor": session["actor"],
            "exit_code": 0,
            "status": result["status"],
            "files": {str(p.relative_to(root)): sha(p) for p in files},
        },
    )
    print(
        f"PASS {label}: {result['status']}; {len(result['witnesses'])} actual Tool calls"
    )


def audit(root):
    session = guard(root)
    for label in session["expected_checks"]:
        receipt = read(root / "evidence" / f"{label}.receipt.json")
        require(
            receipt["label"] == label and receipt["actor"] == session["actor"],
            "Wrong receipt identity",
        )
        for name, digest in receipt["files"].items():
            path = root / name
            require(
                path.resolve().is_relative_to(root)
                and path.is_file()
                and sha(path) == digest,
                "Saved result/witness changed: " + name,
            )
        language, case = label.split("-", 1)
        check_result(
            root, language, case, read(root / "evidence" / f"{label}.summary.json")
        )
    result = {
        "classification": "internal-product",
        "actor": session["actor"],
        "checks_verified": 16,
        "owner_acceptance_inferred": False,
        "model_api_requests": 0,
    }
    path = root / "evidence/audit.json"
    if path.exists():
        require(read(path) == result, "Prior audit does not match the current result")
    else:
        write(path, result)
    print(json.dumps(result, indent=2))
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    setup = commands.add_parser("prepare")
    setup.add_argument("root", type=Path)
    setup.add_argument("--cli", type=Path, default=REPO / "target/debug/agentpm")
    setup.add_argument(
        "--candidate",
        type=Path,
        default=REPO / "target/apds-1-1-candidate/debug/agentpm",
    )
    setup.add_argument(
        "--python", type=Path, default=WORKSPACE / "agentpm-sdk-python/.venv/bin/python"
    )
    setup.add_argument("--actor", choices=["operator", "builder"], default="operator")
    call = commands.add_parser("run")
    call.add_argument("root", type=Path)
    call.add_argument("language", choices=["node", "python"])
    call.add_argument("scenario", choices=SCENARIOS)
    verify = commands.add_parser("audit")
    verify.add_argument("root", type=Path)
    args = parser.parse_args()
    try:
        root = args.root.absolute()
        if args.command == "prepare":
            prepare(root, args.cli, args.candidate, args.python, args.actor)
        elif args.command == "run":
            run(root, args.language, args.scenario)
        else:
            audit(root)
    except (
        OSError,
        ValueError,
        KeyError,
        RuntimeError,
        subprocess.SubprocessError,
    ) as error:
        parser.exit(1, f"M2B manual checks: {error}\n")


if __name__ == "__main__":
    main()
