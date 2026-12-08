# M13B — Namespace publisher catalogs

Builder record, 2026-12-01. Independent Claude review passed with no findings and
final owner visual acceptance is approved (user-confirmed 2026-12-01). Zack also confirmed signed-in
pinning, moving and removing works (2026-12-01). All hosted CI passed after the cross-spawn fix (user-confirmed 2026-12-01).
**M13B is complete.** This implements M13B only; M14 and Release Band 4 are not
closed by this record.

## D11 decision and design authority

The owner explicitly selected [05-namespace-catalog-final.html](assets/mocks/chatpgt-updates/05-namespace-catalog-final.html),
its embedded implementation notes, and [the accompanying handoff](assets/mocks/chatpgt-updates/05-namespace-catalog-final-design-notes.md).
The earlier shared design handoff supplies the taxonomy and Explore rules. The
mock's proposal label does not require another approval to implement the owner's
explicit request. Production typography, slate surfaces, kind tokens, generated
identities, header and footer take precedence over standalone mock styling.

One publisher showcase contains the open identity and publisher-selected pins.
A full-width divider introduces the catalog heading, scope pill and three equal
category shortcuts. The searchable catalog adopts **rows**, using the exact M13A
presentation and controls. Pins remain separately curated, never a sort boost.

Owner refinements implemented in this slice:

- After owner review, the main namespace avatar is circular (`rounded-full`),
  matching the existing Avatar primitive; the owner approved its appearance. This one-class visual refinement passed
  Prettier and diff checks; the recorded full browser captures predate it.
- The compact namespace name returns to the publisher header; no redundant
  “Publisher top” action.
- “Browse @handle’s catalog” and the mock's introductory copy precede the group
  controls; “Scoped to @handle” is a pill.
- Recent activity spans the page below the complete catalog grid.
- Desktop pinned cards share equal grid-row heights and a bottom-anchored footer.
  Move up, Move down and Remove remain available under the existing permissions.

## Reuse and scope boundaries

`ExploreCatalog` is the common filter-left/results-right shell for Explore and
namespace catalogs. `ExploreCategoryShortcuts`, `ExploreSearchClient`,
`ExploreFiltersRail`, `ExploreActiveFilters`, `SearchResultsMessage`,
`CatalogResults`, `ResultsWhenReady` and the existing cursor `Pagination` are
shared. Namespace-specific options supply its handle, hide Namespace entities,
retain its existing default sort and add publisher metadata/authorized pin actions.
`NamespaceSearchClient` is only a compatibility wrapper around the shared search
control. No second search or checkbox-state implementation was introduced.

`PackageRow` renders the same enriched package presentation for bulk catalog rows
and a compact pinned-highlight layout. A normalization helper adapts the existing
pin DTO for all eight kinds. Exact displayed versions, kind metadata and generated
identity marks are shared. Unknown pin shapes are omitted rather than guessed as
another kind. API order and pin order are preserved separately.

The compact publisher identity extracts the existing package-detail measurement
logic into `useDockedIdentity`; package detail keeps its two existing sticky
surfaces. Namespace uses only the identity surface, with no version picker/tab bar.
Its anchor offset includes the complete responsive global header and compact
identity. M12C still owns navigation and per-entry history restoration. Results
expose their canonical query state so browser traces distinguish destination
content from the previous entry's still-mounted results during traversal.

## Registry changes and compatibility

The existing activity DTO gains optional `package_id` and `kind` fields. The
activity query already selects the exact version and package ID; it now includes
kind and excludes yanked releases. The web links the exact kind/ID/version using
existing route helpers. Older activity responses remain readable without guessing
a Tool link. The historical `tool_published` wire event is unchanged.

No migration, manifest/APDS schema, SDK, search ranking/order, pin authorization,
namespace permissions, billing or global editorial configuration changed. Deploy
API before web to enable the new activity links immediately; the web tolerates
older activity responses. The CI PostgreSQL job includes the new publisher SQL
fixtures under both supported drivers.

Publishing policy now names the actual off/optional/required **author-signature
policy**, rather than asserting that releases are signed. It remains distinct
from individual release signatures, Registry attestations and verification.
Owner/Admin settings and any-kind pin controls retain their existing endpoints;
billing remains Owner-only. Unauthorized namespaces stop page loading before
pins, catalog, members or activity are requested. Public/private Registry checks
remain authoritative; client-side filtering does not enforce namespace scope.

## Verification

See [summary.json](assets/m13b/summary.json), source pins, checksums, adjacent logs
and browser reports for the exact final runs. Final results: **998 web tests**,
**1,084 Registry tests and 485 subtests** (198 unrelated opt-in skips), **54 namespace
browser cases**, and **21 shared Explore browser regressions**. All 75 final browser
cases pass. Thirty repeated detail-to-catalog Back journeys pass.
`verify-frames.mjs` scores all 33 captured destination-ready Back/pagination traces:
first and later ready frames have **zero pixels of measured drift**.

