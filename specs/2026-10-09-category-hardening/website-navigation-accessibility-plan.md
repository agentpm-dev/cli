# Global website navigation and accessibility additions

Owner request, 2026-11-29. These are new planned milestones, not findings that
reopen the accepted M12A/M12B scope. M12B review and all CI passed (user-confirmed 2026-11-29); neither new
milestone is implemented or verified by this planning update.

## M12C: predictable scroll and history

M12C implementation is complete; remaining native acceptance is owner-deferred to Release Band 4 after production deployment. Builder implementation and final local results are in [M12C verification](m12c-verification.md). Claude’s restoration ownership/race/first-paint review is complete (user-reported 2026-11-29). Hosted CI passed (user-confirmed). Post-production native Pixel/iOS acceptance and owner sign-off remain open. M14C remains planned.

Schedule before M13A so Explore adopts a tested navigation contract. The owner
reports inconsistent landing positions across the site, especially mobile
swipe-back, including a visible initial position followed by a corrective jump.
Reproduce that sequence before choosing an implementation.

The owner's Pixel example is specifically intermittent: following the same link
between the same pages and swiping back can restore correctly, then return far
away on the next identical attempt. Preserve this exact journey/start position
as a repeated regression. Establish before/after failure counts with denominators,
not one successful demonstration. Use at least 30 automated round trips per
available browser and 10 real native gesture round trips on each Pixel/Android
and iOS Safari test device; record the actual browser/OS versions. Declare added
counts/variants before the acceptance run based on the baseline failure rate.
Keep identical cycles, controlled timing/cache changes, and fresh/reused sessions
separate in the results. Retain every failed attempt and its arrival/settling
trace; no retry-until-green acceptance. The declared post-fix runs require zero
unexpected application-controlled restoration failures, with explicit remaining
platform limitations and unexecuted device coverage. A clean sample is evidence
of improvement, not proof that all future attempts will succeed.

| Navigation intent                                              | Intended result                                                                                                                                                                                                                                     |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Follow a link to a different page, without a fragment          | Start at the destination's top, without carrying unrelated source-page scroll.                                                                                                                                                                      |
| Open a fragment/deep link, including a fresh load              | Reveal the authored target and required disclosures; clear the global header and applicable package docks; preserve accessible focus without a second scroll.                                                                                       |
| Back/Forward, including mobile swipe-back                      | Restore the previous history entry's reading position and relevant UI state. A historic fragment does not override a later saved reading position for that entry.                                                                                   |
| Activate a package-detail tab, including the current tab       | Align the start of that tab’s content below the global header and applicable sticky identity/tab bars. A direct tab click takes precedence over a previously visited tab’s saved offset; Back/Forward still restores that entry’s reading position. |
| Change filters, pagination or package version in place         | Apply a documented, intent-specific rule; preserve existing filter/cursor/history semantics. Do not treat every URL change as a new-page reset.                                                                                                     |
| Direct Next/Previous catalog pagination | Show the start of the new results; Back/Forward still restores the entry-specific reading position. Owner-approved during M12C implementation. |
| Reload, return from another tab, or restore from browser cache | Retain the appropriate entry/anchor state without replaying a competing application scroll.                                                                                                                                                         |

Use the installed Next.js App Router and native browser restoration as the
starting point. Inventory links/router calls, native hash navigation, package
anchor effects, sticky measurements, scroll anchoring, delayed data/images/fonts
and focus-induced scrolling. Current code offers investigation leads, not a
confirmed diagnosis: shared `AppLink` delegates scrolling to Next, package detail
also schedules an anchor jump after mounting, and some filter updates explicitly
preserve scroll.

Choose ownership for each intent and document it in D22. Remove conflicting
restoration and layout shifts before adding custom storage or interception. If
custom restoration is necessary, identify entries distinctly even when their URL
is identical, bound storage/work, and leave native restored pages alone. No
blanket post-paint `scrollTo`, timeout retries, forced reload, temporary blank
page, hidden content or disabling browser cache as the solution.

First-paint behavior is part of acceptance: instrument navigation type, target,
scroll coordinates, relevant layout shifts and restoration owner; retain a
filmstrip/video across arrival and settling. Stable final `scrollY` alone does
not prove the absence of a flash. Test delayed content and a user scrolling while
content arrives; a late correction must not seize their position.

Test Chromium, Firefox and WebKit, plus real Pixel/Android and iOS Safari
swipe-back/forward journeys. Browser-owned gesture previews cannot be fully controlled by page code;
record any platform limitation separately from an application-caused second
scroll. Do not claim real-device acceptance from viewport emulation.

## M14C: site-wide contrast and accessibility

Schedule after the M13/M14 page work and before Release Band 4. Inventory every
route family and shared control, then use representative real content/states to
fix shared primitives before individual exceptions. Preserve the approved design,
kind palette, generated identities, product behavior and package evidence claims.

Cover landing; Explore and namespace catalogs; all eight kinds and their tabs;
APDS/category/docs/blog/legal/pricing; account/namespace management and sign-in
surfaces; and loading, empty, error, disabled and unavailable states. Document
third-party ownership, available test environments and untestable routes instead
of silently omitting them. Never submit production checkout/publication or modify
real account data just to complete an accessibility test.

Use applicable WCAG 2.2 A/AA criteria as the baseline. Include normal/large text,
placeholder and code readability; non-text control/state contrast; keyboard
operation, visible unobscured focus, traps and modal focus return; accessible
names, labels, errors and status announcements; semantic headings/landmarks,
images and tables; zoom/reflow, touch targets, screen-reader smoke checks and
reduced motion. Contrast must use actual rendered backgrounds, gradients/alpha
and interaction states, not a token-only pass. Color alone cannot convey meaning.
Disabled/inactive controls and other legitimate exceptions must be identified.

Automated scans supplement manual checks. Reuse M12B's tested components and
local measurement lessons, including capture geometry and focus-coverage guards,
without treating its scoped homepage result as site-wide certification. Establish
repeatable route/state coverage and regressions for actual defects; record
remaining limitations with an owner and follow-up. D23 records scope, exceptions
and fixes. Completion is an evidence-backed accessibility pass, not an unsupported
claim of universal WCAG conformance.

## Primary references

- [Next.js 15 Link scroll behavior](https://nextjs.org/docs/15/app/api-reference/components/link#scroll).
- [Browser history scroll restoration](https://developer.mozilla.org/en-US/docs/Web/API/History/scrollRestoration).
- [Page restoration and the pageshow event](https://developer.mozilla.org/en-US/docs/Web/API/Window/pageshow_event).
- [W3C WCAG 2.2 quick reference](https://www.w3.org/WAI/WCAG22/quickref/).
