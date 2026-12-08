# Release Band 4: deployment readiness

Pre-deployment work, 2026-12-08. Covers M11A–M14C, including M12C and M14C.
The API and web application checkouts were clean at preflight start. The owner
confirmed all CI passed after the final Claude re-review and VoiceOver/visual
acceptance. The audit then found one additional Agent enlarged-text overflow and
added the localized web wrap fix documented below. The user subsequently confirmed
fresh CI passed and both Registry and web were deployed to production.
This records that report; no hosted-run SHA was independently fetched.
Real-device testing is in progress. Post-deployment acceptance is tracked below;
no native-device result follows merely from deployment.

## Candidate and evidence boundary

| Repository   | Candidate                                                                                                  |
| ------------ | ---------------------------------------------------------------------------------------------------------- |
| Registry/API | `bc2f4c197eaefee0d64f5b12db26c31e8ddbac2b`                                                                 |
| Web          | `fb0585816eff88d02488abcdc166ca6a420922d7` plus the one-line wrapping fix; see `wrap-fix-source-pins.json` |

[Source pins](assets/release-band4/preflight-source-pins.json) record these
revisions, the configuration hash and production-build inputs. All 48 web files
and the API documentation file pinned by the accepted final M14C follow-up still
match. The isolated production build has identical contents for all 536 source
files, 17 public files and the dependency/build configuration checked; empty
directories do not change those inputs. The accepted build was reused for the broad matrix. The single inherited-Tool
link wrap correction is rebuilt and rechecked separately, with its final source
hash/diff retained. No API source, configuration, migration, lockfile, secret or
deployment changed. Web CI for the earlier accepted revision is not approval of
this new correction.

The [M14C final verification](assets/m14c/metadata-followup/summary.json) supplies
the accepted 1,071-test full pass, build, typecheck/lint, owner speech/visual
acceptance and independent re-review. Earlier milestone test counts are historical
snapshots, not additive results from a new run. Current browser reruns are retained
separately under [assets/release-band4](assets/release-band4/).

## Pre-deployment checklist mapping

| Release requirement                                    | Evidence / disposition                                                                                                                                                                                                                                                                                              |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Config-only feature selection                          | [M11A](m11a-verification.md), current tracked JSON and refreshed curation tests. Selection is one exact version; no React edit or namespace pin can select the hero. The historical M11A default-null statement describes that implementation snapshot.                                                             |
| Featured distinct from activity discovery; eligibility | Refreshed API curation/Card tests and [public receipts](assets/release-band4/featured-preflight.json). Feature remains owner-pinned; Trending/Newest fallback is separately labeled and does not choose it. Private/ineligible negative cases are synthetic tests, not live private-data probes.                    |
| Stage 1 relevance, facets, cursors and namespace pins  | Accepted [M13A parity](m13a-verification.md), [M13B catalog/pin checks](m13b-verification.md), owner signed-in pin/move/remove acceptance and current owner-reported CI. No ranking or pagination redesign is part of this release audit.                                                                           |
| Approved palette, hierarchy, pricing and SEO           | Existing owner/Claude acceptance for M12–M14, [M14B SEO/pricing evidence](m14b-verification.md), current rendered contrast checks and bounded canonical/robots receipts. Prices/entitlements/auth logic remain their reviewed behavior. No new all-kind visual approval is inferred from automation.                |
| One shared shell                                       | Current root layout owns Header/Footer. [Five candidate HTML reads](assets/release-band4/shell-reads.json) each expose one global header/footer/main on landing, Explore, namespace, pricing and sign-in. A namespace's content header is legitimate, not a duplicate global shell.                                 |
| M14C release-candidate rerun                           | Fresh rendered, expanded, fixture, keyboard/history, state and resize/spacing reports are summarized in [the release summary](assets/release-band4/summary.json). Inspect report contents and coverage, not only exit codes. Owner acceptance of unchanged speech/visual behavior remains the accepted M14C result. |
| Image-crawl capacity review                            | The measured M14B envelope and relevant image route/renderer/reader/probe files still match; see the source pins and capacity disposition below. No production load test.                                                                                                                                           |

## Additional enlarged-text finding

The release audit includes Agent Overview in its doubled-text supplement, beyond
M14C's earlier representative text-resize selection. It reproduced a 428px page
inside a 390px viewport: the inherited Tool name inherited AppLink's nowrap
behavior despite its existing break-words class. The raw
`text-resize/report.json` and screenshot retain this failure; normal-size layouts,
contrast and the other routes passed.

