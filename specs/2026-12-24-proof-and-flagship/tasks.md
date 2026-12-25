# Tasks

Stage 3: Proof & Flagship Experiences. Companion [spec.md](spec.md) is the source of binding decisions D01–D35 and acceptance criteria S3-AC-01–35; [test-plan.md](test-plan.md) and [review-checklist.md](review-checklist.md) define corresponding T-01–35 and R-01–35. IDs M1A–M20A preserve the approved implementation map (101 independently reviewable slices). This follows the Stage 2 Category-Enabling Hardening handoff structure on cli/main, with smaller slices for this larger cross-repo effort. Codex implements; Claude Code reviews independently; Zack accepts and authorizes releases. No planning-chat access required.

## Execution rules and sequencing

- Work one independently reviewable slice at a time; split further (e.g. M14A-1) if a slice contains independently verifiable changes. Preserve parent ID, dependencies, ACs, output and gate; record split in progress/evidence rather than collapsing into a large PR. Do not mark a parent complete until its required children pass.
- Dependencies below mean implementation/evidence prerequisites, not that all related artifacts must have been published. Use local/candidate fixtures and compatible development branches for contract probes and integration. Reconcile actual main revisions and contracts before work. Some source discovery, design and fixtures may proceed earlier; do not release a dependent package until its actual dependencies, standard and consumers are available.
- For every milestone: read linked D/AC/T/R, inspect relevant main and prior evidence, record decisions and scoped repo changes, add positive/negative regression tests, run applicable commands and manual verification, report explicit unverified cases, open small PR(s), get independent Claude review, resolve findings, Zack acceptance when needed. Track evidence by milestone and repository commit/PR, not only a prose assertion. Each slice's checkbox group is implementation work, then its named exit gate includes these common requirements.
- Do not blanket require every repo test for a narrow slice; test affected surfaces and adjacent contracts; integration gates require cross-repo checks. Never mark a test pass based on a mock when a real run is required. Production deployment, real publish, paid capacity, external mutations, disclosure or outreach require owner approval. Real model spend bounded by M1B.
- Conditional milestones (M3C, M7E/F/G, M18B and optional aspects described in spec) close with actual investigation evidence, decision and owner review or appropriately implemented/tested scope. Required underlying behavior cannot be silently made conditional. Other open interface decisions must be resolved and recorded in named slices.
- Freeze gate below supersedes literal numerical release ordering. M1G/M6A identify all contract-sensitive work, not merely schema drafting. Candidate use before freeze is local/test/staging, **never official published package requiring unreleased APDS**. Within M10–M16, first make *candidate* dependencies/Tools/Skills/Agent graphs locally available; independently validate and use them, then finish publication-specific tasks after freeze. If an implementation prerequisite references a milestone with publication exit gate (e.g. M13F, M15B/C, M16A), the candidate portion of that milestone is sufficient for pre-freeze probes, not completion of its release checklist. Candidate probe for M16A uses representative Agent composition during M15A/B; final M16A integration follows M15B, avoiding a circular dependency. Actual final journey refinement and product proof may occur later, but every authored contract is exercised before freezing.

## Release bands and signoffs

| Gate | Milestone scope | Incremental deliverable |
|---|---|---|
| Early enablement | M1A–G | Baseline, operating process, Stage 5 inputs, trust / APDS preflight. Not a product release. |
| Band 1 | M2A–M3H | Generic Harness/provider/exact identity/readiness/configuration improvements; safe existing standards. |
| Band 2 | M4A–M5E | Conversational Harness, context and output, interaction-first TUI. |
| Band 3 | M6A–M7H plus APDS freeze probes | Versioned standards, structured execution. Candidate may be written/tested early; official 1.1.0 release only after hard gate. |
| Band 4 | M8A–M9E | Local unpublished Composition, fully authored Templates, MCP imports. Implement contract-sensitive work early; compatible improvements can ship ahead of dependent releases. |
| Band 5 | M10A–F | GitHub MCP proof, first released flagship. |
| Band 6 | M11A–M13G | Independent reusable Tools and API improvements. Safe API releases may move earlier. |
| Band 7 | M14A–M15C | Reusable behavior Components and tested authored Developer Loop. |
| Band 8 | M16A–M17C | Official Developer: Learn, Build, Maintain, optional publish, real proof. |
| Closeout | M18A–M20A | Measurement (can be implemented earlier), ongoing process, proof catalog, editorial/Stage 4/5 handoffs and finite acceptance. |

**Per-band release checklist** (repeat with band-specific evidence; not a global one-time checkbox):
- [ ] Confirm exact source commits, scoped changes, supported standards and compatibility matrix, artifact version bumps, dependency order, consumer minimums, migrations/rollback plan, and tests incl old supported versions. Distinguish candidate from released contract.
- [ ] Claude review all affected contract/evidence and CI; Zack approves release and docs editorial plan with Planner (not an automatic changelog/doc dump). Codex makes directed docs updates; Claude reviews. Record actual versions/claims and known limitations.
- [ ] Prepare compatible Registry/website/readers first when new writes/manifests would otherwise break; coordinate CLI binary/package manager release, then SDK tags/tests with matching CLI, publish Components in dependency order then Agent/Template. Verify actual pipeline/env and release procedures (no unapproved production). Preserve immutable packages and APDS.
- [ ] Clean consumer install/run or appropriate real workflow on released versions, exact signed/digest evidence, appropriate cross-platform coverage, docs/Knowledge alignment, screenshots/outputs redacted; record blockers/unverified and roll back or delay when necessary.
- [ ] Provide Stage 5 version-linked proof or explicit not-a-proof status and handoff; owner signoff. Do not wait for all future bands when independent valuable work is safe.

### Hard gate — APDS 1.1.0 freeze/publication (D18; S3-AC-18; T-18; R-18)

This is a cross-band release checklist, not a huge new implementation milestone. Assign work to smallest existing slice; maintain candidate freeze ledger from M1G/M6A/M6B. Zack and Claude must explicitly approve closure before official tag/versioned normative publication or artifacts/consumer claims using 1.1.0. Candidate can be written privately and implemented against; **not** publish and fix later.

- [ ] Verify 1.0.0 unchanged; 1.1.0 candidate normative text, schema, semantics, compatibility, examples, shared valid/invalid corpus and exact hashes; version ownership/evidence matrix for mixed graphs, all independent readers/validators. Close every normative open question in M6A and each conditional D20/D23/D22 disposition.
- [ ] Execute actual candidate handoff/presentation/clarification/checkpoint schema paths (M7A–F), including invalid repair/exhaustion, terminal, exact identity and approval changes; if adopted, deterministic action/grant cases; verify intended environment/credential semantics. Test existing 1.0 mixed with candidate in both directions.
- [ ] Exercise local source/frozen/graph/package conformance and distributability (M8A–E probes), provided-root Template render and dependency/variable conformance (M7H/M9C), MCP imports/exports/permissions (M7G/M9A/B), and a candidate generated GitHub Agent (M10C/D). Use actual code, not only schema examples.
- [ ] Exercise real representative Developer candidate Agent and phase graph, authored Loop (M15A/B and representative M16A), native Memory Blueprint operations/triggers (M14G), Profile/Skill inherited binding scope, Knowledge/reference and normal local composition. Include Understand→direct Learn, Build/Validate/Test/Deliver, follow-up publish via Understand→fresh verification/approval and denial, clarification and limits. Prove all authored fields can express required workflows. Use candidate local fixtures if official dependencies not yet published. No need to finish publicity or all product polish merely to test contracts.
- [ ] Compare contract inventory against **all** later Stage 3 requirements, verify all probes and accepted dispositions, no known later work needing 1.1 change. Review with Claude/Zack and record exact candidate revisions plus residual risk. If candidate changes, rerun affected corpus/readers/probes; if incomplete, defer freeze, release only independent backwards-compatible work; no planned 1.1.1.
- [ ] Once approved freeze exact schema/semantics/examples, immutable tag/canonical URLs and reader-consumer rollout, then allow standard-emitting default/official artifacts; production smoke with 1.0/1.1/mixed evidence and actual support. Escalate new normative bugs, do not mutate frozen version.


## Milestone 1: Early enablement and operating foundations

### M1A: Current-source and contract baseline

> Scope note: Audit actual main across affected repos, Stage 2 handoffs, shipped versions, source/behavior gaps; capture baseline first-run/friction/output scenarios and representative timing/cost. Reconcile work with Stage 1/2; record rather than assume support.
>
> Dependencies: —. Binding requirements: D01 / S3-AC-01 / T-01 / R-01, D18 / S3-AC-18 / T-18 / R-18.

- [ ] Record main SHA, deployed tags, Stage 2 signoff/deferred risks and actual CLI/SDK/Registry standards/lock/protocol contracts across repos.

- [ ] Capture baseline normal installs, first-run steps, readiness conflict, local graph/exact-version collision, outputs, model/time/cost; redact evidence.

- [ ] Record source paths and existing tests/CI; flag missing tools/credentials and re-sequence any conflicts.

- [ ] **Verification / exit gate:** Dated baseline report with commands, exact revisions, before evidence and explicit not-run checks. Run applicable T checks and independent review per common rules; link actual evidence.


### M1B: Product proof and behavioral evaluation conventions

> Scope note: Canonical scenarios, reproducible proof record, deterministic versus real-model rubrics, capture/refresh/privacy conventions, honest outcome and evidence thresholds; Stage 5 receives usable formats.
>
> Dependencies: M1A. Binding requirements: D02 / S3-AC-02 / T-02 / R-02, D34 / S3-AC-34 / T-34 / R-34.

- [ ] Define proof record (claim, audience, versions, graph, inputs, commands, output, evidence, limits, refresh) and deterministic vs real-model evaluation matrix for GitHub/Developer/continuity/local reuse.

- [ ] Set owner-approved usefulness, latency/cost/attempt thresholds after baseline; retain negative runs, no paid CI default.

- [ ] Deliver usable proof template and rubric to Stage 5 immediately.

- [ ] **Verification / exit gate:** Owner-reviewed examples of a proof record, rubric and classification of technical/product/category/market proof. Run applicable T checks and independent review per common rules; link actual evidence.


### M1C: First-party inventory and quality conventions

> Scope note: Audit examples, classify maintained vs experimental/educational, namespace and ownership conventions (@agentpm, @integrations when integration-focused, @zack personal), keep agentpm-examples; discoverability, quality and release baseline.
>
> Dependencies: M1A. Binding requirements: D03 / S3-AC-03 / T-03 / R-03.

- [ ] Inventory maintained and experimental examples, current namespaces, dependencies, documentation status and published versions; classify based on actual evidence.

- [ ] Agree quality gate, maintainer, publication/retirement policy, @agentpm/@integrations/@zack naming and discoverability in examples repo; no @tools or forced migration.

- [ ] Set minimum independently useful test/README/runtime/signing evidence for official packages.

- [ ] **Verification / exit gate:** Inventory with stable identifiers, owners, status and explicit quality criteria. Run applicable T checks and independent review per common rules; link actual evidence.


### M1D: Continuous ecosystem work process

> Scope note: Opportunity record, lightweight Markdown implementation/review work item, lifecycle, evaluation/publish/maintain gates, demand clusters, reconnection with source and outcome assessment; early Stage 5 handoff.
>
> Dependencies: M1B,M1C. Binding requirements: D03 / S3-AC-03 / T-03 / R-03, D34 / S3-AC-34 / T-34 / R-34.

- [ ] Define the actual routine single-Markdown opportunity/work item format (evidence, clusters, alternatives, decision, scoped tasks, test/review, owner, outcome).

- [ ] Map intake→qualify→reuse/connect/improve/build/defer→review/publish→source follow-up→outcome assessment; specify full spec escalation and privacy/consent gates.

- [ ] Deliver format and example draft to Stage 5 for human-in-loop research/tooling; track pending responses and ongoing owner outside Stage 3.

- [ ] **Verification / exit gate:** Walk one internal example through process and show handoff can be used before Stage 5 product research. Run applicable T checks and independent review per common rules; link actual evidence.


