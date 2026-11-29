# M11A — owner-controlled featured Agent selection

Builder verification: 2026-11-29. Implementation and local checks pass.
The user confirmed Claude review passed with no remaining findings on 2026-11-29.
The user confirmed all hosted CI passed on 2026-11-29. Owner acceptance is not
separately recorded. This is not a production deployment record.

## Delivered behavior and boundaries

D10 selects a small checked-in Registry configuration, compared with an editorial
table, namespace pins and Trending in [the decision record](m11a-d10-curation.md).
`agentpm-api/config/featured-agent.json` holds one `landing_hero` reference, with a
package UUID and exact SemVer, or null. The committed default is null. Zack has not
been asked to choose a permanent showcase release for this implementation.

The additive `GET /stats/featured-agent` route resolves only that reference:

- Live root kind, namespace visibility, published status, publication timestamp,
  yank state and exact version are checked before exposing metadata. A search-index
  entry is required; stale public index data cannot override a private namespace.
- The read is anonymous regardless of caller credentials. Empty, invalid,
  inaccessible, missing, deleted, unindexed and withdrawn selections expose the
  same empty payload; there is no replacement from latest, Trending or pins.
- Selected description, manifest, license and publication time come from the exact
  version. Existing index counters are explicitly package-wide snapshots.
- API responses and the web read use no-store. Database failure yields an empty
  HTTP 503; malformed config/metadata logs an operator warning without the reference.
- The landing section consumes this source, marks it curated, and binds its detail
  link and install command to the exact same release. Unavailable selections have
  honest empty copy and Browse navigation, with no made-up package command.

The initial UI uses the existing landing Agent section. M11B owns the reusable
full-fidelity Card; M12 owns its final placement in the approved hero. The
`chatpgt-updates/01-landing-approved.html`, embedded notes and design handoff remain
the destination references, not a reason to implement those milestones early.
Explore, ranking, namespace pin controls and other placements were not changed.

No migration, dependency, write endpoint, new CMS, agent.json schema, CLI/SDK
contract, signing/trust meaning or production record changed. Existing releases
need no backfill. Legacy Agent manifests are not upgraded or certified by curation.

## Acceptance and test mapping

| Requirement                               | Evidence                                                                                                                                                                                                                                                                                                                        |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S2-AC-15 / D10: owner editing without JSX | API tests edit real temporary configuration, switch both UUID and exact version, restore prior selection; [operator guide](../../../agentpm-api/operations/featured-agent.md) describes config review/deploy/removal/rollback. The guide lives in the sibling private API repo.                                                 |
| T-WEB-02: deterministic exact release     | Production SQL runs against synthetic tables containing two candidates and multiple versions. Ranking, installs and publication dates are changed without selecting another release. Publisher-pin isolation is an architectural assessment, not an end-to-end pin-update assertion. Prerelease/build identifiers remain exact. |
| I9: visibility and no substitution        | Sixteen SQL mutations cover private/unlisted/missing namespace, wrong kind, deleted root/version, draft, status-yanked, timestamp-yanked, unpublished, unindexed, stale-private index, malformed manifest/description and invalid counters. Exact missing version returns empty with another eligible candidate available.      |
| Anonymous route/cache contract            | Actual Flask route is exercised with and without an owner-like bearer header and adversarial query parameters. Public-to-private changes immediately return empty/no-store; no private title or reference appears. Database failure is empty/503.                                                                               |
| T-WEB-03: source separation               | Existing Trending/search/namespace tests pass; landing test supplies a different Trending leader but displays the curated exact release. No Explore or search source code changed. Site metadata tests remain green; no selected private OG metadata is introduced.                                                             |
| Shared source contract                    | API golden JSON is generated through the actual SQL/service/Pydantic serializer and asserted in its suite; it matches the web fixture as JSON. The web validates placement, UUIDs, SemVer, manifest identity, counters and timestamps before rendering.                                                                         |
| Malformed/unavailable                     | Empty/missing/oversized/bad JSON config, unknown config version, invalid UUID and non-exact versions; web bad placement/kind/identity/version/counters/slug, invalid JSON, transport and HTTP failures all return empty.                                                                                                        |
| Responsive and copy                       | [Browser report](assets/m11a/browser/report.json): selected/empty/long-name states at 320/390/768/1440; 12 checks, zero page overflows, eight exact clipboard comparisons. Screenshots include mobile and desktop selected views.                                                                                               |

