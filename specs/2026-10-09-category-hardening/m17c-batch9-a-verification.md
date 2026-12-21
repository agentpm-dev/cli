# M17C Batch 9 — Checkpoint A

Date: 2026-12-19. Builder work and local verification complete. Full A owner
visual/editorial acceptance passed, owner-confirmed on 2026-12-19. B/C/D/E, full-batch Claude review and
hosted CI remain separate gates. v0.2 is staged; public latest remains v0.1.

## Review surface and changes

[CLI command index](http://localhost:3000/docs-preview/v0.2/reference/cli)
and its 17 children now contain completed reference content: installation plus
all 16 commands. The owner-approved pilot pattern is applied throughout, with
plain-text synopsis, actual arguments/options/defaults, nested subcommands,
short examples, behavior/output, consistent exit-status tables and related
links. The index and sidebar use the owner's workflow order, preserving index
and CLI installation first. Empty sections are omitted. Existing Package
structured content is preserved. Advanced lint examples use a small extension of
the existing shared Markdown directive renderer to native closed `<details>`;
the complete examples and publication note remain in the Markdown export. No
JavaScript is needed to expand them, and direct section links reveal the content.

The owner's refinements include consistent 0/1/2 error tables, retained
Homebrew trust/setup recovery, concrete resolved/packaged lint examples and a
note that Registry publication builds its own validation graph. The lint graph
example was actually run against installed JSON Transform 0.1.2. The packaged
example checks a fresh CLI-generated Tool. Local lint takes supplied evidence;
it neither reads `agent.lock` automatically nor uploads that graph for publishing.

Install owns the portable v4 lock shape, frozen/update/refresh/workspace rules
and separation from local preparation. New records the existing candidate's
initial environment preparation. Publish distinguishes dry-run, prepared bundle,
saved-build publication, credentials, validation and signing. Machine/structured
outputs and informational-success exceptions are documented where they apply.

## Implemented paired CI drift checks

The CLI's test-only Clap export owns a deterministic snapshot of 27 public
root/command/subcommand paths. It records flags/positionals, value types, actions,
arity, required/default/enum values, aliases, environment names, conflicts and
hidden/global status. Generated help paths are omitted; help/version/global
tables have an explicit index-only policy. Debug/release default API URLs are
normalized. Full parser-owner source fingerprints also hold conditional
requirements/defaults that Clap does not expose through complete getters.

Public CLI CI runs `cargo test -p agentpm-cli --bin agentpm reference_` as well
as the normal suite. No product command, dependency, schema, private Registry
checkout, secret or live network access is added to that test.

Registry consumes exact copies of the snapshot and 63 real MDX-derived argv
examples. Its release-contract CI checks out the pinned public source revision,
verifies normalized source hashes and compares actual compiled command tables
and example argv against the contract. Wrong command paths, missing/extra/
renamed/duplicate options or subcommands, missing pages/positionals, documented
required/default/repeatability/enum drift, unsupported globals, stale digests
and changed source bytes fail. Hidden compatibility options stay out of public
option tables. This does not pretend parser metadata verifies every behavioral
sentence or every possible argument combination.

[Negative entrypoint receipts](assets/m17c-batch9-a/negative-gates.json)
show the actual CLI CI test exiting 101 for a stale fixture and the Registry
checker exiting 1 for an unsupported authored option. Temporary fixtures were
used; tracked product source was not mutation-restored. Native negative tests
also hold actual parser changes and nested/required/default/enum/global cases.
After formatting the docs, two mutation fixtures were made independent of table
padding, with explicit assertions that each mutation actually applies.

Synchronization instructions are in Registry `scripts/cli-reference.md`.
Cross-repository changes still require coordinated snapshot/provenance/example
updates. A Registry build pinned to an older CLI is deliberately a check of that
pin, not an automatic assertion of parity with all future CLI releases.

## Source and release qualification

[Source register](assets/m17c-batch9-a/source-register.json) records the three
repository heads/branches and file hashes. Public CLI parser/runtime input pin:
`6b7308c9043c8a7cf8d258a4c87787fb303a775b`; Registry head `a153456`; web head
`dd3a264`. Snapshot/example hashes are in the paired provenance file. The pin
identifies actual unchanged parser-owner sources; the new test exporter lives
in this uncommitted paired changeset, not retrospectively in that commit.

Released and candidate binaries both identify as 0.1.48, but the candidate
contains the already-authorized earlier `new`/install and Run-report identity
corrections absent from the released tag. A adds no CLI/runtime change. Release Band
6 explicitly requires shipping those fixes and setting guide minimum versions
to the first actual release containing them. A must not imply a new release has
already happened. Prior Windows detached-process test repair and owner-confirmed
Batch 8 acceptance notes were preserved when pulling this PR.

Behavior verified rather than guessed includes interactive device login,
unsuccessful device outcomes that can exit zero, namespace no-token exit zero,
inspection freshness independent of exit, the actual `local:agent` lock root,
credentials required before publish dry-run, Harness JSON/surface conflicts,
nonzero failed preflight and lowercase structured lint formats. The latter is
a free-form parser string: uppercase/unknown values currently select pretty
text, rather than failing as an enum or selecting JSON case-insensitively.

## Verification evidence

| Check                   | Actual result                                                                                                                                                                                       |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Real pilot help/runtime | 27 public help paths captured for each binary; 39 isolated runtime cases each on release and candidate, 78 total, retained in the pilot report/assets                                               |
| Additional current CLI  | 36 CLI calls and one actual generated lock, covering all-eight init/lint, Memory build/inspect, install/frozen, dry-run, Harness errors, local Template generation/update and no-token/key failures |
| Lint scope follow-up    | Eight actual CLI calls plus graph receipt: public exact Tool install, resolved success/missing graph, packaged success/missing root and fresh authored Tool packaged validation                     |
| Lint format follow-up   | Five actual scaffold/format calls: lowercase JSON/NDJSON and uppercase/unknown pretty fallback                                                                                                      |
| CLI parser boundary     | Six help/reference tests pass, including all 63 extracted argv and actual parser/snapshot mutations                                                                                                 |
| Rust workspace          | Full workspace tests pass: CLI unit 1,189 passed/6 ignored; SDK unit 40 passed/1 ignored; integration suites passed. Final test-only refinements additionally checked by the six targeted tests     |
| Rust native quality     | Required formatter and workspace/all-target Clippy with warnings denied pass                                                                                                                        |
| Registry docs           | 63 tests / 592 subtests pass, including the local PostgreSQL edition suite; final mutation-fixture polish additionally passes 9 tests / 10 subtests                                                 |
| Python native quality   | Black/isort/flake8/Pylint/mypy/Bandit/pyupgrade equivalents pass on checker and tests; Pylint 10/10                                                                                                 |
| Web suite               | 1,265 tests / 155 files passed after adding the shared disclosure; final source-backed SSR/heading/navigation/Markdown/disclosure checks: 43 passed                                                 |
| Web quality             | Typecheck and modified-test ESLint passed; changed sources formatted with native Prettier                                                                                                           |
| Browser matrix          | 24 Chromium/WebKit/Firefox × 1440/768/390/320 × JS/no-JS combinations, 432 page visits; structural/content follow-up in Chromium at 1440/390, JS/no-JS: 72 visits                                   |
| Compiler/retention      | Deterministic 85-page edition; all 18 A pages complete, 16 consistent exit tables; 137 internal A links and all historical destinations resolve                                                     |
| Actual CI entrypoints   | Positive checks pass; controlled stale CLI snapshot and unsupported Registry table entry fail with actionable diagnostics                                                                           |

Browser evidence uses the existing isolated source-backed SSR/CodeBox harness,
not real Clerk login or every Next.js navigation behavior. It verifies mobile
overflow/table access, controls/keyboard and JS/no-JS rendering. Later copy-only
refinements are checked in the final 43 SSR/Markdown tests; browser receipts
record their specific capture. Native disclosure keyboard open/close and direct-fragment reveal pass in all
three engines, both with and without JavaScript (six combinations). No new
VoiceOver or native Windows/Scoop/Homebrew
installation acceptance is claimed. No provider/model call, account mutation or
real package upload was performed. The one public Tool install is a nonmutating
read in a disposable workspace, not a publication.

## Retention, remaining work and handoff

[Compiler audit](assets/m17c-batch9-a/compiler-audit.json) records all 58 archived
MDX files unchanged, all 58 ledger sources retained, all 59 historical routes
and 715 aliases preserved, and 196 target-heading reconciliations. All non-A MDX
sources remain unchanged. [Exact historical text inventory](assets/m17c-batch9-a/historical-cli-sections.json)
and [concrete dispositions](assets/m17c-batch9-a/retention-dispositions.md)
identify A command facts and the SDK/config/protocol/format/infrastructure
contracts still assigned to B/C/D. Passing route checks alone do not close the
final M17F retention audit. Seventeen Reference scaffolds remain outside A.

The local protected preview has been refreshed through the existing docs
reconcile command. Public v0.1/latest is unchanged. No commit, push, merge,
production mutation or public promotion is implied. Full A owner acceptance
passed on 2026-12-19; do not start B until explicitly authorized. Full-batch Claude review and
hosted CI remain open.

### Owner follow-up: nonempty lock example

The Install reference now shows the actual v4 lock produced by `agentpm init`,
installation of public `@zack/devwork-maintainer-style@0.1.1`, and successful
`agentpm install --frozen`. The package record contains its real integrity and
standard metadata, and the local root references its package key through
`profiles`. [CLI receipt and complete lock](assets/m17c-batch9-a/installed-profile-lock.json)
replace the empty displayed example; the compiler audit compares the full
documented JSON with that generated lock. No package or Registry data is
published or edited.

### Owner follow-up: Python preparation in the Package example

The existing structured Package snippet now starts with a commented conditional
`agentpm publish --dry-run` step for Python Tools with declared Python
dependencies and a missing/stale recorded resolution. The adjacent copy notes
that this preparation currently requires a configured token; packaging itself
is credential-free. All 63 documented argv are synchronized and parser-tested
in both repositories.

### Owner follow-up: namespace signer controls

Profile → namespace **Manage** → **Signing keys** now displays the Registry
**Signer ID** beneath each label. The signer ID and fingerprint Copy buttons
show **Copied** or **Copy failed**, reset after 1.8 seconds, preserve keyboard
focus and announce repeat copies through a polite live region. Failed copying
leaves the full value available for manual selection. The signing-key table has
contained keyboard-accessible horizontal scrolling on narrow screens, retaining
access to Revoke. The example command now uses the real `agentpm namespace
add-signer` parser path, bare namespace handle and exported `pub.txt` file. The
Namespace reference links to the exact profile section and names these controls.

Verification: **1,268 web tests / 155 files**, focused namespace/readability
**12 tests**, typecheck, modified-source ESLint and Prettier pass. The real
profile component with synthetic account/signing-key data passes **nine browser
checks**: Chrome, WebKit and Firefox at 1440, 390 and 320 pixels. Checks cover
keyboard copy/focus return, exact UUID versus fingerprint, visible success and
failed-copy/retry feedback, correct command, readable UUID width, reachable Revoke
and contained overflow. Chromium axe checks report no WCAG A/AA violations.
Clipboard is intercepted and account mutations are rejected by the fixture;
these checks do not claim a real-account signer change. The CLI parsed the exact
displayed command with `--help` appended; no registration was performed.

[Browser receipt](assets/m17c-batch9-a/signers/results.json),
[reproducible browser check](assets/m17c-batch9-a/check-signers-browser.mjs) and
[full-suite log](assets/m17c-batch9-a/signers/web-tests.log) retain the results.
The final run passed after resolving a paragraph-size regression and running
without a concurrent browser audit that had caused an existing highlighting
test to exceed its one-second wait. No assertion or test timeout was weakened.
Full A owner acceptance passed on 2026-12-19. Later checkpoints remain open;
B is unstarted pending explicit owner authorization.
