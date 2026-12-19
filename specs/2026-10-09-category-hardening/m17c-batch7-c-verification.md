# M17C Batch 7, Checkpoint C verification

Builder checks completed 2026-12-18. Checkpoints A and B have owner approval;
C and the full batch have owner approval. Claude review passed with no findings; hosted CI remains open.
Local preview: `/docs-preview/v0.2/examples`. v0.2 is staged; latest remains v0.1.

## Whole-source retention

All **58** archived v0.1 MDX files match their committed bytes. The source ledger
has exactly those 58 rows. All **59 routes / 715 meaningful fragments** resolve:
691 recorded source headings, 12 dynamic guide anchors and 12 additional aliases.
The root-plus-fragment matrix contains 774 destinations. No source heading is
silently dropped. Prior accepted concept/guide/Component/Template/Workflow/Run
files, recipes and captured examples are unchanged.

Three old URLs remain canonical documents: security/namespaces, security/pats and
security/package-health. Tests check the canonical document and complete legacy
fragment map instead of assuming a redirect response. Reading Package Health
owns its current URL while its old detailed contract aliases retain their
explicit Reference owner. A correct link is not a full content-migration claim.

The two old Examples articles have **19 substantive sections** with exact source
text/hash, destination and retained/replaced/deferred disposition. The Examples
catalog preserves purpose, repository links, educational scope, source-versus-
Template distinction, all eleven maintained app/Template pairs and exact SDK
smoke source links. Python Devwork and Node Research source trees match A's tested
revision exactly; their expected INPUT_MISSING_API_KEY response remains negative-
path evidence, not successful model execution. All three SDK topic aliases are
followed through real browser fallback links into the selected-goal catalog.

Old unversioned capitalize teaching commands are not newly advertised as verified
packages. Practical install/Tool/MCP paths remain in accepted canonical guides;
Skill-export source is tested/catalog-linked. Exact export flags, default scaffold
paths and complete CLI contracts stay reserved for Reference Batch 9. Legacy
agent-app-node/agent-app-python remain historical source, excluded as starting
paths. Contribution guidance remains M17D; the misleading Issues link stays removed.

## Catalog and public source truth

All 46 entries retain exact public source commit
`90ad39a6e481cc86ba66e6bd921abcc72fbb35f0`, source-owned metadata, meaningful scope,
working guide/Template destinations and canonical compiler IDs. All **40 exact
selected public releases** have matching source manifests and READMEs; **16 older
manifests** match their pre-patch snapshots. Those read-only metadata comparisons
complement A's actual strict installs, archive comparisons, SDK loads, Template
creation, frozen replay and runtime checks; C does not claim to have downloaded
all older archives again. No package source or immutable release is changed in C.

Scoped statuses remain 45 fixture-verified and one reused authorized live run.
Source inspection does not become standalone execution; mocked providers, missing-
key results, live execution and Registry metadata are separately identified.
All eighteen patches were published by the owner under the separately approved A
work; no builder publication, new install-state generation, commit, push or PR.

## API/text/browser integration

Compilation is deterministic and the exported website fixture matches its digest.
Actual PostgreSQL-backed API tests assert exact catalog/navigation projection,
complete Markdown metadata, and all **46 entry-specific searchable anchors** from
the same snapshot. Public/anonymous staged reads remain blocked. Another real API
test covers all 59 routes/715 aliases and compares the complete API representations
of all 58 archived pages before/after staging, including latest still on v0.1.

Compiler negatives cover wrong schema, duplicate entry identity, empty/blank
caption, unknown goal/page, unpinned source/version, missing evidence and unpaired
Template/source references. Historical payload compatibility, SSR/Markdown/
heading parity, goal counts/overlap/reset/empty states and exact source links are
held by the website tests. Source ordering remains the authored catalog order.

The final browser matrix passes **24 combinations**: Chromium, WebKit, Firefox;
1440/768/390/320 px; JS and no-JS. It verifies all goals/history, canonical and
legacy filtered-card links, native keyboard disclosures, focus behavior,
alignment, no horizontal overflow and Chromium WCAG A/AA checks. Three historical
SDK aliases per combination retain the goal query and land on their visible cards.
The top links now stack on mobile with no dot; desktop keeps them inline.

The browser harness uses actual source-backed SSR/product components on an
isolated server; it does not impersonate Clerk or claim full Next RSC routing or
real-device acceptance. Automatic legacy replacement/anchor ownership is tested
by existing component tests and actual API mappings. A test-only injected anchor
now waits for fixture hydration before mutating the DOM, eliminating a synthetic
hydration race without changing product behavior.

## Native checks

- Web: **1,261 tests / 154 files** pass; typecheck, lint and isolated native
  production build pass. Lint retains five pre-existing unrelated warnings.
- Registry Docs: **122 tests / 592 subtests** pass, including three added compiler/
  database integration tests. Configured Black/isort/Flake8/Pylint/mypy/Bandit/
  pyupgrade equivalents pass for all three changed Registry Python files.
- Native formatting and diff checks pass. The production build uses a separate
  current-source workspace so the active preview's .next directory is preserved.
