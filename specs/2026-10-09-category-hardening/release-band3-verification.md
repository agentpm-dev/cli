# Release Band 3 — verification and completion

**2026-11-29 UTC: Release Band 3 is complete.**
The accepted M7A–M10B work (including M8B.1), owner visual acceptance,
independent reviews and passing CI are consolidated below. The user confirmed
both API and web were deployed and verified. The deferred production after-captures
have now been taken independently with read-only anonymous Chrome.

## Pre-deployment checklist

All six checklist items in `tasks.md` have existing evidence. No additional
feature implementation or repeated all-kind visual review is needed to close
these pre-deployment items.

| Item                                                                               | Supporting evidence and coverage                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Disposition                                                                                                                |
| ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| 1. Full standard/raw manifest links and exact direct/transitive Component links    | [M8A](m8a-verification.md) covers separate complete selected-release manifest and frozen APDS links, access controls and unsupported versions. [M9A](m9a-verification.md) covers exact direct Tool v2 versus Skill-inherited Tool v1, graph visibility and unavailable/ambiguous relationships. [M10A](m10a-verification.md) preserves exact-version Source and specialized views across all eight kinds.                                                                                                                         | Complete; deployment and production verification are user-confirmed.                                                       |
| 2. Actual Loop scopes, branches and cycles                                         | [M8B](m8b-verification.md) covers branches/cycles/terminals, reachability and authored access policies. [M9A](m9a-verification.md) covers Agent phase/global scopes, separate Memory channels, denials, backtracks and terminal presentation. [M10A Loop](m10a-loop-verification.md) covers the standalone phase/transition/policy inspector. These show authored structure, not an executed or inferred linear Run.                                                                                                              | Complete.                                                                                                                  |
| 3. Universal/kind-specific Health, status, authority, visibility and version scope | [M7A inventory](m7a-health-evidence-inventory.md), [M7B](m7b-verification.md), [M8A](m8a-verification.md) and [M10B](m10b-verification.md) cover actual producers, safe shared APDS projection, Registry-attributed crypto, missing/expired trust, scan coverage, private graph suppression, exact selected identity, unavailable evidence and all eight kinds. Unsupported global checks and irrelevant kind rows are omitted; local instructions do not become observed checks.                                                 | Complete; production API/web verification is user-confirmed.                                                               |
| 4. Claude all-kind/design fidelity review                                          | [M10A](m10a-verification.md) records the per-kind mapping to approved `chatpgt-updates` HTML, embedded decisions and handoff; owner acceptance covers all kinds and Agent Bindings. [M10B](m10b-verification.md) records final Health visual acceptance, the completed independent review with no findings and current builder verification. M8B.1/M9A/M9B reviews cover the shared shell and Agent experience.                                                                                                                   | Complete using the existing independent milestone reviews, as accepted by the user; no new Claude review is asserted here. |
| 5. One global shell and recorded Band 4 adoption order                             | [D21 adoption](m8b1-d21-adoption.md#route-adoption-order) and [M8B.1](m8b1-verification.md) record one root header/footer, page canvas, section, kind, grid and command treatments. M9/M10 consume them. Band 4 uses M11A curation/M11B cards, M12A/B homepage, M13A Explore, M13B namespace and M14A/B category/pricing/SEO content.                                                                                                                                                                                             | Complete. Band 4 page bodies remain future work and must reuse the shell.                                                  |
| 6. Stage 1 search/URL/SSR/SEO and responsive/keyboard/ARIA preservation            | [M8B.1](m8b1-verification.md) and its [final browser report](assets/m8b1/owner-corrections/report.json) cover real local keyboard/search/navigation at 1440/768/390/320, URL/history/pending/IME tests and exact APDS text/83 IDs/111 links with canonical/robots retention. [M9A](m9a-verification.md) adds two-dock/focus/hash checks; [M10A](m10a-verification.md) retains specialized tabs/actions and all-kind long-command copying; [M10B](m10b-verification.md) adds exact-version Health, disclosures and narrow layouts. | Complete; production verification is user-confirmed and after-captures are retained below.                                 |

The current root layout still uses the shared Header and Footer; Header delegates
to HeaderFrame. No alternative shell is introduced by M9/M10. Current regression
sources include `GlobalSearchClient.test.tsx`, `explore-search.test.ts`,
`seo.test.ts`, `ShellReadability.test.tsx`, `PackageDetailShell.test.tsx`,
`PackagePrimitives.test.tsx`, `CompositionNavigation.test.tsx`,
`agent-inspection.test.ts`, `get-health-detail.test.ts` and
`PackageHealthDetail.test.tsx` in `agentpm-web`.

## CI and regression gate

**Step 2 is accepted from the user's explicit confirmation that CI passed for
all repositories intended for delivery.** No new runtime changes were made
during this closeout. No hosted run IDs, CI commit SHAs or job logs were fetched;
the CI result is operator-reported, not independently re-executed here.

The inspected web workflow runs `pnpm typecheck`, `pnpm lint`, the full
`pnpm test` suite, `pnpm build` and its separate dependency-audit job. The API
workflows exercise APDS parity and explicit release-contract/integration test
sets; they are not described as running every API test file.

The latest retained [M10B snapshot](assets/m10b/summary.json) supplies a fresh
**794-test / 104-file full web pass**, typecheck, lint, formatting and production
build. It also records **163 targeted API tests / 199 subtests**, **129 canonical
APDS cases**, scoped Python static checks and real-aggregator/web-fixture parity.
The broader historical API and crypto checks remain in M7B's evidence. Counts
from different milestone snapshots are not added together or called a new run.

As a read-only consistency check for this consolidation, **31 current web/API
application, test, documentation and policy files match M10B's accepted source
checksums**. Existing milestone checksums remain historical snapshots; new band
documentation does not rewrite them. This closeout changes only spec/evidence
documents, so application tests/builds were not redundantly rerun.

## Deployment and production verification

- **API deployed and verified:** confirmed by the user.
- **Web deployed and verified:** confirmed by the user after the planned API-then-web rollout.
- **Production integration acceptance:** operator-reported. This records the user's
  deployment verification; it does not invent separate independently executed
  all-kind, private signed-in, local install or Runner checks.
- **Deferred M8B.1 after-captures:** independently completed on production.

[Production report](assets/release-band3/production-after/report.json) and
[screenshots](assets/release-band3/production-after/home-1440.png) retain **12
captures**: Home, Explore (`type=tools&q=github`) and APDS at 1440/768/390, plus
three footer views. The isolated anonymous browser permitted only GET/HEAD;
three attempted POSTs were blocked. Each page had one shared header and footer,
no page-wide horizontal overflow, and expected main-page content. The production
APDS reference exposes its rule anchors. Desktop Home, narrow footer and tablet
APDS screenshots were visually inspected. These are production layout/availability
captures, not an independent rerun of every milestone's acceptance journey.

The earlier [production-before report](assets/m8b1/production-before/report.json),
[footer-before report](assets/m8b1/production-footer-before/report.json) and local
M8B.1 after-views remain historical references. The explicit production
screenshot deferral is now closed. Replay the read-only capture with:

```sh
node specs/2026-10-09-category-hardening/assets/release-band3/capture-production.mjs /private/tmp/agentpm-band3-after
```

The local `registry_keyset_unavailable` observation in M10B is not evidence of a
production failure. The earlier public key-set renewal remains recorded in M7B;
no new renewal, secret change, backfill or package publication was performed here.
The user performed deployment; Codex did not invoke deployment controls. No new
CLI/SDK feature release was required by this closeout. **There are no remaining
Release Band 3 checklist items.** M11A/B or later work was not started.
