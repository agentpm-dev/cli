# M17C Batch 9 — Checkpoint D

Date: 2026-12-21. Builder handoff for the five D references; owner visual/editorial
acceptance passed on 2026-12-21. A/B/C content and approvals are preserved. E is
unstarted. Public latest remains v0.1; v0.2 remains staged and protected. No
commit, push, package publication, docs promotion or runtime/schema change.

## Review surface

- [Environment](http://localhost:3000/docs-preview/v0.2/reference/environment)
- [Python dependencies](http://localhost:3000/docs-preview/v0.2/reference/python-dependencies)
- [Release integrity](http://localhost:3000/docs-preview/v0.2/reference/release-integrity)
- [Package Health API](http://localhost:3000/docs-preview/v0.2/reference/package-health-api)
- [Registry discovery](http://localhost:3000/docs-preview/v0.2/reference/registry-discovery)

Environment explains inherited process values, per-Tool overrides, managed Python
path clearing and SDK executable/discovery settings. The shell examples use the
shared macOS/Linux/Windows toggle, with both forms retained in Markdown/no-JS.
The owner removed obsolete SDK migration settings; its historical fragment now
leads to Host settings. Python Tools without dependencies do not receive a managed
dependency environment.

Python dependencies follows declare → prepare → publish → install. File ownership,
commands, compatibility and troubleshooting use concise tables; detailed author
locks, payload collection/recognition, resolver/cache/override, portable resolution,
migration and network/offline material remain in focused disclosures. Previous
technical anchors and complete source text remain accessible. Native CLI commands
verify the actual declared Pydantic example, fresh author lock/package, stale-lock
rejection and mislabeled-binary rejection without publishing.

Release integrity distinguishes the two current publication paths. The actual
@zack/json-transform@0.1.2 canonical release reconstructed from public manifest and
artifact metadata matches its recorded release digest. Its public author statement
and signature match that same release. @zack/devwork-copilot@0.1.11 demonstrates
single-archive Health metadata, explicitly distinguished from an archive file or
a logical release document. Publication metadata, artifact/statement/key-set fields,
canonicalization/trust/rotation and advanced bounded upload checks remain covered.
Owner-requested copy cuts and connected portability paragraphs are included;
finalization retry details are in the advanced disclosure.

Health uses a real anonymous exact-version response, fields/status/time catalogs,
redacted findings, graph privacy/bounds and every kind extension. The package UUID
is located through the package-page URL. Signal keys link to a scope-aware catalog
with separate rows. Root/Signal/Evidence/Artifact model fields and all eight kind
extension fields have source-contract checks. Captured security metadata omits
account IDs, scanner notes and unrelated fields; no current verification is inferred
from an older observation.

Discovery documents actual routes, scoped facets, AND/OR rules, result fields,
explicit sorts/ranking and opaque cursors, namespace constraints and ordered pins.
Ranking is current implementation behavior, not a quality/safety guarantee.

## Verification and evidence boundaries

- Registry baseline: **424 passed / 672 subtests**, with required disposable local
  PostgreSQL schemas, no skipped cases. This predates the final copy/format-example
  follow-ups; the latest source-contract run covers those revisions separately.
- Web baseline: **1,287 passed / 156 files**; typecheck and lint pass, with five
  existing unrelated lint warnings. Isolated production build passed without
  touching the active preview build directory.
- Current follow-ups: **24 API source checks** (new infrastructure plus existing
  manifest contracts), **63 docs/SSR/CodeBox checks**, compiler/link/Markdown audit,
  refreshed data fixture and protected local preview.
- Native macOS: resolver **18**, managed environment unit checks **8**, all **6**
  opt-in real-uv replay/install/Template/Pydantic checks, Tool runner **24**, and
  Rust SDK **40** pass. One separately ignored SDK test was not executed. These
  are scoped checks, not a claim of the entire Rust workspace suite.
- Both source-extracted SDK examples use published SDKs **0.1.18** and released CLI
  **0.1.48**, returning the expected Ada result from an actually CLI-installed
  public Tool. Runtime preparation/native regression cases also use the recorded
  local candidate where required; no new release is implied.
- Five-page browser matrix: **24 combinations / 120 visits**, Chromium/WebKit/
  Firefox; 1440/768/390/320 pixels; JS on/off. Later format/catalog copy follow-ups
  have separate receipts instead of silently extending the baseline claim.
- API native Python quality hooks pass for the two changed test modules; helper
  Black/Ruff and web native Prettier/modified-source ESLint pass. The new source
  contract module is wired into the existing Registry release-contract workflow.

The final scaffold-removal step required making the promotion rejection test
explicitly create a test-only scaffold. The rejection guard remains exercised
without depending on production content being unfinished. Production promotion
behavior is unchanged. Two unsupported manifest metadata fields briefly added
during editing were removed; the final strict manifest compiles.

HTTP highlighting extends the existing bounded lazy grammar loader. Copying keeps
exact source bytes. Browser color-policy checks use a mixed-syntax example because
a request-only HTTP line can legitimately have one color; HTTP has its own exact
text/copy check. No code highlighting is enabled outside the existing docs scope.

## Remaining acceptance and limits

Owner D visual/editorial acceptance passed on 2026-12-21; see the
[source-pinned approval](assets/m17c-batch9-d/integration/owner-approved-checkpoint-d.json).
Independent full-batch Claude review, hosted CI and E integration remain open. Native execution was on Apple Silicon macOS;
no native Windows/Linux or new manual assistive-technology result is claimed.
Public reads and a real public Tool install were used; publication and live model
requests were not performed. All 58 archived sources, 59 routes and 715 historical
fragments remain; approved non-D content is held by starting hashes. The separate
full-corpus release-band audits and Knowledge regeneration are still deferred.

## Owner editorial and badge follow-ups

The current published format examples replace the earlier placeholder/shared-vector
illustrations. The source check verifies the actual release digest and public
author-signature bytes, plus the single-archive projection; all account IDs and
scanner notes are omitted from retained Security projections. The final format/
Health follow-up passes 24 combinations / 48 visits across all three engines, four
widths and both JS modes. Later signal-catalog/badge refinements have their own
final source/browser receipts.

Registry discovery group badges reuse Badge and existing Agent/Template tones,
with a neutral Components group. The optional group renderer is enabled only for
this page, so previously approved group prose does not change. Its kind-specific
facet scopes use existing KindLabel badges. Both native Markdown and SSR retain
the group/kind names; the full suite, typecheck/lint and isolated production build
pass with this change.

At owner request, the automatic discovery-mode fallback and internal recent token
are excluded from the public reference. Explicit API sorts and facets remain
documented and unchanged; no Registry behavior or its existing fallback tests
were removed. Health omits the unrelated popularity-endpoint sentence and uses
only the package-page URL to explain finding its UUID.

## Expanded Python sections

Seven disclosure bodies are now divided into short topics, case/result tables,
ordered resolution steps and adjacent examples. Requirement bullets and vendored
migration steps remain. Technical lock, environment, binary/collection, resolver
and offline rules are retained. The actual Pydantic resolution excerpt is checked
against the complete five-distribution authoring capture and Registry validator.
The preprovisioned-resolver example uses the existing shell toggle with complete
no-JS/Markdown alternatives.

The focused follow-up passes **24 source checks**, **63 docs/SSR/CodeBox checks**
and **24 browser combinations / 24 page visits**, opening all nine native
disclosures by keyboard in three engines, four widths and both JS modes. Expanded
table access and the nested resolver shell toggle are covered. Native Python
quality hooks pass. The browser check now recognizes list-first disclosure bodies
and opens parent disclosures before exercising a nested code switcher.

Maintained source examples now also links to `publishing/native-release-check`:
its source compiles a C helper and ships it with a Python entrypoint, distinguishing
native payloads from separately installed native dependencies. This source link
does not claim publication of its current prepared version or a new four-platform
execution. Final source/export/SSR checks and local preview refresh include this
addition; its link does not change the verified disclosure controls.
