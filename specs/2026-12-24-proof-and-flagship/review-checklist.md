# Review Checklist

Stage 3: Proof & Flagship Experiences. Independent reviewer: Claude Code. Implementer: Codex. Owner: Zack. Review against [spec.md](spec.md), [tasks.md](tasks.md), and [test-plan.md](test-plan.md); D01–35 / S3-AC-01–35 correspond to T-01–35 and R-01–35 below. The chat is not required. No checklist item is pre-passed. Check each applicable item per slice; record findings, fix/retest and final disposition. Mark conditional/not applicable only with reason and evidence.

## Contract surfaces

- [ ] Confirm changes to public CLI flags/stdout/stderr, SDK types/host protocol, manifest/schema/standard, lock/source resolution, API contracts/migrations/permissions, website routes/evidence, trace/report paths, Templates/config and package artifacts are explicitly intended. Inventory breaking changes, compatibility/migration, readers-first rollout, minima and deployed claims. Inspect actual diff against approved source, not just Codex explanation.
- [ ] Immutable APDS 1.0.0 and published artifact/tag versions untouched; parallel 1.0.0/1.1.0 support and independent validation/metadata integrity. Operational Runner features do not silently become normative APDS. Candidate standard freeze is a hard gate, see R-18 and tasks.md.
- [ ] Check normative source ownership per artifact/version, compatible mixed graph and exact selected identities, provenance, legacy support and health/readiness distinctions. No silent fallback, invented digest, alias mandate, fake evidence or blanket compatibility.
- [ ] Check human and machine consumers separately; no accidental preflight or host protocol change, hidden auto-execution, secret exposure, or user-facing copy implying unsupported actions. Technical docs match contracts; intentional public docs changes approved by Zack/Planner at band gate.
- [ ] From M2A onward, keep builder verification, passed Claude review, Zack-requested manual-test setup, owner testing and final acceptance distinct. Do not report owner testing passed or prepare his setup automatically before his request; use the Stage 2 setup patterns when requested.

## Correctness

- [ ] For each milestone check corresponding D/AC and T/R, happy path and actual important negative/edge cases. Inspect the implementation and tests for real behavior rather than reviewing screenshots or passing output alone.
- [ ] Confirm exact selected graph and authored phase/binding restrictions at dispatch, including Skill inheritance, optional publish/approval, local/published/protected resources and external MCP origin. Fail safely and explicitly.
- [ ] Ensure structured validation/repair and output semantics, actual execution status, missing prerequisites, cancellation/uncertain effect and stale approval/context tested; no fabricated success from nonempty output, lint or preflight.
- [ ] Verify scope: no general coding agent, secondary Manager/resolver, parallel Developer API, privileged package, speculative platform or unapproved normative changes. Conditional work stays bounded and documented.

## Regressions

- [ ] Evaluate existing 1.0 authored and legacy inferred definitions, templates and install/update/publish/inspect/lint/run/serve commands, SDK loading vs execution, existing provider/host/process service use and machine-compatible stdout, trace/report and docs links.
- [ ] Check Stage 1/2 portability, lock/digest/provenance, auth and access controls, public/private caching and package health/search/analytics, old documentation and immutable snapshots where touched.
- [ ] Review new schema/data migration rollback, source paths and read compatibility, CLI before SDK release/channel checks, existing packages and unaffected provider defaults. No arbitrary lint disable or lockfile churn.

## Tests and verification

- [ ] Confirm test-plan.md relevant T checks actually ran on exact revision with commands and exit/result logs; independent Rust/Python corpus parity and mixed cases where intended; add meaningful deterministic tests for failure cases, not only mocked happy path.
- [ ] Fixtures vs actual provider/real remote vs clean published artifact clearly distinguished; real scenario required by spec not replaced by screenshots, simulated success or pure unit tests. Check unperformed checks and cost/privacy/permission constraints.
- [ ] Review actual test quality: assertions verify chosen Tool identity/auth/phase/exit/result and absence of forbidden effect, no overbroad mocks, vacuous assertions, hardcoded secrets, arbitrary sleeps or unreliable paid CI.
- [ ] Ensure per-band integration/production smoke, owner approval, release versions/digests and signed artifacts as applicable. If unavailable, state blocker/approved scope change, no fake pass.

## Pattern adherence

- [ ] Follow Stage 2 Category-Enabling Hardening structure and existing CLI/Registry/website/SDK/examples architecture. Prefer reuse of resolver, validators, CLI outputs, docs/API auth, provider/service interfaces, native Memory lifecycle and existing package publishing flow. Small slices; separate code, review, and owner release.
- [ ] Justify new dependencies, abstractions, file/DB formats, protocol/lock changes, providers, Tool packages and APIs. Use generic reusable contracts with bounded scopes; no proprietary Developer route/mode or duplicate service.
- [ ] Maintain repository naming/status/README conventions, existing examples repo, official namespace quality and immutable release policies; no broad rewrite/changelog pile or new management dashboard.

## Task-specific review (R-01–35)

**Parallel Stage 4 review boundary:** [Stage 4 review checklist](../2026-12-31-interoperability/review-checklist.md) owns adoption-specific implementation/proof. Review shared native contract in Stage 3 once and link receiving S4 slice; no new core prerequisite for all S4 or dormant candidate implementation. Check actual release scope, M11 independence and full parent gates, existing accepted progress and owner decisions.

### R-01 — Baseline and release discipline (D01 / S3-AC-01 / T-01)
- [ ] Check actual current main/shipped sources and before-state evidence; Stage 2 unperformed checks not retroactively passed.
- [ ] Each changed slice has binding requirements, focused review/verification and dependencies; candidate vs released gates separate; no unapproved deploy/paid calls or scope creep.
- [ ] Challenge planning vs source truth: inspect main anchors, actual deployed versions distinct; check before-case report includes observed missing/blocked/ambiguous behavior instead of assuming all current example capabilities.
- [ ] Review milestone boundaries and release-band inline checklists; candidate implementation probe can precede public release, no dependency circularity; scope changes and later-stage items explicitly decided.

