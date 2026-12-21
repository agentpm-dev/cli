# agentpm knowledge

Validate and build Knowledge metadata, inspect local or installed Knowledge packages, or query a built vector-mode Knowledge package.

## Synopsis

```text
agentpm knowledge <COMMAND>
```

## Subcommands

| Subcommand | Description                                                   |
| ---------- | ------------------------------------------------------------- |
| `build`    | Validate authored Knowledge and write derived build metadata. |
| `inspect`  | Inspect metadata and freshness without rewriting the package. |
| `query`    | Perform exact local vector search.                            |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

## agentpm knowledge build

Validate authored Knowledge and write derived metadata and, for vector mode, local index metadata.

### Synopsis

```text
agentpm knowledge build [OPTIONS]
```

### Options

| Option       | Value | Default      | Description                  |
| ------------ | ----- | ------------ | ---------------------------- |
| `--manifest` | Path  | `agent.json` | Knowledge manifest to build. |

### Examples

```bash
agentpm knowledge build
agentpm knowledge build --manifest ./agent.json
```

### Behavior and output

Requires an explicit supported standard and canonical standalone validation. The build validates the selected mode and atomically updates derived metadata in `agent.json`. The command does not collect documents, chunk them, or generate embeddings.

| Mode    | Build result                                                                                                                                |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| context | Validates declared documents; records per-document byte counts and SHA-256 digests, aggregate count, total bytes and content hash.          |
| vector  | Validates chunks, sources and vectors; records counts and hashes and generates or refreshes the local index metadata and index declaration. |

The human-readable summary reports the package identity, mode and mode-specific counts/hash or dimensions/index. See [Knowledge formats](/docs/v0.2/reference/knowledge-formats) for exact files, fields and hash contracts.

## agentpm knowledge inspect

Inspect a local or installed Knowledge definition, computed metadata and freshness.

### Synopsis

```text
agentpm knowledge inspect <PATH_OR_PACKAGE> [OPTIONS]
```

### Arguments

| Argument          | Required | Description                                                                      |
| ----------------- | -------- | -------------------------------------------------------------------------------- |
| `PATH_OR_PACKAGE` | Yes      | Directory containing agent.json, manifest path or installed Knowledge reference. |

### Options

| Option   | Value | Default | Description                                                  |
| -------- | ----- | ------- | ------------------------------------------------------------ |
| `--json` | Flag  | Off     | Emit structured JSON rather than the human-readable summary. |

### Examples

```bash
agentpm knowledge inspect .
agentpm knowledge inspect ./agent.json --json
```

An installed package reference can also be used; see [SDK package discovery](/docs/v0.2/reference/sdk/discovery) and [Install and update](/docs/v0.2/workflows/install-and-update) for installed workspace conventions.

### Behavior and output

Inspection runs read-only validation and reports manifest metadata freshness and, in vector mode, index freshness separately. Authored local definitions require an explicit supported standard; historical installed definitions retain their read-only inspection boundary. A valid standalone definition can still have stale generated metadata.

With JSON output:

| Field                                     | Meaning                                                                                                      |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `target`, `manifest_path`, `package_root` | Resolved inspection target and paths.                                                                        |
| `name`, `version`, `mode`                 | Knowledge identity and mode.                                                                                 |
| `manifest_metadata_fresh`                 | Whether stored derived manifest metadata matches current inputs.                                             |
| `manifest_metadata_mismatches`            | Detected manifest metadata discrepancies.                                                                    |
| `build`                                   | Computed context or vector counts, dimensions and hashes as applicable.                                      |
| `index`                                   | For vector mode, available index paths, format, algorithm, freshness, mismatches and recorded build details. |

Human output reports fresh or stale summary status and individual manifest/index status. A stale inspection result does not mean the command failed; use the freshness fields.

## agentpm knowledge query

Search the local exact vector index of a built, fresh vector-mode Knowledge package.

### Synopsis

```text
agentpm knowledge query <PATH_OR_PACKAGE> [QUERY_TEXT] [OPTIONS]
```

### Arguments