### M1E: Internal inventory classification and measurement plan

> Scope note: Stable package identity/cohort linkage; purpose tags are internal only; existing analytics audit, event/consent/redaction/coverage decisions, no fabricated trending/health.
>
> Dependencies: M1A,M1C. Binding requirements: D04 / S3-AC-04 / T-04 / R-04, D34 / S3-AC-34 / T-34 / R-34.

- [ ] Audit existing event fields/analytics, collection controls, platform gaps and classification storage; define stable package tags/version linkage not public/APDS.

- [ ] Specify journey events/denominators, redaction and retention/privacy, distinguish install/preflight/success/reuse/publish; no prompt/code/secret data.

- [ ] Agree bounded actionable metrics and deliver Stage 5 handoff; schedule only approved instrumentation.

- [ ] **Verification / exit gate:** Measurement dictionary and privacy/coverage decisions; owner signoff before collecting new events. Run applicable T checks and independent review per common rules; link actual evidence.


### M1F: Third-party execution trust review

> Scope note: Threat/boundary assessment of Tool/process/MCP execution, inherited environment, credential scopes, workspace confinement, declared/granted/enforced capabilities and approval limits; define bounded fixes and APDS candidates. No OS-level sandbox promise.
>
> Dependencies: M1A. Binding requirements: D05 / S3-AC-05 / T-05 / R-05, D20 / S3-AC-20 / T-20 / R-20, D25 / S3-AC-25 / T-25 / R-25.

- [ ] Audit Tool runtimes/subprocess/env/credential grants, workspace symlink/TOCTOU, Skill inheritance/MCP/process providers, approvals and trace/report exposure; test controlled attacker fixtures.

- [ ] Compare actual declared/granted/enforced capabilities and normative 1.0 env precedence; propose bounded mitigations, enum/action policy and possible 1.1 changes, residual risk.

- [ ] Agree third-party execution trust review and split M2C/M7E/F/M11A implementation work; no full OS sandbox claim.

- [ ] **Verification / exit gate:** Threat/test matrix with actual isolation evidence, prioritized fixes and explicit remaining limitations. Run applicable T checks and independent review per common rules; link actual evidence.


### M1G: APDS/local development contract preflight

> Scope note: Audit local roots/dependencies, locks, authored Template root generation, MCP bindings, mixed-version graphs, native operations and phase/result contracts; identify potential authored 1.1.0 additions early. Record open decisions before freezing.
>
> Dependencies: M1A,M1F. Binding requirements: D18 / S3-AC-18 / T-18 / R-18, D19 / S3-AC-19 / T-19 / R-19, D20 / S3-AC-20 / T-20 / R-20, D21 / S3-AC-21 / T-21 / R-21, D22 / S3-AC-22 / T-22 / R-22, D23 / S3-AC-23 / T-23 / R-23, D30 / S3-AC-30 / T-30 / R-30, D31 / S3-AC-31 / T-31 / R-31.

- [ ] Inspect APDS/Loop transitions/output/checkpoints, legacy fallback, Memory native ops, local roots/lock and Template/new/MCP code.

- [ ] List all foreseeable downstream authored fields with owner/version, candidate prototype inputs and consumer paths; mock representative Developer, GitHub, local mixed graphs and native trigger requirements on paper.

- [ ] Establish freeze ledger and contract-sensitive early spikes; record unresolved choices for M6A.

- [ ] **Verification / exit gate:** Cross-band contract inventory, test cases and freeze blockers, not merely a planned schema. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 2: Exact capability identity and trust foundations

### M2A: Resolved capability identity in Harness

> Scope note: Use exact resolved identity when available; preserve legacy unambiguous fallback and reject actual ambiguity; phase visibility and traces. Selected graph authoritative; no aliases required.
>
> Dependencies: M1A,M1F. Binding requirements: D06 / S3-AC-06 / T-06 / R-06.

- [ ] Trace exact identity from selected graph to phase binding, Skill-inherited Tool availability, model names, dispatch and traces/reports.

- [ ] Implement stable unambiguous mapping; versionless fallback only for unique scoped match; reject collisions with details, do not choose highest/first.

- [ ] Fixture same Tool two versions direct/inherited across phases and simultaneously applicable; wrong kind, missing and isolated branches.

- [ ] **Verification / exit gate:** Exact Tool invocations/trace identity verified; legacy fixtures unchanged except intended ambiguity. Run applicable T checks and independent review per common rules; link actual evidence.


### M2B: Exact composition visibility in SDKs/Manager

> Scope note: Consistent lookup/inspection and multiple-version behavior, including native/shared contracts and locked-graph evidence. Depends on M2A contract coordination.
>
> Dependencies: M2A. Binding requirements: D06 / S3-AC-06 / T-06 / R-06, D18 / S3-AC-18 / T-18 / R-18.

- [ ] Align Manager inspection/resolved graph, both SDK loaders and evidence metadata with selected exact identity; document protocol changes/versioning.

- [ ] Add multi-version/local source-ready fixtures and unambiguous/wrong-kind cases, verify CLI matching SDK and old reader behavior.

- [ ] **Verification / exit gate:** Inspect and invoke correct versions via CLI/SDK without new aliases; no loading-as-execution claim. Run applicable T checks and independent review per common rules; link actual evidence.


### M2C: Execution trust and credential-boundary improvements

> Scope note: Bounded improvements from M1F: first-party confinement prerequisites, scoped credentials, subprocess/env handling, secure error/trace treatment; preserve 1.0.0 semantics; additional authored policies reserved for Band 3.
>
> Dependencies: M1F,M2A. Binding requirements: D05 / S3-AC-05 / T-05 / R-05, D20 / S3-AC-20 / T-20 / R-20, D25 / S3-AC-25 / T-25 / R-25.

- [ ] Implement prioritized backwards-compatible credential/environment/process/trace protections; tests for env precedence, hidden secrets and scope.

- [ ] Enforce what is genuinely controllable; record remaining OS/network privileges, malicious Tool and abort uncertainty; establish shared credential mechanism candidate needed M11A.

- [ ] Do not change APDS 1.0 normative environment; route authored differences to M6A/M7.

- [ ] **Verification / exit gate:** Adversarial fixtures and no leaked secret across argv/stdout/trace/reports; release note on residual trust. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 3: Provider and configuration foundations

### M3A: Provider capability audit

> Scope note: Current built-ins, model capability advertisements, reasoning/tool/streaming behavior and fallback boundaries. Establish model test matrix.
>
> Dependencies: M1A. Binding requirements: D07 / S3-AC-07 / T-07 / R-07, D08 / S3-AC-08 / T-08 / R-08, D10 / S3-AC-10 / T-10 / R-10.

- [ ] Compare actual built-in OpenAI/Anthropic/Ollama official current APIs, supported models and parameters, streaming/Tool/opaque state/usage/errors; audit examples and process/host providers.

- [ ] Agree actual matrix/cost and prioritized provider work with Zack; identify unsupported modes and required fallback.

- [ ] **Verification / exit gate:** Versioned provider capability and regression matrix. Run applicable T checks and independent review per common rules; link actual evidence.


### M3B: OpenAI Responses provider support

> Scope note: Relevant reasoning-capable behavior and response lifecycle, preserving supported existing provider behavior.
>
> Dependencies: M3A. Binding requirements: D07 / S3-AC-07 / T-07 / R-07, D10 / S3-AC-10 / T-10 / R-10.

- [ ] Implement OpenAI Responses transport with typed request/response items, Tool call IDs/results incl multiple calls, relevant opaque state/reasoning options, streaming/refusal/incomplete/errors and accounting.

- [ ] Preserve Chat Completions and config compatibility; no hosted tool or silent model fallback; no reasoning dump.

- [ ] Test mocked lifecycle plus authorized real reasoning-capable model according to M3A.

- [ ] **Verification / exit gate:** Actual supported model round-trip with Tool/usage plus legacy regression. Run applicable T checks and independent review per common rules; link actual evidence.


### M3C: Other built-in provider parity/hardening

> Scope note: Implement justified improvements from M3A, not speculative provider proliferation; split by provider if substantive.
>
> Dependencies: M3A. Binding requirements: D07 / S3-AC-07 / T-07 / R-07, D10 / S3-AC-10 / T-10 / R-10.

- [ ] Implement only justified Anthropic/Ollama parity/compatibility fixes, split per substantial provider, preserve process/host integrations.

- [ ] Run matrix with stream/Tool/unsupported capability/errors; record conditional omissions.

- [ ] **Verification / exit gate:** Per-provider test/evidence or owner-reviewed no-change disposition. Run applicable T checks and independent review per common rules; link actual evidence.


### M3D: Built-in OpenAI embedding provider

> Scope note: Compatible embeddings for established vector packages, correct dimensions/identity, existing process/host alternatives remain.
>
> Dependencies: M3A. Binding requirements: D08 / S3-AC-08 / T-08 / R-08.

- [ ] Implement built-in configurable OpenAI embeddings, separate model/key settings, verify corpus metadata identity/dimension/normalization and query bounds.

- [ ] Keep process/host providers; no silently re-embedding immutable Knowledge; test missing credentials and mismatches.

- [ ] Test actual current docs corpus plus deterministic fake provider.

- [ ] **Verification / exit gate:** No external Node process for supported case; compatible query and explicit degraded readiness. Run applicable T checks and independent review per common rules; link actual evidence.


### M3E: Streaming, cancellation and bounded execution

> Scope note: Normalized observable work, stop/interrupt, provider/Tool failure, no false success; preserve run semantics. Coordinate M3B/C.
>
> Dependencies: M3B,M3C. Binding requirements: D07 / S3-AC-07 / T-07 / R-07, D10 / S3-AC-10 / T-10 / R-10.

- [ ] Normalize event/progress and cancellation in Run/provider/Tool subprocess/HTTP/SDK-host lifecycle; bound time/outputs and preserve phase/step accounting.

- [ ] Handle interrupt during streaming, Tool and uncertain side effects; stop without fabricated final success or automatic replay.

- [ ] Test process cleanup, error/refusal/incomplete and host disconnect.

- [ ] **Verification / exit gate:** Observable terminal state, cancellation evidence, existing machine protocol regressions. Run applicable T checks and independent review per common rules; link actual evidence.


### M3F: Preflight and runtime readiness consistency

> Scope note: Accurate readiness across panels/surfaces, clear unresolved credentials/runtime/config/diagnostics plus remediation, no misleading Ready.
>
> Dependencies: M2A,M2C,M3D. Binding requirements: D09 / S3-AC-09 / T-09 / R-09.

- [ ] Audit all readiness flags and calculate shared blocking/warn/unknown from selected graph, services/credentials/runtimes/scopes/approval and actual binding selection.

- [ ] Align TUI center and workspace, preflight JSON and SDK diagnostics, clear remedies; test ready/nonready mixtures old fixture.

- [ ] **Verification / exit gate:** No “Ready” while hard blocked, no false Run success from preflight. Run applicable T checks and independent review per common rules; link actual evidence.


### M3G: General Harness configuration authoring

> Scope note: Investigate init or separate Manager command; usable generic config from selected Agent, discoverable defaults/provider requirements and optional branding, no privileged Developer launch path.
>
> Dependencies: M3F. Binding requirements: D09 / S3-AC-09 / T-09 / R-09, D17 / S3-AC-17 / T-17 / R-17.

- [ ] Choose generic config-generation UX (init reference or separate command) and version/precedence, scope/model/service requirements and optional branding; owner decision.

- [ ] Implement safe generation/copy, no overwrite/implicit launch, ordinary install full graph and credential placeholders only.

- [ ] Test real references/local scope/missing config and help entrypoint.

- [ ] **Verification / exit gate:** Fresh config for more than one ordinary Agent; no Developer special path. Run applicable T checks and independent review per common rules; link actual evidence.


### M3H: Baseline integration / provider and readiness proof

