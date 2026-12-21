"""Author schema-backed manifest field catalogs; not a product generator or validator."""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[6]
SCHEMA = json.loads(
    (ROOT / "agentpm/standards/agentpm/1.0.0/manifest.schema.json").read_text()
)
DEFS = SCHEMA["$defs"]
SOURCE = Path("/tmp/agentpm-batch9-c-manifests")
LABELS = {
    "agent": "Agent Package",
    "tool": "Tool",
    "skill": "Skill",
    "knowledge": "Knowledge",
    "memory": "Memory Blueprint",
    "profile": "Instruction Profile",
    "loop": "Loop",
    "template": "Template",
}
FIELDS = {
    "agent": [
        "tools",
        "skills",
        "knowledge",
        "memory",
        "profiles",
        "loop",
        "bindings",
        "examples",
    ],
    "tool": ["entrypoint", "inputs", "outputs", "files", "runtime", "environment"],
    "skill": ["skill", "tools"],
    "knowledge": ["knowledge"],
    "memory": ["memory"],
    "profile": ["profile"],
    "loop": ["loop"],
    "template": ["template"],
}
ROOT_DESCRIPTIONS = {
    "tools": "References to executable Tool packages.",
    "skills": "Declared Skill dependencies.",
    "knowledge": "Knowledge dependency references on an Agent; content metadata on a Knowledge package.",
    "memory": "Memory Blueprint references on an Agent; Blueprint metadata on a Memory package.",
    "profiles": "Instruction Profile dependencies. Singular profile is metadata on its own kind.",
    "loop": "One Loop dependency on an Agent; authored graph metadata on a Loop package.",
    "bindings": "Where the Agent's declared Components participate; does not introduce dependencies.",
    "examples": "Author-supplied title/prompt pairs for representative uses.",
    "entrypoint": "Interpreter command and ordered process arguments; optional working directory, timeout and environment overlays.",
    "inputs": "JSON Schema for the one input JSON value.",
    "outputs": "JSON Schema for the one output JSON value.",
    "files": "Literal package-relative files or directories to include; no globs.",
    "runtime": "Optional interpreter family/minimum version and Python distribution requirements.",
    "environment": "vars declares Tool environment variables: required boolean required, required string description and optional string default. The field is valid on other kinds but has no process-invocation behavior there.",
    "skill": "Instructions entrypoint and supporting resource metadata.",
    "profile": "Role, objectives, communication and optional behavioral constraints.",
    "template": "Scaffold source, variables, generated-workspace dependencies and suggested commands.",
}
FIELD_DESCRIPTIONS = {
    (
        "environment",
        "vars",
    ): "Maps uppercase variable names (letters, digits and underscores, starting with a letter) to environment declarations.",
    (
        "entrypoint",
        "cwd",
    ): "Working directory relative to the installed Tool root. AgentPM uses . when omitted.",
    (
        "entrypoint",
        "timeout_ms",
    ): "Process timeout in milliseconds. AgentPM uses 60000 when omitted; an invocation override takes precedence.",
    (
        "entrypoint",
        "env",
    ): "Fixed environment overlays for the Tool process. AgentPM uses an empty map when omitted.",
    ("runtime", "type"): "Interpreter family; must agree with the entrypoint command.",
    (
        "envVar",
        "required",
    ): "Whether the variable must be present after Tool environment merging. An empty value is still present.",
    ("envVar", "description"): "Purpose of this environment variable.",
    (
        "envVar",
        "default",
    ): "Fallback used only when the variable is absent from the ambient Tool environment.",
    (
        "knowledgeMetadataVariant1",
        "mode",
    ): "Selects document content for direct context loading.",
    (
        "knowledgeMetadataVariant2",
        "mode",
    ): "Selects a prepared vector corpus and its embedding identity.",
    (
        "loopToolFailureRetryPolicy",
        "action",
    ): "Retry a failed Tool invocation within the declared retry bound.",
    (
        "templateMetadata",
        "stack",
    ): "Technology labels describing the generated project.",
    (
        "templateMetadata",
        "dependencies",
    ): "Package requests for the generated workspace.",
    (
        "templateVariable",
        "required",
    ): "Generation must resolve a value, either explicitly supplied or from the default.",
    (
        "templateVariable",
        "default",
    ): "Generation-time fallback; an explicit supplied value overrides it.",
    (
        "templateDependencyGroup",
        "agents",
    ): "Agent Package roots requested for the generated workspace.",
}
GUIDES = {
    "agent": "start/build-an-agent-package",
    "tool": "components/tools/author",
    "skill": "components/skills",
    "knowledge": "components/knowledge",
    "memory": "components/memory",
    "profile": "components/profiles",
    "loop": "components/loops/author",
    "template": "templates/author",
}
NOTES = {
    "agent": "Dependencies declare membership; bindings determine where those Components participate. Global and active-phase bindings combine additively, including Skill-inherited Tools; they do not invoke capabilities or override Loop restrictions. Phase bindings require a Loop declaration and phase names from its selected release.",
    "tool": "`environment` is shown here because its invocation behavior applies to Tools, even though the field is valid on other kinds. See [Tool execution](tool-execution) for process I/O, interpreter selection and environment precedence.",
    "skill": "`SKILL.md` is a conventional instructions filename, not a required basename. Binding a Skill does not execute its supporting scripts or bypass Loop access rules.",
    "knowledge": "Context mode packages documents; vector mode packages a prepared corpus and its embedding identity. See [Knowledge formats](knowledge-formats) for payloads and build-derived counts, hashes and index metadata.",
    "memory": "Space and operation references must agree with the declared Blueprint. A record type has its own contract version, separate from the package version; [Memory contracts](memory-contracts) defines its runtime envelope and generated schemas.",
    "profile": "An Instruction Profile provides behavioral guidance. Its constraints do not grant capabilities, change Loop transitions or create a sandbox.",
    "loop": "Outcomes and transitions determine execution; array order does not. Omitting outcomes supplies complete, while an explicit list replaces it. See [Loop contract](loop-contract) for graph validity, access, checkpoints and error handling.",
    "template": "A Template describes an editable project to scaffold. Variables are non-secret generation inputs; explicit values override defaults, and unresolved required variables fail generation. Entrypoints suggest commands rather than running them automatically.",
}


