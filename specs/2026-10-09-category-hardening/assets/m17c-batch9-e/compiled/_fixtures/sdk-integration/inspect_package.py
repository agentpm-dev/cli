"""Inspect installed definitions without executing their capabilities."""

import json
from pathlib import Path
from typing import Any

from agentpm import (
    load,
    load_agent,
    load_knowledge,
    load_loop,
    load_memory,
    load_memory_contract,
    load_profile,
    load_skill,
)

agent = load_agent("@zack/devwork-copilot@0.1.11")


def spec(reference):
    """Keep the exact version selected by this Agent Package's lock graph."""
    return f'{reference["name"]}@{reference["version"]}'


output: dict[str, Any] = {
    "tools": [],
    "skills": [],
    "knowledge": [],
    "memory": [],
    "profiles": [],
}
for ref in agent["resolvedTools"]:
    if not ref["manifestPath"]:
        raise RuntimeError(f"Not installed: {spec(ref)}")
    manifest = json.loads(Path(ref["manifestPath"]).read_text(encoding="utf-8"))
    item = {"ref": spec(ref), "inputs": list(manifest["inputs"]["properties"])}
    try:
        tool = load(spec(ref), with_meta=True)
        item["callable"] = callable(tool["func"])
    except ValueError as error:
        # Required Tool credentials are checked even when requesting metadata.
        item["loadError"] = str(error)
    output["tools"].append(item)

for ref in agent["resolvedSkills"]:
    skill = load_skill(spec(ref))
    output["skills"].append(
        {
            "ref": spec(ref),
            "instructions": next(
                (
                    line
                    for line in skill["entrypointContent"].splitlines()
                    if line.startswith("# ")
                ),
                None,
            ),
            "references": skill["references"],
            "inheritedTools": [spec(tool) for tool in skill["resolvedTools"]],
        }
    )

for ref in agent["resolvedKnowledge"]:
    data = load_knowledge(spec(ref))
    output["knowledge"].append(
        {
            "ref": spec(ref),
            "mode": data["knowledge"]["mode"],
            "chunks": str(Path(data["chunksPath"]).relative_to(data["root"]))
            if data["chunksPath"]
            else None,
            "contextDocuments": len(data["documentPaths"]),
        }
    )

for ref in agent["resolvedMemory"]:
    data = load_memory(spec(ref))
    first = next(iter(data["contracts"]), None)
    schema = (
        load_memory_contract(
            data, space=first["space"], record_type=first["recordType"]
        )
        if first
        else None
    )
    output["memory"].append(
        {
            "ref": spec(ref),
            "spaces": list(data["memory"]["spaces"]),
            "contracts": len(data["contracts"]),
            "schemaType": schema.get("type") if schema else None,
        }
    )

for ref in agent["resolvedProfiles"]:
    data = load_profile(spec(ref))
    output["profiles"].append(
        {
            "ref": spec(ref),
            "role": data["profile"].get("identity", {}).get("role"),
        }
    )

ref = agent["resolvedLoop"]
loop = load_loop(spec(ref)) if ref else None
output["loop"] = (
    {
        "ref": spec(ref),
        "entryPhase": loop["loop"]["entry_phase"],
        "phases": [phase["id"] for phase in loop["loop"]["phases"]],
    }
    if loop
    else None
)
print(json.dumps(output, indent=2))