> Scope note: Fresh normal-Agent install and real runnable config; regression/compatibility and early measurement validation.
>
> Dependencies: M2B,M3D,M3E,M3F,M3G. Binding requirements: D01 / S3-AC-01 / T-01 / R-01, D07 / S3-AC-07 / T-07 / R-07, D08 / S3-AC-08 / T-08 / R-08, D09 / S3-AC-09 / T-09 / R-09, D10 / S3-AC-10 / T-10 / R-10.

- [ ] Fresh install representative normal Agents, configure supported models/services and run/preflight through CLI and host; compare baseline steps and time.

- [ ] Run band regression checks; record actual support range and docs editorial decisions.

- [ ] **Verification / exit gate:** Band 1 signoff with clean consumer proof, support caveats and owner acceptance. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 4: Conversation continuity and context

### M4A: Conversation model and Run boundary

> Scope note: Define context continuity layer upstream of Runs (isolated vs continuous), IDs/order, run inputs/context, no silent phase resumption; align reports and traces with conversation navigation.
>
> Dependencies: M3H. Binding requirements: D11 / S3-AC-11 / T-11 / R-11.

- [ ] Design Conversation Context before Run, stable IDs/ordered turns/run references, isolated vs continuous selection, project/Agent identity and context composition.

- [ ] Implement Run-boundary behavior, reports/traces index/group and migration; no phase bypass or replay; test distinct projects/agents.

- [ ] **Verification / exit gate:** Multi-turn Runs independently traceable with unchanged phase lifecycle. Run applicable T checks and independent review per common rules; link actual evidence.


### M4B: Conversation persistence, restart and privacy

> Scope note: Choose justified versioned store (evaluate SQLite vs files), restore independent of possibly redacted traces, retention/deletion and content policy; migration and crash handling.
>
> Dependencies: M4A. Binding requirements: D12 / S3-AC-12 / T-12 / R-12.

- [ ] Evaluate SQLite vs versioned atomic files, decide storage schema/migrations/locking and opt-out/retention/delete/resume privacy with Zack.

- [ ] Implement independent persistence and crash/corruption/restart avoiding redacted traces and secret content; preserve old artifacts/access paths.

- [ ] Test concurrent sessions, incomplete runs, stale evidence, delete and redaction.

- [ ] **Verification / exit gate:** Restart restores allowed context without retriggering previous operations; privacy evidence. Run applicable T checks and independent review per common rules; link actual evidence.


### M4C: Context budgeting and compaction

> Scope note: Explicit limits, prioritized context/retrieval, safe summarization/compaction, visibility into what was included/omitted; bounded costs.
>
> Dependencies: M4A,M4B. Binding requirements: D13 / S3-AC-13 / T-13 / R-13.

- [ ] Implement prioritization/budgets for history, summary, current phase/input, instruction/bindings and bounded result retrieval; protect validated handoff.

- [ ] Expose inclusion/omission/compaction/usage estimates, reset/opt-out, handle over-budget and no provider support.

- [ ] Stress long history, oversized Tool result and stale summary; test no phase scope leak.

- [ ] **Verification / exit gate:** Deterministic bounded context, user-visible budget and exact protected payload. Run applicable T checks and independent review per common rules; link actual evidence.


### M4D: Cross-surface continuity

> Scope note: TUI conversational default, headless explicit continuation with isolated default, SDK host control; compatible lifecycle/config, parity tests.
>
> Dependencies: M4B,M4C,M2B. Binding requirements: D14 / S3-AC-14 / T-14 / R-14.

- [ ] Wire TUI continuity default, explicit headless selector/isolated default and SDK host start/resume controls; define configuration precedence and protocol migration.

- [ ] Test continuation across surfaces/restart and no cross-project/Agent leakage, old SDK and isolated scripts.

- [ ] **Verification / exit gate:** Same intended conversation can be explicitly restored; default headless independent. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 5: Interaction, output and conversational proof

### M5A: Human and machine output surfaces

> Scope note: Separate canonical semantic payload from display, preserve useful assistant detail, machine-readable headless/SDK reports and stdout contract; preserve existing preflight behavior; authored presentation policies in Band 3.
>
> Dependencies: M4A,M4D. Binding requirements: D15 / S3-AC-15 / T-15 / R-15.

- [ ] Define stable semantic value vs presentation and status/error/report envelope with reader-first compatibility; choose machine headless selector/file, retain preflight --json and bidirectional --machine.

- [ ] Implement readable human output, no stdout protocol noise, existing assistant content reuse; propagate SDK types and versions.

- [ ] Test text/json/no presentation/failure/handoff; defer authored policy to M7B.

- [ ] **Verification / exit gate:** Human and machine consumers read intended outputs; CLI conflicts and SDK backward compatibility. Run applicable T checks and independent review per common rules; link actual evidence.


### M5B: Clarification and queued user input foundations

> Scope note: Distinguish waiting/completed/failed, safe default queue into next Run, no arbitrary injection mid-operation; extensible safe-boundary model. Authored clarification semantics in M7C.
>
> Dependencies: M4D,M5A. Binding requirements: D10 / S3-AC-10 / T-10 / R-10, D16 / S3-AC-16 / T-16 / R-16.

- [ ] Add generic waiting-for-info state and question, distinct approval/cancel/failure/completion; next Run via context, no premature suspension promise.

- [ ] Queue user messages while working, visible order/cancel/clear and safe next-Run dispatch; design extension for future supported safe boundaries.

- [ ] Test restart, deny, stopped Run, no repeated side effects or unauthorized injection.

- [ ] **Verification / exit gate:** Explicit waiting and queued follow-up behavior all claimed surfaces. Run applicable T checks and independent review per common rules; link actual evidence.


### M5C: Interaction-first TUI

> Scope note: Generic branding and conversational focus; useful input/composer/streaming/status/cancellation, responsive layout; no special Developer-only behavior.
>
> Dependencies: M5A,M5B,M3G. Binding requirements: D17 / S3-AC-17 / T-17 / R-17, D09 / S3-AC-09 / T-09 / R-09, D10 / S3-AC-10 / T-10 / R-10.

- [ ] Implement interaction-first conversational TUI composer/streaming/status/stop/queued input/clarification/approval, generic branding; no specific Agent privilege.

- [ ] Check narrow/wide terminals, key navigation, readability without debug panels, blocking remediation and active status.

- [ ] **Verification / exit gate:** Zack manual walkthrough and baseline comparison screen captures (sanitized). Run applicable T checks and independent review per common rules; link actual evidence.


### M5D: Execution and context inspection

> Scope note: Accessible workspace/preflight, trace, memory and report panels; phase and run navigation, context/compaction visibility, debug mode without forcing noise on typical users.
>
> Dependencies: M5C,M4C. Binding requirements: D17 / S3-AC-17 / T-17 / R-17, D13 / S3-AC-13 / T-13 / R-13, D11 / S3-AC-11 / T-11 / R-11.

- [ ] Keep workspace readiness/graph, phase/Tool/MCP origin, Trace/Memory/Reports and context usage navigable through focus/collapse/etc; preserve existing inspection capability.

- [ ] Add ordered conversation/run navigation and explain omitted/compacted context, accessible debug without clutter; ensure redaction.

- [ ] **Verification / exit gate:** Manual inspection walkthrough from one Run to linked report and context with blocked/ready cases. Run applicable T checks and independent review per common rules; link actual evidence.


### M5E: Conversational experience integration proof

> Scope note: Real multi-turn/restore/interrupt/failure workflows, all three execution surfaces, privacy/compatibility, before/after evidence.
>
> Dependencies: M4D,M5D. Binding requirements: D02 / S3-AC-02 / T-02 / R-02, D11 / S3-AC-11 / T-11 / R-11, D12 / S3-AC-12 / T-12 / R-12, D13 / S3-AC-13 / T-13 / R-13, D14 / S3-AC-14 / T-14 / R-14, D15 / S3-AC-15 / T-15 / R-15, D16 / S3-AC-16 / T-16 / R-16, D17 / S3-AC-17 / T-17 / R-17.

- [ ] Reproduce real multi-turn, restart, interruption, long context, clarification/queue and machine/host flow; compare baseline and record cost/latency and failures.

- [ ] Complete cross-surface regression/privacy evidence and owner TUI/editorial signoff.

- [ ] **Verification / exit gate:** Band 2 release gate, meaningful incremental conversational experience. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 6: APDS 1.1.0 candidate and multi-version consumers

### M6A: Versioned normative decision record

> Scope note: Agree transition handoff/result formats, presentation, clarification, approvals; decide enumerated capability declarations, authored MCP imports, fully authored root Template contract as warranted. Distinguish APDS rules from Runner/Manager implementation; no 2.0.0 or in-place 1.0 edits.
>
> Dependencies: M1G,M5E. Binding requirements: D18 / S3-AC-18 / T-18 / R-18, D19 / S3-AC-19 / T-19 / R-19, D20 / S3-AC-20 / T-20 / R-20, D22 / S3-AC-22 / T-22 / R-22, D23 / S3-AC-23 / T-23 / R-23, D30 / S3-AC-30 / T-30 / R-30, D31 / S3-AC-31 / T-31 / R-31.

- [ ] Write normative decision ledger: source-owner boundaries, transition on/from/to contract, text/JSON, presentation/clarification/checkpoint, enums/action grants, imports, Template and native ops; conditional decisions based on M1F/G.

- [ ] Define mixed-version cases including 1.0 Agent + 1.1 Loop, reverse/component/versioned evidence, environment and fallback; identify implementation-only concerns.

- [ ] Obtain Zack approval of proposed authored changes, unresolved freeze probes and conditional exclusions; no public tag.

- [ ] **Verification / exit gate:** Candidate contract record reviewed; every downstream authored need has a probe and owner. Run applicable T checks and independent review per common rules; link actual evidence.


### M6B: 1.1.0 candidate schema, semantics and shared fixtures

> Scope note: Human-first normative bundle, independent validator cases and mixed-version interoperability examples. Freeze/tag only after integration evidence.
>
> Dependencies: M6A. Binding requirements: D18 / S3-AC-18 / T-18 / R-18, D19 / S3-AC-19 / T-19 / R-19, D20 / S3-AC-20 / T-20 / R-20, D22 / S3-AC-22 / T-22 / R-22, D23 / S3-AC-23 / T-23 / R-23.

- [ ] Create separate working 1.1.0 schema/semantics/compatibility/examples; leave 1.0 immutable, normative prose and intentional optional fields.

- [ ] Create shared positive/negative corpus, legacy/mixed-version and actual representative fixtures; document test commands and cross-validator output format.

- [ ] Keep candidate private/clearly unreleased; permit iteration through downstream contract spikes.

- [ ] **Verification / exit gate:** Candidate bundle and comparison against immutable 1.0 with fixture IDs; no publication. Run applicable T checks and independent review per common rules; link actual evidence.


### M6C: Manager/CLI multi-standard validation and compatibility

> Scope note: Reader tolerance first; init/lint/package/lock/resolve/inspect understand supported versions, legacy behavior unchanged; upgrade path and errors honest.
>
> Dependencies: M6B. Binding requirements: D18 / S3-AC-18 / T-18 / R-18, D06 / S3-AC-06 / T-06 / R-06, D21 / S3-AC-21 / T-21 / R-21.

- [ ] Implement Manager multi-version readers/validator/lint/init/package/resolve/lock/inspect, explicit authored standard and legacy tolerance, owner-specific semantics and errors.

- [ ] Run shared corpus and mixed-version graphs including unsupported standard; preserve legacy data and read old artifacts.

- [ ] Prepare readers first; no default 1.1 emission until freeze/consumer gate.

- [ ] **Verification / exit gate:** Independent Rust results and compatibility matrix against frozen 1.0 and candidate. Run applicable T checks and independent review per common rules; link actual evidence.


### M6D: Independent Registry multi-standard validation

> Scope note: Publish enforcement, metadata/provenance, per-artifact/selected-graph Health & Security, compatibility evidence and old version immutability.
>
> Dependencies: M6B,M6C. Binding requirements: D18 / S3-AC-18 / T-18 / R-18, D06 / S3-AC-06 / T-06 / R-06, D22 / S3-AC-22 / T-22 / R-22.