def clean(value):
    return (
        str(value)
        .replace("|", "\\|")
        .replace("\n", " ")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
    )


def shape(node):
    if "$ref" in node:
        return node["$ref"].split("/")[-1]
    if "const" in node:
        return json.dumps(node["const"])
    if "enum" in node:
        return " / ".join(map(str, node["enum"]))
    if "oneOf" in node or "anyOf" in node:
        return " or ".join(shape(n) for n in node.get("oneOf", node.get("anyOf", [])))
    result = node.get("type", "JSON value")
    if result == "object" and isinstance(node.get("additionalProperties"), dict):
        return "map of " + shape(node["additionalProperties"])
    if result == "array":
        return "array of " + shape(node.get("items", {}))
    return str(result)


def constraints(node):
    bits = []
    for key in [
        "minLength",
        "maxLength",
        "minimum",
        "maximum",
        "minItems",
        "maxItems",
        "minProperties",
        "maxProperties",
        "uniqueItems",
        "format",
    ]:
        if key in node:
            bits.append(f"{key}: `{clean(json.dumps(node[key], ensure_ascii=False))}`")
    if "pattern" in node:
        bits.append("Must match the pattern in the normative schema.")
    if node.get("additionalProperties") is False:
        bits.append("Unknown properties rejected.")
    return " ".join(bits)


def table(node, prefix="", context=""):
    result = [
        "| Field | Type / accepted values | Required / default | Meaning and constraints |",
        "|---|---|---|---|",
    ]
    for key, value in node.get("properties", {}).items():
        status = "Required" if key in node.get("required", []) else "Optional"
        if "default" in value:
            status += (
                "; schema annotation: `" + clean(json.dumps(value["default"])) + "`"
            )
        meaning = (
            value.get(
                "description",
                FIELD_DESCRIPTIONS.get((context, key), ROOT_DESCRIPTIONS.get(key, "")),
            ).replace("{{ variable_name }}", "`{{ variable_name }}`")
            + " "
            + constraints(value)
        )
        result.append(
            f"| `{prefix}{key}` | {clean(shape(value))} | {status} | {clean(meaning).strip() or 'No additional constraints.'} |"
        )
    return "\n".join(result)


