# Release Band 4: deployment readiness

Pre-deployment work, 2026-12-08. Covers M11A–M14C, including M12C and M14C.
The API and web application checkouts were clean at preflight start. The owner
confirmed all CI passed after the final Claude re-review and VoiceOver/visual
acceptance. The audit then found one additional Agent enlarged-text overflow and
adds the localized web wrap fix documented below; fresh web CI is required for it.
This records that report; no hosted-run SHA was independently fetched.
Production deployment and the post-deployment checks below are still open.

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
feature is included. This one-line web change needs fresh hosted web CI before
shipping; the Registry candidate remains unchanged.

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