- [ ] Implement independent Registry validation at actual artifact publish, versions/metadata/evidence, owner-specific validation/compatibility and old artifact immutability.

- [ ] Test disposable DB migrations, authorization, invalid/unsupported/mixed graph and actual package mismatch, shared corpus parity with CLI.

- [ ] Reject bad artifact independent of client, no false health/readiness or production candidate publish.

- [ ] **Verification / exit gate:** Python parity results and actual Registry artifact acceptance/rejection fixtures. Run applicable T checks and independent review per common rules; link actual evidence.


### M6E: SDK multi-standard loading/hosting contracts

> Scope note: Node/Python typed metadata, exact identity and structured result compatibility; verification against matching CLI and released old versions.
>
> Dependencies: M6C,M2B,M5A. Binding requirements: D18 / S3-AC-18 / T-18 / R-18, D06 / S3-AC-06 / T-06 / R-06, D15 / S3-AC-15 / T-15 / R-15.

- [ ] Update Node/Python metadata and host protocol types for both versions, selected graph and structured results; match CLI versions and preserve legacy loaders.

- [ ] Test old released package and SDK reader, mixed graph inspection, candidate semantics where supported; document minimum CLI and no load=execute.

- [ ] **Verification / exit gate:** Both SDK suites with matching and legacy version matrix. Run applicable T checks and independent review per common rules; link actual evidence.


### M6F: Website and evidence presentation for standards

> Scope note: Registry detail/Health & Security/compatibility and versioned docs reflect capabilities, no false readiness or support claims.
>
> Dependencies: M6D,M6E. Binding requirements: D18 / S3-AC-18 / T-18 / R-18, D34 / S3-AC-34 / T-34 / R-34.

- [ ] Update website standards/Health detail/readers, accurate per-artifact vs graph vs Runner evidence; routes and exact/latest links existing patterns.

- [ ] Verify supported/unsupported/mixed/legacy and absent evidence, private/public eligibility; candidate not live claim.

- [ ] Prepare versioned docs and consumer readiness before release; owner editorial decision.

- [ ] **Verification / exit gate:** Website build/standards:check and visible truthful evidence on representative detail pages. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 7: Authored execution contracts and APDS closure

### M7A: Transition-level semantic handoffs

> Scope note: Optional text/JSON/JSON Schema and descriptions on transitions (including terminal), validate/repair bounded by configured policy; pass validated payload unchanged and identifiable. Outcome-specific semantics, no duplicative input contract.
>
> Dependencies: M6B,M6C,M5A. Binding requirements: D19 / S3-AC-19 / T-19 / R-19, D18 / S3-AC-18 / T-18 / R-18.

- [ ] Implement transition-specific optional text/JSON/schema contracts, validate edge/outcome/terminal and schema, pass validated payload unchanged to target; separate added context.

- [ ] Add bounded repair and limit semantics; preserve legacy no-contract, no silent coerce or transition invalid results.

- [ ] Exercise divergent outcome schemas, shared default only if justified, terminal end/handoff/abort and bad schema/repair exhausted.

- [ ] **Verification / exit gate:** Actual selected edge trace proves canonical matching payload; fixture parity. Run applicable T checks and independent review per common rules; link actual evidence.


### M7B: Authored terminal/presentation policy

> Scope note: Optional vs required human presentation and semantic output (text/JSON), distinct machine envelopes, repair/validation behavior; avoid mandatory extra call if unnecessary.
>
> Dependencies: M7A,M5A. Binding requirements: D19 / S3-AC-19 / T-19 / R-19, D15 / S3-AC-15 / T-15 / R-15.

- [ ] Implement optional/required authored presentation and canonical terminal output policy, presence/format bounded repair when required, reuse existing assistant content when possible.

- [ ] Test no extra default model call, no fabrication, machine canonical value vs human text and old behavior.

- [ ] **Verification / exit gate:** Readability and structured stdout/host/report compliance with tests. Run applicable T checks and independent review per common rules; link actual evidence.


### M7C: Authored clarification and continuation behavior

> Scope note: Generic waiting/clarification/handoff semantics distinguish approval, failure and completion; reconnect safely through context and current state.
>
> Dependencies: M7A,M5B. Binding requirements: D16 / S3-AC-16 / T-16 / R-16, D19 / S3-AC-19 / T-19 / R-19, D18 / S3-AC-18 / T-18 / R-18.

- [ ] Decide authored clarification/continuation contract from M6A; implement generic waiting/handoff and status/schema if justified, preserve existing terminals.

- [ ] Test repeated question, new Run via entry with current state, no auto approval, deny/interrupt and restart; defer complex suspension unless required.

- [ ] **Verification / exit gate:** Question and status compatible across surfaces; conditional scope documented. Run applicable T checks and independent review per common rules; link actual evidence.


### M7D: Checkpoint descriptions and approval evidence

> Scope note: Authored description and appropriate structured request context; actual scope/action/recipient/data, reviewable reason, decision returned and respected; denial and retry.
>
> Dependencies: M7A,M5B. Binding requirements: D20 / S3-AC-20 / T-20 / R-20.

- [ ] Add checkpoint authored descriptions and validated request evidence fields where justified; display actual action/scope/args/evidence and reason in TUI/headless/SDK.

- [ ] Bind decisions to reviewed inputs/version/state; existing MFA, denial/pending/timeouts and changed args require fresh decision; no automatic grant.

- [ ] **Verification / exit gate:** Test approval accept/deny/changed input/cancel, readable request and machine result. Run applicable T checks and independent review per common rules; link actual evidence.


### M7E: Capability declarations / grants (conditional)

> Scope note: If justified by trust review, portable enumerated declarations incl. Tool action variability and credential needs; declare vs grant vs enforced explicit.
>
> Dependencies: M1F,M6A,M7D. Binding requirements: D20 / S3-AC-20 / T-20 / R-20, D05 / S3-AC-05 / T-05 / R-05, D18 / S3-AC-18 / T-18 / R-18.

- [ ] Decide portable enums and scopes/grants before freeze; if adopted, implement shared normative/validator/Runner/UI semantics and explicit declared/granted/enforced distinctions.

- [ ] Test unknown enum, legacy owner/env, excessive privileges and actual enforcement where promised; if not adopted record rationale and residual risk.

- [ ] **Verification / exit gate:** Owner-reviewed decision and evidence; no free-text entitlement or overclaim. Run applicable T checks and independent review per common rules; link actual evidence.


### M7F: Action-level approvals (conditional)

> Scope note: Assess per-input action policies vs phase-level approval; implement only enforceable bounded mechanism, never infer safety solely from description.
>
> Dependencies: M7D,M7E. Binding requirements: D20 / S3-AC-20 / T-20 / R-20, D05 / S3-AC-05 / T-05 / R-05.

- [ ] Evaluate deterministic per-input action variability, blanket fallback and phase policies; if adopted map actual action args to approval/checkpoint and enforce at dispatch.

- [ ] Test read/write modes of same Tool, changed arguments, unknown action, denial and no bypass or approval reuse; otherwise document limits.

- [ ] **Verification / exit gate:** Conditional disposition or tested bounded action policy; first-party separate read/write preferred. Run applicable T checks and independent review per common rules; link actual evidence.


### M7G: Authored MCP imports (conditional)

> Scope note: If adopted in 1.1.0, portable authored requirement/default import semantics, consumer overrides/auth/permission, effective phase/allowlist; do not overload 1.0 export semantics.
>
> Dependencies: M6A,M6B,M7E. Binding requirements: D23 / S3-AC-23 / T-23 / R-23, D18 / S3-AC-18 / T-18 / R-18.

- [ ] Decide authored MCP import contract distinct from exports; if adopted model portable required/optional/default requirements, consumer override/auth/runtime permission and scoped visibility.

- [ ] Test normative fixtures/consumers incl missing credentials/changed discovery/old export; coordinate M9A/B runtime; no external lock provenance.

- [ ] Otherwise retain config-based imports with documented decision.

- [ ] **Verification / exit gate:** Candidate contract and runtime probe or evidence-backed exclusion before freeze. Run applicable T checks and independent review per common rules; link actual evidence.


### M7H: Fully authored Template root contract

> Scope note: Required outcome: support provided renderable agent.json, dependency agreement, variable/conformance checks before publish and after generation. If authored contract changes, include here in 1.1; otherwise implementation in M9C.
>
> Dependencies: M6A,M6B,M6C,M6D. Binding requirements: D22 / S3-AC-22 / T-22 / R-22, D18 / S3-AC-18 / T-18 / R-18.

- [ ] Determine whether provided renderable root requires normative change; implement schema/validation where needed, source agreement, variable and representative conformance fixtures.

- [ ] Ensure old synth-root Templates valid and invalid authored root not publishable; coordinate actual generation M9C before freeze.

- [ ] If Manager-only, record why portable schema unchanged; required generation outcome remains.

- [ ] **Verification / exit gate:** Actual rendered candidate + validators with invalid dependency/path/variable tests; freeze ledger updated. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 8: Unpublished local composition

### M8A: Local source resolution and workspace dependency graph

> Scope note: Explicit local-vs-Registry selection, exact version/identity, transitive composition across applicable kinds; Manager-controlled local source mapping, no false registry provenance. Clarify lock/frozen/source-change semantics and mixed standards.
>
> Dependencies: M1G,M2B,M6C. Binding requirements: D21 / S3-AC-21 / T-21 / R-21, D06 / S3-AC-06 / T-06 / R-06, D18 / S3-AC-18 / T-18 / R-18.

- [ ] Design explicit local source map and graph/lock identity, relative/absolute policy and frozen/stale/hash semantics; no invented published digest/provenance.

- [ ] Implement selected local transitive graph across applicable kinds, cycle/mismatch/missing/multiple version and local/published precedence.

- [ ] Test clone/relocation and older readers; coordinate candidate mixed-version probes prior to freeze.

- [ ] **Verification / exit gate:** Resolve+inspect deterministic exact local/mixed graph and negative fixtures. Run applicable T checks and independent review per common rules; link actual evidence.


### M8B: Local Component readiness and runtime preparation

> Scope note: Tool Python/Node runtime and dependency preparation, Knowledge builds and other generated artifacts; appropriate validation, install/build semantics. Split executable vs generated artifact work if necessary.
>
> Dependencies: M8A. Binding requirements: D21 / S3-AC-21 / T-21 / R-21.

- [ ] Prepare Python/Node Tool runtimes and generated Knowledge/Memory metadata/artifacts using existing install/build/uv rules; do not silently execute arbitrary code.

- [ ] Test stale/missing build and incompatible runtime; split executable/generated work if sizable.

- [ ] **Verification / exit gate:** Local components usable without publish, readiness distinguishes failures. Run applicable T checks and independent review per common rules; link actual evidence.


### M8C: Harness local composition support

> Scope note: Resolve and execute local + published Components, inherited bindings, edits/restart, correct graph/readiness, not registry-only assumptions.
>
> Dependencies: M8A,M8B,M3F. Binding requirements: D21 / S3-AC-21 / T-21 / R-21, D06 / S3-AC-06 / T-06 / R-06, D09 / S3-AC-09 / T-09 / R-09.

- [ ] Wire Harness local graph exact Tool+Skill/Loop/Profile/Knowledge/Memory dependencies, dynamic edit/stale/restart handling and source visibility.

- [ ] Verify phase restrictions, local/published coexist and preflight useful remediation; no Registry-only assumptions.

- [ ] **Verification / exit gate:** Actual local multi-kind Agent Run, correct graph and traces. Run applicable T checks and independent review per common rules; link actual evidence.


### M8D: SDK local composition support

> Scope note: Consistent local inspection/resolution and execution through Node and Python host surfaces; clear unsupported state.
>
> Dependencies: M8C,M6E. Binding requirements: D21 / S3-AC-21 / T-21 / R-21, D14 / S3-AC-14 / T-14 / R-14.

- [ ] Extend both SDK loaders/host interfaces for selected local/published graph, explicit unsupported/stale states and matching CLI behavior.