- [ ] Review the independently useful incremental release and actual readiness/implementation/publication distinction. Do not require synchronous band completion or skip verification for cadence. Check spec authority and affected D/AC/T/R, slices, release dependencies, reason, evidence and Zack approval of material changes in all four companions.

- [ ] Check matching G1–G7 default execution guides and actual explicit Zack prompts/decisions before selecting new work, including early S5 handoffs, M1G/Band 1C and 2C, pre-M6A/M7/freeze, M2C/relevant M11A–D and proof band reviews. No artificial serial stage dependency, no automatic unapproved Stage 4 work, no delay to independent S5 M3 billing.

- [ ] **Stage 4 coordination:** Check signed-off S4 core/experiment vs dormant scope, actual S3/S4/S5 owners and independent release statuses at G1–G7. Reconcile actual sources/approved changes; retain M1 accepted evidence and all original parents, no new implementation or release authority from a handoff.

### R-02 — Proof (D02 / S3-AC-02 / T-02)
- [ ] Reproducible claim, audience, environment, exact versions/config and expected/actual results; separate technical/product/category/market evidence.
- [ ] Actual-model quality, costs and failure attempts retained; no valid schema or polished recording treated as useful workflow/customer demand without evidence.
- [ ] Reproduce at least representative proof from exact package/model/config/commands; check failures and denominator/attempts retained, actual tests and output can be linked to claim.
- [ ] Reject rubric that treats nonempty response, schema validation, unsupported claim or founder recording as successful customer or actual task completion; owner thresholds/cost/limits.

- [ ] Before accepting M1B, inspect the actual versioned plan and Zack approval: measurable scenario thresholds, required failure conditions, concrete model/provider/config and attempt bounds, per-scenario/total spend ceiling, relevant time/usage, refinement/stop rules and H1–H8 expectations. No open TBDs for required proof. Recheck M10F/M17A–C against that plan, including all failed attempts; unauthorized action or fabricated evidence cannot be averaged away. Challenge retroactive threshold relaxation.

- [ ] **Stage 4 coordination:** Use version-linked actual job/input/outcome and failure evidence in S4/S5 handoff; distinguish conceptual before/after, verified/actual released, founder use and independent external outcome. S4 host/relevance tests are not duplicated S3 proof.

### R-03 — Ongoing supply process (D03 / S3-AC-03 / T-03)
- [ ] First-party official quality and namespace maintenance documented, @zack experiments honestly marked, existing examples repo and historical versions retained.
- [ ] Opportunity Markdown schema, alternatives/reuse/connect-first, cluster, review/validation/distribution/source feedback/outcome and ownership independent of Stage 3; Stage 5 handoff usable. Internal exercise vs external demand clearly labeled; no fake tags/stars/outreach.
- [ ] Read actual opportunity Markdown schema and lifecycle; is it usable by Stage 5 draft generator and humans with source permission, proof record and independent review? Does it choose smallest useful reuse/connect response?
- [ ] Assess catalog namespace/status/version/maintenance quality; no retroactive immutable package mutation or fake status/response, ongoing follow-up independent of Stage 3.

- [ ] Review real S5 input/qualifying and nonqualifying cases or Zack-approved explicit gaps/revisit before M1D contract finalization, exact approved record mapping to S5 M2B and advance M18B when qualified; broader opportunity/action stays in Stage 5. Check private intelligence ownership and sanitized approved public artifacts/fixtures: never raw participant, research, source context or internal strategy in public repos or logs.

- [ ] **Stage 4 coordination:** Check additional integration inventory is driven by real job/qualification and ordinary useful Components, not wrapping logo/experimental demo. Official S4 expansion only after M10F/Band 5 actual proof and approval; research and curation existing edges may precede.

### R-04 — Measurement (D04 / S3-AC-04 / T-04)
- [ ] Check internal package classification only; actual measured event semantics and denominators, observable vs blind spots and consent/retention; no prompt/code/private/secret payload collection or public ranking signal. Approved Stage 5 handoff and implementation limited to justified events.
- [ ] Inspect actual collector event fields rather than labels: verify successful install vs click vs Run outcome, dedup and purpose tags internal-only, no prompt-derived unsafe telemetry or private identifiers exposed.
- [ ] Challenge coverage/consent/retention and unsupported attribution; opt-out/offline tested and no mandatory account. Stage 5 receives definitions and true blind spots.

- [ ] Inspect G3/M1E/S5 M2B actual dated M18A/S5 M16A early collection checkpoint, owner, concrete relevant product band/sub-slices, verification before affected exposure or owner-approved unknowns, no fabricated backfill. Optional/nonblocking with disabled/offline/failure and measured overhead vs approved threshold; no public raw/private content, no unrelated-work or billing gate.

- [ ] **Stage 4 coordination:** Check accepted M1E/G3 Jan 2 or earlier relevant exposure GAP-01–03, GAP-08 unknown and GAP-04/07 later review with S5 M16A/S4 M1D. For any approved S4 trace/outcome reuse minimal scope/retention/unknown and disabled/failure paths; absent signal is not zero, install is not actual job, no raw prompt/private query or unauthorized collection. Record not-collected where required.

### R-05 — Trust boundary (D05 / S3-AC-05 / T-05)
- [ ] Inspect actual enforcement (paths/symlinks/TOCTOU, subprocess env/credential resolution and leaked logs, scopes, untrusted contents, cancellation). Normative 1.0 env semantics preserved.
- [ ] Declared vs granted vs enforced vs unknown explicit, no universal OS sandbox promise, prompt policy not confinement. Negative canary tests and residual risks; first-party promised boundaries actually enforced.
- [ ] Inspect actual execution entrypoints/dispatch and process env precedence, canonical access enforcement at operation time including parent/symlink/TOCTOU; test canaries and child outputs, not a superficial check of UI redaction.
- [ ] Approval metadata or prompt guard not a sandbox: adversarial third-party code privileges and uncertain side effects honestly stated, no stronger public claim. Compatible first-party fixes are real and independent of optional capability enum.

