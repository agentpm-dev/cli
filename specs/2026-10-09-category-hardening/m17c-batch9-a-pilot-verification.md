# M17C Batch 9 — Checkpoint A pilot

Date: 2026-12-19. Builder verification complete for the four-page pilot. Owner
pattern acceptance, the remainder of A and all later checkpoints remain open.

## Review surface

- [CLI index](http://localhost:3000/docs-preview/v0.2/reference/cli)
- [Whoami](http://localhost:3000/docs-preview/v0.2/reference/cli/whoami)
- [Knowledge](http://localhost:3000/docs-preview/v0.2/reference/cli/knowledge)
- [Package](http://localhost:3000/docs-preview/v0.2/reference/cli/package)

The command pages share synopsis, arguments/options, short examples,
behavior/output, errors and related links. Empty sections are omitted. Global
options live in the index; Knowledge applies the same pattern to nested commands.
Package retains its existing structured snippet and documents its descriptor and
machine envelope separately from publication.

Corrected malformed Markdown table separators, added consistent code styling for
literal fields/defaults, verified numeric and runtime defaults, and made exit
statuses explicit. Parser errors precede the Package machine error envelope;
stale Knowledge inspection is a successful informational result. No product
behavior changed.

The owner requested index ordering: setup; `init`, `lint`, `install`, `publish`,
`new`, `package`; `run`, `harness`, `serve`, `export`; Knowledge/Memory; keys and
namespace. The sidebar matches, with the command index and Install the CLI kept
first. Order is source-owned, not alphabetical or popularity-based.

## Actual evidence

[Source register](assets/m17c-batch9-a-pilot/source-register.json) records CLI
`6b7308c`, Registry `a153456`, web `dd3a264`, local candidate changes and exact
source hashes. Installed released CLI and candidate both report `0.1.48`.
Whoami, Knowledge, Package, authentication and the top-level entrypoint match
the `v0.1.48` source tag byte-for-byte. The candidate adds test-only parser/help
capture and carries forward the owner-verified Windows test fix missing from
the PR base. Public release and debug default Registry URLs are distinguished.

| Check                | Result                                                                                                                                             |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Actual help          | 27 public root/command/subcommand paths captured from each binary                                                                                  |
| Clap metadata        | 73 recursive paths including generated help; action, arity, required/default/env names, aliases, conflicts and hidden/global status                |
| Pilot table coverage | All public options and positionals match the correct command path; shared globals and hidden compatibility are separate                            |
| Runtime fixtures     | 39 cases each on released and candidate binaries, 78 total                                                                                         |
| Rust regressions     | 62 selected tests passed: Knowledge 38, Package 2, pilot parser 1, help 4, messaging 8, publishing 9                                               |
| Registry docs        | 54 tests and 582 subtests passed, including actual local PostgreSQL edition checks                                                                 |
| Web docs             | 42 tests passed; 9 shell/navigation tests repeated after ordering; typecheck and modified-test ESLint passed                                       |
| Native quality       | Rust formatting and workspace/all-target Clippy passed; Python evidence helpers formatted                                                          |
| Browser              | Four pages across 24 engine/width/JS combinations, 96 visits; final index/sidebar order additionally checked in four desktop/mobile JS/no-JS cases |

[Compiler audit](assets/m17c-batch9-a-pilot/compiler-audit.json),
[table proof](assets/m17c-batch9-a-pilot/table-coverage.json),
[runtime receipts](assets/m17c-batch9-a-pilot/release-runtime-receipts.json),
[candidate receipts](assets/m17c-batch9-a-pilot/candidate-runtime-receipts.json)
and [summary](assets/m17c-batch9-a-pilot/verification-summary.json) record scope.

Runtime cases include valid/no-token/rejected identity via a loopback fixture;
context/vector builds, exact ranking, file/stdin vector input and a deterministic
local embedding adapter; stale inspection, missing documents/index, wrong vector
dimensions/provider and parser/runtime failures; actual package archive/digest,
descriptor, output channels, unchanged source, hidden schema rejection and
missing-standard/file errors. Manifests are linted with the real CLI. No real
account, provider, model call, upload or publication is used.

The existing web block test assumed Package had only one code block. Its new
synopsis legitimately adds another. The test now asserts the structured command
renders once and exports once, rather than counting unrelated synopsis blocks.

## Retention and preview

All 58 historical sources remain unchanged. All 59 historical routes and 715
fragment targets resolve, and all nonpilot MDX sources are unchanged from this
PR's starting point. [The 34 predecessor sections](assets/m17c-batch9-a-pilot/historical-pilot-sections.json)
retain exact source text/hash, mapped destination and explicit responsibility for
details awaiting later Reference checkpoints. This is not final full-corpus
retention acceptance.

Revision `m17c-batch9-reference-002` is reconciled through the existing local
docs CLI. Public latest stays v0.1; v0.2 remains protected and staged. Both
CLI/Registry checkouts use `docs/m17c-batch9-reference`; web remains on
`feature/category-hardening`. The prior local Windows confirmation notes are
preserved, with the backup stash retained. No commit, push or promotion.

## Gate and limitations

[Tasks](tasks.md) explicitly says: “Present pilot to owner and wait for pattern
acceptance before remaining pages.” Owner review is therefore the next gate.
The actual paired CLI/Registry CI drift gate and the other 14 CLI-reference
items are not yet delivered; parser capture/table proof here are pilot evidence,
not a claim that the required CI gate exists. Full A, B/C/D/E, independent Claude
review and hosted CI remain open.

Fixtures ran on macOS arm64. Native Windows/Linux execution is not claimed for
this checkpoint. Browser audit uses actual source-backed SSR with isolated
interactions, not live Clerk authorization or a full Next routing proof.

**Owner pattern acceptance (2026-12-19):** Passed. The remaining CLI pages and
paired CI drift checks in A are authorized. Synopsis blocks remain plain text,
consistent with their CLI grammar notation. Full A and later checkpoints remain open.
