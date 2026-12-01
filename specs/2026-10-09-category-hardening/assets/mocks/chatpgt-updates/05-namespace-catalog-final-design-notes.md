# AgentPM Stage 2 — M13B Namespace Catalog Design Proposal

**Status:** Proposal for owner review, not approved or implemented.  
**Reference mock:** `05-namespace-catalog-final.html` (final M13B design candidate, revised after owner feedback on November 30, 2026).  
**Design authority:** The four previously approved HTML references and `AgentPM_Stage2_Web_Design_Decisions_Handoff(1).md`, with M13B / D11 / S2-AC-14 and the production implementation contracts taking precedence for behavior.

## Intent

Treat a namespace as **one publisher's catalog**, not a fourth artifact kind and not a second implementation of Explore. The page should answer two complementary questions: **What has this publisher chosen to highlight?** and **What has this publisher published?** Keep those questions visually separate.

## Proposed page structure

1. **Shared global shell:** Reuse the M8B.1 full-bleed sticky header, global search, dark production tokens, page canvas, and footer. Do not copy the HTML mock's CSS/JS into production.
2. **Open publisher identity:** Breadcrumb; actual namespace avatar, handle, description, public/private state if applicable, true package total, namespace type, and existing Owner/Admin settings and billing actions. The mock shows the supplied `@zack` namespace (50 packages in screenshot). Do not imply 50 is a continuously current count. Independently dock a compact namespace identity beneath the shared header when its original title leaves view.
3. **Pinned by the publisher, within the publisher showcase ABOVE the horizontal boundary:** Three real example pins in the mock: `@zack/agentpm-docs` (Knowledge), `@zack/react-loop` (Loop), and `@zack/devwork-copilot` (Agent Package). Use the shared enriched package-card primitive where practical, with real kind marks, real metrics and concise kind-appropriate details. Preserve the exact pin order and support Owner/Admin reorder/remove and any-kind pin addition. Pins are publisher curation, **not search ranking**; they sit outside the sorted catalog, and do not secretly boost Agent results.
4. **Single clear boundary:** The publisher identity and curated pins share the quiet top hero area; the line below pins separates the showcase from discovery. Do not put category controls above this line with pins separating them from search.
5. **Three equal catalog shortcuts immediately above the catalog search/filter/results:** Agent Packages, Components, Templates. They select a category group over the same namespace-scoped result query and URL state; clicking the active shortcut again clears the category. Unlike package identity marks, group glyphs are neutral. The shortcuts stay in sync with the checkbox filter rail. Live group counts are optional if the scoped API supplies reliable totals; do not manufacture them.
6. **Unified catalog:** An Explore-compatible **filter-left / results-right** grid. The Artifact type rail uses **checkboxes**, not radios: it supports combined kind selections (for example, Agent Packages + Templates or Tools + Skills), the Components parent represents its six child kinds, and the parent can be indeterminate for a partial child selection. Large shortcuts focus an individual category group, whereas rail checkboxes support multi-kind combinations. Keep all controls synchronized with shared Explore state. Search and sort controls remain in the catalog itself. Render the exact same M13A row component with kind-colored left rail, real generated mark, kind-specific badges/metadata, a readable two-line description, and aligned installs/date. Avoid the current two-column cards for bulk search results. Use responsive filter disclosure on smaller screens.
7. **Recent activity below the catalog:** Keep a light, expandable secondary feed of published versions instead of placing it between the pins, categories and search. Each item links to the exact artifact **and version**; preserve Stage 1 permission and visibility semantics. Its precise position remains a design choice, but it should not interrupt the discovery flow.
8. **Publisher metadata:** Members and actual publishing/signing policy remain available, with the true roles and permission controls from Stage 1. On narrow screens, publisher info sits after catalog rather than disappearing inside the filter disclosure.

## Behavior contracts to preserve

