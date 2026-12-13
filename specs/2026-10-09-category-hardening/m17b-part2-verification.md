# M17B Part 2 implementation and verification

Builder checkpoint: 2026-12-13. Scope: website consumption and presentation of the
approved staged docs platform. Public latest remains **v0.1**. No edition promotion,
CLI/schema/SDK change, package publication or full documentation rewrite occurred.

## Delivered behavior

The protected `/docs-preview/v0.2` renders all **86 canonical pages in nine root
groups**, including the **80 explicitly unfinished scaffolds** reserved for M17C.
The structure follows `M17A_v0.2_information_architecture_DRAFT_2026-12-12.md`
§§9–15 and the actual `M17A_v0.2_docs_high_level_mock.html`. Existing app styles and
shared shell, panels, prose, copy controls, focus and dialog behavior take priority
over mock-specific styling.

The Registry manifest owns navigation titles, breadcrumbs, journey destinations,
learning-step labels/descriptions and Docs-home editorial copy. React lays them
out; it does not own a second canonical tree. Home and example catalog text now
also enter the compiler's Markdown export, normalized search text and heading
index. These small additive backend contracts were necessary for source-owned
presentation and complete text export. They require no migration. The edition
compiler revision advances; the guide compiler and immutable recipe source do not.

The sidebar retains its vertical group guides and open groups across navigation,
keeps search visible and scrolls its navigation inside the available desktop
height. The compact sticky header provides breadcrumbs/title on desktop and a
mobile Docs dialog with heading focus, Escape and focus return. Its title returns
to page top through D22 scroll ownership. Native sticky containment at the end of
an article still lets the sidebar move away before the footer; the owner accepted
that behavior. Previous/next links follow the manifest order independently of
optional journey links. Search occupies the article and right-rail columns,
names its return destination and uses the edition/type/heading-aware Registry API.

Try/Template guides and homepage command placements consume compiled IR verbatim.
Guide content has role/status/source labels, prerequisites, checkpoints, optional
paths, text alternatives and semantic snippets. Adjacent shell variants reuse the
shared CodeBox toggles; no-JS output retains both variants. The shared CodeBox
change is only an optional selection callback for the active shell's metadata.
The frontend does not construct shell commands or scrape JSX for exports.

New editions render compiler-owned heading IDs. Historical pages missing IDs use
the existing MDX pipeline's actual rendered IDs for the TOC, with no parallel
website slug function. Explicit moved-route/fragment records provide client
handoffs and readable no-JS destination links. Filtered catalog TOCs include only
headings present in the filtered view.

## Access, archive and deployment boundary

Preview requires both an exact Clerk user-ID allowlist and a server-only preview
token of at least 32 characters. Authorization precedes reads; public requests
never send the preview token. Preview pages are no-store/noindex, with no public
canonical. Request-local reads resolve latest once and reject mixed source
revisions. Archived v0.1 guides use the captured edition baseline, never a live
first-run selector. API v2 pointer responses without compiled output cannot cause
the website to invent instructional commands.

Deploy the matching Registry before the website so live first-run placements have
compiled output. Configure preview secrets/allowlist through ignored environment
files or deployment settings; no credentials are included in this evidence.
See `agentpm-api/docs/_operations/docs-web-preview.md` and the existing
`agentpm-api/operations/docs-platform.md` for operator procedures. Explicit public
promotion remains the later publication gate, after M17C content acceptance.

The local staged source was refreshed using the existing `docs reconcile` CLI,
with a dry-run and expected-previous digest. Latest was asserted v0.1 and v0.2
staged before and after. The [plan](assets/m17b-part2/local-reconcile-plan.json)
is local-only evidence, not production approval.

## Verification performed