- [ ] Test inspection not executing, host actual Run and lock/source compatibility.

- [ ] **Verification / exit gate:** Node/Python local fixture and actual machine protocol compatibility. Run applicable T checks and independent review per common rules; link actual evidence.


### M8E: Local-to-publish lifecycle

> Scope note: Local lint/package/dry run without required Registry auth; ordered publication of dependencies, validation against actual distributable graph; preserve original local files & immutable published versions.
>
> Dependencies: M8A,M8B,M6D. Binding requirements: D21 / S3-AC-21 / T-21 / R-21, D28 / S3-AC-28 / T-28 / R-28.

- [ ] Separate local lint/package/dry-run from actual remote publish auth; only network when unresolved remote dependencies genuinely needed.

- [ ] Enforce published dependency order/distributable graph/source refs; validate packaged artifact/Registry independent checks, preserve source and old versions.

- [ ] Test logged-out local artifact and expected rejection for unpublished paths/identity/duplicate version.

- [ ] **Verification / exit gate:** Local package artifact and proof of publication eligibility vs real publication, no false provenance. Run applicable T checks and independent review per common rules; link actual evidence.


### M8F: Local iterative development proof

> Scope note: Create/edit/add/remove/version/dependency/restore/clone, multiple unpublished Components, clean repro; no publish prerequisite.
>
> Dependencies: M8C,M8D,M8E. Binding requirements: D21 / S3-AC-21 / T-21 / R-21, D02 / S3-AC-02 / T-02 / R-02.

- [ ] Execute fresh workspace build/edit/add/remove/version/frozen failure/restore/clone with multiple unpublished Components; verify mixed standards and affected SDK/CLI.

- [ ] Capture actual no-publish workflow, failure and setup timing; persist reproducible fixture.

- [ ] **Verification / exit gate:** Clean consumer local proof, no mandatory login/publish. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 9: MCP and generated workspace experience

### M9A: Real MCP compatibility audit

> Scope note: Real HTTP/stdio transport and authentication, lifecycle/discovery/schema translation, require no GitHub-specific Runner hacks. Keep exported AgentPM surfaces distinct.
>
> Dependencies: M1F,M3E,M7G. Binding requirements: D23 / S3-AC-23 / T-23 / R-23.

- [ ] Audit actual stdio/HTTP MCP protocol, auth/headers/lifecycle/schema, existing exports, tool origin and real provider docs; choose GitHub read-only setup approach.

- [ ] Define supported/unsupported transport schema and fixture server; avoid GitHub-specific Runner pathways.

- [ ] **Verification / exit gate:** Transport/auth/capability matrix and scoped fixes. Run applicable T checks and independent review per common rules; link actual evidence.


### M9B: MCP import readiness and trust hardening

> Scope note: Credentials, missing expected Tools, unexpected additions, phase allowlists, identity collision, timeout/cancel/large result and failure reporting; expose origin/provenance accurately. Implement conditional authored imports under M7G if adopted.
>
> Dependencies: M9A,M7G,M2C. Binding requirements: D23 / S3-AC-23 / T-23 / R-23, D05 / S3-AC-05 / T-05 / R-05, D20 / S3-AC-20 / T-20 / R-20.

- [ ] Implement discovery/readiness/auth/env and effective phase/allowlist, identity collision/missing/unexpected Tool, scoped policy and origin display.

- [ ] Handle timeout/cancel/large result/untrusted data, 401/denied and cleanup; implement authored import if adopted.

- [ ] Test fixture and authorized read call; preserve export behavior.

- [ ] **Verification / exit gate:** MCP import success+failure evidence and explicit external provenance. Run applicable T checks and independent review per common rules; link actual evidence.


### M9C: Fully authored Template generation and conformance

> Scope note: Implement/complete M7H outcome; render root, reconcile deps and variables, validate publishable scaffold, consumer output and lock; preserve current synthesized root default.
>
> Dependencies: M7H,M8A,M8E. Binding requirements: D22 / S3-AC-22 / T-22 / R-22, D18 / S3-AC-18 / T-18 / R-18.

- [ ] Implement optional supplied renderable root with actual dependency/range/kind/standard/variable agreement, pack/Registry validation, representative conformance; no bad root publish.

- [ ] Preserve synth default, safe paths/no overwrite, consumer full render, lint/resolved/lock, rollback on invalid render.

- [ ] Rerun actual candidate schema/Manager/Registry freeze probe with generated workspace.

- [ ] **Verification / exit gate:** Both Template paths work, invalid scaffold fails before publish and negative render is safe. Run applicable T checks and independent review per common rules; link actual evidence.


### M9D: Template and local Harness lifecycle

> Scope note: Discovery of generated config and selected local Agent, entrypoints for runtime credentials, scopes and provider setup, no undeclared execution; retire unnecessary setup scripts in selected examples.
>
> Dependencies: M9C,M3G,M8C,M9B. Binding requirements: D22 / S3-AC-22 / T-22 / R-22, D09 / S3-AC-09 / T-09 / R-09.

- [ ] Generate usable config/local Agent selection/project scope, entrypoint credential/model/provider setup, existing defaults; no undeclared execution.

- [ ] Remove unnecessary selected setup scripts only after equivalent output tests; preserve old templates.

- [ ] **Verification / exit gate:** Fresh generated workspace reaches truthful preflight with minimal documented steps. Run applicable T checks and independent review per common rules; link actual evidence.


### M9E: Cross-surface generated workspace proof

> Scope note: TUI/headless/SDK-hosted clean workflow, local+published graph and controlled MCP fixture, negative cases; close remaining prerequisites for GitHub proof.
>
> Dependencies: M8F,M9D. Binding requirements: D21 / S3-AC-21 / T-21 / R-21, D22 / S3-AC-22 / T-22 / R-22, D23 / S3-AC-23 / T-23 / R-23, D02 / S3-AC-02 / T-02 / R-02.

- [ ] Run clean generated workspace mixed local/published graph and controlled MCP fixture across TUI/headless/SDK host; test denied/missing credential and malformed template.

- [ ] Record candidate contract closure and actual prerequisites for GitHub.

- [ ] **Verification / exit gate:** Band 4 proof and updated freeze ledger; candidate consumer readiness evident. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 10: GitHub MCP-backed flagship proof

### M10A: GitHub workflow scope and Component inventory

> Scope note: Useful maintainer/triage workflow and integration contract; audit existing devwork Components, avoid duplicate GitHub capabilities; choose reusable dependencies.
>
> Dependencies: M9A,M1C. Binding requirements: D24 / S3-AC-24 / T-24 / R-24, D02 / S3-AC-02 / T-02 / R-02.

- [ ] Choose authorized useful read-only maintainer workflow and actual MCP server/tools; inventory devwork and reusable Components, avoid inherited duplicate GitHub calls.

- [ ] Define scope, evidence/report, read-only allowlist/negative tests, namespace and dependencies; get owner confirmation.

- [ ] **Verification / exit gate:** Workflow specification, real source/credential setup and exact inventory. Run applicable T checks and independent review per common rules; link actual evidence.


### M10B: Reusable triage Skill/Tool improvements

> Scope note: Separate procedure from source-specific access as appropriate; robust data/formatting Tool where useful; test and publish reviewed dependencies in order.
>
> Dependencies: M10A,M9B. Binding requirements: D24 / S3-AC-24 / T-24 / R-24, D27 / S3-AC-27 / T-27 / R-27, D29 / S3-AC-29 / T-29 / R-29.

- [ ] Improve/create justified reusable triage Skills, structured data/format Tools separating procedure from GitHub access; test scoped read-only inheritance independently.

- [ ] Prepare exact versions and dependency-order publication when standard and readers ready.

- [ ] **Verification / exit gate:** Independent reuse and scenario fixtures; no duplicate network or write capability. Run applicable T checks and independent review per common rules; link actual evidence.


### M10C: Maintainer guidance and composition

> Scope note: Profile, Knowledge/Context if useful, Loop, phase bindings and read-only capability decisions; publish valid reusable Components; no need to use every kind.
>
> Dependencies: M10B,M7A,M7D. Binding requirements: D24 / S3-AC-24 / T-24 / R-24, D19 / S3-AC-19 / T-19 / R-19, D29 / S3-AC-29 / T-29 / R-29.

- [ ] Compose Profile/Loop and optional Context/Knowledge using scoped phases, read-only actual MCP capability; useful triage evidence and terminal presentation.

- [ ] Verify valid candidate artifacts with transition schema and no need for all kinds; freeze probe and reviewed package versions.

- [ ] **Verification / exit gate:** Actual authored role/loop, deterministic tests, correct scope and approvals. Run applicable T checks and independent review per common rules; link actual evidence.


### M10D: GitHub MCP-backed Template

> Scope note: Generated local authored Agent, runtime-ready config, credential entrypoints, minimal setup, README customization guidance; namespace @integrations if maintained integration purpose.
>
> Dependencies: M10C,M9E. Binding requirements: D24 / S3-AC-24 / T-24 / R-24, D22 / S3-AC-22 / T-22 / R-22, D23 / S3-AC-23 / T-23 / R-23.

- [ ] Create maintained integration-focused Template with provided root, exact deps, runtime-ready generic config and safe credential entrypoints.

- [ ] README normal install/new/run, customization to add writes under user's control, real setup and limitation; conformance package before publish.

- [ ] **Verification / exit gate:** Generated local Agent from candidate then released artifact, no special Runner. Run applicable T checks and independent review per common rules; link actual evidence.


### M10E: Clean published Template verification

> Scope note: Actual external GitHub read-only run on authorized repo, safe context/follow-up, deterministic fixtures for CI, failure cases, applicable TUI/headless/SDK; record real evidence.
>
> Dependencies: M10D. Binding requirements: D24 / S3-AC-24 / T-24 / R-24, D02 / S3-AC-02 / T-02 / R-02.

- [ ] Verify dependency-ordered published Template from clean consumer after release gate; real authorized read-only GitHub repo evaluation, no remote writes; report actual useful outcome.

- [ ] CI fixture plus credential/denied tool/network/phase/failure tests and supported TUI/headless/host flows; record costs/constraints.

- [ ] **Verification / exit gate:** Real external read evidence and clean released artifacts, no mocked claims. Run applicable T checks and independent review per common rules; link actual evidence.


### M10F: GitHub product proof/handoff

> Scope note: Record reproducible workflow and measured setup/time, sanitized recordings, documentation/editorial signoff, Stage 5-ready proof record and learnings fed to later Developer work.
>
> Dependencies: M10E. Binding requirements: D24 / S3-AC-24 / T-24 / R-24, D34 / S3-AC-34 / T-34 / R-34.

- [ ] Capture reproducible workflow/setup/time/evidence and sanitized proof assets; note remaining friction for Developer and Stage 5.

- [ ] Owner editorial signoff and exact version/current docs verification; release independently once safe.

- [ ] **Verification / exit gate:** Band 5 proof record and Stage 5 handoff; GitHub first official flagship. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 11: Registry/docs API and discovery Tools

### M11A: API authentication and credential design

> Scope note: Confirm current website/internal key and PAT/permissions, public/private namespace discovery; resolve credentials outside model-visible arguments, no reuse of website secret. Generic supported mechanism based on M1F/M2C.
>
> Dependencies: M1F,M2C. Binding requirements: D25 / S3-AC-25 / T-25 / R-25, D05 / S3-AC-05 / T-05 / R-05.

- [ ] Inspect actual web internal key, PAT/auth/ACL and credentials for public/private calls; choose generic out-of-model credential mechanism, never ship website key.

- [ ] Test token resolution/out-of-scope/rotation/revocation, no secret in prompt args/environment leakage/error/reports; owner scope decision.

- [ ] **Verification / exit gate:** Auth/credential contract with negative tests and public/private examples. Run applicable T checks and independent review per common rules; link actual evidence.


### M11B: Registry discovery and inspection API hardening

> Scope note: Reuse current search/detail/health endpoints, extend justified contracts, auth/visibility/filter/source semantics; selected exact identity and evidence; independently test API.
>
> Dependencies: M11A,M6D. Binding requirements: D25 / S3-AC-25 / T-25 / R-25, D06 / S3-AC-06 / T-06 / R-06.

