"""Run source-extracted reference fixtures with released CLI; no Registry writes."""

import copy
import hashlib
import json
import os
import re
import shutil
import struct
import subprocess
import sys
import tempfile
from pathlib import Path

import jsonschema

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[4]
DOCS = ROOT / "agentpm-api/docs/v0.2/reference"
CLI = Path(shutil.which("agentpm")).resolve()
ENV = {
    key: value
    for key, value in os.environ.items()
    if not any(secret in key for secret in ("TOKEN", "API_KEY", "SECRET"))
}
ENV.update(AGENTPM_TELEMETRY="0", AGENTPM_PYTHON=sys.executable)
RECEIPTS = []


def run(label, args, cwd, expected=0):
    result = subprocess.run(
        [str(CLI), *args], cwd=cwd, env=ENV, capture_output=True, text=True, timeout=30
    )
    row = {
        "label": label,
        "argv": args,
        "exit": result.returncode,
        "stdout": result.stdout,
        "stderr": result.stderr,
    }
    RECEIPTS.append(row)
    assert (result.returncode == 0) == (expected == 0), row
    return result


def fence(slug, title):
    source = (DOCS / f"{slug}.mdx").read_text()
    match = re.search(
        r'```\w+ title="' + re.escape(title) + r'"[^\n]*\n(.*?)\n```', source, re.S
    )
    assert match, (slug, title)
    return match[1]


def write(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, indent=2) + "\n")


