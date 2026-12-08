# M13A — Explore discovery and shared package rows

Builder handoff, 2026-11-30. Independent Claude review passed with no findings
(user-confirmed, including item 42). Final owner visual acceptance is approved
(user-confirmed). All hosted CI passed after the Registry driver fix
(user-confirmed). **M13A is complete.** This record does not close M13B or Release Band 4.

## Delivered scope and decisions

The design reference is [02-explore-approved.html](assets/mocks/chatpgt-updates/02-explore-approved.html),
its embedded comments and scripts, and [the design handoff](assets/mocks/chatpgt-updates/AgentPM_Stage2_Web_Design_Decisions_Handoff.md#5-explore--approved-decisions-and-rationale).
The older `explore-rows.html`, two-column card alternative and `-layered` shell are
historical references. The existing shared header, canvas, panels, typography,
kind tokens, package identities and footer are retained.

**D11:** no-query Explore is a live, paginated package discovery list. The three
equal Agent Packages / Components / Templates shortcuts select the existing kind
filters. Components maps to the six existing kinds; Namespaces remains separately
searchable. There is no Featured gallery, editorial rank or Agent-first boost.
Landing Agent/Component/Template browse URLs enter these same states; exact release
links remain exact. Namespace catalog redesign and adoption of the shared row are M13B.

Automatic discovery requests Stage 1 Trending. When fewer than six eligible matching
packages have recent installs, its default becomes the existing **Newest** order.
The fallback policy is held in the cursor until query/filter/sort/viewer identity
changes. Explicitly selecting Trending always uses the existing Trending order,
even with low activity. Queries default to Relevance. Namespace browsing defaults
to Newest. Namespace catalogs retain their prior server default, independent of
Explore. No new relevance or popularity formula was introduced.

Owner clarifications implemented during this slice:

- Remove the extra “Components are installable on their own” sentence from the
  Explore lede; retain the approved “independently reusable Components” wording.
- Remove the low-activity explanatory line. Do not add a Recently published sort
  option: select Newest for the automatic fallback and retain explicit Trending.
- Match the mock's shaded, neutral group marks. Generated package identities remain
  separate; Template presentation uses its emerald token rather than random kind tints.
- Disclosure chevrons rotate with their actual open state.
- On mobile, the search field and sort selector occupy separate full-width rows.
- Retain kind-specific URL filters when switching kinds. Their chips appear only
  while the corresponding kind-specific filter section is available. Shared filter
  chips remain visible. Clearing/changing a chip preserves the remaining URL state.
- Correct the inherited Namespace suppression: Template and other kind-specific
  facets affect only their named kind, including in a mixed package/Namespace
  result list. Shared package metadata filters (license/signature/recency) retain
  their prior package-only meaning. This is an explicit owner-reported eligibility
  correction, not a relevance-weight change.
- Clear submitted global-header search text on route changes, including returning
  to Home or Pricing. Explore retains its own URL/query field. Desktop and mobile
  continue to share the same header search provider.

Full-width rows share one implementation for all eight package kinds and a separate
Namespace case. They use exact selected-release links, generated marks, kind rails,
right-aligned metrics and publication dates, two description lines at `sm` and above,
three below, and real authored kind metadata. Unknown/missing optional metadata is
omitted. Long names wrap within the row. Signed is an advanced filter, not a repeated
row badge. Rows and loading placeholders use the same density. Direct facet/chip/group
changes mark the retained catalog busy; counts are hidden and filter inputs are
disabled until replacement results signal readiness. Browser traversal ownership
remains with M12C.

Agent rows show actual direct declarations and Loop presence; the search payload
cannot establish a resolved Loop phase count. Loop arrows appear only for a validated
linear path through authored transitions; branched/cyclic declarations retain phase
chips without inventing a linear workflow. Summaries are bounded and full detail
remains available through the exact release link.

The optional **used-by** relationship was considered and deferred: it requires a
visibility-safe reverse-dependency API. Guessing it from one result page would be
incomplete. Components remain independently reusable artifacts.

## Backend, migration and compatibility

`agentpm-api/app/migrations/V1.108__Index_Search_Manifest_Facets.sql` adds an immutable
facet extractor and GIN expression index, plus an index for existing Trending fields.
It preserves the existing materialized search view and its refresh/index contract.
Facet predicates retain Stage 1 within-facet OR, Agent-includes AND, and kind-specific
applicability. An exclusive kind removes its redundant OR arm so the selective GIN
predicate is available to the planner. Broad matches may legitimately choose a scan.

Real PostgreSQL tests cover every facet family, absent/malformed historical metadata,
public/authorized-private visibility, empty catalogs, Namespaces, scoped fallback,
explicit Trending, cursor round trips and stale-cursor identity changes. The actual
Pyway runner installs V1.108 in a disposable schema and preserves the search-view OID.
The delivered full predicate uses the GIN index on a 50,000-row selective fixture;
[the raw plan](assets/m13a/query-plan.json) records rows and timing, without treating
synthetic latency as a production SLA.

The global search endpoint accepts an additive `discovery=true` request hint only for
its automatic no-query default. It is carried as `_discovery` in existing cursor
filter identity. An optional `discovery_mode` response field records that policy.
Explicit sorts and text-query ranking keep their existing meanings. No persisted
kind, APDS schema, package manifest, lockfile, CLI or SDK contract was changed.

**Local development incident:** the owner applied V1.108 before a later comments-only
edit. Its original CRC32 `95A58ACF` exactly matches the earlier comments; SQL/function
and both installed indexes were unchanged. Only that local development history row
was updated to `953CEDE9`; no migration rerun or application-data change occurred.
The restarted local search endpoint returned HTTP 200. V1.108 is now frozen; further
functional changes require another migration. No production database was accessed.

Deploy the API/migration before the web. The new index consumes storage and build
work; use the normal migration window and monitor query/refresh costs on production
catalog sizes. Namespace pins, publish/install, signatures and featured config are
unchanged.

## Verification and acceptance mapping

Final local results: **963 web tests**; **1,079 API tests**, 198 unrelated opt-in
skips and 465 passing subtests; **137 final browser cases**, including 90 repeated
Back journeys across all three groups and all three engines. Typecheck, web lint
(with five existing warnings), production build and formatting pass.

See [assets/m13a/summary.json](assets/m13a/summary.json) for final counts, exact source
pins and artifact checksums, and adjacent logs for exit statuses. Commands use the
API's dummy signing key and an isolated PostgreSQL database; real credentials are
not included in evidence.

- `pnpm test`, `pnpm typecheck`, `pnpm lint`, native Prettier and isolated `pnpm build`.
- API `.venv/bin/python -m pytest -q` with `AGENTPM_SEARCH_TEST_DATABASE_URI` enabling
  real PostgreSQL search fixtures, plus the repository's applicable pre-commit hooks.
- The complete old/new search comparison runs 36 identical PostgreSQL query/filter/
  sort cases, including next/back cursors, and confirms all ten ranking SQL templates
  are unchanged. [Recorded results](assets/m13a/stage1-parity.json).
- [Actual browser harness](assets/m13a/browser.mjs): real local production build,
  Chrome/Firefox/WebKit, four responsive widths, actual landing links, query/sort,
  filtering/disclosures, retained chips, header reset, empty results and repeated
  entry-specific Back/pagination first-paint traces. These are read-only anonymous
  checks, not real-device swipe or signed-in browser acceptance.

The named historical Tools were also checked through anonymous public Registry
search GETs: `@zack/native-release-check@0.1.0` and
`@zack/release-check-5f7d58034c75@0.1.1` both omit actions and environment metadata.
[The bounded record](assets/m13a/historical-tool-checks.json) captures those real
examples; missing-field row behavior is covered by local tests. These supplemental
public reads made no production writes.

The full API hook run still reports existing Pylint findings and eight low-confidence
Bandit SQL-composition findings in the search module/old search tests. Baseline runs
reproduce them. Black, isort, Flake8 and mypy pass; the new PostgreSQL/Pyway test file
passes every configured hook. Web lint retains five pre-existing warnings. No finding
is silently suppressed or called a passing full-hook run.

| Requirement | Evidence and boundary                                                                                                                                                           |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| T-WEB-03    | Old/new query and cursor parity; unchanged ranking SQL; no Featured endpoint or dependency popularity introduced                                                                |
| T-WEB-04    | Real no-query/group entry, scoped automatic Newest fallback and explicit Trending; stable opaque cursor/history behavior; empty/error/loading and private-role PostgreSQL cases |
| T-WEB-05    | Shared rows for eight kinds; separately searchable Namespaces; neutral equal group shortcuts, scoped counts, responsive descriptions, exact links and real metadata             |
| S2-AC-14    | Explore contribution implemented; namespace catalog completion belongs to M13B                                                                                                  |
| S2-AC-15    | Existing editorial configuration remains separate from measured discovery; M11A owns selection                                                                                  |
| D11         | Live cross-kind rows and real filters, with the owner's sort/copy/chip clarifications above                                                                                     |
| D22 / M12C  | Intent-aware new query/group navigation, filter preservation and results-start pagination; entry-specific Back traces retained. Native Pixel/iOS checks remain Release Band 4   |

## Independent review

The user confirmed Claude’s complete review passed with no findings. For item 42,
Claude independently checked Stage 1 parity structurally: ORDER BY clauses and the
ranking expression are unchanged; unselected facets preserve result membership;
Agent-includes retains AND and other facets retain OR with kind scoping; no kind
term introduces an Agent-first boost; and the new B-tree index follows Stage 1’s
existing Trending order. The regression that ranks Tool identity above an Agent
and filters private results also holds this behavior. This is user-reported
independent review evidence, separate from the builder’s recorded parity runs.

## Registry CI driver follow-up

CI exposed a PostgreSQL parameter-typing failure with psycopg 3. The original
local PostgreSQL runs used psycopg2, whose client-side binding masked untyped NULL
parameters. Reproducing with psycopg 3 failed before the fix. Nullable namespace,
recency, package-kind and pagination guards now cast the parameter to its expected
SQL type at the NULL check. No ORDER BY or rank function changed, and V1.108 remains
frozen. The downstream aborted-transaction errors were consequences of the initial
SQL failure.

A real PostgreSQL regression covers package, Namespace and mixed first/next/back
pages for all four sorts, plus switching nullable filters to concrete values. Both
drivers pass the affected set: **93 tests and 80 subtests each**. The complete suite
with psycopg 3 and the search fixture enabled passes **1,079 tests and 465 subtests**;
198 unrelated opt-in tests remain skipped. CI now also runs the Explore fixture
with psycopg2. Applicable hooks were rerun: formatting, Flake8 and mypy pass; the
previously recorded Pylint/Bandit findings remain.

One broader probe enabled unrelated release-migration fixtures against the search
database name. Their explicit database-name safety guard correctly refused setup
(194 errors); this is retained in `logs/psycopg3-full.log`, not counted as a passing
run. The corrected full-suite command leaves those unrelated fixtures opt-in.

[Follow-up source pins and results](assets/m13a/ci-driver-followup.json) identify the
four changed API files. Original builder source pins and browser reports remain
historical evidence; the UI is unchanged by this follow-up. Claude’s recorded
approval predates this fix. The user subsequently confirmed all hosted CI passed.

## Still open

- Production migration/deployment and native-device release smoke checks at Release
  Band 4. Prior M12C native-device deferral is unchanged.
- M13B namespace catalog work and other future milestones are not implemented or
  marked complete here.
