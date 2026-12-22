"""Render schema-owned lookup tables; prose remains owned by the MDX author."""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[5]
SCHEMA = json.loads((ROOT / "schemas/agentpm.harness.schema.json").read_text())
DEFS = SCHEMA["$defs"]
GROUPS = [
    ("Complete Version-1 Reference", None),
    ("Model And Provider Config", "modelConfig"),
    ("Provider registries", "providersConfig"),
    ("Implementation Descriptors", "implementationEntry"),
    ("Process implementation", "processImplementation"),
    ("Host implementation", "hostImplementation"),
    ("Restart policy", "restartPolicy"),
    ("Runtime Limits", "runtimeConfig"),
    ("Limit fields", "runtimeLimits"),
    ("Hooks", "hooksConfig"),
    ("Hook binding", "hookBinding"),
    ("Knowledge", "knowledgeConfig"),
    ("Package runtime mapping", "packageRuntimeMapping"),
    ("Embedding match", "embeddingMatch"),
    ("Embedding identity", "embeddingMatchKey"),
    ("Memory", "memoryConfig"),
    ("Local Memory", "memoryLocalConfig"),
    ("Semantic Memory", "memorySemanticConfig"),
    ("Write review", "memoryWriteReviewConfig"),
    ("MCP", "mcpConfig"),
    ("Stdio import", "mcpStdioImport"),
    ("HTTP import", "mcpHttpImport"),
    ("Import scope", "mcpScope"),
    ("HTTP header value", "mcpHeaderValue"),
    ("MCP exports", "mcpExports"),
    ("Approvals", "approvalsConfig"),
    ("Approval controller", "approvalsController"),
    ("Trace And Branding", "traceConfig"),
    ("UI", "uiConfig"),
    ("Branding", "brandingConfig"),
]
RUNTIME = {
    "state_dir": '".agentpm-state"',
    "models": "{}",
    "embeddings": "{}",
    "scopes": "{}",
    "implementations": "{}",
    "bindings": "[]",
    "runtimes": "{}",
    "packages": "{}",
    "embedding_matches": "[]",
    "imports": "{}",
    "headers": "{}",
    "subtitle": "null",
    "accent": "null",
    "options": "null (omitted only)",
}
MEANINGS = {
    "modelConfig": "Select the built-in provider `openai`, `anthropic`, or `ollama`, or an ID in `providers.models`. Built-in IDs cannot be redefined. Model IDs are open strings. `options` is open provider JSON; keep secrets out of it. When omitted it deserializes to null, although an explicitly authored value must be an object.",
    "providersConfig": "Each map value is an implementation entry. Model and embedding registries have separate roles; registering a model does not register an embedder.",
    "implementationEntry": "Registry values wrap exactly one `implementation`: choose the process or host variant below. This wrapper also applies to Hook implementations, Knowledge/Memory runtimes and the approval controller.",
    "processImplementation": "A persistent child speaks `agentpm-service` over stdin/stdout. `command` is an executable, `args` are literal arguments, and `cwd` defaults to the workspace root. Explicit cwd must exist and remain inside that root after resolving symlinks. `env` lists environment names to project, not inline secret values. The implementation is an executable integration, not an OS sandbox.",
    "hostImplementation": "A connected machine/SDK client must register and answer this role and registry ID. No process command, env or restart settings are accepted.",
    "restartPolicy": "Restart budget is cumulative for a service lifetime. A failed in-flight request is not replayed after restarting; backoff is in milliseconds.",
    "runtimeConfig": "Relative state paths resolve from the discovered workspace root. State is separate from installed packages. Absolute state paths are accepted; relative paths must stay within the workspace, and parent traversal is rejected.",
    "runtimeLimits": "`max_steps` tightens an installed Loop ceiling: the smaller of Loop and Harness values wins. The other limits and repair budgets are consumer runtime settings; they are not Loop-authored fields.",
    "hooksConfig": "Bindings execute against registered implementations. Undefined IDs fail configuration validation. Bindings are ordered; a Hook may narrow authorized work, never expand package permissions.",
    "hookBinding": "All eight supported Hook names are listed below. `closed` fails the operation when the implementation fails; `continue` permits execution after an implementation failure. An explicit policy rejection still rejects work.",
    "knowledgeConfig": "An explicit package mapping selects that runtime without fallback. The provider must attest the exact installed package/version/corpus and supported retrieval features; Harness does not provision, upload or synchronize the external index.",
    "packageRuntimeMapping": "The map key is a bare package identity, not a versioned selector. `runtime` must name an entry in the corresponding Knowledge or Memory runtime registry.",
    "embeddingMatch": "`embedding_provider` must exist in `providers.embeddings`. Matching uses the complete four-field tuple, not model name alone. Duplicate tuples are rejected as ambiguous.",
    "embeddingMatchKey": "All four fields are required, including `normalized: false` when applicable. The tuple selects an embedding provider; it does not rebuild packaged vectors.",
    "memoryConfig": "Unmapped Memory uses local SQLite under `runtime.state_dir/memory.sqlite3`. Explicit external mappings never fall back silently. External providers must advertise compatible Blueprint capabilities; Harness does not create databases, migrations or indexes.",
    "memoryLocalConfig": "Omit `semantic` when no local semantic Memory embedding path is configured.",
    "memorySemanticConfig": "The embedding provider must be registered. The configured model and positive dimensions define local semantic Memory embedding realization.",
    "memoryWriteReviewConfig": "Review points are a nonempty unique list. Omission disables model write review; it does not implicitly select either point. At terminal transitions run_end takes precedence when both points are configured. Review does not grant write permissions beyond the Memory Blueprint and current phase.",
    "mcpConfig": "Imports speak MCP directly; exports use Agent-authored outward surfaces. Imports require explicit global or phase scope.",
    "mcpStdioImport": "Same command/cwd/env/timeout/restart rules as process implementations, but the child speaks MCP JSON-RPC, not agentpm-service. Omitted tools selects all discovered tools; an empty list selects none.",
    "mcpHttpImport": "Use an absolute HTTP(S) endpoint. Headers select exactly one literal value or environment reference. HTTP has a fixed 120000 ms client timeout; process timeout/restart properties are not accepted on this variant.",
    "mcpScope": "Choose exactly one variant. Global has only mode. Phases requires a nonempty unique list of real installed Loop phase IDs; unknown phases produce a preflight warning and are ignored there.",
    "mcpHeaderValue": "Choose exactly one variant per header. Use env for credentials; unset referenced credentials make the import unavailable.",
    "mcpExports": "Exports are enabled by default, bound to loopback by default, and owned by the Session. Calls overlapping a Run are not automatically part of that Run. Machine/TUI Sessions retain exports until close; headless exports last for the invocation and final state is included in its report.",
    "approvalsConfig": "Without a controller, interactive approval uses the TUI; unattended approval can end with approval_required. `timeout_ms`, when set, overrides the controller implementation request timeout; omission uses that timeout (120000 ms by default), not 300000 ms.",
    "approvalsController": "Exactly one implementation descriptor. The registry ID on the wire is controller and the role is approval.",
    "traceConfig": "Trace level filters persisted detail; content policy also applies to machine results/events. Host-service requests bypass redaction so providers receive executable data. Full content can include prompts, outputs and Memory content.",
    "uiConfig": "Branding affects the TUI only; there is no arbitrary layout, theme or plugin scripting contract.",
    "brandingConfig": "A null subtitle/accent clears the optional value. Accent accepts a six-digit hexadecimal color.",
}