def main():
    manifests = {
        json.loads(body)["kind"]: json.loads(body)
        for body in re.findall(
            r'```json title="Minimal [^\n]+"\n(.*?)\n```',
            (DOCS / "manifest.mdx").read_text(),
            re.S,
        )
    }
    schema = json.loads(
        (ROOT / "agentpm/standards/agentpm/1.0.0/manifest.schema.json").read_text()
    )
    assert set(manifests) == set(schema["properties"]["kind"]["enum"])
    with tempfile.TemporaryDirectory(prefix="agentpm-reference-c-") as temporary:
        base = Path(temporary)
        for kind, manifest in manifests.items():
            directory = base / kind
            directory.mkdir()
            run(
                f"{kind}: CLI scaffold supporting files",
                [
                    "init",
                    "--kind",
                    kind,
                    "--name",
                    manifest["name"],
                    "--description",
                    manifest["description"],
                ],
                directory,
            )
            write(directory / "agent.json", manifest)
            if kind == "template":
                (directory / "template/README.md").write_text("# Reference project\n")
            run(f"{kind}: exact authored strict lint", ["lint", "--strict"], directory)
            run(
                f"{kind}: packaged supplied content",
                ["lint", "--apds", "packaged", "--package-root", str(directory)],
                directory,
            )
            bad = copy.deepcopy(manifest)
            bad["description"] = "   "
            write(directory / "invalid.json", bad)
            run(
                f"{kind}: nonblank description negative",
                ["lint", "invalid.json"],
                directory,
                1,
            )

        context = base / "knowledge"
        context_value = json.loads((context / "agent.json").read_text())
        context_value.update(
            json.loads(
                fence(
                    "knowledge-formats", "Context document declarations (root excerpt)"
                )
            )
        )
        context_file = context / context_value["knowledge"]["documents"][0]["path"]
        context_file.parent.mkdir(parents=True, exist_ok=True)
        context_file.write_bytes((context / "knowledge/docs/context.md").read_bytes())
        write(context / "agent.json", context_value)
        run("Context build", ["knowledge", "build"], context)
        inspect = run(
            "Context inspect", ["knowledge", "inspect", ".", "--json"], context
        )
        assert '"manifest_metadata_fresh": true' in inspect.stdout
        previous = context_file.read_bytes()
        context_file.unlink()
        run("Context missing document negative", ["knowledge", "build"], context, 1)
        context_file.write_bytes(previous)

        vector = base / "vector"
        vector.mkdir()
        run(
            "Vector CLI scaffold",
            [
                "init",
                "--kind",
                "knowledge",
                "--mode",
                "vector",
                "--name",
                "reference-vectors",
                "--description",
                "Synthetic format fixture.",
            ],
            vector,
        )
        for filename in ("chunks", "sources"):
            (vector / f"knowledge/{filename}.jsonl").write_text(
                fence("knowledge-formats", f"knowledge/{filename}.jsonl") + "\n"
            )
        previous_cwd = Path.cwd()
        try:
            os.chdir(vector)
            exec(
                compile(
                    fence("knowledge-formats", "Write two two-dimensional vector rows"),
                    "authored-vector-example",
                    "exec",
                ),
                {},
            )
        finally:
            os.chdir(previous_cwd)
        vectors = vector / "knowledge/embeddings/default.f32"
        assert struct.unpack("<4f", vectors.read_bytes()) == (1.0, 0.0, 0.0, 1.0)
        value = json.loads((vector / "agent.json").read_text())
        value.update(
            json.loads(
                fence(
                    "knowledge-formats",
                    "Vector package declaration (agent.json excerpt)",
                )
            )
        )
        write(vector / "agent.json", value)
        run(
            "Vector build from exact JSONL and Python snippet",
            ["knowledge", "build"],
            vector,
        )
        built = json.loads((vector / "agent.json").read_text())
        expected_indexes = json.loads(
            fence(
                "knowledge-formats",
                "Generated local index declaration (agent.json field excerpt)",
            )
        )["knowledge"]["indexes"]
        assert built["knowledge"]["indexes"] == expected_indexes
        inspect = run(
            "Vector fresh inspect", ["knowledge", "inspect", ".", "--json"], vector
        )
        assert '"manifest_metadata_fresh": true' in inspect.stdout
        write(
            vector / "query.json",
            {
                "vector": [1, 0],
                "provider": "custom",
                "model": "reference-unit",
                "dimensions": 2,
            },
        )
        query = run(
            "Vector actual exact query",
            ["knowledge", "query", ".", "--vector-json", "query.json", "--json"],
            vector,
        )
        result = json.loads(query.stdout)
        assert result["results"][0]["chunk_id"] == "setup", result
        chunks = vector / "knowledge/chunks.jsonl"
        original = chunks.read_text()
        variants = {
            "duplicate chunk": original + original.splitlines()[0] + "\n",
            "unknown source": original.replace(
                '"source_id":"guide"', '"source_id":"missing"'
            ),
            "metadata not object": original.replace(
                '"metadata":{"section":"Setup"}', '"metadata":false'
            ),
            "invalid JSONL": "not-json\n",
        }
        for label, changed in variants.items():
            chunks.write_text(changed)
            run("Vector negative: " + label, ["knowledge", "build"], vector, 1)
        chunks.write_text(original)
        vector_bytes = vectors.read_bytes()
        vectors.write_bytes(vector_bytes[:-1])
        run("Vector negative: byte length", ["knowledge", "build"], vector, 1)
        vectors.write_bytes(vector_bytes[:8])
        run("Vector negative: row count", ["knowledge", "build"], vector, 1)
        vectors.write_bytes(vector_bytes)
        run("Vector restored build", ["knowledge", "build"], vector)

        memory = base / "memory"
        (memory / "agent.json").write_text(
            fence("memory-contracts", "agent.json: user-preferences Blueprint") + "\n"
        )
        (memory / "README.md").unlink(missing_ok=True)
        source_schema_text = fence(
            "memory-contracts", "schemas/user-preference.schema.json"
        )
        source_schema = json.loads(source_schema_text)
        (memory / "schemas/user-preference.schema.json").write_text(
            source_schema_text + "\n"
        )
        run("Memory story: exact authored strict lint", ["lint", "--strict"], memory)
        run("Memory build from authored content schema", ["memory", "build"], memory)
        index = json.loads((memory / "memory/contracts/index.json").read_text())
        assert index == json.loads(
            fence("memory-contracts", "memory/contracts/index.json")
        )
        assert index["format_version"] == 1
        contract = json.loads((memory / index["contracts"][0]["path"]).read_text())
        contract_excerpt = json.loads(
            fence(
                "memory-contracts",
                "memory/contracts/preferences.user_preference.schema.json (selected fields)",
            )
        )
        assert all(
            contract[key] == value
            for key, value in contract_excerpt.items()
            if key != "properties"
        )
        assert all(
            contract["properties"][key] == value
            for key, value in contract_excerpt["properties"].items()
        )
        build_metadata = json.loads((memory / "memory/build.json").read_text())
        build_excerpt = json.loads(
            fence("memory-contracts", "memory/build.json (selected fields)")
        )
        assert all(build_metadata[key] == value for key, value in build_excerpt.items())
        validator = jsonschema.Draft202012Validator(
            contract, format_checker=jsonschema.FormatChecker()
        )
        record = json.loads(
            fence(
                "memory-contracts", "A document record matching the generated contract"
            )
        )
        validator.validate(record)
        rejected = []
        for label, changed in [
            ("extra scope", {**record, "scope": {"user": "reader-42", "extra": "x"}}),
            ("missing scope", {**record, "scope": {}}),
            ("wrong record version", {**record, "schema_version": "2.0.0"}),
            ("ordinal on document", {**record, "ordinal": 0}),
            ("content schema mismatch", {**record, "content": {"favorite_color": 1}}),
            (
                "missing required timestamp",
                {key: value for key, value in record.items() if key != "created_at"},
            ),
        ]:
            assert list(validator.iter_errors(changed)), label
            rejected.append(label)
        bad_schema = copy.deepcopy(source_schema)
        bad_schema["properties"]["favorite_color"]["x-agentpm-unknown"] = True
        write(memory / "schemas/user-preference.schema.json", bad_schema)
        run(
            "Memory negative: unknown governance annotation",
            ["memory", "build"],
            memory,
            1,
        )
        write(memory / "schemas/user-preference.schema.json", source_schema)
        bad_schema = copy.deepcopy(source_schema)
        bad_schema["properties"]["favorite_color"]["x-agentpm-persist"] = False
        write(memory / "schemas/user-preference.schema.json", bad_schema)
        run(
            "Memory negative: required nonpersistable content",
            ["memory", "build"],
            memory,
            1,
        )
        write(memory / "schemas/user-preference.schema.json", source_schema)
        run("Memory restored build", ["memory", "build"], memory)

        loop = copy.deepcopy(manifests["loop"])
        for label, changed in [
            (
                "unknown destination",
                {
                    **loop["loop"],
                    "transitions": [
                        {"from": "review", "on": "complete", "to": "missing"}
                    ],
                },
            ),
            (
                "duplicate transition",
                {**loop["loop"], "transitions": loop["loop"]["transitions"] * 2},
            ),
            (
                "implicit outcome replaced",
                {
                    **loop["loop"],
                    "phases": [
                        {
                            "id": "review",
                            "objective": "Review.",
                            "outcomes": [{"id": "ready", "description": "Ready."}],
                        }
                    ],
                },
            ),
            (
                "retry without phase policy",
                {
                    **loop["loop"],
                    "error_policy": {
                        "tool_failure": {
                            "action": "retry",
                            "max_retries": 1,
                            "on_exhausted": "fail_phase",
                        }
                    },
                },
            ),
        ]:
            write(base / "loop/negative.json", {**loop, "loop": changed})
            run("Loop negative: " + label, ["lint", "negative.json"], base / "loop", 1)
        (HERE / "runtime-receipts.json").write_text(
            json.dumps(RECEIPTS, indent=2) + "\n"
        )
        summary = {
            "cli": str(CLI),
            "version": subprocess.check_output(
                [str(CLI), "--version"], text=True
            ).strip(),
            "cli_sha256": hashlib.sha256(CLI.read_bytes()).hexdigest(),
            "commands": len(RECEIPTS),
            "negative_commands": sum(row["exit"] != 0 for row in RECEIPTS),
            "manifest_kinds": sorted(manifests),
            "memory_record_positive": 1,
            "memory_record_negatives": rejected,
            "actual_vector_result": result,
            "boundary": "CLI scaffolds and source-extracted authored fixtures, local build/lint/query only. No installed release, Registry write, provider request or publication claimed.",
        }
        (HERE / "runtime-summary.json").write_text(json.dumps(summary, indent=2) + "\n")
        print(
            json.dumps(
                {
                    key: summary[key]
                    for key in ["commands", "negative_commands", "manifest_kinds"]
                },
                indent=2,
            )
        )


if __name__ == "__main__":
    main()