- [ ] Extend only justified existing discovery/detail/health/version/namespace/dependency APIs; version exact selection/provenance, filter/paging and structured error contracts.

- [ ] Test public no auth and authorized private/denied users, cache visibility and no private enumeration, old clients.

- [ ] **Verification / exit gate:** API tests on disposable DB and independently useful contract. Run applicable T checks and independent review per common rules; link actual evidence.


### M11C: Documentation search/read and standard inspection APIs

> Scope note: Reuse current docs infrastructure or add precise raw/documented endpoints if necessary, current version links and normativity; not a separate Developer API.
>
> Dependencies: M11A. Binding requirements: D26 / S3-AC-26 / T-26 / R-26, D25 / S3-AC-25 / T-25 / R-25.

- [ ] Verify current versioned docs/MDX/search/standard sources; add bounded precise search/read/raw endpoint if needed with stable source links/version and normative labels.

- [ ] Test version mismatch/not-found/cache/size/citation and existing docs rendering; no Developer API or arbitrary URL fetch.

- [ ] **Verification / exit gate:** Exact source retrieval API independently usable and source precedence documented. Run applicable T checks and independent review per common rules; link actual evidence.


### M11D: API operating envelope and cache/rate limits

> Scope note: Measure existing Render 0.5 CPU/512 MB instance, Gunicorn concurrency, caching and request/latency/resource/failure limits; optimize or explicitly justify capacity change; no assumed paid upgrade.
>
> Dependencies: M11B,M11C. Binding requirements: D25 / S3-AC-25 / T-25 / R-25.

- [ ] Measure current Render-like 0.5 CPU/512MB and actual Gunicorn worker setup from safe staging/local; query fanout, cold/warm cache, response size, CPU/RAM/latency/error/concurrency and limits.

- [ ] Optimize bounded hot paths, cache per-principal/exact version and rate limits; no unapproved production load or paid upgrade.

- [ ] Record safe operating envelope and owner escalation threshold.

- [ ] **Verification / exit gate:** Reproducible measurements, cost tradeoff and no invented capacity claim. Run applicable T checks and independent review per common rules; link actual evidence.


### M11E: Registry discovery Tool packages

> Scope note: Separate search, inspect/detail, health and relevant identity/version capabilities with structured contracts and credentials handled out-of-band. Test independent consumption.
>
> Dependencies: M11B,M11D. Binding requirements: D25 / S3-AC-25 / T-25 / R-25, D28 / S3-AC-28 / T-28 / R-28.

- [ ] Create narrow registry search, inspect/read exact version, health and necessary namespace/version/deps Tool packages, independent structured I/O, no model credential params.

- [ ] Test public/private authorized and denied, paging/rate/bounds, provenance; reuse ordinary client library and prepare official dependency versions.

- [ ] **Verification / exit gate:** Standalone CLI/SDK use of discovery Tools without Developer. Run applicable T checks and independent review per common rules; link actual evidence.


### M11F: Docs retrieval Tool packages

> Scope note: Separate docs-search/read and standard-inspect capabilities; precise source/citation/output, no embedding-provider prerequisite, independently consumable.
>
> Dependencies: M11C,M11D. Binding requirements: D26 / S3-AC-26 / T-26 / R-26, D28 / S3-AC-28 / T-28 / R-28.

- [ ] Separate docs-search/docs-read/standard-inspect Tools with precise source/version/heading/citation, clear errors and bounds.

- [ ] Test independent no embedding, exact version, stale or conflicting source and malformed request; prepare publication with proper versions.

- [ ] **Verification / exit gate:** Grounded retrieval from exact source and reusable Tool tests. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 12: Reusable workspace and document Tools

### M12A: Workspace read/search/list Tool packages

> Scope note: Separate bounded file read/list/search capabilities, generic contracts, path/symlink/size errors enforced; no unbounded access promise.
>
> Dependencies: M1F,M2C. Binding requirements: D27 / S3-AC-27 / T-27 / R-27, D05 / S3-AC-05 / T-05 / R-05.

- [ ] Create separate bounded list/tree/read/search/glob Tools as appropriate, generic schemas, canonical path/size/encoding and result limits.

- [ ] Test traversal/symlink/absolute/out-of-scope, binary and missing/oversized files; no network or unrestricted workspace access claim.

- [ ] **Verification / exit gate:** Standalone valid/invalid Tool results and confinement evidence. Run applicable T checks and independent review per common rules; link actual evidence.


### M12B: Workspace write/edit Tool packages

> Scope note: Separate create/edit/patch operations, safe workspace boundary and clear structured diff/failure, approval-aware mutation, no model-secret leakage.
>
> Dependencies: M12A,M7D. Binding requirements: D27 / S3-AC-27 / T-27 / R-27, D20 / S3-AC-20 / T-20 / R-20.

- [ ] Create distinct write/create/edit/patch capability with explicit path checks at action time, concurrency/diff/atomic failure and actual changed paths.

- [ ] Test symlink escape, patch conflict, no overwrite unrelated state, authorization/denial/error; no global inheritance.

- [ ] Share library when useful, keep narrow contracts.

- [ ] **Verification / exit gate:** Real temp-workspace mutations and unchanged prohibited targets. Run applicable T checks and independent review per common rules; link actual evidence.


### M12C: Structured process execution Tool

> Scope note: Executable + args with bounded scope, cwd/env/time/outputs, no unrestricted shell Tool; authorization and cancellation.
>
> Dependencies: M1F,M2C,M3E. Binding requirements: D27 / S3-AC-27 / T-27 / R-27, D05 / S3-AC-05 / T-05 / R-05, D10 / S3-AC-10 / T-10 / R-10.

- [ ] Structured executable+argv/cwd, bounded env/time/output and executable policy; no arbitrary shell string; actual exit/stdout/stderr structured/redacted.

- [ ] Test injection/option escape/policy, out-of-scope cwd, secrets, cancellation and uncertain effects; document residual arbitrary executable privilege.

- [ ] **Verification / exit gate:** Controlled process tests, cancellation and safe failure. Run applicable T checks and independent review per common rules; link actual evidence.


### M12D: Document conversion/chunking Tool packages

> Scope note: Audit/reuse/improve existing document-convert and markdown-chunk or replace where justified; robust contracts, reproducible chunk/provenance, platform/error cases.
>
> Dependencies: M1C,M12A. Binding requirements: D27 / S3-AC-27 / T-27 / R-27, D26 / S3-AC-26 / T-26 / R-26.

- [ ] Review existing document-convert and markdown-chunk; improve/reuse or create independent production contracts with provenance/offset/chunk IDs, limits/platform and errors.

- [ ] Test realistic docs, determinism/invalid/large input and independent CLI/SDK consumption; preserve historical versions.

- [ ] **Verification / exit gate:** Conversion/chunk correctness and reusable published-ready artifacts. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 13: CLI-backed development lifecycle Tools

### M13A: CLI-backed authoring/install Tool packages

> Scope note: Scaffold/init/new/install/update/inspect through existing supported CLI contracts, structured output and local/published identity; no duplicate resolver.
>
> Dependencies: M8A,M8E,M12C. Binding requirements: D28 / S3-AC-28 / T-28 / R-28, D21 / S3-AC-21 / T-21 / R-21.

- [ ] Wrap actual supported CLI init/new/install/update/inspect/resolve contracts, use structured outputs not duplicate resolver, exact source/identity and diagnostics.

- [ ] Validate local/published and missing deps, old CLI/minimum version; separate read from mutation, deliberate auth.

- [ ] **Verification / exit gate:** Standalone fixture author/install/inspect with actual CLI and lock evidence. Run applicable T checks and independent review per common rules; link actual evidence.


### M13B: CLI-backed lint/validation Tool packages

> Scope note: Author/packaged/conformance levels and useful diagnostics/repair information; supports local development and valid non-executable definitions.
>
> Dependencies: M13A,M6C. Binding requirements: D28 / S3-AC-28 / T-28 / R-28, D18 / S3-AC-18 / T-18 / R-18.

- [ ] Wrap lint/validation levels (standalone/packaged/resolved) with structured field diagnostics, actual graph files and kind/version; no invented conformance data.

- [ ] Test valid non-executable metadata, malformed/unsupported/mixed graph, failure codes and repair hints.

- [ ] **Verification / exit gate:** Real CLI diagnostic results and correct distinction validation/readiness. Run applicable T checks and independent review per common rules; link actual evidence.


### M13C: CLI-backed package preparation and publication Tools

> Scope note: Local package/dry-run without login; optional guarded real publication, exact namespace/version/authorization, no silent re-publish. Separate read-only and mutation capabilities.
>
> Dependencies: M13B,M8E,M11A. Binding requirements: D28 / S3-AC-28 / T-28 / R-28, D20 / S3-AC-20 / T-20 / R-20, D21 / S3-AC-21 / T-21 / R-21.

- [ ] Separate offline package/dry-run from authenticated publish, check distributable deps/namespace/version/approval/current artifact and receipt; no model PAT or silent re-publish.

- [ ] Test no login local, denial/missing auth, unpublished dep and attempt duplicate version; fixture/staging actual action only authorized.

- [ ] **Verification / exit gate:** Packaged artifact and guarded real publication interface/negative tests. Run applicable T checks and independent review per common rules; link actual evidence.


### M13D: Tool and Agent verification Tool packages

> Scope note: CLI run and headless Harness checks, report interpretation, SDK Node/Python tests as appropriate; actual execution vs readiness.
>
> Dependencies: M13A,M5A,M8D. Binding requirements: D28 / S3-AC-28 / T-28 / R-28, D15 / S3-AC-15 / T-15 / R-15.

- [ ] Wrap CLI run and headless Agent execution, reports/status and appropriate SDK test execution; capture actual exit/test evidence, limits and cancellations.

- [ ] Test success/failure vs preflight only, typed machine/human distinction, no fake result.

- [ ] **Verification / exit gate:** Independent Tool and Agent tested via CLI and SDK. Run applicable T checks and independent review per common rules; link actual evidence.


### M13E: Knowledge and Memory lifecycle Tool packages

> Scope note: Build/inspect/query/validate Knowledge and inspect Memory contracts/lifecycle surfaces, existing CLI capabilities; no new general memory runtime.
>
> Dependencies: M13A,M3D,M8B. Binding requirements: D28 / S3-AC-28 / T-28 / R-28, D30 / S3-AC-30 / T-30 / R-30.

- [ ] Wrap existing Knowledge build/inspect/query/validate and Memory blueprint metadata/contract/lifecycle surfaces with precise evidence; no new private runtime.

- [ ] Test local Knowledge metadata/build/provider mismatch and native Memory supported operations; explicitly unsupported operations.

- [ ] **Verification / exit gate:** Actual build/query/inspect output and native lifecycle evidence where applicable. Run applicable T checks and independent review per common rules; link actual evidence.


### M13F: Independent contract and security verification

> Scope note: Publish/select exact versions of reusable Tools in dependency order; validate model-facing vs human-facing results, scope/permissions and SDK/headless reuse without Developer.
>
> Dependencies: M11E,M11F,M12B,M12C,M12D,M13B,M13C,M13D,M13E. Binding requirements: D27 / S3-AC-27 / T-27 / R-27, D28 / S3-AC-28 / T-28 / R-28, D05 / S3-AC-05 / T-05 / R-05.

- [ ] Review independently each reusable Tool's kind/contracts/README/license/tests/auth/limits/platform, model-oriented result and human clarity; exact package versions, publish after deps and freeze gate as applicable.

- [ ] Verify clean CLI/SDK execution without Developer, signed/provenance and immutable source; no broad untested quality claim.

- [ ] **Verification / exit gate:** Band 6 production-quality package inventory and standalone verification. Run applicable T checks and independent review per common rules; link actual evidence.


### M13G: Developer Tool inventory integration

