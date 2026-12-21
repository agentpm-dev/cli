# agentpm publish

Validate, package and publish a new immutable package version to the Registry.

## Synopsis

```text
agentpm publish [OPTIONS]
```

## Options

| Option                  | Value                  | Default              | Description                                                                                                                    |
| ----------------------- | ---------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `--manifest`            | MANIFEST               | `agent.json`         | Path to the manifest (agent.json)                                                                                              |
| `--strict`              | Flag                   | Off                  | Treat manifest-lint warnings as errors; payload narrowing warnings remain diagnostic                                           |
| `--dry-run`             | Flag                   | Off                  | Validate/package without upload; prepare missing or stale Python resolution in agent.lock                                      |
| `--quiet`               | Flag                   | Off                  | Suppress progress output (also auto-enabled when not a TTY)                                                                    |
| `--sign`                | Flag                   | Off                  | Sign with an encrypted author key; unlock with AGENTPM_KEY_PASSPHRASE or a prompt                                              |
| `--key-id`              | KEY_ID                 | None                 | Key id to use when --sign (from `agentpm keys list`)                                                                           |
| `--key-file`            | FILE                   | None                 | Encrypted StoredKeyV1 JSON file for signing on an ephemeral runner                                                             |
| `--build`               | DESCRIPTOR             | None                 | Publish saved package-build descriptors instead of rebuilding source Repeatable.                                               |
| `--expect-build-target` | EXPECTED_BUILD_TARGETS | None                 | Expected concrete packaging host; repeat per matrix host. Requires --build.                                                    |
| `--token`               | PAT                    | Resolved credentials | Personal Access Token for headless auth (overrides env/file)                                                                   |
| `--namespace`           | HANDLE                 | None                 | Publisher namespace handle. Required for Python Tool releases; otherwise inference requires an unambiguous eligible namespace. |
| `--refresh-python`      | Flag                   | Off                  | Refresh Python resolution and local Tool lock state; requires --dry-run.                                                       |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

## Examples

For an authored package and a publisher namespace you control:

```bash
agentpm publish --dry-run
agentpm publish --namespace your-handle
agentpm publish --build target/agentpm/build/package-build.json --namespace your-handle
```

The last command requires a bundle made by [agentpm package](/docs/v0.2/reference/cli/package). Publishing uploads a new version; use [Publish](/docs/v0.2/workflows/publish) for account, namespace and signing setup and [Publish from CI](/docs/v0.2/workflows/publish-from-ci) for a complete saved-build workflow.

## Source and saved-build modes

| Mode                         | Inputs and side effects                                                                                              |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Source publication           | Read `agent.json`, validate, collect/package files, reserve, upload and finalize the new version                     |
| `--dry-run`                  | Validate and prepare a local artifact without upload; may create/update recorded Python resolution in `agent.lock`   |
| `--dry-run --refresh-python` | Explicitly replace local Python resolution for changed dependency inputs                                             |
| Repeated `--build`           | Publish saved bundles after verifying archive hashes, metadata, manifest validity, kind/version and target inventory |

`--build` conflicts with `--dry-run` and `--refresh-python`. `--expect-build-target` requires saved builds and verifies their packaging hosts. A matrix missing an expected host fails before upload. Duplicate payload targets and mixed portable/concrete claims fail; do not relabel or discard artifacts to bypass those checks.

A Python Tool publication requires `--namespace` and uses one atomic release with its complete target inventory. Other current kinds use one saved single-archive bundle. When namespace inference is applicable, omission is only unambiguous with one eligible publisher namespace. See [Release integrity](/docs/v0.2/reference/release-integrity) for exact format/digest rules.

## Validation and packaged content

Source, dry-run and saved-build paths require an explicit supported `standard` and canonical standalone APDS checks. Existing file, semantic, size and build-readiness checks still apply. `--strict` promotes manifest-lint warnings to errors; informational payload narrowing diagnostics are a separate category.

Knowledge/Memory output must be freshly built. Python packaging reuses recorded dependencies when fresh; dry-run can prepare missing/stale resolution. `--refresh-python` requires dry-run. Creating a local archive with `agentpm package` or `agentpm publish --dry-run` does not validate the resolved dependency graph or establish Runner readiness.

### Registry validation

The Registry independently validates the uploaded bytes against the reservation and applicable standalone, resolved and packaged rules before finalization. Client-side lint cannot authorize publication. Kind/name/version, declaration, digest and applicable files must match. Inaccessible dependency metadata fails explicitly. Referenced historical undeclared dependencies can retain legacy-inferred/incomplete declaration evidence without having their bytes rewritten.

APDS failures retain `apds_nonconformant`, `apds_unsupported` or `apds_incomplete` classifications and scoped rule/source-path details. Authorization, signing, capacity and storage errors remain separate. Existing pending uploads are not exempt from active enforcement; an invalid reservation must be corrected locally, rebuilt and reserved afresh. Completed-publication replay returns its existing receipt. See [Package Health API](/docs/v0.2/reference/package-health-api) for recorded evidence fields and limits.

## Authentication and signing

The current CLI requires a configured token even for `--dry-run`; this local requirement does not establish that the token is valid or authorized. Use `agentpm package` to build an already-prepared bundle without credentials.

Actual publication requires current credentials, namespace role and capacity/entitlement where applicable. Resolve a token from `--token`, `AGENTPM_TOKEN`, then saved login. Current `packages:publish` covers all supported kinds; legacy `tools:publish` is Tool-only.

`--sign` uses a local passphrase-encrypted author key. `--key-id` selects a local ID; `--key-file` supplies an encrypted key on an ephemeral runner and requires `--sign`. These two selectors conflict. Unlock with `AGENTPM_KEY_PASSPHRASE` or the interactive prompt; an explicit signing failure never retries unsigned. The key must be registered/authorized for the target namespace. [Signing and verification](/docs/v0.2/security/signing) covers required/optional/off policy and historical verification.

## Behavior and output

Publishes an immutable version and prints its Registry detail URL after successful finalization. Quiet mode (also selected for noninteractive stderr) suppresses progress. This command has no `--machine` flag; CI uses portable build descriptors to separate build and publish.

## Errors and exit status

| Exit status | Meaning                                                                                                         |
| ----------- | --------------------------------------------------------------------------------------------------------------- |
| 0           | Publication or dry-run completed.                                                                               |
| 1           | Validation, dependency preparation, signing/credentials, reservation/upload/finalization or filesystem failure. |
| 2           | Invalid parser usage or conflicting flags.                                                                      |

A published version cannot be replaced; correct source defects in a new version.

## Related reference

- [agentpm package](/docs/v0.2/reference/cli/package)
- [Python dependencies](/docs/v0.2/reference/python-dependencies)
- [Release integrity](/docs/v0.2/reference/release-integrity)