def refs(node):
    if isinstance(node, dict):
        if "$ref" in node:
            yield node["$ref"].split("/")[-1]
        for child in node.values():
            yield from refs(child)
    elif isinstance(node, list):
        for child in node:
            yield from refs(child)


def catalog(nodes):
    pending = list(dict.fromkeys(ref for node in nodes for ref in refs(node)))
    found = []
    for name in pending:
        if name in found:
            continue
        found.append(name)
        pending.extend(ref for ref in refs(DEFS[name]) if ref not in pending)
    output = []
    for name in found:
        node = DEFS[name]
        output += [f"#### {name}", "", node.get("description", ""), ""]
        if "properties" in node:
            output += [table(node, context=name), ""]
        elif isinstance(node.get("additionalProperties"), dict):
            output += [
                "Map values: `"
                + clean(shape(node["additionalProperties"]))
                + "`. "
                + constraints(node),
                "",
            ]
        else:
            output += [
                "Accepted shape: `" + clean(shape(node)) + "`. " + constraints(node),
                "",
            ]
        if "oneOf" in node and any("properties" in n for n in node["oneOf"]):
            for index, variant in enumerate(node["oneOf"], 1):
                output += [
                    f"**Variant {index}**",
                    "",
                    (
                        table(
                            {
                                **variant,
                                "required": list(
                                    set(node.get("required", []))
                                    | set(variant.get("required", []))
                                ),
                            },
                            context=f"{name}Variant{index}",
                        )
                        if "properties" in variant
                        else "Accepted shape: `"
                        + clean(shape(variant))
                        + "`. "
                        + constraints(variant)
                    ),
                    "",
                ]
        if name == "knowledgeMetadata":
            output += [
                'For `mode: "vector"`, `corpus` and `embedding` are required. The corpus must supply `chunks_path` and `sources_path`; the embedding must supply `id`, `provider`, `model`, `dimensions`, `metric`, `normalized` and `vectors_path`. Counts and hashes are build-derived. Context mode does not require those vector fields.',
                "",
            ]
        for key in ["allOf", "if", "then", "not"]:
            if key in node:
                output += [
                    f"Conditional constraint (`{key}`):",
                    "",
                    "```json\n" + json.dumps(node[key], indent=2) + "\n```",
                    "",
                ]
    return "\n".join(output), found