- Released CLI 0.1.48 and published SDKs 0.1.18 remain the tested baseline. The
  separately identified local CLI candidate is still qualified as an unreleased
  correction for managed Python setup; no new runtime support is inferred.

## Evidence

- [Summary](assets/m17c-batch7-c/verification-summary.json)
- [58-source register](assets/m17c-batch7-c/source-register.json)
- [774 root/fragment destinations](assets/m17c-batch7-c/legacy-link-matrix.json)
- [19 substantive Examples sections](assets/m17c-batch7-c/historical-retention.json)
- [Unchanged SDK smoke source](assets/m17c-batch7-c/sdk-smoke-source-identity.json)
- [Compiler audit](assets/m17c-batch7-c/compiler-audit.json)
- [Current public release checks](assets/m17c-batch7-c/published-current.json)
- [Historical manifest checks](assets/m17c-batch7-c/published-historical.json)
- [Browser matrix](assets/m17c-batch7-c/browser-results.json)
- [Mobile intro/top links](assets/m17c-batch7-c/catalog-intro-390.png)
- [Desktop intro/top links](assets/m17c-batch7-c/catalog-intro-1440.png)
- [Mobile cards](assets/m17c-batch7-c/catalog-cards-390.png)
- [Desktop cards](assets/m17c-batch7-c/catalog-cards-1440.png)
- [Full working source revisions/hashes](assets/m17c-batch7-c/repository-revisions.json)
- [Tested versions](assets/m17c-batch7-c/tested-versions.json)
- [Web tests](assets/m17c-batch7-c/web-tests.txt), [typecheck](assets/m17c-batch7-c/typecheck.txt),
  [lint](assets/m17c-batch7-c/lint.txt), [build](assets/m17c-batch7-c/build.txt),
  [Registry Docs tests](assets/m17c-batch7-c/registry-docs-tests.txt),
  [Python quality](assets/m17c-batch7-c/registry-quality.json).

## Remaining acceptance and scope

Owner C/full-batch acceptance passed, confirmed on 2026-12-18. Independent
review passed with no findings; hosted CI remains required before merge. The edition has 85 pages: **44 authored and 41 explicit
Security/Reference scaffolds**. Examples itself is not a scaffold. Those future
articles, M17D README/contribution work, M17E Knowledge publication and final M17F
all-source factual retention/deployment/cutover remain separately tracked.
There is no public promotion or whole-M17C/Stage-2 completion claim.

## Owner acceptance and final copy amendment

The owner approved Checkpoint C and the full batch on 2026-12-18. The subsequent
request to remove “A definition-inspection example does not perform an Agent Run.”
is incorporated without changing the authored entry scopes or verification data.
Independent Claude review and hosted CI remain pending before merge.

Final copy-only amendment: edition revision `m17c-batch7-examples-007` is reconciled
with a refreshed compiler/fixture digest. All 59 targeted catalog/SSR/legacy tests
pass after the sentence removal. Prior complete native/API/browser checks remain
scoped above; the authored entry metadata and production logic are unchanged.

The final copy also passes four desktop/mobile Chromium JS/no-JS combinations;
[post-copy browser evidence](assets/m17c-batch7-c/post-copy-browser-results.json)
records the repeat and the screenshots above now show the accepted final copy.

## Independent review closeout — 2026-12-18

The owner confirmed Claude's complete Batch 7 review passed with no findings.
All A/B/C and full-batch owner approvals are passed. Hosted CI is the only
remaining batch gate before merge. No new tests, merge, push or public edition
promotion is inferred from this review confirmation.

## Hosted CI acceptance and owner delivery — 2026-12-18

The owner confirms all CI passed. Owner A/B/C/full-batch acceptance and Claude
review with no findings were already passed. Batch 7 acceptance gates are complete.
Owner-operated merges into the CLI, Registry and Examples feature/category-hardening
branches are pending; Codex will restore/synchronize those three locals after the
owner confirms. No merge, push, branch switch or public promotion is inferred.

After reporting CI, the owner requested a cosmetic correction to the existing
Agent Packages concept link: remove inline-code backticks around the linked
Devwork package name, preserving its words and destination. This explicitly
approved markup change follows the earlier previous-batch preservation snapshot;
it is not an unreported rewrite. Targeted local SSR/compiler verification is
recorded separately; the earlier hosted result is not claimed for this amendment.

Post-CI link validation: 42 targeted SSR/compiler tests pass. The exported
Markdown contains the same package name and destination without inline-code
backticks. Preview revision `m17c-batch7-examples-008` is reconciled. See
[local amendment tests](assets/m17c-batch7-c/post-ci-package-link-tests.txt).

## Merge and local restoration — 2026-12-18

The owner confirmed CLI #147, Registry #156 and Examples #46 merged. All three
local checkouts are back on `feature/category-hardening`, fast-forwarded to origin:
CLI `8aadddc4c6b8`, Registry `33de594efa19`, Examples `d5e2da8dc602`. The review
branches are ancestors of the restored heads. Worktrees were clean before the
switch; these acceptance notes are recorded afterward as local changes.
No new merge commit or remote push was created. Public latest remains v0.1;
v0.2 is staged. Batch 7 acceptance and branch restoration are complete.