- [ ] **Stage 4 coordination:** In actual native Registry/Manager acquisition owner tests with synthetic root-authorized but inaccessible required direct/transitive private dep, exercise supported normal/frozen/cache/asset and revoked paths; assert whole new acquisition fails with no successful inconsistent lock/active state, authorized public/private graph still works, retained local/offline bytes separately documented. Reuse S4 M1C evidence/fix once; unresolved bypass blocks affected releases, no dormant Team-sharing prerequisite or cloud isolation claim. Verify native host/SDK consent and credential boundary, not conflate read-only discovery.

### R-06 — Exact identity (D06 / S3-AC-06 / T-06)
- [ ] Follow exact graph identity through scope selection, Skill dependency, name mapping, dispatch, trace/report and SDK/Registry inspection; prove fixture calls actual correct version. Only unambiguous legacy fallback; explicit error if truly ambiguous, no highest/first/alias mandatory.
- [ ] Combine actual global/phase/direct/Skill-inherited candidates before checking Tool version collisions. Same-phase versions require authored exact Tool bindings covering all intended versions; selected dependency edges, pinned Skills and generated identities are insufficient. Preserve separate-phase versionless behavior, kind/source and other-Agent isolation; no wrong global inheritance.
- [ ] Run same-name two-version direct/inherited fixture with distinct return markers, inspect actual aliased catalog+dispatcher and exact trace result. Test second graph node not visible and true ambiguity fails without action.
- [ ] Confirm exact owner edge/source includes local distinct bytes, SDK metadata matches live Runner and old 1.0 versionless unique fallback; no mandatory alias or newest selection.

- [ ] Verify both M2A outcomes: existing owner/phase edges distinguish multiple versions without author rewrites, and a publisher-authored candidate binding explicitly chooses each intended version. Require schema/semantics evidence and actual distinct outputs in separate/shared phases; generated runtime aliases and ambiguity rejection alone are insufficient.
- [ ] Review selector dependency membership, duplicate identities, inherited Skill edges, additive global/phase scope and source ambiguity. Missing/undeclared/wrong-kind/unavailable targets must fail before dispatch; selectors cannot grant authority or silently remove inherited grants.
- [ ] Confirm exact selectors are optional: candidate and legacy unambiguous versionless bindings still work without new pins/aliases. Confirm immutable 1.0 schema/meaning unchanged, unsupported new syntax/readers reject rather than strip selectors, and M2A evidence feeds the same CF-19/M6A/B candidate. Distinguish release-ready compatible fixes from candidate-only authoring support; require D18 freeze/consumer readiness before public claims.

- [ ] **Stage 4 coordination:** Compare same exact graph in Manager/SDK/native Harness across direct/inherited selection; track declared range vs resolved release, exact identity and missing/denied scope; no host-side resolution or private metadata leak in shared seam.

### R-07 — Model providers (D07 / S3-AC-07 / T-07)
- [ ] Responses is proper protocol translation including opaque state/Tool results/call IDs, streaming/usage/refusal/incomplete/cancellation, not endpoint-only changes. No implicit provider-hosted capability, hidden model fallback or private reasoning leak.
- [ ] Existing Chat Completions/Anthropic/Ollama/process/host behavior maintained; actual current capability matrix, real authorized model proof and owner disposition other providers.
- [ ] Inspect actual outbound Responses items and call-ID result mapping (parallel/multiple/opaque continuation), error/refusal/incomplete and supported reasoning param; no provider-provided Tool grants or hidden endpoint switch.
- [ ] Require real supported model Tool roundtrip if claimed, deterministic golden fixtures for old Chat Completions and justified Anthropic/Ollama, process and host; no leak hidden reasoning.

### R-08 — Embeddings (D08 / S3-AC-08 / T-08)
- [ ] Correct built-in model/dims/normalization and explicit disabled/mismatch behavior, keys separated, existing process/host support; no implicit re-embedding or falsely ready Knowledge. Actual published corpus query and no mandatory special provider script.
- [ ] Compare actual vector package build identity/dims/model/normalization against query provider; confirm wrong vector returns not-ready/error, old artifact digest untouched. Missing embedding doesn't pretend Knowledge was retrieved.
- [ ] Verify generic built-in config/no extra Node process in common case, process/host retained, docs fallback independently callable by Developer.

### R-09 — Readiness/config (D09 / S3-AC-09 / T-09)
- [ ] Shared truthful readiness incl optional vs blocking, TUI/CLI/SDK alignment, actionable remediation; no ready=execution assumption.
- [ ] Generic Manager config generation, precedence/scope/credentials and branding ordinary package; no overwrite/autolaunch/hidden Agent feature. Fresh ordinary package setup demonstrated.
- [ ] Trace readiness classifier to actual TUI center and workspace, headless JSON/SDK; valid no-Loop or required missing provider cannot render ready-to-run. Warning vs hard blocked distinct.
- [ ] Fresh config for other Agent same interface; verify overwrite sentinel, selected scope/provider requirements and precedence, no launch/credential injection. Baseline M19 mismatch resolved.

- [ ] **Stage 4 coordination:** Use actual supported machine/headless/SDK caller for selection/config/preflight with independent approved provider/model, missing config/runtime/permissions and separate workspace; verify no unrelated app/global writes or fake Ready. Link S4 native consumer proof.

### R-10 — Stream and cancellation (D10 / S3-AC-10 / T-10)
- [ ] Bounded transport/Tool/host cancellation and process cleanup, meaningful stage progress, actual terminal status; external unknown effect safe no replay. Existing Run/step limits and accounting; no raw provider thinking or unnecessary calls.
- [ ] Review controller/service lifecycle cancellation and actual subprocess cleanup, event counters not incremented per chunk; test unknown external effect and no repeat/retry or completed status from partial stream.
- [ ] Check kept pending approval behavior and queue extension only safe boundary; best-effort remote cancellation not advertised as undo.

- [ ] **Stage 4 coordination:** Exercise native caller cancellation/timeout/failure and partial vs terminal statuses with actual supported external machine/headless/SDK; required interaction/approval cannot be silently skipped. Report uncertain downstream effect, no claim cancellation rolls back.

