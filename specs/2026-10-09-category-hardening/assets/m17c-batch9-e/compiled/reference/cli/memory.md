# agentpm memory

Build or inspect generated contracts for a Memory Blueprint.

## Synopsis

```text
agentpm memory [OPTIONS] <COMMAND>
```

## Subcommands

| Subcommand | Description                                                      |
| ---------- | ---------------------------------------------------------------- |
| `build`    | Validate a Memory Blueprint and generate its resolved contracts. |
| `inspect`  | Inspect local or installed Memory metadata without rewriting it. |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

## agentpm memory build

Validate a Memory Blueprint and generate its resolved contracts.

### Synopsis

```text
agentpm memory build [OPTIONS]
```

### Options

| Option       | Value    | Default      | Description                          |
| ------------ | -------- | ------------ | ------------------------------------ |
| `--manifest` | MANIFEST | `agent.json` | Path to the Memory manifest to build |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

### Examples

```bash
agentpm memory build
agentpm memory build --manifest ./agent.json
```

### Behavior and output

Requires an explicit supported standard and canonical standalone validation. Resolves authored record schemas and creates one contract per declared space/record-type pairing. Writes `memory/contracts/index.json`, `memory/build.json` and the generated contracts. Build metadata binds inputs and output hashes so later inspection can detect stale or modified files. It does not provision a Memory store or execute lifecycle operations.

## agentpm memory inspect

Inspect local or installed Memory metadata without rewriting it.

### Synopsis

```text
agentpm memory inspect [OPTIONS] <PATH_OR_PACKAGE>
```

### Arguments

| Argument          | Required | Description                                                            |
| ----------------- | -------- | ---------------------------------------------------------------------- |
| `PATH_OR_PACKAGE` | Yes      | Local directory/manifest path or installed Memory Blueprint reference. |

### Options

| Option   | Value | Default | Description                                         |
| -------- | ----- | ------- | --------------------------------------------------- |
| `--json` | Flag  | Off     | Print inspection metadata and build status as JSON. |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

### Examples

```bash
agentpm memory inspect .
agentpm memory inspect ./agent.json --json
```

### Behavior and output

Accepts a local directory/manifest or installed Memory reference (including exact/range selectors and the `memory:` prefix). Inspection is read-only. Authored local input requires a supported declaration; historical installed artifacts retain the compatibility inspection path.

Reports identity/paths, authored scopes/record types/spaces/operations, generated contract inventory and normalized build status (`fresh`, `not_built`, `stale`, `invalid`, `unsupported`). Mismatch details distinguish changed input, missing/modified output and unsupported/inconsistent build metadata. Publishing requires a fresh build; inspection alone does not repair it. SDK contract loaders consume these generated contracts without starting a store or lifecycle operation.

With `--json`, inspection returns:

| Field                                                | Meaning                                                              |
| ---------------------------------------------------- | -------------------------------------------------------------------- |
| `kind`, `name`, `version`                            | Selected Memory Blueprint identity                                   |
| `target`                                             | Input selector and resolved package, manifest, build and index paths |
| `status`                                             | Normalized build/freshness status                                    |
| `memory`                                             | Authored scopes, record types, spaces and operations                 |
| `source_schemas`                                     | Declared source-schema paths, availability and hashes                |
| `contracts`                                          | Generated contract inventory and availability                        |
| `build_metadata`, `contract_index`                   | Recorded generated metadata, when present                            |
| `expected_build_metadata`, `expected_contract_index` | Computed comparison values, when available                           |
| `mismatches`                                         | Structured reasons generated output is missing, stale or invalid     |

## Errors and exit status

| Exit status | Meaning                                                                                           |
| ----------- | ------------------------------------------------------------------------------------------------- |
| 0           | Build/inspection completed, including inspection reporting missing or stale build output.         |
| 1           | Malformed authored input, unsupported declaration, unresolved target or build/filesystem failure. |
| 2           | Invalid command usage.                                                                            |

Use inspect's structured status and mismatch details, not only process exit, to judge freshness.

## Related reference

- [Memory Blueprints](/docs/v0.2/components/memory)
- [Memory contracts](/docs/v0.2/reference/memory-contracts)
- [agentpm publish](/docs/v0.2/reference/cli/publish)
