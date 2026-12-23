# M17F and Release Band 6 verification

Started 2026-12-22. **In progress. Stage 2 is not signed off.**

The owner authorized starting M17F with the remaining Release Band 6 audits.
Publication and public v0.2 promotion retain their explicit approval gates.
The owner clarified on 2026-12-22 that owner and independent Claude review of the
documentation/audit changes must pass **before** Knowledge source freeze,
regeneration, testing or publication. Candidate preparation and documentation
verification precede that review; Knowledge-specific and deployed acceptance
remain later gates.

## Current progress

- Inventoried all six source checkouts and actual published CLI/SDK baselines.
  Candidate version choices remain preparation, not releases.
- Compiled the staged edition: 85 pages, zero scaffolds. The audit covers all
  current pages and compiled guides, with a separate full-text comparison against
  the 58 historical pages. Reading and factual-retention checks are still open.
- Recorded the initial source-linked findings in the private Registry operations
  audit report. The owner approved seven focused corrections on 2026-12-22:
  consumer-context clarity, readable Markdown next links, removal of internal
  production wording, a reader-facing Health source label, workspace dependency
  reconciliation, a table introduction correction, and correct post-publication
  placement of fresh-consumer installation checks.
- Applied those corrections. Historical recipes/captures and live selectors are
  preserved. Current Try documentation uses a new recipe revision.
- Applied the owner-approved second packet: focused copy and badge consistency,
  readable snippet captions, source-verified reference corrections and Memory
  operation-state/atomic-batch examples. Full docs PostgreSQL verification passed
  **168 tests / 592 subtests with no skips**. Web checks passed **59 tests**;
  typecheck and lint passed (five existing warnings). Three-engine desktop/mobile
  browser checks passed **12 combinations / 60 visits**, with and without JS.
- Applied six separately approved retention corrections. Historical text is a
  lead for investigation; current source/contracts and verified behavior establish
  correctness. Incorrect/obsolete old claims are recorded rather than restored.
  Template variable precedence was exercised with actual CLI init/lint/new commands
  in isolated local projects. The final snapshot again passed **168 PostgreSQL
  docs tests / 592 subtests**, **59 Web tests** and **12 browser combinations / 60
  visits**. Full historical reconciliation remains open.
- Applied two further owner-approved runtime clarifications: when consumer context
  is reread and where Harness authors put behavioral instructions. Existing Rust
  behavior checks, **44 affected API tests / 331 subtests** and **59 Web checks**
  pass.
- Applied three further owner-approved reference additions: SDK execution versus
  transport limits, declared Python README/license limits and the Node/Python
  directory-collection boundary. Current sources were rechecked; **44 affected API
  tests / 111 subtests**, **59 Web checks** and **12 browser combinations / 24
  visits** pass. Historical sources and published artifacts remain unchanged; the
  full audit remains open.
- Applied the three owner-approved installation corrections: bounded transfers and
  extraction, explicit compatible-version recovery, and online Registry requirements
  for frozen cache reuse. Seven existing Rust regressions, **43 API tests / 111
  subtests**, **59 Web tests** and **12 browser combinations / 24 visits** pass.
- Recorded the three approved final historical dispositions and verified the short
  public-visibility versus license clarification with the same API/Web suites plus
  **12 browser combinations / 12 visits**. Historical full-text judgments are
  recorded separately from final review, source freeze and release acceptance.
- Preserved a verified 85-page start-of-M17F v0.2 measurement baseline for the owner's
  requested before/after comparison. The final report will separate prose words,
  code-example lines and compiled Markdown bytes; it will not compare v0.1 to v0.2.

## Verification completed for the initial corrections

| Check                                                   | Result                                         |
| ------------------------------------------------------- | ---------------------------------------------- |
| Relevant Registry guide/platform/Health/reference tests | 117 passed, 115 subtests passed                |
| Web guide integrity, docs experience and platform tests | 58 passed                                      |
| Registry configured Python pre-commit hooks             | All applicable hooks passed                    |
| Compiler-owned Web fixture export                       | 85 pages; offline; no ingestion or publication |

These checks do not represent hosted CI, deployed behavior, clean released
consumers, or the final release review.

## Remaining acceptance