The only product correction adds `min-w-0 whitespace-normal` to that inherited
Tool link in CompositionView. It preserves its identity, destination, styles and
normal layout while allowing an enlarged name to wrap. The exact reproduction now stays at 390px; expanded after checks fit 1440/390/320px
with no axe/contrast findings. The rebuilt full suite passes 1,071 tests in 137
files; typecheck, lint (five existing warnings) and build pass. The broad rerun
comprises 166 scan/state cases and 333 keyboard/history journeys (including
30 Back cycles per engine). Four focused after cases supersede the original Agent
text-resize failure. Reports and final build/source hashes are identified in the
summary. No broad UI redesign or new
feature is included. The user subsequently confirmed fresh hosted web CI passed and both candidates
were deployed; the Registry candidate remained unchanged.

## Featured Agent configuration

The tracked [production configuration](../../../agentpm-api/config/featured-agent.json)
already selects **`@zack/devwork-copilot@0.1.10`**:

```json
{
  "schema_version": 1,
  "landing_hero": {
    "package_id": "3199cd1c-dfe1-4f08-92a9-fdebef838c86",
    "version": "0.1.10"
  }
}
```

Anonymous production GETs return this exact Agent Card and the same existing live
feature selection. That supplies public eligibility, published metadata and
current configuration evidence before this rollout; it does not establish that
the new API/web candidates were deployed. No alternative package was selected.
The ignored workstation override still selects the local fixture Agent and must
not be treated as production configuration. Production ignores that override.

After deployment, recheck:

```sh
curl -fsS https://api.agentpackagemanager.com/stats/featured-agent
```

The UUID/version must match the tracked JSON. Refresh the anonymous homepage and
check its hero, exact detail destination and copied command agree:
`agentpm install @zack/devwork-copilot@0.1.10`. Record owner selection approval and
actual deployed API/web revisions as part of the existing activation gate.

## Capacity decision and first-week observation

Retain the reviewed **30/second; 1800/minute** shared per-client public-read policy.
The [M14B measured probe](assets/m14b/crawl-final/summary.json) has 40 paced cold
requests (150ms spacing after each response), a warm 48-request burst yielding
30 successes and 18 retryable upstream-throttled PNG 503s, shared-budget exhaustion
and recovery. API-level throttling is 429; the PNG path translates unavailable
upstream reads to bounded retryable 503s. Eligibility is rechecked even on warm
or conditional images. The 1800/minute limit is policy, not a separately sustained
minute-long benchmark. The real cold burst did not observe renderer saturation;
controlled unit tests cover that bound. Local timings do not establish production
capacity or a guaranteed request rate.

Image route, renderer, public reader and probe hashes match M14B, and the API
policy has no change since that release. This is a review of still-applicable
measured evidence, not a new stress test. After deployment, Zack reviews existing
API/web logs for the first seven days: image traffic across package IDs,
429s/upstream-throttled or renderer-busy 503s, retries and latency. Record the
actual observation window. Shared crawler/proxy identities may bind first; no
traffic is insufficient evidence to tune. No User-Agent exemption, limit change
or new monitoring system is introduced.

## Deployment and post-deployment order

1. Deploy the **Registry/API first**, then confirm health and the exact featured
   selection above. Record its deployed revision. Use the tracked production
   configuration; no local override or new secret is needed for curation.
2. Deploy **web second**, record its revision and verify the anonymous landing,
   Explore, namespace, package/Card, category, pricing and docs surfaces. Verify
   public metadata/images and unavailable/private negatives without exposing
   private identity data. The local source receipts do not replace this step.
3. Perform the focused live auth smoke from the existing Release Band 4 task:
   both sign-in modes, labels/focus/validation, normal configured sign-in/out and
   return target/header, at desktop and mobile widths. No auth redesign.
4. Complete [M12C native acceptance](manual-tests/m12c-navigation.md), including
   the Pixel symptom and at least ten identical native round trips per available
   target device, tab/anchor/pagination checks and first-frame/jump observations.
   Record actual iOS Safari coverage or unavailable status. Scripted Back and
   desktop WebKit do not count as real native swipe acceptance.
5. Perform the deployed accessibility smoke already assigned in tasks: critical
   keyboard paths, representative contrast and package-tab clearance. Existing
   M14C VoiceOver acceptance is retained; new findings require affected retests.
6. Use an operator-owned GitHub README draft/preview to inspect **latest stable**
   and **exact release** Card snippets copied from the selected package page.
   Check Camo PNG rendering, dimensions/link and observed cache freshness. Record
   the preview and deployed revisions. No GitHub write or publication was made by
   this preparation; external caches are not promised to refresh immediately.
7. Start the seven-day image-path observation above. Release Band 4 remains open
   until its post-deployment tasks are satisfied or explicitly dispositioned.

All production requests in this preparation were bounded anonymous reads. No
package publication, account mutation, deployment or production load test occurred.

## Deployment report

