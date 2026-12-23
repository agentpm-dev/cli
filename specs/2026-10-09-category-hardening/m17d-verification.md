# M17D implementation and verification

Builder handoff, 2026-12-21. The approved editorial work and delegated maintainer
documentation are implemented and locally verified. Owner final visual/editorial
acceptance and independent Claude re-review passed on 2026-12-21, with no
additional findings after the recorded corrections. All hosted CI passed on 2026-12-21. No release, package
publication, private-service visibility change or public v0.2 promotion occurred.

## Source and review branches

| Repository | Starting revision                          | Branch / existing PR             |
| ---------- | ------------------------------------------ | -------------------------------- |
| CLI        | `dd62ab6da5e8fde0e4e658ea355d54799467d17b` | `docs/m17d-cli-readme`, #150     |
| Node SDK   | `644da5ab272a99305bc5d43a26435ef0e5c04f1d` | `docs/m17d-sdk-readme`, #40      |
| Python SDK | `d10e323eca77cd8031256736bfecdc5fe086f8ec` | `docs/m17d-sdk-readme`, #36      |
| Examples   | `2e9592455fd6892dcafc12b69458deb2c9f956b1` | `docs/m17d-example-readmes`, #47 |

The private Registry and website stay on their existing release integration
branches. Their operational commands, settings and receipts are recorded only in
their private `operations/m17d-verification.md` reports. The owner merged CLI and Examples into `feature/category-hardening`; private
service checkouts remain on that branch. Both SDKs stay on
`docs/m17d-sdk-readme` per owner direction. No SDK main merge was performed.

Public source inventory: [branches](assets/m17d-integration/branches.json),
[editorial scope](assets/m17d-integration/editorial-scope.json), and
[final scope audit](assets/m17d-integration/final-scope-audit.json).

## Repo-by-repo result

**CLI.** The root README is a concise product/OSS entry point with tested first
use, category terminology, APDS/docs links, developer commands and shared
community links. The schema index remains explanatory; normative schema and
standard bytes are unchanged. The new full MIT license is included by the future
Unix and Windows release archive commands. The actual Unix tar command was
executed against the built binary and its two archive members were checked
byte-for-byte. Native PowerShell ZIP execution remains a release-platform check.

**Node SDK.** The approved README now distinguishes Tool invocation, Agent
Package/Component inspection and Harness hosting, with exact working examples and
shared policy links. The MIT license matches the CLI notice and the existing
Python notice's complete wording/copyright, apart from quotation typography.
The final tarball contains README, license, ESM/CJS and types. Runtime source,
exports, optional adapters and dependencies are unchanged.

**Python SDK.** The README mirrors the tested Node path. Metadata now requires
Python 3.11+, removes the 3.10 classifier and aligns Ruff/Black/mypy targets.
`uv.lock` was regenerated natively without unrelated version upgrades; existing
CI/release matrices already use 3.11/3.12. Wheel and sdist carry the new floor,
README and license; the wheel retains `py.typed`. Python 3.10 rejects the candidate
distribution. Review exposed a shadowing `mypy.ini`; removing it activates the
3.11 target and strict settings in `pyproject.toml`. Two modules receive the
necessary typing cleanup, with no public API or runtime behavior change. Adapters,
exports and the existing license remain unchanged. Candidate version still reads
0.1.18: Release Band 6 must assign
the next unique version before publication; no published distribution is replaced.

**Examples.** Exactly ten paths differ from the approved preparation baseline:
root README and LICENSE, seven maintained app prerequisite statements, and the
publishing README's current-version statement. The root also links shared
community guidance. All other tracked files are byte-identical, including
published-package and embedded Template READMEs, legacy app READMEs, manifests,
locks, executable sources and dependencies. The new root license matches the six
existing nested Tool notices, which remain unchanged. **Nothing needs publishing
from Examples for this milestone.**

**Registry and website.** Private maintainer READMEs were rewritten against actual
setup, scripts, startup, routing and edition responsibilities. Package
presentation architecture guidance is current; the signup environment example
uses the actual route. Staged Security & Trust and Feedback point to the shared
support/private reporting channels. Feedback consent, form payload and analytics
behavior are unchanged. The compiler-owned website fixture is refreshed.

A clean tracked-source check exposed six pre-existing captured documentation
locks hidden by an ignore rule. Their bytes match the already-tracked historical
provenance exactly. Narrow ignore exceptions now include those captures, and the
three existing integration test modules that need them join the existing CI step.
Review also found six other docs modules missing from every workflow; those now
join the same step, leaving no existing `test_docs_*` module unselected.
No capture was regenerated and no product runtime/migration contract changed.

## Commands and results

Verification used fresh tracked-source snapshots plus the candidate edits,
disposable local dependencies/services, released CLI 0.1.48 and the source
candidate. Actual installs and frozen replays used `agentpm`; installed state and
locks were not synthesized. No paid model request or example-driven external
write was made.

