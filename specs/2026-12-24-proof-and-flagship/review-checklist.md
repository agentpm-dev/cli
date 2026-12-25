# Review Checklist

Stage 3: Proof & Flagship Experiences. Independent reviewer: Claude Code. Implementer: Codex. Owner: Zack. Review against [spec.md](spec.md), [tasks.md](tasks.md), and [test-plan.md](test-plan.md); D01–35 / S3-AC-01–35 correspond to T-01–35 and R-01–35 below. The chat is not required. No checklist item is pre-passed. Check each applicable item per slice; record findings, fix/retest and final disposition. Mark conditional/not applicable only with reason and evidence.

## Contract surfaces

- [ ] Confirm changes to public CLI flags/stdout/stderr, SDK types/host protocol, manifest/schema/standard, lock/source resolution, API contracts/migrations/permissions, website routes/evidence, trace/report paths, Templates/config and package artifacts are explicitly intended. Inventory breaking changes, compatibility/migration, readers-first rollout, minima and deployed claims. Inspect actual diff against approved source, not just Codex explanation.
- [ ] Immutable APDS 1.0.0 and published artifact/tag versions untouched; parallel 1.0.0/1.1.0 support and independent validation/metadata integrity. Operational Runner features do not silently become normative APDS. Candidate standard freeze is a hard gate, see R-18 and tasks.md.
- [ ] Check normative source ownership per artifact/version, compatible mixed graph and exact selected identities, provenance, legacy support and health/readiness distinctions. No silent fallback, invented digest, alias mandate, fake evidence or blanket compatibility.
- [ ] Check human and machine consumers separately; no accidental preflight or host protocol change, hidden auto-execution, secret exposure, or user-facing copy implying unsupported actions. Technical docs match contracts; intentional public docs changes approved by Zack/Planner at band gate.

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

### R-01 — Baseline and release discipline (D01 / S3-AC-01 / T-01)
- [ ] Check actual current main/shipped sources and before-state evidence; Stage 2 unperformed checks not retroactively passed.
- [ ] Each changed slice has binding requirements, focused review/verification and dependencies; candidate vs released gates separate; no unapproved deploy/paid calls or scope creep.

### R-02 — Proof (D02 / S3-AC-02 / T-02)
- [ ] Reproducible claim, audience, environment, exact versions/config and expected/actual results; separate technical/product/category/market evidence.
- [ ] Actual-model quality, costs and failure attempts retained; no valid schema or polished recording treated as useful workflow/customer demand without evidence.

### R-03 — Ongoing supply process (D03 / S3-AC-03 / T-03)
- [ ] First-party official quality and namespace maintenance documented, @zack experiments honestly marked, existing examples repo and historical versions retained.
- [ ] Opportunity Markdown schema, alternatives/reuse/connect-first, cluster, review/validation/distribution/source feedback/outcome and ownership independent of Stage 3; Stage 5 handoff usable. Internal exercise vs external demand clearly labeled; no fake tags/stars/outreach.

### R-04 — Measurement (D04 / S3-AC-04 / T-04)
- [ ] Check internal package classification only; actual measured event semantics and denominators, observable vs blind spots and consent/retention; no prompt/code/private/secret payload collection or public ranking signal. Approved Stage 5 handoff and implementation limited to justified events.

### R-05 — Trust boundary (D05 / S3-AC-05 / T-05)
- [ ] Inspect actual enforcement (paths/symlinks/TOCTOU, subprocess env/credential resolution and leaked logs, scopes, untrusted contents, cancellation). Normative 1.0 env semantics preserved.
- [ ] Declared vs granted vs enforced vs unknown explicit, no universal OS sandbox promise, prompt policy not confinement. Negative canary tests and residual risks; first-party promised boundaries actually enforced.

### R-06 — Exact identity (D06 / S3-AC-06 / T-06)
- [ ] Follow exact graph identity through scope selection, Skill dependency, name mapping, dispatch, trace/report and SDK/Registry inspection; prove fixture calls actual correct version. Only unambiguous legacy fallback; explicit error if truly ambiguous, no highest/first/alias mandatory.
- [ ] Multi-version applicable vs unavailable distinction, kind/source and other Agent isolation; no wrong global inheritance.

### R-07 — Model providers (D07 / S3-AC-07 / T-07)
- [ ] Responses is proper protocol translation including opaque state/Tool results/call IDs, streaming/usage/refusal/incomplete/cancellation, not endpoint-only changes. No implicit provider-hosted capability, hidden model fallback or private reasoning leak.
- [ ] Existing Chat Completions/Anthropic/Ollama/process/host behavior maintained; actual current capability matrix, real authorized model proof and owner disposition other providers.