def main():
    content = """---
title: "Manifest"
description: "Shared and kind-specific agent.json fields, minimal examples and APDS 1.0.0 constraints."
scaffold: false
---

# Manifest

`agent.json` defines one versioned package. Use this reference to look up its shared fields, then choose a kind to see that kind's fields and a small complete manifest. For a step-by-step composition, see [Build an Agent Package](/docs/v0.2/start/build-an-agent-package).

The [APDS 1.0.0 manifest JSON Schema](https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json) is the versioned schema for this reference. Use that URL as your editor's `$schema`; the required `standard` declaration still selects the definition contract.

## What is agent.json?

The manifest records identity, purpose and kind-specific declarations. An **Agent Package** composes dependencies; the six **Component** kinds define reusable parts; a **Template** describes a scaffold. The local `name` is not a namespaced Registry reference.

## Why it’s important

The CLI and Registry use the declaration for validation, packaging, dependency selection and package presentation. Runtime configuration, credentials and live Memory records are separate from the published definition.

## The schema (high level)

The five required root fields are `standard`, `kind`, `name`, `version` and `description`. All other fields are optional or required only for particular kinds. Unknown root properties are rejected. A field listed for one kind is not automatically valid on another.

### Shared fields

| Field | Type | Required / default | Meaning and constraints |
|---|---|---|---|
| `standard` | object | Required | Exactly `{ "id": "agentpm", "version": "1.0.0" }` for this contract. No extra properties. |
| `kind` | string | Required | `agent`, `tool`, `skill`, `knowledge`, `memory`, `profile`, `loop` or `template`. |
| `name` | string | Required | Local lowercase name: starts with a letter, then letters/digits/hyphens; 1–64 characters. No namespace or version suffix. |
| `version` | string | Required | Full `major.minor.patch`; optional SemVer prerelease/build suffix. |
| `description` | string | Required | Nonblank package purpose; whitespace alone is invalid. |
| `$schema` | URI string | Optional | Version-pinned editor schema hint; does not choose the validation standard. |
| `readme` | nonempty string | Optional | Packaged README path. If declared, its content must be present when packaging. |
| `license` | object | Optional | Optional nonempty `spdx` expression and/or package-relative `file`. Unknown properties rejected. |

### Package references

Dependency fields accept a string such as `"@example/review@1.2.3"` or an object `{ "name": "@example/review", "version": "1.2.3" }`. These are illustrative identities. A two-component version such as `1.2` selects that major/minor line; omitting the version leaves it unconstrained. Namespaced names use lowercase letters, digits and hyphens. APDS manifest references do not accept `latest`, `*`, caret, tilde or comparison ranges, even though some CLI arguments support additional selectors. Bindings use versionless `@namespace/name` identities.

## Declaring the standard

`standard` chooses the definition contract; `$schema` helps editors. AgentPM validates the supported contract offline and does not download an arbitrary `$schema` URL. The optional editor hint cannot supply a missing standard or override an unsupported one.

```json title="Standard and editor schema (root excerpt)"
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": { "id": "agentpm", "version": "1.0.0" }
}
```

See [APDS](apds) for schema/semantic precedence and standalone, resolved and packaged evaluation. Ordinary `agentpm lint` checks standalone authoring; `--strict` also rejects warnings. [Legacy local inspection](cli/lint#older-local-manifests) does not authorize publishing an undeclared definition.

## Design notes

Paths refer to the containing package and must remain inside it, including after resolving links. `bindings.consumer_context.file` belongs to the consuming project instead. Tool `files` entries are literal paths rather than globs. Declared content must exist when it is packaged.

Knowledge content counts/hashes/index metadata and Memory contracts are build outputs. Author source declarations and referenced files, then use the [Knowledge](cli/knowledge) or [Memory](cli/memory) builder; keep credentials, installed environments and live records out of the artifact.

The tables below distinguish required fields from optional fields and schema default annotations. An annotation is not a promise that validation inserts a value. Kind-specific semantic constraints apply alongside the tables; the [normative schema](https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json) and [semantic rules](/standards/agentpm/1.0.0#1-scope-roles-and-normative-language) remain authoritative.

## Versioning & stability

The package's `version`, the `standard.version` and a Memory record type's version have different roles. Published APDS versions are immutable; use [the versioned standard](/standards/agentpm/1.0.0) for exact rules. Historical published manifests retain their original bytes. See [Install](cli/install) for consumer compatibility and [Lint](cli/lint) for editable local migration.

"""
    coverage = {}
    for kind, label in LABELS.items():
        data = json.loads((SOURCE / kind / "agent.json").read_text())
        if kind == "agent":
            data = {
                k: data[k]
                for k in [
                    "$schema",
                    "standard",
                    "kind",
                    "name",
                    "version",
                    "description",
                ]
            }
        if kind == "loop":
            data["loop"] = {
                "entry_phase": "review",
                "phases": [
                    {"id": "review", "objective": "Review the supplied evidence."}
                ],
                "transitions": [{"from": "review", "on": "complete", "to": "$end"}],
            }
        if kind == "template":
            data["template"].pop("variables", None)
        (SOURCE / kind / "reference.json").write_text(json.dumps(data, indent=2) + "\n")
        required = next(
            v.get("required", [])
            for v in SCHEMA["oneOf"]
            if v["properties"]["kind"]["const"] == kind
        )
        root_fields = {
            "properties": {k: SCHEMA["properties"][k] for k in FIELDS[kind]},
            "required": required,
        }
        # Disambiguate the three root union fields by their containing package kind.
        if kind == "agent":
            for key in ["knowledge", "memory"]:
                root_fields["properties"][key] = SCHEMA["properties"][key]["oneOf"][0]
            root_fields["properties"]["loop"] = {"$ref": "#/$defs/packageRef"}
        for key in ["knowledge", "memory", "loop"]:
            if kind == key:
                root_fields["properties"][key] = {"$ref": f"#/$defs/{key}Metadata"}
        detail, definitions = catalog(list(root_fields["properties"].values()))
        # Inline Tool entrypoint/environment fields are not named schema definitions.
        if kind == "tool":
            detail = (
                "#### entrypoint\n\n"
                + table(SCHEMA["properties"]["entrypoint"], context="entrypoint")
                + "\n\n"
                + detail
            )
        if kind == "tool":
            detail = (
                "#### environment\n\n"
                + table(SCHEMA["properties"]["environment"], context="environment")
                + "\n\n"
                + detail
            )
        content += (
            f"## {label} (`{kind}`)\n\n{NOTES[kind]}\n\n" + table(root_fields) + "\n\n"
        )
        content += f'### Minimal {label} manifest\n\nThis complete definition assumes its declared supporting files exist. It is not a complete project scaffold.\n\n```json title="Minimal {label} agent.json"\n{json.dumps(data, indent=2)}\n```\n\n'
        content += f"For a complete authored project, see the [{label} guide](/docs/v0.2/{GUIDES[kind]}).\n\n"
        if detail:
            content += f"### {label} field definitions\n\n:::details[{label} nested field definitions]\n\n{detail}\n\n:::\n\n"
        coverage[kind] = {"root_fields": FIELDS[kind], "definitions": definitions}
    sys.path.insert(0, str(ROOT / "agentpm-api"))
    from app.docs.edition_compiler import heading_index

    targets = {}
    current = None
    for heading in heading_index(content, "reference/manifest.mdx"):
        if heading["level"] == 2 and (
            match := re.search(
                r"\((agent|tool|skill|knowledge|memory|profile|loop|template)\)$",
                heading["text"],
            )
        ):
            current = match[1]
            targets[current] = {}
        if heading["level"] == 4 and current:
            targets[current][heading["text"]] = heading["id"]
    output = []
    current = None
    fenced = False
    for line in content.splitlines():
        if line.startswith("```"):
            fenced = not fenced
        if line.startswith("## ") and (match := re.search(r"\(`([^`]+)`\)$", line)):
            current = match[1]
        if current and not fenced and not line.startswith("#"):
            mapping = targets[current]
            if line.startswith("|"):
                parts = line.split("|")
                if len(parts) >= 4:
                    field = parts[1].strip().strip("`")
                    cell = parts[2]
                    if (
                        current == "tool"
                        and field in {"entrypoint", "environment"}
                        and field in mapping
                    ):
                        cell = f" [object](#{mapping[field]}) "
                    else:
                        for name in sorted(mapping, key=len, reverse=True):
                            cell = re.sub(
                                r"(?<![\w])" + re.escape(name) + r"(?![\w])",
                                f"[{name}](#{mapping[name]})",
                                cell,
                            )
                    parts[2] = cell
                    line = "|".join(parts)
            elif line.startswith(("Map values:", "Accepted shape:")):
                line = line.replace("`", "")
                for name in sorted(mapping, key=len, reverse=True):
                    line = re.sub(
                        r"(?<![\w])" + re.escape(name) + r"(?![\w])",
                        f"[{name}](#{mapping[name]})",
                        line,
                    )
        output.append(line)
    content = "\n".join(output) + "\n"
    (ROOT / "agentpm-api/docs/v0.2/reference/manifest.mdx").write_text(content)
    (Path(__file__).parent / "schema-field-coverage.json").write_text(
        json.dumps(coverage, indent=2) + "\n"
    )


if __name__ == "__main__":
    main()