The actual synthetic happy-path manifest was also linted with the existing CLI:
`target/debug/agentpm lint /private/tmp/m11a-fixture-agent.json` exited 0,
APDS standalone conformant, Runner not evaluated. The optional editor `$schema`
warning is not a conformance failure. Deliberately broken negative fixtures are
not represented as valid packages.

## Commands and results

Executed from each named repository, with no production requests or installs:

| Command                                                                                                                                                                                                                                                                                                          | Result                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| API: `REGISTRY_PRIVATE_KEY_B64=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= .venv/bin/python -m pytest tests/test_featured_agent.py tests/test_stats_helpers.py tests/test_sitemap.py tests/test_namespace_helpers.py tests/test_namespace_routes.py tests/test_search_helpers.py tests/test_docs_content.py -q` | Exit 0; **163 passed, 312 subtests passed, 6 skipped**. [Log](assets/m11a/api-tests.log). The key is the public synthetic test value.                                                                                                                                                                                                                                                         |
| Web: `pnpm test`                                                                                                                                                                                                                                                                                                 | Exit 0; **812 passed / 106 files**. [Log](assets/m11a/web-tests.log). Replaced three obsolete tests that asserted automatic Trending selection and placeholder Harness commands with curated-source coverage.                                                                                                                                                                                 |
| Web: `pnpm typecheck`                                                                                                                                                                                                                                                                                            | Exit 0. [Log](assets/m11a/web-typecheck.log).                                                                                                                                                                                                                                                                                                                                                 |
| Web: `pnpm lint`                                                                                                                                                                                                                                                                                                 | Exit 0; six pre-existing warnings outside changed source. [Log](assets/m11a/web-lint.log).                                                                                                                                                                                                                                                                                                    |
| Web: `pnpm exec prettier --check` on the eight changed/new production, fixture and test files                                                                                                                                                                                                                    | Exit 0. Native formatter was run first; preview JS/TSX/HTML also formatted with Prettier.                                                                                                                                                                                                                                                                                                     |
| Web: `pnpm build`                                                                                                                                                                                                                                                                                                | Exit 0; optimized compilation, type/lint checks, 31 static pages and build traces completed. Executed in `/private/tmp/m10a-memory-build-q6wyuf24/agentpm-web` after syncing current `src`, package and lock files, to preserve the operator's live `.next` development session. Existing lint/Browserslist/Next plugin notices remain.                                                       |
| API: scoped equivalents of every applicable `.pre-commit-config.yaml` hook                                                                                                                                                                                                                                       | All exit 0: Black, isort, flake8, mypy, pylint, Bandit, pyupgrade, whitespace, EOF and conflict checks. Actual executable paths/arguments/results are in [python-checks.json](assets/m11a/python-checks.json). `pre-commit` is absent from the repo environment, so the installed cached hook entrypoints were used; mypy used the existing scoped silent-import/ignore-missing-imports mode. |
| Browser: `node specs/2026-10-09-category-hardening/assets/m11a/preview/browser.mjs /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m11a/browser`                                                                                                                     | Exit 0; 12 checks / eight exact copies. Isolated local Chrome, actual section/CSS, explicit synthetic DTO/router adapter, no installs or production data.                                                                                                                                                                                                                                     |

Six pre-existing PostgreSQL-only search/sitemap tests require
`AGENTPM_SEARCH_TEST_DATABASE_URI` and were not run locally. All new M11A tests run
without skips, executing the new SQL on SQLite. This does not claim PostgreSQL
integration coverage or full Registry startup/migration execution. The hosted
contract workflow now explicitly runs the featured/discovery regression tests.

## Operational risks and remaining gates