### R-08 — Embeddings (D08 / S3-AC-08 / T-08)
- [ ] Correct built-in model/dims/normalization and explicit disabled/mismatch behavior, keys separated, existing process/host support; no implicit re-embedding or falsely ready Knowledge. Actual published corpus query and no mandatory special provider script.

### R-09 — Readiness/config (D09 / S3-AC-09 / T-09)
- [ ] Shared truthful readiness incl optional vs blocking, TUI/CLI/SDK alignment, actionable remediation; no ready=execution assumption.
- [ ] Generic Manager config generation, precedence/scope/credentials and branding ordinary package; no overwrite/autolaunch/hidden Agent feature. Fresh ordinary package setup demonstrated.

### R-10 — Stream and cancellation (D10 / S3-AC-10 / T-10)
- [ ] Bounded transport/Tool/host cancellation and process cleanup, meaningful stage progress, actual terminal status; external unknown effect safe no replay. Existing Run/step limits and accounting; no raw provider thinking or unnecessary calls.

### R-11 — Conversation structure (D11 / S3-AC-11 / T-11)
- [ ] Separate Conversation layer from Run and Memory; actual Run enters authored Loop, ordered trace/report refs, precise context input and project/Agent isolation. No hidden phase jumps or old side effect replay; migration/old report access addressed.

### R-12 — Durable privacy (D12 / S3-AC-12 / T-12)
- [ ] Versioned store rationale and crash/concurrency/restart/delete/opt-out controls; no reconstruction from redacted traces, credential/prompt transcript retention beyond policy, hidden telemetry or stale approval. Secrets canary and scope isolation verified.

### R-13 — Context budgets (D13 / S3-AC-13 / T-13)
- [ ] Context precedence and actual limits, validated handoff protected, source/compaction visibility, no infinite cost or phase scope leak. Summaries non-authoritative current files reread. Long/oversize tests honest.

### R-14 — Execution surfaces (D14 / S3-AC-14 / T-14)
- [ ] TUI continuous by default, isolated headless default, explicit resume/host control, compatible config and protocols, no cross-project continuation. Do both SDKs match actual CLI/host lifecycle? Old scripts work or documented intended migration.

### R-15 — Output (D15 / S3-AC-15 / T-15)
- [ ] Canonical payload/status separate from human presentation, preserves useful content, structured stdout and stderr noise controls; preflight --json vs bidirectional --machine vs one-shot selector distinct. Legacy/host/report envelope compatible, failure not success inferred from prose.

### R-16 — Clarification / queue (D16 / S3-AC-16 / T-16)
- [ ] Waiting-for-info not approval or completed; new Run via entry with current state, queue only safe boundaries; explicit cancellation/deny/restart, no duplicate effects or implicit permission. Complex suspension not accidental expansion.

### R-17 — TUI (D17 / S3-AC-17 / T-17)
- [ ] Interaction first, useful conversation/readable final output and generic branding across sizes, accurate readiness; no privileged Developer or feature loss. Debug/trace/memory/report/context/phase views accessible, owner verified actual terminal behavior and redaction.

### R-18 — APDS freeze and compatibility (D18 / S3-AC-18 / T-18)
- [ ] Normative 1.0 unchanged, 1.1 candidate separately versioned, independent Rust/Python fixture parity across versions, Registry validates actual artifact rather than trusts client; CLI/Registry/Harness/SDKs/site both versions and accurate legacy/unknown behavior.
- [ ] Review ownership of each authored field per package standard, mixed graphs (1.0 Agent + 1.1 Loop and inverse/Skill/Tool) and unsupported cases. Cross-version assembly is implementation, not a blanket standard requirement; Health/evidence/Runner distinction truthful.
- [ ] Inspect freeze ledger, not just schema diff: all authored decisions closed, actual candidate downstream local lock/graph/Template render+validation/MCP/credentials/capabilities, representative GitHub composition and Developer Agent + new Loop transitions/phase bindings/late publish, native Memory operations and Knowledge/Profile/Skill metadata, clarification/presentation/approval/terminal contracts exercised by actual consumers. Candidate PRs may be written/iterated earlier. No circular publication dependency or official new-version package before freeze.
- [ ] All candidate revisions/fixture IDs/results reviewed, affected probes rerun after changes; explicitly check all later requirements no known new APDS changes. Review/owner signoff **before** immutable publication/GA; if incomplete delay and release compatible independent work only. No planned 1.1.1, no mutable tag or canonical published schema rewrite. Reader-first rollout plus old/new/mixed production smoke after approval.

### R-19 — Transition / presentation contract (D19 / S3-AC-19 / T-19)
- [ ] Normative owner is from/on/to transition, outcome-specific schema; actual result validated and passed unchanged/identifiable; added context separate; optional phase default justified, no redundant input schema. Text/JSON and terminals, old no-contract semantics.
- [ ] Schema/outcome/result repairs bounded and distinct from Tool retries as appropriate; invalid output cannot advance. Optional/required presentation policy, meaningful format/presence not fake semantic verification, no mandatory extra model call. Machine payload still available.