The user confirmed fresh CI passed, Registry and web were deployed, and real-device
testing has started. The clean local checkouts are API
`bc2f4c197eaefee0d64f5b12db26c31e8ddbac2b` and web
`aa4785e431aa83c7308188a9f8f36b21e22a75f2`; the latter contains the exact reviewed
wrap-fix source hash. These are inspected local revisions, not independently
fetched Render deployment IDs. The operator performed deployment.

The bounded anonymous production smoke has separate evidence under
`assets/release-band4/production`; real auth/native gestures, GitHub/Camo preview
and first-week logs remain separate owner checks. The first production probe read
the clipboard immediately after clicking and received an empty value before async
confirmation. Its report is retained under `production-initial-probe`. The final
probe waits for hydration and the actual Copied status before reading the clipboard;
no product change was made for this probe correction.

## Anonymous production verification

[Production report](assets/release-band4/production/report.json) passes: API health,
the exact featured selection and public Card; 13 page/viewport observations over
landing, Explore, the featured namespace, Agent Overview/Health & Security, one
Tool, category, pricing and docs; three actual PNG reads for exact/latest full
Cards and the exact thumbnail. Every checked page has one global banner/footer
and fits its viewport. The exact hero destination and actual clipboard content
agree on `@zack/devwork-copilot@0.1.10`. Selected-version CreativeWork metadata also
agrees. Full images are 1200×630 and the thumbnail is 1200×1200.

Keyboard activation of Health & Security lands at 195.75px against a 196px sticky
offset on desktop and 245px against 245px on mobile. The report retains those
measurements. These are scripted browser observations; native swipe first frames
and real-device acceptance remain the owner's current work. Desktop landing and
mobile Security-route header screenshots were visually inspected; they do not
constitute a new all-page owner visual sign-off. Account/provider actions were
not attempted. All browser methods other than GET/HEAD were blocked.

The active production feature gate is now verified. Remaining Release Band 4
items are the owner real-device and live-auth checks, the combined deployed
accessibility/native smoke, GitHub/Camo preview and first-week image-path logs.
No native-device, private-account, external proxy-cache or log-observation pass is
inferred from these anonymous checks. No product changes were needed during this
post-deployment verification.

## Owner device feedback: cross-tab content links

The owner tested a Pixel and iPad and reported generally good behavior. One issue
also reproduces on desktop: selecting a tab aligns content correctly, while links
inside a tab to another tab return to page top. Exact device/browser versions and
cycle counts were not supplied; no formal native gesture threshold is inferred.

The isolated unchanged production build reproduces six cases at 1440/390px:
Agent Overview → Bindings, Knowledge Overview → Security and Memory Overview →
Record Contracts. Each plain anchor issues a main-document request and arrives at
scrollY zero, bypassing the shared tab intent. The existing navigation classifier
already handles these URLs correctly; the defect is the links bypassing it.
Evidence is under `cross-tab-before` and `cross-tab-unit-before.log`.

The correction uses the existing unstyled NavigationLink for owned same-package
cross-tab content links and header links, retaining their URL, query, fragment,
classes and text. It includes Agent bindings/evidence, shared Component evidence,
Skill instructions, Memory contracts/lifecycle/operation targets, Loop phase
contracts, Template next steps, Python-resolution overview targets and header
signature/standard-fallback links. External sources and unrelated links retain
their existing behavior. No new global click handler or scroll controller is added.
The fourteen actual-link tests failed before correction; navigation-classifier
coverage alone had missed these plain anchors. Source history/restoration logic
is unchanged. Fresh CI/deployment and owner cross-device retesting are required
for this follow-up; previous approvals remain scoped to the deployed revision.

Owner also confirmed the Auth form looks good after deployment and instructed its
acceptance item be marked off. That is recorded as owner-reported live form
acceptance; exact provider/subflow/device details were not enumerated. Card embeds
in Markdown, HTML and BBCode, using both latest and specific versions, are also
owner visually accepted (six combinations). Native navigation follow-up and
external cache/log observations remain separately scoped.

The owner separately clarified version-selection intent: primary and compact sticky
version dropdowns should retain the tab/query but start at page top. The shared
VersionToggle now passes explicit top intent in both route branches; ordinary tab
link inference stays unchanged so latest-to-resolved tab links continue to align.
Native history restoration is unchanged. The actual eight-kind/two-selector unit
cases exercise a rendered tab-content target and reproduce 16 failures before the
intent correction. The local Tool with two published versions reproduces the old
653px/1137px positions at desktop/mobile for both actual selectors; its final
browser supplement checks page-top arrival. D22, the runbook and T-WEB-13 record
the owner's revised selector policy rather than silently retaining the old rule.

