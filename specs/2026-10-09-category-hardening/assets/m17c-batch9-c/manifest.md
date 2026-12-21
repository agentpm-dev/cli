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

| Field         | Type            | Required / default | Meaning and constraints                                                                                                   |
| ------------- | --------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `standard`    | object          | Required           | Exactly `{ "id": "agentpm", "version": "1.0.0" }` for this contract. No extra properties.                                 |
| `kind`        | string          | Required           | `agent`, `tool`, `skill`, `knowledge`, `memory`, `profile`, `loop` or `template`.                                         |
| `name`        | string          | Required           | Local lowercase name: starts with a letter, then letters/digits/hyphens; 1–64 characters. No namespace or version suffix. |
| `version`     | string          | Required           | Full `major.minor.patch`; optional SemVer prerelease/build suffix.                                                        |
| `description` | string          | Required           | Nonblank package purpose; whitespace alone is invalid.                                                                    |
| `$schema`     | URI string      | Optional           | Version-pinned editor schema hint; does not choose the validation standard.                                               |
| `readme`      | nonempty string | Optional           | Packaged README path. If declared, its content must be present when packaging.                                            |
| `license`     | object          | Optional           | Optional nonempty `spdx` expression and/or package-relative `file`. Unknown properties rejected.                          |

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

## Agent Package (`agent`)

Dependencies declare membership; bindings determine where those Components participate. Global and active-phase bindings combine additively, including Skill-inherited Tools; they do not invoke capabilities or override Loop restrictions. Phase bindings require a Loop declaration and phase names from its selected release.