| Area                       | Actual checks and result                                                                                                                                   |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CLI                        | `cargo test --all`: **1,379 passed, seven ignored**; native fmt and Clippy passed                                                                          |
| CLI first use              | Source install, version/help, default `init` and `lint` in an empty directory passed                                                                       |
| Node SDK                   | Native test/lint/typecheck/build/format/pack: **119 passed, two skipped**                                                                                  |
| Python SDK                 | Black/Ruff/mypy/build/twine passed; **121 passed, two skipped** on each of Python 3.11/3.12 after the review regression was added                          |
| SDK README examples        | Actual `json-transform@0.1.2` output `{"name":"Ada"}` and all-six-kind `devwork-copilot@0.1.11` inspection passed with published SDKs and built candidates |
| Final distribution smoke   | Node tarball and Python wheel on 3.11/3.12/3.13 passed; Python 3.10 rejection checked                                                                      |
| Examples root              | All nine documented independent test blocks passed; publishing helper suite **12 passed**                                                                  |
| Maintained apps            | Seven corrected app setups, actual frozen installs/replays, tests and deterministic SDK hosts passed; missing-key smokes returned their expected result    |
| Registry                   | Clean full suite **1,494 passed, four skipped**; startup/health and staged-preview isolation passed                                                        |
| Docs                       | Compiler **85 pages, zero scaffolds**; actual source-driven fixture export passed                                                                          |
| Website                    | **1,287 tests passed**; typecheck/lint/production build/start passed; **11 docs SSR tests passed**                                                         |
| Examples/Security browsers | Chromium/Firefox/WebKit × four widths × JS/no-JS: **24 combinations, 48 visits passed**                                                                    |

Local source-install smoke used the available Rust 1.98 toolchain and debug build;
it is not a new Homebrew/Scoop/native release installation. Existing optional SDK
uv-integration cases remain skipped. Python 3.13 received the final wheel's actual
README/import/Tool smoke, not a claimed full 3.13 SDK suite. Website lint retains
five existing warnings; Registry retains existing SQLAlchemy legacy warnings.

Receipts: [CLI first use](assets/m17d-integration/cli-first-use.json),
[archive license](assets/m17d-integration/cli-release-license.json),
[license review](assets/m17d-integration/license-review.json),
[README consumers](assets/m17d-integration/sdk-readme-consumers.json),
[final archive contents](assets/m17d-integration/final-distribution-contents.json),
[final archive smokes](assets/m17d-integration/final-distribution-smokes.json),
[root tests](assets/m17d-integration/examples-root-tests.json), and
[app checks](assets/m17d-integration/examples-app-smokes.json).

## Catalog and documentation links

Only eight catalog entries are re-pinned to owner-merged public Examples source
`0f465dfb4c4a8a80998221dcf9873a38cf242e31`. Matching source/Template URLs and
fresh, qualified evidence change together. All 46 entries, package versions and
statuses remain; 38 source revisions are unchanged. Seven app subtrees differ
from Batch 7 only in README text; the publishing subtree additionally contains the
previously authorized native-release-check correction. Unaffected Batch 7
verification is reused rather than repeated.

The owner merged Examples PR #47 into `feature/category-hardening` on
2026-12-21. All 14 selected source and paired Template tree hashes match the
tested PR source byte-for-byte; no runtime retest or package publication is
needed. Source/Template links and the evidence register now use the final merged
commit. The local Examples checkout is synchronized to that branch. See
[source reconciliation](assets/m17d-integration/examples-catalog-reconciliation.json)
and [merged-source proof](assets/m17d-integration/examples-source-integrated.json).
The updated catalog compiles to 85 complete pages; five catalog tests / 24
subtests and 21 website SSR/catalog checks pass. The generated website fixture
was refreshed to the same compiler snapshot. All hosted CI passed on 2026-12-21.