def shape(v):
    if "$ref" in v:
        key = v["$ref"].split("/")[-1]
        title = next((title for title, ref in GROUPS if ref == key), None)
        if key in [
            "identifier",
            "loopPhaseId",
            "packageIdentity",
            "envName",
            "safeRelativePath",
        ]:
            title = "Shared scalar types"
        if key == "implementation":
            title = "Implementation Descriptors"
        if key == "mcpImport":
            title = "MCP"
        return (
            "[" + key + "](#" + title.lower().replace(" ", "-") + ")"
            if title
            else "`" + key + "`"
        )
    if "const" in v:
        return "`" + json.dumps(v["const"]) + "`"
    if "enum" in v:
        return ", ".join("`" + json.dumps(x) + "`" for x in v["enum"])
    t = v.get("type", "JSON")
    if t == "array":
        return "array of " + shape(v["items"])
    if t == "object" and isinstance(v.get("additionalProperties"), dict):
        return "map of " + shape(v["additionalProperties"])
    return " / ".join(t) if isinstance(t, list) else t


def tables():
    out = []
    for title, key in GROUPS:
        out += [
            "## " + title,
            "",
            MEANINGS.get(
                key,
                "All sections except `version` are optional. Required nested fields apply when their parent object is present.",
            ),
            "",
        ]
        obj = DEFS[key] if key else SCHEMA
        for index, variant in enumerate(obj.get("oneOf", [obj])):
            if "oneOf" in obj:
                out += ["Variant " + str(index + 1) + ":", ""]
            out += [
                "| Field | Type / accepted values | Required / default | Constraints |",
                "|---|---|---|---|",
            ]
            for name, v in variant.get("properties", {}).items():
                req = "required" if name in variant.get("required", []) else "optional"
                if "default" in v:
                    req += "; schema/runtime `" + json.dumps(v["default"]) + "`"
                elif name in RUNTIME:
                    req += "; runtime `" + RUNTIME[name] + "`"
                constraints = []
                for prop in [
                    "minimum",
                    "minLength",
                    "minItems",
                    "uniqueItems",
                    "pattern",
                    "format",
                ]:
                    if prop in v:
                        constraints.append(
                            prop + ": `" + str(v[prop]).replace("|", "&#124;") + "`"
                        )
                if "propertyNames" in v:
                    constraints.append("keys: " + shape(v["propertyNames"]))
                out += [
                    "| `"
                    + name
                    + "` | "
                    + shape(v)
                    + " | "
                    + req
                    + " | "
                    + ("; ".join(constraints) or "—")
                    + " |"
                ]
            out += [""]
    return "\n".join(out)


if __name__ == "__main__":
    print(tables())