Finish all five audits and historical fact reconciliation; obtain and apply
remaining owner decisions; verify coordinated release candidates and actual
distributions; freeze approved public sources; build/publish/test the new Knowledge
version; complete cross-product clean-room/live/browser/accessibility regression
evidence; obtain Claude and owner final approval; explicitly promote v0.2 and
verify the deployed public edition and historical routes. The owning checklists
remain in [tasks.md](tasks.md#milestone-17f-final-documentation-release-integration-verification-and-stage-2-signoff).

## Pre-Knowledge review checkpoint (2026-12-22)

The full-text 58-source comparison, all 29 original missing-topic entries and the
85 current page records are reconciled in the private Registry review handoff.
All reported editorial decisions are applied. The owner and Claude must review
that completed packet before Knowledge source freeze, regeneration, testing or
publication; no Knowledge refresh has started.

CLI **0.1.49** and both SDK **0.1.19** candidates are prepared after checking
actual tag/release/distribution inventories. Native release archive extraction,
SDK wheel/sdist/npm inspection, clean core imports and Tool invocation, and exact
deterministic Node/Python documentation hosts pass. SDK release workflows pin
CLI `v0.1.49`; the current CLI parser snapshot changes only its version field.
Staged guide minimums and current SDK install commands are synchronized.

The full Rust workspace passed **1,380 tests** with 7 ignored; the additional
native Python run passed **14 checks**, including the normally ignored native
cases. Node SDK: **120 passed / 1 optional skip**; Python 3.11 SDK: **122 passed /
1 optional skip**. Strict type/lint/format/build checks pass. The optional
configured-workspace skips remain explicit; exact deterministic hosts passed
separately. Hosted native Windows/Linux/Intel macOS and published-download checks
remain open.

Try and Template passed from clean workspaces; Template Tools executed without a
second install. The current Run reports identify their selected Agent Packages.
Build first rejected a model's invalid Tool arguments with repairs disabled; one
unchanged bounded repeat returned `handed_off`. Both attempts are preserved, with
no guarantee of first-attempt model success or silent policy change.

The final local docs run passed **168 PostgreSQL tests / 592 subtests** with no
skips. Reference/Health checks passed **98 tests / 10 subtests**; the affected
reference/docs recheck passed **52 tests / 121 subtests**. Web: **1,288 tests**,
typecheck, lint and production build passed; browser fixture checks passed **12
combinations / 72 page visits** across Chromium/WebKit/Firefox, desktop/mobile and
JS on/off. The actual site/device/live-auth and hosted CI gates remain open.
All applicable Registry Python hooks pass; 44 compiled package pins/ranges resolve
through anonymous public metadata checks.

**Web status release follow-up is explicitly required:** update CLI, Node SDK and
Python SDK labels together to the confirmed new versions and actual publication
dates before web deployment. Until publication is confirmed, do not replace dates
with invented release timestamps or claim unpublished candidates are available.
The final v0.2 size report is also retained for recalculation after review fixes.

No release/tag/push/promotion or Knowledge build/publication was performed. M17F,
Release Band 6 and Stage 2 remain open pending the owning approval/release gates.

## Concrete Claude findings follow-up (2026-12-22)

The owner authorized the three concrete findings and Python SDK changelog wording
now. Model migration and the larger prose/style handoff remain deferred until an
explicit request; Knowledge work and release/promotion gates remain open.

- CLI 0.1.48 now has source-verified release notes, including its known generated
  Python Tool setup workaround. The tag's date is 2026-12-11 locally; GitHub's
  publication timestamp is 2026-12-12 UTC. A Cargo integration test requires a
  changelog entry for the actual current crate version, so future bumps cannot
  silently repeat the gap.
- The CLI snapshot/version checkpoint is local commit
  `21d865bd69e01dc1ef0748e9b8c71c55b3d6f891`, limited to version metadata,
  changelog/guard and the exact generated snapshot. Registry provenance now pins
  that commit and exact snapshot path. The checker reads the snapshot from the
  Git object, requiring byte identity in addition to parser-owner hashes;
  regression fixtures cover a missing file, different committed bytes and an
  unavailable revision. **Push CLI before Registry CI fetches this new pin.**
- Component/Components now use the existing neutral group badge throughout docs.
  Real Artifact types, Discover packages and Registry discovery page tests hold
  all three sibling labels, neutral tone and unchanged ordinary emphasis.
- Python SDK 0.1.19 release notes explicitly state that 3.10 support is dropped;
  0.1.18 remains available to Python 3.10 users.

The local CLI checkpoint does not publish a release or commit unrelated pending
audit/style changes. Model IDs, recipes, captures and Examples are untouched by
this follow-up. Detailed scoped results are recorded in the private Registry
Claude-findings follow-up report.

## Owner-authorized prose pass and model migration (2026-12-22)

The prose pass covers 25 pages, preserving code, headings, tables, badges and link targets. All 85 canonical pages compile with zero scaffolds. The full docs Postgres pass (168 tests/592 subtests), Web pass (1,291 tests), typecheck, focused SSR/Markdown checks (62 tests), and browser audit (12 combinations/72 visits) pass. Style-only size change: -154 prose words with code lines unchanged; final M17F totals remain pending the model migration.

The owner published summarize-text 0.1.12 and translate-text 0.1.6. Both pass fresh CLI install/run checks with Luna after real request/default/override/error and built-archive checks. The migration inventory identifies 12 successor packages and their publication order; remaining candidates are still under verification. No Knowledge freeze, regeneration or final release approval is claimed.

At the owner’s request, `agentpm-developer-handoff.md` now records reasoning-capable provider transports, including OpenAI Responses and audits of Anthropic/Ollama equivalents, as Stage 3 work. No Stage 2 transport change is introduced.

## Final owner-published model successors verified (2026-12-22)

All 12 migration successors are verified through anonymous exact manifests and
real CLI installations/scaffolds. This includes research-console 0.1.4,
research-assistant-node 0.1.3 and harness-minimal-agent 0.1.3. Seven public Template
outputs match local source generation. All eight affected app workspaces pass
CLI install/frozen replay; current maintained apps and generated consumers have
real Luna evidence. The legacy Python ReAct path recovered formatting, called
its scraper and returned an answer, but did not demonstrate all five Tools;
its qualification and earlier failures remain explicit in the private report.

Try/Template revision 004, production pointers and the local Agent configuration
are updated. Final exact Try and Build Runs each handed off after Tool execution;
the Template shell workflow passed without a second install. The new Try capture
records two model calls, one summarize-text call, 8,241 ms and 7,076 tokens. Its
original 4o-mini capture is preserved byte-for-byte separately.

The full docs suite passes 172 tests / 602 subtests without skips. Web passes
1,294 full-suite tests plus 43 final exact-selector/landing checks, 62 focused
docs SSR/Markdown tests, typecheck, lint and production build. The final browser
matrix passes 12 engine/width/JS combinations and 60 visits; all 47 compiled
package pins/ranges resolve, and the exact sharing Card PNG is verified. All 18
changed example manifests lint successfully. No actual-device/live-auth/VoiceOver
or released CLI/SDK distribution acceptance is inferred.

Current v0.2 versus M17F start: **92,829 → 93,379 prose words (+550; +0.592%)**,
**7,456 → 7,582 code lines (+126; +1.690%)**, and **1,305,545 → 1,324,349 compiled
Markdown bytes (+18,804; +1.440%)** across the same 85 canonical pages. Style alone
removed 154 words. Recalculate after remaining catalog/review/release edits.

**Remaining source integration:** after the owner commits/pushes reviewed Examples
changes, reconcile 15 affected catalog entries to the actual public commit and
verified new releases; preserve historical evidence. The private source plan
records exact roots and hashes. Independent Claude/owner approval, hosted CI,
CLI/SDK releases and actual status-page dates, then gated Knowledge refresh and
explicit v0.2 promotion remain open. No Knowledge work has started.

## Pushed Examples and blocking fixture follow-up (2026-12-22)

Verified owner-pushed Examples commits `f500a3e` and `693f813`. All 15 affected
catalog entries now pin the real public source; the other 31 entries are unchanged.
The two app copies omitted from the initial migration are corrected and pushed,
with actual CLI signed/attested install/frozen replay, native tests, shell brief
and MCP Luna summary/translation evidence. No package republish was needed.

The independent blocking CLI-reference finding is fixed by re-extracting all 63
MDX argv examples and validating the actual Clap parser before syncing both
fixture copies and their SHA-256. Exactly five package arguments changed. Six CLI
reference tests, ten Registry tests/14 subtests, the 27-path/63-argv pinned source
checker and Rust format pass. Independent re-review/hosted CI remain open.

Final source integration: 96 planned changed-file hashes, 26 anonymous public
README comparisons, 78 scoped API tests/380 subtests, an 8-test/70-subtest final
catalog/API/reference recheck, 62 Web SSR/Markdown checks, all 47 public package
pins and 12 catalog browser combinations pass. Earlier full suites are retained
with their original scope. Current 85-page v0.2 totals are 93,238 prose words
(+409 / +0.441% from M17F start), 7,582 code lines (+126 / +1.690%) and 1,322,888
compiled Markdown bytes (+17,343 / +1.328%). Historical catalog evidence is
preserved separately. Owner/Claude review and the release/Knowledge/promotion
gates remain open; no Knowledge work has started.

## Documentation/audit review accepted (2026-12-22)

The owner reports Claude re-review complete with no new findings and grants owner
approval. The completed audit/prose/model/source/CLI-fixture review gate is passed
for compiled v0.2 digest
`44f630988a96fc12a6790d6a8b4b3342695721ea20c7b6086629d25e66752c1b`.
The five full-documentation audit checklists and model migration review are now
checked off. Knowledge preparation may proceed under its existing source/license
and publication gates; none has started. Hosted CI, actual CLI/SDK releases and
status dates, new Knowledge publication/clean retrieval, explicit v0.2 promotion,
production acceptance and final Stage 2 signoff remain open. This records
acceptance of the current work, not authorization for a release/promotion action.

## Hosted CI passed; Knowledge paused (2026-12-22)

The owner reports all CI passed. This completes the reviewed implementation's
hosted CI gate without implying actual new release/download or deployed success.
The owner will say when ready to start Knowledge; no source freeze, new corpus
or embedding generation, Knowledge testing or publication will begin meanwhile.
The refresh retains the complete M17A-approved general-purpose source list:
canonical v0.2/compiled guides, category explainer, pinned normative APDS and its
curated conformance representation, plus the five conditional verified/licensed
example READMEs. Deferred Developer-specific sources retain their separate scope.

## Knowledge candidate prepared after owner resume (2026-12-22)

The owner explicitly resumed the work through ready-to-publish and requested
actual query probes plus the package README update. The Examples package now
contains the complete source plan, permission notices, frozen texts, collectors,
chunker, embedding adapter, contract tests, CI workflow and verification tools.
Candidate `@zack/agentpm-docs@0.1.2` includes 98 sources, all 85 canonical compiled
v0.2 pages, 2,222 chunks and matching 1,536-dimensional OpenAI embeddings.

The [tracked Knowledge report](../../../agentpm-examples/knowledge-packages/agentpm-docs/verification/README.md)
and its machine receipts hold the source register, actual archive digest, CLI
build/lint/inspect/packaged-validation/dry-run checks, query results and immutable
old-release evidence. Fifteen hermetic contracts pass. Nineteen real CLI queries
produce identical source/archive results; 17 meet the expected source/term checks,
with broad first-run and loader/execution questions retained as limitations.
Focused follow-ups and the live embedding adapter work. No synthetic installed
state, Registry publication or new clean installed consumer is claimed.

Retrieval exposed one stale current guide command. Registry commit
`370e52149e722864cecf1eca4ad4b183c3e19979` changes the Harness Template scaffold
pin from 0.1.2 to the already linked/verified 0.1.3. Two API and 62 Web docs checks
pass, and the website fixture is refreshed. The resulting frozen edition digest
is `b0992a2103aa0afb1071dc356aeef5120741bf6f69f129083550e97e1585be3e`.
The original accepted digest remains recorded separately; the amendment and new
Knowledge work still require their own review/new hosted CI.

The owner must publish the fresh Knowledge version after review. Then repeat
inspection, source/provenance/hash and retrieval checks in a clean Registry
consumer. Released CLI/SDK checks, actual status dates, docs deployment/promotion,
production verification and final Stage 2 signoff remain open.

## Owner publication and clean Knowledge consumer (2026-12-22)

The owner published `@zack/agentpm-docs@0.1.2`. Actual CLI installation in a new
workspace requires and verifies author signature and Registry attestation;
frozen replay passes. Published archive integrity is
`e905a4cfd369804b7a75d38b3fb3da875c077c070c85dafd37f7be768677feeb`, exactly
matching the tested candidate. All eight installed files, 98 complete source
records/bundled texts, 2,222 chunks/vectors, edition digest and fresh index/build
metadata agree with the candidate. Installed-spec inspection/query and packaged
APDS lint pass. All 19 query results reproduce the tested passages, scores and
citations; the same two broad-query limitations remain (17/19 source/term checks).

Post-publication historical 0.1.1 frozen replay preserves all six original file
hashes and its archive integrity. Tracked evidence is Examples
`knowledge-packages/agentpm-docs/verification/published-release.json`; the
CLI-driven `scripts/verify_published.py` repeats the new-consumer checks.
Publication and clean-consumer tasks are checked off. Knowledge-specific
owner/Claude review, new hosted CI, the source amendment review, actual CLI/SDK
release/status/deployment checks and final promotion/Stage 2 signoff remain open.

## Knowledge review passed (2026-12-22)

The owner reports "Review is passed" for the current Knowledge preparation and
published clean-consumer verification. Examples `verification/review.json`
records the exact release/archive and frozen edition digest. The Knowledge
review/handoff checklist is checked off; publication and clean-consumer evidence
were already verified. New hosted CI remains pending. This report does not
assert final owner release approval, public docs promotion or Stage 2 signoff.

## Current hosted CI passed (2026-12-22)

The owner reports all CI passed after Knowledge review and verified publication.
Knowledge preparation, immutable publication, clean-consumer verification,
independent review and hosted CI are complete. No final release/promotion action
is inferred. Remaining work is the coordinated CLI/SDK release and actual
released-distribution checks, status-page versions/publication dates, Examples
source/prerequisite/link cutover, final size/evidence reconciliation, explicit
Registry/web/docs deployment and v0.2 promotion, post-cutover verification and
final owner/independent release signoff.

## Official CLI and SDK distributions confirmed (December 22 local / December 23 UTC)

Owner-published CLI **0.1.49**, Node **@agentpm/sdk 0.1.19** and Python
**agentpm 0.1.19** are independently confirmed on GitHub/npm/PyPI, with actual tag
commits and publication timestamps. All four CLI platform archives and checksum
files download and match both GitHub asset digests and checksum contents;
Homebrew and Scoop metadata match those versions/URLs/hashes. The downloaded
ARM macOS executable reports `agentpm 0.1.49`. Other native platform executables
were not run on this ARM Mac.

The real npm tarball contains MIT license, README, ESM/CJS and declarations.
Actual PyPI wheel/sdist contain license/README/typing and `Requires-Python: >=3.11`.
Fresh ESM/CJS and Python 3.11 imports pass; both SDKs invoke the actually installed
signed/attested `@zack/json-transform@0.1.2` with the downloaded CLI and return
`{"name":"Ada"}`. No model request was made.

Receipt: Registry `operations/assets/m17f/published-distributions.json`.
Web status source now shows CLI 0.1.49 / SDKs 0.1.19 using verified UTC publication
dates (CLI December 22, SDKs December 23; both SDK uploads occurred December 22
in America/Denver). Typecheck, scoped ESLint and Prettier pass. Deployment is not
claimed. Full released Try/Build/Template/Run identity checks, remaining source
and link cutover, explicit public docs promotion and final release evidence/signoff
remain open.

## Released and deployed pre-cutover verification (December 22 local / December 23 UTC)

Official CLI 0.1.49 and published Node/Python SDK 0.1.19 pass isolated Try,
Build, Template, Tool invocation, Agent definition loading and deterministic SDK
Harness hosts. Real reports name the selected Agent Packages; fresh Template
Python Tools run without a second install. Negative checks, portable build/dry-run
and compiled native helper packaging pass. Current source checks: 92 API tests /
234 subtests, 74 Web tests, 6 CLI reference tests and 46 live package requests.

Owner-deployed status versions/dates are observed live. Production HTTP checks
cover 66 pages, including all 58 historical v0.1 docs. The protected production
edition matches all 85 reviewed Markdown/heading records, both guide IRs and the
published Knowledge digest. Search, private headers and anonymous rejection
after cache warm pass; public latest remains v0.1. No promotion performed.

Final size: 92,829 → 93,238 prose words (+409 / +0.441%); 7,456 → 7,582 code
lines (+126 / +1.690%); 1,305,545 → 1,322,888 Markdown bytes (+1.328%).

The Python main ARM macOS allocation ended cancelled with zero steps; four
other matrix jobs passed. The reviewed source has zero file differences from
main and its PR CI passed. This is separate evidence, not a pass for the failed
allocation. No workflow/rerun/cancellation changes were made by the builder.

The CLI spec's `m17f-precutover-verification.md` and
`m17f-acceptance-matrix.md` link the full receipts and preserved prior evidence.
Remaining: hosted allocation disposition, explicit owner promotion approval,
guarded cutover, public v0.2 links/search/SEO/UX/account-state checks and final
release signoff. Owner-scheduled unfamiliar-user sessions remain nonblocking.

## Final Stage 2 owner approval recorded

The owner approves the complete final signoff package with “My approval is
passed.” (December 22 local / December 23 UTC, 2026). M17F, Release Band 6 and
Stage 2 are complete. The final acceptance matrix, exact published edition and
Knowledge identities, review/CI and bounded interaction evidence are retained.
Named follow-ups remain separate; this record adds no new test, deployment or
publication result. Receipt: private Registry
`operations/assets/m17f/final-owner-stage2-approval.json`.
