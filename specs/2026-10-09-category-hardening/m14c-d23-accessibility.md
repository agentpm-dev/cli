# D23: M14C accessibility scope and audit method

Pre-remediation plan, 2026-12-07. M14C only; no redesign, new auth capability,
contract change or universal WCAG-conformance claim. Preserve the D21 shell,
kind colors/generated identities and D22 navigation ownership.

Applicable WCAG 2.2 A/AA criteria: 1.1.1 alternatives; 1.3.1/2/5 semantics,
reading order/input purpose; 1.4.1/3/4/10/11/12/13 color, rendered contrast,
text resizing/reflow/spacing and hover/focus content; 2.1.1/2/4 keyboard/traps/single-character shortcuts;
2.2.2 motion; 2.4.1/2/3/4/5/6/7/11 bypass, titles/order/purpose/headings,
visible unobscured focus; 2.5.3/7/8 names, dragging alternatives/target size;
3.1.1 language; 3.2.1/2/3/4 predictable behavior; 3.3.1/2/3/7/8 errors,
labels, redundant entry/accessible authentication; 4.1.2/3 name/role/value/status.
[W3C reference](https://www.w3.org/WAI/WCAG22/quickref/).
No media, flashes, timing tasks or drag-only controls are assumed present;
record encountered exceptions and third-party boundaries separately.

Inventory: landing; mixed/filtered/empty Explore; namespace catalog; all eight
kinds and every implemented tab; APDS, category, docs index/detail, blog index/post,
privacy, terms, pricing, status, sign-in/sign-up, activation, account management;
shared header/search/footer, buttons/inputs/selects, code/copy and scroll areas,
disclosures/tabs, evidence rows, tables, dialogs and loading/error/unavailable states.
Public local app checks use real selected artifacts. Authenticated/absent states
use actual components with explicit fixture boundaries; they are not real sessions.

Capture baseline before fixes. Use existing Playwright/CDP and native test patterns;
axe is an external audit tool, not an app dependency. Record text/placeholder/code
foreground and alpha over sampled rendered background pixels, including gradients.
4.5:1 normal text; 3:1 large text (24px, or 18.667px bold) and applicable essential
control/state indicators. Record inactive-control/logo exceptions; generated marks
are identity artwork, not status signals. Check hover/focus/selection in addition
to initial state. Automation does not close manual screen-reader acceptance.

Repeat route/state checks at desktop/narrow widths, 320px reflow/400%-equivalent,
200% text sizing and reduced motion. Keyboard-only journeys cover route families,
code scrolling, disclosures, dialogs/Escape/return and search/filter/pagination.
Recheck D22 anchors/tabs and repeated Back/Forward after any focus/layout fix.
Name actual browser versions and real versus simulated account state. Manual
VoiceOver/Safari or NVDA/Firefox journeys require a usable operator environment;
missing execution remains open with Zack as acceptance owner. Existing deployed
M14B auth and M12C native-gesture checks stay in Release Band 4; M14C manual
screen-reader/keyboard acceptance is not automatically deferred by those decisions.

Findings, actual fixes, evidence and limitations will be recorded in
`m14c-verification.md`; the route/state inventory is retained under `assets/m14c`.

## Execution disposition

The builder's [verification and criteria/state matrix](m14c-verification.md) now
records the actual defects, changes, browser/fixture boundaries and superseding
evidence. Shared-token changes affect text and placeholders, not the underlying
slate palette, kind assignments or generated identity artwork. Real pixel probes
cover essential field boundaries and focus; inactive controls are recorded as
exceptions rather than presented as passing enabled controls.

Claude's independent review passed with no remaining findings (user-confirmed
2026-12-07). Chrome narrow-layout/high-zoom visual acceptance is user-confirmed;
exact zoom levels and physical-device touch were not reported. The owner accepted
Feedback initial context, copy announcements and paired At a Glance reading.
Later profile-dialog, cross-tab metadata and publication-speech changes have owner
VoiceOver/visual acceptance; Claude re-review passed with no new findings; all follow-up hosted CI passed (user-confirmed). M14C is complete; existing
Release Band 4 deployment checks remain open. Separate search/account-form
journey details were not supplied. The owner confirmed CI passed for the
previously reviewed code. Zack's quick Safari Tab-setting confirmation is retained
with its limited scope. No WCAG certification or automatic Release Band 4 deferral
is made. The [runbook](manual-tests/m14c-accessibility.md) is the operator's next step.

### Owner follow-up disposition

Zack accepted the Feedback opening, copy announcements and paired At a Glance
speech fixes, with useful reading order. The subsequent authorized follow-up
extends heading-first focus to account dialogs and complete fact phrases to owned
compact metadata throughout package tabs, including Record Contracts and Health &
Security. Header publication dates use a complete phrase with the month in words.
The owner subsequently accepted VoiceOver and the visual presentation for those
later changes. Claude re-review passed with no new findings (owner-confirmed); all follow-up hosted CI passed (user-confirmed). M14C is complete; existing
Release Band 4 deployment checks remain open.
Visible aria-hidden metadata remains subject to rendered contrast measurements;
only inspected decorative separators receive the incidental-text exception.
See the new follow-up section in verification for scope and evidence.