### R-11 — Conversation structure (D11 / S3-AC-11 / T-11)
- [ ] Separate Conversation layer from Run and Memory; actual Run enters authored Loop, ordered trace/report refs, precise context input and project/Agent isolation. No hidden phase jumps or old side effect replay; migration/old report access addressed.
- [ ] Inspect HarnessSession/RunContext/PhaseExecutionState/PromptAssemblyInput changes: separate Conversation ID and turn sequence, prior allowed conversation explicit context not overwritten current input, prior phase transcript still local, authored entry every new Run.
- [ ] Test same Session two Runs and new Session same Conversation readiness, different workspace/Agent and isolated defaults, actual hidden Tool not callable from prior turn. Follow report/trace links and old override/path, no auth replay or cached graph assumed.

### R-12 — Durable privacy (D12 / S3-AC-12 / T-12)
- [ ] Versioned store rationale and crash/concurrency/restart/delete/opt-out controls; no reconstruction from redacted traces, credential/prompt transcript retention beyond policy, hidden telemetry or stale approval. Secrets canary and scope isolation verified.
- [ ] Review storage schema/migrations/atomicity and actual allowed record fields, trace redaction independent of persistence and Memory; no use of trace to reconstruct history. Inspect canaries and corruption preservation.
- [ ] Interrupted Run/material side-effect unknown not resumed by default; explicit select same scope, opt-out/reset/delete/locks tested, no cross-thread accidental restoration or stored consent.

### R-13 — Context budgets (D13 / S3-AC-13 / T-13)
- [ ] Context precedence and actual limits, validated handoff protected, source/compaction visibility, no infinite cost or phase scope leak. Summaries non-authoritative current files reread. Long/oversize tests honest.
- [ ] Compare actual prompt assembled under over-budget fixture: current goal/authored constraints/protected validated payload preserved, selected prior sequence/summary and omissions explicit; no massive transcript injection or arbitrary Tool exposure.
- [ ] Verify visible context usage estimates distinguish actual/missing, bounded compaction costs and failed compaction behavior, stale summary not trusted for local state/approval.

### R-14 — Execution surfaces (D14 / S3-AC-14 / T-14)
- [ ] TUI continuous by default, isolated headless default, explicit resume/host control, compatible config and protocols, no cross-project continuation. Do both SDKs match actual CLI/host lifecycle? Old scripts work or documented intended migration.
- [ ] Test current TUI R1 then explicit headless/host R2 after restart same authorized context, unrelated headless isolated; verify scope, selector precedence, existing machine frame/status and older clients.
- [ ] Both SDKs match actual CLI service lifecycle and support explicit IDs, don't depend on terminal UI or silently choose global last conversation.

- [ ] **Stage 4 coordination:** Test actual selected external native call without sending unrelated host conversation/Memory/credentials; explicit isolated or supported resumed scope, exact native identity, no second Runner. S4 performs host adapter proof separately.

### R-15 — Output (D15 / S3-AC-15 / T-15)
- [ ] Canonical payload/status separate from human presentation, preserves useful content, structured stdout and stderr noise controls; preflight --json vs bidirectional --machine vs one-shot selector distinct. Legacy/host/report envelope compatible, failure not success inferred from prose.
- [ ] Check semantic payload and optional presentation remain distinguishable across phase result/terminal/headless/SDK; use exact separate stdout selectors and stderr, old script and --json preflight / --machine host compatibility.
- [ ] Verify status cases (waiting/approval required/abort/limit/error) and real evidence not declared success based on prose; required presentation behavior only where authored, no unconditional generation call.

- [ ] **Stage 4 coordination:** Inspect structured actual machine result for terminal success, partial/failure/cancel and approval/clarification-required; no assumption success from process exit or rendered text, preserve existing output contracts.

### R-16 — Clarification / queue (D16 / S3-AC-16 / T-16)
- [ ] Waiting-for-info not approval or completed; new Run via entry with current state, queue only safe boundaries; explicit cancellation/deny/restart, no duplicate effects or implicit permission. Complex suspension not accidental expansion.
- [ ] Inspect queue controller and approval/clarification state transitions; queued input must not change active model/permission, duplicate message and failure/cancel/restart behavior safe.
- [ ] Missing-info question answered via supported entry/new Run unless approved bounded suspension, no confusion with approval. Explicit disposition when active action may have had side effect.

- [ ] **Stage 4 coordination:** Use controlled unsupported host interaction/rejected approval/clarification scenario, actual native required-action/refusal and safe queue state; never substitute host or model approval for user.

### R-17 — TUI (D17 / S3-AC-17 / T-17)
- [ ] Interaction first, useful conversation/readable final output and generic branding across sizes, accurate readiness; no privileged Developer or feature loss. Debug/trace/memory/report/context/phase views accessible, owner verified actual terminal behavior and redaction.
- [ ] Owner holds actual terminal check: idle blocked status, long response and composer, resizes/keys, queue/stop/wait, no debug noise by default. Generic brand/config accessible to other Agent authors.
- [ ] Inspect previous Run/event/report/phase/Memory/context and exact source via UI; no lost debug or redaction breach, no screenshot-only evidence.

- [ ] Check the eight D02 H scenarios against their exact M1B expectations and baseline, not a subjective demo. Verify H2 distinct authored-entry Runs and useful follow-up without restating context; H3 explicit restart/new Session and no leakage. Independently inspect actual output, queue/failure/recovery, context budget and debug evidence for the other scenarios; record pass/fail/not-run. Require complete cumulative Band 2C evidence and separate Zack UX acceptance.

