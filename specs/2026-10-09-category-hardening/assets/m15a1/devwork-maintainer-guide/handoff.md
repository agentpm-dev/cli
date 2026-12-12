# devwork-maintainer-guide 0.1.1 owner handoff

**Final integration:** The final source/archive verification and current artifact digest are in [final-summary.json](final-summary.json) and the [batch handoff](../../../m15a1-batch-five-verification.md). They supersede the worker artifact snapshot below. Main completed version-availability, old trusted-install and full digest checks. Publication and post-publication gates remain pending. Normal owner commands use the released CLI production default.

Prepared for Stage 2 M15A.1. Locally ready for owner publication, with the documented illustrative-vector and archive limits below. No publication, push, tag, external action, model call, downstream edit, or shared checklist edit was performed.

## Source changes

- `/Users/zackhine/projects/agentpm-project/agentpm-examples/knowledge-packages/devwork-maintainer-guide/agent.json`: `0.1.0` → `0.1.1`; declare `standard: {id: "agentpm", version: "1.0.0"}`; pin `$schema` to `https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json`. No other manifest semantics changed.
- `/Users/zackhine/projects/agentpm-project/agentpm-examples/knowledge-packages/devwork-maintainer-guide/README.md`: describe this APDS release, exact corpus/vector/index counts, repository-only authored documents, retrieval readiness, local verification/package commands and conditional exact-version installation. No Card. Normal user examples contain no telemetry export or Registry URL override.

All evidence and generated artifacts are confined to this handoff's directory. The CLI's package-local generated `target/` was moved here as `package-generated-target/`; source contains only its original ten files.

## Verification

The actual binary was `/Users/zackhine/projects/agentpm-project/agentpm/target/debug/agentpm` (`agentpm 0.1.47`). Internal debug-binary checks used `AGENTPM_TELEMETRY=0` and `AGENTPM_BASE_URL=https://api.agentpackagemanager.com`. The released CLI production default is assumed for user examples and owner publication.

| Check                                                                                                                                                                          | Directory                     | Exit | Result                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------- | ---- | ------------------------------------------------------------------------------------ |
| Installed `agentpm-web/node_modules/.bin/prettier --write/--check agent.json README.md`                                                                                        | Package source                | 0    | Clean JSON/Markdown                                                                  |
| `agentpm lint --strict --apds standalone --format json`                                                                                                                        | Package source                | 0    | Conformant, no issues                                                                |
| `agentpm lint --strict --apds packaged --package-root . --format json`                                                                                                         | Package source                | 0    | Conformant, no issues                                                                |
| `agentpm knowledge inspect . --json`                                                                                                                                           | Package source                | 0    | Manifest and local index fresh; no mismatches                                        |
| `agentpm knowledge build`                                                                                                                                                      | `knowledge-build-probe/` only | 0    | Same manifest semantics and payload hashes; only index CLI version/timestamp changed |
| `agentpm knowledge inspect . --json`                                                                                                                                           | Build probe                   | 0    | Fresh; no mismatches                                                                 |
| `agentpm package --strict --machine --output /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/devwork-maintainer-guide/build` | Package source                | 0    | Saved descriptor/archive, no diagnostics                                             |
| `agentpm lint --strict --apds packaged --package-root . --format json`                                                                                                         | `archive-extracted/`          | 0    | Conformant, no issues                                                                |
| `agentpm knowledge inspect . --json`                                                                                                                                           | `archive-extracted/`          | 0    | Original index and manifest metadata fresh; no mismatches                            |
| Independent counts, associations, hashes and archive audit                                                                                                                     | Source/build/archive          | 0    | See `invariants.json`                                                                |
| `git diff --check -- knowledge-packages/devwork-maintainer-guide`                                                                                                              | Examples repo                 | 0    | No whitespace errors                                                                 |

Exact command arrays, working directories, internal environment, exit codes and separate stdout/stderr paths are in `commands.json`. Raw outputs remain unformatted in `*.stdout.txt` and `*.stderr.txt`. The initial `--format JSON` calls emitted pretty output; the final lowercase `--format json` calls retain structured results.

## Preserved inputs and available archive

All eight `knowledge/` files match `source-before.json` byte-for-byte, including three authored source documents, both JSONL corpus files, binary vectors, provenance and historical index metadata. There are three unique source IDs, six unique chunk IDs, six finite normalized little-endian float32 vectors of four dimensions (96 bytes), and one exact local index. Each chunk references a declared source and contains a verbatim passage from its authored document. Vector row order follows chunk order. Index paths, embedding identity, counts, dimensions, metric and normalization agree with the manifest. All corpus/chunk/source/vector hashes match.

The packaging-only changes do not alter Knowledge build inputs. Historical provenance retains corpus-preparation version `0.1.0`, builder and timestamp, and the original index retains its build version/timestamp. The isolated build probe changed only the latter two index fields; no source metadata refresh or re-embedding was warranted. The separate `agentpm-docs` package was untouched.

The final archive contains seven files: `agent.json`, `README.md`, both corpus JSONL files, `knowledge/embeddings/default.f32`, `knowledge/indexes/default/metadata.json`, and `knowledge/provenance/sources-manifest.json`. Every archived file is byte-identical to source. The three `knowledge/source-docs/*.md` originals are absent from the archive under the existing packager, so their informational corpus/provenance paths cannot be opened from an installed package. This was discovered by the first ten-file expectation audit (exit 1), recorded in `archive-initial-finding.json`, and corrected in README claims. The final audit checks the observed seven-file contract; no packager/runtime/schema change was made.

These are illustrative manually chosen 4-D vectors. No provider, query embedding service, vector database or Runner was configured or evaluated. Packaged APDS conformance does not establish model retrieval quality, execution readiness or availability of the original source Markdown files. No new tests were added for copy/metadata changes; the real CLI checks and independent invariant audit cover this release.

## Final artifact and owner command

- Descriptor: `/Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/devwork-maintainer-guide/build/package-build.json`
- Archive: `/Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/devwork-maintainer-guide/build/devwork-maintainer-guide-0.1.1.tar.gz`
- SHA-256: `sha256:2b44da130675ae34cbf49032c1145e4d2631989cfdff6dd7ad078d4ae1daeef0`
- Size: 4203 bytes

Keep the descriptor beside its archive. From `/Users/zackhine/projects/agentpm-project/agentpm-examples/knowledge-packages/devwork-maintainer-guide`, the owner can publish the validated saved build with the released production CLI and their existing authenticated account/trusted signer:

```bash
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/devwork-maintainer-guide/build/package-build.json
```

This command is a handoff only and was not executed. Earlier build variants are retained in `build-initial/` and `build-before-owner-clarification/` for audit history; publish only the final descriptor under `build/`.

## Main handoff and publication-only gates

Main confirmed the old published `0.1.0` release is signed/attested and `0.1.1` is unused. The worker made no live Registry request. Main's preexisting `published-versions-before.json` and `security-0.1.0-before.json` were read and left unchanged; the old full attested digest is `sha256:47e267e55f8e4b866a5c882091d13121feb64006e3217d3da3f2be0d8d02bf52`.

The root README's existing unversioned package-directory link remains accurate; no required root README edit was found. Shared tasks/spec/plans/root READMEs and downstream consumers were not edited. Main retains downstream version synchronization and any broader README decisions.

Remaining gates are owner CLI publication of only `0.1.1`; independent Registry APDS results, artifact/signature/attestation/scan state and published README/link checks; clean trusted install and frozen replay; and confirmation that `0.1.0` retains its original digest and installability. None is claimed complete by this local preparation.
