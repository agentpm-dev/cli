# Node SDK API

The `@agentpm/sdk` SDK loads installed Tools and definitions. Tool callables execute through the AgentPM CLI; definition loaders inspect installed files and resolved references. Loading an Agent Package does not start a Run.

## Package and compatibility

Use **Node.js 20 or later**. The SDK supports ES modules, CommonJS and TypeScript. Install it with `npm install @agentpm/sdk`.

Before loading a package, install it with [agentpm install](/docs/v0.2/reference/cli/install). Tool calls require **AgentPM CLI 0.1.43 or later**, available as `agentpm` on `PATH`. Set `AGENTPM` to use a different executable.

Import loader functions and types from `@agentpm/sdk`. For a complete application, see [Use the Node SDK](/docs/v0.2/run/node). [SDK package discovery](/docs/v0.2/reference/sdk/discovery) explains how installed packages are found, and [Harness SDK API](/docs/v0.2/reference/sdk/harness) covers executing Agent Packages through Harness.

## Functions

### load

Resolve an installed Tool and construct a JSON callable. `withMeta` includes metadata; it still performs required-environment checks.

```typescript
function load(
  spec: string,
  options?: Omit<LoadOptions, "withMeta"> & { withMeta?: false },
): Promise<(input: JsonValue) => Promise<JsonValue>>;

function load(
  spec: string,
  options: Omit<LoadOptions, "withMeta"> & { withMeta: true },
): Promise<{ func: (input: JsonValue) => Promise<JsonValue>; meta: ToolMeta }>;
```

#### Parameters

| Parameter                 | Type                     | Required / default               | Meaning and constraints                                                                                       |
| ------------------------- | ------------------------ | -------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `spec`                    | `string`                 | Required                         | Installed Tool identity and explicit selector; see [Discovery](/docs/v0.2/reference/sdk/discovery#selectors). |
| `options.withMeta`        | `boolean`                | `false`                          | Return callable plus metadata.                                                                                |
| `options.timeoutMs`       | `number`                 | Manifest timeout, else 120000 ms | Positive finite safe integer milliseconds; checked when invoking.                                             |
| `options.toolDirOverride` | `string`                 | Unset                            | First search base, containing package/version directories.                                                    |
| `options.env`             | `Record<string, string>` | Unset                            | Caller environment overrides; see [Environment and invocation](#environment-and-invocation).                  |

#### Returns

| Value                                  | Type                                                                                                                                      | Meaning                                                                        |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Default (`withMeta: false` or omitted) | [Promise&lt;(input: JsonValue) =&gt; Promise&lt;JsonValue&gt;&gt;](#jsonvalue)                                                            | Await to obtain an asynchronous Tool callable.                                 |
| `withMeta: true`                       | [Promise&lt;&#123; func: (input: JsonValue) =&gt; Promise&lt;JsonValue&gt;; meta: ToolMeta &#125;&gt;](#jsonvalue); [ToolMeta](#toolmeta) | Await to obtain an object containing `func` and `meta`.                        |
| `func`                                 | [(input: JsonValue) =&gt; Promise&lt;JsonValue&gt;](#jsonvalue)                                                                           | Invokes the Tool and resolves to its JSON output; see [JsonValue](#jsonvalue). |
| `meta`                                 | [ToolMeta](#toolmeta)                                                                                                                     | Name, version, description, input/output schemas and environment declarations. |

Metadata describes schemas; it is not an invocation result. Neither SDK copies `runtime` into this metadata result.

#### Errors

Discovery failures; missing `entrypoint.command`; missing required environment variables; JSON/file read errors. Invocation failures are described [below](#shared-errors). `load` is Tool-only: use the matching definition loader for other kinds.

#### Example

Short example (requires installed `@zack/json-transform@0.1.2`; output has `ok: true` and `result: {"name":"Ada"}`):

```typescript
import { load } from "@agentpm/sdk";
const { func, meta } = await load("@zack/json-transform@0.1.2", {
  withMeta: true,
  timeoutMs: 5000,
});
console.log(await func({ input: { name: "Ada" }, operations: [] }));
```

### loadAgent

Read an installed Agent Package and its exact lock-root composition.

```typescript
function loadAgent(
  spec: string,
  options?: LoadAgentOptions,
): Promise<LoadedAgent>;
```

#### Parameters

| Parameter                      | Type     | Required / default     | Meaning and constraints                                                                            |
| ------------------------------ | -------- | ---------------------- | -------------------------------------------------------------------------------------------------- |
| `spec`                         | `string` | Required               | Installed `agent` identity and explicit selector.                                                  |
| `options.agentDirOverride`     | `string` | Unset                  | First agent search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides).     |
| `options.skillDirOverride`     | `string` | Unset                  | First skill search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides).     |
| `options.toolDirOverride`      | `string` | Unset                  | First tool search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides).      |
| `options.knowledgeDirOverride` | `string` | Unset                  | First knowledge search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides). |
| `options.memoryDirOverride`    | `string` | Unset                  | First memory search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides).    |
| `options.profileDirOverride`   | `string` | Unset                  | First profile search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides).   |
| `options.loopDirOverride`      | `string` | Unset                  | First loop search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides).      |
| `options.lockfileOverride`     | `string` | Workspace `agent.lock` | Explicit lock file path; relative paths resolve from the current working directory.                |

