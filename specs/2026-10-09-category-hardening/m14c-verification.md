# M14C verification, 2026-12-07

Builder implementation and bounded local verification. **M14C is complete.**
The user confirmed all follow-up CI passed after Claude re-review. The owner confirmed VoiceOver and visual acceptance
after the final follow-up; exact browser/version and individual journey details
were not supplied. Claude's
independent review passed with no remaining findings for the earlier revision
(user-confirmed 2026-12-07). There is no WCAG certification or production acceptance claim.

Read with [D23's declared criteria and method](m14c-d23-accessibility.md),
the [operator runbook](manual-tests/m14c-accessibility.md), and the machine-readable
[evidence summary](assets/m14c/summary.json). Earlier failed probes are retained;
the summary identifies the final/superseding evidence rather than treating every
artifact as a passing run.

## Delivered changes and actual defects

| Finding / criterion                                                                  | Reproduction and remedy                                                                                                                                                                                                                                                                                                                                                                                          | Evidence                                                                                                               |
| ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Muted text, placeholders and inline code fail rendered contrast; 1.4.3               | Before captures recorded 195 desktop, 171 narrow and six blog-post failing text fragments. Promote only the shared slate-500 text/placeholder slots to the existing slate-400 foreground; retain the base slate palette, kind colors and identity artwork. Remove the light-system-preference foreground override on the always-dark inline-code surface. Remove low-opacity text from phase binding qualifiers. | `before`, `before-mobile`, `before-blog`, `delivered`, `content-fixed` reports.                                        |
| Faint input boundaries/focus; 1.4.11, 2.4.7                                          | Shared Input/Textarea use a visible boundary and opaque sky focus ring. Global search's enclosing field receives the same boundary treatment. The pixel probe distinguishes actual enabled/default and focused controls from temporarily disabled search transitions.                                                                                                                                            | `states` before/remediation probe and the final state report identified in summary; screenshots retain raster samples. |
| Missing bypass, names and structure; 1.3.1, 2.4.1/6, 4.1.2                           | Add first-focusable Skip to content, named docs navigation/current-page state, status/account headings, icon-link labels and field associations. Repair Health definition-list nesting without changing evidence claims. Layout-only columns no longer masquerade as complementary landmarks nested inside main; actual navigation remains navigation.                                                           | Public and synthetic-account axe reports; keyboard reports.                                                            |
| Unmodified global slash shortcut; 2.1.4                                              | Retain Cmd/Ctrl-K and remove the global single-character shortcut that lacked a disable/remap option. Editable, hidden and composing guards remain tested with positive controls.                                                                                                                                                                                                                                | GlobalSearchClient tests; shell regression report.                                                                     |
| Code and raw declarations cannot be scrolled by keyboard; 2.1.1                      | Add tab stops to real overflow regions in shared code/Markdown/APDS and package declarations, including expanded Agent, Loop and Memory content. Code areas are named groups rather than a large collection of duplicate region landmarks. Immutable APDS and authored JSON bytes are unchanged.                                                                                                                 | Expanded 320px captures, CodeBox tests and keyboard operation probe.                                                   |
| Template's Suggested commands summary is skipped; 2.1.1, 2.4.3                       | A negative tabindex on the details host suppresses its summary in sequential navigation. Remove it; the existing navigation owner opens the disclosure and focuses its native summary, without removing that tab stop.                                                                                                                                                                                           | Intentionally red disclosure-anchor regression; passing navigation tests and browser checks.                           |
| Management overlay lacks native modality/focus handling; 2.1.2, 2.4.3, 4.1.2         | Use the established native dialog pattern, labelled by its title, with a named close control, Escape and native focus containment/return. No management action, permission or billing handler changes.                                                                                                                                                                                                           | Native-dialog keyboard journeys in three engines; ProfileModal tests. Synthetic account state is explicit.             |
| Unnamed account controls, unannounced status and copy failure; 1.3.5, 3.3.1/2, 4.1.3 | Associate labels, name membership roles and action columns, add input-purpose autocomplete, announce existing errors/success and clipboard failures. Preserve exact copy bytes and provider/account behavior. Replace nested link/button and optional div-button with native controls.                                                                                                                           | Form/profile/copy tests; 20 hydrated fixture states.                                                                   |
| Focused sticky-doc links leave viewport; 2.4.7/11                                    | Bound sticky navigation to available viewport height and allow native scrolling. A scrollbar is intentional when contents exceed that height. Keep keyboard focus visible and preserve the normal docs navigation link styling.                                                                                                                                                                                  | Initial keyboard failures versus three-engine passing journeys and final docs supplement.                              |
| Narrow/legal/enlarged-text overflow; 1.4.4/10/12                                     | Wrap long prose/code/URLs and docs navigation labels, constrain the mobile docs column, and allow account/auth action rows to wrap. Anchor hidden action-column headings to their cells; otherwise off-screen labels widened tables. Preserve intentional nested scrolling for code and true data tables.                                                                                                        | 320px keyboard/reflow, enlarged-text and spacing reports; fixture captures.                                            |
| Motion and hidden heading-link focus; 2.2.2, 2.4.7                                   | Honor reduced motion across the existing app; reveal heading anchors on keyboard focus and use existing sticky offsets for focused controls. No second history/scroll controller.                                                                                                                                                                                                                                | State/shell checks and navigation regressions.                                                                         |

Owner-authorized small amendments made during this milestone: remove the landing
hero sentence “APDS does not tie the definition to one Runner”; remove the Agent
Overview's exceptional Skill-first sort. Composition now follows the shared Tool,
Skill, Knowledge, Memory, Profile, Loop order. These are presentation changes.

## Route/state and criteria coverage

| Family / criteria                                                                       | Executed coverage                                                                                                                                                                                                                           | Boundary or remaining check                                                                                                                                                                                                                                                                                                          |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Landing, Explore, namespace; 1.4.3/11, 2.1.1, 2.4.3/7/11, 4.1.2/3                       | Real local selected public data; desktop/narrow rendered captures and keyboard traversal; search/filter activation and selected state are in the final operation probe.                                                                     | Dynamic catalog membership/counts are local observations, not frozen production data.                                                                                                                                                                                                                                                |
| Eight package kinds, all implemented tabs; 1.3.1, 1.4.3/10, 2.1.1, 2.4.3/7              | Selected-version inventory in report JSON; all Overview/Readme/Health routes, Agent Examples/Bindings, Skill Instructions, Memory Contracts/Lifecycle, Loop Phases. Expanded disclosures at 320px.                                          | Only available selected-release content is asserted; no invented unavailable manifests or runtime evidence.                                                                                                                                                                                                                          |
| APDS/category/docs/blog/legal/pricing/status; 1.1.1, 1.3.1, 1.4.1/3/10, 2.4.1/2/4/5/6/7 | Actual local content, including a discovered real blog post; keyboard, code regions, heading anchors, titles and named link/navigation checks. Inline prose links retain a non-color cue; docs navigation does not gain blanket underlines. | Editorial comprehensibility/reading order still benefits from the manual reader journey.                                                                                                                                                                                                                                             |
| Auth/account/management; 1.3.5, 2.1.2, 2.4.3/7, 3.3.1/2/3/7/8, 4.1.2/3                  | Anonymous real routes plus actual hydrated components with synthetic Clerk, router, entitlements and GET responses. Error, verification, loading, empty, disabled and modal states are named explicitly. Clipboard denial is tested.        | No real login, email, OAuth, token creation/revocation, membership change or checkout. Third-party hosted challenges/provider pages and actual authenticated screen-reader use are unverified. Existing deployed M14B smoke remains in Release Band 4.                                                                               |
| Reflow/text spacing/motion/targets; 1.4.4/10/12, 2.5.8                                  | 320 CSS pixels is the 1280px-at-400%-equivalent layout check; computed font/line heights doubled for representative text-resize probes; 1.4.12 spacing override, reduced-motion computed styles, and target geometry review.                | CSS enlargement is not native browser zoom. Owner Chrome narrow/high-zoom visual acceptance is reported; exact zoom levels and physical-device touch were not recorded. Native controls, inline prose links and sufficiently spaced smaller targets use the criterion's relevant exceptions; a 24px box rule is not applied blindly. |
| D22 navigation regression                                                               | Thirty identical landing → first Tool → Back cycles per Chrome, WebKit and Firefox; package-tab alignment, skip and native disclosure anchors; shell direct-hash clearance before/after hydration.                                          | Scripted Back does not simulate a real swipe preview. M12C Pixel/iOS acceptance remains Release Band 4; no new navigation owner introduced.                                                                                                                                                                                          |
| Screen reader and operator acceptance                                                   | Runbook prepared; owner confirmed Safari's all-items Tab setting resolves the quick Build one comparison with Chrome.                                                                                                                       | Owner accepted Feedback/copy/At a Glance speech, general reading order and Chrome narrow/high-zoom views; later profile/metadata/date speech and visual presentation are also owner-accepted. Claude review passed. AX snapshots and automated scans do not close these gates.                                                       |

The applicable-criteria inventory in D23 also covers predictable interaction,
language, consistent identification and accessible authentication. No new timed,
flashing, drag-only or media interface was introduced. Auth-provider challenges
and any future media need their own applicable checks; this audit does not certify
unvisited external pages or every possible author-supplied document.

## Verification and reproducibility

Use the commands and exact report paths in `assets/m14c/summary.json`. Audit scripts
live in `agentpm-web/scripts/check-accessibility*.mjs`; fixture bundling remains
outside app routes and uses existing installed tooling. Playwright and axe are
external audit tools, with no runtime dependency/lockfile change. Each browser
helper accepts only a loopback app URL; non-read requests are blocked or explicitly
fulfilled by the synthetic fixture. No production data was changed.

The broad public scan has 49 route/state entries at 1440 and 390px. Focused
supplements supersede the earlier blog/docs, expanded-disclosure and text-resize
findings. Do not interpret intermediate red probes as the delivered status or
silently discard them. The initial final-run timeout was an isolated server
loopback-origin mismatch; corrected runs use `127.0.0.1:3316` consistently.

Safari's default Tab preference skips some controls. WebKit full-keyboard evidence
uses Option-Tab; Chrome/Firefox use Tab. The operator confirmed the matching Safari
Advanced setting in a quick comparison. This preference is respected, not overridden.

## Risks and open acceptance

The browser checks are not wired into CI. Their ongoing regression coverage is an
explicit operator responsibility before each release band shipping web changes and
after relevant styling/interaction edits, with the builder executing the checks
and Zack owning release acceptance. Follow the [maintenance procedure](manual-tests/m14c-accessibility.md#continuing-regression-responsibility).
The main scanner produces reports rather than failing on recorded violations;
successful command exit alone is insufficient. A future CI guard requires portable
tooling, self-contained data fixtures and explicit failure/coverage assertions.

- The shared muted foreground and field boundary are deliberately more visible.
  Body-copy links, keyboard outlines and overflowing sticky navigation have small
  visual changes; owner review is still required for these global treatments.
- Native modal behavior and enlarged-text layout have real browser evidence, but
  synthetic account data cannot establish a real account's complete accessibility.
- Claude's independent review passed with no remaining findings (user-confirmed
  2026-12-07). The maintenance concern about browser checks outside CI is addressed
  by the explicit operator-run regression responsibility above.
- Zack reported Chrome mobile device-size views and large zoom values look good
  (2026-12-07); representative narrow/high-zoom visual acceptance is recorded. Exact
  zoom levels were not supplied, and no physical-device/touch or exact native
  200%/400% run is claimed. The owner accepted the first Feedback/copy/At a Glance
  speech fixes and general reading order. Later profile/metadata/date changes also
  have owner speech/visual acceptance; separate search/account-form
  journey details were not supplied.
  Hosted CI passed for the reviewed base (user-confirmed); the follow-up delta
  has passing hosted CI and Claude re-review with no new findings (user-confirmed).
- Existing Release Band 4 deployed auth and native-gesture tasks remain open.
  None of these checks establishes universal WCAG conformance or runtime safety.

## Owner VoiceOver follow-up

The owner confirmed hosted CI passed for the reviewed M14C revision, then reported
three manual VoiceOver observations: Feedback opened on Close without useful
opening context; Copy activation produced no spoken confirmation; At a Glance
navigated its three label/value pairs as six separate items. Expanded/collapsed
state feedback was reported working. The screen-reader browser/version was not
provided. Ordinary Space and VoiceOver activation (VO + Space) are different;
the retest uses the latter, without treating that distinction as proof that the
implementation was already correct.

The follow-up changes are narrowly scoped:

- Feedback keeps its existing native modal/submission behavior and labelled title,
  explicitly marks modality, and puts initial focus on its heading. Close Feedback
  is the next Tab stop. Native Escape/return remains verified.
- Shared command/Card/hash copy feedback is an initially empty, persistent polite,
  atomic live region outside the labelled button. Visual checkmarks still reset
  after 1.2 seconds, while the message remains available for a queued announcement.
  A repeated result replaces the message child within the stable live region.
  Docs code-copy feedback also remains after the button label resets. Exact copied
  bytes, icon treatment and clipboard-denial fallback text are preserved.
- At a Glance retains the same visible metrics, order, colors and spacing. Its
  accessible representation is a list with one complete phrase per actual fact,
  with the duplicated visual fragments hidden from assistive technology. The
  selected Agent exposes Direct Components: 6, Loop phases: 3 and Outcome
  transitions: 5 as three items in Chrome, WebKit and Firefox.

Regression tests first reproduced the defects (`voiceover-followup/before.log`).
The final full suite, production build, typecheck/lint and browser reports are
recorded in `assets/m14c/voiceover-followup/summary.json`. The broad rendered
matrix and three-engine keyboard/navigation matrix were rerun after the shared
primitive changes; these are programmatic/browser results, not captured speech.
The previous Claude review and CI pass apply to the earlier reviewed code.
Zack subsequently confirmed these three updates look and sound good, and general
reading order makes sense. That owner report supersedes the original pending
spoken-retest status in the historical snapshot. Exact browser/version and separate
search/account-form journey results were not supplied. Claude re-review subsequently passed with no new findings (owner-confirmed). The user subsequently confirmed all follow-up hosted CI passed; no approval is inferred from AX snapshots.

The initial-title focus follows the [WAI modal-dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).
The copy changes use a separately exposed [polite status region](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role),
avoiding reliance on semantic descendants of a labelled button or a message that
disappears while speech is queued. These patterns explain the changes; they do not
prove a particular screen reader spoke them.

## Profile dialogs, site-wide metadata and publication speech

The owner then requested heading-first focus for account dialogs and clarified
that fragmented description-list reading affects all tabs, not only Knowledge
Overview. The shared ProfileModal now focuses its heading before Close for
namespace creation/management, signing-key revocation and token creation/revocation.
Five title cases are regression-tested; native browser journeys open four actual
management components using synthetic account data. The signing-key title has unit
coverage, not a claim of an actual signer-row browser journey. Actions and
permissions are unchanged.

Shared MetadataList/MetadataPair present static facts as complete phrases;
MetadataGroup retains structured values, disclosures and links as accessible
children. Hash copy controls remain separately focusable and copy the exact full
value. This migration covers Knowledge/Memory technical details and provenance,
Memory Record Contracts' standard envelope and Lifecycle operation metadata,
Health & Security evidence/times/scan facts/APDS/Runner context, Tool runtime and
schema constraints, Skill/Profile compatibility, Loop Phases/access/failure
policies, and shared Overview evidence. Landing lifecycle and category comparison
facts use the same pairing. Data, qualifiers and visible styles are retained.
Actual data tables, raw schemas and author-supplied Markdown/APDS definitions keep
their native semantics. The only remaining owned literal description-list module,
ReleaseIntegrity, is unused (no imports/callers); no dead-code refactor is included.

The owner's later header report is handled by shared PublishedDate in both the
Agent layout and the seven-kind detail frame. It exposes one phrase such as
“Published November 21, 2026”; the visible compact date remains “Published Nov 21,
2026”. Both use the same UTC day. The exact machine timestamp remains on the
visually displayed time element, hidden from assistive technology so it cannot
replace the spoken phrase with the raw timestamp.

Evidence is in `assets/m14c/metadata-followup/summary.json` and
`profile-dialog-followup`. Before evidence shows Knowledge's separate term and
definition entries. Three-engine follow-up evidence covers 21 selected-release
routes at 1440/390/320px, including Record Contracts, Lifecycle, Phases and every
kind's Health & Security. AX snapshots and focus checks are programmatic evidence;
owner subsequently confirmed VoiceOver and visual acceptance for these changes. Publication speech has
a further focused two-layout, three-engine supplement after the final build.

The rendered contrast scanner now measures visible text even when aria-hidden for
paired speech. Its previous blanket exclusion would have missed those visual
labels/values. This expanded measurement found only decorative breadcrumb slashes
and footer/pricing middots. Raw reports retain all 136 default and 26 expanded
samples; reviewed reports retain their ratios and source-specific WCAG 1.4.3
incidental-text dispositions. Meaningful metadata text is never exempted merely
because it is aria-hidden. A focused confirmation records the actual visible
aria-hidden text measured and zero unresolved findings. All follow-up CI passed (user-confirmed); Claude re-review passed with no new findings, owner VoiceOver acceptance is recorded, and earlier review/CI acceptance is preserved
for the previously reviewed revision.

## Owner acceptance after final follow-up

Zack reported: “VoiceOver is looking good now and everything still looks good
visually.” This records owner VoiceOver/visual acceptance for the delivered
follow-up, including the metadata and header-date fixes. No exact browser/version
or additional per-route form coverage is inferred. Claude subsequently re-reviewed these
changes and passed them with no new findings (owner-confirmed). The user subsequently confirmed all follow-up hosted CI passed. Earlier review/CI passes
remain scoped to their original revision.

## Milestone closure

Owner VoiceOver/visual acceptance, Claude re-review with no findings and all hosted
CI are user-confirmed. M14C is complete. CI is recorded from the owner's report;
no new hosted-run inspection or exact CI SHA is claimed. Production deployment,
M12C native gestures, M14B live auth smoke and the declared Release Band 4
accessibility rerun remain their existing release tasks.
