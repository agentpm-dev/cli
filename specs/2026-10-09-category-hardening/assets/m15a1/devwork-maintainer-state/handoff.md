# devwork-maintainer-state M15A.1 owner handoff

**Final integration:** The final source/archive verification and current artifact digest are in [final-summary.json](final-summary.json) and the [batch handoff](../../../m15a1-batch-five-verification.md). They supersede the worker artifact snapshot below. Main completed version-availability, old trusted-install and full digest checks. Publication and post-publication gates remain pending. Normal owner commands use the released CLI production default.

Prepared `@zack/devwork-maintainer-state@0.1.1` locally; stopped before owner publication. Local definition and packaged content conform to AgentPM APDS 1.0.0. Version availability and historical-release baselines are owned by main and were not checked by this worker.

## Exact source paths changed

All paths below are relative to `agentpm-examples/memory-packages/devwork-maintainer-state/`:

- `agent.json`: pinned APDS schema URL, supported standard declaration, version 0.1.0 to 0.1.1; Prettier whitespace changes only elsewhere.
- `README.md`: release declaration, actual strict validation/build/inspection/package commands, CLI prerequisite, generated output location, and truthful consumer/storage/lifecycle readiness limits. No Card.
- `memory/build.json`: real CLI 0.1.47 build timestamp `2026-12-09T23:46:53Z`, manifest hash, generated index and contract hashes.
- `memory/contracts/index.json`: regenerated SHA-256 values for the three versioned contracts.
- `memory/contracts/active_work_threads.work_thread.schema.json`: generated `$id` package version only.
- `memory/contracts/follow_up_notes.follow_up_note.schema.json`: generated `$id` package version only.
- `memory/contracts/maintainer_profile.maintainer_preference.schema.json`: generated `$id` package version only.

No authored source schema changed. Entire authored `memory` object is semantically identical: 2 scopes, 3 record types, 3 spaces, 3 operations, and all descriptions, schema versions, governance annotations, retention, capacity, triggers, source handling and provenance settings preserved. Both source schema aggregate and contract-input hashes remain unchanged. No dependencies or composed graph; no lock needed. No live records introduced.

## Verification and exact results

All CLI commands used `/Users/zackhine/projects/agentpm-project/agentpm/target/debug/agentpm` with `AGENTPM_TELEMETRY=0` and `AGENTPM_BASE_URL=https://api.agentpackagemanager.com`. Each command's argv, cwd, timestamps, exit code, stdout and stderr are retained in the matching `*.result.json`, `*.stdout`, `*.stderr` files here.

| Evidence prefix                           | Command (from package unless noted)                                                   | Exit/result                                   |
| ----------------------------------------- | ------------------------------------------------------------------------------------- | --------------------------------------------- |
| `standalone-lint`                         | `agentpm lint --strict --apds standalone --format json`                               | 0; conformant, no issues or unevaluated rules |
| `memory-build`                            | `agentpm memory build`                                                                | 0; 3 generated contracts                      |
| `memory-inspect` / `memory-inspect-final` | `agentpm memory inspect . --json`                                                     | 0; fresh, no mismatches                       |
| `packaged-source-lint`                    | `agentpm lint --strict --apds packaged --package-root . --format json`                | 0; conformant, no issues or unevaluated rules |
| `package`                                 | `agentpm package --strict --machine --output <this evidence directory>/build`         | 0; no diagnostics                             |
| `packaged-archive-lint`                   | same packaged lint, cwd `unpacked/`                                                   | 0; conformant, no issues or unevaluated rules |
| `memory-inspect-archive`                  | same Memory inspection, cwd `unpacked/`                                               | 0; fresh, no mismatches                       |
| `format-source-check`                     | installed web Prettier `--check agent.json README.md`                                 | 0                                             |
| `format-generated-check`                  | installed web Prettier `--check --parser json-stringify` on all generated Memory JSON | 0                                             |

Prettier is `/Users/zackhine/projects/agentpm-project/agentpm-web/node_modules/.bin/prettier`. The initial default generated-JSON formatting pass reflowed arrays; the subsequent `json-stringify` pass restored the exact generator serialization. This parser preserves byte-based contract hashes; final source and archive inspection independently verify freshness. No hand-edited build timestamp or hash was used. Authored source schemas were deliberately left byte-for-byte unchanged.

`invariants.json` records source baseline comparisons, generated-only semantic changes, hashes and all archive members. The 10 archived files match their corresponding source bytes exactly, including the manifest and README; no evidence or unrelated files were packaged. `readme-links.json` records all three relative schema links as present. The GitHub source link matches this package's repository path; no live URL check was performed. No tests added for metadata/copy; actual Memory build/inspection and artifact checks cover this change.

## Reviewable artifact and publication gates

- Descriptor: `build/package-build.json`.
- Archive: `build/devwork-maintainer-state-0.1.1.tar.gz` (4,792 bytes).
- Archive SHA-256: `271217f9768735bbd8b0071daeb54bf97a4fe01b2e08c9bcb232e7b5a128cbe9`.
- No source or packaged issues remain. Local preparation is ready for owner review/publication, conditional on main's version availability and old-release baseline checks. Conformance does not establish Runner compatibility or persistence/lifecycle readiness.

Owner command prepared but NOT RUN (uses the owner's authenticated namespace and registered signing key):

```bash
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/devwork-maintainer-state/build/package-build.json
```

If the owner has multiple signing keys, select the authorized key using `--key-id`. Credentials and signing keys were not accessed by this worker.

Remaining gates owned by main/owner: confirm 0.1.1 availability and historical digests; signed owner CLI publication; record receipt and independent Registry APDS/artifact/signature/scan states; clean install and frozen replay; old-version digest/installability comparison; verify published README and links. Cards do not apply to this Memory package. Consumer pins and consumer READMEs are outside this worker's scope.

Root README impact: no package-specific edit required. Its Memory Blueprint source description and existing directory link remain accurate; no direct version pin for this package appears there. Main owns any coordinated release-story changes and downstream consumers. No shared plan/task/spec/root README was modified. No publishing, push, tags, paid calls, live external actions, schema/runtime functionality or downstream edits were performed.