> Scope note: Record mapping of required capabilities, appropriate scopes, dependencies, APIs and reusable Tool versions. No global binding of every capability.
>
> Dependencies: M13F. Binding requirements: D28 / S3-AC-28 / T-28 / R-28, D31 / S3-AC-31 / T-31 / R-31.

- [ ] Map Developer needed capabilities to exact packages/phase access, contract shapes, APIs, errors, credentials, reuse vs new; identify remaining gaps and finite scope.

- [ ] Inspect inherited Skill mappings before M14/M15; use normal graph and reserve writes/publish phases.

- [ ] **Verification / exit gate:** Versioned inventory/binding matrix and candidate contract probe input. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 14: Reusable authoring and Developer Components

### M14A: Artifact authoring Skills — Agent/Loop/Profile

> Scope note: Reusable authoring procedures with APDS-specific checks, independent of Developer; split per kind if needed.
>
> Dependencies: M6A,M13G. Binding requirements: D29 / S3-AC-29 / T-29 / R-29, D18 / S3-AC-18 / T-18 / R-18.

- [ ] Author reusable Agent/Loop/Profile Skills with APDS version/transition/binding and explicit validation steps, no hidden privilege; split by artifact if necessary.

- [ ] Test independently and inherited Tool visibility, current source citations and failure/procedure clarity.

- [ ] **Verification / exit gate:** Valid packaged Skills and independent authoring scenario per kind. Run applicable T checks and independent review per common rules; link actual evidence.


### M14B: Artifact authoring Skills — Tool/Skill/Template

> Scope note: Contracts, scoped Tool inheritance, generated workspace and verification/publishable moment.
>
> Dependencies: M13G,M9C. Binding requirements: D29 / S3-AC-29 / T-29 / R-29, D22 / S3-AC-22 / T-22 / R-22, D27 / S3-AC-27 / T-27 / R-27.

- [ ] Author Tool/Skill/Template Skills with schema/input-output, test/packaging, inherited scope and provided-root validation; publishable moment advice.

- [ ] Check actual independent authoring procedures and no global mutation Tool leak.

- [ ] **Verification / exit gate:** Valid reusable Skills with representative author/test fixture. Run applicable T checks and independent review per common rules; link actual evidence.


### M14C: Artifact authoring Skills — Knowledge/Memory

> Scope note: Correct vector/context, embedding build and Memory Blueprint native lifecycle operations/trigger semantics; tests and constraints.
>
> Dependencies: M13E,M13G. Binding requirements: D29 / S3-AC-29 / T-29 / R-29, D30 / S3-AC-30 / T-30 / R-30.

- [ ] Author Knowledge/Memory Skills covering context/vector, build identity, native Memory scopes/triggers/ops/retention, validation and lifecycle tests.

- [ ] Prove through actual authoring/build/native fixture; no fabricated ops or context persistence advice.

- [ ] **Verification / exit gate:** Valid reusable Skills and correct native operation evidence. Run applicable T checks and independent review per common rules; link actual evidence.


### M14D: Development workflow Skills

> Scope note: Learn/discover/reuse and plan/build/maintain/check/deliver/publish procedures, proactive guidance and verification, no unauthorized actions. Scope write-capable inherited Tools narrowly.
>
> Dependencies: M14A,M14B,M14C. Binding requirements: D29 / S3-AC-29 / T-29 / R-29, D31 / S3-AC-31 / T-31 / R-31.

- [ ] Author workflow procedures for Learn/discover/reuse, plan/build/maintain/verify/deliver/publish; clarify and proactive publishable moment, bounded action and actual tests.

- [ ] Audit phase inheritance and scopes; verify no global mutation solely because instructions useful.

- [ ] **Verification / exit gate:** Independent procedure tests and phase capability table. Run applicable T checks and independent review per common rules; link actual evidence.


### M14E: Developer reference Profile

> Scope note: AgentPM-specialized identity, collaborative default and bounded autonomy, code support scoped to AgentPM; authority, escalation, citations, helpful non-advisory operation.
>
> Dependencies: M14D. Binding requirements: D29 / S3-AC-29 / T-29 / R-29, D32 / S3-AC-32 / T-32 / R-32.

- [ ] Author normal Instruction Profile: equal Learn/Build/Maintain, collaborative default plus bounded autonomous work, AgentPM code only, source authority, actual verification and escalation.

- [ ] Test load and representative behavior; avoid formal modes or specialized Harness feature.

- [ ] **Verification / exit gate:** Valid Profile and rubric-ready behavior examples. Run applicable T checks and independent review per common rules; link actual evidence.


### M14F: Developer Knowledge packages

> Scope note: Evaluate vector agentpm-docs plus compact Context reference; version/source precedence, precise docs-query fallback, embedding compatibility and current APDS. Refresh at release boundaries as needed.
>
> Dependencies: M11F,M3D,M14D. Binding requirements: D30 / S3-AC-30 / T-30 / R-30, D26 / S3-AC-26 / T-26 / R-26.

- [ ] Audit docs vector corpus/current exact versions, 19-probe baseline, create compact Context reference if appropriate; verify size/authority and no duplicate stale corpus.

- [ ] Configure matching embedding metadata, fallback precise tools, cite actual version and explicit degraded provider; refresh only after editorial gate.

- [ ] Test broad first-run and SDK load vs run misses and representative precise contract answers.

- [ ] **Verification / exit gate:** Knowledge/reference conformance and relevance/fallback evidence. Run applicable T checks and independent review per common rules; link actual evidence.


### M14G: Developer Memory Blueprint

> Scope note: Scoped persistent project/decision/artifact state and native lifecycle trigger/operation design; avoid redundant/stale content, privacy, distinguish conversation storage.
>
> Dependencies: M13E,M14C,M1G. Binding requirements: D30 / S3-AC-30 / T-30 / R-30, D11 / S3-AC-11 / T-11 / R-11, D18 / S3-AC-18 / T-18 / R-18.

- [ ] Author normal Memory Blueprint, project/artifact records and scoped native operations/triggers/retention, exact provenance/timestamp/fingerprint; global/phase participation and allowed spaces explicit.

- [ ] Exercise actual lifecycle eligible/ineligible ops, stale/delete/privacy and restart separation from conversations; never record secrets or transcript.

- [ ] Complete representative native Memory candidate freeze probe before publication.

- [ ] **Verification / exit gate:** Native operation traces and correct scope/state, no stale approval. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 15: Authored Developer Loop and publication

### M15A: Authored Developer Loop contract

> Scope note: New Loop package, transitions/outcomes with Understand routing through discovery/plan/build/verify/deliver/publish or clarify, bounded repair/retry and late publish route; use structured handoff.
>
> Dependencies: M13G,M14D,M14E,M14F,M14G,M7A,M7B,M7C,M7D. Binding requirements: D31 / S3-AC-31 / T-31 / R-31, D19 / S3-AC-19 / T-19 / R-19, D20 / S3-AC-20 / T-20 / R-20, D18 / S3-AC-18 / T-18 / R-18.

- [ ] Create new Loop transitions/outcomes/contracts from Understand to discover/plan/build/validate/test/deliver/optional publish, direct Learn and Maintain routes, clarification/revise/deny/limit/terminal edges.

- [ ] Define transition payloads and bounded failures, late publish current-state revalidation route rather than entire rebuild, never bypass declared gates.

- [ ] Prepare real candidate Agent fixture/binding and downstream freeze probe, not just diagram.

- [ ] **Verification / exit gate:** Executable Loop contract and candidate actual handoff evidence (M15B final matrix). Run applicable T checks and independent review per common rules; link actual evidence.


### M15B: Loop and phase-binding contract tests

> Scope note: Transition matrix incl. follow-up publish after prior delivery, no bypass approval or stale verification; exact result schemas and phase capability restrictions.
>
> Dependencies: M15A. Binding requirements: D31 / S3-AC-31 / T-31 / R-31, D19 / S3-AC-19 / T-19 / R-19, D20 / S3-AC-20 / T-20 / R-20, D06 / S3-AC-06 / T-06 / R-06.

- [ ] Run exhaustive declared phase/outcome edge matrix and representative actual execution: Learn direct, build revise/test fail, maintain, late publish after decline/restart/changed artifact, approve/deny, clarify and abort.

- [ ] Verify schema repairs, exact payload/identity and each scope including inherited/global Tools; no publish or writes in Learn/Discover.

- [ ] Complete freeze ledger with actual candidate usage from M16A representative Agent even if final journey refinement later.

- [ ] **Verification / exit gate:** Transition/binding coverage report and explicit late-publish/denial negative proof. Run applicable T checks and independent review per common rules; link actual evidence.


### M15C: Supporting package publication and provenance

> Scope note: Conformance, docs, dependency-ordered publication and independent usable packages; preserve exact pins and trusted fresh verification.
>
> Dependencies: M15B. Binding requirements: D29 / S3-AC-29 / T-29 / R-29, D30 / S3-AC-30 / T-30 / R-30, D31 / S3-AC-31 / T-31 / R-31, D18 / S3-AC-18 / T-18 / R-18.

- [ ] Validate all support packages via actual CLI/Registry corpus and packaged/resolved graph, review quality/README and exact published version order; after freeze, publish dependency first.

- [ ] Fresh consume independently, record provenance and failures; no historical artifact mutation.

- [ ] **Verification / exit gate:** Band 7 reviewed released Components; standard gate honored. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 16: Developer Agent and core journeys

### M16A: Compose Developer Agent and binding graph

> Scope note: Normal authored Agent Package with exact resolved Loop/Tool/Skill/Knowledge/Profile/Memory bindings; conditional access by phase, no special Harness abilities.
>
> Dependencies: M15A,M15B. Binding requirements: D32 / S3-AC-32 / T-32 / R-32, D31 / S3-AC-31 / T-31 / R-31, D18 / S3-AC-18 / T-18 / R-18.

- [ ] Compose normal Agent Package with exact selected Loop/Skill/Tool/Knowledge/Profile/Memory, phase-specific restrictions and no privileged implementation.

- [ ] Build representative candidate graph early for freeze probe without waiting for M15C publication; later resolve official immutable dependencies and prove clean install.

- [ ] **Verification / exit gate:** Ordinary graph exact scope and candidate/released evidence distinguished. Run applicable T checks and independent review per common rules; link actual evidence.


### M16B: Learn journey

> Scope note: Grounded help with citations and fallback docs/current Registry, headless machine consumption by external coding agents, honest unsupported/unknown.
>
> Dependencies: M16A,M14F. Binding requirements: D32 / S3-AC-32 / T-32 / R-32, D26 / S3-AC-26 / T-26 / R-26.

- [ ] Test Learn grounded direct answers, discovery/reuse, docs vs standards/current source and unknown fallback; use same Domain Profile/Loop, no writes.

- [ ] Verify ordinary headless machine entry for other coding agents and degraded embedding/auth; no separate MCP service.

- [ ] **Verification / exit gate:** Actual useful Learn result and source/version citations. Run applicable T checks and independent review per common rules; link actual evidence.


### M16C: Build journey

> Scope note: Discover/reuse before create; clarify, plan, implement and edit AgentPM code, local install/validate/execute and deliver tested artifact, bounded failures.
>
> Dependencies: M16A,M8F,M13F. Binding requirements: D32 / S3-AC-32 / T-32 / R-32, D21 / S3-AC-21 / T-21 / R-21, D28 / S3-AC-28 / T-28 / R-28.

- [ ] Test Build real package from intent, discover/reuse before create, clarify/plan/write normal workspace, validate/package and run/SDK test as applicable.

- [ ] Repair bounded failed validation/test, stop with honest evidence; keep local accountless when remote not needed.

- [ ] **Verification / exit gate:** Usable locally authored and executed artifact, exact dependency/reuse evidence. Run applicable T checks and independent review per common rules; link actual evidence.


### M16D: Maintain journey

> Scope note: Inspect existing workspace, diagnose/fix bindings/dependencies/trust/runtime/config, propose/manage changes and actually reverify, protect unrelated code.
>
> Dependencies: M16A,M8F. Binding requirements: D32 / S3-AC-32 / T-32 / R-32, D06 / S3-AC-06 / T-06 / R-06, D28 / S3-AC-28 / T-28 / R-28.