| Argument          | Required    | Description                                                                           |
| ----------------- | ----------- | ------------------------------------------------------------------------------------- |
| `PATH_OR_PACKAGE` | Yes         | Local manifest or package path, or installed Knowledge reference.                     |
| `QUERY_TEXT`      | Conditional | Text supplied to the explicit embedding adapter. Required for the adapter input path. |

### Options

| Option                | Value                 | Default                                 | Description                                               |
| --------------------- | --------------------- | --------------------------------------- | --------------------------------------------------------- |
| `--top-k`             | Nonnegative integer   | Manifest retrieval default, otherwise 5 | Maximum number of ranked rows; must be greater than zero. |
| `--score-threshold`   | Floating-point number | Manifest retrieval default if present   | Filter results below this score.                          |
| `--json`              | Flag                  | Off                                     | Emit structured JSON.                                     |
| `--include-text`      | Flag                  | Off                                     | Include chunk text in results.                            |
| `--include-metadata`  | Flag                  | Off                                     | Include chunk and source metadata in results.             |
| `--vector-json`       | FILE or -             | None                                    | Read an explicit query vector from a JSON file or stdin.  |
| `--embedding-command` | CMD                   | None                                    | Execute an explicit embedding adapter using query text.   |

### Examples

Given a fresh vector-mode package in the current directory and a `query.json` file containing a compatible vector:

```bash
agentpm knowledge query . --vector-json query.json --top-k 3 --include-text
```

Given a compatible user-provided executable adapter named `embed-query` on your executable search path:

```bash
agentpm knowledge query . "How does authentication work?" --embedding-command embed-query --json
```

These invocations require actual local inputs. See [Vector Knowledge](/docs/v0.2/components/knowledge/vector) for the prepared package and retrieval workflow.

### Behavior and output

Query validates the manifest, vector data and local index freshness, then ranks matching rows from the canonical vector and chunk/source payloads. The current local exact-search path supports normalized cosine vectors. Query does not automatically embed text: supply either an explicit vector or an adapter. If both options are provided, the explicit vector is selected by the implementation; prefer one input method.

The explicit vector may be a JSON array or an object containing `vector` or `values` and optional embedding metadata. Length and supplied provider/model/dimension metadata must match the package. The adapter is invoked directly with argv rather than through a shell; it reads query text and embedding metadata on stdin and returns vector JSON on stdout. See [Machine and provider protocols](/docs/v0.2/reference/harness-protocols) for the exact adapter payload and bounds.

With JSON output, the response includes `target`, `name`, `version`, `mode`, `query` settings and ranked `results`. Result rows contain `row`, `score`, `chunk_id`, `source_id`, `source_title` and `source_uri`. Inclusion flags add `text`, `chunk_metadata` and `source_metadata`.

## Errors and exit status

| Exit status | Meaning                                                                          |
| ----------- | -------------------------------------------------------------------------------- |
| 0           | Build/inspection/query completed, including inspection reporting stale metadata. |
| 1           | Validation/build/query failure; see the command-specific causes below.           |
| 2           | Invalid parser usage, missing target or nonnumeric option value.                 |

A parsed `--top-k 0` fails at runtime because queries require a positive count.

| Command   | Cause                                                                                                                                                          |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `build`   | Missing or unsupported authored standard, invalid definition, missing/malformed payload, inconsistent counts or invalid vector data.                           |
| `inspect` | Invalid/unresolvable target or malformed contents. Stale metadata can instead be reported as an inspection result.                                             |
| `query`   | Context-mode target, missing or stale metadata/index, unsupported metric/normalization, missing query input, vector or adapter incompatibility, invalid top-k. |

Rebuild changed authored inputs before publishing or querying. Use [Knowledge formats](/docs/v0.2/reference/knowledge-formats) for precise data-format checks, and [Context Knowledge](/docs/v0.2/components/knowledge/context) or [Vector Knowledge](/docs/v0.2/components/knowledge/vector) for practical preparation.

## Related reference

- [Knowledge formats](/docs/v0.2/reference/knowledge-formats)
- [Machine and provider protocols](/docs/v0.2/reference/harness-protocols)
- [agentpm lint](/docs/v0.2/reference/cli/lint)