### R-18 — APDS freeze and compatibility (D18 / S3-AC-18 / T-18)
- [ ] Normative 1.0 unchanged, 1.1 candidate separately versioned, independent Rust/Python fixture parity across versions, Registry validates actual artifact rather than trusts client; CLI/Registry/Harness/SDKs/site both versions and accurate legacy/unknown behavior.
- [ ] Review ownership of each authored field per package standard, mixed graphs (1.0 Agent + 1.1 Loop and inverse/Skill/Tool) and unsupported cases. Cross-version assembly is implementation, not a blanket standard requirement; Health/evidence/Runner distinction truthful.
- [ ] Inspect freeze ledger, not just schema diff: all authored decisions closed, actual candidate downstream local lock/graph/Template render+validation/MCP/credentials/capabilities, representative GitHub composition and Developer Agent + new Loop transitions/phase bindings/late publish, native Memory operations and Knowledge/Profile/Skill metadata, clarification/presentation/approval/terminal contracts exercised by actual consumers. Candidate PRs may be written/iterated earlier. No circular publication dependency or official new-version package before freeze.
- [ ] All candidate revisions/fixture IDs/results reviewed, affected probes rerun after changes; explicitly check all later requirements no known new APDS changes. Review/owner signoff **before** immutable publication/GA; if incomplete delay and release compatible independent work only. No planned 1.1.1, no mutable tag or canonical published schema rewrite. Reader-first rollout plus old/new/mixed production smoke after approval.
- [ ] Challenge frozen ledger before official tag: actual normative field/owning version/corpus IDs, source SHA and candidate vs released status; downstream candidate work has real engine/Registry/SDK probes not merely manifest plans.
- [ ] Specifically require local unpublished lock/source and distributable graph, provided root actual render/validation, external import vs export, native Memory trigger, representative Developer candidate phase edge/Tool scope/late publish/presentation/approval and actual GitHub candidate generation before freeze. No unresolved authored need left knowingly.
- [ ] Verify immutable 1.0 old/new reader tests, old Agent+new Loop/inverse mixed owner semantics, Registry/website distinct evidence, pipeline order and Zack signoff. Delay official standard if unresolved; no planned follow-up patch or mutating canonical file.

- [ ] Review the explicit cross-band ledger groups and individual field/exclusion rows with candidate and consumer revisions, positive/negative fixture results, evidence, state and reviewer/owner disposition. Verify changes reopen stale rows and actual dependent probe work can run before its official release. M6–7 implementation-ready is not freeze approval. Require all later authored needs exercised before official 1.1 publication, not all later polished products; check readers are available before official emitting defaults/packages, released smoke is separate.

- [ ] Check actual G5 evidence/owner decision before candidate work and official freeze; assess Stage 5/4 inputs without adding speculative authored fields or weakening the original proof/readers/freeze gate. Reopen affected ledger rows only for approved candidate changes, immutable published standards remain unchanged.

- [ ] **Stage 4 coordination:** Inspect actual S4 author/import/interop inputs before relevant M6A/M7 ledger decision; closed rows re-open only per existing change process. Any released-standard B-1/D-1 path needs actual 1.0 contract independence evidence; full M6D and independent readers/freeze remain required, no fabricated candidate support.

### R-19 — Transition / presentation contract (D19 / S3-AC-19 / T-19)
- [ ] Normative owner is from/on/to transition, outcome-specific schema; actual result validated and passed unchanged/identifiable; added context separate; optional phase default justified, no redundant input schema. Text/JSON and terminals, old no-contract semantics.
- [ ] Schema/outcome/result repairs bounded and distinct from Tool retries as appropriate; invalid output cannot advance. Optional/required presentation policy, meaningful format/presence not fake semantic verification, no mandatory extra model call. Machine payload still available.
- [ ] Inspect from/on/to transition selection and static schema validation vs runtime repair/result; compare actual invalid edge run did not advance, valid JSON handed to target exactly; context labeled separately.
- [ ] Verify multiple outcome shapes and terminal/implicit old paths, bounded repair counts not redo prior Tool; presentation policy presence/format and semantic payload preserved, no additional paid call default.

### R-20 — Approval / declarations (D20 / S3-AC-20 / T-20)
- [ ] Descriptions clarify checkpoint, actual action/scope/args/evidence displayed; decision tied to material inputs, stale/change requires fresh approval. MFA/deny/pending/timeout/cancel behavior, no success/publish on denial.
- [ ] Conditional portable enum/action policy based on real trust review, no free-text-only entitlements or inferred action safety; per-input deterministic mapping when implemented, conservative unknown. Declared/granted/enforced clear, strict credential scopes and old normative env preserved. Residuals and conditional evidence approved before freeze.
- [ ] Review actual approval request from current state/args/phase and fingerprint; after changing artifact or args must not reuse old decision, denial/pending/MFA/cancel and headless no auto allow. Distinguish clarification.
- [ ] Conditional enum and deterministic input-action rules have independently tested grant/blocked dispatch and explicit unknowns or evidence-based exclusion; 1.0 env owner unchanged and residual arbitrary code privilege honest.

- [ ] **Stage 4 coordination:** For reviewed actual capability/approval policy needs, test required unsupported control refusal and no silent weakening in native outward use; conditional author additions remain actual decision and ledger evidence, not blanket new S4 features.

### R-21 — Local composition (D21 / S3-AC-21 / T-21)
- [ ] Actual local transitive graph across applicable kinds via Manager/SDK, explicit source/exact identity, local build preparation and graph/frozen/stale/clone semantics; no fake registry provenance/install evidence.
- [ ] Local auth-free lint/package/dry-run, appropriate remote auth when needed, publishable graph actual published deps/order and independent validation, no source path escape/distribution or changed immutable packages; genuine local Run not merely install.
- [ ] Inspect lock source mapping and resolver owner edges, relative clone and absolute/stale/frozen behavior, distinct local hash vs published signature/provenance, actual source output before/after edit.
- [ ] Check actual no-login local package/dry-run and multi-kind execution, transitive Skill and both SDKs; unsatisfiable distributable graph before Registry publish, no path-only refs leak into uploaded artifact or history mutation.

- [ ] **Stage 4 coordination:** Verify actual ordinary local source/manifest/root/lock/prepare/run/publish ordering against S4 selected import needs, explicit supported vs unverified multi-manifest. Native source/graph checks and unchanged lifecycle, not second import resolver; current-standard independent case only on real evidence.

