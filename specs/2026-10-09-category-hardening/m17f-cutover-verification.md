# M17F public cutover and performance follow-up

December 22 local / December 23 UTC, 2026.

The owner explicitly approved and executed promotion of v0.2. The command
returned `changed: true` for the exact reviewed digest:

```text
b0992a2103aa0afb1071dc356aeef5120741bf6f69f129083550e97e1585be3e
```

Public `latest`, navigation and all 85 anonymous API page bodies/headings/guide
IRs match that edition. This is a completed promotion, not completed public
acceptance. During rendered-page checks, the owner reported severe slowness,
high Web/Registry bandwidth and database utilization reaching 100%. Broad
verification was stopped; process absence was confirmed. The sweep likely
amplified load, but the owner observed slowness before it. No exact production
load attribution or successful recovery is claimed.

## Verified defect and fix

The ORM eagerly selected the **4,600,602-byte edition JSON** when only version,
visibility or digest metadata was required. Alias resolution could fetch that
snapshot repeatedly even on cache hits. Sidebar construction also selected all
page MDX and heading bodies just to assemble navigation labels.

The Registry fix defers the existing JSON column until content/publication code
actually uses it and limits sidebar queries to metadata. It preserves the
shared transaction lock and visibility/digest checks before cache lookup. There
is no schema migration, source rewrite, cache authorization bypass, timeout
increase or new cache infrastructure.

A real PostgreSQL regression captures SELECT statements after identity-map
clearing. Five metadata/cache cases fail on the old implementation. After the
fix, all pass without selecting snapshot/page-body columns; cached response
bytes remain identical. The complete docs suite passes **173 tests and 607
subtests, no skips**; every configured Python pre-commit hook passes.

The three observed guide HTML responses returned 404 after approximately
12.46/8.15/8.19 seconds. Web uses an eight-second upstream timeout and renders
unavailable reads as not-found. These observations are consistent with the
reported backend pressure; they are not proof of the complete infrastructure
root cause. Chrome rendered Home, then failed on the Try response. No complete
cross-browser, mobile or post-cutover acceptance is claimed from that run.

## Direct website entry points

The owner also observed the legacy “This documentation has moved” screen from
landing links. Active landing/About/Explore/footer/status/package guidance and
legacy-guide fallback links now use canonical new slugs under `/docs/latest`,
including mapped meaningful fragments. Historical migration URLs still work.

The Web full suite passes **1,296 tests in 157 files**; typecheck, scoped ESLint,
Prettier and the production build pass. Existing unused-symbol build warnings
outside changed files remain. A regression verifies that active literal website
docs links name a canonical compiled page and a valid fragment. Legacy fragment
redirect tests remain unchanged.

## Deployment and remaining checks

1. Review/push and deploy the Registry fix, then the Web direct-link fix. Neither
   has been deployed by the builder. No further promotion, CLI/SDK release,
   Knowledge publication or source freeze is needed.
2. Start with a few sequential page checks and owner DB/latency observations.
   Do not repeat the broad production sweep while capacity is uncertain.
3. After recovery, finish bounded deployed latest/concrete/historical links,
   fragment redirects, search/version selector, sitemap/robots, Examples README
   links, responsive/keyboard/account-state and relevant assistive checks.
4. Record independent/owner release acceptance and the hosted-runner allocation
   disposition before final Stage 2 closure. Earlier approved evidence remains
   linked in the [acceptance matrix](m17f-acceptance-matrix.md).

The public source digest and immutable Knowledge package are unchanged.
Private Registry receipts: `operations/assets/m17f/docs-promotion-approval.json`,
`deployed-after-promotion.json`, `deployed-docs-browser.json`,
`website-link-cutover.json` and `docs-cutover-followups.json`. Interrupted results
are retained as failures/incomplete evidence rather than overwritten as success.

## Owner redeployment and bounded recovery passed

The owner redeployed Registry and Web and reports much faster documentation,
correct landing-link destinations and a database CPU peak around 28%, near
their normal range. These are owner observations, not independent DB telemetry.

A deliberately bounded check made **13 public reads sequentially**, with
1.5-second spacing and no browser prefetch or parallel requests. All returned
200; the slowest took **1.020 seconds including response transfer** from this
client. The delivered landing HTML uses canonical Try/Build/Template links, and
all three guides render directly with the correct h1 and canonical. Historical
v0.1 and all three Examples README targets work. Latest/search resolve v0.2 at
the unchanged digest. Robots declares the sitemap; the sitemap includes all
**85 canonical v0.2 pages and 58 v0.1 URLs**, excluding latest and preview URLs.

Receipt: Registry `operations/assets/m17f/docs-recovery-sequential.json`. The
follow-up deployment and initial recovery gate are complete. Prior incident and
interrupted results are retained. This is not a load test, a fresh full-corpus
browser/AT pass or final Stage 2 signoff. Remaining interaction/account-state/
accessibility, incoming-fragment acceptance and final release dispositions stay
explicitly open until completed or accepted under a named scope.