#### Returns

| Value               | Type                                                      | Meaning                                                                              |
| ------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Result              | [Promise&lt;LoadedAgent&gt;](#loadedagent)                | Await the promise to obtain the loaded definition.                                   |
| `manifest`          | [AgentMeta](#agentmeta)                                   | Installed Agent Package definition.                                                  |
| `resolvedTools`     | [ResolvedAgentToolRef[]](#resolvedagenttoolref)           | Exact lock-resolved Tool references.                                                 |
| `resolvedSkills`    | [ResolvedAgentSkillRef[]](#resolvedagentskillref)         | Exact lock-resolved Skill references.                                                |
| `resolvedKnowledge` | [ResolvedAgentKnowledgeRef[]](#resolvedagentknowledgeref) | Exact lock-resolved Knowledge references.                                            |
| `resolvedMemory`    | [ResolvedAgentMemoryRef[]](#resolvedagentmemoryref)       | Exact lock-resolved Memory references.                                               |
| `resolvedProfiles`  | [ResolvedAgentProfileRef[]](#resolvedagentprofileref)     | Exact lock-resolved Instruction Profile references.                                  |
| `resolvedLoop`      | [ResolvedAgentLoopRef](#resolvedagentloopref) or `null`   | Locked Loop reference, or `null` when none is selected.                              |
| `reserved`          | [ReservedReferences](#reservedreferences)                 | Historical Knowledge/Memory/Profile declarations, separate from resolved references. |

The matching `agent:name@version` lock root is required. Missing dependency payloads produce `null` for reference `root` and `manifestPath`; loading does not install them. `reserved` is not an execution plan.

#### Errors

Missing lock or Agent Package root; unsupported/malformed lock; malformed installed dependency metadata. Shared [error classes](#shared-errors) apply.

#### Example

Short inspection example (requires the exact installed definition and, for Agent Package/Skill, its lock):

```typescript
import { loadAgent } from "@agentpm/sdk";
const agent = await loadAgent("@zack/devwork-copilot@0.1.11");
console.log(agent.resolvedTools);
```

### loadSkill

Read Skill instructions and resolve its inherited Tools.

```typescript
function loadSkill(
  spec: string,
  options?: LoadSkillOptions,
): Promise<LoadedSkill>;
```

#### Parameters

| Parameter                  | Type     | Required / default     | Meaning and constraints                                                                        |
| -------------------------- | -------- | ---------------------- | ---------------------------------------------------------------------------------------------- |
| `spec`                     | `string` | Required               | Installed `skill` identity and explicit selector.                                              |
| `options.skillDirOverride` | `string` | Unset                  | First skill search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides). |
| `options.toolDirOverride`  | `string` | Unset                  | First tool search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides).  |
| `options.lockfileOverride` | `string` | Workspace `agent.lock` | Explicit lock file path; relative paths resolve from the current working directory.            |

#### Returns

| Value               | Type                                            | Meaning                                                                        |
| ------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------ |
| Result              | [Promise&lt;LoadedSkill&gt;](#loadedskill)      | Await the promise to obtain the loaded definition.                             |
| `entrypointPath`    | `string`                                        | Absolute path of the Skill instruction file.                                   |
| `entrypointContent` | `string`                                        | UTF-8 text read from the Skill instruction file.                               |
| `references`        | `string[]`                                      | Declared relative reference-file paths.                                        |
| `scripts`           | `string[]`                                      | Declared relative script-file paths; scripts are not run.                      |
| `resolvedTools`     | [ResolvedAgentToolRef[]](#resolvedagenttoolref) | Inherited [Tool references](#resolvedagenttoolref), resolved through the lock. |

Uses the Skill lock root when present, otherwise resolves declared Tools against lock packages. Missing or ambiguous dependency matches fail.

#### Errors

Missing lock, missing/ambiguous locked Tool dependency, unreadable Skill entrypoint, malformed lock or manifest. Shared [error classes](#shared-errors) apply.

#### Example

Short inspection example (requires the exact installed definition and, for Agent Package/Skill, its lock):

```typescript
import { loadSkill } from "@agentpm/sdk";
const skill = await loadSkill("@zack/issue-triage-playbook@0.1.1");
console.log(skill.entrypointContent);
```

### loadKnowledge

Inspect context or vector Knowledge metadata and derived file paths.

```typescript
function loadKnowledge(
  spec: string,
  options?: LoadKnowledgeOptions,
): Promise<LoadedKnowledge>;
```

#### Parameters

| Parameter                      | Type     | Required / default | Meaning and constraints                                                                            |
| ------------------------------ | -------- | ------------------ | -------------------------------------------------------------------------------------------------- |
| `spec`                         | `string` | Required           | Installed `knowledge` identity and explicit selector.                                              |
| `options.knowledgeDirOverride` | `string` | Unset              | First knowledge search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides). |

#### Returns

| Value            | Type                                               | Meaning                                                              |
| ---------------- | -------------------------------------------------- | -------------------------------------------------------------------- |
| Result           | [Promise&lt;LoadedKnowledge&gt;](#loadedknowledge) | Await the promise to obtain the loaded definition.                   |
| `knowledge`      | [KnowledgeMetadata](#knowledgemetadata)            | Context/vector definition and declared retrieval metadata.           |
| `documentPaths`  | `string[]`                                         | Absolute paths derived from declared document entries.               |
| `indexPaths`     | `string[]`                                         | Absolute paths derived from declared index entries.                  |
| `chunksPath`     | `string` or `null`                                 | Absolute corpus chunks-file path; `null` when not declared.          |
| `sourcesPath`    | `string` or `null`                                 | Absolute corpus sources-file path; `null` when not declared.         |
| `vectorsPath`    | `string` or `null`                                 | Absolute embedding vectors-file path; `null` when not declared.      |
| `provenancePath` | `string` or `null`                                 | Absolute provenance sources-manifest path; `null` when not declared. |

Does not read documents/chunks/vectors, check freshness, construct an index or retrieve results. A non-null path does not prove the target exists.

#### Errors

Wrong kind, absent knowledge.mode, manifest/JSON/discovery errors. Shared [error classes](#shared-errors) apply.

#### Example

Short inspection example (requires the exact installed definition and, for Agent Package/Skill, its lock):

```typescript
import { loadKnowledge } from "@agentpm/sdk";
const knowledge = await loadKnowledge("@zack/devwork-maintainer-guide@0.1.1");
console.log(knowledge.knowledge);
```

### loadMemory

Read an installed Memory Blueprint and its generated contract index.

```typescript
function loadMemory(
  spec: string,
  options?: LoadMemoryOptions,
): Promise<LoadedMemory>;
```

#### Parameters

| Parameter                   | Type     | Required / default | Meaning and constraints                                                                         |
| --------------------------- | -------- | ------------------ | ----------------------------------------------------------------------------------------------- |
| `spec`                      | `string` | Required           | Installed `memory` identity and explicit selector.                                              |
| `options.memoryDirOverride` | `string` | Unset              | First memory search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides). |

#### Returns

| Value               | Type                                                  | Meaning                                                                                  |
| ------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Result              | [Promise&lt;LoadedMemory&gt;](#loadedmemory)          | Await the promise to obtain the loaded definition.                                       |
| `memory`            | [MemoryMetadata](#memorymetadata)                     | Blueprint scopes, record types, Spaces and operations.                                   |
| `build`             | [MemoryBuildMetadata](#memorybuildmetadata)           | Generated build metadata, including contract count and hash fields.                      |
| `contractIndex`     | [MemoryContractIndex](#memorycontractindex)           | Generated contract index.                                                                |
| `contracts`         | [LoadedMemoryContractRef[]](#loadedmemorycontractref) | [Contract references](#loadedmemorycontractref) with resolved paths and declared hashes. |
| `sourceSchemaPaths` | `string[]`                                            | Sorted, unique absolute paths of referenced source schemas.                              |

Requires `memory/build.json` and `memory/contracts/index.json`, supported type/format version 1, matching contract count, unique identities/paths and declared source-schema matches. Files must exist and stay inside the package after realpath resolution; contracts must remain under `memory/contracts/`. Hash fields are returned metadata: this loader does not recompute digest freshness or validate stored records.

#### Errors

Missing/invalid build or index; unsupported type/version; invalid fields/count/duplicates; undeclared source schema; unsafe, missing or escaping file path. Shared [error classes](#shared-errors) apply.

#### Example

Short inspection example (requires the exact installed definition and, for Agent Package/Skill, its lock):

```typescript
import { loadMemory } from "@agentpm/sdk";
const memory = await loadMemory("@zack/devwork-maintainer-state@0.1.1");
console.log(memory.contracts);
```

### loadProfile

Read an installed Instruction Profile definition.

```typescript
function loadProfile(
  spec: string,
  options?: LoadProfileOptions,
): Promise<LoadedProfile>;
```

#### Parameters

| Parameter                    | Type     | Required / default | Meaning and constraints                                                                          |
| ---------------------------- | -------- | ------------------ | ------------------------------------------------------------------------------------------------ |
| `spec`                       | `string` | Required           | Installed `profile` identity and explicit selector.                                              |
| `options.profileDirOverride` | `string` | Unset              | First profile search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides). |

#### Returns

| Value      | Type                                           | Meaning                                            |
| ---------- | ---------------------------------------------- | -------------------------------------------------- |
| Result     | [Promise&lt;LoadedProfile&gt;](#loadedprofile) | Await the promise to obtain the loaded definition. |
| `manifest` | [ProfileMeta](#profilemeta)                    | Installed package manifest.                        |
| `profile`  | [ProfileMetadata](#profilemetadata)            | Instruction Profile definition.                    |

Does not inject instructions into a model, enforce constraints or assess compatibility.

#### Errors

Wrong kind, absent/non-object profile, manifest/JSON/discovery errors. Shared [error classes](#shared-errors) apply.

#### Example

Short inspection example (requires the exact installed definition and, for Agent Package/Skill, its lock):

```typescript
import { loadProfile } from "@agentpm/sdk";
const profile = await loadProfile("@zack/devwork-maintainer-style@0.1.1");
console.log(profile.profile);
```

### loadLoop

Read an installed Loop definition.

```typescript
function loadLoop(spec: string, options?: LoadLoopOptions): Promise<LoadedLoop>;
```

#### Parameters

| Parameter                 | Type     | Required / default | Meaning and constraints                                                                       |
| ------------------------- | -------- | ------------------ | --------------------------------------------------------------------------------------------- |
| `spec`                    | `string` | Required           | Installed `loop` identity and explicit selector.                                              |
| `options.loopDirOverride` | `string` | Unset              | First loop search base; [precedence](/docs/v0.2/reference/sdk/discovery#directory-overrides). |

#### Returns

| Value      | Type                                     | Meaning                                            |
| ---------- | ---------------------------------------- | -------------------------------------------------- |
| Result     | [Promise&lt;LoadedLoop&gt;](#loadedloop) | Await the promise to obtain the loaded definition. |
| `manifest` | [LoopMeta](#loopmeta)                    | Installed package manifest.                        |
| `loop`     | [LoopMetadata](#loopmetadata)            | Loop phases, transitions and declared policies.    |

Does not execute transitions or perform complete Loop graph validation.

#### Errors

Wrong kind, absent/non-object loop, manifest/JSON/discovery errors. Shared [error classes](#shared-errors) apply.

#### Example

Short inspection example (requires the exact installed definition and, for Agent Package/Skill, its lock):

```typescript
import { loadLoop } from "@agentpm/sdk";
const loop = await loadLoop("@zack/devwork-triage-loop@0.1.1");
console.log(loop.loop);
```

### loadMemoryContract

Read one generated JSON Schema from a previously loaded Memory Blueprint. This function is synchronous in both languages.

```typescript
function loadMemoryContract(
  memoryPackage: LoadedMemory,
  selector: { space: string; recordType: string },
): MemoryContractSchema;
```

#### Parameters

| Parameter             | Type                          | Required / default | Meaning and constraints          |
| --------------------- | ----------------------------- | ------------------ | -------------------------------- |
| `memoryPackage`       | [LoadedMemory](#loadedmemory) | Required           | Result of the Memory loader.     |
| `selector.space`      | `string`                      | Required           | Exact contract Space identifier. |
| `selector.recordType` | `string`                      | Required           | Exact record type identifier.    |

#### Returns

| Value          | Type                                          | Meaning                                                                                          |
| -------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Schema         | [MemoryContractSchema](#memorycontractschema) | Parsed JSON object, returned synchronously.                                                      |
| Object entries | `Record<string, unknown>`                     | Schema properties and their values; the top-level result is neither a boolean schema nor `null`. |

Reads the selected path at call time. It does not validate records against the schema.

#### Errors

`Error` if no contract matches (`Resolved memory contract "space:recordType" was not found in memory/contracts/index.json.`), invalid JSON or non-object schema; file read errors. This is not a runtime memory store.

#### Example

```typescript
import { loadMemory, loadMemoryContract } from "@agentpm/sdk";
const memory = await loadMemory("@zack/devwork-maintainer-state@0.1.1");
const first = memory.contracts[0]!;
const schema = loadMemoryContract(memory, {
  space: first.space,
  recordType: first.recordType,
});
console.log(schema.type); // object
```

### isInterpreterMatch

A comparison helper; it does not find or launch an interpreter.

```typescript
function isInterpreterMatch(runtime: string, command: string): boolean;
```

#### Parameters

| Parameter | Type     | Required / default | Meaning and constraints                |
| --------- | -------- | ------------------ | -------------------------------------- |
| `runtime` | `string` | Required           | Compared case-insensitively.           |
| `command` | `string` | Required           | Exact runtime name or supported alias. |

#### Returns

| Value   | Type      | Meaning                                                                     |
| ------- | --------- | --------------------------------------------------------------------------- |
| Result  | `boolean` | Returned synchronously.                                                     |
| `true`  | `boolean` | Equal names (case-insensitive), `python` → `python3`, or `node` → `nodejs`. |
| `false` | `boolean` | Any other pair of names.                                                    |

No path parsing or version checking.

#### Example

```typescript
import { isInterpreterMatch } from "@agentpm/sdk";
console.log(isInterpreterMatch("python", "python3")); // true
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

The SDK returns the Tool's JSON output directly. An application result such as `{"ok": false}` is returned normally. CLI failures, such as schema errors, timeouts or process failures, reject the returned promise.

The CLI executable is selected using the application's `AGENTPM` environment variable, or `agentpm` on `PATH`. Values supplied through the loader's `env` option apply to the Tool; they do not select a different CLI executable. The SDK sends those values in its request to the CLI. See the [Tool machine protocol](/docs/v0.2/reference/harness-protocols#agentpm-run---machine) for transport details, or [agentpm run](/docs/v0.2/reference/cli/run) for command usage.

## Shared errors

All SDK-generated loader and invocation failures reject with `Error`; native filesystem/JSON errors can also propagate (`SyntaxError` for manifest JSON). `loadMemoryContract` throws synchronously. There is no loader-specific exported error class.

Missing/old CLI guidance is `Install AgentPM CLI >=0.1.43 and make agentpm available on PATH (or set AGENTPM).` Machine errors become `AgentPM <category>: <message>`. The SDK checks response schema version 1 and exact Tool identity, limits combined stdout/stderr transport to **12 MiB**, forwards redacted CLI stderr, and bounds CLI completion beyond the invocation timeout. Retain the message for diagnosis; do not treat messages as a stable error-code enumeration. Metadata loaders perform targeted checks, not full APDS conformance validation.

## Types

Loader functions return promises. `load` resolves to a callable (or a callable with metadata), and calling that Tool also returns a promise. Package metadata is available from `@agentpm/sdk/package.json`.

These are the root-exported loader contracts. `?` marks optional properties, `null` marks nullable resolved values, and `Record` is a keyed object. Internal manifest aliases in return shapes are expanded to the corresponding public `*Meta` type. The structural support types `Runtime`, `Environment`, `Entrypoint` and `EnvVar` are referenced by public metadata but are not named root exports. Each type has a stable heading below. Manifest fields retain their authored snake_case spellings. [Resolved references](#resolvedagenttoolref) carry lock identities/integrity, not executable functions.

### AgentBindings

```typescript
export type AgentBindings = {
  global?: AgentBindingScope;
  phases?: Record<string, AgentBindingScope>;
  mcp?: AgentMcpBinding[];
  consumer_context?: AgentConsumerContext;
};
```

### AgentBindingScope

```typescript
export type AgentBindingScope = {
  tools?: string[];
  skills?: string[];
  knowledge?: string[];
  memory?: AgentMemoryBinding[];
  profiles?: string[];
};
```

### AgentConsumerContext

```typescript
export type AgentConsumerContext = {
  file: string;
};
```

### AgentMcpBinding

```typescript
export type AgentMcpBinding = {
  id: string;
  tools: string[];
};
```

### AgentMemoryBinding

```typescript
export type AgentMemoryBinding = {
  package: string;
  spaces?: string[];
  operations?: string[];
};
```

### AgentMeta

```typescript
export type AgentMeta = {
  kind: "agent";
  name: string;
  version: string;
  description?: string;
  tools?: DependencyReference[];
  examples?: JsonValue[];
  skills?: DependencyReference[];
  knowledge?: DependencyReference[];
  memory?: DependencyReference[];
  profiles?: DependencyReference[];
  loop?: DependencyReference;
  bindings?: AgentBindings;
};
```

### DependencyReference

```typescript
export type DependencyReference =
  | string
  | {
      name: string;
      version?: string;
    };
```

### Entrypoint

```typescript
type Entrypoint = {
  command: string; // e.g. "node" | "python"
  args?: string[]; // e.g. ["dist/cli.js"]
  cwd?: string; // relative to the tool dir
  timeout_ms?: number; // default set in SDK
  env?: Record<string, string>;
};
```

### Environment

```typescript
type Environment = { vars?: Record<string, EnvVar> };
```

### EnvVar

```typescript
type EnvVar = {
  required: boolean;
  description: string;
  default?: string;
};
```

### JsonPrimitive

```typescript
export type JsonPrimitive = string | number | boolean | null;
```

### JsonValue

```typescript
export type JsonValue =
  | JsonPrimitive
  | { [key: string]: JsonValue }
  | JsonValue[];
```

### KnowledgeBuilder

```typescript
export type KnowledgeBuilder = {
  name?: string;
  version?: string;
};
```

### KnowledgeContext

```typescript
export type KnowledgeContext = {
  document_count?: number;
  total_bytes?: number;
  content_hash?: string;
};
```

### KnowledgeCorpus

```typescript
export type KnowledgeCorpus = {
  chunks_path?: string;
  sources_path?: string;
  chunk_count?: number;
  source_count?: number;
  content_hash?: string;
};
```

### KnowledgeDocument

```typescript
export type KnowledgeDocument = {
  path: string;
  content_type?: string;
  role?: string;
  description?: string;
  bytes?: number;
  sha256?: string;
};
```

### KnowledgeEmbedding

```typescript
export type KnowledgeEmbedding = {
  id?: string;
  provider?: string;
  model?: string;
  dimensions?: number;
  metric?: string;
  normalized?: boolean;
  vectors_path?: string;
  vector_count?: number;
  vectors_hash?: string;
};
```

### KnowledgeIndex

```typescript
export type KnowledgeIndex = {
  id?: string;
  type?: string;
  path?: string;
  embedding_id?: string;
  generated_by?: string;
};
```

### KnowledgeMeta

```typescript
export type KnowledgeMeta = {
  kind: "knowledge";
  name: string;
  version: string;
  description?: string;
  knowledge: KnowledgeMetadata;
};
```

### KnowledgeMetadata

```typescript
export type KnowledgeMetadata = {
  mode: KnowledgeMode;
  content_type?: string;
  language?: string;
  documents?: KnowledgeDocument[];
  context?: KnowledgeContext;
  corpus?: KnowledgeCorpus;
  embedding?: KnowledgeEmbedding;
  indexes?: KnowledgeIndex[];
  retrieval?: KnowledgeRetrieval;
  provenance?: KnowledgeProvenance;
};
```

### KnowledgeMode

```typescript
export type KnowledgeMode = "context" | "vector";
```

### KnowledgeProvenance

```typescript
export type KnowledgeProvenance = {
  sources_manifest_path?: string;
  generated_at?: string;
  builder?: KnowledgeBuilder;
};
```

### KnowledgeRetrieval

```typescript
export type KnowledgeRetrieval = {
  strategy?: string;
  default_top_k?: number;
  default_score_threshold?: number;
  return_citations?: boolean;
};
```

### LoadAgentOptions

```typescript
export type LoadAgentOptions = {
  agentDirOverride?: string;
  skillDirOverride?: string;
  toolDirOverride?: string;
  knowledgeDirOverride?: string;
  memoryDirOverride?: string;
  profileDirOverride?: string;
  loopDirOverride?: string;
  lockfileOverride?: string;
};
```

### LoadedAgent

```typescript
export type LoadedAgent = {
  root: string;
  manifestPath: string;
  manifest: AgentMeta;
  resolvedTools: ResolvedAgentToolRef[];
  resolvedSkills: ResolvedAgentSkillRef[];
  resolvedKnowledge: ResolvedAgentKnowledgeRef[];
  resolvedMemory: ResolvedAgentMemoryRef[];
  resolvedProfiles: ResolvedAgentProfileRef[];
  resolvedLoop: ResolvedAgentLoopRef | null;
  reserved: ReservedReferences;
};
```

### LoadedKnowledge

```typescript
export type LoadedKnowledge = {
  kind: "knowledge";
  name: string;
  version: string;
  description?: string;
  root: string;
  manifestPath: string;
  manifest: KnowledgeMeta;
  knowledge: KnowledgeMetadata;
  documentPaths: string[];
  chunksPath: string | null;
  sourcesPath: string | null;
  vectorsPath: string | null;
  indexPaths: string[];
  provenancePath: string | null;
};
```

### LoadedLoop

```typescript
export type LoadedLoop = {
  kind: "loop";
  name: string;
  version: string;
  description?: string;
  root: string;
  manifestPath: string;
  manifest: LoopMeta;
  loop: LoopMetadata;
};
```

### LoadedMemory

```typescript
export type LoadedMemory = {
  kind: "memory";
  name: string;
  version: string;
  description?: string;
  root: string;
  manifestPath: string;
  manifest: MemoryMeta;
  memory: MemoryMetadata;
  buildPath: string;
  build: MemoryBuildMetadata;
  contractIndexPath: string;
  contractIndex: MemoryContractIndex;
  sourceSchemaPaths: string[];
  contracts: LoadedMemoryContractRef[];
};
```

### LoadedMemoryContractRef

```typescript
export type LoadedMemoryContractRef = {
  space: string;
  recordType: string;
  schemaVersion: string;
  model: string;
  sourceSchemaPath: string;
  path: string;
  sha256: string;
};
```

### LoadedProfile

```typescript
export type LoadedProfile = {
  kind: "profile";
  name: string;
  version: string;
  description?: string;
  root: string;
  manifestPath: string;
  manifest: ProfileMeta;
  profile: ProfileMetadata;
};
```

### LoadedSkill

```typescript
export type LoadedSkill = {
  kind: "skill";
  name: string;
  version: string;
  description?: string;
  root: string;
  manifestPath: string;
  manifest: SkillMeta;
  skill: SkillMetadata;
  entrypointPath: string;
  entrypointContent: string;
  references: string[];
  scripts: string[];
  resolvedTools: ResolvedAgentToolRef[];
};
```

### LoadKnowledgeOptions

```typescript
export type LoadKnowledgeOptions = {
  knowledgeDirOverride?: string;
};
```

### LoadLoopOptions

```typescript
export type LoadLoopOptions = {
  loopDirOverride?: string;
};
```

### LoadMemoryOptions

```typescript
export type LoadMemoryOptions = {
  memoryDirOverride?: string;
};
```

### LoadOptions

```typescript
export type LoadOptions = {
  withMeta?: boolean;
  // optional overrides
  timeoutMs?: number; // hard cap per-invoke
  toolDirOverride?: string; // for tests/custom layouts
  env?: Record<string, string>; // merged into process env
};
```

### LoadProfileOptions

```typescript
export type LoadProfileOptions = {
  profileDirOverride?: string;
};
```

### LoadSkillOptions

```typescript
export type LoadSkillOptions = {
  skillDirOverride?: string;
  toolDirOverride?: string;
  lockfileOverride?: string;
};
```

### LoopCheckpoint

```typescript
export type LoopCheckpoint = {
  id: string;
  type: "approval";
  before_phase: string;
  on_reject: string;
};
```

### LoopErrorPolicy

```typescript
export type LoopErrorPolicy = {
  tool_failure?: LoopToolFailurePolicy;
  phase_failure?: LoopPhaseFailurePolicy;
};
```

### LoopLimits

```typescript
export type LoopLimits = {
  max_steps?: number;
};
```

### LoopMeta

```typescript
export type LoopMeta = {
  kind: "loop";
  name: string;
  version: string;
  description?: string;
  loop: LoopMetadata;
};
```

### LoopMetadata

```typescript
export type LoopMetadata = {
  archetype?: string;
  entry_phase: string;
  limits?: LoopLimits;
  phases: LoopPhase[];
  transitions: LoopTransition[];
  checkpoints?: LoopCheckpoint[];
  error_policy?: LoopErrorPolicy;
};
```

### LoopOutcome

```typescript
export type LoopOutcome = {
  id: string;
  description: string;
};
```

### LoopPhase

```typescript
export type LoopPhase = {
  id: string;
  objective: string;
  access?: LoopPhaseAccess;
  outcomes?: LoopOutcome[];
};
```

### LoopPhaseAccess

```typescript
export type LoopPhaseAccess = {
  tools?: boolean;
  knowledge?: boolean;
  memory?: LoopPhaseAccessMemory;
};
```

### LoopPhaseAccessMemory

```typescript
export type LoopPhaseAccessMemory = {
  read?: boolean;
  write?: boolean;
};
```

### LoopPhaseFailurePolicy

```typescript
export type LoopPhaseFailurePolicy = {
  action: "abort" | "handoff";
};
```

### LoopToolFailurePolicy

```typescript
export type LoopToolFailurePolicy =
  | {
      action: "retry";
      max_retries: number;
      on_exhausted: "fail_phase" | "abort" | "handoff";
    }
  | {
      action: "fail_phase" | "abort" | "handoff";
    };
```

### LoopTransition

```typescript
export type LoopTransition = {
  from: string;
  on: string;
  to: string;
};
```

### MemoryBuildMetadata

```typescript
export type MemoryBuildMetadata = {
  type: string;
  format_version: number;
  built_at?: string;
  agentpm_version?: string;
  manifest_path: string;
  source_manifest_hash: string;
  source_schemas?: MemoryBuildSourceSchemaEntry[];
  source_schemas_hash: string;
  source_contract_inputs_hash: string;
  contracts_index_hash: string;
  contracts_hash: string;
  contract_count: number;
};
```

### MemoryBuildSourceSchemaEntry

```typescript
export type MemoryBuildSourceSchemaEntry = {
  path: string;
  sha256: string;
};
```

### MemoryCapacity

```typescript
export type MemoryCapacity = {
  max_records?: number;
};
```

### MemoryConstraints

```typescript
export type MemoryConstraints = {
  append_only?: boolean;
};
```

### MemoryContractIndex

```typescript
export type MemoryContractIndex = {
  type: string;
  format_version: number;
  contracts: MemoryContractIndexEntry[];
};
```

### MemoryContractIndexEntry

```typescript
export type MemoryContractIndexEntry = {
  space: string;
  record_type: string;
  schema_version: string;
  model: string;
  source_schema: string;
  path: string;
  sha256: string;
};
```

### MemoryContractSchema

```typescript
export type MemoryContractSchema = Record<string, unknown>;
```

### MemoryMeta

```typescript
export type MemoryMeta = {
  kind: "memory";
  name: string;
  version: string;
  description?: string;
  memory: MemoryMetadata;
};
```

### MemoryMetadata

```typescript
export type MemoryMetadata = {
  scopes: Record<string, MemoryScope>;
  record_types: Record<string, MemoryRecordType>;
  spaces: Record<string, MemorySpace>;
  operations?: Record<string, MemoryOperation>;
};
```

### MemoryOperation

```typescript
export type MemoryOperation = {
  type: string;
  description?: string;
  inputs?: MemoryOperationRef[];
  output?: MemoryOperationRef;
  output_mode?: string;
  targets?: MemoryOperationTarget[];
  trigger?: MemoryOperationTrigger;
  source_handling?: string;
  preserve_provenance?: boolean;
  cascade_derived_records?: boolean;
};
```

### MemoryOperationRef

```typescript
export type MemoryOperationRef = {
  space: string;
  record_type: string;
};
```

### MemoryOperationTarget

```typescript
export type MemoryOperationTarget = {
  space: string;
  record_type: string;
};
```

### MemoryOperationTrigger

```typescript
export type MemoryOperationTrigger = {
  type: string;
  space?: string;
  threshold?: number;
  every?: string;
};
```

### MemoryRecordType

```typescript
export type MemoryRecordType = {
  description?: string;
  schema: string;
  version: string;
};
```

### MemoryRetention

```typescript
export type MemoryRetention = {
  ttl?: string;
  on_expire?: string;
};
```

### MemoryRetrieval

```typescript
export type MemoryRetrieval = {
  modes: string[];
};
```

### MemoryScope

```typescript
export type MemoryScope = {
  description?: string;
};
```

### MemorySpace

```typescript
export type MemorySpace = {
  description?: string;
  model: string;
  scope: string[];
  record_types: string[];
  retrieval: MemoryRetrieval;
  capacity?: MemoryCapacity;
  retention?: MemoryRetention;
  constraints?: MemoryConstraints;
};
```

### ProfileAudience

```typescript
export type ProfileAudience = {
  description?: string;
  assumed_knowledge?: string;
  adaptation?: string[];
};
```

### ProfileCapabilityHints

```typescript
export type ProfileCapabilityHints = {
  tool_use?: boolean;
  structured_output?: boolean;
  multimodal_input?: boolean;
};
```

### ProfileCommunication

```typescript
export type ProfileCommunication = {
  tone: string[];
  verbosity: "concise" | "balanced" | "detailed";
  guidelines?: string[];
  formatting?: string[];
  vocabulary?: ProfileVocabulary;
};
```

### ProfileCompatibility

```typescript
export type ProfileCompatibility = {
  minimum_context_tokens?: number;
  requires?: ProfileCapabilityHints;
  recommends?: ProfileCapabilityHints;
};
```

### ProfileConstraint

```typescript
export type ProfileConstraint = {
  id: string;
  strength: "required" | "preferred";
  instruction: string;
};
```

### ProfileIdentity

```typescript
export type ProfileIdentity = {
  role: string;
  description?: string;
  expertise?: string[];
};
```

### ProfileMeta

```typescript
export type ProfileMeta = {
  kind: "profile";
  name: string;
  version: string;
  description?: string;
  profile: ProfileMetadata;
};
```

### ProfileMetadata

```typescript
export type ProfileMetadata = {
  identity: ProfileIdentity;
  objectives: string[];
  principles?: string[];
  audience?: ProfileAudience;
  communication: ProfileCommunication;
  boundaries?: string[];
  constraints?: ProfileConstraint[];
  compatibility?: ProfileCompatibility;
};
```

### ProfileVocabulary

```typescript
export type ProfileVocabulary = {
  prefer?: string[];
  avoid?: string[];
};
```

### ReservedReferences

```typescript
export type ReservedReferences = {
  knowledge: DependencyReference[];
  memory: DependencyReference[];
  profiles: DependencyReference[];
};
```

### ResolvedAgentKnowledgeRef

```typescript
export type ResolvedAgentKnowledgeRef = {
  packageKey: string;
  kind: "knowledge";
  name: string;
  version: string;
  integrity: string;
  mode: KnowledgeMode | null;
  root: string | null;
  manifestPath: string | null;
};
```

### ResolvedAgentLoopRef

```typescript
export type ResolvedAgentLoopRef = {
  packageKey: string;
  kind: "loop";
  name: string;
  version: string;
  integrity: string;
  root: string | null;
  manifestPath: string | null;
};
```

### ResolvedAgentMemoryRef

```typescript
export type ResolvedAgentMemoryRef = {
  packageKey: string;
  kind: "memory";
  name: string;
  version: string;
  integrity: string;
  root: string | null;
  manifestPath: string | null;
};
```

### ResolvedAgentProfileRef

```typescript
export type ResolvedAgentProfileRef = {
  packageKey: string;
  kind: "profile";
  name: string;
  version: string;
  integrity: string;
  root: string | null;
  manifestPath: string | null;
};
```

### ResolvedAgentSkillRef

```typescript
export type ResolvedAgentSkillRef = {
  packageKey: string;
  kind: "skill";
  name: string;
  version: string;
  integrity: string;
  root: string | null;
  manifestPath: string | null;
};
```

### ResolvedAgentToolRef

```typescript
export type ResolvedAgentToolRef = {
  packageKey: string;
  kind: "tool";
  name: string;
  version: string;
  integrity: string;
  root: string | null;
  manifestPath: string | null;
};
```

### Runtime

```typescript
type Runtime = {
  type: string;
  version: string;
};
```

### SkillCompatibility

```typescript
export type SkillCompatibility = {
  model_families?: string[];
  runtimes?: string[];
  environments?: string[];
  export_targets?: string[];
};
```

### SkillMeta

```typescript
export type SkillMeta = {
  kind: "skill";
  name: string;
  version: string;
  description?: string;
  tools?: DependencyReference[];
  skill: SkillMetadata;
};
```

### SkillMetadata

```typescript
export type SkillMetadata = {
  entrypoint: string;
  references?: string[];
  scripts?: string[];
  compatibility?: SkillCompatibility;
};
```

### ToolMeta

```typescript
export type ToolMeta = {
  name: string;
  version: string;
  description?: string;
  inputs?: JsonValue;
  outputs?: JsonValue;
  runtime?: Runtime;
  environment?: Environment;
};
```

## Source

**Tested with:** SDK **0.1.18** and CLI **0.1.48**. Source: [loader implementation](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/index.ts).
