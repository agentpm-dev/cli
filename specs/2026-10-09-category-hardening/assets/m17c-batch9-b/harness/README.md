# Harness reference verification

Owned pages are frozen for parent integration: `agentpm-api/docs/v0.2/reference/harness-config.mdx` and `harness-protocols.mdx`. Only those two MDX files and this evidence directory were edited by this worker. No product Rust/API/schema, approved A pages, manifest, navigation, migration aliases, ledger, tasks or test-plan edits.

## Results

- Unchanged-runtime native baseline: **243 passed**: config 11, machine control 14, Harness runtime 180, Knowledge query 21, Tool machine 8, MCP serving 9. Logs preserve the actual selected test names and results. MCP socket tests initially hit sandbox restrictions; their successful rerun used local socket permission.
- Both installed published CLI 0.1.48 and candidate: 45 config cases (19 complete source-extracted positive snippets and 26 schema negatives), seven machine control requests, two actual process-provider cases (successful generation and rejected version-2 service response).
- Successful process generation decodes the exact authored action example, including omitted optional `assistant_content`. The local process never contacts a model API. Its entire initialization/generate exchange is retained in runtime receipts.
- Nineteen authored config examples validate with Draft 2020-12. Property coverage checks each schema section separately, including nested variants. Thirteen JSON/JSONL example objects parse. The native role/runtime tests provide additional capability, payload, error, timeout, scope, normalization, restart/no-replay, lifecycle and cancellation coverage; JSON parsing alone is not claimed as protocol validation.
- Both owned pages compile with the actual MDX compiler, explicit `scaffold: false`, and all their links/fragments resolve against current page metadata. Exact heading IDs are in `compiler.json`; readable heading inventory is in `headings.json`.
- MDX Prettier and Python Black passed. Owned MDX `git diff --check` passed. No Rust was edited.

## Configuration excerpt refinement

The configuration page now places 18 visible root-context examples beside related field groups, plus the original minimal example. The three former combined examples were moved or split into the relevant sections, avoiding duplicate combined configurations and extra disclosure UI. Existing opening copy, field tables and headings were preserved. The protocols page was read for validation and was not edited in this refinement.

The final config MDX SHA-256 is `1eab48f4ac7baadf9cd996283a9104e614562d5f405c823e566a2f3cae6355a5`. This freeze hash was communicated before final schema/CLI/compiler checks; MDX stayed unchanged throughout those checks.

`verify.py` extracts every JSON fence directly from the final MDX. `schema-fixtures.json` records its section, source line, code hash, value, full MDX hash, pinned schema tag/hash and a schema-constrained leaf mutation derived from each example. The script asserts the checked-in schema equals the published v0.1.48 schema byte-for-byte. `runtime-receipts.json` associates each positive loader receipt with the extracted excerpt; it verifies an actual parsed preflight report, not a successful Run. All 19 positives and 26 negatives were exercised on both released and candidate binaries (45 cases each). The 26 negatives comprise seven existing boundary fixtures plus 19 source-derived invalid-type mutations. All seven machine controls and both local process-service cases were rerun per binary, without external providers.

`config-excerpts-verification.json` contains the refinement counts and frozen source hash. `verification-summary.json` retains the separately identified 243-test native baseline; those unchanged-runtime suites were not repeated for an examples-only edit. The actual MDX compiler and link checks were rerun, as were MDX Prettier, Python Black and owned-page whitespace checks. Parent owns the final browser/DB/full-edition checks.

## Source and release comparison

`source-owners.json` records repository HEADs and SHA-256 file ownership, plus matching published-tag source hashes. `runtime-receipts.json` records exact released/candidate binary paths, hashes, version output, command output, machine frames and real process-service exchanges. Schema and the config/machine/service/Knowledge/MCP implementation sources agree with the published tag. The captured Harness Tool runtime difference is in an existing test, not production behavior; it adds explicit Skill resource authorization coverage.

Schema annotations are distinguished from deserialization/runtime defaults. Notable source corrections include no invented model-selection environment fallback, omitted write-review configuration disabling model write review, approval timeout precedence, unknown MCP phases warning/being ignored there, inherited process environment, service initialize/initialized kinds, response payload versus result distinction, Hook-name methods, approval capability defaults/aliases and accepted decisions, optional assistant content, and complete semantic action discriminators.

## Historical and deferred content disposition

The complete `docs/v0.1/advanced/harness-config.mdx` predecessor is covered: minimal config, strict version/unknown-field rules, workspace path resolution, every populated example property, stricter Loop step ceiling, process/host descriptors, built-in/custom model IDs/options, eight Hooks/failure policy, MCP import/export Session ownership, trace defaults/content and limited branding. The former large JSON example is replaced with exhaustive section tables and 19 short complete configs beside related tables.

The complete `docs/v0.1/advanced/harness-protocols.mdx` predecessor is covered and expanded: Harness JSONL, Session concurrency, host services and terminal results; actual process-service initialization/correlation/roles; Tool machine envelopes; Knowledge local query and embedding adapter validation; HTTP MCP operations and stdout machine lifecycle; version/ID/error/no-fallback rules. Practical Template/setup examples remain in Run guides, linked rather than duplicated.

Relevant provider/state and CLI/SDK predecessor boundaries are retained through trusted scopes, explicit runtime mapping/no fallback, exact external realization attestation, no automatic backend provisioning, local SQLite state location, semantic embedding configuration, provider-owned storage and Session export ownership. Internal SQLite table layouts and portable Memory record/batch contracts belong to the separately owned Memory reference; SDK method signatures belong to the SDK references. The shared migration ledger was deliberately not edited; the parent owns final dispositions and alias repairs.

## Reproduce

From the workspace root, using the existing Registry virtualenv with jsonschema:

```sh
agentpm-api/.venv/bin/python agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/harness/verify.py
agentpm-api/.venv/bin/python agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/harness/check_docs.py
```

From `agentpm`, the focused native commands used were `cargo test -p agentpm-cli --offline` with `--bin agentpm` and each of `harness_config`, `commands::harness::tests::machine`, `harness_runtime::`, `commands::knowledge::tests::query_`, `commands::serve::tests::`; plus `--test run_machine`. Local mock HTTP tests require socket permission. Do not run unrelated provider/infrastructure suites for this evidence.

`build_config_tables.py` emits the schema-owned field table inventory for auditing; it does not modify documentation. Final MDX remains author-owned and formatted.

## Limits and parent gates

No paid providers, external infrastructure, Registry mutation, production changes or release changes. Tests use installed local binaries and isolated temporary workspaces. Full-edition migration/DB/browser/search/build integration, owner acceptance and hosted CI belong to the parent. The initial whole-edition compile encountered a concurrently changing SDK heading alias; the owned compiler/link check passed independently without editing or bypassing the migration source. Do not interpret this worker's checks as full Checkpoint B acceptance.
