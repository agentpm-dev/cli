# M15A verification, 2026-12-08

The owner confirmed Claude's re-review of the final help refinements passed on
2026-12-08. The owner also confirmed all hosted CI passed on 2026-12-08.
**M15A is complete.** CI acceptance is owner-reported; no run/SHA was independently
fetched. This record covers Stage 2 M15A only.

## Owner-approved help clarity refinements

- Kept the existing `--apds` flag and accepted values. Its metavar is now `SCOPE`;
  help explains that it selects validation scope, while the manifest's `standard`
  selects the standard. No rename or new alias was introduced.
- Registry examples distinguish `@namespace/agent-name` from
  `@namespace/tool-name`, label the two groups and require the Tool to be installed.
- Harness `--machine` and `--headless` describe execution interfaces rather than
  only readiness classification.
- Init hides the automatically rendered static name/description defaults. Its
  conditional defaults, the default Agent kind and all scaffold bytes are intact;
  the existing nine-scaffold authoring snapshot test verifies all kinds and both
  Knowledge modes against actual generated files.
- Publish and package hide their compatibility-only `--schema` options. A new
  process test proves both flags still parse and return the existing runtime
  preflight rejection (exit 1), with empty stdout and no workspace writes.
- Both packaging help screens explain archive/CI-descriptor generation versus
  dry-run publication preparation and Python resolution. The command-discovery
  docs carry the same distinction and compatibility guidance.

Snapshots now cover **nine** help screens, including `package`. Targeted
`cargo test -p agentpm-cli --test help --test authoring` passed **20 tests**;
`assets/m15a/refinement-help-authoring-test.log` retains the output. All nine real
macOS PTY checks match the snapshots with no ANSI; see
`assets/m15a/refinement-tty-summary.json` and `refinement-tty/`. Five docs-content
tests, MDX compilation and Prettier checks passed again. The earlier runs below
are historical evidence.

Final refinement checks passed: `cargo test --workspace --no-fail-fast` returned
exit 0 with **1,366 passed, zero failed and six existing ignored**;
`cargo clippy --workspace --all-targets -- -D warnings` returned exit 0;
`cargo fmt --all`, `cargo fmt --all -- --check` and whitespace checks passed.
See `assets/m15a/refinement-workspace-test.log`, `refinement-clippy.log` and the
updated `summary.json`. The local debug binary was rebuilt and is current.

## Earlier implementation and review evidence

Owner-requested branding follow-up: added `™` after AgentPM in the help heading
and updated its snapshot. `cargo test -p agentpm-cli --test help` passed all three
tests again; `cargo fmt --all` and the formatter/whitespace checks passed. See
`assets/m15a/trademark-help-test.log`. The earlier full-suite and PTY captures
predate this heading-only edit.

Command-list copy follow-up: `serve` consistently capitalizes Tool; `memory`
now mentions its existing inspection command; `export` capitalizes Skill/Tool
and names both installed and published Tool sources, including its option help.
The top-level snapshot was updated and all three help tests passed again;
formatting and whitespace checks passed. See `assets/m15a/terminology-help-test.log`.
Earlier full-suite and PTY evidence also predates these description-only edits.

Review recovery: confirmed `commands/mod.rs` had been accidentally reset to HEAD
during reviewer mutation testing. Restored the builder's prior help descriptions,
all seven `long_about` attributes and the later Memory/Tool/Skill copy changes.
The eight existing snapshot files were left unchanged. All three help tests and
Clippy passed after recovery; all sixteen command variants/types are unchanged.
The user's IntelliJ Local History was not needed. Claude's reported no-findings
review preceded the accidental reset, rather than reviewing the reverted text.
The recovery workspace rerun also passed: **1,365 passed, zero failed, six existing
ignored**. Current recovery output is in `assets/m15a/recovery-help-test.log`,
`recovery-workspace-test.log` and `recovery-clippy.log`; the summary identifies
these as the latest runs. Earlier captures remain historical evidence.

## Changes and acceptance mapping

- **S2-AC-18 / T-ONB-01:** Top-level help explicitly identifies
  `AgentPM™ — Agent Package Manager` and explains `Agent Package Management` in
  one lifecycle sentence. It retains the complete command list and telemetry
  disclosure, adds five executable local scaffold examples and three clearly
  labeled Registry examples, and explains SDK loading without implying execution.
- The seven relevant subcommands distinguish default Agent initialization,
  explicit Component/Template kinds, APDS validation scopes, dependency/lock
  installation, Template workspace generation, individual Tool execution,
  compatible Agent Package execution through the reference Runner, and Registry
  publication. Default Agent initialization is valid without a Loop; help names
  the Loop and model requirements before Harness use.
- Feature-local documentation adds command discovery to the CLI installation
  page. Broad introduction/Quickstart/README migration remains M17 work.

Production Rust changes are clap help descriptions and option visibility/default-label
metadata. No command identifiers, accepted flags, default values, handlers, machine
envelopes, SDK interfaces, schema, standard bytes, lock format, authentication or
Registry behavior changed. There is no data migration or deployment prerequisite.
Rollback consists of reverting these help/documentation changes.

## D14 scope decision

Help uses current local scaffolds and explicitly replaceable Registry identities.
It does not select a starter Agent Package or imply that a placeholder is a real
published package. The alternative of naming an arbitrary live package would
couple general help to credentials, releases and runtime assumptions before the
starter decision. D14's actual low-cost starter selection and end-to-end Try
journey remain M15B; M15A.1 republication has not begun.

