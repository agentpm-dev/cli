# M12C — navigation implementation and verification

Builder record, 2026-11-29. M12C only. **M12C is complete: implementation, local verification, independent restoration review and hosted CI have passed.** The owner approved carrying unexecuted native-device acceptance into Release Band 4 after production deployment. S2-AC-23’s final native/release acceptance remains open; those checks are not waived or claimed as performed.

## What changed

Shared internal links and the existing router actions now declare scroll intent:
new page, preserve position, explicit anchor, tab/article start or catalog results
start. One handler applies explicit positioning at the destination layout commit.
The package frame no longer schedules an unconditional mount/path hash jump.
Tab selection, including the current tab, aligns content below all sticky bars;
reactivating the current tab adds no history entry. Short tabs retain a normal
minimum reading area so they can align instead of clamping at the document end.

Known same-document history entries use a bounded 80-entry in-memory position
mirror. Prefer the public Navigation API key; older browsers receive only an
opaque ID merged into existing history state. A temporarily unavailable modern
entry is left unknown, without writing fallback history during a transition.
Only a known eligible same-document traversal receives per-event scroll/focus
ownership; Next still renders the route. Global automatic restoration, unknown
entries, reloads and persisted browser-cache documents remain native.

Explicit anchors open containing disclosures, focus without a separate scroll,
then align once. A small trusted head script exposes hard-load disclosure geometry
without scrolling/focusing. Late explicit-target observers disconnect after
success/navigation or user input after arrival. Docs offsets use the shared header
height rather than a fixed mobile-sized margin.

The owner clarified that direct **Next/Previous should show the beginning of the
new results**. Shared Explore/namespace pagination preserves opaque cursors,
filters, queries and push history while requesting that intent. Back restores
the old reading position. Explore keeps its result subtree in layout under the
loading overlay, and reserves its count-summary footprint; removing those areas
caused clamping and a measured 104px post-pagination shift. Stale results/counts
are inert/hidden from assistive technology during loading. No ranking, filter,
cursor, API, schema, SDK or billing contracts changed.

See [D22 and the scroll-owner inventory](m12c-d22-navigation.md) for the diagnosis,
ownership bounds and documented tradeoffs. Future M13/M14 adoption and Release
Band 4 deployment checks remain assigned in `tasks.md`.

## Reproduction and retained failures

The owner's exact production route pair and source landmark are in
[the predeclared plan](assets/m12c/plan.json): homepage Trending Tools →
summarize-text v0.1.11 `#t` → native Pixel swipe-back returned to homepage top.
The local M12A homepage uses a different discovery layout. Its actual first Tool
Card is an equivalent journey, not the exact old production layout or a native
gesture reproduction.

- Baseline: 30 identical local discovery → Tool → scripted Back cycles in each
  browser. All 90 forward arrivals were partway down the destination rather than
  at top. Final Back coordinates matched; that did not establish first-paint or
  native Pixel reliability.
- Intermediate frame checks: Firefox returned first at 2612px, then at the expected
  5683px, in all 30 attempts. Final-coordinate-only checks would have passed.
- The wider matrix caught a Chromium commit-before-popstate race overwriting a
  saved position, followed by native replay of the historic fragment. The public
  destination key plus per-event scroll ownership fixes the measured ordering.
- Actual bottom pagination buttons exposed pending-result collapse and the count
  summary's 104px disappearance/reappearance. These are distinct from cursor
  correctness and are covered by the results-start/Back browser checks.
- Earlier production-build cold-query checks also retained intermittent pending
  navigation. Diagnostics confirmed the key event and completed 200 RSC response;
  the query/cursor-specific Suspense boundary change then passed all six
  predeclared cold attempts (two fresh sessions per browser). Do not discard
  earlier attempts or claim an input timing diagnosis from a later success.
  The final matrix and any remaining finding are reported in `assets/m12c/summary.json`.

Raw videos are retained locally under each run's `video/`; the gitignored bytes
are pinned by [the recording index](assets/m12c/recording-index.json). JSON frame/event traces, failed-attempt
screenshots and logs remain beside them. No cookies, authorization headers,
environment files or private form payloads are recorded.

## Verification