| Check                                           | Result                                                                                                                                      |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm test`                                     | 151 files, **1,196 tests passed**                                                                                                           |
| `pnpm typecheck`                                | Passed                                                                                                                                      |
| `pnpm lint`                                     | Passed; five existing unused-variable warnings outside changed components                                                                   |
| `pnpm build`                                    | Passed in an isolated checkout copy using CI placeholder environment; owner's active dev build left intact                                  |
| Prettier on all changed web source/fixtures     | Passed                                                                                                                                      |
| Registry full suite                             | **1,106 passed, 235 environment-gated skips, 623 subtests passed**                                                                          |
| All four docs suites with real local PostgreSQL | **50 passed, 401 subtests passed**, separately with psycopg and psycopg2                                                                    |
| Applicable Python hook equivalents              | Black, isort, flake8, pylint (10/10), Bandit, pyupgrade, whitespace/EOF/conflict checks passed                                              |
| Narrow mypy on five touched Python modules      | Passed with `--follow-imports=skip --python-executable .venv/bin/python`                                                                    |
| Broad import-following mypy                     | **Not clean:** 38 errors in 19 unmodified imported modules/type stubs; not represented as a passing whole-repo hook                         |
| Source-backed browser matrix                    | **24 combinations / 144 page visits**: Chrome, Firefox, WebKit; 1440/768/390/320px; JS on/off                                               |
| Running local API/web draft isolation           | Passed; latest v0.1, public v0.2 routes/search 404, authorized API preview 200, wrong token 404, anonymous web preview 404/no-store/noindex |

The production build uses the repo-native build command in a temporary copy to
avoid disturbing the owner’s running preview. No real model/provider execution or
package installation is introduced by this renderer milestone.

### Load-bearing test coverage

- `DocsPlatform.test.tsx`: all 86 assembled SSR documents match the compiler
  heading index, including Home/catalog generated views; every guide snippet is
  present in SSR and identical to generated Markdown. Covers duplicate, Unicode,
  punctuation and ampersand headings, source-owned copy, semantic blocks and
  invalid navigation.
- `DocsExperience.test.tsx`: all 86 routes and scaffold notices, complete legacy
  no-JS destinations, manifest-ordered previous/next, safe search text, filtered
  catalog TOC and public draft rejection.
- `get-docs.test.ts`: auth-before-fetch, token exclusion from public reads,
  concrete-edition/revision coherence, promotion/rollback cache behavior,
  constrained legacy fallback, safe bounded search and corrupted-guide rejection.
- `docs-guide-integrity.test.ts`, first-run guide tests and landing tests:
  compiler sidecar checks, exact recipe/Markdown/heading identity, active-shell
  labels, no-JS alternatives and edition-pinned Quickstart/homepage commands.
- `DocsNavigation.test.tsx`, `DocsDetailFrame.test.tsx` and
  `LegacyDocsFragment.test.tsx`: persisted native groups/storage failure,
  modal focus/close, page-top ownership and explicit mapped-fragment history.
- Registry `test_docs_platform.py`, `test_docs_editions_db.py`,
  `test_docs_live_recipes.py`, `test_docs_content.py`: source/compiler/export
  contracts, full page map, both driver integrations, staged exclusion,
  transaction/promotion/rollback consistency and historical snapshot isolation.
  New Part 2 tests hold manifest-owned navigation/entry labels and complete
  Home/catalog Markdown/search/heading exports.

### Browser evidence and limits

[Browser results](assets/m17b-part2/browser-results.json) record real shared
Header/Footer, CodeBox hydration/copy, native group navigation, sticky title,
mobile dialog heading focus/Escape, keyboard, overflow and no-JS content checks.
The fixture serves real source-backed SSR and hydrates the actual interactive
components. It substitutes the Next link boundary and does **not** claim an
end-to-end authenticated Clerk session, real Next history traversal or production
promotion. Those contracts have separate unit/Registry integration evidence.
The owner independently confirmed the authorized local preview works.

The fixture capture uses hydratable `renderToString`, preserving React text-node
boundaries; an initial `renderToStaticMarkup` capture caused a fixture-only shell
label hydration mismatch and was corrected without suppressing browser errors.
WebKit keyboard checks use Alt+Tab, matching Safari's default keyboard setting.
Viewport screenshots are retained because full-page capture can reposition native
sticky panels while resizing the capture viewport.

- [Desktop home](assets/m17b-part2/home-1440-viewport.png)
- [Mobile home](assets/m17b-part2/home-390-viewport.png)
- [Desktop guided page](assets/m17b-part2/start-try-an-agent-package-1440-viewport.png)
- [Mobile Template guide](assets/m17b-part2/start-from-a-template-390-viewport.png)
- [Desktop catalog](assets/m17b-part2/examples-1440-viewport.png)
- [Running-service isolation](assets/m17b-part2/local-isolation.json)
- [Machine summary](assets/m17b-part2/summary.json)

Reproduce from `agentpm-web` with `pnpm docs:fixtures:export` and
`pnpm test:docs:browser`; Playwright/browser installation is an external audit
prerequisite, documented in the operator note. There is no new runtime dependency.

## Acceptance and later work

Part 2 implementation and builder checks are complete. **The owner confirmed
visual acceptance on 2026-12-13, and subsequently confirmed Claude Part 2 review
passed with no remaining findings.** The owner also confirmed assistive-technology
checks passed on 2026-12-13 and subsequently confirmed all hosted CI passed.
**M17B is complete.** These acceptance statements are owner-reported; no CI
run/SHA was independently fetched.

All 80 scaffold articles still need M17C authoring and later runnable-content
verification. This milestone demonstrates renderer capabilities and representative
completed pages; it does not certify every future snippet, recording or lesson.
Real deployment smoke, public cutover and later Knowledge regeneration remain in
their planned gates. Broad import-following mypy remains a verification limitation
as noted above; no unrelated typing refactor was included.

## Review follow-up: heading completeness and Home title

Added `an authored heading index rejects trailing entries absent from the rendered
MDX` in `DocsPlatform.test.tsx`. It first compiles matching MDX/index data, then
appends a heading record without a rendered heading and requires the specific
`Incomplete docs heading index` error. Removing only that guard in an isolated
temporary source copy makes the test fail because compilation resolves; the
working implementation was not mutated or restored through Git.

Per owner feedback, the Home h1 no longer displays a hash self-link. Its compiler
ID remains intact, and other articles retain their heading links. A separate
regression test holds both behaviors. After both additions, all **33 component
docs tests** pass, along with typecheck, touched-file ESLint and Prettier. The
full-suite totals above describe the prior checkpoint; no new full-suite or
browser-matrix run is claimed for these two focused follow-ups. The owner
subsequently approved visual inspection; other acceptance gates remain as listed
above.

## Owner visual acceptance — 2026-12-13

The owner explicitly approved visual inspection. The Examples catalog currently
has one representative illustrative entry; this is renderer/platform evidence,
not a completed maintained catalog. M17C owns full example coverage, tested
revisions, prerequisites, skill/cost information and substantive guide content.
Content-specific polish can follow that authoring without introducing a separate
page renderer or reopening the approved shared shell/navigation design.

## Claude review acceptance — 2026-12-13

The owner reports no more findings from Claude and confirms review passed. The
heading-index completeness finding is closed by the fixture and isolated mutation
check above. This records owner-reported independent review, without claiming a
new CI run, separate assistive-technology signoff or public docs promotion.

## Owner assistive-technology acceptance — 2026-12-13

The owner confirms assistive-technology checks passed. Visual inspection and
independent Claude review are already approved. Hosted CI was subsequently
confirmed passed; no additional device/browser details or local automated test
run are inferred from this owner-reported acceptance. Public latest remains v0.1; M17C content and the
later publication gate are unchanged.

## Final M17B acceptance — 2026-12-13

The owner confirms all hosted CI passed. Both implementation parts, independent
review, visual acceptance and assistive-technology acceptance are complete.
No CI run/SHA or changed test totals were independently fetched. The local broad
mypy limitation remains transparently recorded above and is not reclassified as
a passing local check. M17C content authoring, later release verification and
explicit public v0.2 promotion are separately scoped and remain open. No public
docs state was changed by this closeout.
