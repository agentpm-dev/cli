# M11B builder verification — 2026-11-29

Scope: S2-AC-16 contribution, D09/D16, T-WEB-07/08/11 and public/private I9
boundaries. The user confirmed independent Claude review passed with no new
findings on 2026-11-29, after the limiter-isolation correction. The user also
confirmed all hosted CI passed on 2026-11-29. Final owner visual signoff is not
separately recorded; production deployment and external Camo checks remain pending.

## Changes and source contract

The new anonymous Registry `/tools/<uuid>/<latest-or-exact>/card` projection
joins live public namespace, published timestamp/status and withdrawal checks.
Its manifest must match the stored kind/name/exact version. Its bounded payload
contains no arbitrary asset URLs, file contents or authorized dependency graph.
Real SQL/Pydantic output is compared with `tests/fixtures/public-card.json`, which
is byte-identical to the web's M11B fixture. Tests exercise all eight stored kinds.
Latest selection reuses the existing stable SemVer resolver; exact selection
never silently follows latest. M11A's curated selection remains exact and separate.

Web validation precedes a shared serializable Card model and `PackageCardFace`.
The existing curated landing placement and Agent listing wrapper adopt it; M12A
and Explore redesign remain later work. Presence-only pills use direct authored
Component kinds, omit absent kinds, and suppress unavailable interpretation.
Signed records signature presence, standard is qualified declared/legacy, and
installs/stars explicitly identify package-wide totals. No universal runnable,
verified, safe or conformance badge is inferred.

One Node PNG route renders the same face, with controls omitted and the approved
PNG-only branding inside the bottom-right edge. Anonymous eligibility precedes
render cache and ETag handling. Bounded cache/concurrency/output, local licensed
fonts and no caller-provided asset URLs constrain render work. Public detail
sharing copies Markdown/HTML/BBCode with one image and destination; latest stable
is default and exact pinning changes both. Ordinary package OG/Twitter previews
cover all eight kinds. Private owner views do not expose a sharing control.

## Verification results

- **Web:** `pnpm test` — 850 tests across 111 files passed. `pnpm typecheck`,
  `pnpm lint` and `pnpm build` are the required native checks, with final results
  retained in [assets/m11b](assets/m11b). Lint/build retain six pre-existing unused
  symbol warnings; no new lint errors. The build uses an isolated copy so the
  operator's running local `.next` is undisturbed.
- **Registry:** scoped pytest covering Cards, featured selection, details,
  namespace/discovery, release display and docs — 215 passed, 354 subtests passed,
  six PostgreSQL-dependent release-display cases skipped locally. Hosted tests
  retain their existing PostgreSQL coverage. The release-contract CI job now
  explicitly includes `test_public_card.py`.
- **Configured Python hooks:** cached native Black, isort, flake8, mypy, pylint,
  Bandit, pyupgrade, whitespace, EOF and conflict-marker executables cover all
  three touched Python files; exact commands/results in `python-checks.json`.
  The pre-commit launcher is unavailable locally; these are its configured
  equivalent hook subset permitted by repo guidance.
- **Actual rasterizer:** nine real Next ImageResponse tests generate Agent and
  all seven other kinds, unsupported-purpose glyph fallbacks and an extreme
  identity/command. All outbound fetches are rejected. PNG dimensions/signature
  and bounded output are asserted; actual normal/long/template images were
  visually inspected. No image-generation dependency was added.
- **Browser:** real local Next/Registry checks at 320, 390, 768 and 1440 pixels;
  no page overflow in cards or expanded sharing, 24 exact clipboard comparisons
  across three wrappers/two selectors/four widths. Actual card navigation has
  no fragment/root focus halo. Anonymous isolated Chrome blocks all non-read
  network methods. Retained [report](assets/m11b/browser/report.json) and captures.
- **Manifest:** real CLI `agentpm lint` accepted the declared synthetic Agent
  fixture at standalone scope. No schema edits or execution claims follow from
  this check; the development-schema override and absent editor `$schema` warned.
- **Regression:** a new real-SQL test changes star rows and install buckets
  without refreshing discovery, so the public count changes immediately and
  weekly buckets are not double-counted. A rate-limiter integration test freezes
  its clock to avoid a sliding-window boundary masking the 31st-request limit;
  the review correction below replaces singleton initialization/reset with a test-owned limiter.

## Evidence and design

The approved `assets/mocks/chatpgt-updates/01-landing-approved.html`, its embedded
notes and the adjacent handoff define the Card structure. Existing kind tokens
and generated identities remain authoritative. The [D09/D16 decision](m11b-d16-card-decision.md)
records the choice before implementation, measured prototype and final tradeoffs.
See [prototype](assets/m11b/prototype.png), [long-name image](assets/m11b/long-identity.png),
[web card](assets/m11b/browser/web-card-1440.png) and [mobile sharing](assets/m11b/browser/sharing-mobile.png).
These fixtures are synthetic/local evidence, not production featured selections.
The source checksum snapshot and summary delimit the final delivered tree.

## Risks and acceptance still pending

1. Independent Claude review passed with no new findings (user-confirmed
   2026-11-29). All hosted CI passed (user-confirmed 2026-11-29). Final owner
   visual signoff is not separately recorded; the CI confirmation does not
   imply production deployment or completion of release-band checks.
2. A live GitHub/Camo preview is not performed; Release Band 4 tracks it explicitly.
   Origin revalidation cannot force an external proxy to refresh or revoke
   previously public pixels. A loaded preview does not poll the Registry.
3. Local measured render costs are not a deployed load test. M14B retains crawler
   capacity/metadata checks. API must deploy before web for the new projection;
   absent projection suppresses card data instead of substituting a package.
4. PNG text has an explicit glyph/length budget, and extreme commands reduce image
   density. The interactive card/detail retain complete authored text and copying.
5. The actual local browser journey is anonymous; owner/private isolation is
   exercised through SQL/HTTP/React/route tests, not an external authenticated
   account or production visibility change.

No CLI/SDK contract, schema, package publication, production configuration,
featured production choice, homepage hero or Explore redesign is changed here.

## Review correction: test isolation and deployment-check ownership

The independent review found an order-dependent failure outside the originally
scoped 215-test run. Reproduced `test_analytics.py` before `test_public_card.py`:
the shared limiter remained disabled/unbound and the 31st request passed; resetting
its missing storage also errored. The original scoped pass did not establish
full-suite isolation.

`test_public_card.py` now creates its own memory-backed Limiter, and uses
`dataclasses.replace` to bind the actual production `public_read` policy to that
extension during route registration. This preserves the policy rather than
duplicating a 30-request test-only policy. The process-wide singleton is never
initialized, disabled or reset by the test. The frozen sliding-window clock and
429/service-call-count assertions are retained. No production code changed.

- Card suite alone: **9 passed**, 17 subtests.
- Analytics then Card, and Card then analytics: **64 passed**, 17 subtests each.
- Full local API suite: **1052 passed**, **205 skipped**, **426 subtests passed**.
  These skips retain the suite's configured environment/external-service gates;
  this does not claim hosted PostgreSQL/service verification.
- An isolated in-memory mutation removing only the Card `public_read` decorator
  fails on `200 != 429`, confirming the guard remains load-bearing. The source
  file is never changed by this probe.
- All configured Python checks pass on the changed test file; see
  `assets/m11b/rate-limit-python-checks.json`. Before/after ordering, full-suite
  and mutation logs are retained alongside it.

At the owner's request, the unchecked live GitHub/Camo item now appears only in
Release Band 4, with a non-checkbox reference from M11B. It remains pending until
deployment and does not hold M11B's local implementation checklist open.