Final local outcome: **920 native web tests pass; all 120 repeated round trips
pass; 107 route-matrix cases pass with zero application failures and one
independently reproduced WebKit platform limitation.** [Machine-readable summary](assets/m12c/summary.json)
and [retained run index](assets/m12c/run-index.json). Post-production native/operator acceptance remains open; hosted CI passed (user-confirmed).

The source-pinned isolated production build uses the installed Next 15.5.28 and
the project's unchanged dependencies. The owner's dev server and `.next` remain
independent. `assets/m12c/build.json` records its ID and production-source parity;
`source-checksums.json` pins the changed web source/tests.

| Check                                                                                                          | Evidence                                                                     |
| -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Native web suite — 920 tests / 119 files                                                                       | [Test log](assets/m12c/review-guards/web-tests.log)                          |
| Typecheck                                                                                                      | [Log](assets/m12c/review-guards/typecheck.log)                               |
| Lint — no errors, five existing unrelated warnings                                                             | [Log](assets/m12c/web-lint.log)                                              |
| Repo-native formatter on touched source                                                                        | [Log](assets/m12c/web-format.log)                                            |
| Production build                                                                                               | [Log](assets/m12c/web-build.log), [build/source pin](assets/m12c/build.json) |
| Docs content — five tests, 187 subtests                                                                        | [Log](assets/m12c/docs-tests.log)                                            |
| Predeclared 30 identical round trips per browser                                                               | [Final frame/event results](assets/m12c/acceptance-identical/report.json)    |
| Five fresh sessions × two cycles per browser                                                                   | [Fresh-session results](assets/m12c/acceptance-fresh/report.json)            |
| Actual all-kind tabs at 390/768/1440; anchors/docs/reload/namespace/search/cursors/version/full-document cases | [Final matrix](assets/m12c/verified-matrix/report.json)                      |

The automated browsers use installed Chrome through Playwright's Chromium driver,
Firefox and WebKit, with their actual versions in the reports. WebKit is not
real-device iOS Safari. Requests are guarded against application/account writes;
no Registry publications, paid operations, deployment or production app probes
are part of these checks. Tooling is temporary outside the repos; no Playwright
dependency or new router was added to the application.

Unit/component regressions cover all eight kind classifiers, explicit link
ownership/cancellation, query/cursor/tab/version intents, active-tab history,
disclosures/missing/malformed targets, late-content cancellation, per-entry
positions (including identical URLs), pre-popstate commits, bounds/cleanup,
unknown/persisted fallback, opaque older-browser state, and stable pending result
geometry. Browser frame traces supplement these tests; neither replaces native
gesture acceptance.

## Open acceptance and risks

- Run at least ten unchanged native gesture round trips on the real Pixel and
  ten on real iOS Safari, with actual versions, attempt/failure counts and screen
  recordings. The exact original production layout versus local equivalent must
  remain distinguishable. [Native runbook](manual-tests/m12c-navigation.md).
- Native canceled/interactive gestures and browser-owned previews require real
  device evaluation. Per-event interception eligibility can differ from scripted
  Back. A clean automated sample is not universal proof.
- Older browsers without the public Navigation API retain native fallback and
  the bounded mirror; historic-fragment timing is not claimed equivalent to the
  three installed browsers. Evicted/unknown entries intentionally remain native.
- Record actual persisted-document coverage from the matrix; a synthetic
  `pageshow` unit test does not establish bfcache acceptance. Verify real signed-in
  account forms, tab refocus and nested scrollers without submitting mutations.
- Post-production owner acceptance is pending. All M12C hosted CI passed (user-confirmed). Claude’s restoration ownership, race-condition and first-paint review is complete (user-reported 2026-11-29).
  M13/M14 and site-wide accessibility remain outside this implementation.

## WebKit reload disposition

Installed WebKit 27.2 reloads an anchor page at zero even with M12C handlers
omitted, and also on a script-free HTML page served locally. Installed Chrome
preserves that control position. See [script-free control](assets/m12c/diagnostics/static-reload.jsonl)
and [handler-disabled comparison](assets/m12c/diagnostics/native-hash-reload.jsonl).
The matrix records this as a **known platform limitation**, not a passing reload
check. Classification requires the same browser version and reproduced zero
position in the independent script-free control; other failures remain failures.

