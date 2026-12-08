# D22 — navigation scroll ownership

Decision recorded before application changes, 2026-11-29. M12C only.

The installed Next 15.5.28 layout router chooses a visible page element rather
than universally resetting the document. In this application's nested package
layouts that can be the tab content below the shared hero. The existing package
frame separately schedules a hash jump after mounting/path changes, without
distinguishing a fresh anchor request from a restored history entry.

The actual local baseline retains 30 homepage-discovery → Tool → Back cycles in
each of Chromium, Firefox and WebKit. All 90 forward arrivals are partway down the
detail page; scripted Back ends at the source reading position in those runs.
These are not the owner's native Pixel gestures and do not reproduce their
intermittent return-to-top. The exact reported production URLs/start position are
recorded in `assets/m12c/plan.json`; native acceptance remains required.

Keep native browser/Next history entries, saved positions and browser-cache
restoration. The initial final-coordinate evidence did not justify custom storage or a
router replacement. Frame-level results below refine that initial choice;
global manual scroll restoration and interception of framework-private fields remain
unnecessary. Introduce one bounded scroll-intent handler for explicit
application navigation, with Next's automatic scroll disabled for those actions.
Apply top/tab/anchor positioning in layout commits, before paint, and remove the
package frame's unconditional mount/path hash jump. History and persisted-page
returns never replay an old anchor or take focus.

New pages start at top. Direct package-tab selections align
the tab-content start; repeated active-tab activation does not add history. Explicit
package-version selection starts at page top while retaining tab/query (owner
clarification, 2026-12-08). VersionToggle supplies explicit top intent; default
URL inference still permits tab links that canonicalize latest to a resolved
release. This distinction is tested through the real version selector. Same
page filters preserve position; direct Next/Previous selections align the new
catalog results, while explicit new global/Explore
searches start at top. Docs-version navigation aligns the article. Explicit
fragments reveal their target, focus without scrolling, then scroll once below
the existing sticky offsets. A trusted early fragment-disclosure bootstrap lets
native hard-load hash navigation see visible target geometry before hydration;
it does not add a second scroll.

Only an explicit pending target may observe late content. Cancel it on subsequent
navigation or user interaction after arrival; disconnect after success. No
timeout retries, perpetual observers, hidden content or loading-height hacks.
Tests must preserve the distinction between final coordinates, first destination
paint, scripted Back and real native mobile gestures. If repeated runs expose a
native restore race, reconsider this decision with the failing traces rather
than adding speculative global storage now.

## Amendment after frame-level verification

The first implementation fixed forward positions, but all 30 Firefox returns
first painted at 2612px before ending at the expected 5683px. WebKit also exposed
a transient return failure. Thus final-coordinate checks alone would have
incorrectly passed this milestone. These application-equivalent traces justify
a bounded pre-paint history-position mirror, not a replacement router.

Keep at most 80 in-memory records keyed by the browser's public Navigation API
entry key. All three installed test browsers support that API. Older browsers
use only an opaque, unique namespaced ID in their existing history state, with
framework fields preserved. Records hold URL and window coordinates, not page
HTML or private API payloads; no session/local storage or telemetry is added.

Capture the outgoing reading position before explicit navigation or native
traversal. On a known in-document history return, restore it in the destination
layout commit before paint, preventing the short outgoing page from clamping
the first restored frame. Never take focus or replay the old fragment. Leave
`history.scrollRestoration` enabled; unknown/evicted entries, reloads and
persisted browser-cache documents retain native behavior. Same-URL entries have
different keys. Tests cover eviction, old hashes, source movement and the
older-browser opaque-state fallback. Native Pixel/iOS acceptance remains open.

## Amendment after historic-fragment verification

The broader matrix found a Chromium ordering race not exercised by the plain
homepage round trip: a React layout commit can precede `popstate`. Reading the
public NavigateEvent destination key before that commit preserves the entry's
650px reading position instead of recording the outgoing page's 0px. A second
browser-native fragment replay then moved it to the old 2549px anchor even after
the correct application restore. Both traces are retained in the variant results.

For a **known, interceptable, same-document history traversal only**, request
`NavigateEvent.intercept({scroll: 'manual', focusReset: 'manual'})`. This selects
scroll/focus ownership for that one navigation; no navigation handler, route
renderer, fetch, transition delay or new history entry is added. Next still
renders the route. Global `history.scrollRestoration` remains automatic. Unknown
or evicted entries, full-document returns, reloads and persisted pages are never
intercepted. Older browsers lacking this API use the bounded pre-paint mirror and
native fallback; their historic-fragment timing is not claimed equivalent to the
three installed browsers. Native gesture interception eligibility remains a real
device acceptance item.

