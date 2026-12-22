# Python SDK API

The `agentpm` SDK loads installed Tools and definitions. Tool callables execute through the AgentPM CLI; definition loaders inspect installed files and resolved references. Loading an Agent Package does not start a Run.

## Package and compatibility

Use **Python 3.11 or later**. The SDK includes type information. Install it with `python -m pip install agentpm`.

Before loading a package, install it with [agentpm install](/docs/v0.2/reference/cli/install). Tool calls require **AgentPM CLI 0.1.43 or later**, available as `agentpm` on `PATH`. Set `AGENTPM` to use a different executable.

Import loader functions from `agentpm` and result types from `agentpm.types`. For a complete application, see [Use the Python SDK](/docs/v0.2/run/python). [SDK package discovery](/docs/v0.2/reference/sdk/discovery) explains how installed packages are found, and [Harness SDK API](/docs/v0.2/reference/sdk/harness) covers executing Agent Packages through Harness.

## Functions

### load

Resolve an installed Tool and construct a JSON callable. `with_meta` includes metadata; it still performs required-environment checks.

```python
@overload
def load(spec: str, with_meta: Literal[True], timeout: float | None = ...,
         tool_dir_override: str | None = ..., env: dict[str, str] | None = ...) -> LoadedWithMeta: ...
@overload
def load(spec: str, with_meta: Literal[False] = ..., timeout: float | None = ...,
         tool_dir_override: str | None = ..., env: dict[str, str] | None = ...) -> ToolFunc: ...
def load(spec: str, with_meta: bool = False, timeout: float | None = None,
         tool_dir_override: str | None = None,
         env: dict[str, str] | None = None) -> ToolFunc | LoadedWithMeta: ...
```

#### Parameters

| Parameter           | Type                         | Required / default                 | Meaning and constraints                                                                                       |
| ------------------- | ---------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `spec`              | `str`                        | Required                           | Installed Tool identity and explicit selector; see [Discovery](/docs/v0.2/reference/sdk/discovery#selectors). |
| `with_meta`         | `bool`                       | `False`                            | Return callable plus metadata.                                                                                |
| `timeout`           | `float &#124; None`          | Manifest timeout, else 120 seconds | Positive finite seconds; converted to CLI milliseconds; checked when invoking.                                |
| `tool_dir_override` | `str &#124; None`            | `None`                             | First search base, containing package/version directories.                                                    |
| `env`               | `dict[str, str] &#124; None` | `None`                             | Caller environment overrides; see [Environment and invocation](#environment-and-invocation).                  |

#### Returns

| Value                       | Type                              | Meaning                                                                        |
| --------------------------- | --------------------------------- | ------------------------------------------------------------------------------ |
| Default (`with_meta=False`) | [ToolFunc](#toolfunc)             | Synchronous callable: [JsonValue](#jsonvalue) → [JsonValue](#jsonvalue).       |
| `with_meta=True`            | [LoadedWithMeta](#loadedwithmeta) | Dictionary containing `func` and `meta`.                                       |
| `func`                      | [ToolFunc](#toolfunc)             | Invokes the Tool and returns its JSON output.                                  |
| `meta`                      | [ToolMeta](#toolmeta)             | Name, version, description, input/output schemas and environment declarations. |

Metadata describes schemas; it is not an invocation result. Neither SDK copies `runtime` into this metadata result.

#### Errors

Discovery failures; missing `entrypoint.command`; missing required environment variables; JSON/file read errors. Invocation failures are described [below](#shared-errors). `load` is Tool-only: use the matching definition loader for other kinds.

#### Example

Short example (requires installed `@zack/json-transform@0.1.2`; output has `ok: true` and `result: {"name":"Ada"}`):

```python
from agentpm import load
loaded = load("@zack/json-transform@0.1.2", with_meta=True, timeout=5)
print(loaded["func"]({"input": {"name": "Ada"}, "operations": []}))
```

### load_agent

Read an installed Agent Package and its exact lock-root composition.

```python
def load_agent(
    spec: str,
    *,
    agent_dir_override: str | None = None,
    skill_dir_override: str | None = None,
    tool_dir_override: str | None = None,
    knowledge_dir_override: str | None = None,
    memory_dir_override: str | None = None,
    profile_dir_override: str | None = None,
    loop_dir_override: str | None = None,
    lockfile_override: str | None = None,
) -> LoadedAgent: ...
```

#### Parameters

| Parameter                | Type              | Required / default     | Meaning and constraints                                                                            |
| ------------------------ | ----------------- | ---------------------- | -------------------------------------------------------------------------------------------------- |
| `spec`                   | `str`             | Required               | Installed `agent` identity and explicit selector.                                                  |
| `agent_dir_override`     | `str &#124; None` | `None`                 | First agent search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides).     |
| `skill_dir_override`     | `str &#124; None` | `None`                 | First skill search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides).     |
| `tool_dir_override`      | `str &#124; None` | `None`                 | First tool search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides).      |
| `knowledge_dir_override` | `str &#124; None` | `None`                 | First knowledge search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides). |
| `memory_dir_override`    | `str &#124; None` | `None`                 | First memory search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides).    |
| `profile_dir_override`   | `str &#124; None` | `None`                 | First profile search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides).   |
| `loop_dir_override`      | `str &#124; None` | `None`                 | First loop search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides).      |
| `lockfile_override`      | `str &#124; None` | Workspace `agent.lock` | Explicit lock file path; relative paths resolve from the current working directory.                |

