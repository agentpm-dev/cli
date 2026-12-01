# AgentPM Stage 2 — M14A Category Explainer, First-Pass Design Notes

**Status:** Editorial and visual proposal for review, not an approved design or an implemented production route.  
**HTML reference:** `06-agent-package-management-first-pass.html`  
**Route proposed in M14A:** `/agent-package-management`  
**Milestone:** M14A / D18 / S2-AC-17. This mock covers the new explanatory page, **not** the cross-site terminology and SEO audit that is also in M14A.

## Editorial job and tone

The homepage asks what AgentPM can do. This page asks why the complete agent should be treated as a reusable artifact; the versioned APDS route holds normative requirements. Voice: **manifesto in conviction, technical explainer in execution**, written for an ordinary software engineer who has never heard of Agent Package Management, AgentPM, or APDS. No assumed prior knowledge of proprietary terms, glossary-first writing, undefined acronyms, unsupported compatibility claims, or feature-marketing recitation.

The suggested opening POV is **“The agent itself should be a package.”** The first screen establishes the mismatch between familiar software packaging habits and the manual reconstruction of a whole agent system. It defines Agent Package Management in plain language early; formal Agent Package, Component, Template, Runner, and APDS terminology is subsequently defined in context in reading order.

## Narrative order / essential teaching decisions

1. **The reuse problem:** Source and implementation libraries are often portable but the agent system is reconstructed from instructions and environment assumptions. Git, npm/PyPI, host/frameworks, and MCP each have a legitimate purpose.
2. **The artifact:** Introduce an **Agent Package** as one versioned top-level definition of a complete agent system, with separately resolvable dependencies. The six reusable **Component** types are Tool, Skill, Knowledge, Memory Blueprint, Instruction Profile, and Loop. They are independently useful; the diagram is not a six-item requirement. **Templates** scaffold projects/workspaces and are neither complete Agent Packages nor Components.
3. **The lifecycle:** Define **Agent Package Management** as the practices/tools for authoring, publishing, discovering, versioning, resolving, installing, and inspecting these artifacts. Five visual verbs are capabilities, **not** a mandatory sequence or an execution pipeline.
4. **Complement, don't replace:** Explain what Git, npm/PyPI, frameworks/hosts, and MCP already do well and the distinct concern added by complete-system packaging. No hostile or unverifiable claims.
5. **Definition vs execution:** Define **Runner** in plain English; distinguish package validity under a specification, Runner compatibility, and actual local runtime readiness. Model/provider, credentials, services, approvals and operational execution belong to the environment and Runner, not inherently inside package bytes.
6. **Four ecosystem responsibilities:** Only after the above mental model, expand **Agent Package Definition Standard (APDS)**; then distinguish Standard, Registry, Manager, and Runner, followed by AgentPM's concrete implementations. These are independent roles, not a compulsory four-step flow. AgentPM APDS is product-authored, not an adopted universal industry standard.
7. **Real product proof:** Use the previously approved `@zack/devwork-copilot@0.1.10` snapshot as a *design example* with a precise install command, and offer `agentpm init` and an explicitly destination-scoped Template example. In production source all examples/links from actual source contracts, or clearly label any intentionally frozen snapshot. Installation is not execution.

Closing message: **“New unit of reuse. Familiar engineering discipline.”** AgentPM gets named specifically, but is not in every paragraph; the page is about the category and can convince readers even if they do not install the product immediately.

## Visual system and reused primitives

- Reuse the approved dark full-bleed nav, header search, hero gradient/grid, production kind tokens, body type, footer and shared responsive primitives from M8B.1. Do **not** port local CSS, generic avatar, demo JS or duplicate those components.
- Hero conceptual before/after illustration; a single primary artifact-definition visual; a concise lifecycle strip; definition/runtime boundary; restrained, **unboxed** comparison/role sections; one real package example. Avoid card-heavy SaaS dashboards and unneeded animation.
- In-page reading index is secondary on large viewports, hidden on mobile. All definitions and essential facts are visible without opening disclosures. Native anchor targets account for sticky navigation.
- The small four-quadrant mark in the mock is a visual placeholder; use the existing deterministic Agent identity mark in production. No implicit runnable graph is asserted.

## Honest claims and constraints

- “Complete” means complete according to a declared applicable APDS, **not** a fully embedded dependency bundle, universally required Loop, or guaranteed execution.
- “Portable definition” does not mean available in every framework, model provider, OS, or Runner. Runners must explicitly support required semantics; local runtime setup remains separate.
- “Standard” refers to a published, versioned authored specification; do not claim third-party certification, neutral governance, market adoption, or endorsement.
- The visual uses real example names from supplied approved files, but the hardcoded version and artifact composition are **captured mock values**. Verify live links and versions before shipping. Do not use a static example as a fabricated popularity or package-health claim.
- APDS normative technical requirements should link to `/standards/agentpm/1.0.0` rather than being restated as if this explanation were normative.

## Implementation handoff / outside the mock

Keep the homepage AgentPM-first; treat this as a new educational page, not a hero replacement or a broad product rename. M14A additionally requires a **separate audit** of top nav, mobile chrome, footer, breadcrumbs, category naming, search prompts, pricing, title/description tags, H1/H2, internal links, OG/social copy. Say **Agent Package** for top-level distributed artifact; **Agent** for acting entity and the machine-level `kind: agent`; **Component** or the exact kind for independently usable parts; **Template** for scaffolds. Avoid blind renaming of machine contracts. Preserve M8B.1 global shell and Stage 1 navigation, SEO and accessibility.

For D18/Claude editorial review, test the narrative unaided with an ordinary developer and ask them to explain (in their own words) Agent Package vs repo/library, why management matters, the separate execution concern, and where AgentPM fits. Technical truth and comprehension outrank recall of “APDS” or all six kind names. This is proposed wording; user feedback and source-contract checks can still change it.