- [ ] Test Maintain on real existing package/config, diagnose dependencies/scopes/APDS/runtime and targeted changes; plan and reverify actual results.

- [ ] Preserve unrelated files, handle missing/stale graph and decline/no-change; do not treat previous success as proof.

- [ ] **Verification / exit gate:** Before/after actual workspace evidence and correct verification. Run applicable T checks and independent review per common rules; link actual evidence.


### M16E: Optional publish and follow-up journey

> Scope note: Proactive publishable-moment advice, consent/namespace/approval and fresh validation of prior work; no mandatory publish or indiscriminate actions.
>
> Dependencies: M16C,M16D,M13C. Binding requirements: D33 / S3-AC-33 / T-33 / R-33, D31 / S3-AC-31 / T-31 / R-31, D20 / S3-AC-20 / T-20 / R-20.

- [ ] Test optional publishable-moment guidance, stop local at Deliver, user later requests publish through Understand, refresh current graph/artifact/test evidence; real namespace/version/permission and approval.

- [ ] Test denied, changed state, duplicate, no auth and publish fails; receipt only actual action; sharing separate optional D33.

- [ ] **Verification / exit gate:** Late publish route and guard evidence, no mandatory publish or secret/model prompt. Run applicable T checks and independent review per common rules; link actual evidence.


### M16F: Developer Template and first-run configuration

> Scope note: Standard workspace selection/scopes, model/runtime, built-in embedding provider where suitable, memory/knowledge defaults, generic branding; config with credential names/entrypoints and discoverable help/install.
>
> Dependencies: M16A,M3G,M9D,M14F,M14G. Binding requirements: D33 / S3-AC-33 / T-33 / R-33, D09 / S3-AC-09 / T-09 / R-09, D22 / S3-AC-22 / T-22 / R-22.

- [ ] Create ordinary Developer starting Template/config with workspace/project, matching embedding settings, model and runtime credentials names, native Memory/Knowledge and generic branding.

- [ ] Normal CLI discover/help/install/run full graph, no special powers; show optional embedding fallback and no silent overwrite.

- [ ] Verify fresh consumer prerequisites and approved entrypoint copy; do not implement optional Explore/share without Zack signoff.

- [ ] **Verification / exit gate:** Normal install/config/generate with minimal setup and explicit missing prerequisites. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 17: Flagship evaluation and released proof

### M17A: Real-model evaluation and refinement

> Scope note: Learn/Build/Maintain equal emphasis; code/Tool and authored result quality, multiple attempts as warranted, honest cost/limits, safe failures. Bound test/fix scope; new ideas move to follow-on.
>
> Dependencies: M16B,M16C,M16D,M16E,M16F. Binding requirements: D02 / S3-AC-02 / T-02 / R-02, D32 / S3-AC-32 / T-32 / R-32, D33 / S3-AC-33 / T-33 / R-33.

- [ ] Run owner-approved actual-model rubric for equally weighted Learn/Build/Maintain and follow-up, multiple attempts/representative models as justified; capture failed prompts/sanitized outputs/time/cost under budget.

- [ ] Refine package behavior/contracts only within approved scope, deterministic regressions; if normative issue discovered invoke freeze/escalation not silent change.

- [ ] **Verification / exit gate:** Rubric results incl negative attempts; actual artifacts/tests and limits. Run applicable T checks and independent review per common rules; link actual evidence.


### M17B: Published clean-consumer and cross-surface verification

> Scope note: Official @agentpm Developer plus supporting artifacts, exact clean install/frozen where applicable, TUI/continuity/headless/SDK as supported, no examples source/privileged runtime required.
>
> Dependencies: M17A,M15C. Binding requirements: D32 / S3-AC-32 / T-32 / R-32, D33 / S3-AC-33 / T-33 / R-33, D18 / S3-AC-18 / T-18 / R-18.

- [ ] Publish official Agent and Template through ordinary dependency/signing process after gate, clean consumer exact install/frozen as applicable; no source checkout or Agent privilege.

- [ ] Run actual TUI, headless isolated/resume and SDK claimed surfaces, missing providers/credential/denial and local deliver; verify exact graph/provenance.

- [ ] Confirm legacy release/reader compatibility and official docs/config entrypoints.

- [ ] **Verification / exit gate:** Fresh released artifacts and real workflow results with evidence. Run applicable T checks and independent review per common rules; link actual evidence.


### M17C: Developer proof and onboarding release

> Scope note: Recorded workflows, verified current docs/handoff, normal install/launch discovery and owner/Claude/CI signoff; Stage 5-ready evidence.
>
> Dependencies: M17B,M10F. Binding requirements: D33 / S3-AC-33 / T-33 / R-33, D34 / S3-AC-34 / T-34 / R-34, D02 / S3-AC-02 / T-02 / R-02.

- [ ] Capture real Developer journey proofs (Learn/Build/Maintain/late optional publish) and verified entrypoints/help; editorial review of limited discovery/share only if approved with private/public and exact/latest tests.

- [ ] Provide Stage 5 proof records/cost/setup and owner review; not claim customer demand.

- [ ] **Verification / exit gate:** Band 8 gate with independent review, CI, owner acceptance and clean production smoke. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 18: Ongoing ecosystem process, measurement and evidence

### M18A: Intentional journey instrumentation

> Scope note: Implement justified signals from M1E in relevant bands, clear privacy/user control and differentiation of install/run/reuse; internal package cohorts; no hidden prompt, source, private content or credential collection.
>
> Dependencies: M1E. Binding requirements: D04 / S3-AC-04 / T-04 / R-04.

- [ ] Implement only agreed instrumentation where relevant bands touched; stable classification joins, local opt-in/consent and documented retention, no private payloads/secrets or forced login.

- [ ] Test events only on intended transitions and failure paths, duplicates, privacy/off and existing analytics compatibility; distinguish blind spots.

- [ ] **Verification / exit gate:** Approved measurement dictionary, tested signals and no public APDS/ranking effect. Run applicable T checks and independent review per common rules; link actual evidence.


### M18B: Initial demand-informed work cycle (conditional)

> Scope note: Apply M1D process to qualified Stage 5 evidence if available; improve/reuse/introduce author/build as appropriate, verify and reconnect with source, track response/outcome honestly. If no qualified opportunity, record process validation with internal example, not external demand proof.
>
> Dependencies: M1D,M1C. Binding requirements: D03 / S3-AC-03 / T-03 / R-03, D34 / S3-AC-34 / T-34 / R-34.

- [ ] If qualified Stage 5 evidence exists, use opportunity record; prefer reuse/connect/improve before build, review/test/publish if appropriate, source reconnect with human approval and outcome assessment.

- [ ] If no evidence, exercise process using internal example and explicitly mark not external validation; track pending/no response separate from negative outcomes.

- [ ] Hand ongoing ownership after Stage 3, no quota or fabricated demand.

- [ ] **Verification / exit gate:** One documented process cycle/disposition and follow-up status; stage not blocked by response. Run applicable T checks and independent review per common rules; link actual evidence.


### M18C: Repeatable proof asset catalog and refresh

> Scope note: Maintained version-linked proof records; baseline comparison, sanitized/reproducible recordings and proof handoff; lightweight storage/script assessment, brand-format input to Stage 5.
>
> Dependencies: M1B,M10F,M17C. Binding requirements: D34 / S3-AC-34 / T-34 / R-34, D02 / S3-AC-02 / T-02 / R-02.

- [ ] Consolidate reusable proof records with exact versions/refresh/claims and sanitized assets; compare baseline and current friction.

- [ ] Define recording SKUs/patterns and lightweight storage/scripts/free tools if useful; no obligatory raw video in git or full platform.

- [ ] Give Stage 5 proof catalog and audience/claim limitations.

- [ ] **Verification / exit gate:** Reusable reproducible proof assets and refresh owner/trigger, actual evidence not market fit. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 19: Editorial and Stage 4/5 handoffs

### M19A: Editorial reconciliation and Developer Knowledge refresh

> Scope note: Zack/Planner editorial gate per band; Codex implements approved edits, Claude reviews. Final docs/README/status/site and versioned Knowledge snapshot/current reference alignment, not a wholesale rewrite.
>
> Dependencies: M17C,M18C. Binding requirements: D34 / S3-AC-34 / T-34 / R-34, D26 / S3-AC-26 / T-26 / R-26, D30 / S3-AC-30 / T-30 / R-30.

- [ ] Reconcile band editorial decisions with Zack/Planner, approved changes to versioned docs/README/site/Examples and accurate compatibility/source details; avoid changelog clutter.

- [ ] Build/verify final docs vector corpus/current reference after release source settled, preserve old versions; re-run probes incl prior misses.

- [ ] Claude checks docs source/content/release parity and public/private copy; record what could not verify.

- [ ] **Verification / exit gate:** Owner-approved final docs and exact Knowledge version/probe evidence. Run applicable T checks and independent review per common rules; link actual evidence.


### M19B: Stage 4 interoperability handoff

> Scope note: Semantics/fidelity/provenance/compatibility matrix, unsupported/lossy cases, portable vs adaptable/exportable, APDS version ownership and external runtime distinction; no premature adapters.
>
> Dependencies: M6A,M9E,M17B. Binding requirements: D34 / S3-AC-34 / T-34 / R-34, D18 / S3-AC-18 / T-18 / R-18.

- [ ] Write Stage 4 interoperability handoff: ownership/semantics per version, exact identity, graph/provenance, portable/lossless vs adaptable/lossy vs unsupported cases, external MCP and Runner boundaries.

- [ ] Include evidence, newly discovered challenges and candidate future migration/export/MCP server work without implementing new adapters.

- [ ] **Verification / exit gate:** Self-contained Stage 4 handoff with concrete test scenarios/dispositions. Run applicable T checks and independent review per common rules; link actual evidence.


### M19C: Stage 5 operational and proof handoff

> Scope note: Demand process format/cluster criteria/internal tags, source follow-up, analytics + privacy, proof catalog/recording SKU guidance and dependencies; document ongoing work unblocked from Stage 3.
>
> Dependencies: M1D,M1E,M18B,M18C,M19A. Binding requirements: D34 / S3-AC-34 / T-34 / R-34, D03 / S3-AC-03 / T-03 / R-03, D04 / S3-AC-04 / T-04 / R-04.

- [ ] Update early Stage 5 record/template/proof handoffs: human-approved research-to-supply, clusters, internal tags/measurement/privacy, source reconnection outcomes, assets/brand SKU/dependencies.

- [ ] Make clear ongoing cycle/owner and sequencing, verified vs hypothesis, usable as Stage 5 planning input without chat.

- [ ] **Verification / exit gate:** Self-contained actionable Stage 5 handoff plus links to evidence/process docs. Run applicable T checks and independent review per common rules; link actual evidence.


## Milestone 20: Stage 3 closeout

### M20A: Final Stage 3 acceptance and release closeout

> Scope note: Consolidated evidence/decision/AC matrix, all committed bands/dependencies and controlled live proof, explicit nonblocking deferrals, owner signoff. No market-adoption quota; never mark unperformed tests pass.
>
> Dependencies: M19A,M19B,M19C,M17B,M18A. Binding requirements: D35 / S3-AC-35 / T-35 / R-35, D01 / S3-AC-01 / T-01 / R-01, D18 / S3-AC-18 / T-18 / R-18, D34 / S3-AC-34 / T-34 / R-34.

- [ ] Reconcile all AC/D/T/R and 101 milestone outcomes with source/PR/CI/review, owner approvals, release digests and consumer smoke; record actual current versions and confirmed immutable standard.

- [ ] Close conditional items, genuine blockers or approved scope changes, explicitly nonblocking deferred risks, no fake pass or demand quota.

- [ ] Zack final acceptance and ongoing operational ownership; no production action without consent.

- [ ] **Verification / exit gate:** Final signoff report, evidence index and finite Stage 3 closure. Run applicable T checks and independent review per common rules; link actual evidence.