## Subsequent DB-load concern — acceptance remains open

After the sequential checks, the owner reported a further DB CPU spike to
approximately **80% during those requests**. This supersedes interpreting the
earlier 28% observation as sufficient performance acceptance. All 13 functional
responses and measured client latencies remain valid; they do not establish
acceptable database capacity. Further production probes are paused.

A cold response still explicitly accesses the complete snapshot; the deployed
fix removed unnecessary metadata/cache-hit payload reads. Cold-cache cost is a
local investigation candidate, not a confirmed explanation of the observed
spike. Exact attribution requires query/request measurements. Final database
performance and Stage 2 acceptance remain open.

A subsequent **local-only profile** made 12 reads against an isolated PostgreSQL
fixture. Metadata and warm-cache requests select no snapshot. Cold navigation
and page construction select it once and take about 46–47 ms locally, versus
about 3 ms warm. The profile is recorded in Registry
`operations/assets/m17f/local-docs-read-profile.json`. These timings do not
measure production DB CPU, explain the 80% spike or justify a new speculative
optimization. Query/request correlation or an owner-accepted operating envelope
is still needed before closing database performance acceptance. No further
production requests were made.

## Database allocation context

The owner subsequently confirms the Render database is allocated **0.1 CPU and
256 MB RAM**. That materially changes interpretation of the isolated 80% peak:
it is a capacity observation on a small instance, not by itself evidence of a
remaining defect or an automatic release blocker. Current successful response
timings and the owner’s improved interactive experience remain valid. No
production metric denominator, sustained capacity guarantee or further product
change is inferred. Ordinary-usage monitoring should correlate sustained high
CPU with latency, errors and memory pressure. Final owner release acceptance
remains separate; no additional production requests were made.

## Current closeout scope

The owner chooses to keep the 0.1 CPU/256 MB database and monitor normal usage.
The isolated peak is retained as a nonblocking capacity observation, without a
load-tested guarantee or additional upgrade/optimization requirement. No more
production probes are implied.

Reconciled stale release-band rollups for M17A architecture, M17B platform,
M17C learning/reference content, M17D READMEs and the completed Examples link
cutover. These are not new implementation tasks. Actual remaining work is:

1. Finish or explicitly disposition bounded deployed interaction/account-state/
   accessibility and remaining incoming-fragment acceptance, reusing accepted
   source/browser evidence where appropriate.
2. Confirm CI and independent review for the final read-path/link follow-up;
   resolve or explicitly accept the unexecuted Python ARM hosted-runner
   allocation. Identical reviewed-source PR CI and local ARM checks remain
   separate supporting evidence, not a fabricated main-job pass.
3. Reconcile final Stage 1/2 release evidence, named deferrals and Developer/
   future-learning handoffs, then record final owner/independent signoff and
   close M17F/Release Band 6/Stage 2.

The CLI/SDK releases, public v0.2 promotion, status versions/dates, published
Knowledge and clean retrieval are already complete. No additional publication
is planned unless review finds a source change that actually requires it.

## Final targeted interactions and evidence reconciliation complete

The owner confirms independent review and CI for the final read-path/link fixes
passed and defers the Python runner investigation until after closeout. The
Render resize to 0.5 CPU/1 GB completed before the last live session; the owner
subsequently reports ordinary docs/site browsing CPU staying around 3%.

Six live interaction cases pass across eight paced document requests. Version
switching and the legacy fragment pass after waiting for client hydration;
initial harness timing failures remain recorded. The fresh local matrix passes
12 combinations / 72 visits in Chrome/WebKit/Firefox at desktop/320px with and
without JS; all external requests are blocked. The catalog browser assertion
now waits for its show-all route and visible cards before reading the DOM. This
five-line script correction is test-only and requires no product deployment.

The 29 fresh source tests cover all 85 SSR pages, all no-JS migration
fallbacks, navigation/modal behavior and shared-shell account-state composition.
All 30 incoming source instances / 20 unique hrefs reconcile with the frozen
published headings. The private Registry final-interaction receipt preserves
exact scopes, failed harness attempts, resumed successes and carried prior
manual/device/VoiceOver/auth evidence. No full production sweep or new manual
AT/OAuth run is claimed.

The [final package](m17f-final-signoff.md) and [matrix](m17f-acceptance-matrix.md)
are ready for final owner Stage 2 signoff. Named follow-ups are in the
[separate handoff](stage2-follow-on-handoff.md), not silently marked passed.

## Final Stage 2 owner approval recorded

The owner approves the complete final signoff package with “My approval is
passed.” (December 22 local / December 23 UTC, 2026). M17F, Release Band 6 and
Stage 2 are complete. The final acceptance matrix, exact published edition and
Knowledge identities, review/CI and bounded interaction evidence are retained.
Named follow-ups remain separate; this record adds no new test, deployment or
publication result. Receipt: private Registry
`operations/assets/m17f/final-owner-stage2-approval.json`.