The public [NavigateEvent options](https://developer.mozilla.org/en-US/docs/Web/API/NavigateEvent/intercept)
provide scroll/focus controls independently of a route handler. The D22 decision
is based on retained local browser traces, not a presumed explanation of the
owner's original Pixel return-to-top report.

## Catalog pagination clarification

The owner confirmed during implementation that direct Next/Previous should show
the start of the new results rather than leave a mobile reader at the bottom.
The shared Pagination control keeps its opaque cursors, query/filter parameters
and push-history contract, but requests `results` scroll intent. Explore and
namespace catalogs supply one stable target below the global header; Back still
restores the old entry's reading position instead of repeating the button intent.

Explore previously removed the entire old results subtree from layout while
showing a shorter nine-card skeleton. That can clamp a bottom-of-catalog position
before the new result page commits. Keep the existing result geometry in flow
and overlay its loading treatment, with the stale subtree inert/hidden from
assistive technology. This preserves real layout, not an artificial blank page
or timed height retry. A separate visually hidden result heading receives focus
without outlining the entire catalog.

## Scroll-owner inventory

| Owner                                                    | M12C disposition                                                                                                                                                                               |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared internal AppLink / Next Link                      | One intent request; Next automatic scrolling disabled for that action. Modified/new-tab/download/external semantics remain with the link/browser.                                              |
| Global/Explore searches, version pickers, billing anchor | Thin companion to the existing router action; preserve push/replace, parameters and authorization. Filters and namespace searches keep their existing explicit preserve-scroll calls.          |
| Shared Pagination                                        | Results-start intent on direct Next/Previous; opaque cursor and push semantics unchanged; entry-specific Back/Forward.                                                                         |
| Browser/Next history                                     | Automatic global restoration retained. Bounded public entry-key mirror; scroll-only interception for a known eligible same-document return. Full-document/persisted/unknown cases stay native. |
| PackageDetailFrame                                       | Remove unconditional mount/path hash effect; keep sticky geometry measurement and normal minimum tab reading area.                                                                             |
| Explicit hash + focus                                    | Reveal containing disclosures; prevent focus scrolling, then one target scroll using shared sticky offsets. Initial bootstrap opens geometry only; history never replays the hash.             |
| Header/docs/package geometry                             | Existing header/identity/tab variables and responsive SSR fallbacks; docs anchors use the measured global header instead of a mobile-only constant.                                            |
| Delayed catalog layout                                   | Existing result subtree stays in flow under an inert loading overlay, preventing collapse before route commit. No page hiding, timed restoration loop, or forced reload.                       |
| Late explicit target                                     | One bounded observer while destination content is pending; disconnect on success, navigation, hidden/pagehide and user interaction after arrival. No permanent observer.                       |

Search controls remain disabled during their existing pending state; nested code
scroll containers, text fields, cursor parsing, server/private access and SDK/API
contracts are outside the restoration mirror. Real signed-in form and persisted
native-document coverage remains on the manual checklist.

The actual-button regression also exposed a second layout owner: the result-count
summary above the grid disappeared while pending and returned after data settled,
pushing the new result start down by 104px. Keep its footprint during loading,
while suppressing stale counts visually and from assistive technology. The final
pagination check activates visible bottom controls, verifies both Next and
Previous at the result start, and checks Back at the saved bottom position.

## Cold-query completion and cancellation checks

Production-mode cold searches sometimes stayed pending even after their RSC
response completed. Give the existing results Suspense boundary an identity from
its selected search/filter/cursor parameters, so a new selection resets that
boundary and its ready signal rather than inheriting an old pending cycle. This
extends the established [Next search/pagination pattern](https://nextjs.org/learn/dashboard-app/adding-search-and-pagination),
not the search API or ranking model. The predeclared six cold-query attempts
(two fresh sessions per installed browser) then passed, with ready-state controls
and top-of-page arrival; earlier failed attempts remain retained.

Backgrounding cancels an already-arrived late-anchor observer, while a new page
still loading keeps its intent for its layout commit. Refocus does not replay it.
A canceled public Navigation API traversal releases the position mirror's wait
state; remove its abort listener before another traversal, explicit navigation,
persisted return or disposal. Unit regressions distinguish the canceled signal
from a stale signal trying to erase a newer restore. These checks do not replace
real-device interactive/canceled gesture acceptance.

## Test preconditions and document bounds

Filter preservation is limited by the resulting document height. In the actual
small catalog a Tools filter reduces the 900px viewport's maximum scroll from
above 350px to 307px. All three browsers naturally clamp to 307px without an
application scroll. The assertion therefore uses `min(savedY, scrollHeight -
innerHeight)`, not an impossible 350px position or artificial page padding.

The docs reload check uses a trusted click on the visible desktop contents link
and waits for native document load. Earlier narrow checks used programmatic activation; some also compared
coordinates before a completed reload. A trusted visible desktop contents link
and completed native load still reproduce WebKit’s zero position. Those attempts
remain recorded; a native control comparison is separate from a production fix.

WebKit 27.2 also restores a script-free local HTML anchor to zero on reload;
Chrome preserves it. The same result occurs with M12C scroll handlers omitted.
The explicit control evidence classifies the reload case as a platform/automation
limitation, not an application pass. Do not replay a historic hash or change
native reload ownership to cover it; real Safari acceptance remains open.