Converted plain anchors explicitly disable prefetch, preserving their original
on-demand network behavior. NavigationLink retains Next's generic typed-route
contract; its runtime scroll/history logic is unchanged. Early browser probes
are retained: some used incorrect primary/compact selector IDs, some attempted
optional lifecycle links on a local Memory package declaring no operations, and
concurrent browser traffic did not complete the route matrix. These are not
passing evidence. The final paced matrix records absent lifecycle UI cases as
not evaluated; actual Memory operation-link unit fixtures cover their navigation
wiring. No package publication or database mutation was used to manufacture richer
local fixture data.

### Navigation follow-up verification

[Follow-up summary](assets/release-band4/navigation-followup-summary.json) records
1,101 passing tests in 138 files, 66 focused navigation/component tests, passing
typecheck/lint/build and five docs-content tests plus MDX compilation. Chrome,
WebKit and Firefox each pass 18 actual cross-tab/anchor cases and four actual
primary/compact version-selector cases at desktop/mobile widths. Each engine
explicitly records four unavailable Memory lifecycle cases rather than claiming
that absent UI was exercised; the real Memory operation components have unit
coverage. Converted links cause no main-document reload; destinations align
within 2px of their sticky offset. Both version selectors reach scrollY0.

The generic URL inference is deliberately retained for links that pin a latest
route to its resolved release; only explicit version-picker actions override it
with top intent. This preserves existing tab behavior and history ownership.
Fresh review, hosted CI, web redeployment and the owner's repeat device checks
remain open. The existing production deploy, auth and Card acceptance records
are preserved for their original scope. No new production deployment was performed.

### CI clean-checkout type correction

The owner supplied a hosted pre-build typecheck failure. The navigation wrapper
instantiated `typeof NextLink<RouteType>` and `<NextLink<RouteType>>`, which only
work after Next's generated typed-route declaration changes the exported Link
signature. CI intentionally runs typecheck before build, using Next's normal
non-generic forward-ref component. Earlier local checks had generated declarations
and did not cover that clean state.

A separate tracked-file copy without `.next` or tsbuildinfo reproduced the exact
error (`clean-typecheck-before.log`). The wrapper now derives ordinary NextLink
props, replaces only href with `Route<T> | UrlObject`, and renders NextLink without
runtime type arguments. No CI ordering or compiler checks are weakened. The
emitted JavaScript before/after is byte-identical.

Clean pre-build typecheck and typecheck with existing generated route declarations
pass; 66 focused regressions, lint/formatting and a fresh production build using
CI's dummy environment pass. The separate post-build typecheck runs without the
incremental cache. Reports under `assets/release-band4/link-types*` and the
clean/generated/post-build typecheck logs supersede the earlier local typecheck
claim for this newly reported CI condition. Fresh hosted CI still needs rerunning;
no new deployment or browser retest is claimed for this type-only correction.

## Navigation release acceptance

The owner confirmed review and CI passed, redeployment completed, and the reported
tab-link/version-selector issues now work on Pixel, iPad and desktop. On the
explicit intermittency follow-up, the owner confirmed at least ten identical
native swipe-back/forward round trips on each device, with no wrong positions or
visible jumps. Navigation acceptance is complete as an owner-reported result.
Exact browser/OS versions, per-cycle ledger and recordings were not supplied; no
independently captured native trace, precise hosted CI SHA or Render deployment
ID is inferred.

The clean inspected local web checkout is
`09e9acf82c8c08faaad3967f791fb8f91088604f`. Its NavigationLink source matches the
corrected type-only fingerprint. That is source agreement with the accepted fix,
not an independently fetched deployed-revision identifier. Earlier pending
review/CI/deployment/retest statements in this chronological record are superseded
by this acceptance report.

Auth form acceptance and all six Markdown/HTML/BBCode latest/specific-version
embed combinations are already recorded. Release Band 4's remaining items are
the separate GitHub/Camo-specific proxy/cache check and first-week image-path
log observation. General Markdown appearance does not supply a specific Camo
cache observation, and no production-log observation is claimed here.

## Release acceptance and monitoring handoff

The owner confirmed the GitHub/Camo check is good and will keep an eye on the
image path. Release Band 4 rollout/acceptance is complete; the first-week
image-request observation remains an ongoing owner follow-up, not a completed
seven-day measurement or a blocker to the next milestone. No cache/preview URL,
negative-probe detail or production-log result is invented from that acceptance.

M15A.1 already requires the real detail-page Markdown snippet in each scoped
republished package's README, latest by default, followed by actual GitHub/Camo
rendering, correct detail destination, public-only visibility and README-layout
verification. Those tasks remain unchecked until performed on the actual
republished example READMEs. This release's acceptance neither closes nor replaces
that later corpus-specific verification.