Public README relative targets resolve, and canonical `latest` destinations have
corresponding staged pages. They must be checked live after edition cutover;
public `latest` still serves v0.1. A live audit found the shared support policy's
Examples docs target returned 404. The owner merged the correction in
[community PR #3](https://github.com/agentpm-dev/.github/pull/3) on 2026-12-21;
merged `main` commit `aabe5e34964f5e2b9427438e52459fba824e2f6d` now links to the
public Examples repository. See the [initial live audit](assets/m17d-integration/live-community-link-check.json)
and [final merged community state](assets/m17d-integration/community-final-state.json).

## Community and repository settings

The owner created public `agentpm-dev/.github`, reviewed and merged the eight
approved policy/form files in
[PR #1](https://github.com/agentpm-dev/.github/pull/1), then merged the duplicate
security-contact cleanup in
[PR #2](https://github.com/agentpm-dev/.github/pull/2). GitHub community profiles
resolve inherited contribution/PR guidance on all four public product repos; the
owner's issue chooser confirms the forms and built-in private-security entry.
No CLA, DCO, CODEOWNERS or new support/disclosure commitment was introduced.

Private vulnerability reporting is enabled and the private report form is offered
on all four repositories. The owner confirmed both email addresses work and
Security-alert Watching/email preferences are set. No synthetic report or public
confidential issue was submitted; actual advisory email delivery is not claimed.

The owner applied the documented solo-maintainer protection baseline on all five
public `main` branches. Public API reads confirm protection and the exact required
CI contexts, including enforcement for administrators where CI is required.
Examples has only path-filtered CI and `.github` has none, so no permanently
pending check was imposed. The full classic-protection detail endpoint requires
authentication unavailable to this builder; conversation/review/force/delete
settings rely on owner confirmation. No destructive push/deletion test was made.
Private repositories and feature/release-tag workflows were left unchanged.

Evidence: [policy inheritance](assets/m17d-integration/community-policy-verification.json),
[private reporting](assets/m17d-integration/private-reporting-verified.json),
[owner settings guide](m17d-main-protection-settings.md), and
[confirmed public protection](assets/m17d-integration/github-protection-confirmed.json).

## Review follow-ups

**Finding 2: active Python type target.** Default mypy discovery selected the root
INI, so the initial typecheck did not enforce the claimed 3.11/strict settings.
The INI is removed. Redundant casts/ignore are removed, reserved-reference keys
are explicitly typed for both the locked and pre-commit mypy versions, and the
hook input has a type-only cast. Locked mypy 1.17.1 and configured pre-commit
mypy 1.11.2 both pass. The new regression invokes default discovery and verifies
rejection of a Python 3.12-only API plus an untyped function. Temporary-copy
mutations prove it fails for a shadowing INI, target 3.12, or disabled strictness.
The full SDK suite passes **121 tests / two skips** on each of 3.11/3.12; rebuilt
archives and actual final-wheel README smokes pass, with 3.10 rejected.

**Finding 3: complete docs CI selection.** The six additional modules are
`test_docs_batch2`, `test_docs_batch3`, `test_docs_deployment`,
`test_docs_loop_example`, `test_docs_templates` and `test_docs_workflows`.
They pass **54 tests / four subtests**, or **59 / 220** with content checks.
Every current `test_docs_*` file is now selected by an existing workflow.
No new workflow, service or production operation is introduced.

The cosmetic Security Privacy Policy link now uses the canonical non-www host.
The source-owned website fixture was re-exported; **21 docs SSR/catalog checks**
pass. Native formatting/pre-commit and final diff checks pass. Earlier full-suite
and browser results remain baseline evidence. Independent Claude re-review passed
with no additional findings, owner-confirmed on 2026-12-21. All hosted CI
subsequently passed, including all five Python matrix jobs.

Receipts: [review follow-up](assets/m17d-integration/review-followup.json) and
[config mutation checks](assets/m17d-integration/mypy-config-regressions.json).

## M17D acceptance complete

Owner visual/editorial approval, independent Claude re-review and all hosted CI
passed on 2026-12-21. Python's initially queued macOS job completed successfully;
all five matrix jobs passed at source `164652f7e862b8d0e4a40939fa6118b59352ad7f`.
This supersedes the earlier editorial head's cancelled run. CLI and Examples are
merged/restored on `feature/category-hardening`; private services remain there.
Node and Python SDKs stay on `docs/m17d-sdk-readme` per owner direction.

See [CI receipt](assets/m17d-integration/hosted-ci-passed.json) and
[checkout restoration](assets/m17d-integration/merged-and-restored.json).

## Release work outside M17D

- Release Band 6: next unique CLI/SDK versions, published distribution/native
  platform checks (including the Windows license archive), real auth/OAuth,
  deployed support/feedback checks, live canonical/deep links, Knowledge source
  freeze and explicit v0.2 promotion. Existing published artifacts stay immutable.

M17D is complete. These release gates remain separate; no package publication,
production promotion or Stage 2 release signoff occurred in this milestone.

## M17F released-source follow-up

December 22 local / December 23 UTC, 2026: public Examples main contains the
approved `publishing/native-release-check` 0.1.1 correction; the manifest bytes
match local source. Released CLI 0.1.49 successfully builds the C helper and
packages the native target. A fresh published Template now provisions and runs
Python Tools without a second install. Catalog references to that workaround
remain explicitly historical to CLI 0.1.48; current minimums require 0.1.49+.

No published package README, immutable artifact or frozen Knowledge input was
changed during this follow-up. The Examples root README's latest links for
Examples, Python dependencies and release integrity require deployed verification
after explicit v0.2 promotion. See [M17F pre-cutover verification](m17f-precutover-verification.md)
for receipts, released SDK consumers and remaining release gates.

## Post-promotion Examples link verification

After the owner redeployed the cutover fixes, all three Examples root README
latest links (Examples, Python dependencies and release integrity) returned 200
with the correct concrete v0.2 canonical and article title, without a legacy
handoff screen. Registry `operations/assets/m17f/docs-recovery-sequential.json`
records these within 13 sequential reads. No published README or Knowledge
source changed.
