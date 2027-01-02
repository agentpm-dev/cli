# AgentPM — Stage 3, 4 & 5 Sequencing

**Status:** Final coordinated planning companion; implementation selection remains with Zack.  
**Planning review:** 2026-12-31 (America/Denver), following approved Stage 3/4/5 plans and coordination PRs #156 and #157. Final alignment: [PR #158](https://github.com/agentpm-dev/cli/pull/158).  
**Reviewed planning baseline:** [feature/marketing-learning, 070fd6cb](https://github.com/agentpm-dev/cli/commit/070fd6cb60fc1eab33ceaf1a87cf642bba922ebe); subsequent [f1e2e992](https://github.com/agentpm-dev/cli/commit/f1e2e9925ef5852e5b1d5990d513f268a0ec3a02) clarifies dormant S4 M16 in S5 D22 and is preserved in the final coordination amendment.

## Purpose

Stages 3, 4 and 5 work together during the same post-MMP period. This document is the practical roadmap for deciding **what to work on next, why, which handoffs are necessary, and when to switch or run work in parallel**. It replaces the earlier two-stage sequencing proposal as a navigation aid and reflects the approved implementation plans, not a new project phase.

The binding requirements, tasks, verification and review remain in each stage's four-file set. Release bands can move when their actual prerequisites are met. Do not convert this overview into a new dependency graph, a calendar promise, or permission to implement every conditional idea. When a conflict with current source or a binding spec is found, bring it to Zack and reconcile the affected files rather than following this summary blindly.

| Stage | Actual responsibility | Planning set |
| --- | --- | --- |
| **3 — Proof & Flagship Experiences** | Make AgentPM itself trustworthy, capable and compelling. Generic native Manager/Runner/Registry/SDK/APDS foundations, ordinary reusable Tools and Components, GitHub MCP flagship, AgentPM Developer, product and proof conventions. | [Spec](2026-12-24-proof-and-flagship/spec.md) · [Tasks](2026-12-24-proof-and-flagship/tasks.md) · [Test plan](2026-12-24-proof-and-flagship/test-plan.md) · [Review](2026-12-24-proof-and-flagship/review-checklist.md) |
| **4 — Adoption, Migration & Interoperability Infrastructure** | Reduce the effort and perceived risk of adopting Agent Package Management. Make existing environments useful entry points, improve discovery, native consumption, import and portability, integration paths and understandable scenario evidence. | [Spec](2026-12-31-interoperability/spec.md) · [Tasks](2026-12-31-interoperability/tasks.md) · [Test plan](2026-12-31-interoperability/test-plan.md) · [Review](2026-12-31-interoperability/review-checklist.md) |
| **5 — Category Marketing, User Learning, Early Channel Building & Atomic-Network Seeding** | Understand actual wants/jobs, qualify opportunities, learn from real use, seed appropriate supply and relationships, distribute proof and make decisions. Also owns the mandatory billing continuity lane and the private intelligence operating system. | [Spec](2026-12-26-marketing-learning/spec.md) · [Tasks](2026-12-26-marketing-learning/tasks.md) · [Test plan](2026-12-26-marketing-learning/test-plan.md) · [Review](2026-12-26-marketing-learning/review-checklist.md) |

Our operating thesis: **Stage 3 makes the product possible; Stage 4 makes it easier to adopt; Stage 5 makes sure we're solving meaningful problems and gets the evidence back into both.** Stage 4 is demand-responsive infrastructure, not an engineering backlog that all must be completed before adoption can happen.

## 1. Where we are starting

| Stage | Accepted work at the planning review | Remaining work |
| --- | --- | --- |
| S3 | M1A–G and early enablement signoff; 99 checked items. Source baseline, proof rules, first-party inventory, work record and measurement plan, trust review and APDS/local contract preflight. | M2A onward; 101 parent slices total. Actual released behavior and every remaining technical gate still require implementation and evidence. |
| S4 | Four-file plan approved; no implementation boxes checked. | M1–M11: 55 core/bounded-experiment slices. M12–M20: 21 dormant candidate slices. Seven release bands R0–R6; not 76 mandatory next tasks. |
| S5 | M1A–D, M2A–C, A1/A2 accepted; 85 checked items. Private intelligence evidence/initial sample, early operating and shared contract decisions. | M3 onward; 59 parent slices total. Advance M16A coverage and M17A actual dogfood earlier than their numbered release bands. |

These counts are the recorded planning snapshot, not externally verified adoption or assertions of product changes. Preserve the accepted work. For context use the Stage 3 [baseline](2026-12-24-proof-and-flagship/m1a-baseline.md), [proof conventions](2026-12-24-proof-and-flagship/m1b-proof-conventions.md), [inventory](2026-12-24-proof-and-flagship/m1c-first-party-inventory.md), [work process](2026-12-24-proof-and-flagship/m1d-work-process.md), [measurement plan](2026-12-24-proof-and-flagship/m1e-measurement-plan.md) and Stage 5 [planning inputs](2026-12-26-marketing-learning/planning-inputs.md). Use the authorized accepted private records for details; no raw evidence is replicated here.

**Planning version vs native product version:** at review, the approved planning branch is feature/marketing-learning; main still contained the historical Stage 3/5 planning generation, without this Stage 4 set. Do not substitute stale main planning for the approved plan, or assume native product code and releases match the planning branch. Recheck actual source, current branch/merge status and released/deployed versions in the owning repositories before selecting work. S4 M1A records refreshed operative pins and the actual capability delta; the final planning audit does not mark M1A complete. Do not overwrite newer source or checked progress on branch reconciliation.

## 2. Recommended immediate sequence

The first three activities are not a strict serial dependency chain. Respect any work already specifically authorized and underway.

1. **Protect G3 — January 2, 2027, or before earlier relevant exposure.** Advance S5 M16A with S3 M18A-1 using accepted M1E and M2B evidence. This checkpoint is coverage, not a shipping deadline or an instruction to create new telemetry. Determine whether currently collected data is actually delivered, retained, authorized and useful for the affected release, or explicitly record not collected/unknown. Bring exact scope, owner, target band, privacy/retention/deletion and review date to Zack; preserve independent research and unrelated release paths.
2. **Protect G4 — January 4, 2027, after current authorized work.** Zack selects S5 M3A, mandatory billing migration scoping. Provider-reported cessation is March 31, 2027; verify actual terms, eligibility and migration lead time at M3A, keep the provider-recommended mid-January start (or earlier if needed) and meaningful cutover buffer. Run M3A–D as an independent lane, not after the intelligence app or flagship. Audit actual current subscribers/trials and avoid assuming earlier numbers remain true. If the hard date is at risk, escalate immediately.
3. **Build the first native increment (S3 Band 1A, M2A–C).** Fix exact-version identity and execution trust under existing supported contracts. M2A also must prove publisher-authored explicit bindings where existing references cannot disambiguate, using a bounded early versioned candidate feeding the same M6A/B contract. Compatible fixes may release independently; new selector support remains candidate-only until the S3 D18 freeze and consumer-readiness gates. This does not advance all M6 work or change published 1.0. This is both user value by itself and a foundational requirement for safe Stage 4 adoption. S4 M1A/C audit actual gaps with the S3 native owner rather than waiting for or duplicating M2C. A root grant cannot authorize an ungranted required private dependency; actual fixes and release-blocking issues belong to the owning repo.
4. **Keep real Stage 5 learning active.** Continue manual research, qualification, approved genuine founder conversations and useful proof from the product that exists today. When capacity allows, select S5 M4A–D and M5A–D for a thin, protected first intelligence loop (B1); begin actual M17A dogfooding by B1 or earlier where appropriate. Do not make the app a prerequisite to doing the learning.
5. **Start Stage 4's low-risk groundwork when Zack selects it.** S4 M1A–E current-source delta, benchmark/judgments before search tuning, native authorization audit, owner decisions and audience paths. S4 M3A baseline lexical measurement and M10A/B early scenarios/current trust content can follow applicable M1 work and real existing released proof; there is no reason to wait for the entire Developer Agent or all later Stage 5 bands. Plan the M11 public subset seam with the native owner, not speculative service development.

**Strong first portfolio recommendation:** once actual S3 M2C and M11A prerequisites exist, explicitly evaluate whether the current-standard public API subset can be delivered early, alongside S3 1B/1C and S5 B1. If it can, make S4-R1 (public MCP discovery + independently obtainable Skill) an early independently usable distribution release. If not, identify the smallest actual missing prerequisite; keep other verified increments moving. Do not force a split, delay billing, or ship unsafe public access to meet a projected date.

## 3. Shared G1–G7 checkpoints

The three tasks files carry the same guide below. These are decision checkpoints for choosing the next work, not simultaneous-release prerequisites or authority for expenditure or external action.

| Checkpoint | Default next move | Prompt before next selection |
|---|---|---|
| G1 — start | Historical S3 M1A–C and S5 M1A–B fulfilled; preserve source/proof/inventory and initial real evidence. | Use accepted record, do not reopen or claim new product capability. |
| G2 — shared evidence | Historical S3 M1D/E/M1F/G and S5 M1C/D/M2A–C accepted; preserve M1D/E work and measurement formats and actual handoff. | Confirm any changed input through owner, not a fresh baseline reset. |
| G3 — measurement before exposure | January 2, 2027 or earlier affected exposure: S5 M16A / S3 M18A-1 exact GAP-01–03 coverage/owner/target band, privacy/retention/deletion and blind spots. Preserve GAP-08 unknown and later 04/07 reviews; optional S4 trace not automatic collection approval. | Ask Zack to approve specific scope/verification or explicit not-collected; no retrospective construction or unrelated release/research block. |
| G4 — first operational / product bands | Finish currently authorized work; January 4 owner selection for S5 M3A mandatory billing, M3A–D independent lane with buffer before provider-reported March 31 cessation (verify terms/lead time). S3 1A M2A/B/C then 1B/1C and S5 B1 M4/M5 independent prerequisites, S5 M17A by B1 or earlier useful dogfood. S4 plan reviewed; early baseline/search/trust/scenarios may progress safely. | Ask which approved next slice/owner to select, preserve billing and manual learning before B1/B2. |
| G5 — shared API and freeze seam | Review actual S3 M2C/M11A and proposed B/D split; S4 M1/M2/M3 public/eval, R1 public MCP + Skill independent of full Developer/1.1/private/hybrid if verified. S3 Band 2C, review actual authored needs before M6A/M7/freeze. | Approve proven public subset/owner or retain current dependencies; never bypass actual auth/readers/freeze. |
| G6 — flagship, local and real learning | Actual S3 Bands 4A, 4B/4C/5 and later proof; S5 B2/C/D/E research/opportunities. S4 selected import/bridge on actual native prerequisites, additional official Template only after GitHub gate, directory existing edges or qualified new blocker. | Select independently useful release slice; S4 official MCP expansion after actual M10F/Band 5 proven gate. |
| G7 — continuing portfolio | Weekly and on significant evidence/deadline/failed experiment/release (or urgent Adoption Blocker); cadence changes require Zack’s decision. After S3/S5 closeout continue approved ongoing work. | Give private handoff with actual evidence/versions/WIP/deps/cost/risk and recommendation; Zack decides continue/switch/parallelize/defer/activate. |

G1 and G2 are historical accepted records. G3 and G4 are specific accepted dated decisions, not completed new collection or billing migration. G5/G6 occur at the relevant actual dependency and release evidence, not at a fabricated date. The accepted default G7 cadence is weekly **and** significant-event-driven; Zack can adjust it by recorded decision.

### G3 — what has to be true

Use the canonical [M1E gap routing](2026-12-24-proof-and-flagship/m1e-measurement-plan.md#gap-routing), S5 M2B accepted handoff and S5 M16A. The initial M18A-1 verifies existing collection/delivery/retention/coverage and minimal private aggregate interpretation before affected Band 1A exposure, **without new events by default**. Source/unit/stub tests are not production delivery proof. Record actual decision and evidence or explicit not-collected outcome.

| Gap | When to revisit |
| --- | --- |
| GAP-01–03 | G3 initial scoped M18A-1 / M16A, before relevant Band 1A exposure; actual coverage, retention, permissions, accountable owner and blind spots. |
| GAP-04 | Readiness M3F/Band 1C; generation M9C/M9E/Band 4C; conditional later M18A sub-slices if authorized. |
| GAP-05 | M1B proof method and B1/M17A–C actual dogfood, relevant product proofs; strict verified proof vs reported/observed learning. |
| GAP-06 | M2B/C and M5D/B1 outcome learning; legitimate nonengineering outcomes do not require new code. |
| GAP-07 | S5 M16A and selected experiment; any justified Developer journey collection before affected Band 8 proof. |
| GAP-08 | All affected release/measurement checks; disabled/offline/anonymous/dropped coverage remains unknown, no retrospective reconstruction. |

S4 optional search journey ID/outcomes are **separately approved** (M1D/M2D, S3 M1E and S5 M16A); no raw private query/prompt/code, no hidden tracking, no consent inferred from identifier. Successful install does not equal a successful Run or reuse. Silence is not an observed abandonment. Treat positive fit, partial fit, reported no-fit/abstention, explicit failure, denied and unknown distinctly; preserve authorized denominators and retention/deletion.

### G4 — independent billing lane

| S5 slice | What it accomplishes |
| --- | --- |
| M3A | Audit actual current source/provider account, product/entitlement/subscription/trial mapping and official terms. Produce a separate technical four-file migration plan, risks, test environment, owner and deadline. |
| M3B | Decide exact Team price/seat semantics with Zack, preserve existing terms if optional changes jeopardize migration. Consider possible future usage-based and hosting/payment needs and reliable Team eligibility only when evaluating provider/contract fit. No new metering, hosting billing or sharing entitlements from this milestone. |
| M3C | Verify real Managed Payments sandbox, mapping, webhook/checkout/entitlement and failure/rollback behavior. |
| M3D / P | Owner-authorized live cutover and continuity verification with buffer before actual provider cessation, monitor, update accurate docs; no unapproved charging or invented successful migration. |

Billing is not contingent upon S3 freeze, S4 release, S5 B1 or market traction. Keep status/deadline on each portfolio handoff until actual verified cutover. Delay optional price changes rather than compromise continuity.

## 4. The parallel release roadmap

Think of these as overlapping delivery windows, not new milestones or a fixed order within a column. Parent slice and inline band checklists are authoritative. A tested smaller independent current-standard slice may release earlier; only advertise the scope that actually works.

| Work window / objective | Stage 3 — strengthen & prove | Stage 4 — lower adoption friction | Stage 5 — learn & distribute |
| --- | --- | --- | --- |
| **Accepted footing** | Early enablement M1A–G | Use accepted source/contract/proof records; do not reset them | A1/A2 M1/M2 accepted; manual evidence and work/measurement interchange |
| **Trustworthy foundation and real operating loop** | Band 1A M2A–C | R0 M1A–E; benchmark and actual graph audit; early current-product scenario design | G3 M16A now; mandatory P M3A–D independent; B1 M4/M5, manual learning and M17A early |
| **Find and understand useful capabilities** | 1B M3A–E model/embedding/progress/cancel, 1C M3F–H readiness/config; advance actual M11A/public B/C/D subset when independently safe | R1 M2 public + M4 public MCP/Skill/manual host setup. M3 lexical baseline independent; no account/CLI required for public discovery | B1 actual founder action/outcome; early public proof/distribution if released, manual host/setup/comprehension research |
| **Useful interaction and better matching** | 2A M4, 2B/2C M5 (continuity, output, queue, TUI and generic Harness proof) | R2 evaluated text/hybrid and authorized discovery (M2/M3/M4), public and private separately; R3 selected native capabilities on actual supported contracts | B2 recurring durable execution and C1 decision workspace; proof comparisons, no-fit and friction, actual approved measurement |
| **Local authoring, portability and actual contract pressure tests** | Band 3 M6/M7 candidate; advance required M8/M9/M10 and M14/M15/representative M16A probes for freeze. 4A M8, 4B/4C M9 independently compatible portions | R3 consumption and complete Agent delegation (M5); R4 incremental deterministic import and identity-preserving Claude bridge (M6/M7); early simple import or bridge where native support real | C2 interviews/demand-supply; D1 maintainer/creator enablement, D2 agency and ecosystem learning; select actual representative jobs and alternatives |
| **Proven flagship and additional useful experience** | 5 M10A–F official GitHub MCP-backed Template (first flagship) | Only after actual M10F/Band 5 proved and approved: M8 additional official MCP Template job. M9 curated verified existing integration edges may ship earlier; R5 follow-up experience and directory | C2/D1/D2 qualified recurring job research/partners, D3 proof-led distribution; reconnect appropriate real evidence/hypotheses |
| **Reusable developer capabilities and flagship** | 6A–E M11–M13 shared APIs and Tools, 7A–C M14/M15 shared Components and authored Developer Loop, 8 M16/M17 released Developer | Shared ordinary source/host bootstrap guidance; use Developer as optional deeper Learn/Build/Maintain, improve journeys in M10; selected already-verified S4 paths can release long before Band 8 | D3 M14/M15 scenario and agent distribution; E1 M16 measurement/learning (initial work already done early); E2 M17 actual comparative dogfood |
| **Finite signoff and ongoing evidence loop** | M18–20 ongoing evidence, editorial, handoffs and native acceptance | R6 M10/M11 verified coherent core/accepted experiments, candidate dispositions with owners; no dormant prerequisite | F M18 actual operating/quality/billing acceptance, ongoing lessons and approved opportunities; no required positive external outcome |

### Stage 3 publication map (reference)

- 1A exact identity/trust; 1B model/embedding/execution control; 1C generic readiness/config.
- 2A conversational continuity; 2B readable and machine results, clarification and queue; 2C interaction-first TUI and real generic Harness experience.
- 3 formal APDS 1.1.0 candidate and frozen publication (cross-band hard gate, see below).
- 4A local unpublished composition; 4B external MCP consumption; 4C authored/generated workspaces.
- 5 first GitHub MCP-backed flagship proof.
- 6A Registry/docs API and auth; 6B Registry/precise docs Tools; 6C workspace/process/document Tools; 6D native authoring/validation/preparation; 6E execution/artifact verification Tools.
- 7A artifact/workflow Skills and Profile; 7B Knowledge/native project Memory; 7C authored Developer Loop and supporting graph.
- 8 released AgentPM Developer flagship. Closeout M18–M20 after actual native quality, ongoing evidence and handoffs.

These 20 planned public release opportunities are not a requirement for 20 deployments. Keep original freeze/dependency/quality gates and GitHub-before-Developer official release.

### Stage 4 release map — what the user gets

| Band | User-facing outcome and real readiness gate |
| --- | --- |
| R0 | Internal safe starting point (M1): refreshed actual source, owners, relevant auth gap dispositions, approved pre-tuning evaluation, first user path and measurement decision. Not a public capability. |
| R1 | Public hosted read-only discovery MCP plus educational Skill, useful in existing coding agents without CLI/account. M2A/B/E public scope; M4A–E public flow with actual supported Codex and Claude Code setup, benchmark and consent/host adversarial tests, actual native public API/docs/auth/operating readiness. No wait for complete private/hybrid/Developer/1.1. |
| R2 | Evaluated capability discovery and authorized private discovery where ready. M3A–F applicable lexical/hybrid and embedding evidence, M2C/D/E relevant auth/coverage and M4 supported private setup; public and private split where independent. Text fallback, async embedding not holding publish hostage, separate privacy/provider decision. |
| R3 | External agents can actually use selected capabilities through native CLI/SDK/Harness: separate ordinary capability workspace, Tool, on-demand/persistent Skill, Context/verified Vector Knowledge and complete delegated Agent Run (including selected local Agent MCP); M5A–G native identity/trust/readiness/consent and failure/approval/terminal behavior. Smaller verified paths may release separately. |
| R4 | Bring explicit existing work in through ordinary deterministic/no-LLM Skill and guided Tool import with plan/preview/noninteractive inputs, and demonstrate an actual identity-preserving Claude Code interoperability pilot via native execution; M6/M7. Scope and report fidelity/unsupported semantics honestly. Simple supported current-standard import does not wait for advanced local graph or full migration. |
| R5 | One additional useful ordinary MCP-backed Template **after proven S3 GitHub flagship** and approved job selection; real manually provisioned external service/compatible consumer config and outcome. Curated Integration Directory from actual environment/job edges and verified badge-as-submission (M8/M9). Directory may precede additional official Template if real edges already exist. |
| R6 | Integrated verified adoption journeys, scenario portfolio and clear trust/requirements/no-result paths, M10/M11 core acceptance and bounded experiment decisions. Retain dormant candidates with evidence, owner and revisit; don't activate them for signoff. |

### Stage 5 operating map (reference)

| Band | Result |
| --- | --- |
| A1/A2 | Accepted real sample/private operating records, work and proof/measurement contracts and founder gates. |
| P independent | Mandatory Managed Payments verified migration; provider lead time and cutover buffer are protected. |
| B1 | First real thin private research → bank → synthesis → opportunity → founder decision/action/outcome. Private control plane, protected sources and separate approvals. |
| B2 | Durable recurrence/continuation/jobs, real scheduled locked-session Mac worker, source/profile config. |
| C1 | Entity/evidence exploration, founder decisions, WIP, playbooks and outcome feedback. |
| C2 | Interviews, actual demand/supply qualification, smallest response and work record/feedback. |
| D1 | Creator enablement, founding publisher learning, small atomic-network/challenge operations. |
| D2 | Agency/organizational and ecosystem research, blocker/pilot decisions. |
| D3 | Actual evidence-led category narrative, quick/short/deep proofs and scenarios, channels, first-class agent-mediated distribution and reuse hypotheses. Early proof work may already be ongoing. |
| E1 | Measurement, approved internal intelligence and experiments/learning. Advance actual initial coverage at G3 rather than waiting here. |
| E2 | Progressive real AgentPM use and comparative learning. M17A begins by B1 or earlier if appropriate. |
| F | Actual operational integration, mandatory billing acceptance, ongoing owner/runbook and cross-stage handoff. |

## 5. The technical joins that really matter

### A. Early public discovery: S3 M11 to S4 R1

The early public release is particularly valuable because a coding-agent user can discover AgentPM without downloading an executable, creating an account, knowing the package category, or already being an AgentPM Developer user. The educational bootstrap Skill and read-only MCP should be offered together, independently obtainable, using the same guidance source as ordinary S3 M14 Skills wherever practical. Neither needs to pretend to be an installer, resolver or execution service.

The following is an **option pending actual verification and owner acceptance**, documented in S3 M11B and M11D, not a declared completed implementation:

1. S3 M2C trust and M11A actual authorization boundary (M11A requires M1F/M2C). Anonymous public allowed; explicitly invalid supplied credentials rejected; no privileged service credential leakage or private scope by inference.
2. Proposed M11B-1: supported current-standard public discovery/inspection subset only if code, reader/DTO/route/visibility and tests prove independent of M6D; otherwise retain original dependency. Existing already-supported endpoints may suffice if reviewed. M11B-2 and full parent retain M6D/multi-standard obligations.
3. Relevant actual S3 M11C public docs/standard support plus proposed M11D-1 measured operating envelope (limits/cache/errors/auth/compatible clients), exact reviewed public scope. Full D-2 and Band 6A retain original B/C and parent gates. Scope and owner confirmed by S3 M11A and S4 M1D/M2A, Zack and Claude review; do not mark a parent finished from an early child.
4. S4 M2A/B/E public projection using the single shared API/search owner, exact package identity/declared relationships, capability/composition relevance and bounded follow-up, benchmark/no-fit, then M4A–E actual hosted discovery, host setup, bootstrap guidance and progressive CLI education. Test MCP-only vs MCP+Skill and hostile retrieved-content behavior using actual supported hosts; no claim of model immunity. R1 release requires the supported public path, not future R2/R3.
5. S5 M15A and D3 distribute or study actual supported path (MCP registries/directories, Codex/Claude setup and evidence-led distribution). Can perform manual research/education before D3; honor actual supported feature status. Agent should know when to abstain, explain/inspect and link to Registry, suggest official CLI only when useful, use just-in-time auth/device flow when authorized, and never DIY install/lockfiles/resolve/publish.

No new generic duplicate API or search engine. S3 native owner owns service/lifecycle/auth foundations; S4 owns compact adoption-specific projections/semantics and external adapter. S5 contributes real job queries, hard negatives, alternate approaches, perceived trust and learning evidence. R2 public semantic/private discovery are separate gates, not a new R1 blocker. S3 provider embeddings are a native capability, not proof of Registry pgvector enablement or provider privacy approval.

### B. Native consumption, import and export

- S4 M5 uses actual S3 M2A–C exact graph/trust, M3 provider/config/readiness/machine cancellation and real native headless/machine/SDK interaction and required approval/result semantics as applicable; later generic conversation/output improvements matter where the chosen external path relies on them. Respect explicit workspace and credential scope. Agent delegation can run with another model/provider using its own approved config; savings are a hypothesis, not a guarantee. Local complete-Agent MCP invokes native Harness; distinct from local declared Tool export and from hosted read-only discovery.
- S4 M6 imports ordinary packages, with actual native local authoring/manifest/lock/lint/package/publish lifecycle. S3 M8 is a hard dependency only where the selected graph requires its local composition features; simple current-standard Skill or Tool extraction can use verified current native paths earlier. Guided/manual/noninteractive plans are equivalent, no separate resolver, store, custom import-only package format, auto-sync or automatic publication.
- S4 M7 first Claude Code bridge uses actual supported identity, current native execution and scope, with explicit full/partial/unsupported report (human and JSON). Do not duplicate a framework-specific SDK Runner when native CLI/SDK suffices. A reader, visualization or docs tool can be valuable independently of execution. A different second pilot remains dormant M16, not another required external integration.
- S3 M14 ordinary Skills and shared canonical guidance; S4 M4/M5 host/bootstrap distribution, Skill projection and actual consumption. Release verified compatible subset before full Developer when legitimate, no circular dependency on completing all of M14 or Developer. S5 dogfood and real job proofs inform gaps rather than requiring premature framework rewrites.

### C. APDS freeze is a real cross-band hard gate

S3 M6/M7 establish the candidate. Before formally freezing APDS 1.1.0, the Stage 3 ledger must exercise real contract-sensitive probes using M8 local graph, M9 MCP/generated Template, M10C/D representative GitHub composition, M14 portable Components, M15 authored Loop and representative M16A Developer candidate graph with necessary local Tool/Skill dependencies. The relevant later authored needs must be brought into G5 discussion before ledger closure; review actual S4 evidence rather than expand the standard for dormant possibilities. Independent validation/readers, compatible mixed 1.0 and candidate graphs, applicable transitions/approval controls, actual source versions and scope dispositions matter. No requirement to officially publish all those candidate packages before freeze.

Once the ledger and exact candidate are accepted, formal freeze with immutable normative files/tag and reader-first rollout precedes public 1.1-emitting writers/packages. Candidate graph proof does not establish public release. Verified independently compatible 1.0 improvements, including possible S4 R1 and simple import/bridge, need not wait for freeze. If an actual new requirement arrives late, use existing compatible capability or separately scoped future standard work rather than mutate frozen 1.1.

### D. MCP-backed Templates: prove the flagship before multiplying supply

S3 M9A/B/C–E proves ordinary external provision and generated workspaces. S3 M10A–F / Band 5 proves the first GitHub MCP-backed flagship: real job, clean ordinary Template generation, actual manual external service installation/config when required, authorized use, compatible consumer-chosen endpoint where supported, reusable components, proof and maintenance. GitHub released flagship precedes released AgentPM Developer (Band 8), not every independent compatible Tool release.

Only after actual S3 M10F/Band 5 is completed, tested, proven and Zack approves the next job, may S4 M8 implement or publish an **additional official MCP Integration Template**. S5 may research concrete jobs, maintainers and compositions in advance. S4 M9 can curate genuine, verified existing edges before M8. Import, outbound bridge and earlier discovery releases have their own native prerequisites, not this flagship gate.

The follow-up should solve a recurring real job (e.g. business operations, startup workflows, research/academia or developer work) with a useful combination of MCP services and ordinary AgentPM artifacts, not a collection of wrappers that demonstrate AgentPM works but not why it is useful. Manual external MCP provisioning is clear and never automatically downloaded/executed by generated Template. AgentPM provides supported defaults, not implied control of external services. Proof distribution follows actual outcome and version.

## 6. The feedback loop, not just engineering

The operating unit is a real job or adoption blocker, not a search result count or a milestone quota.

| Signal / actual finding | Likely smallest useful response | Handoff |
| --- | --- | --- |
| People cannot recognize Agent Package Management's value or trust the CLI | Explain one familiar job with comparable before/after, credible trust evidence and direct next step; improve only the material message/friction. Begin with real current product capabilities. | S5 M9/M14 → S4 M10 (S3 M1B/M18C proof records), actual feedback back to S5. |
| Coding agent returns no useful package, ambiguous results or repeatedly recreates an existing capability | Improve qualified text/semantic evaluation/Skill guidance, provide actual supply/link or accept no fit; not forced installation/search. | S5 M10/M15/M16 → S4 M1B/M2/M3/M4. |
| A useful reusable function/Skill already exists in OSS | Find qualified rights/maintainer opportunity; show deterministic or guided ordinary import, useful PR/test/proof and maintainer ownership; no automatic outreach/publish. | S5 M6C/M10/M11A → S4 M6; dormant M14 only if claim/publish friction qualifies. |
| User needs another tool/host/workflow rather than a full AgentPM Runtime | Start with existing SDK/CLI or exact Agent bridge, honest native fidelity/limits; qualify same-category or different partner relationship. | S5 M13 → S4 M7/M9; S3 owns underlying native changes. Dormant M16 only when distinct evidence warrants. |
| Real job uses recurring external MCP services | Evaluate ordinary reusable Template/Components, genuine time-to-outcome proof. Curate existing paths immediately; additional official implementation after flagship. | S5 M10/M13/M14 → S4 M8/M9 after applicable gates. |
| Real paid agency/client handoff blocker | Investigate current supported workarounds, release-specific access, rights, operations, both parties' paid Team willingness and economics. | S5 M12 → qualify dormant S4 M12, not general namespace transfer. |
| Users avoid local execution/download or need an agency-operated endpoint | Study paid private user-composed Tool MCP, operation/deployment-only recipient access vs client composition, actual target/runtime/isolation/cost and alternatives. Complete remote Agent separate. | S5 M12/M13 → qualify dormant S4 M19 or M20; no hosting spend/pilot without separate approval. |
| Opportunity concerns a native execution/API/APDS bug, trust failure, or needed generic feature | Scoped owner fix in S3 (or actual owning product repository), no duplicating native implementation in S4 or intelligence. | Use M1D work record, S3 M18B and S5 M12C urgent gate; material API/standard/security changes via separate four-file plan. |

Rough sequence: approved research mission → evidence in private bank → synthesis and qualified/no-fit opportunity → Zack's independent selection/rejection/defer → smallest supported response or scoped implementation → independently reviewed technical/usable proof → authorized distribution or handoff → actual outcome or unknown → renewed evidence. Separate mission approval, opportunity approval, implementation selection/activation and actual external action/paid/release approval.

Shared contracts already accepted:

- S3 M1B proof rubric: actual technical correctness, usefulness, category proof and market response distinct. Real versions, inputs/outputs/setup/failure/limits and exact reproducible evidence. S4 M10 scenario assets and S5 M14 distribution reuse this.
- S3 M1C inventory and quality: know what is maintained and useful versus experimental; no fake inventory quota or inappropriate forced package.
- S3 M1D work format: qualify need, alternatives, evidence vs inference, exact small response, owner/permissions/cost/dependencies, test/review and outcome/reconnect. Stage 5 owns qualification/decision record; S4 milestone references are not a second task tracker.
- S3 M1E measurement/purpose: authorize exact minimal evidence fields, real coverage, privacy/retention and version; S4 and S5 do not independently reinvent event dictionaries.
- S5 M17 actual dogfood: compare current AgentPM path with manual/current other approach; real work and cost/setup/quality, no requirement to force every operation through AgentPM or treat internal use as independent adoption.

### Scenario and learning portfolio

Stage 4 owns recognizable visual language and journey design; Stage 3 supplies actual verified proof; Stage 5 tests comprehension, chooses distribution depth and records actual responses. Seed early with verified existing Stage 2/current product, not with a full website redesign. Reach business owners, enterprise staff, vibe coders and technical developers; start with a job they recognize rather than category terminology. Examples may be static images or readable side-by-side terminal GIF/clip with accessible static/reduced-motion alternative. Standalone and progressive quick/short/deep proof draw from one canonical record. Label future Team sharing/hosted execution illustrations as conceptual, not shipped, and never equate a health/scanning badge to security. Explain official CLI/source/license/release verification, required permissions/config, actual cost and limitations. Founder participation can start early and build trust through genuine helpful content.

## 7. Demand-triggered Stage 4 candidates

These are deliberately preserved in tasks.md without becoming mandatory future engineering. **An idea's presence in the plan, popular example, opportunity approval or Stage 5 mission is not permission to implement.** Candidate qualification records real job/participant or verified blocker, source/rights, current alternatives/gap, confidence/unknowns, proposed observable unblock, security/cost/effort/owner, exact prerequisites, smallest scoped implementation and revisit decision. One strong qualified blocker can justify acceleration; unsupported or negative evidence can justify deferral.

| Dormant S4 milestone | What warrants consideration |
| --- | --- |
| M12 | Exact immutable release sharing only between active paid Team namespaces; independent private dependency access, authorized new recipient-owned derivation rather than branching existing canonical versions, multi-client handover. Both parties' eligibility and revoke/lapse enforcement on future acquisition, no recall of already-installed bytes. Existing D04 dependency audit is core now. |
| M13 | Additional advanced migration/import format after genuine deterministic/guided first paths and demonstrated source/format need. |
| M14 | Maintainer fast-track claim-and-publish: exact private pending prepared artifact, maintainer review and express publish under their own namespace; no silent publication. |
| M15 | Expanded external host management once real setup/update/removal needs justify additional managed integration. |
| M16 | A genuinely different validated interoperability target or role beyond first Claude bridge (e.g., an independent visualization/docs/reader product); not automatically a second coding agent or Runner. |
| M17 | More expressive capability metadata/composition/educational discovery after evaluated gaps, not a speculative recommendation graph. |
| M18 | Justified stronger runtime isolation or trust boundary based on real supported targets and actual controls/limits. |
| M19 | Paid private authenticated managed MCP: user-composed eligible Tools, native CLI lifecycle behind service, agency endpoint access vs package access; possible supported target-specific isolated environments, actual readiness by AgentPM, economic/security feasibility. Not simply expose a local server to the internet. |
| M20 | Separate real remote complete Agent execution demand/semantics/security/cost; not an automatic expansion of M19. |

Commercial/provider research is not feature delivery. S5 billing evaluation may consider future usage support and Team entitlement source reliability but does not change entitlement/price or add a meter without scoped approval. No price, cloud provider, public remote server or arbitrary third-party code experiment is selected by this guide. Maintain distinct qualification and bounded feasibility versus customer-ready product. For activated material work use actual source and the Planner → Codex → Claude Code → Zack pipeline; verify permissions/quality, scope, owner and test plan first, separately approve deployment/release. If declined/deferred, keep evidence and next review, never mark candidate implementation done.

## 8. How to select, report and change work

**At named checkpoints (plus weekly and material events):** produce a founder-readable recommendation, not an unranked list of hundreds of tasks. For each lane show actual last completed parent/child, next useful release and its actual prerequisites, current source and released versions, evidence/negative cases, outstanding security/permission/quality/cost/coverage issues, WIP and hard deadline. Ask Zack explicitly to continue, switch, parallelize, advance prerequisite, qualify/activate, or defer. Record owner, decision/rationale, what remains approved and next date/trigger privately. Silence is not approval; independently approved work continues.

Suggested concise handoff format:

| Item | Record |
| --- | --- |
| Current status | S3/S4/S5 exact slice, PR/SHA/release versions, implementation-ready vs release-ready vs released/blocked, last accepted evidence. |
| Next decision | Recommended one useful slice, expected human/user outcome and why now; genuine alternatives including no work, actual dependency cut, cost/risks. |
| Handoffs | Native owner and consuming slice, accepted work/measurement/proof IDs, required fixtures or actual test conditions, privacy/rights/coverage. |
| Mandatory lanes | G3 target and known blind spots, billing cutoff/current status, affected trust/reader/flagship gates. |
| Existing opportunity | Actual job/evidence and uncertainty, active core/experiment/dormant; qualifier/approval, smallest response and expected proof; no invented adoption. |
| Owner response | Zack choice, scope, permission, responsible owner, other approved WIP, revisit/trigger; separate publish/deploy/paid action consent. |

Use existing private intelligence records/control plane; shared plan and sanitized public proof/work references only. Do not put contacts, raw research, private prompts/queries, secrets, proprietary or retention-restricted material in public repository issues/PRs/logs (or secrets in private Git). Codex implements one independently reviewable slice or child, records actual command/exits/negative and unverified cases, Claude independently reviews, Zack approves material changes and releases. Parent is complete only after all required children and exit gate pass. Reconcile D/AC/T/R, owners, release gates and APDS freeze ledger on material changes. Candidate/prototype, tested, released and external outcome are distinct.

## 9. Completion and continuation

| Stage | What completes the stage | Not needed for completion |
| --- | --- | --- |
| 3 | Actual approved native capability/interaction, immutable standard/readers, local authoring, proven GitHub and Developer flagships, shared Tools/Components and proof/ongoing handoffs with original gates and conditional decisions. | All Stage 4 adoption paths, every Stage 5 opportunity, new standards, guaranteed external use or revenue. |
| 4 | Verified supported external discovery and consumption, evaluated discovery improvements/explicit accepted experiments, selected import/bridge, qualified MCP experience and genuine curated integration paths, understandable evidence/CLI trust plus native authorization and privacy boundaries; M11 acceptance and ongoing ownership. | All hosts/import targets/integrations, Team sharing/managed hosting/dormant activation, marketing or publisher quotas, full S3/S5 closeout. Actual specific dependencies such as GitHub gate or supported native semantics still apply. |
| 5 | Actual usable private research-to-action and learning loop, recurrence/permissions/quality and real operating evidence, approved ongoing cadence/playbooks, actual dogfood comparison and mandatory verified billing migration, closeout review. | Full Developer or Stage 4 release set, every opportunity built, external sales/partner/developer conversion counts, hypothetical market success. |

When a genuinely bounded experiment has a negative/unknown/unsupported outcome, record the required evaluation and explicit Zack-approved disposition or scope change; do not silently discard required core behavior or pretend a mock establishes external proof. If an actual required native dependency or safety test is unresolved, withhold the affected claim/release. Individual stages can close after their own accepted outcomes instead of staying indefinitely open for future hypotheses.

After closeout keep operating: Stage 5 finds real evidence, Zack qualifies and chooses next smallest appropriate response, owning product work follows scoped specs and independent review, Stage 4 lowers friction where it actually matters, Stage 3/native owners continue to maintain reliable foundations, publish honest proofs, then learn. That is the ongoing adoption loop into later stages, not a fourth fixed backlog appended to these three.

## 10. Final review record

For this coordination amendment, reviewed all twelve planning Markdown files at the branch baseline, checked exact downloaded/local blob hashes and refreshed planned companion pins; latest concurrent S5 D22 clarification retained. Verified 101/76/59 parent IDs, 35/38/31 decision/acceptance/test/review identifiers, 99/0/85 checked task items, unchanged accepted S3 M1/early signoff and S5 M1/M2/A1/A2 blocks, all original S3/S5 dependency lines, relative planning links and identical G1–G7 guide. Stage 4 coordination clarifications distinguish manual evidence and actual native owner work from false whole-stage prerequisites. No new implementation scope, release authorization, plan pricing, source/CLI/runtime or billing changes. This review does not verify production behavior, CI, actual provider terms, customer response or current native repo contracts; those remain in the indicated owning slices. Refresh actual status and exact planned/implemented/released distinctions as work progresses.