Do not force an old hash on every reload to hide this result: a user may have
scrolled elsewhere after opening it. Real iOS Safari reload/gesture acceptance
and operator disposition remain open. Full-document scripted Back checks passed
but reported `pageshow.persisted = false` in these runs, so actual persisted
bfcache behavior remains a native-device check.

The filter check permits only physical document clamping. The small actual Tools
catalog reduces a 900px viewport's maximum scroll to 307px, so preserving a prior
350px offset means 307px, with no application scroll. This is distinguished from
an unexpected correction rather than padded with artificial whitespace.

An unrelated concurrent edit in `agentpm-api/app/tools/application/public_card.py`
was left untouched and is excluded from M12C's code/test/source-pin ownership.

## Review follow-up — direct guard coverage

Added two focused history-position regressions without changing runtime code:

- A replacement changes a known entry's URL while retaining its key. A later
  traversal advertises the new URL while the recorded href is stale; interception
  must remain with the browser despite every other interception condition matching.
- During a same-URL traversal, switch to the destination entry key and dispatch a
  scroll before popstate. The pending capture guard must preserve that entry's
  original 200px reading position instead of recording the intermediate 1000px.

[Isolated mutation results](assets/m12c/review-guards/mutations.json) prove each
assertion exercises its named guard: removing only the URL equality guard fails
only the first new test; removing only `waiting ||` fails only the second. The
unmodified module passes all 13 tests. Workspace runtime source was never mutated.

The full suite now passes **920 tests / 119 files**, with typecheck, scoped lint
and formatting clean. [Follow-up summary](assets/m12c/review-guards/summary.json).
The original build/source manifest and 120-trip browser snapshot remain unchanged;
that manifest includes the earlier 918-test snapshot. The follow-up pins the new
test bytes separately and confirms that all production sources still match the
original build. Post-production native acceptance remains open; Claude’s restoration review and hosted CI are complete.

## Independent restoration review — complete

User-reported 2026-11-29: Claude completed the review half of item 22. Ownership
is correctly bounded, the two documented race conditions have correct fixes, and
first-paint behavior is supported by the layout-effect construction and retained
traces. This records that review scope, not a native-device test result.

Zack’s original Pixel verification remains open. The other unexecuted native
checks and owner acceptance remain open. Hosted CI passed (user-confirmed).

## Owner-directed rollout sequence

The owner confirmed that real-device verification must wait until production.
Proceed with M12C hosted CI first, then production deployment and native-device
acceptance. This is an explicit post-deployment Release Band 4 gate, not a
prerequisite that prevents the deployment needed to perform it. No native result
is waived or marked passed; final native/owner sign-off remains open. Deployment
and CI outcomes are not recorded until the owner reports them.

## Subsequent API CI correction

The owner’s CI run exposed an indentation regression in the previously excluded
`public_card.py` edit. On the owner’s failure report, restored the `standard`
assignment to its declaration block, outside the Agent-only dependency block.
This restores declared standards for all eight kinds and avoids uninitialized
locals for an undeclared legacy Agent. Existing tests reproduce both failure
paths; no new Card behavior, schema or API contract was added.

[API CI repair evidence](assets/m12c/api-ci-repair/summary.json): all nine Card
tests and 17 subtests pass; the matching CI group passes 177 tests and 162
subtests, with five existing skips. Formatting, lint/security hooks and scoped
mypy pass. The full mypy hook still reports two assignment errors in untouched
`search.py`, reproduced identically against the pre-repair HEAD source. A missing
Bandit tooling dependency was repaired only in its temporary hook environment;
application dependencies are unchanged. The owner subsequently confirmed that all hosted CI, including the repair rerun, passed.

## Hosted CI — passed

The owner confirmed all CI now passes after the API Card projection repair.
Implementation, local checks, independent restoration review and hosted CI are
complete. Production deployment has not been reported; the deferred real-device
checks and final owner acceptance remain open. This is not a native-device pass. M12C implementation is complete under the owner-approved Release Band 4 deferral below.

## Milestone completion and Release Band 4 transfer

M12C is marked complete for implementation, local verification, independent
restoration review and hosted CI. The owner confirmed the remaining checks will
be resumed at Release Band 4 after production deployment. The exact Pixel
journey and repeated native gestures, iOS Safari/reload disposition, persisted
bfcache and signed-in form/refocus checks remain on that release checklist.
No native pass or final S2-AC-23 release acceptance is inferred from milestone
completion.