- Web: repository-native `pnpm test`, `pnpm typecheck`, `pnpm lint`, scoped
  Prettier, and `pnpm build` in an isolated copy with matching runtime source.
  The owner's port-3000 development server is preserved.
- Registry: full `.venv/bin/python -m pytest -q` with the search PostgreSQL fixture
  enabled and a dummy signing key; focused publisher/search tests also run under
  psycopg2. Other release fixtures retain their existing opt-in requirements.
- Actual PostgreSQL fixtures execute the existing any-kind pin query and new
  activity query: zero pins, all eight kinds, mixed explicit order, missing,
  yanked, pending and foreign-namespace rows. Activity retains exact release
  identity and excludes yanked/pending/old/foreign records.
- Namespace HTTP queries are compared to equivalent namespace-filtered Explore
  service queries for all four sorts, including next-page results. Opaque cursor
  byte encoding is not compared; result membership/order/counts and cursor behavior
  are. The route overwrites caller-supplied namespace scope.
- Component/API tests cover anonymous/member/Owner/Admin presentation, Owner-only
  billing, no unauthorized private-pin reads, any-kind pin mutations and limits,
  retained reorder/remove buttons, conditional chips, mixed Component selection,
  exact activity links, legacy activity and scoped empty/error recovery.
- Applicable Registry hooks run through pre-commit. Black, isort, Flake8, mypy,
  Bandit and the remaining configured hooks pass. One existing Pylint warning
  remains in the unchanged `get_pins` method: 16 local variables versus its limit
  of 15. It is documented, not suppressed. Web lint retains five existing warnings.

Browser checks use real anonymous local API/web reads. A clearly labeled synthetic
DOM layout stress uses actual shared card markup/CSS to vary description lengths
and footer controls; it is not evidence of an authenticated account or saved pins.
Automated browser Back is not a native Pixel/iOS gesture acceptance.

## Web CI dependency security follow-up

The production audit flagged the existing `cross-spawn@7.0.6` transitive dependency
under Tailwind → Sucrase → Glob → foreground-child. The [reviewed advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m)
identifies 7.1.0 as the patched 7.x minimum. The lockfile now resolves **7.1.2**,
including the existing ESLint/execa references. The diff is limited to that package's
version, integrity and references; direct dependency ranges and other resolutions
are unchanged. No override or audit-policy change is required.

A fresh isolated checkout passes frozen installation, the exact
`pnpm audit --prod --audit-level critical` gate, all **998 web tests**, typecheck,
lint (five existing warnings) and production build. The first sandboxed build could
not fetch the existing Google font; the network-enabled rerun passes. The audit
still reports 44 advisories below the configured gate: 25 high, 17 moderate, two low.
[The follow-up source pin/results](assets/m13b/dependency-security-followup.json)
and adjacent logs record this separately from the original browser snapshot. This
build also includes the previously approved circular header avatar. The user confirmed all hosted CI passed with the updated lockfile on 2026-12-01.

## Data observation and remaining acceptance

The existing local namespace identity endpoint reports `num_packages=68`, whereas
its materialized search index reports 70 matching packages (the two-count difference
is in Tools). The UI faithfully preserves those separate Stage 1 sources; this
slice does not silently repair counters or refresh/delete catalog data. Scope and
per-kind result counts are tested against their actual query. Reconcile this local
counter/index discrepancy before claiming total-counter consistency in a live
catalog. No production Registry data was queried or changed.

Independent Claude review passed with no findings; the owner also approved visual
inspection (both user-confirmed 2026-12-01). Zack subsequently confirmed signed-in pinning, moving and removing looks good
(2026-12-01). This closes the operator pin-management smoke; the role used was not
specified, and automated tests independently cover Owner/Admin permissions.
All hosted CI is now user-confirmed passed (2026-12-01); M13B is complete.
Native-device navigation and deployed smoke checks remain Release Band 4.

| Requirement | Evidence and boundary                                                                                                                                                |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| T-WEB-06    | Any-kind pins, role/visibility tests, real publisher SQL, hard-scoped HTTP parity, shared facets/sort/cursors, exact activity links and attributed publishing policy |
| S2-AC-14    | Publisher hierarchy, shared enriched rows, scoped counts and separate any-kind highlights; local counter/index discrepancy recorded above                            |
| D11         | Approved namespace mock adopted; same Explore catalog implementation with existing namespace defaults and no Agent boost                                             |
| D22 / M12C  | Shared navigation ownership and responsive sticky geometry; repeated browser Back/pagination traces; native gestures remain a release check                          |