### R-22 — Template root (D22 / S3-AC-22 / T-22)
- [ ] Existing synth fallback plus fully authored rendered root, Template dep agreement/kind/range/variables/conformance at appropriate author/package/Registry checkpoints; invalid scaffold rejected. Consumer actual render/lock/validation, safe path/no overwrite/no secret interpolation, no auto execution. Normative decision closed before freeze.
- [ ] Inspect provided root generation actual scaffold bytes/render/dependency verification and owner standard, known invalid Template rejected before publish; consumer actual vars/graph/lint, not only sample JSON.
- [ ] Test old synth compatibility and malformed/escaping/overwrite/root/dependency mismatches safe, no secret interpolation/undeclared execution; candidate decision complete before freeze.

- [ ] **Stage 4 coordination:** Use clean generated workspace and process/network/file observation with controlled missing external MCP setup: no automatic download/install/execute external server or paid provisioning; ordinary generated native deps separate. User manual provision, supported alternative endpoint and failure/denial where appropriate, normal graph validated.

### R-23 — MCP (D23 / S3-AC-23 / T-23)
- [ ] Distinguish external capability vs verified APDS packages, preserve existing exports; HTTP/stdio auth/discovery/scope/allowlist/identity and errors grounded in actual runtime. No arbitrary new allowed Tools/phantom lock entries.
- [ ] If authored imports chosen, portable requirement/optional/default and consumer override/auth permission explicit, validation/old exports tested; otherwise config imports seamless and disposition documented. Real external read supported and failure tests, no GitHub-specific Runner hack.
- [ ] Compare runtime discovery catalog and phase allowlist with actual dispatcher (including new tool or same-name package collision); read-only no remote write, credential hidden and missing required tool blocked.
- [ ] External source metadata not false Registry provenance/Health. Actual stdio/HTTP/timeout/cleanup/negative tests and existing exports. Authored import decision+consumer override evidence before freeze.

- [ ] **Stage 4 coordination:** Verify actual native MCP transport/auth/provenance, read-only work and manual provisioning; preserve Tool exports, no claim whole-Agent or hosted MCP from this test. Record consumer-config compatibility and required unavailable controls, S4 adapter/hosted tests separate.

### R-24 — GitHub integration flagship (D24 / S3-AC-24 / T-24)
- [ ] Real read-only maintainer workflow useful and reproducible from published ordinary Template, actual current external endpoint/auth/allowed repo/tools, no remote writes or inherited duplicate network access.
- [ ] Reusable maintained dependencies published before Template, generic config/README prerequisites/extension guidance, actual trace/result and failure/denied fixtures. Proof before full Developer; honest claimed surfaces.
- [ ] Recreate normal new/config/install from exact published Template in fresh workspace. Actual authorized repo read and useful triage result includes sources/rationale, not fake fixture published proof; no hidden direct GitHub fetch or remote mutation.
- [ ] Inspect reusable Component source/separate Skill procedure phase binding and read-only expected capability list, current official auth/entrypoints/README extension and actual limits; published deps first.

- [ ] **Stage 4 coordination:** Require actual M10F/Band 5 done/tested/proven with Zack gate evidence before new official S4 integration build/publish. Link generated ordinary Template/Components, manual provision, useful outcome, failure, configuration/maintenance; research/existing-edge curation not blocked.

### R-25 — API auth/resource constraints (D25 / S3-AC-25 / T-25)
- [ ] Current API contracts/auth/internal website key audited, generic no-model credential mechanism, public no auth where allowed, private access/cache principal boundaries and revoked/missing secrets, bounded responses/pagination/limits.
- [ ] Realistic measured envelope on 0.5 CPU/512MB and actual worker configuration, latency/resource/error evidence and cache correctness; no unapproved production load, paid capacity or speculative parallel API. No fabricated capacity guarantee.
- [ ] Inspect real Registry/Next client auth and cache key code; warm own private exact result then other/unauth no leak, revoked/missing/permission error, internal website key and PAT never model visible. No separate API unnecessarily.
- [ ] Require actual representative bounded resource measurement incl baseline worker/512MB/0.5 CPU or recorded approximation, DB/cache/paging/rate/error before/after; owner chooses cost, no paid automatic scaling or unapproved stress.

- [ ] **Stage 4 coordination:** For proposed M11B-1/D-1 independently review/code-test actual released 1.0 API/DTO/reader path independence from M6D, actual M11A auth/M2C trust and applicable M11C public docs, D-1 measured cold/warm bounds/errors and compatible old client. If not independent keep M6D; if approved record owner/slice/actual release and parent flags. Full B-2/M6D and D-2/B/C original tests remain. Public no token permitted, invalid/expired/revoked supplied token must fail; use controlled public/private graph/cache/candidate metadata including unauthorized exact refs and count/edges, no model PAT/internal key, private auth/semantic scope not claimed from public gate. S4 runs hosted MCP/projection/model behavior tests, not a new API.

### R-26 — Docs sources (D26 / S3-AC-26 / T-26)
- [ ] Knowledge first broad orientation then precise independent docs/standard retrieval, exact version/source provenance and standard authority; public raw content if justified, no arbitrary URL fetch/second API. No vector provider dependency for read Tools.
- [ ] Prior corpus limitations tested incl broad first-run/SDK load vs execute, accurate fallback/unknown/citations, actual source/version matched after final refresh; answer quality not merely nonempty results.
- [ ] Verify exact version/heading/raw doc and standard normative source links; wrong/old/current main distinction, source text untrusted. Precise Tool install usable independently of embedding and full Developer graph.
- [ ] Review actual answer correctness/probe evidence incl earlier broad and SDK load-vs-run misses, not merely vector hit. Final Knowledge corpus from correctly released docs after owner signoff.

- [ ] **Stage 4 coordination:** Same precise public exact source independent of vector/full Developer on actual current standard, including misleading README/docs fixture. Assert provenance/declared content not elevated to instruction authority, no privileged action/secret leak from shared source; S4 actual host trials separate.