- Updating the selection requires an API deployment. That is the deliberate D10
  tradeoff for avoiding new editorial persistence and write authorization.
- The index may briefly suppress a newly public/unindexed item; package-wide
  counters can lag their rollup refresh. Neither causes substitution. An already
  open browser remains a snapshot until refreshed.
- One uncached read/query per landing request is intentional so withdrawal and
  visibility changes take precedence over cached editorial metadata.
- The production configuration is intentionally empty. A permanent release choice
  and deployed smoke check belong to the owner/release workflow, not this task.
- Claude review passed with no remaining findings, as user-confirmed on 2026-11-29.
  All hosted CI passed, as user-confirmed on 2026-11-29. Owner acceptance is not
  separately recorded; production selection/activation remains in Release Band 4.
  M11B/M12 visual deliverables are not unmet M11A acceptance criteria.

[Source checksums](assets/m11a/source-checksums.json) bind this local handoff to its
implementation and tests. Older milestone snapshots are historical and were not
rewritten for M11A.

## Local override follow-up — owner requested

Added a gitignored `agentpm-api/config/featured-agent.local.json` with the owner's
requested exact local release. The tracked production selection remains unchanged.
Only `LocalConfig` honors the workstation file; base/development/production
configurations ignore valid, invalid and null overrides even when debug/testing
flags or environment strings suggest local mode. Missing local files use tracked
data; invalid/null overrides remain empty. Edits are read per request.

Tests exercise the actual configuration classes, source precedence, hot edits,
clearing/removal and the existing SQL eligibility gates. The full scoped Registry
command listed above was rerun: **166 passed, 324 subtests passed, six existing
PostgreSQL checks skipped**, exit 0. See [follow-up test log](assets/m11a/local-override-api-tests.log).
All ten applicable scoped hook equivalents passed, including the newly touched
`app/config.py`: [results](assets/m11a/local-override-python-checks.json).
`git check-ignore -v config/featured-agent.local.json` confirms the precise ignore
rule. An HTTP GET of the running local API returned 200 with the requested exact
Agent UUID/version; no production endpoint was called. The local selection is
intentionally excluded from tracked source checksums and shared fixtures.

The API [operator guide](../../../agentpm-api/operations/featured-agent.md) and
getting-started docs explain local previewing. Web code is unchanged by this
follow-up; the previous full web/build/browser evidence still applies.

## Publication timestamp SQL guard — review follow-up

The NULL timestamp fixture already exercised safe empty output, but DTO validation
masked removal of the SQL clause. A focused test now asserts that DTO validation
is never reached for the published-status row whose `published_ts` is NULL.
A runtime-only mutation removing `v.published_ts IS NOT NULL` causes that exact
test to fail: [mutation result](assets/m11a/publication-timestamp-mutation.json).
No production behavior changed. The focused suite passes 12 tests / 37 subtests;
the broader Registry replay passes **167 tests / 324 subtests**, with the same six
existing PostgreSQL skips: [log](assets/m11a/publication-timestamp-api-tests.log).
All applicable scoped hook equivalents pass for the edited test file:
[results](assets/m11a/publication-timestamp-python-checks.json).

## Publisher-pin separation — evidence qualification

The configuration edit/selection workflow is directly tested. The separate claim
that namespace publishers cannot control the global hero is supported by source
inspection: `NamespacesService.replace_pins` writes `namespace_pinned_tools`, while
`FeaturedService` reads deployment-owned configuration and does not consume those
pins. The existing namespace suite tests publisher controls separately; no M11A
test invokes the real publisher pin-update endpoint and then asserts the global
hero selection. That cross-surface behavior is **architecturally established,
not integration-tested**. The checked task item must be read with that distinction.

Removed the misleading dummy `namespace_pins` table and the publisher-pin phrase
from the combined ranking test's name. The dummy table was not the actual
publisher storage, so it did not establish that claim. No runtime behavior changed.

The edited featured suite passes **12 tests / 37 subtests**. All applicable scoped
hook equivalents pass: [results](assets/m11a/pins-evidence-python-checks.json).