### R-20 — Approval / declarations (D20 / S3-AC-20 / T-20)
- [ ] Descriptions clarify checkpoint, actual action/scope/args/evidence displayed; decision tied to material inputs, stale/change requires fresh approval. MFA/deny/pending/timeout/cancel behavior, no success/publish on denial.
- [ ] Conditional portable enum/action policy based on real trust review, no free-text-only entitlements or inferred action safety; per-input deterministic mapping when implemented, conservative unknown. Declared/granted/enforced clear, strict credential scopes and old normative env preserved. Residuals and conditional evidence approved before freeze.

### R-21 — Local composition (D21 / S3-AC-21 / T-21)
- [ ] Actual local transitive graph across applicable kinds via Manager/SDK, explicit source/exact identity, local build preparation and graph/frozen/stale/clone semantics; no fake registry provenance/install evidence.
- [ ] Local auth-free lint/package/dry-run, appropriate remote auth when needed, publishable graph actual published deps/order and independent validation, no source path escape/distribution or changed immutable packages; genuine local Run not merely install.

### R-22 — Template root (D22 / S3-AC-22 / T-22)
- [ ] Existing synth fallback plus fully authored rendered root, Template dep agreement/kind/range/variables/conformance at appropriate author/package/Registry checkpoints; invalid scaffold rejected. Consumer actual render/lock/validation, safe path/no overwrite/no secret interpolation, no auto execution. Normative decision closed before freeze.

### R-23 — MCP (D23 / S3-AC-23 / T-23)
- [ ] Distinguish external capability vs verified APDS packages, preserve existing exports; HTTP/stdio auth/discovery/scope/allowlist/identity and errors grounded in actual runtime. No arbitrary new allowed Tools/phantom lock entries.
- [ ] If authored imports chosen, portable requirement/optional/default and consumer override/auth permission explicit, validation/old exports tested; otherwise config imports seamless and disposition documented. Real external read supported and failure tests, no GitHub-specific Runner hack.

### R-24 — GitHub integration flagship (D24 / S3-AC-24 / T-24)
- [ ] Real read-only maintainer workflow useful and reproducible from published ordinary Template, actual current external endpoint/auth/allowed repo/tools, no remote writes or inherited duplicate network access.
- [ ] Reusable maintained dependencies published before Template, generic config/README prerequisites/extension guidance, actual trace/result and failure/denied fixtures. Proof before full Developer; honest claimed surfaces.

### R-25 — API auth/resource constraints (D25 / S3-AC-25 / T-25)
- [ ] Current API contracts/auth/internal website key audited, generic no-model credential mechanism, public no auth where allowed, private access/cache principal boundaries and revoked/missing secrets, bounded responses/pagination/limits.
- [ ] Realistic measured envelope on 0.5 CPU/512MB and actual worker configuration, latency/resource/error evidence and cache correctness; no unapproved production load, paid capacity or speculative parallel API. No fabricated capacity guarantee.

### R-26 — Docs sources (D26 / S3-AC-26 / T-26)
- [ ] Knowledge first broad orientation then precise independent docs/standard retrieval, exact version/source provenance and standard authority; public raw content if justified, no arbitrary URL fetch/second API. No vector provider dependency for read Tools.
- [ ] Prior corpus limitations tested incl broad first-run/SDK load vs execute, accurate fallback/unknown/citations, actual source/version matched after final refresh; answer quality not merely nonempty results.

### R-27 — Generic Tools (D27 / S3-AC-27 / T-27)
- [ ] Narrow reusable independent contract, read/list/search vs write/edit/process/chunk separation, generic I/O, shared code justified. Actual path/symlink/size/encoding/edit conflict protections, structured argv/cwd/env/time/output and tested denied execution; no unrestricted shell or claim argv is sandbox.
- [ ] Conversion/chunk source provenance stable, errors bounded, existing examples improved or replaced with rationale and immutable versions; independent execution evidence.

### R-28 — Manager-backed Tools (D28 / S3-AC-28 / T-28)
- [ ] Actual CLI reused, not second resolver/validator, stable structured output/error and status; distinguish preflight/lint vs actual Tool/Agent/SDK test. Auth-free local operations, real publish guarded separate, actual receipt and no secrets/log scraping.
- [ ] Knowledge/Memory lifecycle existing contract used, independent install/SDK proof, exact package versions and scoped phase inventory, no global all-tools binding.

