# Tool execution

A **Tool** receives JSON input and returns JSON output. Either can be an object, an array or another JSON type allowed by its declared schemas. This reference defines the process boundary and AgentPM's local runtime behavior. Use [Author a Tool](/docs/v0.2/components/tools/author) for a complete project, or [Run](cli/run) for CLI options.

## Process contract

The [APDS Tool rules](/standards/agentpm/1.0.0#tool-execution-contracts) require a compatible Runner to preserve these boundaries:

| Boundary    | Producer → consumer              | Contract                                                                                                                              |
| ----------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Input       | Caller → Tool stdin              | One JSON value satisfying the manifest's `inputs`.                                                                                    |
| Result      | Tool stdout → caller             | One JSON value satisfying `outputs`, with successful process exit. Logs or a second JSON value on stdout violate the strict contract. |
| Diagnostics | Tool stderr → caller diagnostics | Human-readable diagnostics; stderr alone does not make a successful process fail.                                                     |
| Failure     | Process/runtime → caller         | Nonzero exit, timeout, invalid JSON or schema mismatch is an invocation failure.                                                      |

For example, this is the **entire stdin payload**, not a CLI or SDK envelope:

```json title="Caller → Tool stdin: input"
{ "text": "A short note." }
```

With a matching output schema, the Tool can return this **entire stdout payload** and exit zero:

```json title="Tool stdout → caller: result"
{ "summary": "A short note." }
```

The process must finish successfully, its stdout must parse, and the result must satisfy the output schema. These are separate checks. A schema-valid result such as `{ "ok": false }` is ordinary application data when the process succeeds; it is not automatically a runtime failure. Host request/result envelopes are separate from the Tool payload.

### Schemas and validation

`inputs` and `outputs` are required JSON Schema objects. AgentPM uses Draft 2020-12 validation. The input is checked before launching the process; output is checked after successful exit and JSON parsing. A malformed schema and a value that fails a valid schema are different errors. JSON Schema `default` annotates a value; validation does not insert it.

The examples below are **root-field excerpts from an `agent.json` file**, not complete manifests. Empty `{}` schemas accept any JSON value. Prefer a specific object contract for public Tools and reject unknown properties when that fits the interface.

## Entrypoint and interpreter

| Field                   | Requirement / AgentPM default    | Meaning                                                                                                      |
| ----------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `entrypoint.command`    | Required                         | `python`, `python3`, `node`, `nodejs` or an absolute interpreter path. It is not an arbitrary shell command. |
| `entrypoint.args`       | Required, nonempty array         | Arguments passed in their authored order. Shell operators are not interpreted.                               |
| `entrypoint.cwd`        | Optional; `"."`                  | Working directory relative to the installed Tool root. It must exist.                                        |
| `entrypoint.timeout_ms` | Optional; `60000`                | Invocation timeout in milliseconds. `run --timeout-ms` overrides it for that invocation.                     |
| `entrypoint.env`        | Optional; empty map              | Fixed environment overlays. Store credential names/declarations, not secret values, in published source.     |
| `runtime.type`          | If runtime is declared: required | `python` or `node`; must agree with the entrypoint interpreter.                                              |
| `runtime.version`       | If runtime is declared: required | Minimum interpreter version, such as `3.11` or `20`.                                                         |
| `runtime.dependencies`  | Python only; optional            | Python distribution requirements used by managed installation; not Component dependencies.                   |
| `files`                 | Required, nonempty array         | Literal package-relative files/directories packaged with the Tool. Not globs.                                |

```json title="Tool execution fields (root excerpt)"
{
  "runtime": { "type": "python", "version": "3.11" },
  "entrypoint": {
    "command": "python3",
    "args": ["-u", "-m", "example_tool"],
    "cwd": ".",
    "timeout_ms": 10000,
    "env": { "OUTPUT_STYLE": "detailed" }
  },
  "files": ["example_tool"]
}
```

AgentPM selects a compatible interpreter, validates its family/version and invokes the argument vector without a shell. `AGENTPM_PYTHON` or `AGENTPM_NODE` can select an interpreter; an SDK invocation override takes priority over the process value, then the manifest command is the fallback. Installed managed Python Tools run in their prepared environment. A missing or stale environment needs [installation repair](cli/install), not a different Tool payload.

### Environment precedence

For ordinary Tool variables, later layers override earlier ones:

| Order | Source                             | Effect                                                |
| ----- | ---------------------------------- | ----------------------------------------------------- |
| 1     | Ambient process environment        | Starting values. An existing empty string is present. |
| 2     | `environment.vars.NAME.default`    | Fills absent keys only.                               |
| 3     | `entrypoint.env`                   | Overrides the preceding values.                       |
| 4     | Caller / SDK environment overrides | Highest ordinary-variable priority.                   |

Each `environment.vars` entry requires a boolean `required` and string `description`; `default` is an optional string. Required keys must exist after merging, including when their value is empty. On managed Python environments, AgentPM sets `VIRTUAL_ENV`, prepends the managed interpreter directory to `PATH`, and removes `PYTHONHOME`/`PYTHONPATH` overrides to preserve isolation. Legacy non-managed Python paths follow their compatibility behavior.

```json title="Environment declarations and fixed overlay (root excerpt)"
{
  "environment": {
    "vars": {
      "OUTPUT_STYLE": {
        "required": false,
        "description": "Result presentation",
        "default": "short"
      },
      "API_TOKEN": {
        "required": true,
        "description": "Credential supplied by the consumer"
      }
    }
  },
  "entrypoint": {
    "command": "python3",
    "args": ["main.py"],
    "env": { "OUTPUT_STYLE": "detailed" }
  }
}
```

Here, the fixed overlay makes `OUTPUT_STYLE` detailed unless the caller overrides it. `API_TOKEN` must come from the consumer; its secret value is not declared above.

## AgentPM results and failures

Ordinary `agentpm run` prints the validated Tool result as JSON. Machine mode wraps it in a versioned result envelope; see [Tool machine messages](harness-protocols#agentpm-run---machine). Both SDKs return the result value rather than the CLI envelope. The historical SDK adapter can accept a JSON object following log lines; that compatibility behavior is not the strict APDS stdout contract.

| Failure                               | What to inspect                                                                                          |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Missing selection or installed files  | Workspace `agent.lock`, selected version and installed package directory.                                |
| Interpreter or environment failure    | Required runtime, minimum version, interpreter override and managed installation.                        |
| Input schema error                    | The supplied input and `inputs`; the Tool has not been launched.                                         |
| Nonzero process exit                  | stderr and the Tool's documented failure behavior.                                                       |
| Invalid output or output schema error | stdout must be one JSON value conforming to `outputs`.                                                   |
| Timeout / output limit                | Timeout configuration and captured diagnostics. AgentPM's default combined stdout/stderr limit is 1 MiB. |

Timeout cleanup terminates the child; on Unix the process group is also cleaned up. This is not an operating-system sandbox or a promise to roll back external actions. Tool logs/captured artifacts can contain supplied data; apply the appropriate application policy.

## Defining inputs and outputs (JSON Schema)

These are illustrative `agent.json` field fragments using JSON Schema Draft 2020-12, retained from the historical Tools reference. Wrap the shown fields in a complete manifest. The current CLI validates input and output against the declared schemas; JSON Schema keywords do not insert default values or guarantee application-level success.

### 1) Minimal object with a required field

```json
{
  "inputs": {
    "type": "object",
    "properties": {
      "text": { "type": "string", "description": "Text to process" }
    },
    "required": ["text"],
    "additionalProperties": false
  },
  "outputs": {
    "type": "object",
    "properties": {
      "summary": { "type": "string" }
    },
    "required": ["summary"],
    "additionalProperties": false
  }
}
```

### 2) Optional parameters with defaults

```json
{
  "inputs": {
    "type": "object",
    "properties": {
      "text": { "type": "string" },
      "max_sentences": {
        "type": "integer",
        "minimum": 1,
        "maximum": 10,
        "default": 3,
        "description": "Maximum number of sentences."
      }
    },
    "required": ["text"],
    "additionalProperties": false
  }
}
```

### 3) Enums, unions, and nullable

```json
{
  "inputs": {
    "type": "object",
    "properties": {
      "text": { "type": "string" },
      "style": { "type": "string", "enum": ["bullet", "abstract", "headline"] },
      "language": {
        "oneOf": [
          { "type": "string", "enum": ["en", "es", "fr", "de"] },
          { "type": "null" }
        ],
        "description": "If null, auto-detect."
      }
    },
    "required": ["text"],
    "additionalProperties": false
  }
}
```

### 4) Arrays and item schemas

```json
{
  "inputs": {
    "type": "object",
    "properties": {
      "documents": {
        "type": "array",
        "items": { "type": "string", "minLength": 1 },
        "minItems": 1
      }
    },
    "required": ["documents"],
    "additionalProperties": false
  }
}
```

### 5) Numbers with constraints (good for budgets/limits)

```json
{
  "inputs": {
    "type": "object",
    "properties": {
      "budget_ms": { "type": "number", "minimum": 0, "maximum": 10000 }
    },
    "required": ["budget_ms"],
    "additionalProperties": false
  }
}
```

### 6) Nested objects and patternProperties

```json
{
  "inputs": {
    "type": "object",
    "properties": {
      "text": { "type": "string" },
      "metadata": {
        "type": "object",
        "patternProperties": {
          "^[a-zA-Z_][a-zA-Z0-9_]*$": {
            "type": ["string", "number", "boolean"]
          }
        },
        "additionalProperties": false
      }
    },
    "required": ["text"],
    "additionalProperties": false
  }
}
```

### 7) Discriminated unions (advanced)

```json
{
  "inputs": {
    "oneOf": [
      {
        "type": "object",
        "properties": {
          "mode": { "const": "single" },
          "text": { "type": "string" }
        },
        "required": ["mode", "text"],
        "additionalProperties": false
      },
      {
        "type": "object",
        "properties": {
          "mode": { "const": "batch" },
          "documents": {
            "type": "array",
            "items": { "type": "string" },
            "minItems": 1
          }
        },
        "required": ["mode", "documents"],
        "additionalProperties": false
      }
    ]
  }
}
```

Guidance:

- Prefer `type:"object" + properties + required` for clarity.
- Use `additionalProperties:false` to catch typos early.
- Record sensible defaults with `default`. The Tool must apply them; an output field such as `used_defaults` can show which fallbacks it used.
