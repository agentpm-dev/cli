# Harness configuration

`agentpm.harness.json` is optional consumer-owned configuration for `agentpm harness`. It is not included in an Agent Package. This reference covers configuration **version 1**. See [Configure Harness](../run/configure-harness) for setup and [Harness protocols](harness-protocols) for implementation wire contracts.

For editor validation or your own validator, use the [Harness JSON Schema](https://raw.githubusercontent.com/agentpm-dev/cli/v0.1.48/schemas/agentpm.harness.schema.json). Set `$schema` in your configuration to that URL for editors that support it.

## Minimal Config

```json
{ "version": 1 }
```

If the default workspace file is missing, Harness uses version-1 defaults. An explicitly selected missing `--config` file fails. An existing file requires `version: 1`. Unknown fields are rejected except open registries/maps and provider-specific `model.options`.

The tables show defaults for omitted fields. A required nested field is needed only when its parent object is present.

## Resolution and precedence

| Setting              | Resolution                                                                                                                                                                         |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Workspace            | Discovered consumer workspace; all relative runtime paths resolve from it, including paths in a config selected elsewhere.                                                         |
| Config               | `--config` selects a file; otherwise `<workspace>/agentpm.harness.json`. Configuration is loaded and validated before runtime overrides.                                           |
| Model                | Explicit runtime/SDK model selection overrides config. TUI interactive selection is used when prompting is available and needed. Headless/machine do not assume a prompt.          |
| Provider credentials | `OPENAI_API_KEY` / `ANTHROPIC_API_KEY` supply built-in credentials. Ollama uses `OLLAMA_BASE_URL` when supplied. These do not select a model; configure provider/model explicitly. |
| State                | `--state-dir` / supplied runtime override wins over `runtime.state_dir`, then `.agentpm-state`.                                                                                    |
| Scopes               | Runtime/SDK scope entries override config entries by key; scope values come from trusted application context, not model output. Missing required Blueprint scope blocks readiness. |
| Steps                | Minimum of Harness `max_steps` and the Loop's authored `loop.limits.max_steps`.                                                                                                    |
| Approval timeout     | `approvals.timeout_ms` overrides controller `request_timeout_ms`, then implementation default 120000 ms.                                                                           |

## Shared scalar types

| Type               | Accepted value                                                                                                                                                              |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `identifier`       | Nonempty string matching `^[A-Za-z0-9._-]+$`.                                                                                                                               |
| `packageIdentity`  | Bare `@namespace/name`; namespace and name match `[a-z][a-z0-9-]{0,63}`. No version suffix.                                                                                 |
| `envName`          | `^[A-Za-z_][A-Za-z0-9_]*$`.                                                                                                                                                 |
| `loopPhaseId`      | Lowercase letter first, then lowercase letters/digits or single interior hyphens, maximum 64 characters.                                                                    |
| `safeRelativePath` | Nonempty workspace-relative path made of letters/digits/dot/underscore/hyphen components; no absolute prefix, parent segment, backslash or repeated slash. `.` is accepted. |
| Registry           | ID-keyed object; entries follow their declared value type. An empty registry defaults to `{}` at runtime.                                                                   |

## Complete Version-1 Reference

All sections except `version` are optional. Required nested fields apply when their parent object is present.

| Field       | Type / accepted values                    | Required / default     | Constraints                  |
| ----------- | ----------------------------------------- | ---------------------- | ---------------------------- |
| `$schema`   | string                                    | optional               | format: `uri`                |
| `version`   | `1`                                       | required               | —                            |
| `model`     | [modelConfig](#model-and-provider-config) | optional               | —                            |
| `providers` | [providersConfig](#provider-registries)   | optional               | —                            |
| `scopes`    | map of string                             | optional; runtime `{}` | Values are nonempty strings. |
| `runtime`   | [runtimeConfig](#runtime-limits)          | optional               | —                            |
| `hooks`     | [hooksConfig](#hooks)                     | optional               | —                            |
| `knowledge` | [knowledgeConfig](#knowledge)             | optional               | —                            |
| `memory`    | [memoryConfig](#memory)                   | optional               | —                            |
| `mcp`       | [mcpConfig](#mcp)                         | optional               | —                            |
| `approvals` | [approvalsConfig](#approvals)             | optional               | —                            |
| `trace`     | [traceConfig](#trace-and-branding)        | optional               | —                            |
| `ui`        | [uiConfig](#ui)                           | optional               | —                            |

## Model And Provider Config

Select the built-in provider `openai`, `anthropic`, or `ollama`, or an ID in `providers.models`. Built-in IDs cannot be redefined. Model IDs are open strings. `options` is open provider JSON; keep secrets out of it. When omitted it deserializes to null, although an explicitly authored value must be an object.

| Field      | Type / accepted values | Required / default                      | Constraints    |
| ---------- | ---------------------- | --------------------------------------- | -------------- |
| `provider` | string                 | required                                | minLength: `1` |
| `model`    | string                 | required                                | minLength: `1` |
| `options`  | object                 | optional; runtime `null (omitted only)` | —              |

Select a built-in model under `model`:

```json
{
  "version": 1,
  "model": {
    "provider": "ollama",
    "model": "example-local",
    "options": {
      "temperature": 0.2
    }
  }
}
```

### Provider registries

Each map value is an implementation entry. Model and embedding registries have separate roles; registering a model does not register an embedder.

| Field        | Type / accepted values                                    | Required / default     | Constraints                              |
| ------------ | --------------------------------------------------------- | ---------------------- | ---------------------------------------- |
| `models`     | map of [implementationEntry](#implementation-descriptors) | optional; runtime `{}` | keys: [identifier](#shared-scalar-types) |
| `embeddings` | map of [implementationEntry](#implementation-descriptors) | optional; runtime `{}` | keys: [identifier](#shared-scalar-types) |

Model and embedding IDs have separate registries:

```json
{
  "version": 1,
  "providers": {
    "models": {
      "company-model": {
        "implementation": {
          "type": "host"
        }
      }
    },
    "embeddings": {
      "embedder": {
        "implementation": {
          "type": "host"
        }
      }
    }
  }
}
```

## Implementation Descriptors

Registry values wrap exactly one `implementation`: choose the process or host variant below. This wrapper also applies to Hook implementations, Knowledge/Memory runtimes and the approval controller.

| Field            | Type / accepted values                        | Required / default | Constraints |
| ---------------- | --------------------------------------------- | ------------------ | ----------- |
| `implementation` | [implementation](#implementation-descriptors) | required           | —           |

### Process implementation

A persistent child speaks `agentpm-service` over stdin/stdout. `command` is an executable, `args` are literal arguments, and `cwd` defaults to the workspace root. Explicit cwd must exist and remain inside that root after resolving symlinks. `env` lists environment names to pass explicitly, not inline secret values. The child also inherits the parent environment; this list does not restrict inherited variables. The implementation is an executable integration, not an OS sandbox.

| Field                | Type / accepted values                   | Required / default                | Constraints         |
| -------------------- | ---------------------------------------- | --------------------------------- | ------------------- |
| `type`               | `"process"`                              | required                          | —                   |
| `command`            | string                                   | required                          | minLength: `1`      |
| `args`               | array of string                          | optional; schema/runtime `[]`     | —                   |
| `cwd`                | [safeRelativePath](#shared-scalar-types) | optional; schema/runtime `"."`    | —                   |
| `env`                | array of [envName](#shared-scalar-types) | optional; schema/runtime `[]`     | uniqueItems: `true` |
| `startup_timeout_ms` | integer                                  | optional; schema/runtime `15000`  | minimum: `1`        |
| `request_timeout_ms` | integer                                  | optional; schema/runtime `120000` | minimum: `1`        |
| `restart`            | [restartPolicy](#restart-policy)         | optional                          | —                   |

A model process descriptor, including timeout and restart settings:

```json
{
  "version": 1,
  "model": {
    "provider": "local-model",
    "model": "example"
  },
  "providers": {
    "models": {
      "local-model": {
        "implementation": {
          "type": "process",
          "command": "python3",
          "args": ["runtime/model.py"],
          "cwd": ".",
          "env": [],
          "startup_timeout_ms": 15000,
          "request_timeout_ms": 120000,
          "restart": {
            "max_attempts": 1,
            "backoff_ms": 250
          }
        }
      }
    }
  }
}
```

### Host implementation

A connected machine/SDK client must register and answer this role and registry ID. No process command, env or restart settings are accepted.

| Field                | Type / accepted values | Required / default                | Constraints  |
| -------------------- | ---------------------- | --------------------------------- | ------------ |
| `type`               | `"host"`               | required                          | —            |
| `request_timeout_ms` | integer                | optional; schema/runtime `120000` | minimum: `1` |

A host implementation uses the same registry wrapper:

```json
{
  "version": 1,
  "hooks": {
    "implementations": {
      "policy": {
        "implementation": {
          "type": "host",
          "request_timeout_ms": 30000
        }
      }
    }
  }
}
```

### Restart policy

Restart budget is cumulative for a service lifetime. A failed in-flight request is not replayed after restarting; backoff is in milliseconds.

| Field          | Type / accepted values | Required / default             | Constraints  |
| -------------- | ---------------------- | ------------------------------ | ------------ |
| `max_attempts` | integer                | optional; schema/runtime `1`   | minimum: `0` |
| `backoff_ms`   | integer                | optional; schema/runtime `250` | minimum: `0` |

The [process example](#process-implementation) places these fields inside `providers.models.local-model.implementation.restart`.

## Scopes

Trusted scope values live at the root in `scopes`:

```json
{
  "version": 1,
  "scopes": {
    "user": "user-42",
    "conversation": "incident-abc"
  }
}
```

## Runtime Limits

Relative state paths resolve from the discovered workspace root. State is separate from installed packages. Absolute state paths are accepted; relative paths must stay within the workspace, and parent traversal is rejected.

| Field       | Type / accepted values         | Required / default                   | Constraints    |
| ----------- | ------------------------------ | ------------------------------------ | -------------- |
| `state_dir` | string                         | optional; runtime `".agentpm-state"` | minLength: `1` |
| `limits`    | [runtimeLimits](#limit-fields) | optional                             | —              |

The [limit example](#limit-fields) shows both fields together under `runtime`.

### Limit fields

`max_steps` tightens an installed Loop ceiling: the smaller of Loop and Harness values wins. The other limits and repair budgets are consumer runtime settings; they are not Loop-authored fields.

| Field                           | Type / accepted values | Required / default             | Constraints  |
| ------------------------------- | ---------------------- | ------------------------------ | ------------ |
| `max_steps`                     | integer                | optional; schema/runtime `100` | minimum: `1` |
| `max_model_calls_per_phase`     | integer                | optional; schema/runtime `24`  | minimum: `1` |
| `max_tool_calls_per_phase`      | integer                | optional; schema/runtime `16`  | minimum: `1` |
| `max_actions_per_phase`         | integer                | optional; schema/runtime `64`  | minimum: `1` |
| `max_tool_call_repairs`         | integer                | optional; schema/runtime `2`   | minimum: `0` |
| `max_structured_output_repairs` | integer                | optional; schema/runtime `2`   | minimum: `0` |
| `max_memory_operation_repairs`  | integer                | optional; schema/runtime `2`   | minimum: `0` |

State location and execution limits share the `runtime` object:

```json
{
  "version": 1,
  "runtime": {
    "state_dir": ".agentpm-state",
    "limits": {
      "max_steps": 20,
      "max_model_calls_per_phase": 8,
      "max_tool_calls_per_phase": 6,
      "max_actions_per_phase": 24,
      "max_tool_call_repairs": 1,
      "max_structured_output_repairs": 1,
      "max_memory_operation_repairs": 0
    }
  }
}
```

## Hooks

Bindings execute against registered implementations. Undefined IDs fail configuration validation. Bindings are ordered; a Hook may narrow authorized work, never expand package permissions.

| Field             | Type / accepted values                                    | Required / default     | Constraints                              |
| ----------------- | --------------------------------------------------------- | ---------------------- | ---------------------------------------- |
| `implementations` | map of [implementationEntry](#implementation-descriptors) | optional; runtime `{}` | keys: [identifier](#shared-scalar-types) |
| `bindings`        | array of [hookBinding](#hook-binding)                     | optional; runtime `[]` | —                                        |

### Hook binding

All eight supported Hook names are listed below. `closed` fails the operation when the implementation fails; `continue` permits execution after an implementation failure. An explicit policy rejection still rejects work.

| Field            | Type / accepted values                                                                                                                                                                                               | Required / default                  | Constraints |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ----------- |
| `hook`           | `"before_model_request"`, `"before_tool_selection"`, `"before_tool_call"`, `"before_knowledge_request"`, `"after_knowledge_retrieval"`, `"before_memory_read"`, `"before_memory_write"`, `"before_memory_operation"` | required                            | —           |
| `implementation` | [identifier](#shared-scalar-types)                                                                                                                                                                                   | required                            | —           |
| `failure_policy` | `"closed"`, `"continue"`                                                                                                                                                                                             | optional; schema/runtime `"closed"` | —           |

Bind a Hook to an implementation ID in the same `hooks` object:

```json
{
  "version": 1,
  "hooks": {
    "implementations": {
      "policy": {
        "implementation": {
          "type": "host"
        }
      }
    },
    "bindings": [
      {
        "hook": "before_tool_call",
        "implementation": "policy",
        "failure_policy": "closed"
      }
    ]
  }
}
```

## Knowledge

An explicit package mapping selects that runtime without fallback. The provider must attest the exact installed package/version/corpus and supported retrieval features; Harness does not provision, upload or synchronize the external index.

| Field               | Type / accepted values                                    | Required / default     | Constraints                                   |
| ------------------- | --------------------------------------------------------- | ---------------------- | --------------------------------------------- |
| `runtimes`          | map of [implementationEntry](#implementation-descriptors) | optional; runtime `{}` | keys: [identifier](#shared-scalar-types)      |
| `packages`          | map of [packageRuntimeMapping](#package-runtime-mapping)  | optional; runtime `{}` | keys: [packageIdentity](#shared-scalar-types) |
| `embedding_matches` | array of [embeddingMatch](#embedding-match)               | optional; runtime `[]` | —                                             |

The [package mapping](#package-runtime-mapping) and [embedding identity](#embedding-identity) examples show the two selection paths.

### Package runtime mapping

The map key is a bare package identity, not a versioned selector. `runtime` must name an entry in the corresponding Knowledge or Memory runtime registry.

| Field     | Type / accepted values             | Required / default | Constraints |
| --------- | ---------------------------------- | ------------------ | ----------- |
| `runtime` | [identifier](#shared-scalar-types) | required           | —           |

This Knowledge package uses the named runtime; Memory mappings use the same shape under `memory`:

```json
{
  "version": 1,
  "knowledge": {
    "runtimes": {
      "search-store": {
        "implementation": {
          "type": "host"
        }
      }
    },
    "packages": {
      "@example/docs": {
        "runtime": "search-store"
      }
    }
  }
}
```

### Embedding match

`embedding_provider` must exist in `providers.embeddings`. Matching uses the complete four-field tuple, not model name alone. Duplicate tuples are rejected as ambiguous.

| Field                | Type / accepted values                   | Required / default | Constraints |
| -------------------- | ---------------------------------------- | ------------------ | ----------- |
| `match`              | [embeddingMatchKey](#embedding-identity) | required           | —           |
| `embedding_provider` | [identifier](#shared-scalar-types)       | required           | —           |

### Embedding identity

All four fields are required, including `normalized: false` when applicable. The tuple selects an embedding provider; it does not rebuild packaged vectors.

| Field        | Type / accepted values | Required / default | Constraints    |
| ------------ | ---------------------- | ------------------ | -------------- |
| `provider`   | string                 | required           | minLength: `1` |
| `model`      | string                 | required           | minLength: `1` |
| `dimensions` | integer                | required           | minimum: `1`   |
| `normalized` | boolean                | required           | —              |

Match a complete embedding identity to a registered provider:

```json
{
  "version": 1,
  "providers": {
    "embeddings": {
      "embedder": {
        "implementation": {
          "type": "host"
        }
      }
    }
  },
  "knowledge": {
    "embedding_matches": [
      {
        "match": {
          "provider": "custom",
          "model": "example-4d",
          "dimensions": 4,
          "normalized": true
        },
        "embedding_provider": "embedder"
      }
    ]
  }
}
```

## Memory

Unmapped Memory uses local SQLite under `runtime.state_dir/memory.sqlite3`. Explicit external mappings never fall back silently. External providers must advertise compatible Blueprint capabilities; Harness does not create databases, migrations or indexes.

| Field          | Type / accepted values                                    | Required / default     | Constraints                                   |
| -------------- | --------------------------------------------------------- | ---------------------- | --------------------------------------------- |
| `write_review` | [memoryWriteReviewConfig](#write-review)                  | optional               | —                                             |
| `local`        | [memoryLocalConfig](#local-memory)                        | optional               | —                                             |
| `runtimes`     | map of [implementationEntry](#implementation-descriptors) | optional; runtime `{}` | keys: [identifier](#shared-scalar-types)      |
| `packages`     | map of [packageRuntimeMapping](#package-runtime-mapping)  | optional; runtime `{}` | keys: [packageIdentity](#shared-scalar-types) |

An external Memory runtime mapping sits under `memory`:

```json
{
  "version": 1,
  "memory": {
    "runtimes": {
      "memory-store": {
        "implementation": {
          "type": "host"
        }
      }
    },
    "packages": {
      "@example/conversation": {
        "runtime": "memory-store"
      }
    }
  }
}
```

### Local Memory

Omit `semantic` when no local semantic Memory embedding path is configured.

| Field      | Type / accepted values                   | Required / default | Constraints |
| ---------- | ---------------------------------------- | ------------------ | ----------- |
| `semantic` | [memorySemanticConfig](#semantic-memory) | optional           | —           |

See the [semantic Memory example](#semantic-memory) for the complete `memory.local.semantic` nesting.

### Semantic Memory

The embedding provider must be registered. The configured model and positive dimensions define local semantic Memory embedding realization.

| Field                | Type / accepted values             | Required / default | Constraints    |
| -------------------- | ---------------------------------- | ------------------ | -------------- |
| `embedding_provider` | [identifier](#shared-scalar-types) | required           | —              |
| `model`              | string                             | required           | minLength: `1` |
| `dimensions`         | integer                            | required           | minimum: `1`   |

Local semantic Memory references an embedding provider, not a Memory runtime:

```json
{
  "version": 1,
  "providers": {
    "embeddings": {
      "embedder": {
        "implementation": {
          "type": "host"
        }
      }
    }
  },
  "memory": {
    "local": {
      "semantic": {
        "embedding_provider": "embedder",
        "model": "example-4d",
        "dimensions": 4
      }
    }
  }
}
```

### Write review

Review points are a nonempty unique list. Omission disables model write review; it does not implicitly select either point. At terminal transitions run_end takes precedence when both points are configured. Review does not grant write permissions beyond the Memory Blueprint and current phase.

| Field    | Type / accepted values              | Required / default | Constraints                        |
| -------- | ----------------------------------- | ------------------ | ---------------------------------- |
| `points` | array of `"phase_end"`, `"run_end"` | required           | minItems: `1`; uniqueItems: `true` |

Select review points under `memory.write_review`:

```json
{
  "version": 1,
  "memory": {
    "write_review": {
      "points": ["phase_end", "run_end"]
    }
  }
}
```

## MCP

Imports speak MCP directly; exports use Agent-authored outward surfaces. Imports require explicit global or phase scope.

| Field     | Type / accepted values     | Required / default     | Constraints                              |
| --------- | -------------------------- | ---------------------- | ---------------------------------------- |
| `imports` | map of [mcpImport](#mcp)   | optional; runtime `{}` | keys: [identifier](#shared-scalar-types) |
| `exports` | [mcpExports](#mcp-exports) | optional               | —                                        |

The [stdio](#stdio-import), [HTTP](#http-import) and [export](#mcp-exports) examples show the independent MCP entries.

### Stdio import

Same command/cwd/env/timeout/restart rules as process implementations, but the child speaks MCP JSON-RPC, not agentpm-service. Omitted tools selects all discovered tools; an empty list selects none.

| Field                | Type / accepted values                      | Required / default                | Constraints         |
| -------------------- | ------------------------------------------- | --------------------------------- | ------------------- |
| `transport`          | `"stdio"`                                   | required                          | —                   |
| `command`            | string                                      | required                          | minLength: `1`      |
| `args`               | array of string                             | optional; schema/runtime `[]`     | —                   |
| `cwd`                | [safeRelativePath](#shared-scalar-types)    | optional; schema/runtime `"."`    | —                   |
| `env`                | array of [envName](#shared-scalar-types)    | optional; schema/runtime `[]`     | uniqueItems: `true` |
| `scope`              | [mcpScope](#import-scope)                   | required                          | —                   |
| `tools`              | array of [identifier](#shared-scalar-types) | optional                          | uniqueItems: `true` |
| `startup_timeout_ms` | integer                                     | optional; schema/runtime `15000`  | minimum: `1`        |
| `request_timeout_ms` | integer                                     | optional; schema/runtime `120000` | minimum: `1`        |
| `restart`            | [restartPolicy](#restart-policy)            | optional                          | —                   |

A stdio import scoped to one Loop phase:

```json
{
  "version": 1,
  "mcp": {
    "imports": {
      "search": {
        "transport": "stdio",
        "command": "python3",
        "args": ["runtime/search_mcp.py"],
        "scope": {
          "mode": "phases",
          "phases": ["execute"]
        },
        "tools": ["search"]
      }
    }
  }
}
```

### HTTP import

Use an absolute HTTP(S) endpoint. Headers select exactly one literal value or environment reference. HTTP has a fixed 120000 ms client timeout; process timeout/restart properties are not accepted on this variant.

| Field       | Type / accepted values                      | Required / default     | Constraints             |
| ----------- | ------------------------------------------- | ---------------------- | ----------------------- |
| `transport` | `"http"`                                    | required               | —                       |
| `url`       | string                                      | required               | pattern: `^https?://.+` |
| `headers`   | map of [mcpHeaderValue](#http-header-value) | optional; runtime `{}` | —                       |
| `scope`     | [mcpScope](#import-scope)                   | required               | —                       |
| `tools`     | array of [identifier](#shared-scalar-types) | optional               | uniqueItems: `true`     |

An HTTP import with global scope and both supported header sources:

```json
{
  "version": 1,
  "mcp": {
    "imports": {
      "search": {
        "transport": "http",
        "url": "http://127.0.0.1:8080/mcp",
        "headers": {
          "Authorization": {
            "env": "SEARCH_AUTH"
          },
          "X-Workspace": {
            "value": "support"
          }
        },
        "scope": {
          "mode": "global"
        },
        "tools": ["search"]
      }
    }
  }
}
```

### Import scope

Choose exactly one variant. Global has only mode. Phases requires a nonempty unique list of real installed Loop phase IDs; unknown phases produce a preflight warning and are ignored there.

Variant 1:

| Field  | Type / accepted values | Required / default | Constraints |
| ------ | ---------------------- | ------------------ | ----------- |
| `mode` | `"global"`             | required           | —           |

Variant 2:

| Field    | Type / accepted values                       | Required / default | Constraints                        |
| -------- | -------------------------------------------- | ------------------ | ---------------------------------- |
| `mode`   | `"phases"`                                   | required           | —                                  |
| `phases` | array of [loopPhaseId](#shared-scalar-types) | required           | minItems: `1`; uniqueItems: `true` |

The [stdio example](#stdio-import) uses `scope.mode: "phases"`; the [HTTP example](#http-import) uses `scope.mode: "global"`.

### HTTP header value

Choose exactly one variant per header. Use env for credentials; unset referenced credentials make the import unavailable.

Variant 1:

| Field   | Type / accepted values | Required / default | Constraints    |
| ------- | ---------------------- | ------------------ | -------------- |
| `value` | string                 | required           | minLength: `1` |

Variant 2:

| Field | Type / accepted values          | Required / default | Constraints |
| ----- | ------------------------------- | ------------------ | ----------- |
| `env` | [envName](#shared-scalar-types) | required           | —           |

The [HTTP import example](#http-import) places both variants inside `mcp.imports.search.headers`.

### MCP exports

Exports are enabled by default, bound to loopback by default, and owned by the Session. Calls overlapping a Run are not automatically part of that Run. Machine/TUI Sessions retain exports until close; headless exports last for the invocation and final state is included in its report.

| Field     | Type / accepted values           | Required / default                     | Constraints    |
| --------- | -------------------------------- | -------------------------------------- | -------------- |
| `enabled` | boolean                          | optional; schema/runtime `true`        | —              |
| `host`    | string                           | optional; schema/runtime `"127.0.0.1"` | minLength: `1` |
| `restart` | [restartPolicy](#restart-policy) | optional                               | —              |

Export settings are separate from import entries:

```json
{
  "version": 1,
  "mcp": {
    "exports": {
      "enabled": true,
      "host": "127.0.0.1",
      "restart": {
        "max_attempts": 1,
        "backoff_ms": 250
      }
    }
  }
}
```

## Approvals

Without a controller, interactive approval uses the TUI; unattended approval can end with approval_required. `timeout_ms`, when set, overrides the controller implementation request timeout; omission uses that timeout (120000 ms by default), not 300000 ms.

| Field        | Type / accepted values                      | Required / default | Constraints  |
| ------------ | ------------------------------------------- | ------------------ | ------------ |
| `controller` | [approvalsController](#approval-controller) | optional           | —            |
| `timeout_ms` | integer                                     | optional           | minimum: `1` |

### Approval controller

Exactly one implementation descriptor. The registry ID on the wire is controller and the role is approval.

| Field            | Type / accepted values                        | Required / default | Constraints |
| ---------------- | --------------------------------------------- | ------------------ | ----------- |
| `implementation` | [implementation](#implementation-descriptors) | required           | —           |

The controller descriptor and timeout share the `approvals` object:

```json
{
  "version": 1,
  "approvals": {
    "controller": {
      "implementation": {
        "type": "host"
      }
    },
    "timeout_ms": 300000
  }
}
```

## Trace And Branding

Trace level filters persisted detail; content policy also applies to machine results/events. Host-service requests bypass redaction so providers receive executable data. Full content can include prompts, outputs and Memory content.

| Field     | Type / accepted values               | Required / default                    | Constraints |
| --------- | ------------------------------------ | ------------------------------------- | ----------- |
| `enabled` | boolean                              | optional; schema/runtime `true`       | —           |
| `level`   | `"minimal"`, `"normal"`, `"verbose"` | optional; schema/runtime `"normal"`   | —           |
| `content` | `"none"`, `"redacted"`, `"full"`     | optional; schema/runtime `"redacted"` | —           |

Trace settings live at the root under `trace`:

```json
{
  "version": 1,
  "trace": {
    "enabled": true,
    "level": "normal",
    "content": "redacted"
  }
}
```

## UI

Branding affects the TUI only; there is no arbitrary layout, theme or plugin scripting contract.

| Field      | Type / accepted values      | Required / default | Constraints |
| ---------- | --------------------------- | ------------------ | ----------- |
| `branding` | [brandingConfig](#branding) | optional           | —           |

See the [branding example](#branding) for the complete `ui.branding` nesting.

### Branding

A null subtitle/accent clears the optional value. Accent accepts a six-digit hexadecimal color.

| Field      | Type / accepted values | Required / default                           | Constraints                  |
| ---------- | ---------------------- | -------------------------------------------- | ---------------------------- |
| `name`     | string                 | optional; schema/runtime `"AgentPM Harness"` | minLength: `1`               |
| `subtitle` | string / null          | optional; runtime `null`                     | —                            |
| `accent`   | string / null          | optional; runtime `null`                     | pattern: `^#[0-9A-Fa-f]{6}$` |

Branding is nested under `ui.branding`:

```json
{
  "version": 1,
  "ui": {
    "branding": {
      "name": "Support workspace",
      "subtitle": "Incident review",
      "accent": "#2563EB"
    }
  }
}
```

## Compact configuration shapes

Each JSON excerpt above includes `version` and its root-level nesting, so it can be read as a complete configuration. Combine the sections you need in one file, keeping one `version` field and merging shared objects such as `providers`. See [Configure Harness](../run/configure-harness) for a workspace setup.

## Validation and availability

Schema validation checks types, required fields, enums, unique lists and variant exclusivity. Semantic validation additionally checks registry references, reserved built-in model IDs, duplicate embedding tuples, existing safe process working directories and state paths. Passing config validation does not establish service readiness: preflight checks installed packages, Loop bindings, credentials, MCP phase scope and live capability advertisements. A configured unavailable process/host runtime remains unavailable; Harness does not substitute a different runtime.

Provider-owned storage realization is separate from packaging. Local SQLite state survives package reinstalls; internal tables and migrations are runtime-owned rather than portable Memory Blueprint metadata. See [Providers](../run/providers) for deployment responsibilities and [Memory contracts](memory-contracts) for the portable data boundary.

## Source contract

**Tested with:** CLI **0.1.48**. Field tables follow [the Harness schema](https://github.com/agentpm-dev/cli/blob/v0.1.48/schemas/agentpm.harness.schema.json); defaults and semantic checks follow [the loader](https://github.com/agentpm-dev/cli/blob/v0.1.48/crates/agentpm-cli/src/harness_config.rs). The candidate checked for this reference retains these version-1 schema bytes. Use [Harness CLI](cli/harness) for flags and [Harness SDK](sdk/harness) for host registration APIs.