### R-29 — Skills / Profile (D29 / S3-AC-29 / T-29)
- [ ] Artifact-authoring reusable Skills separate from higher-level workflow Skills; all relevant kinds and verification/publishable moment. Profile AgentPM-only code generation/understanding, helpful action and advice, Learn/Build/Maintain equal; bounded collaboration not formal modes.
- [ ] Inherited Tools follow scope and Loop policy; no global mutation because instructional Skill useful. Independently usable packages and current docs/standard authority.

### R-30 — Knowledge / Memory (D30 / S3-AC-30 / T-30)
- [ ] Vector docs+focused reference clear roles and current provenance/model metadata, compact Context if justified, fallback exact docs. Refresh after docs editor signoff, historical releases unchanged.
- [ ] Normal Memory Blueprint with actual native scopes/triggers/operations/eligible phase/global behavior, record schemas/retention and state provenance; no transcript duplicate, stale verification or credential. Actual native operation candidate probe, separate from conversation persistence.

### R-31 — Developer Loop (D31 / S3-AC-31 / T-31)
- [ ] New authored Loop, actual route matrix including direct Learn, Build/Maintain/revise/test, Deliver and optional Publish, clarification/deny/abort; edge contracts and phase-scoped capability exposure, exact identity. No special Harness implementation or global write Tools.
- [ ] Inspect late publish after decline and restart: new Run Understand, verified current graph/artifact and scoped revalidation, no unnecessary rebuild or stale test trust, explicit approval. Changed files/auth/versions/denial fail safely. Before freeze actual representative Agent graph, final version clean proof.

### R-32 — Developer experience (D32 / S3-AC-32 / T-32)
- [ ] Same normal Agent install graph/run as anyone; equal Learn/Build/Maintain substantive workflows, headless machine Learning entry, useful actual code/test changes not advisory wizard, preserve unrelated workspace, collaborative but bounded autonomous actions. No unrestricted general coding.
- [ ] Real-model rubric and repeat attempts with truthful negative/unknown evidence, deterministic regressions, clean installed ordinary Agent, supported surfaces. No customer fit claim.

### R-33 — Entry, publish, sharing (D33 / S3-AC-33 / T-33)
- [ ] Generic config/Template including workspace/model/embedding/runtime/Memory, normal help/install and fallback, no privileged requirements. Local delivery success without publishing, proactive optional publish after current-state/namespace/version/approval check, real receipt only and safe late follow-up.
- [ ] If optional Explore/share implemented with Zack approval: editable/manual prompt, preserve filters/mobile/privacy and featured/ranked independence; public Card exact/latest eligibility incl authorized owner/warm cache, no auto launch/publish/README edit. If not implemented clear disposition.

### R-34 — Editorial and handoffs (D34 / S3-AC-34 / T-34)
- [ ] Proof records exact version/claim/limitations/reproducibility and sanitized assets, appropriate SKU patterns, truthful source/outcome, low-cost repeatable workflow not new platform. No market fit conflation.
- [ ] Per-band owner/Planner editorial signoff, scoped docs/version and final Knowledge correctness, no random doc accumulation. Stage 4 detail/lossless-adaptable-unsupported/fidelity matrix and Stage 5 operational format, internal tags/measurement/privacy, source reconnection/proof distribution input early then final. Self-contained, no need chat.

### R-35 — Closeout (D35 / S3-AC-35 / T-35)
- [ ] All committed ACs with concrete actual evidence, conditional dispositions reviewed, genuine blockers resolved or owner formally changed scope, deferred future work explicitly nonblocking. All bands release status and clean-consumer results accurately recorded.
- [ ] Zack accepts, independent review findings resolved or accepted risk, APDS immutable and old consumers supported; ongoing demand process and Stage 4/5 handoffs complete, no waiting for customer adoption quota or indefinite Stage 3.

## Notes for reviewer

For each milestone record:
- Repository/branch/SHA/PR; milestone and D/AC/T/R IDs; reviewed diff and relevant external contracts (standard/tag, CLI+SDK release, Registry/API, website links, lock/report/config).
- Findings ranked by correctness/security/contract impact (blocking, needed before signoff, nonblocking follow-up); include exact reproducible evidence, source path/test, expected vs observed. Do not approve on Codex's claim alone. Re-run meaningful targeted checks independently where possible, record commands and unverified cases.
- Distinguish deterministic, local/staged, real-model, actual released consumer and owner checks; use synthetic secret canaries and redact, don't require prohibited live actions. Explicit unresolved test/risk and consequence.
- Conditional scope disposition and authorized changes, user-facing docs decisions, migrations/minimums and rollout order. For freeze gate record closed contract ledger, candidate hashes, downstream probes and approval or blocker.
- Final verdict for this slice: pass / blocked / conditional pass (only approved nonblocking limitation), issue links and next action. Claude review is independent from CI and Zack's owner/product/production approval. A band signoff requires actual evidence and owner approval; final Stage 3 closeout links all artifacts and preserves known limitations.