- One hard **server-enforced** namespace constraint; no client filtering of registry-wide results. Anonymous viewers must not receive private package payloads, metadata, counts, search suggestions, or hidden pins.
- Same query service, checkbox hierarchy and multi-select semantics, facets, sort semantics, cursor model, URL-state/back-forward restoration, reading position and loading/empty/error states as Explore (M12C/D22 navigation ownership). Reusing M13A's result row is a **requirement**, not an opportunity to implement an approximately similar row.
- Parent Components means exactly Tool, Skill, Knowledge, Memory Blueprint, Instruction Profile, and Loop. Template and Agent Package are distinct peer groups. Include all Stage 1 facets and accurate conditional applicability; the mock demonstrates their visual treatment but does not implement the real server queries.
- **No arbitrary Agent sort boost** or curated cross-kind ranking within results. A pin is a separate explicit publisher choice. All result metrics and counts must be live and appropriately scoped.
- Pins can be from **any of eight kinds**. Preserve invalid/yanked/missing-pin handling, hidden/restricted package behavior and explicit Owner/Admin permission checks. No cross-visibility leaks through the pin grid or aggregated counts.
- Namespace publishing policy, author signatures and Registry attestations are different concepts. A Signed badge on one release does not establish namespace-wide policy or guarantee trustworthiness.
- Preserve member identity, namespace settings, billing link and current authorization rules. Avoid speculative new management endpoints.

## Visual language and density

- The identity and curated pins live in a subtle shared hero/showcase band. Category shortcuts belong to the catalog beneath that band, adjacent to the filter and search experience; do not introduce a floating light navigation or a card around every heading.
- The namespace uses a **single independently sticky compact publisher identity**, matching the approved package-detail pattern: only when the original name has passed behind the global header, show the avatar, breadcrumb, handle and public/private state directly under the existing sticky global nav. On scroll back, hide it again without jump or layout shift. Namespace is not versioned, so omit the package version picker and any package-specific tab dock. Account for the taller mobile header and sticky-safe anchor links; use the shared app infrastructure rather than copying the standalone demo script.
- Use the **approved neutral three-shape Components symbol** (not six micro-icons or the Tool mark) and the folded-corner Template kind concept. Package identities retain existing deterministic kind-specific marks.
- Pinned cards are compact curated highlights; rows are the default searchable catalog density. Do not use featured Agent Package visual weight to imply preference in ranking.
- Prefer small dividers and open sections for activity and publisher metadata. Use bordered panels for the filters and search controls, consistent with Explore.
- Reflow to one column on mobile; keep long artifact names wrap-safe and all filters/management reachable by keyboard and touch.

## Prototype-only affordances and data boundaries

The HTML includes a large, dedicated decision block and adjacent implementation comments for the approved hierarchy, shared Explore behavior, sticky identity, publisher pin semantics, signing/auth boundaries, and M13B verification obligations. These are intended for Codex/Claude handoff, not production page copy. The standalone HTML uses a small subset of **real** examples from the attached approved references and supplied screenshots. Its pagination/search/filter operations are browser-only demonstrations, **not** proof of API parity. The design-preview Owner/Visitor switch and the Restore example pins button are not production features. Links without verified route information intentionally point within the mock and must be wired through the existing Next.js route components. The 50-package header is a captured screenshot value; the per-kind breakdown is deliberately not invented. Do not copy static rows, mock sort implementation, sample metrics, assumptions about signing, or demo role state into production.

## Suggested implementation verification (M13B)

Validate zero/some/invalid/yanked pins; all eight pin kinds; anonymous and Owner/Admin permissions; private and mixed visibility; package version links; deep links and back/forward; pagination/sort/filter/search with scoped API; filtered Explore equivalence; no-query/filter-only performance; stable scroll restoration; screen-reader labels, focus order and responsive behavior. Claude should confirm DTO consistency, **no private leakage**, **no arbitrary Agent prioritization**, D11 mapping, and the normal milestone evidence requirements.
