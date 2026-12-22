# agentpm package

Build a local package archive and portable build descriptor without authenticating or publishing.

## Synopsis

```text
agentpm package [OPTIONS]
```

## Options

| Option | Value | Default | Description |
| --- | --- | --- | --- |
| `--manifest` | Path | `agent.json` | Package manifest to build. Python dependencies require a prepared lockfile. |
| `--strict` | Flag | Off | Treat manifest-lint warnings as errors. |
| `--output` | Directory | `target/agentpm/build` | Output bundle directory containing the archive and package-build.json. |
| `--machine` | Flag | Off | Emit one structured JSON result to stdout; progress and warnings go to stderr. |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

Compatibility: the hidden legacy `--schema` option is recognized but rejected by packaging preflight. It is not a supported override. There is no legacy-build bypass; use [lint](/docs/v0.2/reference/cli/lint) to inspect and upgrade older definitions.

## Examples

**Command** · package.build · compiled

```bash
agentpm package --strict --machine --output target/agentpm/build
```

Uses the current manifest and the specified build destination. Requires prepared source and, for Python dependencies, a fresh recorded resolution in `agent.lock`. See [Publish from CI](/docs/v0.2/workflows/publish-from-ci) for complete portable and multi-platform build workflows.

## Behavior and output

- Requires an explicit supported standard and canonical standalone validation. Packaging performs file and build-readiness checks separately from standard conformance and does not establish Runner readiness.
- Produces a package archive and its sibling `package-build.json`. Keep the two files together when moving a build bundle.
- Reuses a prepared, fresh Python resolution; use [publish dry-run](/docs/v0.2/reference/cli/publish) to prepare or refresh Python resolutions, not this command.
- Does not upload or publish a release.

### Build descriptor

The descriptor type is `agentpm.package.build.v1`. Its fields are:

| Field | Meaning |
| --- | --- |
| `type` | Build descriptor format identifier. |
| `artifact_path` | Archive filename relative to the descriptor directory. |
| `build_target` | Concrete packaging host target. |
| `target` | Classified payload target; null for legacy single-archive packages. |
| `format` | Archive format. |
| `artifact_sha256` | Full SHA-256 archive digest. |
| `artifact_size` | Archive size in bytes. |
| `manifest_digest` | Canonical manifest digest. |
| `python_resolution_digest` | Python resolution digest, or null. |
| `diagnostics` | Typed payload/collection diagnostics. |
| `metadata` | Publication metadata including manifest and release identity. |

This is build output, not an authored manifest field or replacement for a logical release document. See [Release integrity](/docs/v0.2/reference/release-integrity) for digest and format contracts.

### Machine output

| Status | Fields in addition to `schema_version` (1) and `status` |
| --- | --- |
| `success` | `descriptor_path`, `build` |
| `error` | `error.message`, `error.diagnostics` |

The `build` field contains the descriptor. On a handled build failure, the error result includes typed payload diagnostics when available. Human output on success names the descriptor path.

## Errors and exit status

A successful build exits `0`. Preflight, payload or filesystem failures exit `1`; invalid command usage exits `2`. Parser errors occur before machine output is enabled and do not produce the JSON error envelope. Use the error message and, with machine output, diagnostics to identify the failed requirement.

## Publication is separate

Pass the saved descriptor to [agentpm publish](/docs/v0.2/reference/cli/publish) using `--build`. The publish command verifies the saved archive and metadata before upload. Use the [saved-build CI workflow](/docs/v0.2/workflows/publish-from-ci) for fan-in, required targets and signing. A publish dry-run prepares a local artifact without uploading; it does not replace the portable build descriptor workflow.

## Related reference

- [Python dependencies](/docs/v0.2/reference/python-dependencies)
- [Release integrity](/docs/v0.2/reference/release-integrity)
- [agentpm publish](/docs/v0.2/reference/cli/publish)