#### Returns

| Value               | Type                                                          | Meaning                                                                              |
| ------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Result              | [LoadedAgent](#loadedagent)                                   | Returned synchronously.                                                              |
| `manifest`          | [AgentMeta](#agentmeta)                                       | Installed Agent Package definition.                                                  |
| `resolvedTools`     | [list[ResolvedAgentToolRef]](#resolvedagenttoolref)           | Exact lock-resolved Tool references.                                                 |
| `resolvedSkills`    | [list[ResolvedAgentSkillRef]](#resolvedagentskillref)         | Exact lock-resolved Skill references.                                                |
| `resolvedKnowledge` | [list[ResolvedAgentKnowledgeRef]](#resolvedagentknowledgeref) | Exact lock-resolved Knowledge references.                                            |
| `resolvedMemory`    | [list[ResolvedAgentMemoryRef]](#resolvedagentmemoryref)       | Exact lock-resolved Memory references.                                               |
| `resolvedProfiles`  | [list[ResolvedAgentProfileRef]](#resolvedagentprofileref)     | Exact lock-resolved Instruction Profile references.                                  |
| `resolvedLoop`      | [ResolvedAgentLoopRef](#resolvedagentloopref) or `None`       | Locked Loop reference, or `None` when none is selected.                              |
| `reserved`          | [ReservedReferences](#reservedreferences)                     | Historical Knowledge/Memory/Profile declarations, separate from resolved references. |

The matching `agent:name@version` lock root is required. Missing dependency payloads produce `None` for reference `root` and `manifestPath`; loading does not install them. `reserved` is not an execution plan.

#### Errors

Missing lock or Agent Package root; unsupported/malformed lock; malformed installed dependency metadata. Shared [error classes](#shared-errors) apply.

#### Example

Short inspection example (requires the exact installed definition and, for Agent Package/Skill, its lock):

```python
from agentpm import load_agent
agent = load_agent("@zack/devwork-copilot@0.1.11")
print(agent["resolvedTools"])
```

### load_skill

Read Skill instructions and resolve its inherited Tools.

```python
def load_skill(
    spec: str,
    *,
    skill_dir_override: str | None = None,
    tool_dir_override: str | None = None,
    lockfile_override: str | None = None,
) -> LoadedSkill: ...
```

#### Parameters

| Parameter            | Type              | Required / default     | Meaning and constraints                                                                        |
| -------------------- | ----------------- | ---------------------- | ---------------------------------------------------------------------------------------------- |
| `spec`               | `str`             | Required               | Installed `skill` identity and explicit selector.                                              |
| `skill_dir_override` | `str &#124; None` | `None`                 | First skill search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides). |
| `tool_dir_override`  | `str &#124; None` | `None`                 | First tool search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides).  |
| `lockfile_override`  | `str &#124; None` | Workspace `agent.lock` | Explicit lock file path; relative paths resolve from the current working directory.            |

#### Returns

| Value               | Type                                                | Meaning                                                                        |
| ------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------ |
| Result              | [LoadedSkill](#loadedskill)                         | Returned synchronously.                                                        |
| `entrypointPath`    | `str`                                               | Absolute path of the Skill instruction file.                                   |
| `entrypointContent` | `str`                                               | UTF-8 text read from the Skill instruction file.                               |
| `references`        | `list[str]`                                         | Declared relative reference-file paths.                                        |
| `scripts`           | `list[str]`                                         | Declared relative script-file paths; scripts are not run.                      |
| `resolvedTools`     | [list[ResolvedAgentToolRef]](#resolvedagenttoolref) | Inherited [Tool references](#resolvedagenttoolref), resolved through the lock. |

Uses the Skill lock root when present, otherwise resolves declared Tools against lock packages. Missing or ambiguous dependency matches fail.

#### Errors

Missing lock, missing/ambiguous locked Tool dependency, unreadable Skill entrypoint, malformed lock or manifest. Shared [error classes](#shared-errors) apply.

#### Example

Short inspection example (requires the exact installed definition and, for Agent Package/Skill, its lock):

```python
from agentpm import load_skill
skill = load_skill("@zack/issue-triage-playbook@0.1.1")
print(skill["entrypointContent"])
```

### load_knowledge

Inspect context or vector Knowledge metadata and derived file paths.

```python
def load_knowledge(
    spec: str,
    *,
    knowledge_dir_override: str | None = None,
) -> LoadedKnowledge: ...
```

#### Parameters

| Parameter                | Type              | Required / default | Meaning and constraints                                                                            |
| ------------------------ | ----------------- | ------------------ | -------------------------------------------------------------------------------------------------- |
| `spec`                   | `str`             | Required           | Installed `knowledge` identity and explicit selector.                                              |
| `knowledge_dir_override` | `str &#124; None` | `None`             | First knowledge search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides). |

#### Returns

| Value            | Type                                    | Meaning                                                              |
| ---------------- | --------------------------------------- | -------------------------------------------------------------------- |
| Result           | [LoadedKnowledge](#loadedknowledge)     | Returned synchronously.                                              |
| `knowledge`      | [KnowledgeMetadata](#knowledgemetadata) | Context/vector definition and declared retrieval metadata.           |
| `documentPaths`  | `list[str]`                             | Absolute paths derived from declared document entries.               |
| `indexPaths`     | `list[str]`                             | Absolute paths derived from declared index entries.                  |
| `chunksPath`     | `str` or `None`                         | Absolute corpus chunks-file path; `None` when not declared.          |
| `sourcesPath`    | `str` or `None`                         | Absolute corpus sources-file path; `None` when not declared.         |
| `vectorsPath`    | `str` or `None`                         | Absolute embedding vectors-file path; `None` when not declared.      |
| `provenancePath` | `str` or `None`                         | Absolute provenance sources-manifest path; `None` when not declared. |

Does not read documents/chunks/vectors, check freshness, construct an index or retrieve results. A non-null path does not prove the target exists.

#### Errors

Wrong kind, absent knowledge.mode, manifest/JSON/discovery errors. Shared [error classes](#shared-errors) apply.

#### Example

Short inspection example (requires the exact installed definition and, for Agent Package/Skill, its lock):

```python
from agentpm import load_knowledge
knowledge = load_knowledge("@zack/devwork-maintainer-guide@0.1.1")
print(knowledge["knowledge"])
```

### load_memory

Read an installed Memory Blueprint and its generated contract index.

```python
def load_memory(
    spec: str,
    *,
    memory_dir_override: str | None = None,
) -> LoadedMemory: ...
```

#### Parameters

| Parameter             | Type              | Required / default | Meaning and constraints                                                                         |
| --------------------- | ----------------- | ------------------ | ----------------------------------------------------------------------------------------------- |
| `spec`                | `str`             | Required           | Installed `memory` identity and explicit selector.                                              |
| `memory_dir_override` | `str &#124; None` | `None`             | First memory search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides). |

#### Returns

| Value               | Type                                                      | Meaning                                                                                  |
| ------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Result              | [LoadedMemory](#loadedmemory)                             | Returned synchronously.                                                                  |
| `memory`            | [MemoryMetadata](#memorymetadata)                         | Blueprint scopes, record types, Spaces and operations.                                   |
| `build`             | [MemoryBuildMetadata](#memorybuildmetadata)               | Generated build metadata, including contract count and hash fields.                      |
| `contractIndex`     | [MemoryContractIndex](#memorycontractindex)               | Generated contract index.                                                                |
| `contracts`         | [list[LoadedMemoryContractRef]](#loadedmemorycontractref) | [Contract references](#loadedmemorycontractref) with resolved paths and declared hashes. |
| `sourceSchemaPaths` | `list[str]`                                               | Sorted, unique absolute paths of referenced source schemas.                              |

Requires `memory/build.json` and `memory/contracts/index.json`, supported type/format version 1, matching contract count, unique identities/paths and declared source-schema matches. Files must exist and stay inside the package after realpath resolution; contracts must remain under `memory/contracts/`. Hash fields are returned metadata: this loader does not recompute digest freshness or validate stored records.

#### Errors

Missing/invalid build or index; unsupported type/version; invalid fields/count/duplicates; undeclared source schema; unsafe, missing or escaping file path. Shared [error classes](#shared-errors) apply.

#### Example

Short inspection example (requires the exact installed definition and, for Agent Package/Skill, its lock):

```python
from agentpm import load_memory
memory = load_memory("@zack/devwork-maintainer-state@0.1.1")
print(memory["contracts"])
```

### load_profile

Read an installed Instruction Profile definition.

```python
def load_profile(
    spec: str,
    *,
    profile_dir_override: str | None = None,
) -> LoadedProfile: ...
```

#### Parameters

| Parameter              | Type              | Required / default | Meaning and constraints                                                                          |
| ---------------------- | ----------------- | ------------------ | ------------------------------------------------------------------------------------------------ |
| `spec`                 | `str`             | Required           | Installed `profile` identity and explicit selector.                                              |
| `profile_dir_override` | `str &#124; None` | `None`             | First profile search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides). |

#### Returns

| Value      | Type                                | Meaning                         |
| ---------- | ----------------------------------- | ------------------------------- |
| Result     | [LoadedProfile](#loadedprofile)     | Returned synchronously.         |
| `manifest` | [ProfileMeta](#profilemeta)         | Installed package manifest.     |
| `profile`  | [ProfileMetadata](#profilemetadata) | Instruction Profile definition. |

Does not inject instructions into a model, enforce constraints or assess compatibility.

#### Errors

Wrong kind, absent/non-object profile, manifest/JSON/discovery errors. Shared [error classes](#shared-errors) apply.

#### Example

Short inspection example (requires the exact installed definition and, for Agent Package/Skill, its lock):

```python
from agentpm import load_profile
profile = load_profile("@zack/devwork-maintainer-style@0.1.1")
print(profile["profile"])
```

### load_loop

Read an installed Loop definition.

```python
def load_loop(
    spec: str,
    *,
    loop_dir_override: str | None = None,
) -> LoadedLoop: ...
```

#### Parameters

| Parameter           | Type              | Required / default | Meaning and constraints                                                                       |
| ------------------- | ----------------- | ------------------ | --------------------------------------------------------------------------------------------- |
| `spec`              | `str`             | Required           | Installed `loop` identity and explicit selector.                                              |
| `loop_dir_override` | `str &#124; None` | `None`             | First loop search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides). |

#### Returns

| Value      | Type                          | Meaning                                         |
| ---------- | ----------------------------- | ----------------------------------------------- |
| Result     | [LoadedLoop](#loadedloop)     | Returned synchronously.                         |
| `manifest` | [LoopMeta](#loopmeta)         | Installed package manifest.                     |
| `loop`     | [LoopMetadata](#loopmetadata) | Loop phases, transitions and declared policies. |

Does not execute transitions or perform complete Loop graph validation.

#### Errors

Wrong kind, absent/non-object loop, manifest/JSON/discovery errors. Shared [error classes](#shared-errors) apply.

#### Example

Short inspection example (requires the exact installed definition and, for Agent Package/Skill, its lock):

```python
from agentpm import load_loop
loop = load_loop("@zack/devwork-triage-loop@0.1.1")
print(loop["loop"])
```

### load_memory_contract

Read one generated JSON Schema from a previously loaded Memory Blueprint. This function is synchronous in both languages.

```python
def load_memory_contract(memory_package: LoadedMemory, *, space: str,
                         record_type: str) -> MemoryContractSchema: ...
```

#### Parameters

| Parameter        | Type                          | Required / default | Meaning and constraints          |
| ---------------- | ----------------------------- | ------------------ | -------------------------------- |
| `memory_package` | [LoadedMemory](#loadedmemory) | Required           | Result of the Memory loader.     |
| `space`          | `str`                         | Required           | Exact contract Space identifier. |
| `record_type`    | `str`                         | Required           | Exact record type identifier.    |

#### Returns

| Value          | Type                                          | Meaning                                                                                          |
| -------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Schema         | [MemoryContractSchema](#memorycontractschema) | Parsed JSON object, returned synchronously.                                                      |
| Object entries | `dict[str, object]`                           | Schema properties and their values; the top-level result is neither a boolean schema nor `None`. |

Reads the selected path at call time. It does not validate records against the schema.

#### Errors

`ValueError` if no contract matches (`Resolved memory contract "space:recordType" was not found in memory/contracts/index.json.`), invalid JSON or non-object schema; file read errors. This is not a runtime memory store.

#### Example

```python
from agentpm import load_memory, load_memory_contract
memory = load_memory("@zack/devwork-maintainer-state@0.1.1")
first = memory["contracts"][0]
schema = load_memory_contract(memory, space=first["space"], record_type=first["recordType"])
print(schema["type"])  # object
```

## Environment and invocation

### Environment precedence

Pass Tool environment values through the loader's `env` option. For each variable, the SDK uses the first value present in this order:

| Priority | Source                                                      |
| -------- | ----------------------------------------------------------- |
| 1        | Values passed in `env` when loading the Tool                |
| 2        | Values declared in the manifest's `entrypoint.env`          |
| 3        | Values inherited from the application's process environment |

Manifest environment defaults fill any variables still missing. The SDK then checks required variables when loading the Tool. A required variable must be present; an empty string counts as present.

### Tool execution

Calling the loaded function runs the exact installed Tool version through the AgentPM CLI in the discovered workspace. The CLI selects the Tool's managed runtime, validates JSON input and output, and handles the process's stdin/stdout exchange. See [Tool execution](/docs/v0.2/reference/tool-execution) for that contract.

The SDK returns the Tool's JSON output directly. An application result such as `{"ok": false}` is returned normally. CLI failures, such as schema errors, timeouts or process failures, raise an exception.

The CLI executable is selected using the application's `AGENTPM` environment variable, or `agentpm` on `PATH`. Values supplied through the loader's `env` option apply to the Tool; they do not select a different CLI executable. The SDK sends those values in its request to the CLI. See the [Tool machine protocol](/docs/v0.2/reference/harness-protocols#agentpm-run---machine) for transport details, or [agentpm run](/docs/v0.2/reference/cli/run) for command usage.

## Shared errors

| Condition                                                                                                                       | Exception                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Invalid spec, required environment, wrong kind, manifest field, malformed/unsupported lock, invalid Memory metadata or selector | `ValueError`                                                                          |
| Missing installed version, lock or required file                                                                                | `FileNotFoundError` (Memory helper file checks may use `ValueError`)                  |
| Invalid JSON / file access                                                                                                      | `json.JSONDecodeError` / `OSError`, or contextual `ValueError` in Memory JSON readers |
| Invalid invocation timeout or non-JSON payload                                                                                  | `ValueError` (payload serialization may also raise `TypeError`)                       |
| Missing/old CLI, rejected machine response, non-timeout CLI execution/transport failure                                         | `RuntimeError`                                                                        |
| CLI machine error category `timeout`, or SDK completion deadline exceeded                                                       | `TimeoutError`                                                                        |

Missing/old CLI guidance is `Install AgentPM CLI >=0.1.43 and make agentpm available on PATH (or set AGENTPM).` Machine errors become `AgentPM <category>: <message>`. The SDK checks response schema version 1 and exact Tool identity, limits combined stdout/stderr transport to **12 MiB**, forwards redacted CLI stderr, and bounds CLI completion beyond the invocation timeout. Retain the message for diagnosis; do not treat messages as a stable error-code enumeration. Metadata loaders perform targeted checks, not full APDS conformance validation.

## Types

Functions are synchronous. Returned dictionaries use **camelCase keys**, while function and parameter names use snake_case. The wheel includes `py.typed`; `agentpm.__version__` reports the installed distribution version.

These are the published `agentpm.types` loader contracts. `TypedDict` values are ordinary dictionaries: `Required` keys must exist, `NotRequired` keys may be absent, and `total=False` makes other keys optional. An annotation does not validate data at runtime. `None` describes nullable values. Each type has a stable heading below. Manifest fields retain their authored snake_case spellings. [Resolved references](#resolvedagenttoolref) carry lock identities/integrity, not executable functions.

### AgentBindings

```python
AgentBindings = TypedDict(
    "AgentBindings",
    {
        "global": NotRequired[AgentBindingScope],
        "phases": NotRequired[dict[str, AgentBindingScope]],
        "mcp": NotRequired[list[AgentMcpBinding]],
        "consumer_context": NotRequired[AgentConsumerContext],
    },
    total=False,
)
```

### AgentBindingScope

```python
class AgentBindingScope(TypedDict, total=False):
    tools: NotRequired[list[str]]
    skills: NotRequired[list[str]]
    knowledge: NotRequired[list[str]]
    memory: NotRequired[list[AgentMemoryBinding]]
    profiles: NotRequired[list[str]]
```

### AgentConsumerContext

```python
class AgentConsumerContext(TypedDict):
    file: str
```

### AgentMcpBinding

```python
class AgentMcpBinding(TypedDict):
    id: str
    tools: list[str]
```

### AgentMemoryBinding

```python
class AgentMemoryBinding(TypedDict, total=False):
    package: Required[str]
    spaces: NotRequired[list[str]]
    operations: NotRequired[list[str]]
```

### AgentMeta

```python
class AgentMeta(TypedDict, total=False):
    kind: Required[Literal["agent"]]
    name: Required[str]
    version: Required[str]
    description: NotRequired[str]
    tools: NotRequired[list[DependencyReference]]
    examples: NotRequired[list[JsonValue]]
    skills: NotRequired[list[DependencyReference]]
    knowledge: NotRequired[list[DependencyReference]]
    memory: NotRequired[list[DependencyReference]]
    profiles: NotRequired[list[DependencyReference]]
    loop: NotRequired[DependencyReference]
    bindings: NotRequired[AgentBindings]
```

### DependencyReference

```python
DependencyReference = str | DependencyReferenceObject
```

### DependencyReferenceObject

```python
class DependencyReferenceObject(TypedDict, total=False):
    name: Required[str]
    version: NotRequired[str]
```

### Entrypoint

```python
class Entrypoint(TypedDict, total=False):
    command: str
    args: list[str]
    cwd: str
    timeout_ms: int
    env: dict[str, str]
```

### Environment

```python
class Environment(TypedDict, total=False):
    vars: dict[str, EnvVar]
```

### EnvVar

```python
class EnvVar(TypedDict, total=False):
    required: bool
    description: str
    default: str | None
```

### JsonPrimitive

```python
JsonPrimitive = str | int | float | bool | None
```

### JsonValue

```python
JsonValue = JsonPrimitive | dict[str, "JsonValue"] | list["JsonValue"]
```

### KnowledgeBuilder

```python
class KnowledgeBuilder(TypedDict, total=False):
    name: NotRequired[str]
    version: NotRequired[str]
```

### KnowledgeContext

```python
class KnowledgeContext(TypedDict, total=False):
    document_count: NotRequired[int]
    total_bytes: NotRequired[int]
    content_hash: NotRequired[str]
```

### KnowledgeCorpus

```python
class KnowledgeCorpus(TypedDict, total=False):
    chunks_path: NotRequired[str]
    sources_path: NotRequired[str]
    chunk_count: NotRequired[int]
    source_count: NotRequired[int]
    content_hash: NotRequired[str]
```

### KnowledgeDocument

```python
class KnowledgeDocument(TypedDict, total=False):
    path: Required[str]
    content_type: NotRequired[str]
    role: NotRequired[str]
    description: NotRequired[str]
    bytes: NotRequired[int]
    sha256: NotRequired[str]
```

### KnowledgeEmbedding

```python
class KnowledgeEmbedding(TypedDict, total=False):
    id: NotRequired[str]
    provider: NotRequired[str]
    model: NotRequired[str]
    dimensions: NotRequired[int]
    metric: NotRequired[str]
    normalized: NotRequired[bool]
    vectors_path: NotRequired[str]
    vector_count: NotRequired[int]
    vectors_hash: NotRequired[str]
```

### KnowledgeIndex

```python
class KnowledgeIndex(TypedDict, total=False):
    id: NotRequired[str]
    type: NotRequired[str]
    path: NotRequired[str]
    embedding_id: NotRequired[str]
    generated_by: NotRequired[str]
```

### KnowledgeMeta

```python
class KnowledgeMeta(TypedDict, total=False):
    kind: Required[Literal["knowledge"]]
    name: Required[str]
    version: Required[str]
    description: NotRequired[str]
    knowledge: Required[KnowledgeMetadata]
```

### KnowledgeMetadata

```python
class KnowledgeMetadata(TypedDict, total=False):
    mode: Required[Literal["context", "vector"]]
    content_type: NotRequired[str]
    language: NotRequired[str]
    documents: NotRequired[list[KnowledgeDocument]]
    context: NotRequired[KnowledgeContext]
    corpus: NotRequired[KnowledgeCorpus]
    embedding: NotRequired[KnowledgeEmbedding]
    indexes: NotRequired[list[KnowledgeIndex]]
    retrieval: NotRequired[KnowledgeRetrieval]
    provenance: NotRequired[KnowledgeProvenance]
```

### KnowledgeProvenance

```python
class KnowledgeProvenance(TypedDict, total=False):
    sources_manifest_path: NotRequired[str]
    generated_at: NotRequired[str]
    builder: NotRequired[KnowledgeBuilder]
```

### KnowledgeRetrieval

```python
class KnowledgeRetrieval(TypedDict, total=False):
    strategy: NotRequired[str]
    default_top_k: NotRequired[int]
    default_score_threshold: NotRequired[float]
    return_citations: NotRequired[bool]
```

### LoadedAgent

```python
class LoadedAgent(TypedDict):
    root: str
    manifestPath: str
    manifest: AgentMeta
    resolvedTools: list[ResolvedAgentToolRef]
    resolvedSkills: list[ResolvedAgentSkillRef]
    resolvedKnowledge: list[ResolvedAgentKnowledgeRef]
    resolvedMemory: list[ResolvedAgentMemoryRef]
    resolvedProfiles: list[ResolvedAgentProfileRef]
    resolvedLoop: ResolvedAgentLoopRef | None
    reserved: ReservedReferences
```

### LoadedKnowledge

```python
class LoadedKnowledge(TypedDict):
    kind: Literal["knowledge"]
    name: str
    version: str
    description: str | None
    root: str
    manifestPath: str
    manifest: KnowledgeMeta
    knowledge: KnowledgeMetadata
    documentPaths: list[str]
    chunksPath: str | None
    sourcesPath: str | None
    vectorsPath: str | None
    indexPaths: list[str]
    provenancePath: str | None
```

### LoadedLoop

```python
class LoadedLoop(TypedDict):
    kind: Literal["loop"]
    name: str
    version: str
    description: str | None
    root: str
    manifestPath: str
    manifest: LoopMeta
    loop: LoopMetadata
```

### LoadedMemory

```python
class LoadedMemory(TypedDict):
    kind: Literal["memory"]
    name: str
    version: str
    description: str | None
    root: str
    manifestPath: str
    manifest: MemoryMeta
    memory: MemoryMetadata
    buildPath: str
    build: MemoryBuildMetadata
    contractIndexPath: str
    contractIndex: MemoryContractIndex
    sourceSchemaPaths: list[str]
    contracts: list[LoadedMemoryContractRef]
```

### LoadedMemoryContractRef

```python
class LoadedMemoryContractRef(TypedDict):
    space: str
    recordType: str
    schemaVersion: str
    model: str
    sourceSchemaPath: str
    path: str
    sha256: str
```

### LoadedProfile

```python
class LoadedProfile(TypedDict):
    kind: Literal["profile"]
    name: str
    version: str
    description: str | None
    root: str
    manifestPath: str
    manifest: ProfileMeta
    profile: ProfileMetadata
```

### LoadedSkill

```python
class LoadedSkill(TypedDict):
    kind: Literal["skill"]
    name: str
    version: str
    description: str | None
    root: str
    manifestPath: str
    manifest: SkillMeta
    skill: SkillMetadata
    entrypointPath: str
    entrypointContent: str
    references: list[str]
    scripts: list[str]
    resolvedTools: list[ResolvedAgentToolRef]
```

### LoadedWithMeta

```python
class LoadedWithMeta(TypedDict):
    func: ToolFunc
    meta: ToolMeta
```

### LoopCheckpoint

```python
class LoopCheckpoint(TypedDict):
    id: str
    type: Literal["approval"]
    before_phase: str
    on_reject: str
```

### LoopErrorPolicy

```python
class LoopErrorPolicy(TypedDict, total=False):
    tool_failure: NotRequired[LoopToolFailurePolicy]
    phase_failure: NotRequired[LoopPhaseFailurePolicy]
```

### LoopLimits

```python
class LoopLimits(TypedDict, total=False):
    max_steps: NotRequired[int]
```

### LoopMeta

```python
class LoopMeta(TypedDict, total=False):
    kind: Required[Literal["loop"]]
    name: Required[str]
    version: Required[str]
    description: NotRequired[str]
    loop: Required[LoopMetadata]
```

### LoopMetadata

```python
class LoopMetadata(TypedDict, total=False):
    archetype: NotRequired[str]
    entry_phase: Required[str]
    limits: NotRequired[LoopLimits]
    phases: Required[list[LoopPhase]]
    transitions: Required[list[LoopTransition]]
    checkpoints: NotRequired[list[LoopCheckpoint]]
    error_policy: NotRequired[LoopErrorPolicy]
```

### LoopOutcome

```python
class LoopOutcome(TypedDict):
    id: str
    description: str
```

### LoopPhase

```python
class LoopPhase(TypedDict, total=False):
    id: Required[str]
    objective: Required[str]
    access: NotRequired[LoopPhaseAccess]
    outcomes: NotRequired[list[LoopOutcome]]
```

### LoopPhaseAccess

```python
class LoopPhaseAccess(TypedDict, total=False):
    tools: NotRequired[bool]
    knowledge: NotRequired[bool]
    memory: NotRequired[LoopPhaseAccessMemory]
```

### LoopPhaseAccessMemory

```python
class LoopPhaseAccessMemory(TypedDict, total=False):
    read: NotRequired[bool]
    write: NotRequired[bool]
```

### LoopPhaseFailurePolicy

```python
class LoopPhaseFailurePolicy(TypedDict):
    action: Literal["abort", "handoff"]
```

### LoopToolFailureDirectPolicy

```python
class LoopToolFailureDirectPolicy(TypedDict):
    action: Literal["fail_phase", "abort", "handoff"]
```

### LoopToolFailurePolicy

```python
LoopToolFailurePolicy = LoopToolFailureRetryPolicy | LoopToolFailureDirectPolicy
```

### LoopToolFailureRetryPolicy

```python
class LoopToolFailureRetryPolicy(TypedDict):
    action: Literal["retry"]
    max_retries: int
    on_exhausted: Literal["fail_phase", "abort", "handoff"]
```

### LoopTransition

```python
LoopTransition = TypedDict(
    "LoopTransition",
    {
        "from": str,
        "on": str,
        "to": str,
    },
)
```

### Manifest

```python
class Manifest(ToolMeta, total=False):
    entrypoint: Entrypoint
```

### MemoryBuildMetadata

```python
class MemoryBuildMetadata(TypedDict, total=False):
    type: Required[str]
    format_version: Required[int]
    built_at: NotRequired[str]
    agentpm_version: NotRequired[str]
    manifest_path: Required[str]
    source_manifest_hash: Required[str]
    source_schemas: NotRequired[list[MemoryBuildSourceSchemaEntry]]
    source_schemas_hash: Required[str]
    source_contract_inputs_hash: Required[str]
    contracts_index_hash: Required[str]
    contracts_hash: Required[str]
    contract_count: Required[int]
```

### MemoryBuildSourceSchemaEntry

```python
class MemoryBuildSourceSchemaEntry(TypedDict):
    path: str
    sha256: str
```

### MemoryCapacity

```python
class MemoryCapacity(TypedDict, total=False):
    max_records: NotRequired[int]
```

### MemoryConstraints

```python
class MemoryConstraints(TypedDict, total=False):
    append_only: NotRequired[bool]
```

### MemoryContractIndex

```python
class MemoryContractIndex(TypedDict):
    type: str
    format_version: int
    contracts: list[MemoryContractIndexEntry]
```

### MemoryContractIndexEntry

```python
class MemoryContractIndexEntry(TypedDict):
    space: str
    record_type: str
    schema_version: str
    model: str
    source_schema: str
    path: str
    sha256: str
```

### MemoryContractSchema

```python
MemoryContractSchema = dict[str, object]
```

### MemoryMeta

```python
class MemoryMeta(TypedDict, total=False):
    kind: Required[Literal["memory"]]
    name: Required[str]
    version: Required[str]
    description: NotRequired[str]
    memory: Required[MemoryMetadata]
```

### MemoryMetadata

```python
class MemoryMetadata(TypedDict):
    scopes: dict[str, MemoryScope]
    record_types: dict[str, MemoryRecordType]
    spaces: dict[str, MemorySpace]
    operations: NotRequired[dict[str, MemoryOperation]]
```

### MemoryOperation

```python
class MemoryOperation(TypedDict, total=False):
    type: Required[str]
    description: NotRequired[str]
    inputs: NotRequired[list[MemoryOperationRef]]
    output: NotRequired[MemoryOperationRef]
    output_mode: NotRequired[str]
    targets: NotRequired[list[MemoryOperationTarget]]
    trigger: NotRequired[MemoryOperationTrigger]
    source_handling: NotRequired[str]
    preserve_provenance: NotRequired[bool]
    cascade_derived_records: NotRequired[bool]
```

### MemoryOperationRef

```python
class MemoryOperationRef(TypedDict):
    space: str
    record_type: str
```

### MemoryOperationTarget

```python
class MemoryOperationTarget(TypedDict):
    space: str
    record_type: str
```

### MemoryOperationTrigger

```python
class MemoryOperationTrigger(TypedDict, total=False):
    type: Required[str]
    space: NotRequired[str]
    threshold: NotRequired[int]
    every: NotRequired[str]
```

### MemoryRecordType

```python
class MemoryRecordType(TypedDict, total=False):
    description: NotRequired[str]
    schema: Required[str]
    version: Required[str]
```

### MemoryRetention

```python
class MemoryRetention(TypedDict, total=False):
    ttl: NotRequired[str]
    on_expire: NotRequired[str]
```

### MemoryRetrieval

```python
class MemoryRetrieval(TypedDict):
    modes: list[str]
```

### MemoryScope

```python
class MemoryScope(TypedDict, total=False):
    description: NotRequired[str]
```

### MemorySpace

```python
class MemorySpace(TypedDict, total=False):
    description: NotRequired[str]
    model: Required[str]
    scope: Required[list[str]]
    record_types: Required[list[str]]
    retrieval: Required[MemoryRetrieval]
    capacity: NotRequired[MemoryCapacity]
    retention: NotRequired[MemoryRetention]
    constraints: NotRequired[MemoryConstraints]
```

### ProfileAudience

```python
class ProfileAudience(TypedDict, total=False):
    description: NotRequired[str]
    assumed_knowledge: NotRequired[str]
    adaptation: NotRequired[list[str]]
```

### ProfileCapabilityHints

```python
class ProfileCapabilityHints(TypedDict, total=False):
    tool_use: NotRequired[bool]
    structured_output: NotRequired[bool]
    multimodal_input: NotRequired[bool]
```

### ProfileCommunication

```python
class ProfileCommunication(TypedDict, total=False):
    tone: Required[list[str]]
    verbosity: Required[Literal["concise", "balanced", "detailed"]]
    guidelines: NotRequired[list[str]]
    formatting: NotRequired[list[str]]
    vocabulary: NotRequired[ProfileVocabulary]
```

### ProfileCompatibility

```python
class ProfileCompatibility(TypedDict, total=False):
    minimum_context_tokens: NotRequired[int]
    requires: NotRequired[ProfileCapabilityHints]
    recommends: NotRequired[ProfileCapabilityHints]
```

### ProfileConstraint

```python
class ProfileConstraint(TypedDict):
    id: str
    strength: Literal["required", "preferred"]
    instruction: str
```

### ProfileIdentity

```python
class ProfileIdentity(TypedDict, total=False):
    role: Required[str]
    description: NotRequired[str]
    expertise: NotRequired[list[str]]
```

### ProfileMeta

```python
class ProfileMeta(TypedDict, total=False):
    kind: Required[Literal["profile"]]
    name: Required[str]
    version: Required[str]
    description: NotRequired[str]
    profile: Required[ProfileMetadata]
```

### ProfileMetadata

```python
class ProfileMetadata(TypedDict, total=False):
    identity: Required[ProfileIdentity]
    objectives: Required[list[str]]
    principles: NotRequired[list[str]]
    audience: NotRequired[ProfileAudience]
    communication: Required[ProfileCommunication]
    boundaries: NotRequired[list[str]]
    constraints: NotRequired[list[ProfileConstraint]]
    compatibility: NotRequired[ProfileCompatibility]
```

### ProfileVocabulary

```python
class ProfileVocabulary(TypedDict, total=False):
    prefer: NotRequired[list[str]]
    avoid: NotRequired[list[str]]
```

### ReservedReferences

```python
class ReservedReferences(TypedDict):
    knowledge: list[DependencyReference]
    memory: list[DependencyReference]
    profiles: list[DependencyReference]
```

### ResolvedAgentKnowledgeRef

```python
class ResolvedAgentKnowledgeRef(TypedDict):
    packageKey: str
    kind: Literal["knowledge"]
    name: str
    version: str
    integrity: str
    mode: Literal["context", "vector"] | None
    root: str | None
    manifestPath: str | None
```

### ResolvedAgentLoopRef

```python
class ResolvedAgentLoopRef(TypedDict):
    packageKey: str
    kind: Literal["loop"]
    name: str
    version: str
    integrity: str
    root: str | None
    manifestPath: str | None
```

### ResolvedAgentMemoryRef

```python
class ResolvedAgentMemoryRef(TypedDict):
    packageKey: str
    kind: Literal["memory"]
    name: str
    version: str
    integrity: str
    root: str | None
    manifestPath: str | None
```

### ResolvedAgentProfileRef

```python
class ResolvedAgentProfileRef(TypedDict):
    packageKey: str
    kind: Literal["profile"]
    name: str
    version: str
    integrity: str
    root: str | None
    manifestPath: str | None
```

### ResolvedAgentSkillRef

```python
class ResolvedAgentSkillRef(TypedDict):
    packageKey: str
    kind: Literal["skill"]
    name: str
    version: str
    integrity: str
    root: str | None
    manifestPath: str | None
```

### ResolvedAgentToolRef

```python
class ResolvedAgentToolRef(TypedDict):
    packageKey: str
    kind: Literal["tool"]
    name: str
    version: str
    integrity: str
    root: str | None
    manifestPath: str | None
```

### Runtime

```python
class Runtime(TypedDict, total=False):
    type: str
    version: str
```

### SkillCompatibility

```python
class SkillCompatibility(TypedDict, total=False):
    model_families: list[str]
    runtimes: list[str]
    environments: list[str]
    export_targets: list[str]
```

### SkillMeta

```python
class SkillMeta(TypedDict, total=False):
    kind: Required[Literal["skill"]]
    name: Required[str]
    version: Required[str]
    description: NotRequired[str]
    tools: NotRequired[list[DependencyReference]]
    skill: Required[SkillMetadata]
```

### SkillMetadata

```python
class SkillMetadata(TypedDict, total=False):
    entrypoint: Required[str]
    references: NotRequired[list[str]]
    scripts: NotRequired[list[str]]
    compatibility: NotRequired[SkillCompatibility]
```

### ToolFunc

```python
ToolFunc = Callable[[JsonValue], JsonValue]
```

### ToolMeta

```python
class ToolMeta(TypedDict, total=False):
    name: Required[str]
    version: Required[str]
    description: NotRequired[str]
    inputs: NotRequired[JsonValue]
    outputs: NotRequired[JsonValue]
    runtime: NotRequired[Runtime]
    environment: NotRequired[Environment]
```

## Source

**Tested with:** SDK **0.1.18** and CLI **0.1.48** on Python **3.11.16**. Source: [loader implementation](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/core.py).
