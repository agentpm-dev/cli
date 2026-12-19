# M17C Batch 7, Checkpoint B verification

**Owner closeout (2026-12-18):** Visual/editorial approval passed. The owner has
authorized Checkpoint C; the original builder/remaining-acceptance notes below
are historical. Claude and hosted CI remain full-batch gates.

Builder implementation recorded 2026-12-18. Ready for owner visual/editorial
review at `/docs-preview/v0.2/examples`. Checkpoint C has not started.

## Presentation

The catalog alone drops the right-hand On this page panel and spans the existing
nine-column article area beside Docs navigation. Other article layouts and the
sticky Docs header/navigation are preserved.

Each card shows its authored title and short description, compact difficulty,
credential and workflow/source badges, and aligned source/guide actions. Exact
Template source links appear where supplied. Five shared grid rows align badges,
titles, descriptions, actions and disclosure separators between desktop pairs;
mobile uses a single column. No summary truncation or hidden essential content
is needed. The treatment uses established product colors, borders, spacing and
font sizes, with the approved M17A catalog mock as structural reference and the
owner's no-right-sidebar direction taking precedence.

Requirements & details is a native collapsed disclosure containing per-entry
learning goals, expected result, full prerequisites, both package/Template refs
when supplied, related guides, named verification scope/evidence and exact source
revision. All values are present in server HTML and usable without JavaScript.
Verification status remains scoped supporting text, not a readiness/safety badge.
The repository link remains near the top. A narrow source-owned MDX intro update
explains the filter/disclosure interaction; edition revision is `m17c-batch7-examples-005`.

## Data and navigation

The existing DocsCatalog/DocsExperience and navigation Zod schema consume ordered
Registry goals and rich entry metadata. Historical payloads without those new
fields still parse and render using their original source/outcome information.
Tests independently reject bad goals, duplicate goals/entries, unknown related
pages, missing/blank verification evidence, unsupported status and incomplete
Template reference/source pairs.

All examples resets the GET goal query. Each goal shows its real count, preserves
source ordering, includes overlapping entries once and has an empty-state reset.
No catalog search was added; the optional search control remains unapproved and
unneeded for this checkpoint. Query URLs support ordinary back/forward and no-JS
navigation without colliding with global Docs search.

Canonical compiler heading IDs remain on every card, including filtered cards.
CSS :target reveals an otherwise filtered card without JS. A small catalog-local
layout effect restores its accessible heading focus and explains the extra card.
It also covers the existing same-document History API click path, which need not
emit hashchange or update :target. Cancelled/modified/new-context clicks preserve
reader focus; back/forward restoration is not scrolled over. Shared scroll/routing
implementation is unchanged. Legacy fragment handoff still uses the existing
Docs mechanism; full historical route/fragment disposition remains C.

## Verification

- Web: **1,261 tests / 154 files**, typecheck and production build pass. Lint has
  zero errors and five pre-existing warnings in unrelated files.
- Registry Docs: **119 tests / 422 subtests** pass; final compiler/platform check
  after formatting: **26 tests / 104 subtests** pass.
- The native production build runs from an isolated current-source snapshot with
  existing dependencies/configuration, preserving the active local dev preview.
- Actual source-backed SSR/Markdown/compiler heading-index and normalized-search
  checks preserve all 46 entries and canonical anchors. Source/Template links
  retain A's exact public revision; all 46 primary/related guide destinations are
  edition/preview-aware and registered. No package source/version changed in B.
- Browser: **24 combinations** across Chromium/WebKit/Firefox, 1440/768/390/320 px,
  JS/no-JS. Every combination checks five goals/counts, no duplicated cards, empty
  reset, back/forward, native keyboard disclosure, canonical filtered fragments,
  no horizontal page overflow and desktop title/description/action/divider
  alignment. JS combinations also test intercepted History API anchor links;
  Chromium runs WCAG A/AA axe checks with no catalog violations.
- Screenshots below were inspected by the builder. Browser captures render actual
  DocsExperience source from the compiler snapshot on an isolated fixture server;
  they are not a claim of owner acceptance, live Clerk browser authorization or a
  real device pass. Existing API authorization/coherence and legacy handoff tests
  run separately. Local protected preview is reconciled through the established
  docs CLI; public latest remains v0.1, v0.2 stays staged.

## Reviewable evidence

- [Desktop cards](assets/m17c-batch7-b/catalog-cards-1440.png)
- [Mobile cards](assets/m17c-batch7-b/catalog-cards-390.png)
- [Desktop selected goal](assets/m17c-batch7-b/catalog-templates-1440.png)
- [Mobile selected goal](assets/m17c-batch7-b/catalog-templates-390.png)
- [Desktop details](assets/m17c-batch7-b/catalog-details-1440.png)
- [Mobile details](assets/m17c-batch7-b/catalog-details-390.png)
- [Browser matrix](assets/m17c-batch7-b/browser-results.json)
- [Source/guide/Template destination audit](assets/m17c-batch7-b/link-audit.json)
- [Summary](assets/m17c-batch7-b/verification-summary.json)
- [Working source revisions/hashes](assets/m17c-batch7-b/repository-revisions.json)
- [Web tests](assets/m17c-batch7-b/web-tests.txt), [typecheck](assets/m17c-batch7-b/typecheck.txt),
  [lint](assets/m17c-batch7-b/lint.txt), [build](assets/m17c-batch7-b/build.txt),
  [Docs tests](assets/m17c-batch7-b/registry-tests.txt),
  [final platform tests](assets/m17c-batch7-b/platform-tests.txt).

## Remaining acceptance

Owner Checkpoint B visual/editorial acceptance remains open. Independent Claude
review and hosted CI remain full-batch gates after C. No public edition promotion,
package publication, new dependency, commit, push or PR occurred in B.

### Owner-requested link correction

Removed the misleading Contribute an example link to GitHub Issues. No contributor
guide currently exists; the repository link remains, and actual contribution
instructions stay in M17D. The protected preview is refreshed. Final targeted
Docs/catalog/readability checks pass 62 tests after this copy-only correction;
[compiler parity](assets/m17c-batch7-b/compiler-parity.json) proves the current
fixture/digest, complete Markdown metadata and removal of the misleading link.
The card/browser implementation remains as verified above.
