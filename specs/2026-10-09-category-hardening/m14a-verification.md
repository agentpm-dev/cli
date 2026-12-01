# M14A — Agent Package Management explainer

Builder implementation, 2026-12-01. Claude review passed with no findings and
owner visual inspection passed, both user-confirmed on 2026-12-01. The user also
confirmed the anonymous reader comprehension/copy item complete on that date.
All hosted CI passed, user-confirmed on 2026-12-01. **M14A is complete.** This record implements
**M14A only** and does not close M14B or M14C.

## D18: route, design and claims

The educational route is `/agent-package-management`; the homepage stays
AgentPM-first. `/standards/agentpm/1.0.0` remains the normative, immutable technical
reference. The explanation is not a second specification or an independent
standards-body website.

Design authority: [06-agent-package-management-first-pass.html](assets/mocks/chatpgt-updates/06-agent-package-management-first-pass.html),
its embedded comments, [the accompanying notes](assets/mocks/chatpgt-updates/06-agent-package-management-first-pass-notes.md)
and [the shared handoff](assets/mocks/chatpgt-updates/AgentPM_Stage2_Web_Design_Decisions_Handoff.md).
The owner's explicit implementation request authorizes working from this proposal;
the mock's proposal status does not add a permission gate.

Adopt the problem-first opening, before/after illustration, seven-part reading
order, optional six-kind definition visual, management capabilities, unboxed
comparisons/roles, definition/execution boundary and closing thesis. Adapt the
standalone mock to the existing Header/Footer, HeroBand, Panel, kind labels,
CodeBox, generated package Card and navigation. Reuse the homepage's role list
rather than building another set of ecosystem facts. Keep the reading index on
desktop and hide it at narrow widths; all essential definitions remain visible.
Do not copy the mock's CSS, JavaScript, avatar generator or package snapshot.

The conceptual artifact and hero illustration use the selected public example's
generated Agent identity, as the owner requested during refinement; without an
example, they fall back to the neutral category glyph. The real package example
uses that same identity through AgentPackageCard. The example reads
the **same public curated selection** as the homepage, via getFeaturedCard; it
does not pick a trending/latest substitute or introduce another editorial config.
The exact selected release drives identity, description, Components and the
install command. An unavailable/private/malformed selection produces discovery,
not fabricated package content. No new Registry endpoint was needed.

Copy distinguishes Agent Package, the six independently useful Components and
Template scaffolds; complete definition does not require six dependencies, a
Loop or a bundled dependency archive. Validity, Runner support and actual local
readiness are three different questions. Installation does not execute the agent.
APDS is expanded after the mental model and described as AgentPM-authored, with
no independent certification, universal compatibility or adoption claim. Git,
npm/PyPI, frameworks and MCP are complementary tools rather than invented rivals.

Owner refinements incorporated during implementation:

- Contextual links in the homepage thesis, Develop footer, Explore introduction
  and docs introduction. No extra primary-nav item or package-detail clutter.
- Footer label is **About**, at the owner's suggestion; contextual links elsewhere
  retain descriptive category wording.
- Remove the hero illustration's concluding caption; the dependency distinction
  remains in the article.
- Top-align the hero columns. Browser checks compare its outer top gap directly
  with Landing, not an assumed design measurement.

## Owner refinement pass

Follow-up owner feedback restores the mock's four-entry Problem grid and its
supporting paragraph; adopts the preferred Management Layer, comparison,
execution-boundary, ecosystem and closing copy; emphasizes “whole system” in
bold italic; and removes em dashes from authored page copy. Publisher-provided
Card descriptions remain unchanged. The example introduction uses the mock's
opening with the actual selected package name, without inventing its workflow.

The handoff uses solid inset surfaces, a ruled bridge and four inset fields.
The execution boundary includes its descriptive subtitles, directional SVG and
sky/lime list markers. The ecosystem uses the mock's divided two-by-two grid,
with equal desktop heights and bottom-anchored implementation links. The
homepage retains its existing four-column treatment through the shared role
component. Build/Template commands use the existing CodeBox's bare presentation;
their useful links remain. The hero's lower divider spans the viewport.

ReadingIndex is a small client component tracking section positions through a
passive, animation-frame-coalesced scroll listener. Its blue border and
`aria-current="location"` update together. It never changes the URL or scrolls
the page; native/shared navigation still owns anchor movement. A focused test
covers downward/upward tracking, resize, cleanup and no programmatic scroll.
The refined browser matrix also checks the marker, full-width divider and
desktop role heights/footer alignment. Updated logs/captures are under
[refinement](assets/m14a/refinement/); original evidence is retained as the first
pass, not presented as the refined source snapshot.

The compact hero subtitle is restored inside the Agent definition card at the
owner's request. Both small illustration headings are 14px; this subtitle is
13px, within D21-13's minimum, while normal paragraph text stays at least 14px.
The browser check explicitly measures that one exception instead of relaxing
the rest of the page. “How It Fits” uses MCP after its earlier expanded name.
The refinement full suite passed **1,008 tests in 130 files**; the final small
visual/copy follow-ups passed **16 focused tests**, including the prose-floor
guard. The latest source also passed the production build and formatting.

## Cross-site terminology and claim audit