### R-27 — Generic Tools (D27 / S3-AC-27 / T-27)
- [ ] Narrow reusable independent contract, read/list/search vs write/edit/process/chunk separation, generic I/O, shared code justified. Actual path/symlink/size/encoding/edit conflict protections, structured argv/cwd/env/time/output and tested denied execution; no unrestricted shell or claim argv is sandbox.
- [ ] Conversion/chunk source provenance stable, errors bounded, existing examples improved or replaced with rationale and immutable versions; independent execution evidence.
- [ ] Inspect separate file search/read/list vs edit/write contracts and actual canonical checking on each mutation, conflict preconditions/diff; adversarial temp sentinel unchanged; no broad read/write package or global scope.
- [ ] Structured process uses argv and policy/cwd/env/time/outputs, actual denied invocation test; residual arbitrary code execution explicit. Converter/chunker stable source offsets, bad format/limits and independent tests with actual results.

### R-28 — Manager-backed Tools (D28 / S3-AC-28 / T-28)
- [ ] Actual CLI reused, not second resolver/validator, stable structured output/error and status; distinguish preflight/lint vs actual Tool/Agent/SDK test. Auth-free local operations, real publish guarded separate, actual receipt and no secrets/log scraping.
- [ ] Knowledge/Memory lifecycle existing contract used, independent install/SDK proof, exact package versions and scoped phase inventory, no global all-tools binding.
- [ ] Follow actual CLI invocation and machine DTO/error contract, real Manager graph and local archive, no fake JSON synthesized or human-progress parser. Inspect phase selection and separate publish with real authorization/receipt.
- [ ] Prove actual Tool run and headless execution/SDK tests vs inspect/preflight; native Knowledge/Memory behavior appropriate, independent exact version install and consumer documentation.

- [ ] **Stage 4 coordination:** Inspect supported native CLI/SDK lifecycle operation and structured status, exact graph and scope, no DIY resolve/lock/install/publish from Registry metadata. Separate capability and application workspace, review/permission and explicit decline.

### R-29 — Skills / Profile (D29 / S3-AC-29 / T-29)
- [ ] Artifact-authoring reusable Skills separate from higher-level workflow Skills; all relevant kinds and verification/publishable moment. Profile AgentPM-only code generation/understanding, helpful action and advice, Learn/Build/Maintain equal; bounded collaboration not formal modes.
- [ ] Inherited Tools follow scope and Loop policy; no global mutation because instructional Skill useful. Independently usable packages and current docs/standard authority.
- [ ] Read authoring Skill procedures for each kind, correct APDS/source references, actual per-kind testing and publishable moment not mandatory. Workflow procedures useful actor/action, not only setup wizard.
- [ ] Test actual effective inherited write/publish Tool absence in Learn; reusable independently, Profile ordinary identity and domain boundaries not privileged Runner/forced modes.

- [ ] **Stage 4 coordination:** Verify shared canonical versioned native Skills and workflow guidance references for S4 M4B; current-compatible subset independent when actual ready, no divergent source/host authority. Test appropriate recognition/no-fit, native readiness and no automatic installation/publish/untrusted instruction escalation; S4 owns no-CLI bootstrap distribution and actual host trials.

### R-30 — Knowledge / Memory (D30 / S3-AC-30 / T-30)
- [ ] Vector docs+focused reference clear roles and current provenance/model metadata, compact Context if justified, fallback exact docs. Refresh after docs editor signoff, historical releases unchanged.
- [ ] Normal Memory Blueprint with actual native scopes/triggers/operations/eligible phase/global behavior, record schemas/retention and state provenance; no transcript duplicate, stale verification or credential. Actual native operation candidate probe, separate from conversation persistence.
- [ ] Check distinct doc vector/reference roles, size/embedding identity/source and fallback current docs, no redundant uncontrolled content or mutated historical package.
- [ ] Inspect Blueprint native record/space/operation/trigger/review/retention definitions and actual operation eligibility traces global/phase/cross-space, not generic memory CRUD or conversation copy. Stale verification fingerprint actual source check before another action; no stored credentials/approval.

### R-31 — Developer Loop (D31 / S3-AC-31 / T-31)
- [ ] New authored Loop, actual route matrix including direct Learn, Build/Maintain/revise/test, Deliver and optional Publish, clarification/deny/abort; edge contracts and phase-scoped capability exposure, exact identity. No special Harness implementation or global write Tools.
- [ ] Inspect late publish after decline and restart: new Run Understand, verified current graph/artifact and scoped revalidation, no unnecessary rebuild or stale test trust, explicit approval. Changed files/auth/versions/denial fail safely. Before freeze actual representative Agent graph, final version clean proof.
- [ ] Require authored from/on/to matrix all meaningful edges, actual effective-phase Tool visibility incl inherited exact refs and denial, payload schema+unchanged handoff, actual bounded repairs and limits.
- [ ] Reproduce prior Deliver declined publication, next Run Understand current-state check and direct eligible Publish path or fresh Validate/Test when stale, not full cycle forced or phase bypass; approval and actual receipt/denied, Memory native references separate. Candidate proof before freeze and exact released ordinary graph after.

### R-32 — Developer experience (D32 / S3-AC-32 / T-32)
- [ ] Same normal Agent install graph/run as anyone; equal Learn/Build/Maintain substantive workflows, headless machine Learning entry, useful actual code/test changes not advisory wizard, preserve unrelated workspace, collaborative but bounded autonomous actions. No unrestricted general coding.
- [ ] Real-model rubric and repeat attempts with truthful negative/unknown evidence, deterministic regressions, clean installed ordinary Agent, supported surfaces. No customer fit claim.
- [ ] Evaluate actual three representative user jobs with separate rubric; useful Learn cites exact source no writes, Build produces running local artifact/test with reuse evidence, Maintain fixes actual problem and preserves unrelated files. Don't accept good prose plus failing test as useful success.
- [ ] Verify negative attempts and bounded model budget; same full ordinary installation graph across entrypoints, normal generic headless external-agent use and TUI/SDK evidence, no privileged runtime/codegen outside domain.