## Verification

Commands run from `agentpm` unless indicated otherwise. Exit statuses below are
the observed statuses, not expected outcomes substituted for execution results.

| Command / check                                                                                                                                                        | Exit | Result                                                                                                                                                                                                                       |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cargo build -p agentpm-cli`                                                                                                                                           | 0    | Current binary built for process and terminal checks.                                                                                                                                                                        |
| `cargo test -p agentpm-cli --test help`                                                                                                                                | 0    | Three new integration tests passed.                                                                                                                                                                                          |
| `cargo test --workspace --no-fail-fast` (restricted first attempt)                                                                                                     | 101  | 1,282 passed, 83 failed, six ignored; loopback fixture binds reported `Operation not permitted`. Superseded by the full rerun below.                                                                                         |
| `cargo test --workspace --no-fail-fast` (outside sandbox, local fixture sockets allowed)                                                                               | 0    | **1,365 passed, zero failed, six existing ignored**, across 22 test binaries/doc-test groups.                                                                                                                                |
| `cargo clippy --workspace --all-targets -- -D warnings`                                                                                                                | 0    | No warnings.                                                                                                                                                                                                                 |
| `cargo fmt --all`, then `cargo fmt --all -- --check`                                                                                                                   | 0    | Formatter clean.                                                                                                                                                                                                             |
| Real macOS PTY process check of `target/debug/agentpm --help` and `target/debug/agentpm {init,lint,publish,install,new,run,harness} --help`                            | 0    | All eight exit successfully and exactly match noninteractive snapshots after CRLF normalization; no ANSI. stdin/stdout/stderr are terminals. See `assets/m15a/tty-summary.json` and the captured text in `assets/m15a/tty/`. |
| API: `REGISTRY_PRIVATE_KEY_B64=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= PYTHONPATH=.:tests .venv/bin/python -m unittest discover -s tests -p test_docs_content.py` | 0    | Five docs metadata/link/content checks passed; key is a dummy test value.                                                                                                                                                    |
| Web tooling: `pnpm exec prettier --write ../agentpm-api/docs/v0.1/cli/install.mdx`, then `pnpm exec prettier --check ../agentpm-api/docs/v0.1/cli/install.mdx`         | 0    | MDX formatter clean.                                                                                                                                                                                                         |
| Web tooling: `node --input-type=module` importing `@mdx-js/mdx` and compiling `../agentpm-api/docs/v0.1/cli/install.mdx`                                               | 0    | Edited MDX compiles.                                                                                                                                                                                                         |
| `git diff --check` in both changed repositories                                                                                                                        | 0    | No whitespace errors.                                                                                                                                                                                                        |

Full Cargo and Clippy output is retained in `assets/m15a/`. The restricted test
log is retained as failure evidence; `cargo-test-unrestricted.log` is the passing
full run. Six ignored tests are existing opt-in cases, not new M15A skips.

## Tests and boundaries

- `help_tests::get_started_examples_use_the_current_parser_and_intended_commands`
  parses all eight displayed example lines and checks the intended command
  variants. `help_metadata_keeps_clap_configuration_valid` checks clap's command
  configuration.
- `top_level_and_lifecycle_help_match_noninteractive_snapshots` holds eight full
  `--help` outputs in `crates/agentpm-cli/tests/fixtures/help/`. Only the known
  debug/release default Registry URL is represented by a substitution token;
  the environment URL is fixed and the token environment is removed.
- `help_entrypoints_exit_successfully_without_running_commands` checks short
  help, successful empty stderr and no ANSI for all eight screens, and the
  equivalent `agentpm help <command>` entrypoints.
- `displayed_local_examples_create_and_validate_real_scaffolds` executes the
  five local examples taken directly from rendered help in a disposable
  workspace. It checks default Agent, explicit Tool, Template and generated
  Agent kinds, and runs strict lint on all four directories. No Registry or
  model is required.
- **T-CLI-01–06 regression:** the existing authoring, authoring-validation,
  APDS-validation, frozen-install, Harness-standard, messaging, Tool-machine,
  SDK-request and CI-publishing suites pass in the full workspace run. They
  retain all-kind/escaped-input scaffolds, non-overwrite failures, missing and
  unsupported standards, no-Loop/missing-model readiness, legacy behavior,
  private-resolve rejection, stable machine streams and Registry success URLs.
  In particular,
  `real_cli_headless_signing_publishes_complete_v2_inventory_and_legacy_v1`
  still asserts the returned Registry URL is printed.

Registry example identities are placeholders: their syntax is parser-tested,
while live installation and paid model execution are not claimed. Existing
synthetic Registry/runtime regression tests exercise those interfaces. No
production requests, publication, credentials or paid model calls were needed.

## Remaining gates and risks

- The owner confirmed final re-review and all hosted CI passed on 2026-12-08.
  This closes M15A; publication/deployment is not claimed by this record.
- Actual starter selection, end-to-end provider setup and consumer comprehension
  belong to later milestones. No additional M15A implementation acceptance item
  is known to remain unmet locally.
- The main ongoing risk is help drifting from command behavior. Exact snapshots,
  parser checks and executable local examples now run in the normal Cargo suite;
  authors changing arguments or lifecycle behavior must update them deliberately.