| Surface                          | Source and disposition                                                                                                                                                                                                                                                                                                              |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared desktop/mobile navigation | Header/HeaderFrame retain AgentPM branding, Docs/Pricing/Blog and account controls. GlobalSearchClient already uses Agent Packages and consistent lowercase placeholders; machine query values stay unchanged.                                                                                                                      |
| Footer                           | Existing full/compact shell retained. Develop gains About; existing docs, APDS and SDK destinations retained.                                                                                                                                                                                                                       |
| Homepage                         | Product-first hero and approved acting-entity wording “Agents are software” retained. Thesis gains the contextual category link before its diagram.                                                                                                                                                                                 |
| Explore and namespace            | Existing Agent Packages / Components / Templates / Namespaces taxonomy retained. Explore adds an educational link alongside its existing controls; namespaces are publisher entities. No search/ranking/filter changes.                                                                                                             |
| Breadcrumbs and kind pills       | Breadcrumb primitive uses the route's supplied labels; current shared detail breadcrumb is Packages. Full and compact `agent` artifact labels now both say Agent Package; raw routes and `kind: agent` are unchanged.                                                                                                               |
| Page/social metadata             | Shared site description now describes all three artifact groups, without generic “verify tools” wording. Default keywords use the category vocabulary. Selected-release metadata uses shared human kind labels instead of raw `memory`, `profile`, etc. Canonical paths, selected release handling and image URLs remain unchanged. |
| Pricing                          | Existing public Registry and private-plan access reviewed; no checkout, plan, price or login changes. Correct the misleading “shared internal registries” phrase to “sharing internal packages.” Detailed pricing/access wording and metadata follow-through remain M14B.                                                           |
| Health/security and social Cards | Existing named checks, observers and exact-version Card contracts retained; no new trust labels or safety claims. No blanket rename of publisher descriptions/READMEs.                                                                                                                                                              |
| Docs                             | Add a six-line introduction cross-link only. Comprehensive legacy docs terminology/claims remain M17; no content ingestion or docs route changes.                                                                                                                                                                                   |

## Verification and acceptance mapping

**S2-AC-17 / T-WEB-08:** explicit index/follow, self canonical and consistent
OG/Twitter title/description for the new route through publicMetadata. Add the
route once to the existing pages sitemap. Existing SEO tests cover private/error
noindex behavior, selected versions, package routes, docs aliases, Explore query
boundaries, robots and sitemap partitioning. Tests additionally hold the exact
kind labels in metadata. Broader image/search-thumbnail work remains M14B.

**T-WEB-09:** existing pricing tests exercise the preserved page and actions.
Public links to Explore/docs do not go through sign-in. No billing API/model
change. New route requires no account or Reader API token.

Automated tests cover SSR reading order and visible definitions, optional
Components, selected-version example/command/source link, missing selection,
sparse Agent with no dependencies, reading-index anchors, canonical/social copy,
homepage/footer/Explore links and the preserved discovery controls. Documentation
targets are checked against actual API docs source and the changed MDX compiles.

Evidence and exact commands are in [assets/m14a](assets/m14a/), including native
test/typecheck/lint/build/formatter logs and source pins. The full web suite passes
**1,008 tests in 130 files** after refinement. Lint retains five existing warnings in unchanged
files. Typecheck and the isolated production build pass. No Python or Rust code
changed, so their unrelated suites were not rerun.

Browser evidence is recorded separately by engine/viewport in the final report.
The final production matrix passes **12 cases**, Chromium/Firefox/WebKit at
320/390/768/1440. Hero gaps match Landing (40px narrow, 64px larger), no viewport
overflow, paragraph text at least 14px, desktop-only index, visible anchors below
the measured complete header, self canonical/indexing, new-page top and homepage
thesis Back restoration. Final captures are under
[browser-final](assets/m14a/browser-final/). No final application errors occurred.
Earlier incomplete browser attempts are retained: dev-only blocked auth/server
action failures, a harness API correction, and an initial direct-anchor test
that actually changed the same document's hash in Firefox. The final test leaves
the document first, then loads the anchored route directly. These attempts are
not counted as passing or as native gesture evidence.

The browser harness only sends GET/HEAD to the app, acknowledges intercepted
analytics locally and records external auth bootstrap errors separately. The
final run recorded two unavailable Clerk JavaScript chunk errors; they did not
affect anonymous content or navigation checks. Clerk session writes are blocked.
This is anonymous content/navigation coverage,
not an authenticated Clerk acceptance test or native-device swipe evidence.

## Compatibility, deployment and open gates

No migration, APDS bytes/schema, machine field, SDK/CLI contract, Registry DTO,
search/ranking/cursor, billing, auth or scroll-owner change. The web can deploy
independently. Deploy the docs content through existing API ingestion to expose
the new docs introduction link; old docs content does not break the web route.
The configured public featured example is optional, using the existing Band 4
selection task. No publishing, production request or deployment was performed.

The milestone exit gate is closed: Claude review, owner visual inspection,
reader comprehension/copy completion and hosted CI are all user-confirmed.
Deployment and native-device checks already assigned to Release Band 4 stay there.

The anonymous reader comprehension/copy checklist is closed by the user's explicit
confirmation on 2026-12-01. The copy changes are recorded above; no separate
reader transcript or quotation was supplied, and none is invented here.

The M14A contribution to S2-AC-17 is implemented; that acceptance criterion's
remaining pricing/SEO portions belong to M14B. No M14B checklist is closed here.