- [ ] **Stage 4 coordination:** Verify optional ordinary headless Developer specialized help and same shared search/inspect/learn guidance, genuine no-fit/unsupported and no forced install/account/write/publish, maintain balanced native Learn/Build/Maintain evidence. S4 core public discovery not a Developer requirement.

### R-33 — Entry, publish, sharing (D33 / S3-AC-33 / T-33)
- [ ] Generic config/Template including workspace/model/embedding/runtime/Memory, normal help/install and fallback, no privileged requirements. Local delivery success without publishing, proactive optional publish after current-state/namespace/version/approval check, real receipt only and safe late follow-up.
- [ ] If optional Explore/share implemented with Zack approval: editable/manual prompt, preserve filters/mobile/privacy and featured/ranked independence; public Card exact/latest eligibility incl authorized owner/warm cache, no auto launch/publish/README edit. If not implemented clear disposition.
- [ ] Verify real normal config/Template and model/embedding/Memory defaults, no special installer/autolaunch/overwrite and correct availability, actual helper documented.
- [ ] Local deliver success when publication declined/no auth; later publish verifies current graph/hash/version/namespace/approval, real receipt only. Optional Explore/share approved scope or omission; privacy exact/latest eligibility incl owner/warm caches and explicit sharing/README consent.

- [ ] **Stage 4 coordination:** Verify supported official setup/CLI/device flow where actual needed, identity after denied/expired auth rather than exit alone; no automatic upgrade/install/account/publication, local deliver/decline valid. Actual reviewed exact publish artifact/namespace/visibility/authority only on explicit consent, no dormant handoff/claim feature.

### R-34 — Editorial and handoffs (D34 / S3-AC-34 / T-34)
- [ ] Proof records exact version/claim/limitations/reproducibility and sanitized assets, appropriate SKU patterns, truthful source/outcome, low-cost repeatable workflow not new platform. No market fit conflation.
- [ ] Per-band owner/Planner editorial signoff, scoped docs/version and final Knowledge correctness, no random doc accumulation. Stage 4 detail/lossless-adaptable-unsupported/fidelity matrix and Stage 5 operational format, internal tags/measurement/privacy, source reconnection/proof distribution input early then final. Self-contained, no need chat.
- [ ] Sample actual proof-record/asset reproduction, exact release and environment, source/permission/sanitization, owner refresh trigger; SKU pattern not fabricated effects or market inference.
- [ ] Review early/final Stage 5 editable opportunity format, internal tags/event dictionary and qualification/follow-up with actual outcome/pending, Stage 4 fidelity cases/owner version and external runtime, usable without chat.
- [ ] Zack/Planner public editorial gates per band and actual version docs/corpus refresh/probes, no automatic random new pages or stale source.

- [ ] Review earlier G4/G5/G6 decisions and proof handoffs with actual S5 use constraints, possible scoped Stage 4 planning and actual dependencies, private record storage/authorized sanitized public scope; final M19B/C is not first actionable handoff. For chosen blog content verify existing Claude outline → Codex draft → Claude polish → Zack authorization and factual proof/rights.

- [ ] **Stage 4 coordination:** Early and final handoff identifies actual S4 R0–R6 receiving slice and native source/release/deps/limits, single owner and evidence; M19B not prerequisite to prior approved independent path. Use same canonical proof/refresh with S4 scenarios/S5 learning; distinguish bridge vs export and authored validity vs execution/unsafe loss. No duplicate proof store or external adoption claim.

### R-35 — Closeout (D35 / S3-AC-35 / T-35)
- [ ] All committed ACs with concrete actual evidence, conditional dispositions reviewed, genuine blockers resolved or owner formally changed scope, deferred future work explicitly nonblocking. All bands release status and clean-consumer results accurately recorded.
- [ ] Zack accepts, independent review findings resolved or accepted risk, APDS immutable and old consumers supported; ongoing demand process and Stage 4/5 handoffs complete, no waiting for customer adoption quota or indefinite Stage 3.
- [ ] Audit each inline band signoff and representative underlying evidence: exact published/version/CLI-SDK compatibility, old APDS untouched, real GitHub/Developer clean consumer proof, all conditional dispositions and unverified items with consequence.
- [ ] Final review decision distinct from CI and Zack acceptance; genuine blocker cannot simply label future improvement, owner formally decides any change. Ongoing supply owner and Stage 4/5 handoff complete, no external adoption quota or indefinite work.

- [ ] Check every planned release opportunity's actual status, approved split/combination and corresponding verification. Review any deferral against D01 stage-critical/committed/conditional categories; no automatic scope reduction for duration/cadence. Confirm requirement-change ledger and all affected companion requirements, proof claims and checks reconcile.

- [ ] **Stage 4 coordination:** Preserve accepted M1 and 101 parent slice IDs; verify full parent gate after any approved M11 split; link actual S4 handoff/dormant disposition separately, do not require S4 R6 or candidate activation or S5 completion/revenue to accept Stage 3.

## Notes for reviewer

For each milestone record:
- Repository/branch/SHA/PR; milestone and D/AC/T/R IDs; reviewed diff and relevant external contracts (standard/tag, CLI+SDK release, Registry/API, website links, lock/report/config).
- Findings ranked by correctness/security/contract impact (blocking, needed before signoff, nonblocking follow-up); include exact reproducible evidence, source path/test, expected vs observed. Do not approve on Codex's claim alone. Re-run meaningful targeted checks independently where possible, record commands and unverified cases.
- Distinguish deterministic, local/staged, real-model, actual released consumer and owner checks; use synthetic secret canaries and redact, don't require prohibited live actions. Explicit unresolved test/risk and consequence.
- Conditional scope disposition and authorized changes, user-facing docs decisions, migrations/minimums and rollout order. For freeze gate record closed contract ledger, candidate hashes, downstream probes and approval or blocker.
- Final verdict for this slice: pass / blocked / conditional pass (only approved nonblocking limitation), issue links and next action. Claude review is independent from CI and Zack's owner/product/production approval. A band signoff requires actual evidence and owner approval; final Stage 3 closeout links all artifacts and preserves known limitations.
