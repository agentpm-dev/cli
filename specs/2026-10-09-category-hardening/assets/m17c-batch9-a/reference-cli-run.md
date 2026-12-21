# agentpm run

Execute one installed Tool, validating its JSON input and output against its declared schemas.

## Synopsis

```text
agentpm run [OPTIONS] <SPEC>
```

## Arguments

| Argument | Required | Description                                                               |
| -------- | -------- | ------------------------------------------------------------------------- |
| `SPEC`   | Yes      | Installed Tool reference: unversioned, exact, latest or compatible range. |

## Options

| Option         | Value                           | Default                                       | Description                                                   |
| -------------- | ------------------------------- | --------------------------------------------- | ------------------------------------------------------------- |
| `--input`      | JSON                            | None                                          | Inline JSON input payload                                     |
| `--input-file` | Path                            | None                                          | Path to a JSON input payload file                             |
| `--timeout-ms` | Milliseconds (unsigned integer) | Tool entrypoint timeout; `60000` ms if absent | Override the manifest/default timeout for this invocation     |
| `--machine`    | Flag                            | Off                                           | Emit a stable machine-readable JSON result envelope on stdout |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

## Examples

With the selected Tool installed in this workspace:

```bash
agentpm run @zack/json-transform@0.1.2 --input '{"input":{"user":{"name":"Ada"}},"operations":[{"op":"pluck","path":"user.name","as":"name"}]}'
agentpm run @zack/json-transform@0.1.2 --input-file input.json --machine
```

The second invocation requires `input.json` containing input for that Tool.

## Resolution and input

| Selector                 | Resolution                                              |
| ------------------------ | ------------------------------------------------------- |
| `@namespace/name`        | Prefer the version pinned in `agent.lock`               |
| Exact version            | Require that prepared installed version                 |
| `@namespace/name@latest` | Highest prepared installed version                      |
| SemVer range             | Highest prepared installed version satisfying the range |

This command does not download a missing Tool. `--input` and `--input-file` conflict; otherwise piped stdin supplies JSON. Missing or invalid JSON fails before Tool execution. Required environment variables must be supplied, or have declared defaults. `AGENTPM_PYTHON` and `AGENTPM_NODE` override interpreter discovery; Python releases with a managed environment use their prepared interpreter.

## Behavior and output

The shared runner validates input against the Tool's declared schema, invokes its entrypoint with JSON on stdin, applies its timeout and validates stdout as JSON against the output schema. Human mode writes the Tool's JSON to stdout and diagnostics to stderr. A schema-valid `{"ok": false}` is still application data; process success and application success are different contracts.

With `--machine`, stdout is one envelope containing `schema_version: 1`, `status`, and either `output` or a typed `error`.

## Errors and exit status

| Exit status | Meaning                                                                                          |
| ----------- | ------------------------------------------------------------------------------------------------ |
| 0           | Invocation completed with valid JSON output.                                                     |
| 1           | Missing lock/prepared Tool, validation, environment/runtime failure, process failure or timeout. |
| 2           | Invalid command usage or conflicting input flags.                                                |

Machine errors classify failure without requiring callers to parse human prose. A schema-valid application result such as `{"ok": false}` does not necessarily change the process exit.

## Related reference

- [Use a Tool independently](/docs/v0.2/run/choose-integration)
- [Tool execution contract](/docs/v0.2/reference/tool-execution)
- [Node SDK API](/docs/v0.2/reference/sdk/node)
- [Python SDK API](/docs/v0.2/reference/sdk/python)