| Field       | Type / accepted values                   | Required / default | Meaning and constraints                                                               |
| ----------- | ---------------------------------------- | ------------------ | ------------------------------------------------------------------------------------- |
| `tools`     | array of [packageRef](#packageref)       | Optional           | References to executable Tool packages.                                               |
| `skills`    | array of [packageRef](#packageref)       | Optional           | Declared Skill dependencies.                                                          |
| `knowledge` | array of [packageRef](#packageref)       | Optional           | Knowledge dependency references on an Agent; content metadata on a Knowledge package. |
| `memory`    | array of [packageRef](#packageref)       | Optional           | Memory Blueprint references on an Agent; Blueprint metadata on a Memory package.      |
| `profiles`  | array of [packageRef](#packageref)       | Optional           | Instruction Profile dependencies. Singular profile is metadata on its own kind.       |
| `loop`      | [packageRef](#packageref)                | Optional           | One Loop dependency on an Agent; authored graph metadata on a Loop package.           |
| `bindings`  | [agentBindings](#agentbindings)          | Optional           | Where the Agent's declared Components participate; does not introduce dependencies.   |
| `examples`  | array of [promptExample](#promptexample) | Optional           | Author-supplied title/prompt pairs for representative uses.                           |

### Minimal Agent Package manifest

This complete definition assumes its declared supporting files exist. It is not a complete project scaffold.

```json title="Minimal Agent Package agent.json"
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "agent",
  "name": "reference-agent",
  "version": "0.1.0",
  "description": "A small agent reference example."
}
```

For a complete authored project, see the [Agent Package guide](/docs/v0.2/start/build-an-agent-package).

### Agent Package field definitions

:::details[Agent Package nested field definitions]

#### packageRef

Accepted shape: string or object.

**Variant 1**

Accepted shape: string. minLength: 1 Must match the pattern in the normative schema.

**Variant 2**

| Field     | Type / accepted values | Required / default | Meaning and constraints                                        |
| --------- | ---------------------- | ------------------ | -------------------------------------------------------------- |
| `name`    | string                 | Required           | minLength: `1` Must match the pattern in the normative schema. |
| `version` | string                 | Optional           | Must match the pattern in the normative schema.                |

#### agentBindings

| Field              | Type / accepted values                         | Required / default | Meaning and constraints                                                                                     |
| ------------------ | ---------------------------------------------- | ------------------ | ----------------------------------------------------------------------------------------------------------- |
| `global`           | [agentBindingScope](#agentbindingscope)        | Optional           | Optional Agent-global authored package bindings.                                                            |
| `phases`           | map of [agentBindingScope](#agentbindingscope) | Optional           | Optional phase-scoped authored package bindings keyed by authored Loop phase identifier. minProperties: `1` |
| `mcp`              | array of [agentMcpBinding](#agentmcpbinding)   | Optional           | Optional named MCP surfaces for bound Tool packages. minItems: `1`                                          |
| `consumer_context` | [agentConsumerContext](#agentconsumercontext)  | Optional           | Optional consumer-owned context metadata.                                                                   |

#### promptExample

| Field    | Type / accepted values | Required / default | Meaning and constraints |
| -------- | ---------------------- | ------------------ | ----------------------- |
| `title`  | string                 | Required           | minLength: `1`          |
| `prompt` | string                 | Required           | minLength: `1`          |

#### agentBindingScope

| Field       | Type / accepted values                                          | Required / default | Meaning and constraints                                                                         |
| ----------- | --------------------------------------------------------------- | ------------------ | ----------------------------------------------------------------------------------------------- |
| `tools`     | [agentBindingPackageIdentities](#agentbindingpackageidentities) | Optional           | Optional versionless Tool package identities associated with this binding scope.                |
| `skills`    | [agentBindingPackageIdentities](#agentbindingpackageidentities) | Optional           | Optional versionless Skill package identities associated with this binding scope.               |
| `knowledge` | [agentBindingPackageIdentities](#agentbindingpackageidentities) | Optional           | Optional versionless Knowledge package identities associated with this binding scope.           |
| `memory`    | array of [agentMemoryBinding](#agentmemorybinding)              | Optional           | Optional Memory binding metadata associated with this binding scope. minItems: `1`              |
| `profiles`  | [agentBindingPackageIdentities](#agentbindingpackageidentities) | Optional           | Optional versionless Instruction Profile package identities associated with this binding scope. |

#### stableKebabId

Stable lowercase kebab-case identifier used by Loop phases, outcomes, checkpoints, MCP surfaces, and Profile constraints.

Accepted shape: string. Must match the pattern in the normative schema.

#### agentMcpBinding

| Field   | Type / accepted values                                          | Required / default | Meaning and constraints                                                                         |
| ------- | --------------------------------------------------------------- | ------------------ | ----------------------------------------------------------------------------------------------- |
| `id`    | [stableKebabId](#stablekebabid)                                 | Required           | Required stable identifier for the named MCP surface.                                           |
| `tools` | [agentBindingPackageIdentities](#agentbindingpackageidentities) | Required           | Required non-empty unique versionless Tool package identities exposed through this MCP surface. |

#### agentConsumerContext

| Field  | Type / accepted values                | Required / default | Meaning and constraints                                         |
| ------ | ------------------------------------- | ------------------ | --------------------------------------------------------------- |
| `file` | [safeRelativePath](#saferelativepath) | Required           | Required safe relative path to the consumer-owned context file. |

#### agentBindingPackageIdentities

Accepted shape: array of [packageIdentity](#packageidentity). minItems: 1 uniqueItems: true

#### agentMemoryBinding

| Field        | Type / accepted values              | Required / default | Meaning and constraints                                                                                      |
| ------------ | ----------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------ |
| `package`    | [packageIdentity](#packageidentity) | Required           | Required versionless Memory Blueprint package identity.                                                      |
| `spaces`     | array of [memoryKey](#memorykey)    | Optional           | Optional unique Memory space identifiers associated with this binding. minItems: `1` uniqueItems: `true`     |
| `operations` | array of [memoryKey](#memorykey)    | Optional           | Optional unique Memory operation identifiers associated with this binding. minItems: `1` uniqueItems: `true` |

#### safeRelativePath

Accepted shape: string. minLength: 1 Must match the pattern in the normative schema.

#### packageIdentity

Versionless package identity used by Agent bindings to reference already-declared dependencies.

Accepted shape: string. minLength: 1 Must match the pattern in the normative schema.

#### memoryKey

Stable identifier used for Memory Blueprint scopes, record types, spaces, and operations.

Accepted shape: string. Must match the pattern in the normative schema.

:::

## Tool (`tool`)

`environment` is shown here because its invocation behavior applies to Tools, even though the field is valid on other kinds. See [Tool execution](tool-execution) for process I/O, interpreter selection and environment precedence.

| Field         | Type / accepted values | Required / default | Meaning and constraints                                                                                                                                                                                                                    |
| ------------- | ---------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `entrypoint`  | [object](#entrypoint)  | Required           | Interpreter command and ordered process arguments; optional working directory, timeout and environment overlays. Unknown properties rejected.                                                                                              |
| `inputs`      | object                 | Required           | JSON Schema for the one input JSON value.                                                                                                                                                                                                  |
| `outputs`     | object                 | Required           | JSON Schema for the one output JSON value.                                                                                                                                                                                                 |
| `files`       | array of string        | Required           | Literal package-relative files or directories to include; no globs. minItems: `1`                                                                                                                                                          |
| `runtime`     | [runtime](#runtime)    | Optional           | Optional interpreter family/minimum version and Python distribution requirements.                                                                                                                                                          |
| `environment` | [object](#environment) | Optional           | vars declares Tool environment variables: required boolean required, required string description and optional string default. The field is valid on other kinds but has no process-invocation behavior there. Unknown properties rejected. |

### Minimal Tool manifest

This complete definition assumes its declared supporting files exist. It is not a complete project scaffold.

```json title="Minimal Tool agent.json"
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "tool",
  "name": "reference-tool",
  "version": "0.1.0",
  "description": "Echo a JSON value.",
  "entrypoint": {
    "args": [
      "main.py"
    ],
    "command": "python3"
  },
  "files": [
    "main.py"
  ],
  "inputs": {},
  "outputs": {},
  "runtime": {
    "type": "python",
    "version": "3"
  }
}
```

For a complete authored project, see the [Tool guide](/docs/v0.2/components/tools/author).

### Tool field definitions

:::details[Tool nested field definitions]

#### environment

| Field  | Type / accepted values   | Required / default | Meaning and constraints                                                                                              |
| ------ | ------------------------ | ------------------ | -------------------------------------------------------------------------------------------------------------------- |
| `vars` | map of [envVar](#envvar) | Optional           | Maps uppercase variable names (letters, digits and underscores, starting with a letter) to environment declarations. |

#### entrypoint

| Field        | Type / accepted values                         | Required / default | Meaning and constraints                                                                                    |
| ------------ | ---------------------------------------------- | ------------------ | ---------------------------------------------------------------------------------------------------------- |
| `command`    | node / nodejs / python / python3 or JSON value | Required           | Bare interpreter name or absolute path to it.                                                              |
| `args`       | array of string                                | Required           | minItems: `1`                                                                                              |
| `cwd`        | string                                         | Optional           | Working directory relative to the installed Tool root. AgentPM uses . when omitted.                        |
| `timeout_ms` | number                                         | Optional           | Process timeout in milliseconds. AgentPM uses 60000 when omitted; an invocation override takes precedence. |
| `env`        | object                                         | Optional           | Fixed environment overlays for the Tool process. AgentPM uses an empty map when omitted.                   |

#### runtime

| Field          | Type / accepted values | Required / default | Meaning and constraints                                                          |
| -------------- | ---------------------- | ------------------ | -------------------------------------------------------------------------------- |
| `type`         | python / node          | Required           | Interpreter family; must agree with the entrypoint command.                      |
| `version`      | string                 | Required           | Minimum required runtime version Must match the pattern in the normative schema. |
| `dependencies` | array of string        | Optional           | Python-only distribution requirements resolved by AgentPM.                       |

Conditional constraint (`allOf`):

```json
[
  {
    "if": {
      "properties": {
        "type": {
          "const": "node"
        }
      },
      "required": [
        "type"
      ]
    },
    "then": {
      "not": {
        "required": [
          "dependencies"
        ]
      }
    }
  }
]
```

#### envVar

| Field         | Type / accepted values | Required / default                   | Meaning and constraints                                                                               |
| ------------- | ---------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| `required`    | boolean                | Required; schema annotation: `false` | Whether the variable must be present after Tool environment merging. An empty value is still present. |
| `description` | string                 | Required                             | Purpose of this environment variable.                                                                 |
| `default`     | string                 | Optional                             | Fallback used only when the variable is absent from the ambient Tool environment.                     |

:::

## Skill (`skill`)

`SKILL.md` is a conventional instructions filename, not a required basename. Binding a Skill does not execute its supporting scripts or bypass Loop access rules.

| Field   | Type / accepted values               | Required / default | Meaning and constraints                                   |
| ------- | ------------------------------------ | ------------------ | --------------------------------------------------------- |
| `skill` | [skillMetadata](#skillmetadata)      | Required           | Instructions entrypoint and supporting resource metadata. |
| `tools` | array of [packageRef](#packageref-1) | Optional           | References to executable Tool packages.                   |

### Minimal Skill manifest

This complete definition assumes its declared supporting files exist. It is not a complete project scaffold.

```json title="Minimal Skill agent.json"
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "skill",
  "name": "reference-skill",
  "version": "0.1.0",
  "description": "A small skill reference example.",
  "skill": {
    "entrypoint": "SKILL.md"
  }
}
```

For a complete authored project, see the [Skill guide](/docs/v0.2/components/skills).

### Skill field definitions

:::details[Skill nested field definitions]

#### skillMetadata

Skill-specific metadata describing the primary authored instructions and any supporting files packaged with the Skill.

| Field           | Type / accepted values                           | Required / default | Meaning and constraints                                                                         |
| --------------- | ------------------------------------------------ | ------------------ | ----------------------------------------------------------------------------------------------- |
| `entrypoint`    | [safeRelativePath](#saferelativepath-1)          | Required           | Required relative path to the main Skill instructions file, typically SKILL.md.                 |
| `references`    | array of [safeRelativePath](#saferelativepath-1) | Optional           | Optional additional authored reference files that support the Skill instructions.               |
| `scripts`       | array of [safeRelativePath](#saferelativepath-1) | Optional           | Optional helper scripts packaged with the Skill for local execution or demonstration.           |
| `compatibility` | [skillCompatibility](#skillcompatibility)        | Optional           | Optional descriptive compatibility hints for models, runtimes, environments, or export targets. |

#### packageRef

Accepted shape: string or object.

**Variant 1**

Accepted shape: string. minLength: 1 Must match the pattern in the normative schema.

**Variant 2**

| Field     | Type / accepted values | Required / default | Meaning and constraints                                        |
| --------- | ---------------------- | ------------------ | -------------------------------------------------------------- |
| `name`    | string                 | Required           | minLength: `1` Must match the pattern in the normative schema. |
| `version` | string                 | Optional           | Must match the pattern in the normative schema.                |

#### safeRelativePath

Accepted shape: string. minLength: 1 Must match the pattern in the normative schema.

#### skillCompatibility

Descriptive compatibility metadata for a Skill. These values are informational and not runtime-enforced.

| Field            | Type / accepted values                                          | Required / default | Meaning and constraints                                                                            |
| ---------------- | --------------------------------------------------------------- | ------------------ | -------------------------------------------------------------------------------------------------- |
| `model_families` | array of string                                                 | Optional           | Optional open-ended model family labels the Skill was authored or reviewed against.                |
| `runtimes`       | array of agentpm-run / shell / python-sdk / node-sdk / markdown | Optional           | Optional known runtimes or execution surfaces this Skill is intended to work well with.            |
| `environments`   | array of string                                                 | Optional           | Optional open-ended operating system, shell, or workspace environment labels assumed by the Skill. |

:::

## Knowledge (`knowledge`)

Context mode packages documents; vector mode packages a prepared corpus and its embedding identity. See [Knowledge formats](knowledge-formats) for payloads and build-derived counts, hashes and index metadata.

| Field       | Type / accepted values                  | Required / default | Meaning and constraints                                                               |
| ----------- | --------------------------------------- | ------------------ | ------------------------------------------------------------------------------------- |
| `knowledge` | [knowledgeMetadata](#knowledgemetadata) | Required           | Knowledge dependency references on an Agent; content metadata on a Knowledge package. |

### Minimal Knowledge manifest

This complete definition assumes its declared supporting files exist. It is not a complete project scaffold.

```json title="Minimal Knowledge agent.json"
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "knowledge",
  "name": "reference-knowledge",
  "version": "0.1.0",
  "description": "A small knowledge reference example.",
  "knowledge": {
    "content_type": "documentation",
    "documents": [
      {
        "content_type": "text/markdown",
        "description": "Starter context document.",
        "path": "knowledge/docs/context.md",
        "role": "context"
      }
    ],
    "mode": "context",
    "retrieval": {
      "strategy": "full_context"
    }
  }
}
```

For a complete authored project, see the [Knowledge guide](/docs/v0.2/components/knowledge).

### Knowledge field definitions

:::details[Knowledge nested field definitions]

#### knowledgeMetadata

| Field          | Type / accepted values                           | Required / default | Meaning and constraints                                                                                                      |
| -------------- | ------------------------------------------------ | ------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `mode`         | context / vector                                 | Required           | Required Knowledge artifact mode. Use context for direct-context document bundles and vector for prepared retrieval corpora. |
| `content_type` | string                                           | Optional           | Optional high-level content classification for the Knowledge artifact, such as documentation or policy. minLength: `1`       |
| `language`     | string                                           | Optional           | Optional primary language label for the packaged content. minLength: `1`                                                     |
| `documents`    | array of [knowledgeDocument](#knowledgedocument) | Optional           | Declared documents packaged for direct context loading in context mode.                                                      |
| `context`      | [knowledgeContext](#knowledgecontext)            | Optional           | Optional build-derived aggregate metadata for context-mode documents.                                                        |
| `corpus`       | [knowledgeCorpus](#knowledgecorpus)              | Optional           | Vector-mode corpus metadata describing packaged chunks and sources.                                                          |
| `chunking`     | [knowledgeChunking](#knowledgechunking)          | Optional           | Optional descriptive metadata about how the vector corpus was chunked.                                                       |
| `embedding`    | [knowledgeEmbedding](#knowledgeembedding)        | Optional           | Vector-mode embedding metadata describing the packaged vectors.                                                              |
| `indexes`      | array of [knowledgeIndex](#knowledgeindex)       | Optional           | Optional packaged retrieval indexes associated with the vector corpus.                                                       |
| `retrieval`    | [knowledgeRetrieval](#knowledgeretrieval)        | Optional           | Optional retrieval defaults or strategy hints for consumers of the Knowledge artifact.                                       |
| `provenance`   | [knowledgeProvenance](#knowledgeprovenance)      | Optional           | Optional provenance metadata describing how the Knowledge artifact was generated.                                            |

**Variant 1**

| Field  | Type / accepted values | Required / default | Meaning and constraints                              |
| ------ | ---------------------- | ------------------ | ---------------------------------------------------- |
| `mode` | "context"              | Required           | Selects document content for direct context loading. |

**Variant 2**

| Field  | Type / accepted values | Required / default | Meaning and constraints                                      |
| ------ | ---------------------- | ------------------ | ------------------------------------------------------------ |
| `mode` | "vector"               | Required           | Selects a prepared vector corpus and its embedding identity. |

For `mode: "vector"`, `corpus` and `embedding` are required. The corpus must supply `chunks_path` and `sources_path`; the embedding must supply `id`, `provider`, `model`, `dimensions`, `metric`, `normalized` and `vectors_path`. Counts and hashes are build-derived. Context mode does not require those vector fields.

#### knowledgeDocument

| Field          | Type / accepted values                  | Required / default | Meaning and constraints                                                                                      |
| -------------- | --------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------ |
| `path`         | [safeRelativePath](#saferelativepath-2) | Required           | Required relative path to a packaged document intended for direct context loading.                           |
| `content_type` | string                                  | Optional           | Optional MIME type or content classification for the document. minLength: `1`                                |
| `role`         | string                                  | Optional           | Optional role label describing how the document should be used, such as context or reference. minLength: `1` |
| `description`  | string                                  | Optional           | Optional human-readable note about the purpose of the document. minLength: `1`                               |
| `bytes`        | integer                                 | Optional           | Optional build-derived byte size of the declared document. minimum: `0`                                      |
| `sha256`       | string                                  | Optional           | Optional build-derived content hash for the declared document. minLength: `1`                                |

#### knowledgeContext

| Field            | Type / accepted values | Required / default | Meaning and constraints                                                                |
| ---------------- | ---------------------- | ------------------ | -------------------------------------------------------------------------------------- |
| `document_count` | integer                | Optional           | Optional build-derived count of declared context documents. minimum: `0`               |
| `total_bytes`    | integer                | Optional           | Optional build-derived total byte size across declared context documents. minimum: `0` |
| `content_hash`   | string                 | Optional           | Optional build-derived aggregate content hash for the context corpus. minLength: `1`   |

#### knowledgeCorpus

| Field          | Type / accepted values                  | Required / default | Meaning and constraints                                                                          |
| -------------- | --------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------ |
| `chunks_path`  | [safeRelativePath](#saferelativepath-2) | Optional           | Relative path to the packaged chunks JSONL file for vector-mode Knowledge.                       |
| `sources_path` | [safeRelativePath](#saferelativepath-2) | Optional           | Relative path to the packaged sources JSONL file for vector-mode Knowledge.                      |
| `chunk_count`  | integer                                 | Optional           | Optional build-derived count of chunks in the vector corpus. minimum: `0`                        |
| `source_count` | integer                                 | Optional           | Optional build-derived count of unique sources in the vector corpus. minimum: `0`                |
| `content_hash` | string                                  | Optional           | Optional build-derived aggregate content hash for the chunks and sources payload. minLength: `1` |

#### knowledgeChunking

| Field        | Type / accepted values | Required / default | Meaning and constraints                                                                               |
| ------------ | ---------------------- | ------------------ | ----------------------------------------------------------------------------------------------------- |
| `strategy`   | string                 | Optional           | Optional open-ended label describing the chunking strategy used to prepare the corpus. minLength: `1` |
| `chunk_size` | integer                | Optional           | Optional chunk size used during corpus preparation. minimum: `1`                                      |
| `overlap`    | integer                | Optional           | Optional overlap size used during corpus preparation. minimum: `0`                                    |

#### knowledgeEmbedding

| Field          | Type / accepted values                  | Required / default | Meaning and constraints                                                                      |
| -------------- | --------------------------------------- | ------------------ | -------------------------------------------------------------------------------------------- |
| `id`           | string                                  | Required           | Required embedding payload identifier, used to associate vectors and indexes. minLength: `1` |
| `provider`     | string                                  | Required           | Required embedding provider label recorded for provenance and compatibility. minLength: `1`  |
| `model`        | string                                  | Required           | Required embedding model label recorded for provenance and compatibility. minLength: `1`     |
| `dimensions`   | integer                                 | Required           | Required vector dimensionality for the packaged embeddings. minimum: `1`                     |
| `metric`       | string                                  | Required           | Required similarity metric label for the packaged embeddings. minLength: `1`                 |
| `normalized`   | boolean                                 | Required           | Required flag indicating whether the packaged vectors are already normalized.                |
| `vectors_path` | [safeRelativePath](#saferelativepath-2) | Required           | Required relative path to the packaged raw vector payload.                                   |
| `vector_count` | integer                                 | Optional           | Optional build-derived number of vectors in the packaged embedding payload. minimum: `0`     |
| `vectors_hash` | string                                  | Optional           | Optional build-derived hash of the packaged vector payload. minLength: `1`                   |

#### knowledgeIndex

| Field          | Type / accepted values                  | Required / default | Meaning and constraints                                                                            |
| -------------- | --------------------------------------- | ------------------ | -------------------------------------------------------------------------------------------------- |
| `id`           | string                                  | Required           | Required index identifier, typically matching the default packaged retrieval index. minLength: `1` |
| `type`         | agentpm-local                           | Required           | Required index type label for the packaged retrieval index.                                        |
| `path`         | [safeRelativePath](#saferelativepath-2) | Required           | Required relative path to the packaged local retrieval index directory or file.                    |
| `embedding_id` | string                                  | Required           | Required embedding identifier that this index was built against. minLength: `1`                    |
| `generated_by` | string                                  | Optional           | Optional generator label recorded for provenance, such as agentpm knowledge build. minLength: `1`  |

#### knowledgeRetrieval

| Field                     | Type / accepted values | Required / default | Meaning and constraints                                                                                               |
| ------------------------- | ---------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------- |
| `strategy`                | string                 | Optional           | Optional open-ended retrieval strategy label, such as full_context, vector, or future hybrid variants. minLength: `1` |
| `default_top_k`           | integer                | Optional           | Optional default result count to use during vector retrieval. minimum: `1`                                            |
| `default_score_threshold` | number                 | Optional           | Optional score threshold hint for retrieval filtering.                                                                |
| `return_citations`        | boolean                | Optional           | Optional flag indicating whether retrieval consumers should return citations by default.                              |

#### knowledgeProvenance

| Field                   | Type / accepted values                  | Required / default | Meaning and constraints                                                                                   |
| ----------------------- | --------------------------------------- | ------------------ | --------------------------------------------------------------------------------------------------------- |
| `sources_manifest_path` | [safeRelativePath](#saferelativepath-2) | Optional           | Optional relative path to a detailed provenance or sources manifest packaged with the Knowledge artifact. |
| `generated_at`          | string                                  | Optional           | Optional timestamp indicating when the Knowledge artifact metadata was generated. format: `"date-time"`   |
| `builder`               | [knowledgeBuilder](#knowledgebuilder)   | Optional           | Optional builder metadata describing the process or tool that generated the packaged Knowledge metadata.  |

#### safeRelativePath

Accepted shape: string. minLength: 1 Must match the pattern in the normative schema.

#### knowledgeBuilder

| Field     | Type / accepted values | Required / default | Meaning and constraints |
| --------- | ---------------------- | ------------------ | ----------------------- |
| `name`    | string                 | Required           | minLength: `1`          |
| `version` | string                 | Optional           | minLength: `1`          |

:::

## Memory Blueprint (`memory`)

Space and operation references must agree with the declared Blueprint. A record type has its own contract version, separate from the package version; [Memory contracts](memory-contracts) defines its runtime envelope and generated schemas.

| Field    | Type / accepted values            | Required / default | Meaning and constraints                                                          |
| -------- | --------------------------------- | ------------------ | -------------------------------------------------------------------------------- |
| `memory` | [memoryMetadata](#memorymetadata) | Required           | Memory Blueprint references on an Agent; Blueprint metadata on a Memory package. |

### Minimal Memory Blueprint manifest

This complete definition assumes its declared supporting files exist. It is not a complete project scaffold.

```json title="Minimal Memory Blueprint agent.json"
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "memory",
  "name": "reference-memory",
  "version": "0.1.0",
  "description": "A small memory reference example.",
  "memory": {
    "record_types": {
      "user_preference": {
        "description": "Durable structured preferences for one user.",
        "schema": "schemas/user-preference.schema.json",
        "version": "1.0.0"
      }
    },
    "scopes": {
      "user": {
        "description": "The user whose memory is being retained."
      }
    },
    "spaces": {
      "profile": {
        "description": "The current durable profile for one user.",
        "model": "document",
        "record_types": [
          "user_preference"
        ],
        "retrieval": {
          "modes": [
            "key"
          ]
        },
        "scope": [
          "user"
        ]
      }
    }
  },
  "readme": "README.md"
}
```

For a complete authored project, see the [Memory Blueprint guide](/docs/v0.2/components/memory).

### Memory Blueprint field definitions

:::details[Memory Blueprint nested field definitions]

#### memoryMetadata

| Field          | Type / accepted values                  | Required / default | Meaning and constraints                                             |
| -------------- | --------------------------------------- | ------------------ | ------------------------------------------------------------------- |
| `scopes`       | [memoryScopes](#memoryscopes)           | Required           | Required reusable scope declarations for the Memory Blueprint.      |
| `record_types` | [memoryRecordTypes](#memoryrecordtypes) | Required           | Required record type declarations for the Memory Blueprint.         |
| `spaces`       | [memorySpaces](#memoryspaces)           | Required           | Required logical spaces declared by the Memory Blueprint.           |
| `operations`   | [memoryOperations](#memoryoperations)   | Optional           | Optional declarative lifecycle operations for the Memory Blueprint. |

#### memoryScopes

Author-declared reusable scope keys for the Memory Blueprint.

Map values: [memoryScope](#memoryscope).

#### memoryRecordTypes

Author-declared record type contracts for the Memory Blueprint.

Map values: [memoryRecordType](#memoryrecordtype).

#### memorySpaces

Author-declared logical spaces in the Memory Blueprint.

Map values: [memorySpace](#memoryspace).

#### memoryOperations

Optional declarative lifecycle operations for the Memory Blueprint.

Map values: [memoryOperation](#memoryoperation).

#### memoryKey

Stable identifier used for Memory Blueprint scopes, record types, spaces, and operations.

Accepted shape: string. Must match the pattern in the normative schema.

#### memoryScope

| Field         | Type / accepted values | Required / default | Meaning and constraints                                                      |
| ------------- | ---------------------- | ------------------ | ---------------------------------------------------------------------------- |
| `description` | string                 | Required           | Required human-readable description of the logical scope key. minLength: `1` |

#### memoryRecordType

| Field         | Type / accepted values                  | Required / default | Meaning and constraints                                                                                           |
| ------------- | --------------------------------------- | ------------------ | ----------------------------------------------------------------------------------------------------------------- |
| `version`     | string                                  | Required           | Required semantic version for the authored record content schema. Must match the pattern in the normative schema. |
| `description` | string                                  | Required           | Required human-readable description of the record type. minLength: `1`                                            |
| `schema`      | [safeRelativePath](#saferelativepath-3) | Required           | Required safe package-relative path to the Draft 2020-12 JSON Schema for the record content payload.              |

#### memorySpace

| Field          | Type / accepted values                  | Required / default | Meaning and constraints                                                                                                 |
| -------------- | --------------------------------------- | ------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| `description`  | string                                  | Required           | Required human-readable description of the logical memory space. minLength: `1`                                         |
| `model`        | document / collection / sequence        | Required           | Required logical storage model for the space.                                                                           |
| `record_types` | array of [memoryKey](#memorykey-1)      | Required           | Required unique list of record types permitted in the space. minItems: `1` uniqueItems: `true`                          |
| `scope`        | array of [memoryKey](#memorykey-1)      | Required           | Required ordered scope keys that define the logical identity of records in the space. minItems: `1` uniqueItems: `true` |
| `retrieval`    | [memoryRetrieval](#memoryretrieval)     | Required           | Required logical retrieval capabilities for the space.                                                                  |
| `capacity`     | [memoryCapacity](#memorycapacity)       | Optional           | Optional declarative capacity metadata for the space.                                                                   |
| `retention`    | [memoryRetention](#memoryretention)     | Optional           | Optional declarative retention metadata for the space.                                                                  |
| `constraints`  | [memoryConstraints](#memoryconstraints) | Optional           | Optional declarative constraints for the space.                                                                         |

#### memoryOperation

Supported declarative lifecycle operation contract for a Memory Blueprint.

Accepted shape: [memoryConsolidateOperation](#memoryconsolidateoperation) or [memoryTransformOperation](#memorytransformoperation) or [memoryDeleteOperation](#memorydeleteoperation).

#### safeRelativePath

Accepted shape: string. minLength: 1 Must match the pattern in the normative schema.

#### memoryRetrieval

| Field   | Type / accepted values                               | Required / default | Meaning and constraints                                                                                                         |
| ------- | ---------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `modes` | array of [memoryRetrievalMode](#memoryretrievalmode) | Required           | Required unique set of logical retrieval capabilities that a compatible runtime must support. minItems: `1` uniqueItems: `true` |

#### memoryCapacity

| Field         | Type / accepted values | Required / default | Meaning and constraints                                               |
| ------------- | ---------------------- | ------------------ | --------------------------------------------------------------------- |
| `max_records` | integer                | Required           | Optional declarative maximum record count for the space. minimum: `1` |

#### memoryRetention

| Field       | Type / accepted values | Required / default | Meaning and constraints                                                                                      |
| ----------- | ---------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------ |
| `ttl`       | string                 | Required           | Required ISO 8601 duration string describing how long active records should remain available. minLength: `1` |
| `on_expire` | delete / archive       | Required           | Required declarative behavior for expired records.                                                           |

#### memoryConstraints

| Field         | Type / accepted values | Required / default | Meaning and constraints                                                                                |
| ------------- | ---------------------- | ------------------ | ------------------------------------------------------------------------------------------------------ |
| `append_only` | boolean                | Optional           | Optional declarative constraint indicating that new records are appended rather than updated in place. |

#### memoryConsolidateOperation

| Field                 | Type / accepted values                             | Required / default | Meaning and constraints                                                                  |
| --------------------- | -------------------------------------------------- | ------------------ | ---------------------------------------------------------------------------------------- |
| `type`                | "consolidate"                                      | Required           | Operation converts one or more source records into a destination record.                 |
| `description`         | string                                             | Required           | Required human-readable description of the operation. minLength: `1`                     |
| `trigger`             | [memoryTrigger](#memorytrigger)                    | Required           | Required declarative trigger for the operation.                                          |
| `inputs`              | array of [memoryOperationRef](#memoryoperationref) | Required           | Required unique source space-and-record-type pairings. minItems: `1` uniqueItems: `true` |
| `output`              | [memoryOperationRef](#memoryoperationref)          | Required           | Required destination space-and-record-type pairing.                                      |
| `source_handling`     | [memorySourceHandling](#memorysourcehandling)      | Required           | Required declarative policy for source records after successful completion.              |
| `preserve_provenance` | boolean                                            | Required           | Required flag indicating whether derived records should retain source provenance.        |

#### memoryTransformOperation

| Field                 | Type / accepted values                             | Required / default                      | Meaning and constraints                                                                                                    |
| --------------------- | -------------------------------------------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `type`                | "transform"                                        | Required                                | Operation converts one source record contract into another record contract.                                                |
| `description`         | string                                             | Required                                | Required human-readable description of the operation. minLength: `1`                                                       |
| `trigger`             | [memoryTrigger](#memorytrigger)                    | Required                                | Required declarative trigger for the operation.                                                                            |
| `inputs`              | array of [memoryOperationRef](#memoryoperationref) | Required                                | Required single source space-and-record-type pairing. minItems: `1` maxItems: `1` uniqueItems: `true`                      |
| `output`              | [memoryOperationRef](#memoryoperationref)          | Required                                | Required destination space-and-record-type pairing.                                                                        |
| `source_handling`     | [memorySourceHandling](#memorysourcehandling)      | Required                                | Required declarative policy for source records after successful completion.                                                |
| `output_mode`         | create / replace_input                             | Optional; schema annotation: `"create"` | Optional transform output mode. create writes a new output record; replace_input updates the single input record in place. |
| `preserve_provenance` | boolean                                            | Required                                | Required flag indicating whether derived records should retain source provenance.                                          |

#### memoryDeleteOperation

| Field                     | Type / accepted values                                   | Required / default | Meaning and constraints                                                                                  |
| ------------------------- | -------------------------------------------------------- | ------------------ | -------------------------------------------------------------------------------------------------------- |
| `type`                    | "delete"                                                 | Required           | Operation declares a set of spaces that may be deleted as one lifecycle action.                          |
| `description`             | string                                                   | Required           | Required human-readable description of the operation. minLength: `1`                                     |
| `trigger`                 | [memoryTrigger](#memorytrigger)                          | Required           | Required declarative trigger for the operation.                                                          |
| `targets`                 | array of [memoryOperationTarget](#memoryoperationtarget) | Required           | Required unique set of target spaces affected by the delete operation. minItems: `1` uniqueItems: `true` |
| `cascade_derived_records` | boolean                                                  | Required           | Required flag indicating whether derived records should also be removed.                                 |

#### memoryRetrievalMode

Supported logical retrieval mode for a Memory space.

Accepted shape: key / filter / chronological / full_text / semantic.

#### memoryTrigger

Accepted shape: object or object or object or object.

**Variant 1**

| Field  | Type / accepted values | Required / default | Meaning and constraints                                                      |
| ------ | ---------------------- | ------------------ | ---------------------------------------------------------------------------- |
| `type` | "external"             | Required           | Operation is invoked by an external application, future binding, or harness. |

**Variant 2**

| Field       | Type / accepted values    | Required / default | Meaning and constraints                                             |
| ----------- | ------------------------- | ------------------ | ------------------------------------------------------------------- |
| `type`      | "record_count"            | Required           | Operation becomes eligible when a space reaches a record threshold. |
| `space`     | [memoryKey](#memorykey-1) | Required           | Declared space key monitored by the trigger.                        |
| `threshold` | integer                   | Required           | Required positive record threshold. minimum: `1`                    |

**Variant 3**

| Field   | Type / accepted values    | Required / default | Meaning and constraints                                                |
| ------- | ------------------------- | ------------------ | ---------------------------------------------------------------------- |
| `type`  | "capacity"                | Required           | Operation becomes eligible when a space reaches its declared capacity. |
| `space` | [memoryKey](#memorykey-1) | Required           | Declared space key monitored by the trigger.                           |

**Variant 4**

| Field   | Type / accepted values | Required / default | Meaning and constraints                                                      |
| ------- | ---------------------- | ------------------ | ---------------------------------------------------------------------------- |
| `type`  | "interval"             | Required           | Operation becomes eligible on a recurring elapsed-time interval.             |
| `every` | string                 | Required           | Required ISO 8601 duration string for the recurring interval. minLength: `1` |

#### memoryOperationRef

| Field         | Type / accepted values    | Required / default | Meaning and constraints                               |
| ------------- | ------------------------- | ------------------ | ----------------------------------------------------- |
| `space`       | [memoryKey](#memorykey-1) | Required           | Declared space key referenced by the operation.       |
| `record_type` | [memoryKey](#memorykey-1) | Required           | Declared record type key referenced by the operation. |

#### memorySourceHandling

Supported declarative source-handling policy for lifecycle operations.

Accepted shape: retain / retain_until_expiration / delete_after_success.

#### memoryOperationTarget

| Field   | Type / accepted values    | Required / default | Meaning and constraints                                     |
| ------- | ------------------------- | ------------------ | ----------------------------------------------------------- |
| `space` | [memoryKey](#memorykey-1) | Required           | Declared target space key referenced by a delete operation. |

:::

## Instruction Profile (`profile`)

An Instruction Profile provides behavioral guidance. Its constraints do not grant capabilities, change Loop transitions or create a sandbox.

| Field     | Type / accepted values              | Required / default | Meaning and constraints                                              |
| --------- | ----------------------------------- | ------------------ | -------------------------------------------------------------------- |
| `profile` | [profileMetadata](#profilemetadata) | Required           | Role, objectives, communication and optional behavioral constraints. |

### Minimal Instruction Profile manifest

This complete definition assumes its declared supporting files exist. It is not a complete project scaffold.

```json title="Minimal Instruction Profile agent.json"
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "profile",
  "name": "reference-profile",
  "version": "0.1.0",
  "description": "A small profile reference example.",
  "profile": {
    "communication": {
      "tone": [
        "clear",
        "helpful"
      ],
      "verbosity": "concise"
    },
    "identity": {
      "role": "Support assistant"
    },
    "objectives": [
      "Help the user reach a clear next step."
    ]
  },
  "readme": "README.md"
}
```

For a complete authored project, see the [Instruction Profile guide](/docs/v0.2/components/profiles).

### Instruction Profile field definitions

:::details[Instruction Profile nested field definitions]

#### profileMetadata

Structured Instruction Profile metadata describing role, priorities, communication posture, boundaries, and advisory constraints.

| Field           | Type / accepted values                           | Required / default | Meaning and constraints                                                                                                             |
| --------------- | ------------------------------------------------ | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `identity`      | [profileIdentity](#profileidentity)              | Required           | Required role-level identity the profile defines.                                                                                   |
| `objectives`    | array of string                                  | Required           | Required unique durable outcomes the role should generally prioritize across tasks. minItems: `1` uniqueItems: `true`               |
| `principles`    | array of string                                  | Optional           | Optional unique general decision-making principles that should apply across tasks. minItems: `1` uniqueItems: `true`                |
| `audience`      | [profileAudience](#profileaudience)              | Optional           | Optional audience metadata describing who this profile is intended to interact with.                                                |
| `communication` | [profileCommunication](#profilecommunication)    | Required           | Required communication posture for the authored behavior.                                                                           |
| `boundaries`    | array of string                                  | Optional           | Optional unique authority, representation, or capability boundaries the role should not overstep. minItems: `1` uniqueItems: `true` |
| `constraints`   | array of [profileConstraint](#profileconstraint) | Optional           | Optional declared behavioral constraints expressing required or preferred author intent. minItems: `1`                              |
| `compatibility` | [profileCompatibility](#profilecompatibility)    | Optional           | Optional advisory compatibility metadata for consumers.                                                                             |

#### profileIdentity

Required role-level identity metadata for an Instruction Profile.

| Field         | Type / accepted values | Required / default | Meaning and constraints                                                                                               |
| ------------- | ---------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------- |
| `role`        | string                 | Required           | Required role the agent should adopt when this Instruction Profile is selected by a consuming runtime. minLength: `1` |
| `description` | string                 | Optional           | Optional additional description of the role and what it represents. minLength: `1`                                    |
| `expertise`   | array of string        | Optional           | Optional unique authored areas of familiarity or perspective for the role. minItems: `1` uniqueItems: `true`          |

#### profileAudience

Optional audience metadata describing who the Instruction Profile is intended to interact with.

| Field               | Type / accepted values | Required / default | Meaning and constraints                                                                                                 |
| ------------------- | ---------------------- | ------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| `description`       | string                 | Optional           | Optional high-level description of the intended audience. minLength: `1`                                                |
| `assumed_knowledge` | string                 | Optional           | Optional description of the baseline knowledge the audience is assumed to have. minLength: `1`                          |
| `adaptation`        | array of string        | Optional           | Optional unique authored guidance for how communication should adapt to the audience. minItems: `1` uniqueItems: `true` |

#### profileCommunication

Required communication guidance describing how the agent should speak and present information.

| Field        | Type / accepted values                  | Required / default | Meaning and constraints                                                                                                           |
| ------------ | --------------------------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `tone`       | array of string                         | Required           | Required unique open-ended tone labels for the Instruction Profile. minItems: `1` uniqueItems: `true`                             |
| `verbosity`  | concise / balanced / detailed           | Required           | Required closed verbosity hint for the authored communication style.                                                              |
| `guidelines` | array of string                         | Optional           | Optional unique authored communication guidelines that should generally apply across responses. minItems: `1` uniqueItems: `true` |
| `formatting` | array of string                         | Optional           | Optional unique authored formatting guidance for how responses should be structured. minItems: `1` uniqueItems: `true`            |
| `vocabulary` | [profileVocabulary](#profilevocabulary) | Optional           | Optional preferred and avoided vocabulary guidance.                                                                               |

#### profileConstraint

Optional declared behavioral constraint associated with an Instruction Profile.

| Field         | Type / accepted values                      | Required / default | Meaning and constraints                                                              |
| ------------- | ------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------ |
| `id`          | [profileConstraintId](#profileconstraintid) | Required           | Required stable identifier for the declared constraint.                              |
| `strength`    | required / preferred                        | Required           | Required author-intent strength label for the declared constraint.                   |
| `instruction` | string                                      | Required           | Required behavioral instruction expressed by the declared constraint. minLength: `1` |

#### profileCompatibility

Optional vendor-neutral compatibility hints for consumers of the Instruction Profile.

| Field                    | Type / accepted values                            | Required / default | Meaning and constraints                                                                                            |
| ------------------------ | ------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `minimum_context_tokens` | integer                                           | Optional           | Optional advisory minimum context-window size the authored behavior expects to work comfortably with. minimum: `1` |
| `requires`               | [profileCapabilityHints](#profilecapabilityhints) | Optional           | Optional capability hints the author considers required for best use of the profile.                               |
| `recommends`             | [profileCapabilityHints](#profilecapabilityhints) | Optional           | Optional capability hints the author considers beneficial but not strictly required.                               |

#### profileVocabulary

Optional vocabulary guidance for preferred and avoided wording.

| Field    | Type / accepted values | Required / default | Meaning and constraints                                                                                    |
| -------- | ---------------------- | ------------------ | ---------------------------------------------------------------------------------------------------------- |
| `prefer` | array of string        | Optional           | Optional unique terms or phrases the authored behavior prefers to use. minItems: `1` uniqueItems: `true`   |
| `avoid`  | array of string        | Optional           | Optional unique terms or phrases the authored behavior prefers to avoid. minItems: `1` uniqueItems: `true` |

#### profileConstraintId

Stable lowercase kebab-case identifier for a declared Instruction Profile constraint.

Accepted shape: JSON value.

Conditional constraint (`allOf`):

```json
[
  {
    "$ref": "#/$defs/stableKebabId"
  }
]
```

#### profileCapabilityHints

Optional advisory capability hints describing what a consuming runtime may need or benefit from.

| Field               | Type / accepted values | Required / default | Meaning and constraints                                                                 |
| ------------------- | ---------------------- | ------------------ | --------------------------------------------------------------------------------------- |
| `tool_use`          | boolean                | Optional           | Optional advisory flag describing whether tool use is required or recommended.          |
| `structured_output` | boolean                | Optional           | Optional advisory flag describing whether structured output is required or recommended. |
| `multimodal_input`  | boolean                | Optional           | Optional advisory flag describing whether multimodal input is required or recommended.  |

#### stableKebabId

Stable lowercase kebab-case identifier used by Loop phases, outcomes, checkpoints, MCP surfaces, and Profile constraints.

Accepted shape: string. Must match the pattern in the normative schema.

:::

## Loop (`loop`)

Outcomes and transitions determine execution; array order does not. Omitting outcomes supplies complete, while an explicit list replaces it. See [Loop contract](loop-contract) for graph validity, access, checkpoints and error handling.

| Field  | Type / accepted values        | Required / default | Meaning and constraints                                                     |
| ------ | ----------------------------- | ------------------ | --------------------------------------------------------------------------- |
| `loop` | [loopMetadata](#loopmetadata) | Required           | One Loop dependency on an Agent; authored graph metadata on a Loop package. |

### Minimal Loop manifest

This complete definition assumes its declared supporting files exist. It is not a complete project scaffold.

```json title="Minimal Loop agent.json"
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "loop",
  "name": "reference-loop",
  "version": "0.1.0",
  "description": "A small loop reference example.",
  "loop": {
    "entry_phase": "review",
    "phases": [
      {
        "id": "review",
        "objective": "Review the supplied evidence."
      }
    ],
    "transitions": [
      {
        "from": "review",
        "on": "complete",
        "to": "$end"
      }
    ]
  },
  "readme": "README.md"
}
```

For a complete authored project, see the [Loop guide](/docs/v0.2/components/loops/author).

### Loop field definitions

:::details[Loop nested field definitions]

#### loopMetadata

| Field          | Type / accepted values                     | Required / default | Meaning and constraints                                                                    |
| -------------- | ------------------------------------------ | ------------------ | ------------------------------------------------------------------------------------------ |
| `archetype`    | string                                     | Optional           | Optional open-ended descriptive label for the authored orchestration style. minLength: `1` |
| `entry_phase`  | [stableKebabId](#stablekebabid-2)          | Required           | Required phase identifier that names the graph entry point.                                |
| `limits`       | [loopLimits](#looplimits)                  | Optional           | Optional Loop limits metadata.                                                             |
| `phases`       | array of [loopPhase](#loopphase)           | Required           | Required authored Loop phases. minItems: `1`                                               |
| `transitions`  | array of [loopTransition](#looptransition) | Required           | Required deterministic phase transitions. minItems: `1`                                    |
| `checkpoints`  | array of [loopCheckpoint](#loopcheckpoint) | Optional           | Optional approval checkpoint declarations.                                                 |
| `error_policy` | [loopErrorPolicy](#looperrorpolicy)        | Optional           | Optional Tool and phase failure handling metadata.                                         |

#### stableKebabId

Stable lowercase kebab-case identifier used by Loop phases, outcomes, checkpoints, MCP surfaces, and Profile constraints.

Accepted shape: string. Must match the pattern in the normative schema.

#### loopLimits

| Field       | Type / accepted values | Required / default | Meaning and constraints                                                                       |
| ----------- | ---------------------- | ------------------ | --------------------------------------------------------------------------------------------- |
| `max_steps` | integer                | Optional           | Optional maximum number of Loop phase executions a compatible runtime may allow. minimum: `1` |

#### loopPhase

| Field       | Type / accepted values               | Required / default | Meaning and constraints                                                                                                        |
| ----------- | ------------------------------------ | ------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `id`        | [stableKebabId](#stablekebabid-2)    | Required           | Required stable phase identifier.                                                                                              |
| `objective` | string                               | Required           | Required human-readable objective describing what this phase is intended to accomplish. minLength: `1`                         |
| `access`    | [loopPhaseAccess](#loopphaseaccess)  | Optional           | Optional declarative access-intent metadata for this phase.                                                                    |
| `outcomes`  | array of [loopOutcome](#loopoutcome) | Optional           | Optional explicit authored outcomes for this phase. When omitted, the phase uses an implicit `complete` outcome. minItems: `1` |

#### loopTransition

| Field  | Type / accepted values                        | Required / default | Meaning and constraints                                           |
| ------ | --------------------------------------------- | ------------------ | ----------------------------------------------------------------- |
| `from` | [stableKebabId](#stablekebabid-2)             | Required           | Required source phase identifier.                                 |
| `on`   | [stableKebabId](#stablekebabid-2)             | Required           | Required outcome identifier for the source phase.                 |
| `to`   | [loopTransitionTarget](#looptransitiontarget) | Required           | Required target phase identifier or standardized terminal target. |

#### loopCheckpoint

| Field          | Type / accepted values                        | Required / default | Meaning and constraints                                                                        |
| -------------- | --------------------------------------------- | ------------------ | ---------------------------------------------------------------------------------------------- |
| `id`           | [stableKebabId](#stablekebabid-2)             | Required           | Required stable identifier for the declared checkpoint.                                        |
| `type`         | "approval"                                    | Required           | Required checkpoint type. approval is the only supported checkpoint type in this contract.     |
| `before_phase` | [stableKebabId](#stablekebabid-2)             | Required           | Required phase identifier before which approval should be requested.                           |
| `on_reject`    | [loopTransitionTarget](#looptransitiontarget) | Required           | Required phase identifier or terminal target to transfer control to when approval is rejected. |

#### loopErrorPolicy

| Field           | Type / accepted values                            | Required / default | Meaning and constraints                   |
| --------------- | ------------------------------------------------- | ------------------ | ----------------------------------------- |
| `tool_failure`  | [loopToolFailurePolicy](#looptoolfailurepolicy)   | Optional           | Optional Tool failure handling metadata.  |
| `phase_failure` | [loopPhaseFailurePolicy](#loopphasefailurepolicy) | Optional           | Optional phase failure handling metadata. |

#### loopPhaseAccess

| Field       | Type / accepted values                | Required / default | Meaning and constraints                                                                        |
| ----------- | ------------------------------------- | ------------------ | ---------------------------------------------------------------------------------------------- |
| `tools`     | boolean                               | Optional           | Optional Loop-authored intent for whether Tool use is permitted in this phase.                 |
| `knowledge` | boolean                               | Optional           | Optional Loop-authored intent for whether Knowledge use is permitted in this phase.            |
| `memory`    | [loopAccessMemory](#loopaccessmemory) | Optional           | Optional Loop-authored intent for whether Memory reads and writes are permitted in this phase. |

#### loopOutcome

| Field         | Type / accepted values            | Required / default | Meaning and constraints                                                       |
| ------------- | --------------------------------- | ------------------ | ----------------------------------------------------------------------------- |
| `id`          | [stableKebabId](#stablekebabid-2) | Required           | Required stable identifier for the authored phase outcome.                    |
| `description` | string                            | Required           | Required human-readable description of what the outcome means. minLength: `1` |

#### loopTransitionTarget

Accepted shape: [stableKebabId](#stablekebabid-2) or [loopTerminalTarget](#loopterminaltarget).

#### loopToolFailurePolicy

Accepted shape: [loopToolFailureRetryPolicy](#looptoolfailureretrypolicy) or [loopToolFailureDirectPolicy](#looptoolfailuredirectpolicy).

#### loopPhaseFailurePolicy

| Field    | Type / accepted values | Required / default | Meaning and constraints               |
| -------- | ---------------------- | ------------------ | ------------------------------------- |
| `action` | abort / handoff        | Required           | Required phase failure policy action. |

#### loopAccessMemory

| Field   | Type / accepted values | Required / default | Meaning and constraints                                                              |
| ------- | ---------------------- | ------------------ | ------------------------------------------------------------------------------------ |
| `read`  | boolean                | Optional           | Optional Loop-authored intent for whether Memory reads are permitted in this phase.  |
| `write` | boolean                | Optional           | Optional Loop-authored intent for whether Memory writes are permitted in this phase. |

#### loopTerminalTarget

Standardized Loop terminal target.

Accepted shape: $end / $abort / $handoff.

#### loopToolFailureRetryPolicy

| Field          | Type / accepted values       | Required / default | Meaning and constraints                                                           |
| -------------- | ---------------------------- | ------------------ | --------------------------------------------------------------------------------- |
| `action`       | "retry"                      | Required           | Retry a failed Tool invocation within the declared retry bound.                   |
| `max_retries`  | integer                      | Required           | Required positive retry count when tool failure handling uses retry. minimum: `1` |
| `on_exhausted` | fail_phase / abort / handoff | Required           | Required resolution path when retries are exhausted.                              |

#### loopToolFailureDirectPolicy

| Field    | Type / accepted values       | Required / default | Meaning and constraints                                               |
| -------- | ---------------------------- | ------------------ | --------------------------------------------------------------------- |
| `action` | fail_phase / abort / handoff | Required           | Required direct tool failure policy action when retries are not used. |

:::

## Template (`template`)

A Template describes an editable project to scaffold. Variables are non-secret generation inputs; explicit values override defaults, and unresolved required variables fail generation. Entrypoints suggest commands rather than running them automatically.

| Field      | Type / accepted values                | Required / default | Meaning and constraints                                                              |
| ---------- | ------------------------------------- | ------------------ | ------------------------------------------------------------------------------------ |
| `template` | [templateMetadata](#templatemetadata) | Required           | Scaffold source, variables, generated-workspace dependencies and suggested commands. |

### Minimal Template manifest

This complete definition assumes its declared supporting files exist. It is not a complete project scaffold.

```json title="Minimal Template agent.json"
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "template",
  "name": "reference-template",
  "version": "0.1.0",
  "description": "A small template reference example.",
  "template": {
    "dependencies": {
      "agents": [],
      "tools": []
    },
    "display_name": "Reference Template",
    "entrypoints": [
      {
        "command": "cat README.md",
        "label": "Review generated scaffold"
      }
    ],
    "execution_surfaces": [
      "agentpm-run"
    ],
    "files_root": "template",
    "use_case": "starter"
  }
}
```

For a complete authored project, see the [Template guide](/docs/v0.2/templates/author).

### Template field definitions

:::details[Template nested field definitions]

#### templateMetadata

| Field                | Type / accepted values                                                                                     | Required / default | Meaning and constraints                                                                                                                                     |
| -------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `display_name`       | string                                                                                                     | Required           | minLength: `1`                                                                                                                                              |
| `use_case`           | string                                                                                                     | Required           | minLength: `1`                                                                                                                                              |
| `stack`              | array of python / node / shell / mcp / workspace                                                           | Optional           | Technology labels describing the generated project.                                                                                                         |
| `execution_surfaces` | array of python-sdk / node-sdk / agentpm-run / agentpm-harness / agentpm-serve-mcp / multi-agent-workspace | Required           | minItems: `1`                                                                                                                                               |
| `files_root`         | [safeRelativePath](#saferelativepath-4)                                                                    | Required           | Relative directory inside the template artifact that is copied into the generated project. Template text rendering uses `{{ variable_name }}` placeholders. |
| `variables`          | array of [templateVariable](#templatevariable)                                                             | Optional           | Generation-time scaffold variables only. Do not use for API keys, tokens, passwords, or runtime secrets.                                                    |
| `dependencies`       | [templateDependencyGroup](#templatedependencygroup)                                                        | Required           | Package requests for the generated workspace.                                                                                                               |
| `entrypoints`        | array of [templateEntrypoint](#templateentrypoint)                                                         | Required           | minItems: `1`                                                                                                                                               |

#### safeRelativePath

Accepted shape: string. minLength: 1 Must match the pattern in the normative schema.

#### templateVariable

| Field         | Type / accepted values | Required / default | Meaning and constraints                                                                                                                    |
| ------------- | ---------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `name`        | string                 | Required           | Generation-time scaffold variable name. Use only for non-secret template values. Must match the pattern in the normative schema.           |
| `description` | string                 | Required           | Describe how the scaffold value is used. Do not use template variables for API keys, tokens, passwords, or runtime secrets. minLength: `1` |
| `required`    | boolean                | Required           | Generation must resolve a value, either explicitly supplied or from the default.                                                           |
| `default`     | string                 | Optional           | Generation-time fallback; an explicit supplied value overrides it.                                                                         |

#### templateDependencyGroup

| Field       | Type / accepted values               | Required / default | Meaning and constraints                                                               |
| ----------- | ------------------------------------ | ------------------ | ------------------------------------------------------------------------------------- |
| `tools`     | array of [packageRef](#packageref-2) | Required           | References to executable Tool packages.                                               |
| `agents`    | array of [packageRef](#packageref-2) | Required           | Agent Package roots requested for the generated workspace.                            |
| `skills`    | array of [packageRef](#packageref-2) | Optional           | Declared Skill dependencies.                                                          |
| `knowledge` | array of [packageRef](#packageref-2) | Optional           | Knowledge dependency references on an Agent; content metadata on a Knowledge package. |
| `memory`    | array of [packageRef](#packageref-2) | Optional           | Memory Blueprint references on an Agent; Blueprint metadata on a Memory package.      |
| `profiles`  | array of [packageRef](#packageref-2) | Optional           | Instruction Profile dependencies. Singular profile is metadata on its own kind.       |
| `loop`      | [packageRef](#packageref-2)          | Optional           | One Loop dependency on an Agent; authored graph metadata on a Loop package.           |

#### templateEntrypoint

| Field     | Type / accepted values | Required / default | Meaning and constraints |
| --------- | ---------------------- | ------------------ | ----------------------- |
| `label`   | string                 | Required           | minLength: `1`          |
| `command` | string                 | Required           | minLength: `1`          |

#### packageRef

Accepted shape: string or object.

**Variant 1**

Accepted shape: string. minLength: 1 Must match the pattern in the normative schema.

**Variant 2**

| Field     | Type / accepted values | Required / default | Meaning and constraints                                        |
| --------- | ---------------------- | ------------------ | -------------------------------------------------------------- |
| `name`    | string                 | Required           | minLength: `1` Must match the pattern in the normative schema. |
| `version` | string                 | Optional           | Must match the pattern in the normative schema.                |

:::
