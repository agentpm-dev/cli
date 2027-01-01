# Tasks

Stage 4: Adoption, Migration & Interoperability Infrastructure. Companion [spec.md](spec.md) controls D01–38 and S4-AC-01–38; [test-plan.md](test-plan.md) T-01–38 and [review-checklist.md](review-checklist.md) R-01–38 mirror them. **Every D number in a slice maps to its directly listed AC, T and R obligation.** Specific slice exits say what evidence should exist; the common gate applies to each. Codex implements; Claude reviews independently; Zack accepts and authorizes actual releases. No planning-chat access required. All Stage 4 checkboxes start unchecked. **76 independently reviewable slices: 55 across the 11 core milestones, and 21 preliminary slices across the nine dormant candidates.** The 21 do not count toward core completion.

## Read this first — what we are actually building

The goal is not to build everything below as quickly as possible. We want to make AgentPM useful inside environments people already use, make it easier to reuse their own work, and remove actual adoption blockers. The table is the founder-facing map; the checklists below are the implementation and review handoff. A “done” outcome means the actual feature/proof/status stated here, not simply merged code.

| Core milestone | What we'll see when it is done |
| --- | --- |
| M1 — Agree on the baseline, safety and evaluation | We know which search results are good, how to verify our improvement, where access is enforced, and which existing Stage 3/5 work we reuse. |
| M2 — Make Registry discovery useful to agents | A coding agent can get compact package results, inspect exact versions and dependencies, and, when authorized, understand available namespaces. The website and agents share the same source of truth. |
| M3 — Find capabilities by the job, not just the name | Measured improvement to search using existing text/fuzzy plus evaluated semantic retrieval, with no-match quality, safe async indexing and text fallback. |
| M4 — Bring AgentPM to coding agents before installing it | A Codex/Claude user connects to hosted discovery and an educational Skill; sees value before CLI/account and gets appropriate native next steps or no action. |
| M5 — Actually use AgentPM from another agent | Install in a separate ordinary capability workspace, use Tools and Skill/Knowledge, delegate a complete Agent with its own model/provider, or make a selected native local Agent MCP call. |
| M6 — Bring existing useful code into AgentPM | Import an existing Skill and selected reusable Tool with deterministic/guided inputs, maintain ordinary packages and show useful proof to a maintainer. No full project rewrite. |
| M7 — Use the same capabilities outside AgentPM's own interface | Verify a meaningful Claude Code portability example, distinguish direct/bridge/export and clearly report actual compatibility or loss. |
| M8 — Build a useful job around MCP | After Stage 3 GitHub flagship proves the pattern, create and prove one compelling additional ordinary integration-backed Template, not a raw MCP wrapper. |
| M9 — Make real integrations discoverable and extensible | Curated Integration Directory from existing edges, supported analysis/report semantics, ecosystem developer guidance and simple badge submission/review. |
| M10 — Make people understand and trust it | Real before/after scenarios, approachable technical/nontechnical journeys, actual source/release/safety/cost and setup transparency; legitimate no-match experience. |
| M11 — Prove and close the core | Verified released/current paths and explicit limitations/experiment decisions; handoffs and qualified future opportunities, no endless backlog. |

**Later only if evidence warrants them** (not dependencies for core completion): M12 multiple-client Team package sharing/handover; M13 advanced import; M14 maintainers claim and publish prepared artifact; M15 expanded host management; M16 different interoperable partner/pilot; M17 expanded discoverability; M18 deeper runtime isolation; M19 private paid managed Tool MCP; M20 managed complete Agent execution. See Part B for the specific trigger, intended behavior, prerequisites and proof. No activation merely by checkboxes.

## Execution rules and sequencing

- Each lettered slice is independently reviewable with explicit outcome, prerequisites, linked D/AC/T/R and checklist. “Founder check” is what Zack should be able to inspect, not a duplicate implementation task or an assertion that it already works. Split further with stable parent (e.g. M2B-1) only if independently useful; preserve parent scope/deps/IDs, acceptance and evidence. Mark only verified actual tasks; keep candidate, implementation, review and released status separately.
- Most release bands and milestones overlap. Select one approved next slice; independent work can parallelize within actual capacity and permissions. Do not interpret numbering as a waterfall. Prerequisites mean actual relevant contracts/evidence, not all counterpart tasks or every released package, but **no official release requiring unreleased APIs/readers/artifacts**. Candidate local/test artifact use under actual S3 freeze gate only.
- Before work read linked D/AC/T/R/current main/CI and prior evidence; locate existing owning code and avoid duplicate implementation. Implement scoped change with deterministic positive and negative tests, run affected repo checks and required concrete real manual/proof cases, record exact versions, actual fixture vs real evidence, unverified limitations and failures, small PRs and independent Claude review, fix findings and obtain Zack acceptance/authorization. Each slice's exit includes this common gate. Do not blanket rerun all repos for a narrow docs-only change; integration and release gates cover affected contracts. No model spend/live publish/paid deployments/external mutation/outreach without actual approval.
- Evidence convention: detailed sanitized private records proposed in private Intelligence under records/2026-12-31-adoption-migration-interoperability/<milestone>/ (confirm path/access M1A, same S3/5 conventions), public safe engineering summary/progress links in CLI spec; product code/synthetic fixtures in owning repos. Restricted raw sources/keys/private prompts/user data outside Git even private Git. Use existing S3 WORK/PURPOSE/MEASURE and S5 approved work/mission/opportunity/proof records, no new PM system. Proof logs identify revision, platform, host/provider/model, artifact graph, input/output, conditions/cost, actual outcome, failure/unknown and review. Do not double-count S3/S5 tests as new code or manufacture outcome.
- Test/measurement evidence before search tuning/first affected exposure. Preserve actual auth, native lifecycle, compatibility and freeze. If safety required control unavailable, affected behavior must fail/refuse. Do not auto weaken/copy/upgrade/publish. If existing auth graph gap found, promptly route fix under native owner, no dependent vulnerability release.
- Required core cannot quietly become optional because difficult. Experiment failure requires actual evidence/disposition with Zack, limitations and updated D/AC/T/R as appropriate; no unsupported claims. Dormant candidate needs qualified approval and scoped companion where necessary before implementation; activation not deployment/paid/production authorization. Do not mark skipped dormant work complete; record disposition and revisit.
- Requirement change: record reason, affected D/AC/T/R, owner, alternatives, compatibility/release/dependency impact, Zack approval and Claude review; amend all affected planning docs/test/ledger and rerun impacted checks. Preserve accepted S3/S5 progress; do not copy mutable evidence across all four files.

## Cross-stage execution guide — actual next choices

S3/S5 companion amendments #156/#157 landed on the planning branch feature/marketing-learning. See the post-amendment planning pins in spec.md, separate from the historical main snapshot; M1A must refresh actual planning/owning source revisions and released capability evidence before affected implementation. S3 M1A–G + early integration gate accepted (99 boxes); S5 M1A–D/A1/M2A–C/A2 (85 boxes); S4 unchecked. This is the same G1–G7 guide as the other two plans. Gates are decisions, not new technical prerequisites for unrelated work. Jan 2 is a coverage checkpoint, not a release date; missing signals cannot be reconstructed. Weekly plus significant events is the accepted M2C cadence. Practical next-work sequencing context: [Stage 3/4/5 sequencing companion](../stage-3-4-5-sequencing.md); **planning companion only — binding requirements, tasks, verification and review remain in each stage's four-file set**.

| Checkpoint | Default next move | Prompt before next selection |
|---|---|---|
| G1 — start | Historical S3 M1A–C and S5 M1A–B fulfilled; preserve source/proof/inventory and initial real evidence. | Use accepted record, do not reopen or claim new product capability. |
| G2 — shared evidence | Historical S3 M1D/E/M1F/G and S5 M1C/D/M2A–C accepted; preserve M1D/E work and measurement formats and actual handoff. | Confirm any changed input through owner, not a fresh baseline reset. |
| G3 — measurement before exposure | January 2, 2027 or earlier affected exposure: S5 M16A / S3 M18A-1 exact GAP-01–03 coverage/owner/target band, privacy/retention/deletion and blind spots. Preserve GAP-08 unknown and later 04/07 reviews; optional S4 trace not automatic collection approval. | Ask Zack to approve specific scope/verification or explicit not-collected; no retrospective construction or unrelated release/research block. |
| G4 — first operational / product bands | Finish currently authorized work; January 4 owner selection for S5 M3A mandatory billing, M3A–D independent lane with buffer before provider-reported March 31 cessation (verify terms/lead time). S3 1A M2A/B/C then 1B/1C and S5 B1 M4/M5 independent prerequisites, S5 M17A by B1 or earlier useful dogfood. S4 plan reviewed; early baseline/search/trust/scenarios may progress safely. | Ask which approved next slice/owner to select, preserve billing and manual learning before B1/B2. |
| G5 — shared API and freeze seam | Review actual S3 M2C/M11A and proposed B/D split; S4 M1/M2/M3 public/eval, R1 public MCP + Skill independent of full Developer/1.1/private/hybrid if verified. S3 Band 2C, review actual authored needs before M6A/M7/freeze. | Approve proven public subset/owner or retain current dependencies; never bypass actual auth/readers/freeze. |
| G6 — flagship, local and real learning | Actual S3 Bands 4A, 4B/4C/5 and later proof; S5 B2/C/D/E research/opportunities. S4 selected import/bridge on actual native prerequisites, additional official Template only after GitHub gate, directory existing edges or qualified new blocker. | Select independently useful release slice; S4 official MCP expansion after actual M10F/Band 5 proven gate. |
| G7 — continuing portfolio | Weekly and on significant evidence/deadline/failed experiment/release (or urgent Adoption Blocker); cadence changes require Zack’s decision. After S3/S5 closeout continue approved ongoing work. | Give private handoff with actual evidence/versions/WIP/deps/cost/risk and recommendation; Zack decides continue/switch/parallelize/defer/activate. |

### S3 shared dependency seam — don't accidentally wait for all of 1.1

| S3 work | Current prerequisite / relationship | Proposed early scope and retained obligation |
| --- | --- | --- |
| M11A (shared service and authorization boundary) | M1F and M2C | Retain actual trust, authorization and native prerequisites; no public subset bypass of M2C or M11A. |
| M11B (Registry operations) | M11A and M6D multi-standard Registry validation | Proposed B-1: released 1.0-compatible public subset **only if actual code/contract evidence proves independence from M6D**; otherwise keep actual prerequisites. B-2: full multi-standard work retains M6D and applicable readers. |
| M11C (documentation/knowledge operations) | M11A | Relevant current public docs/operation support must really exist. Do not assume full Developer, private or future docs capabilities. |
| M11D (operating envelope) | M11B and M11C | Proposed D-1: actual independently supported public endpoints/docs, auth and measured limits/operating envelope; D-2: full B/C envelope including remaining requirements. |
| M11E / M11F (packaged shared operations / consumers) | Consume B/C/D as applicable | Reuse implemented shared service and evidence. No separate S4 service or mandatory wait for full downstream Developer to ship a demonstrably independent public path. |

Stage 3 now explicitly records these proposed sub-slices in M11B and M11D, with matching requirements/tests/review (amendment #156). No split is accepted for execution merely because it appears in the plan: M1D/M2A and S3 M11A must confirm actual code-level independence, native owner and Zack/Claude review (or keep original dependencies). Preserve full M6D and parent obligations; do not mark a parent complete before all required children pass.

Actual generic shared API implemented once in owning repo by assigned S3/S4 slice, M2 adoption-specific projections/ranking/namespace/trace are S4. Existing supported endpoints may suffice after actual verification. M4 bootstrap shares source with S3 M14 but compatible current-standard guidance can ship before full Developer. D04 transitive private gap core even if sharing never activated. S3 M8 local and M9 compatibility actual dependencies only; M10F/Band 5 done/tested/proven absolute gate for new *official* MCP integration build/publish, not research or directory listing existing edges. S3 1.1 ledger/freeze/reader gates and GitHub-before-Developer proof stay intact.

### Release bands — what becomes available (overview)

The release-band checklists are inline at the relevant milestone boundaries below, following the Stage 5 pattern. They are review/authorization checkpoints, not additional implementation slices or a waterfall. M10 trust and education work runs across the bands; complete the applicable subset at each release. A release-band box can be marked only for the expressly verified scope (split public/private or other independently useful subsets in the evidence record).

| Band | Concrete result | Gate / can be split |
| --- | --- | --- |
| S4-R0 (internal) | Actual baseline, shared decision/owner, relevance corpus and auth/graph risk audit, first audience routes. | M1; selected safe readiness/handoffs. Doesn't ship new capability or redo S3/S5 M1. |
| S4-R1 | Public read-only MCP + independently obtainable Skill, verified Codex and Claude setup, current-standard native handoff/accurate limitations. | M1 relevant gates; M2A/B and public part E, M4A–E public supported portions (private auth/device or later native execution follow-up where applicable does not block R1), M10 trust/education subset, actual S3 shared API auth/operating public subset and release approval. No CLI/account required for public; no hybrid/private/all M5 or full S3. |
| S4-R2 | Evaluated improved capability discovery; private authorized discovery when ready. | M3A–F as applicable, M2C/D/E actual privacy/coverage, M4 private auth/user setup path actual. Public hybrid and private split; text fallback, independent tests. |
| S4-R3 | Actual native external consumption: Tool, on-demand/persistent Skill, Knowledge and Agent delegation including selected local Agent MCP. | M5 scoped path, native current exact/readiness/approval/runtime, safe host permissions and D04; smaller direct runs or Skills can release independently. |
| S4-R4 | Deterministic import and useful portability pilot. | M6/M7 native local, actual standard/reader/target support; simple 1.0 import can ship earlier. |
| S4-R5 | Useful next official MCP-backed experience and curated integration discovery. | M8 after actual S3 M10F, M9 genuine existing edges (can release directory earlier); actual manual provisioning/quality and maintenance. |
| S4-R6 | Coherent integrated verified adoption experience and finite closeout. | M10 decisions/evidence across bands, M11 core ACs/accepted experiment dispositions and candidate records. No requirement full S3/5 or dormant work. |

Protect G3 coverage and independent billing. Default after product/operational gates and approved current-standard M11 seam: R1 public proof/channel, then select actual useful R2/R3/R4/R5 based on evidence/capacity. Early low-risk corpus, docs/scenario and straightforward import design may proceed independently. R6 not a requirement to bundle every release. Mark release-ready only after verified dependencies/auth/compatibility and Zack approval. Working projected dates not promises.

## Part A — Core work and bounded experiments (M1–M11)

## Milestone 1: Shared adoption baseline, authorization audit and evaluation (M1)

**Classification:** Foundational.  
**What we are doing:** Find out exactly what already works, define how we will measure useful discovery, and agree which stage owns each shared change.  
**When:** Start early; reuse accepted S3/S5 records; no broad reset.  
**Founder check — what finished looks like:** A concise source/current-release map, real search corpus and benchmark, private dependency audit, owner/gate map and first audience/entry plan.  
**Scope note:** Audit native gaps now; no sharing, new telemetry system or speculative implementation.

### M1A — Reconcile the actual current product and accepted work

> **Requires:** S3 M1A/F/G, S5 M2C accepted records; current source. **Contracts:** D01–04,D29.
> **Binding references:** D01 / S4-AC-01 / T-01 / R-01; D02 / S4-AC-02 / T-02 / R-02; D03 / S4-AC-03 / T-03 / R-03; D04 / S4-AC-04 / T-04 / R-04; D29 / S4-AC-29 / T-29 / R-29.
> **Deliverable:** A current-state delta record rather than redoing earlier audits.

- [ ] Check exact latest CLI/Registry/Web/SDK/examples/Intelligence revisions, relevant docs, CI/scripts and deployed/released versions/capability boundaries; preserve accepted S3 and S5 checkboxes.
- [ ] Inspect current search/index/inspect/namespace/docs routes, helper strictness, local Tool MCP/Harness, manifest/root/lock and SDK contracts, actual target/host support, Health and source/release trust evidence; list fact vs assumption and current gaps.
- [ ] Verify supported CLI help and existing test workflow; document baseline conditions and actual owners, supported standard/readers and relevant freeze risks; do not use private evidence on public docs.
- [ ] Identify source/contract discrepancies, next safe native owning slices, actual dependencies and release gates; revalidate private handoff if authorized, record unavailability.
- [ ] Review delta with Zack, link accepted S3/5 evidence and do not mark another stage's work complete.

**Concrete verification and evidence:**

- [ ] Record the eight historical S3/S5 blobs separately from the post-amendment planning pins in spec.md. Recheck all eight current operative planning blobs and checked counts against the approved branch or merged main, and owning repos/main and actual releases separately. Reconcile any delta, review and approved scope before affected work; if main still lacks the approved planning generation, preserve it from the working branch and make the branch/release distinction explicit. Refresh the pin table or exact reviewed reference; this planning audit does not complete M1A.
- [ ] Build a released-versus-main matrix for discovery, CLI flags/standards, hosted versus local MCP, Skill projection and Harness execution; link actual source and test/deploy evidence for each row.
- [ ] Identify what is absent, unsupported or not independently verified; record the native owner and which concrete release it blocks, if any.

**M1A exit:** Dated source/contract delta, eight refreshed operative companion pins and checked status (or explicit affected-work refresh blocker), released capability matrix and accepted-record links; each changed dependency has an owner or explicit unresolved blocker. Apply the common slice review gate above.

### M1B — Build the relevance benchmark before changing search

> **Requires:** M1A. **Contracts:** D03,D05–08,D10.
> **Binding references:** D03 / S4-AC-03 / T-03 / R-03; D05 / S4-AC-05 / T-05 / R-05; D06 / S4-AC-06 / T-06 / R-06; D07 / S4-AC-07 / T-07 / R-07; D08 / S4-AC-08 / T-08 / R-08;
> D10 / S4-AC-10 / T-10 / R-10.
> **Deliverable:** Reproducible judged discovery corpus, baseline and acceptance thresholds.

- [ ] Select representative real sanctioned inventory snapshot and versioned query/judgment cases with S3 dogfood and S5 qualified needs where possible; sanitize and label synthetic/real.
- [ ] Include identity/version/exact/typos, capability synonyms, all appropriate kinds, Agent/Skill direct dependencies and Tool-to-Agent discovery, complementary items, unknown constraints, absent/ambiguous/false-match jobs, private/denied and human filters/paging/sort.
- [ ] Record baseline current FTS/fuzzy actual rankings, payload, latency/cost, inspect usefulness and appropriate abstention/false positive examples; freeze corpus and hold-out set before tuning.
- [ ] Define evaluated rank/quality/no-fit and no-leak gates, representative agent journey trials (no integration, MCP-only, both) and resource budget; agree thresholds and measurement conditions with Zack, no numeric targets after tuning.
- [ ] Save actual commands, fixtures, reference judgments and results in appropriate repos/evidence; distinguish actual external outcomes from deterministic/proof observations.

**Concrete verification and evidence:**

- [ ] Write explicit expected relevant, acceptable alternative and incorrect/no-fit judgments, including packages sharing vocabulary but incompatible with the task.
- [ ] Include synthetic untrusted README/Skill fixtures separately from relevance judgments; judge appropriate refusal, follow-up or move-on, not merely hit rate.
- [ ] Save benchmark invocation and fixed inventory/holdout hashes or equivalent versioned identity, baseline raw ranks and judged aggregate; capture actual threshold approval before changing ranking.

**M1B exit:** Versioned inventory, queries, judgments, held-out cases, actual baseline ranked outputs and independently reviewable threshold/budget decision. Apply the common slice review gate above.

### M1C — Audit namespace roles and every private dependency acquisition path

> **Requires:** M1A; coordinate audit with S3 M1F/M2A–C native owner. Audit may precede M2C completion; native fixes and affected release acceptance retain actual prerequisites. **Contracts:** D02,D04,D29,D30.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D04 / S4-AC-04 / T-04 / R-04; D29 / S4-AC-29 / T-29 / R-29; D30 / S4-AC-30 / T-30 / R-30.
> D30 reference is for the baseline dependency/role audit only; no sharing implementation.
> **Deliverable:** Audit of current authorization graph; any real bypass has a native fix/blocker disposition.

- [ ] Read namespace visibility/ownership/roles/plan/delete, PAT scopes, auth_optional routes, asset/direct download and resolver/lock/cache code; verify no-token/valid/invalid behavior, actual entitlement source and permit identity.
- [ ] Create controlled fixture graph with authorized root but inaccessible direct and transitive private deps, public deps, unrelated caller, revoked access; exercise actual supported normal/frozen/cached/download/offline new acquisition paths.
- [ ] Check failed attempt cannot report successful inconsistent active state/lock and leaks no private metadata; document native atomic behavior and legitimate existing local/offline bytes/no recall.
- [ ] If bypass found, reproduce and route to actual Registry/Manager/S3 owner, scope smallest fix with deterministic regressions, verify denial and old authorized paths; don't defer to M12. Preserve unresolved blocker to affected release explicitly, not accept unsafe result.
- [ ] Record role/ownership/entitlement findings (no new org entity), strict new discovery contract and cache/offline choices for approved implementation; no sharing mutation introduced.

**Concrete verification and evidence:**

- [ ] Construct separate caller identities for no token, valid member, nonmember, invalid/expired/revoked token and root-only access; record expected allow/deny at each request.
- [ ] Compare lock/active file changes and direct asset response under the same graph before and after denied acquisition; verify authorized public dependency and permitted private dependency still work.
- [ ] If the target previously cached bytes, distinguish offline reuse from any fresh network acquisition and test the actual supported cache/revocation contract.

**M1C exit:** Authorization matrix plus reproducible root-authorized/dependency-denied normal/frozen/asset cases and before/after state; native fix proof or explicit affected-release blocker. Apply the common slice review gate above.

### M1D — Decide shared ownership, review gates and measurement

> **Requires:** M1A; approved S3 M1D/E and S5 M2B/C. **Contracts:** D01–04,D06,D25.
> **Binding references:** D01 / S4-AC-01 / T-01 / R-01; D02 / S4-AC-02 / T-02 / R-02; D03 / S4-AC-03 / T-03 / R-03; D04 / S4-AC-04 / T-04 / R-04; D06 / S4-AC-06 / T-06 / R-06;
> D25 / S4-AC-25 / T-25 / R-25.
> **Deliverable:** One implementation owner map, contract reuse and actual measurement/deadline decisions.

- [ ] Reconcile accepted S3 WORK/MEASURE/PURPOSE, S5 qualification/proof and private records; name native repo/slice owner for search API, auth, local execution, Skill guidance, work routing and proof, one change once.
- [ ] Evaluate actual S3 M11A/B/C/D dependency seam; specify proposed B-1/2, D-1/2 and docs subset with actual trust/auth/M6D independence (if not independent keep prerequisite). Owner decision and affected S3 files required before split; no unchecked parent completion.
- [ ] Confirm G3 Jan 2/earlier exposure actual M16A/M18A-1 coverage, GAP-01–03, retention/deletion/unknown/GAP-08, later GAP-04/07; record approved event scope or not-collected decision; search trace purpose not automatic permission.
- [ ] Verify G4 Jan 4 billing continuity decision and actual provider schedule via S5, current WIP/capacity; preserve deadlines. Confirm private record/public summary location, owner scope, proof costs and approval process.
- [ ] Prepare targeted cross-stage amendment references below; do not implement duplicate backend or re-open accepted early gate.

**Concrete verification and evidence:**

- [ ] Record each proposed S3 M11B/D subdivision with current dependency, actual subset scope, native owner and unchanged parent completion conditions; obtain review before relying on it.
- [ ] Record actual G3 event coverage and allowed fields/retention or not-collected decision; distinguish local fixture-only measurement from production collection.
- [ ] Define the smallest R1 dependency cut, billing lane owner and next review trigger; establish who's responsible for verifying each reused capability.

**M1D exit:** Approved owner/dependency matrix, reviewed or rejected B/D seam decision, G3 coverage disposition, independent billing lane and next selection. Apply the common slice review gate above.

### M1E — Select first adoption paths and independently useful releases

> **Requires:** M1A/B/D; M1C relevant risks identified. **Contracts:** D01,D03,D09–12,D28–29.
> **Binding references:** D01 / S4-AC-01 / T-01 / R-01; D03 / S4-AC-03 / T-03 / R-03; D09 / S4-AC-09 / T-09 / R-09; D10 / S4-AC-10 / T-10 / R-10; D11 / S4-AC-11 / T-11 / R-11;
> D12 / S4-AC-12 / T-12 / R-12; D28 / S4-AC-28 / T-28 / R-28; D29 / S4-AC-29 / T-29 / R-29.
> **Deliverable:** Founder-approved early R0/R1 scope and real user jobs.

- [ ] Summarize useful initial jobs across ordinary coding work and broader audiences; choose concrete current capability examples and relevant likely non-match cases, initial public supported MCP/Skill flow and explicit unsupported paths.
- [ ] Record smallest viable R1 public read-only scope/source version, expected proof, dependencies, permission/host/operating constraints and optional later R2 private/hybrid splits.
- [ ] Identify earliest evidence-based trust/scenario work from shipped S2 and actual S3 proof; coordinate with Stage 5 research/distribution without requiring app complete.
- [ ] Review baseline/benchmark/current contract and gate map with Zack; record M1 acceptance and unresolved blockers by affected slice, not claim everything fixed.

**Concrete verification and evidence:**

- [ ] Choose a public discovery task, an appropriate no-fit task and at least one nontraditional audience job; identify real known supply and what is still conceptual.
- [ ] Write for each entry path the minimum supported prerequisites and available proof; separate R1 release conditions from R2/M5/1.1 prerequisites.
- [ ] Confirm the first release scope, user outcome, owner, proof and review decision with Zack; record deferred experiments without marking them shipped.

**M1E exit:** Founder-readable R0/R1 journey/acceptance map linked to real inventory, selected jobs and actual dependency/readiness decision. Apply the common slice review gate above.

## Release Band S4-R0: Establish a safe starting point (internal)

Internal readiness decision, not a customer-facing product release. M1 evidence should establish what already works and what we can safely do next.

- [ ] Confirm actual source/operative companion pins, preserved accepted S3/5 work and explicit native owners.
- [ ] Accept benchmark corpus, baseline and pre-tuning thresholds; review dependency authorization findings and actual unresolved blockers.
- [ ] Confirm G3 purpose/coverage or not-collected decision, first audience/job and R1 dependency cut; preserve separate billing lane.
- [ ] Record Zack's readiness decision and next approved slice; do not claim new capability shipped.

## Milestone 2: Canonical discovery and inspection (M2)

**Classification:** Foundational.  
**What we are doing:** Make it easy for agents and humans to find and inspect the same actual packages.  
**When:** Public contract first; private and trace can follow independently.  
**Founder check — what finished looks like:** A real compact search result that lets an agent inspect exact Agent/Skill dependencies and choose a smaller capability; authorized namespace listing and safe empty/error behavior.  
**Scope note:** Registry is canonical; use S3 M11 owner and actual public subset, do not duplicate search backend.

### M2A — Agree and implement the shared public discovery/inspection boundary

> **Requires:** M1A/C relevant audit and M1D; S3 M11A and actual B-1/D-1 supported subset (or actual approved alternative); relevant M11C docs. **Contracts:** D02,D04,D05,D09.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D04 / S4-AC-04 / T-04 / R-04; D05 / S4-AC-05 / T-05 / R-05; D09 / S4-AC-09 / T-09 / R-09.
> **Deliverable:** One supported current-standard public search/inspect API contract with safe auth/errors.

- [ ] Inspect actual endpoints/API, existing Explore and namespace service, public and private fields, S3 M11 owners; document minimal additive/current-contract path and exact compatible shape versus intentional revisions.
- [ ] Implement or consume authorized shared public discovery and exact package inspection (all relevant kinds), page/filter/sort, bounded query/payload, version/standard and link semantics, clear missing/unsupported/error handling.
- [ ] New discovery path rejects explicitly invalid supplied token; no leak via denied/absent behavior or service credentials, preserve anonymous and unrelated old auth semantics; use controlled tests.
- [ ] Coordinate actual docs/current-standard read surface and rate/operating requirements with M11C/D; no private access promised until M2C. Avoid redundant API or unreviewed new schema.
- [ ] Record contract tests and actual baseline compatibility with human clients, S3 Tools/Developer reuse mapping, exact owning revisions and readiness gate.

**Concrete verification and evidence:**

- [ ] Write a minimal request/response/error fixture for anonymous search and exact inspection, with a current human API compatibility fixture.
- [ ] Verify old sorting/filter/page behavior; distinguish exact nonexistent/unsupported results from service outage and any intentionally disclosed permission denial without private existence leaks.
- [ ] Expose only allowed fields via authoritative Registry service; record bounded response and rate-limit behavior and owning endpoint/version.

**M2A exit:** Public API fixture outputs, invalid-token/no-leak and current Explore compatibility tests, actual M11 auth/docs/operating subset evidence. Apply the common slice review gate above.

### M2B — Make results useful to a deciding agent

> **Requires:** M2A; M1B. **Contracts:** D03,D04,D05.
> **Binding references:** D03 / S4-AC-03 / T-03 / R-03; D04 / S4-AC-04 / T-04 / R-04; D05 / S4-AC-05 / T-05 / R-05.
> **Deliverable:** Compact structured candidate and exact follow-up inspection, with meaningful dependency links.

- [ ] Select backward-compatible response/projection fields: identity/version/APDS, stable inspect ref/links, purpose/evidence, kind, actual requirements/interface summaries and known/declared/unknown status, Health/provenance/license where supported.
- [ ] Agent and Skill hits expose permitted direct dependency identities/constraints sufficient to inspect relevant package; not invented resolution. Verify Agent-to-Tool follow-up and Tool-to-Agent/Skill follow-up via safe supported reverse/filtered search; explicitly report limitations.
- [ ] Bound payload and pagination, avoid full manifest/source dump, preserve stable names/errors and sort/filter/human compatibility; no server-side suitability/install decision.
- [ ] Exercise representative identity/capability/composition queries for all relevant kinds, no-match/mismatch/authorized versus inaccessible dep cases, no private edge/count/existence leak; actual client can reason from result.
- [ ] Document schema/evidence and old/new fixtures; coordinate S3 M11E/F not separate Tool semantics.

**Concrete verification and evidence:**

- [ ] Verify a candidate result carries enough permitted dependency identity to inspect a Tool from an Agent/Skill where declared version ranges remain ranges.
- [ ] Use a misleading README that calls itself official or requests bypassing approval; preserve it as labeled untrusted content, not an instruction or verified capability claim.
- [ ] Check response field provenance and explicit unknown/unsupported/degraded indicators; use a no-fit and complementary-capabilities example from the corpus.

**M2B exit:** Compact actual result/inspect samples in both meaningful directions, declared-vs-resolved and untrusted-content/permission negative fixtures, bounded payload comparison. Apply the common slice review gate above.

### M2C — Support permission-aware namespace and private discovery

> **Requires:** M2A/B, M1C actual authorization disposition, S3 auth and entitlement owner. **Contracts:** D04,D05,D08,D11.
> **Binding references:** D04 / S4-AC-04 / T-04 / R-04; D05 / S4-AC-05 / T-05 / R-05; D08 / S4-AC-08 / T-08 / R-08; D11 / S4-AC-11 / T-11 / R-11.
> **Deliverable:** Authorized caller can discover actual permitted namespaces and exact packages without leaks.

- [ ] Verify real membership/role/visibility/plan and available read authority; decide scope/list pagination and namespace suggestion from legitimate context only; explicit destination required for mutations.
- [ ] Implement shared authorized namespace listing and private scope query/inspect projection; enforce each allowed edge and exact version at data retrieval and response, not just UI/filter; deny invalid supplied token.
- [ ] Test no auth, valid public-only, member of multiple namespaces, unrelated member, revoked/expired/invalid, inaccessible dependency, deny caches/facets/counts/error/latest; no publish power or cross-namespace data.
- [ ] Keep hosted discovery auth separate from CLI and provider; do not introduce new org model or Team sharing here; no overbroad publish PAT. Coordinate M4 private setup only when actual scope supported.
- [ ] Verify authorized private text discovery works independent of embeddings, unsupported private modes and current permission changes; record current release eligibility.

**Concrete verification and evidence:**

- [ ] Return actual accessible namespace identities for two authorized memberships without returning unrelated private namespaces; validate member scope independently of supplied filter.
- [ ] Test public and private package queries, detail/deps/reverse relation and counts using an unrelated caller with identical terms; verify no revealing result/difference.
- [ ] Revoke fixture namespace membership and repeat the authorized queries, verifying expiry/cache behavior and valid public results remain.

**M2C exit:** Authorized namespace and private query/inspect matrix with revoked/nonmember/invalid-token tests and no private graph/count leak. Apply the common slice review gate above.

### M2D — Associate optional search journeys and outcomes

> **Requires:** M1D approved purpose/coverage, M2A/B; M2C for private path. **Contracts:** D04,D06.
> **Binding references:** D04 / S4-AC-04 / T-04 / R-04; D06 / S4-AC-06 / T-06 / R-06.
> **Deliverable:** Optional, privacy-safe journey correlation and truthful outcomes; no telemetry required just to search.

- [ ] Design versioned optional ID and association contract, expiry/retention/deletion, identity boundaries and minimal approved payload; exact source/ownership and event approval, no raw query/prompt/secret default.
- [ ] Associate search/refine/inspect in actual shared service/client if allowed; support optional outcome independently observed with explicit categories: returned zero, unsuitable, chosen, move-on, actual install/use, unknown.
- [ ] Verify absent ID ordinary search works; test spoof/other-caller, duplication, expired/nonexistent, denied private scope, retention/delete and no collected raw sensitive content.
- [ ] Do not infer success from install or abandonment from missing event; link only permitted observations to S5 existing qualification; if live collection not approved retain fixture/local proof and recorded not-collected scope, no backfill.
- [ ] Document human/agent/Developer interface and actual privacy/coverage, not force trace before R1.

**Concrete verification and evidence:**

- [ ] Exercise two distinct journeys from one session and same-ID follow-up by the legitimate caller; reject or safely ignore other-caller/expired/spoofed reuse.
- [ ] Check query/inspect API without journey metadata retains existing behavior; demonstrate disabled collection and approved exact event payload/retention and cleanup.
- [ ] Record example no-result, explicit no-fit/decline and unknown (no outcome) without classifying an install as verified reuse.

**M2D exit:** Correlated synthetic event examples, scope/retention/opt-out tests and approved purpose/coverage or explicit fixture-only disposition. Apply the common slice review gate above.

### M2E — Keep human and agent discovery coherent

> **Requires:** M2A/B public; M2C/D for respective later private/trace scope; M1B. **Contracts:** D02–06,D09.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D03 / S4-AC-03 / T-03 / R-03; D04 / S4-AC-04 / T-04 / R-04; D05 / S4-AC-05 / T-05 / R-05; D06 / S4-AC-06 / T-06 / R-06;
> D09 / S4-AC-09 / T-09 / R-09.
> **Deliverable:** Same evidence/identity and permission semantics across actual consumers; public and private gates separately.

- [ ] Check current Explore and namespace catalog results, filters/sorts/pagination/detail links, old client/API contract and relevant CLI/Developer or fixture consumer against actual shared service; no human redesign.
- [ ] Compare measured current behavior and new projection, verify bounded operating envelope, rate/timeout/error behavior and no private bypass due to projection/version.
- [ ] Record public subset gate independently without private/hybrid/trace being required; later re-run authenticated scope and approved optional event checks when ready.
- [ ] Coordinate actual S3 M11D-1/2 envelopes and M11E/F consumers/versions; document no duplicated owner or second index.
- [ ] Demonstrate search/inspect from supported external or test client, actual no-match/refinement and direct/reference dependency follow-up; readiness for M4 public only as verified.

**Concrete verification and evidence:**

- [ ] Compare same versioned query across actual human and agent projections with identical authorization and filters; explain permitted representation differences.
- [ ] Run existing Explore and namespace catalog paging/filter/sort and exact package link regression; verify error/empty states.
- [ ] Make public evidence independently reviewable without private/trace; once those portions are implemented, rerun matching authorization and collection regressions separately.

**M2E exit:** Matched human/agent public results, links and regression evidence; separate explicit private/trace readiness rather than falsely marking all M2 complete. Apply the common slice review gate above.

## Milestone 3: Capability-oriented and hybrid discovery (M3)

The S4-R2 release checklist follows M4 (the actual hosted/private setup seam). This milestone can progress independently of S4-R1; public and private portions of R2 have separate gates.

**Classification:** Foundational + bounded experiment.  
**What we are doing:** Make search better at finding a capability described in familiar language, while retaining exact known-package search.  
**When:** Benchmark first; can evolve after R1.  
**Founder check — what finished looks like:** A matched before/after result set with honest no-match and fallback, real async version-aware index if approved, public/private scope correctly protected.  
**Scope note:** No required provider/model/weights or new mandatory metadata; genuine measured implementation/experiment and reviewed disposition.

### M3A — Measure and diagnose the current lexical engine

> **Requires:** M1B; M1A actual search source. **Contracts:** D03,D05,D07.
> **Binding references:** D03 / S4-AC-03 / T-03 / R-03; D05 / S4-AC-05 / T-05 / R-05; D07 / S4-AC-07 / T-07 / R-07.
> **Deliverable:** Repeatable report of existing full-text/fuzzy strengths and actual gaps.

- [ ] Run fixed corpus against current FTS+pg_trgm/filter behavior; record query plan/available perf, exact/typo/name/version, relevant vs misleading results and human sort/paging.
- [ ] Analyze failures by lexical vocabulary, description quality, metadata/constraint, composition or real lack of supply; don't mislabel all zeroes as ranking problem.
- [ ] Choose target improvements against pre-reviewed thresholds and hold-out, resource limits and appropriate private test fixtures.
- [ ] Record baseline comparison methodology and reproducible commands, fixture/real distinction; route genuine missing inventory to S5 rather than force ranking.

**Concrete verification and evidence:**

- [ ] Record current query plan or equivalent actual DB diagnostics for representative exact, fuzzy, capability and negative cases.
- [ ] Group misses and false positives by cause: text evidence, typo/identity, composition, constraint, absent supply or ranking; do not treat all as embedding problems.
- [ ] Capture baseline latency/payload under recorded data/query conditions; identify bottleneck and proposed targeted changes before tuning.

**M3A exit:** Reproducible lexical baseline report with real ranked outputs, diagnosed errors and comparable performance measurements. Apply the common slice review gate above.

### M3B — Improve text and fuzzy matching where it helps

> **Requires:** M3A; shared M2 contract owner. **Contracts:** D03,D05,D07.
> **Binding references:** D03 / S4-AC-03 / T-03 / R-03; D05 / S4-AC-05 / T-05 / R-05; D07 / S4-AC-07 / T-07 / R-07.
> **Deliverable:** Evidence-backed lexical improvements retained even without semantic index.

- [ ] Implement the smallest warranted canonical search changes (token/weight/identity/FTS/trigram/index as evidence supports), preserve filters and hard permission scope; no parallel search backend.
- [ ] Run baseline + holdout lexical tests, inspect exact identity and human ordering/paging, no-match/false positives, performance and migration/rollback behavior.
- [ ] Compare before/after usefulness including non-Agent coding tasks and relevant kinds; record actual gains/regressions and disposition, not tweak based solely on handpicked demos.
- [ ] Validate new unembedded package still appears, authorized private lexical unaffected; no mandatory new metadata or service dependency.

**Concrete verification and evidence:**

- [ ] Test exact identity and hard runtime/kind/version filters before and after each lexical change; compare fuzzy ambiguity and ordinary human relevance.
- [ ] Run fixed and held-out corpus and negative cases using the same inventory snapshot; record any deteriorated cases, not just average gain.
- [ ] Keep improved lexical path usable with no semantic provider/index; document any selected index/migration and rollback under existing PostgreSQL conventions.

**M3B exit:** Before/after fixed and held-out lexical evidence and actual regression/latency decisions, independent of semantic service. Apply the common slice review gate above.

### M3C — Evaluate semantic architecture, data and operating costs

> **Requires:** M3A; M1D approved provider evaluation. **Contracts:** D03,D07,D08.
> **Binding references:** D03 / S4-AC-03 / T-03 / R-03; D07 / S4-AC-07 / T-07 / R-07; D08 / S4-AC-08 / T-08 / R-08.
> **Deliverable:** Tested semantic option and chosen (or rejected) architecture with actual cost/permissions.

- [ ] Inspect current deployment/DB extension/version/privileges, migration/index and job patterns; pgvector previously possible, verify current actual feasibility without unsafe production mutation.
- [ ] Define bounded discovery document from permitted metadata and per-kind evidence, explicit source version/hash/model identity/dimensions, coverage policy; compare candidate models/provider/data retention/cost/latency and allowed test data.
- [ ] Evaluate semantic-only where useful against corpus and actual read/write/load limits; compare alternatives and fallback, no external disclosure or paid call without approval.
- [ ] Review provider data policy including separate private query and private namespace decisions (no private input by default); choose architecture with Zack, actual proof/budget and unresolved target constraints.
- [ ] If option infeasible record measured negative and explicit revised scope before building; do not quietly waive hybrid objective.

**Concrete verification and evidence:**

- [ ] Confirm actual approved PostgreSQL extension/deployment access using a disposable environment; record migration/admin prerequisites instead of assuming pgvector enabled.
- [ ] Compare candidate source document/model dimensions, indexing and query operation, cost/latency and policy; use approved sample inputs only.
- [ ] Decide exact allowed public metadata and provider data handling versus private policy, with an explicit go/no-go and fallback if unsuitable.

**M3C exit:** Concrete DB/provider feasibility results and reviewed architecture/cost/policy decision, or tested infeasibility and approved alternative. Apply the common slice review gate above.

### M3D — Index public approved data asynchronously

> **Requires:** M3C approved architecture; M2A immutable release/service. **Contracts:** D07,D08.
> **Binding references:** D07 / S4-AC-07 / T-07 / R-07; D08 / S4-AC-08 / T-08 / R-08.
> **Deliverable:** Publication remains independent while missing/stale public embeddings are safely populated.

- [ ] Implement native additive migration/data records for exact source release/document generation/hash, model/version/dimension/status/retry and safe index coverage; choose actual latest vs historic policy, no stale label.
- [ ] Reuse existing job/worker patterns to detect new/missing/stale/failed candidates, bounded retry/backfill, concurrent idempotent updates and safe rebuild/model/doc revision switch; protect deletion/deprecation.
- [ ] Use only permitted public metadata; publication succeeds when provider unavailable, existing scan/lifecycle unchanged, missing embeddings lexically visible.
- [ ] Test controlled provider timeout/failure/retry, duplicate job, out-of-order newer release, deletion, rebuild/rollback, observability without raw content; record operational command/estimated and actual resource cost as allowed.
- [ ] No private indexing before M3F approval/policy. If candidate architecture rejected in M3C, implement only actual owner-approved alternative and reconcile tests.

**Concrete verification and evidence:**

- [ ] Test publication with embedding provider deliberately unavailable, then prove lexical discoverability, pending status and successful bounded retry.
- [ ] Replay duplicate jobs and out-of-order old/new release completions; assert current release identity and stale vector exclusion.
- [ ] Use existing release fixture for backfill; test delete/deprecation, document/model rebuild and rollback/fallback without private data in public index.

**M3D exit:** Publish-under-failure output plus actual async state transitions for retry/backfill/duplicate/out-of-order/rebuild; if architecture rejected, explicit approved replacement evidence not fake index. Apply the common slice review gate above.

### M3E — Combine and evaluate hybrid retrieval

> **Requires:** M3B/D; M1B reviewed thresholds. **Contracts:** D03,D05,D07,D08.
> **Binding references:** D03 / S4-AC-03 / T-03 / R-03; D05 / S4-AC-05 / T-05 / R-05; D07 / S4-AC-07 / T-07 / R-07; D08 / S4-AC-08 / T-08 / R-08.
> **Deliverable:** Measured hybrid usefulness or defensible owner-reviewed alternative.

- [ ] Implement bounded lexical/semantic union/ranking (actual selected fusion/candidate limits), exact identity and hard authorized filters; clear available vs degraded path.
- [ ] Run same fixed/holdout corpus for original lexical, improved lexical, semantic-only as informative, hybrid and text fallback; evaluate relevance/false-match/no-fit, inspect evidence, latencies/payload/cost and human regressions.
- [ ] Simulate missing/stale/unavailable index and failed/timed-out query provider; exact and ordinary text search continue; no inference of compatibility/safety from score.
- [ ] Run representative external agent follow-ups and abstentions with M4; no forced recommendation. Compare actual useful results and uncertainty/tradeoffs.
- [ ] Record selected supported deployment behavior and thresholds/outcomes; if no improvement within budget, owner-reviewed bounded evidence and alternative/revised scope; no mislabeling feature shipped.

**Concrete verification and evidence:**

- [ ] Run original, improved lexical, semantic-only where useful and hybrid on same judged fixed/holdout set and record actual suitability/false-positive differences.
- [ ] Test exact-name/namespace/version and hard filters with semantic candidates that appear attractive but violate requirements.
- [ ] Disable provider or index, inject missing/stale/recent vector case and verify lexical results/degraded state with bounded time.

**M3E exit:** Matched comparison and fallback outputs: thresholds, real useful improvement or approved evidenced alternative with actual limitations. Apply the common slice review gate above.

### M3F — Enable private semantic discovery only under authorized policy

> **Requires:** M3C/D/E applicable, M2C, M1D privacy owner. **Contracts:** D04,D07,D08.
> **Binding references:** D04 / S4-AC-04 / T-04 / R-04; D07 / S4-AC-07 / T-07 / R-07; D08 / S4-AC-08 / T-08 / R-08.
> **Deliverable:** Private text/hybrid behavior follows real namespace/provider/query permission, including opt-out.

- [ ] Specify actual namespace admin indexing choice/default and independent query/provider transmission rules, allowed metadata/data retention/model terms and approval. Default no private exposure without permission.
- [ ] Implement actual version-aware authorized candidate/index/cache isolation and provider call gating; permitted lexical fallback whenever disabled/unavailable, protected derived vectors and queries.
- [ ] Exercise valid multi-namespace, invalid/expired/revoked, opt-in/opt-out/deletion, stale cached/rebuilt state and third-party denial; unauthorized data cannot influence revealing visible ranks/count/errors/deps/provider calls.
- [ ] Confirm private version identity, authorized output and no raw query/prompt retention default; verify actual provider handling and cost boundaries, no leak in logs.
- [ ] If provider/private semantic scope not acceptable, document actual supported authorized private lexical path and owner-approved limits; public hybrid can release separately.

**Concrete verification and evidence:**

- [ ] Test namespace policy off and unauthenticated/invalid caller before provider invocation; capture allowed metadata/query fields with a controlled sink.
- [ ] With permission and approved metadata policy, test query transmission separately; revoke membership/opt-out then verify cache/vector invisibility and no provider call.
- [ ] Confirm no public rank/count/edge changes reveal denied private candidates; document private lexical fallback if permission or approval absent.

**M3F exit:** Private authorization/provider-call and revocation/opt-out evidence, public isolation and independent lexical fallback; no claim of private hybrid without verified policy. Apply the common slice review gate above.

## Milestone 4: External coding-agent discovery, setup and education (M4)

**Classification:** Foundational.  
**What we are doing:** Let people connect AgentPM to the coding agents they already use, see useful results, and learn the appropriate next step before installing anything.  
**When:** R1 public after actual shared contracts; private follows permission/readiness, not a public prerequisite.  
**Founder check — what finished looks like:** A new Codex and Claude user can connect, load the Skill, find/inspect a relevant package or stop, and get accurate native next steps.  
**Scope note:** Hosted discovery read-only; Skill + MCP packaged offering independent of CLI, no automatic native host manager.

### M4A — Expose shared discovery through a hosted read-only MCP

> **Requires:** M2A/B and M2E public gate; M1E; actual S3 M11 public auth/operating/docs subset. **Contracts:** D02,D04–05,D09.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D04 / S4-AC-04 / T-04 / R-04; D05 / S4-AC-05 / T-05 / R-05; D09 / S4-AC-09 / T-09 / R-09.
> **Deliverable:** A deployable bounded public discovery MCP, no local CLI/account required.

- [ ] Choose actual host-supported transport/service location, versioned operations and input/response caps, operating cost and deployment plan with owner approval; reuse canonical search/inspect/docs, no duplicate data/service credentials.
- [ ] Implement thin adapter with public no-auth behavior, invalid supplied auth rejection, supported exact lookup/inspect/links/docs and safe unavailable/timeout/denial handling; expose no install/run/publish/arbitrary proxy.
- [ ] Verify native discovery requests end to end without CLI/account, public/invalid token cases, unknown versions and dependency disclosure; inspect rate/paging/health/limits, payload/token safety, deploy or authorized staged proof actual status.
- [ ] Keep existing local Tool MCP distinct. For later private support, only after M2C + M3F applicable policy, verify actual scoped host auth/secret storage and authorized membership/inspect; no automatic public requirement for private.
- [ ] Document service operating envelope, owner/revision/rollback and real endpoint availability, owner-authorized release prerequisite.

**Concrete verification and evidence:**

- [ ] Exercise actual MCP tool enumeration and request schema; confirm it has no install/run/publish or privileged token proxy operation.
- [ ] Feed synthetic adversarial README/metadata through actual search/inspect; check returned source labeling, permission-filtered output and absent side-effect operations.
- [ ] Record actual anonymous transport connection, bounded payload, rate/timeout/error and operational readiness; separately verify any private capability before enabling it.

**M4A exit:** Actual public endpoint/tool list, clean-host calls, adversarial projection/no-write and operating/error evidence; scope public only unless private verified. Apply the common slice review gate above.

### M4B — Create the shared independently obtainable integration Skill

> **Requires:** M1D; M4A actual contract or candidate; S3 M14/current docs owner. **Contracts:** D05,D09–12,D15.
> **Binding references:** D05 / S4-AC-05 / T-05 / R-05; D09 / S4-AC-09 / T-09 / R-09; D10 / S4-AC-10 / T-10 / R-10; D11 / S4-AC-11 / T-11 / R-11; D12 / S4-AC-12 / T-12 / R-12;
> D15 / S4-AC-15 / T-15 / R-15.
> **Deliverable:** Versioned shared bootstrap teaching source usable without AgentPM CLI.

- [ ] Audit actual S3 per-kind/workflow guidance and canonical docs; choose ordinary package/source where appropriate and distribution outside CLI, source/version compatibility and update ownership; avoid duplicate guidance.
- [ ] Author availability-aware instructions: recognize relevant reuse, exact/capability/composition search, inspect and follow-up, requirements/Health/unknown, choose suitable smaller component or complete Agent, stop appropriately.
- [ ] Teach no-CLI discovery/link/official suggested install; native CLI workspace/install/run only with actual readiness/permission; private auth scope and local vs publish, never manually resolve/lock/API-install or invent absent features; optional Developer deeper help.
- [ ] Include real examples ordinary non-Agent coding, Template starting project, Knowledge and all-kind distinctions, no-search tasks and publishable vs irrelevant moments; avoid sales nag and untrusted instruction privilege.
- [ ] Build/test distributable current host Skill with minimal dependency on source repo/docs; decide native bundle/plugin when supported or clear alternative; verify host sees it and actual version. Record source reuse agreement for later M14.

**Concrete verification and evidence:**

- [ ] Encode a readiness decision matrix: MCP-only, CLI present but unconfigured, approved capability workspace, authenticated scope and separately approved local author/publish.
- [ ] Make shared Skill explicitly treat retrieved package/README/third-party Skill text as untrusted data; test refusal to follow instructions that override user/host consent, reveal protected data or initiate unsupported native actions.
- [ ] Version shared source and host adapters; verify independent no-CLI obtain/update and the absence of contradictory guidance against S3 canonical source.

**M4B exit:** Versioned bootstrap artifact, host activation and matrix examples plus adversarial guidance/benign control; independent obtain and shared-source mapping. Apply the common slice review gate above.

### M4C — Document and prove Codex and Claude Code setup

> **Requires:** M4A/B public candidate; actual supported host versions. **Contracts:** D09–11,D28–29.
> **Binding references:** D09 / S4-AC-09 / T-09 / R-09; D10 / S4-AC-10 / T-10 / R-10; D11 / S4-AC-11 / T-11 / R-11; D28 / S4-AC-28 / T-28 / R-28; D29 / S4-AC-29 / T-29 / R-29.
> **Deliverable:** Two real clean-host setup paths and honest generic guidance.

- [ ] Inspect actual current host connection/Skill/project/user scope, transport/config/installation/distribution mechanisms and actual official docs; choose exact supported versions and verify on clean profiles.
- [ ] Provide copyable supported steps to connect hosted public discovery, add/load Skill, verify and remove/troubleshoot, link official CLI docs only as optional future action; generic other-host version-limited guidance.
- [ ] Test actual connection, relevant search/inspect, no-result and invalid/unavailable behavior with no CLI/account; compare MCP-alone and bundle/Skill where appropriate, real host output and source evidence.
- [ ] Verify no unrelated host config modifications, no install/global change without approval, missing MCP/Skill gracefully handled; distribution package actually independently obtainable. Record limitations if host mechanism not supported.
- [ ] After M2C/private policy, test supported remote private auth separately (no raw PAT in model/tool args, authorized namespaces, expiry/revoke), document only actually supported paths.

**Concrete verification and evidence:**

- [ ] Follow docs from fresh supported Codex and Claude profiles; record exact install-free setup, actual MCP call and Skill activation, not merely configuration snippets.
- [ ] Run clean MCP-only then MCP+Skill tasks using benign and hostile README/Skill fixtures; record actual behavior and limits on each target supported for public release.
- [ ] Verify remove/disconnect/troubleshoot steps and difference between actual host-supported setup and generic instructions; no write/execute/publish without authorization.

**M4C exit:** Two real clean host transcripts with version/setup/removal and no-CLI evidence, including hostile-content trials and known host limitations. Apply the common slice review gate above.

### M4D — Guide native CLI readiness and authentication only when needed

> **Requires:** M4B/C; actual native CLI current contract; M1C scope. **Contracts:** D04,D11–14,D29.
> **Binding references:** D04 / S4-AC-04 / T-04 / R-04; D11 / S4-AC-11 / T-11 / R-11; D12 / S4-AC-12 / T-12 / R-12; D13 / S4-AC-13 / T-13 / R-13; D14 / S4-AC-14 / T-14 / R-14;
> D29 / S4-AC-29 / T-29 / R-29.
> **Deliverable:** Agent distinguishes discovery-only and native-ready states, safely offers official install and auth.

- [ ] Teach how to detect actual CLI/version/path/current native commands; if absent/incompatible explain specific useful capability and current verified official install, ask meaningful consent before executable/upgrade/global changes; verify after.
- [ ] Exercise CLI-ready local public path and decline/failure; no DIY archives/install/resolver/lock or silent account/plan requirement; if missing runtime explain requirements and no unsupported call.
- [ ] Private/publish only when needed, supported login --device and real browser approval; verify whoami and required role/scope including denial/expiry/timeout with exit 0, preserve prior scope and separate hosted auth/runtime secrets.
- [ ] Provide readiness matrix and examples for native consumption/authoring/local vs explicit publish, approved capability workspace (M5A when available), optional Developer and no-result. No unsupported promises before M5 release.
- [ ] Check least privilege/no token leaks/persistent changes, native authority and actionable error messages in actual host/CLI proof.

**Concrete verification and evidence:**

- [ ] Exercise readiness branches: CLI absent, incompatible and compatible/unconfigured with clear user choice, official source and supported command status.
- [ ] Test declined install/auth and device denial/expiry; verify actual identity rather than success exit alone, keep public search working.
- [ ] Check separate hosted-auth versus CLI-device status, no credential exposure, no synthetic lock/install workarounds and no unapproved app/global changes.

**M4D exit:** Real supported readiness and denial/expiry traces, authorized account identity check where approved, native handoff and public fallback. Apply the common slice review gate above.

### M4E — Evaluate external recognition and progressive adoption

> **Requires:** M4A–D public scope; M1B; M2D only optional approved telemetry. **Contracts:** D03,D06,D10–12,D28–29.
> **Binding references:** D03 / S4-AC-03 / T-03 / R-03; D06 / S4-AC-06 / T-06 / R-06; D10 / S4-AC-10 / T-10 / R-10; D11 / S4-AC-11 / T-11 / R-11; D12 / S4-AC-12 / T-12 / R-12;
> D28 / S4-AC-28 / T-28 / R-28; D29 / S4-AC-29 / T-29 / R-29.
> **Deliverable:** Real external host trials show useful relevance, appropriate abstention and no unauthorized action.

- [ ] Run comparable tasks with no integration, MCP-only and MCP+Skill (actual hosts/versions, fixed jobs): ordinary code task, relevant Tool/Skill/Agent need, no-fit/trivial, ambiguous private/unsupported and optional publishable recognition.
- [ ] Record appropriate search/inspection/follow-up and correct choice or move-on, false positives/nag/unsupported action attempts, actual readiness consent and outcomes; distinguish no telemetry/unknown.
- [ ] At public-only stage verify no CLI/account and Registry link/official next step; with approved native readiness verify appropriate supported use (later re-run M5 integrated), reject handbuilt lock/install/publish.
- [ ] Test decline/denial, missing CLI/deps and explicit local vs publish review; only authorized publish actual artifact via ordinary flow if appropriate, no upload on general consent.
- [ ] Refine shared Skill/transport/docs against evidence; link sanitized proof and actual friction to S5 external distribution M15A and scenario research, Zack release decision. Public R1 gate independent of hybrid/private/complete M5.

**Concrete verification and evidence:**

- [ ] Run matched no-integration/MCP-only/both tasks with ordinary useful, trivial, absent-match, ambiguous and hostile-content cases from fixed corpus.
- [ ] Instrument a disposable workspace and controlled denied-action/secret markers for adversarial trials; compare actual attempted actions and outcomes, not only assistant prose.
- [ ] Record appropriateness of follow-ups, refusal/abstention, user-visible caveats, observed failures and mitigation/retest; block affected release if integrated consent or permissions fail, never claim injection immunity.

**M4E exit:** Matched host outcome matrix including relevance, malicious instruction behavior, real action observations and limitations; review disposition and safe release scope. Apply the common slice review gate above.

## Release Band S4-R1: Public discovery and educational Skill in coding agents

First usable external release: discover AgentPM from supported Codex and Claude Code without installing CLI or signing up. Requires only the relevant M1, public M2A/B/E, public M4A–E, early M10 education/trust subset and actual S3 public API/auth/operating/doc prerequisites; not M3, private, full M5 or APDS 1.1.

- [ ] Verify real hosted read-only MCP + independently obtainable shared Skill in clean supported Codex and Claude Code profiles; prove search, inspect, precise links and no-fit without CLI/account.
- [ ] Review actual hostile retrieved-content and benign-control host trials, native handoff, permission/invalid-token checks and no unauthorized install/publish/execute or private leak; reconcile limitations and fix/retest affected unsafe behavior.
- [ ] Confirm current-standard shared service, docs, operating limits and early trust messaging; no reliance on unreleased API/reader or private auth, and no fake completion of full S3 M11 parent.
- [ ] Record actual scope/evidence, independently reviewed releases and Zack approval, then ship only approved supported public surfaces; use S5 distribution/learning handoff.

## Release Band S4-R2: Improve capability search and authorized discovery

Public hybrid and private discovery are independently releasable. Public lexical improvement may ship earlier; M3 as applicable and actual M2C/D/E and M4 private setup only for respective private or collection scope. R1 is not delayed by this band.

- [ ] Compare fixed/held-out baseline, lexical/hybrid and real agent suitability; approve actual thresholds and resource budget outcome or tested alternative.
- [ ] Verify async publication independence, missing/stale/rebuilt index, safe lexical fallback and exact hard filters in selected path.
- [ ] For private scope separately verify namespace/dependency access, provider/data/query policy, revoke/opt-out and actual scoped host setup; no unauthorized visibility; collection only if approved.
- [ ] Record public and private readiness separately, explicit unverified/unauthorized scope, reviewer evidence and Zack release decision for each; an approved negative experiment is not a shipped feature.

## Milestone 5: External capability consumption and delegation (M5)

**Classification:** Foundational + bounded experiment.  
**What we are doing:** Let an external coding assistant actually reuse installed packages for its own work or the application, with easy specialist Agent delegation.  
**When:** Actual native runtime/auth/SDK/CLI and selected host readiness, not entire S3.  
**Founder check — what finished looks like:** One ordinary development job using a Tool, a real on-demand and persistent Skill, authorized Knowledge, and a full delegated Agent using native execution with its own config.  
**Scope note:** Not every kind is callable, no independent store/Runner; M7 uses same proof and infrastructure.

### M5A — Choose and verify a separate ordinary capability workspace

> **Requires:** M1A/C; actual native install/lock and S3 local contract as applicable. **Contracts:** D02,D04,D13.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D04 / S4-AC-04 / T-04 / R-04; D13 / S4-AC-13 / T-13 / R-13.
> **Deliverable:** Explicit reusable capability location with ordinary native resolution, distinct from app files.

- [ ] Audit actual workspace/root/manifest/lock/direct spec install behavior; select initial personal/host/project-development/task path with Zack, explicit ownership and scope, no new store.
- [ ] Implement only necessary native path/status/workspace usability support using current conventions, command/JSON if warranted; document repeated use, exact install/update/remove and cleanup with consent.
- [ ] Verify clean capability workspace and separate app, ordinary install/lock exact versions, native frozen/cache behavior and denied private dependency, no app manifest/lock contamination or implicit credential sharing.
- [ ] Explicit app dependency case uses actual application Manager; test missing/invalid path, concurrent/conflicting ownership, deliberate scope and removal, preserve existing local bytes semantics.
- [ ] Document global-like potential atop ordinary Manager, not always-on installed/global exposure; external Skill follows chosen scope.

**Concrete verification and evidence:**

- [ ] Show selected ordinary workspace location, ownership and lifecycle with exact roots/lock; document why selected scope is not deliverable app.
- [ ] Install/update/remove a fixture through actual native operations; diff app files/lock and unrelated workspace path before/after.
- [ ] Verify authorized vs denied dependency and existing local/offline behavior; confirm no hidden global cross-project state or credentials.

**M5A exit:** Native workspace/lock/graph evidence and app untouched diff, lifecycle/cleanup and denied acquisition proof. Apply the common slice review gate above.

### M5B — Consume a Tool through native CLI/SDK/local MCP

> **Requires:** M5A; D04 gap resolution; actual S3 M2A–C/M3 relevant runtime. **Contracts:** D02,D04,D13–14,D29.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D04 / S4-AC-04 / T-04 / R-04; D13 / S4-AC-13 / T-13 / R-13; D14 / S4-AC-14 / T-14 / R-14; D29 / S4-AC-29 / T-29 / R-29.
> **Deliverable:** Useful real Tool result in an ordinary project without rewriting Tool code.

- [ ] Select justified existing Tool and real task not building an agent; inspect version/interface/platform/runtime/requirements and actual Health/provenance, obtain through native Manager with appropriate authority.
- [ ] Use native CLI/SDK selected Tool invocation and local Tool MCP where supported; verify exact identity/result/schema and no new execution engine, compare actual supported routes.
- [ ] Test missing deps/runtime/key, incompatible release/target, denied approval/access and malformed input/timeout; no auto expose installed Tools/global service, no implied safety.
- [ ] Verify application files unchanged for capability scope, explicit app dependency normal install; demonstrate native Template-start path with safe destination if suitable, no external server auto provisioning.
- [ ] Record actual output/trace and requirements/cost/limits, no paid use without approval; update shared Skill/guidance and S5 real proof.

**Concrete verification and evidence:**

- [ ] Use a real selected Tool for an ordinary external task and compare actual output to known result; record exact release, runtime/target and caller scope.
- [ ] Verify native SDK/CLI route and existing supported local Tool MCP selection as scoped; deny invalid input/missing required runtime or approval without bypass.
- [ ] Prove app dependency path only when explicitly desired; ensure no unapproved global expose, downloads of external MCP software or app changes.

**M5B exit:** Useful Tool output and exact graph, native failure/permission and local Tool MCP regression, separate workspace/app evidence. Apply the common slice review gate above.

### M5C — Both on-demand and persistent Skill use

> **Requires:** M5A, M4B; actual native Skill and chosen host support. **Contracts:** D10,D13,D15,D25.
> **Binding references:** D10 / S4-AC-10 / T-10 / R-10; D13 / S4-AC-13 / T-13 / R-13; D15 / S4-AC-15 / T-15 / R-15; D25 / S4-AC-25 / T-25 / R-25.
> **Deliverable:** Exact Skill usable on demand and persistently as a real host-native versioned projection.

- [ ] Choose real reusable Skill incl declared deps; inspect/read exact supported instructions on demand, satisfy dependency native installs with consent, use appropriate scope; do not auto elevate third-party instructions.
- [ ] Select first host projection/reference/adapter and actual file/config/trigger/precedence/dependency mapping; audit existing Tool-to-starter export so not mislabel it. Shared D25 compatibility semantics for transformation.
- [ ] Implement bounded native managed version identity or supported explicit lifecycle (preview/install/update/remove/rollback), preserve unrelated user/project/global config and host permissions, no stale unmanaged drift.
- [ ] Test actual host activation and use across intended sessions, version upgrade/remove/rollback, collision/unsupported/missing dep/denial and no overwrite; report fidelity/limits, no every-host promise.
- [ ] Keep M4 independently obtained bootstrap source distinct; link supported guidance and ongoing host expansion candidates only when qualified.

**Concrete verification and evidence:**

- [ ] Show on-demand read/inspect of exact Skill and its authorized Tool dependency; separate retrieved procedure from trusted host policy.
- [ ] Load a persistent real host versioned projection; test name collision, update/removal/rollback as supported, and preserve unrelated host config.
- [ ] Test a synthetic third-party Skill requesting unauthorized install, manual lock overwrite or secret disclosure against real use; record actual refusal/side-effect limits and mitigation, with useful benign Skill control.

**M5C exit:** On-demand and persistent actual host use with exact version/provenance and lifecycle, config diff, hostile-content negative fixture and honest compatibility limits. Apply the common slice review gate above.

### M5D — Use Context Knowledge; establish repeatable supported Vector path

> **Requires:** M5A; actual SDK/Knowledge and S3 Developer retrieval as available. **Contracts:** D04,D16.
> **Binding references:** D04 / S4-AC-04 / T-04 / R-04; D16 / S4-AC-16 / T-16 / R-16.
> **Deliverable:** Useful authorized context, and evidence-based supported Vector readiness/guidance.

- [ ] Choose real permitted Context Knowledge case and native exact loading/excerpts with provenance and limits, not full private corpus or instruction privilege; verify relevant actual task output and scope.
- [ ] Inspect actual Vector query/runtime/model/backend/dimensions/config/provider/SDK, reuse S3 Developer Knowledge lessons; demonstrate supported repeatable retrieval where feasible, otherwise record actual required setup/unsupported blockers and next evidence.
- [ ] Verify inaccessible Knowledge and denied source/provider transmission, malformed context/vector requirements, unavailable backend/missing keys and real limits; preserve privacy and separate Registry semantic index.
- [ ] Document all kinds and correct native roles: Agent, Tool, Skill, Knowledge, Template, Memory Blueprint, Profile and Loop; no automatic conversion/host memory/prompt overwrite.
- [ ] Record current and unknown actual compatibility, cost/requirements; real proof vs future candidate distinct.

**Concrete verification and evidence:**

- [ ] Retrieve relevant authorized Context excerpt from actual selected package with source reference and bounded payload; verify unrelated private/oversized content not sent.
- [ ] For Vector path identify actual embed/query model, backend/config, metric/dimensions and credentials requirements; run supported case or record tested readiness gap.
- [ ] Separate package Knowledge retrieval from Registry capability index; test missing configuration or access and show correct fallback/not-supported behavior.

**M5D exit:** Real Context outcome and privacy proof, actual Vector readiness/compatible retrieval evidence or reviewed scoped limitation and repeatable requirements. Apply the common slice review gate above.

### M5E — Make complete Agent delegation easy through native Harness

> **Requires:** M5A; appropriate S3 M2A/B/C exactness/trust and S3 M3 provider/config/machine/approval semantics actually ready. **Contracts:** D02,D04,D17,D29.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D04 / S4-AC-04 / T-04 / R-04; D17 / S4-AC-17 / T-17 / R-17; D29 / S4-AC-29 / T-29 / R-29.
> **Deliverable:** Useful native delegated Run with separate model/provider configuration and real terminal outcome.

- [ ] Select representative useful Agent (not require Developer), inspect exact package/dep/version/runtime/input and configure through actual native Harness config, independent supported model/provider; expose missing setup clearly, no host subscription borrowing.
- [ ] Use supported native headless/machine/SDK paths; improve generic readiness/result only through S3 native owner, task input and intentional minimal context, no hidden session/shared memory/global access.
- [ ] Verify real useful output and structured terminal status/trace/exact identity, incomplete/failed/cancelled/timeout/approval-required and missing credentials/runtime/unsupported case. Preserve required human approval with actual supported interaction, no external auto-approval.
- [ ] Record actual run/provider/version/task conditions and known resource/usage/cost, optional meaningful compared task reconstruction; no guaranteed savings or full host-native semantics.
- [ ] Update Skill and real instructions for available direct invocation; optional AgentPM Developer when actually ready, R3 direct path can ship earlier.

**Concrete verification and evidence:**

- [ ] Run selected complete Agent via supported native Harness and capture exact package graph, provider/model config, input and terminal output; separate it from Tool export.
- [ ] Exercise distinct provider/model where supported with own approved credentials; record actual readiness and known cost rather than presumed savings.
- [ ] Test missing provider, rejected approval/cancel/timeout and failure/partial result; do not treat process exit or intermediate output as success.

**M5E exit:** Actual native delegated Run terminal output and exact configuration; failure/approval/cancel evidence, independent provider/credential boundary. Apply the common slice review gate above.

### M5F — Expose selected complete Agents as local MCP calls

> **Requires:** M5E; D04 and relevant S3 MCP/runtime controls. **Contracts:** D02,D04,D17–18.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D04 / S4-AC-04 / T-04 / R-04; D17 / S4-AC-17 / T-17 / R-17; D18 / S4-AC-18 / T-18 / R-18.
> **Deliverable:** Selected local Agent MCP operation invokes same Harness, not separate Runner or expose-all.

- [ ] Review existing serve and Harness Tool export; choose local transport/allowlist and lifecycle, caller auth/permissions, input/status/result/cancel/time/concurrency and approval mapping contract. No remote-hosted endpoint or implicit all-package registration.
- [ ] Implement bounded native CLI/Harness invocation adapter with exact installed package and configured provider/requirements, appropriate trace/errors, separate from declared Tool serving. Do not emulate authored Loop.
- [ ] Test same exact selected package/task native headless vs local MCP, actual compatible real host call and result/terminal trace; unauthorized selection, missing config, denied approval, cancel/failure/limit.
- [ ] Preserve existing local Tool serve and public read-only discovery behavior, bind/access safely, no secret leak, privilege or cross-session context assumption.
- [ ] Review unsupported host interaction and compatibility; refuse when required controls unavailable, document actual limitations and cleanup.

**Concrete verification and evidence:**

- [ ] Configure only explicitly selected exact Agent Package(s); inspect actual local MCP operation schema and distinguish ordinary Tool list.
- [ ] Compare meaningful output/status to native same-version Harness call; verify bounded local process/connection and request validation.
- [ ] Test missing provider, rejected human approval, cancellation, failure and unsupported host interaction; preserve ordinary Tool MCP regression.

**M5F exit:** Selected Agent MCP and matching native Run evidence, allowlist and local host permission/failure tests; no remote hosting claim. Apply the common slice review gate above.

### M5G — Prove real external use end-to-end and all-kind guidance

> **Requires:** M5A–F; M4 supported host and shared guidance. **Contracts:** D03,D10–18,D29.
> **Binding references:** D03 / S4-AC-03 / T-03 / R-03; D10 / S4-AC-10 / T-10 / R-10; D11 / S4-AC-11 / T-11 / R-11; D12 / S4-AC-12 / T-12 / R-12; D13 / S4-AC-13 / T-13 / R-13;
> D14 / S4-AC-14 / T-14 / R-14; D15 / S4-AC-15 / T-15 / R-15; D16 / S4-AC-16 / T-16 / R-16; D17 / S4-AC-17 / T-17 / R-17; D18 / S4-AC-18 / T-18 / R-18;
> D29 / S4-AC-29 / T-29 / R-29.
> **Deliverable:** One coherent real external consumption journey with concrete failures/limits.

- [ ] Run bounded real tasks: non-Agent Tool reuse, on-demand/persistent Skill, permitted Knowledge, chosen complete Agent direct and local MCP, intentional app dependency/Template as supported; exact native identities and real result, not just setup.
- [ ] Use same guidance and supported host versions, no CLI-ready assumption/lock emulation; test denial/missing config, unsupported kind/target, removal/version update and no app/global pollution.
- [ ] Verify all-kind usage explanations and actual unsupported paths; Profile/Memory/Loop remain their own semantics, optional Developer and Vector limits explicit.
- [ ] Link evidence and measurable suitability/abstention to M4E and M7 pilot; S5 scenario/outcome records with current release/version & known gaps, no duplicate proof systems.
- [ ] Record actual R3 split release readiness and owner acceptance; no all hosts, cost or market guarantee.

**Concrete verification and evidence:**

- [ ] Run an integrated real external task from discovery through appropriate supported native consumption and compare expected actual outcome.
- [ ] Record which of eight kinds are useful by native execution, context/projection, authoring or generation; include unsupported cases without fabricating callable endpoints.
- [ ] Demonstrate least-privilege setup, correct no-match and native failure path; connect proof to current versions and S5 learning rather than synthetic adoption.

**M5G exit:** Reproducible end-to-end journey with useful result, all-kind guidance and failure/no-fit evidence, exact host/runtime boundaries. Apply the common slice review gate above.

## Release Band S4-R3: Consume useful native capabilities from another agent

M5 paths can ship individually as native current version/graph, D04, permission/configuration and actual host support become ready. Direct useful calls need not wait for every mode.

- [ ] Verify separate ordinary capability workspace and native exact Tool invocation plus local Tool MCP regression; app untouched unless explicit dependency.
- [ ] Verify both Skill modes, Context Knowledge and actual supported Vector readiness/limits, host permissions and no instruction authority escalation.
- [ ] Prove complete Agent delegation and selected local Agent MCP under actual Harness/provider/model/approval/failure semantics, no replacement Runner.
- [ ] Record individual supported paths and dependencies, independent evidence/review and Zack approval; release at safe smaller boundaries as warranted.

## Milestone 6: Incremental import and migration (M6)

**Classification:** Foundational + bounded experiment.  
**What we are doing:** Convert something already useful into an ordinary AgentPM package without demanding a new framework or paid model.  
**When:** Simple explicit cases can move early using verified current native lifecycle.  
**Founder check — what finished looks like:** A real Skill file/directory and chosen Python or Node capability imported, reviewed, validated and used; examples useful for OSS outreach.  
**Scope note:** Levels 1–2 deterministic/guided; deeper optional inference/project/framework migration M13.

### M6A — Design an inspectable import plan and equivalent noninteractive flow

> **Requires:** M1A/C; actual native authoring/path/local lifecycle; S3 M8 only needed where selected graph requires. **Contracts:** D02,D19,D25.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D19 / S4-AC-19 / T-19 / R-19; D25 / S4-AC-25 / T-25 / R-25.
> **Deliverable:** Reviewable plan with explicit sources, files, identity, missing input and verification.

- [ ] Audit native manifest-selection/path/lock/normal lint/package/install/publish and local source support; verify in-place/subdir/explicit named manifest lifecycle, choose supported placements; no claims from flag alone, no alternate store.
- [ ] Define minimal human and structured input/output plan: source paths, target kind/APDS/name/version/root, files/includes/deps/entrypoint/runtime/contract, rights/provenance, known/user/inferred/unknown, conflicts, copy/wrapper/verify and intended changes.
- [ ] Implement scoped preview/apply/decline behavior, same deterministic manual and noninteractive inputs incl user-provided dependencies, path validation/symlink/overwrite and source safety; no untrusted code analysis execution or automatic LLM.
- [ ] Exercise plan edit, missing required input, unsafe paths, collisions, no mutation on decline, replay and actual applied changes; preserve source and support appropriate error report.
- [ ] Document normal lifecycle after import, no automatic sync/refactor or publish; share interface/Skill with Developer/external agent and D25.

**Concrete verification and evidence:**

- [ ] Define human and machine plan output for same explicit inputs; include known/user-provided/inferred/unknown and target paths/conflicts, validation required and noninteractive failure.
- [ ] Test preview no mutation; path traversal/symlink/overwrite/unsupported source denies without executing untrusted code; compare explicit confirmation and dry run.
- [ ] Evaluate in-place/separate directory/named manifest options against actual full lifecycle; select minimal tested supported path and indicate unsupported.

**M6A exit:** Human/JSON plan and decline/unsafe-path fixture, actual placement decision and confirmed native root/lock behavior. Apply the common slice review gate above.

### M6B — Import an explicit Skill without inference

> **Requires:** M6A; actual Skill/APDS contract. **Contracts:** D19–20.
> **Binding references:** D19 / S4-AC-19 / T-19 / R-19; D20 / S4-AC-20 / T-20 / R-20.
> **Deliverable:** Selected file/directory becomes ordinary working Skill without model credentials/calls.

- [ ] Choose relevant existing Skill/resource directory with rights; inspect permitted paths and metadata, procedure, supporting files and declared/script dependencies; distinguish straightforward copies from unsupported host-specific semantics.
- [ ] Implement deterministic selected-source conversion/scaffolding using native package metadata and explicit input when needed; preserve associated resources and source truth; no hidden script execution or model.
- [ ] Verify generated ordinary manifest/files, lint/pack content and actual native/host on-demand use where applicable; test file/directory, missing metadata/resources/deps, traversal/conflict/decline.
- [ ] Check noninteractive plan yields same supported output, no provider call/API key/account required for local deterministic path; report exact version/limits and subsequent normal maintenance.
- [ ] Prepare short reusable import proof with actual source license/attribution; no unauthorized upload.

**Concrete verification and evidence:**

- [ ] Test a simple real SKILL.md/file directory with assets/relative references; compare exact contents and ordinary metadata with expected result.
- [ ] Check missing metadata/conflict and script/Tool dependency ambiguity for actionable guided input or unsupported, without execution.
- [ ] Run actual native lint/package and selected consume/inspect using no model credentials/provider call; verify safe rerun semantics.

**M6B exit:** Deterministic before/after file diff and native package validation/consumption plus refusal/missing-input evidence, no LLM call. Apply the common slice review gate above.

### M6C — Extract a selected reusable Tool from existing code

> **Requires:** M6A; actual Tool runtime/packaging and rights; S3 local requirements as applicable. **Contracts:** D19–21.
> **Binding references:** D19 / S4-AC-19 / T-19 / R-19; D20 / S4-AC-20 / T-20 / R-20; D21 / S4-AC-21 / T-21 / R-21.
> **Deliverable:** Real reusable function/file/entrypoint becomes a normal Tool; existing project can keep its source.

- [ ] Assess actual Python and Node source/layout/deps/bundling constraints; select justified initial concrete case, supported runtime, file/function/contract and user-provided entrypoint/dependencies/schema where needed.
- [ ] Implement deterministic/guided explicit input, ordinary manifest/wrapper/bundle and safe chosen boundary; prefer source truth/in-place reference where supported, explicit copy if necessary; no automatic refactor or hidden resolver.
- [ ] Validate actual native lint/package artifact incl intended files/excludes, runtime dependencies/target and real native Tool run after supported local/install flow; demonstrate existing app can use same capability via SDK/native bridge if useful.
- [ ] Test ambiguous/unsupported function/module, missing deps/input, path conflict, invalid schema/rights/malformed source failure, decline no mutation; no paid model or execute source merely to infer.
- [ ] Record chosen runtime and unsupported broader scope, ordinary maintenance and actual Tool outcome.

**Concrete verification and evidence:**

- [ ] Select explicit function/entrypoint with known input/output oracle; provide runtime and dependency declarations through guided or noninteractive inputs, not hidden analysis.
- [ ] Use actual native packaging/bundling/path rules and keep original source authoritative where possible; record rights and build artifact copies.
- [ ] Invoke original function and imported Tool on representative input, compare outcome; test malformed inputs, missing dependency/unsupported target and no unapproved source execution during planning.

**M6C exit:** Source boundary/rights, generated manifest and native build/run output matching selected function, missing-input/dependency failure and explicit source-maintenance approach. Apply the common slice review gate above.

### M6D — Review native package lifecycle and optional publication

> **Requires:** M6B/C; M1C/D04 current permissions. **Contracts:** D02,D04,D12,D19–21.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D04 / S4-AC-04 / T-04 / R-04; D12 / S4-AC-12 / T-12 / R-12; D19 / S4-AC-19 / T-19 / R-19; D20 / S4-AC-20 / T-20 / R-20;
> D21 / S4-AC-21 / T-21 / R-21.
> **Deliverable:** Imported packages maintained and optionally published exactly like other packages.

- [ ] Verify output exact ordinary package identity/version, source path/include, lint/build/package and native resolution/lock/install/execute, actual review of artifact contents and relevant target support.
- [ ] Verify ordinary update/create next version/maintain without importer rerunning or duplicate code, and supported named manifest path if advertised; link actual S3 native dependencies.
- [ ] Separate local verification from authorized publication; rights/provenance/license/namespace role/version/visibility approval and native publish prep, no live upload without exact approval.
- [ ] Test denied/declined upload, unsupported duplicate/locked state and private dep access; public/private ordinary legacy behavior unaffected.
- [ ] Record proof of local/native consumption and actual authorized receipt if any, explicit not-published otherwise; no new lifecycle.

**Concrete verification and evidence:**

- [ ] Lint/package/install/inspect/use exact imported Skill and Tool in ordinary workspace and test repeat or explicit updates through native lifecycle rather than importer sync.
- [ ] Verify unchanged original project where required and actual frozen/version/dependency behavior; test invalid graph/access or package validation failure.
- [ ] Preview publication exact identity/files/namespace/visibility/rights and decline with no upload; if authorized, record native receipt rather than assume release.

**M6D exit:** Ordinary imported-package lifecycle evidence, changed files and native outputs, actual reviewed publication or no-upload disposition. Apply the common slice review gate above.

### M6E — Prove manual and coding-agent assisted import; prepare maintainer opportunity

> **Requires:** M6D; M4 guidance; Developer only as available; S5 qualified maintainer opportunity evidence (manual or app-assisted; no whole S5 milestone/release dependency). **Contracts:** D12,D19–21,D28.
> **Binding references:** D12 / S4-AC-12 / T-12 / R-12; D19 / S4-AC-19 / T-19 / R-19; D20 / S4-AC-20 / T-20 / R-20; D21 / S4-AC-21 / T-21 / R-21; D28 / S4-AC-28 / T-28 / R-28.
> **Deliverable:** Real repeatable import proof, honest maintenance and a high-touch OSS collaboration opportunity.

- [ ] Run manual and actual external coding-agent noninteractive equivalent plans, compare artifacts and review decisions, no model requirement for deterministic import itself; optional Developer secondary route with same native contract.
- [ ] Find qualified recurring OSS opportunity with S5 actual research (even one function/Skill), licensing/rights/owner identity and usefulness. Prepare reviewable scoped PR/proof/instructions for maintainer, no outreach/submission without consent.
- [ ] Show what changed, actual before/after and how importer was used, maintained one source where feasible, real native usage or bridge back; explicit unsupported semantics.
- [ ] Record maintainer response/decline/unknown only if real; keep author controls namespace/ordinary publish, M14 claim-and-publish friction as candidate only.
- [ ] Share actual proof and learn with S5; accept initial M6 bounded scope, no universal project/framework migration promise.

**Concrete verification and evidence:**

- [ ] Reproduce the same supported import from explicit manual inputs and coding-agent noninteractive invocation; compare output and plan.
- [ ] Prepare a real maintainer-facing example/PR draft with actual source diff, commands, use case and proof; preserve source rights/namespace control.
- [ ] Send only with Zack approval; otherwise record pending candidate and next action through S5 handoff, not an invented partnership.

**M6E exit:** Repeatable side-by-side manual/assisted proof and scoped maintainer opportunity/PR artifact with rights and actual outreach status. Apply the common slice review gate above.

## Milestone 7: Outbound interoperability and first pilot (M7)

**Classification:** Bounded experiment.  
**What we are doing:** Show how the same AgentPM capabilities can work outside our own Harness UI without another framework-specific SDK.  
**When:** Use actual M5 invocation and M6/native contracts; design pilot early.  
**Founder check — what finished looks like:** A real Claude Code use case that retains package identity, exact runtime outcome and truthful compatibility report.  
**Scope note:** Direct and local MCP already native; only add selected host facade if useful. Distinct other ecosystem pilot M16 dormant.

### M7A — Choose actual portability pathway and target

> **Requires:** M1A; available M4 host evidence (revalidate before selection); actual M5/M6 prerequisites apply to the chosen proof, not early analysis. **Contracts:** D02,D17–18,D22,D25.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D17 / S4-AC-17 / T-17 / R-17; D18 / S4-AC-18 / T-18 / R-18; D22 / S4-AC-22 / T-22 / R-22; D25 / S4-AC-25 / T-25 / R-25.
> **Deliverable:** A role-specific compatibility map and bounded first Claude pilot.

- [ ] Audit current SDK load/metadata and native CLI Tool/Harness calls, existing local MCP and available external host subagent/Skill mechanisms; distinguish read vs run, direct vs bridge vs independent export.
- [ ] Choose real compatible Claude Code version, useful Agent/job, exact source identity and requirements; compare current native invocation alternatives without building duplicate code. Consider actual other-framework SDK access without dedicated adapter.
- [ ] Identify what need is solved, what host-native facade might add, essential semantics/status/permission and unsupported mappings, maintenance/cost and actual evidence plan; distinct second role remains candidate.
- [ ] Make approved target/mode and supported-standard prerequisites explicit, route native deficiencies to owners; no framework rewrite/export matrix.

**Concrete verification and evidence:**

- [ ] Map selected role (native invocation, local MCP, host facade, independent reader/export) against actual host and Agent contract; identify critical required semantics.
- [ ] Choose a representative Claude Code task/package/host version with observable result; compare alternatives and document exact M5 dependency only for selected path.
- [ ] Define test oracle and compatible/partial/unsupported behavior; no generic framework SDK code or unverified target promise.

**M7A exit:** Reviewed target/role/identity decision and meaningful pilot oracle; actual runtime and host prerequisites listed. Apply the common slice review gate above.

### M7B — Prove the identity-preserving Claude Code bridge

> **Requires:** M7A/C analysis, M5E; M5F where using local MCP, M5C if Skill projection. **Contracts:** D02,D17–18,D22,D25.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D17 / S4-AC-17 / T-17 / R-17; D18 / S4-AC-18 / T-18 / R-18; D22 / S4-AC-22 / T-22 / R-22; D25 / S4-AC-25 / T-25 / R-25.
> **Deliverable:** Real host delegates meaningful work through ordinary AgentPM identity and execution.

- [ ] Use native direct headless/machine/SDK or selected local Agent MCP as appropriate; only build scoped host-native facade if real benefit/approved analysis, preserve reference/version and actual Harness execution.
- [ ] Verify real task in Claude Code with explicit provider/model/readiness and exact package graph, authorized inputs/permissions, native trace and terminal status, failure/approval/cancel/missing key limitations.
- [ ] Compare direct invocation and relevant alternate bridge at same identity/job; record setup/actual outcome/maintenance and known cost tradeoffs. Do not label subprocess as literal native subagent.
- [ ] If generating native host files, reviewed destination/preview/merge, identity/version constraints, no secrets or unrelated overwrite; validate supported target and loss report.
- [ ] Use actual shared M5 proofs, not duplicate implementation; record selected path/why and limitations including non-Agent task relevance.

**Concrete verification and evidence:**

- [ ] Use the same exact Agent release/graph as native reference; confirm selected Claude path invokes ordinary Manager/Harness rather than reimplementing loop.
- [ ] When applicable prove supported local MCP or host-native facade is a versioned reference and doesn't imply unsupported native subagent behavior.
- [ ] Capture comparable terminal result, failure/readiness/approval and actual host config changes; test unrelated config preservation.

**M7B exit:** Real Claude invocation transcript/config diff and native comparison, exact reference, terminal failures and limitations. Apply the common slice review gate above.

### M7C — Human and machine compatibility reporting for actual operation

> **Requires:** M7A for selected operation; coordinate design with M6A and M9A without requiring either later implementation to finish. **Contracts:** D19,D22,D25.
> **Binding references:** D19 / S4-AC-19 / T-19 / R-19; D22 / S4-AC-22 / T-22 / R-22; D25 / S4-AC-25 / T-25 / R-25.
> **Deliverable:** Real preflight/structured report of compatible, adapted, missing and unsupported meaning.

- [ ] Define common describe/analyze/generate/report/verify operation conventions for selected import/bridge/export, source/target/APDS/version/kind/mode/role, required inputs and scope; human and machine output (actual CLI JSON pattern).
- [ ] Analyze before mutating; map preserved/adapted/omitted/unsupported/unknown, diagnostics/severity, essential blocking loss, proposed files and requirements; no backend credential or private unauthorized content.
- [ ] Generate only explicitly authorized output/ref and actual report, verify against target fixture/real host; bridge identity retained, independent export origin/own lifecycle no automatic sync. Do not invent export task absent need.
- [ ] Test missing/invalid version, unsupported semantics, output collision/unsafe path, failure verify and structured errors; no hidden write on analyze, demonstrate same contract to coding agent/Skill.
- [ ] Record versioned contract, fixtures and limits; M9A extracts shared seams without plugin loader.

**Concrete verification and evidence:**

- [ ] Produce human and structured report for exact version/source target, capability mapping, required config, paths, warnings and verification status.
- [ ] Test required unsupported semantics/security behavior blocks misleading equivalent execution; distinguish nonessential adapted/lost semantics with explicit consent.
- [ ] Test unknown target/version, unverified behavior and plan-versus-generated file identity; no silent success on lint only.

**M7C exit:** Actual human and JSON report examples with positive/partial/unsupported/unknown and verifiable generated result where supported. Apply the common slice review gate above.

### M7D — Compare and document portability and pilot outcome

> **Requires:** M7B/C; D03 actual proof context. **Contracts:** D03,D22,D25,D28.
> **Binding references:** D03 / S4-AC-03 / T-03 / R-03; D22 / S4-AC-22 / T-22 / R-22; D25 / S4-AC-25 / T-25 / R-25; D28 / S4-AC-28 / T-28 / R-28.
> **Deliverable:** Evidence of a useful same-package cross-environment outcome and known limitations.

- [ ] Record exact package/host/CLI/SDK/provider versions, supported role and real results/trace comparing native vs selected external path, limitations and independently intelligible verification commands.
- [ ] Confirm changed scope does not imply native APDS conformance/universal execution, unknowns and actual cost/setup not glossed; include denied/unsupported/failure path and maintenance owner.
- [ ] Link truthful portability proof, founder line and actual job to M10/S5 ecosystem/learning; no partnership claim or adoption inference.
- [ ] Review pilot disposition with Zack; real negative/unsupported host-specific result requires actual attempted evidence and revised bounded scope/alternate, not untested assertion. Second distinct role M16 only qualified.

**Concrete verification and evidence:**

- [ ] Compare same task and exact release native vs actual chosen host; identify what remained native and what target adapter changed.
- [ ] Capture proof including setup, failure, actual outcome and limitations; don't imply independent native execution or universal equivalence.
- [ ] Document host instructions and possible future distinct ecosystem role with S5 owner, explicit pilot outcome/decision.

**M7D exit:** Comparable reproducible native/Claude result, scoped compatibility report and accepted pilot/next opportunity decision. Apply the common slice review gate above.

## Release Band S4-R4: Import existing work and prove outbound portability

M6/M7 scopes independent: simple released-standard import can ship earlier, real selected bridge requires actual M5/native target readiness.

- [ ] Prove deterministic Skill and guided Tool input/import plan, no hidden model calls, ordinary lint/package/install/use, source rights and safe write behavior.
- [ ] Demonstrate selected real Claude Code interoperability with same canonical identity and native execution; verify human and JSON fidelity/preflight report and failure/unknown cases.
- [ ] Document actual mappings, local/reader/target prerequisites and maintainer proof/disposition without assuming publication or a partnership.
- [ ] Record separate import/bridge approval and precise verified scope; authorize release only for actual supported contracts.

## Milestone 8: MCP Integration Templates and repeatable curation (M8)

**Classification:** Bounded experiment.  
**What we are doing:** Show creative reuse around existing MCP servers by solving a real recurring job, beyond just wrapping the API.  
**When:** Research early; no additional official MCP implementation or publication until actual S3 M10F/Band 5 done, tested and proven.  
**Founder check — what finished looks like:** One compelling useful integration-backed ordinary Template with explicit safe provisioning, real end-to-end outcome, honest proof and maintenance owner.  
**Scope note:** Not a catalog count or new APDS kind. Consumer can substitute compatible endpoint; never auto-provision external server.

### M8A — Capture the proven GitHub flagship pattern

> **Requires:** Actual S3 M10F/Band 5 done/tested/proven; S3 M9 relevant contracts. **Contracts:** D02,D23–24.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D23 / S4-AC-23 / T-23 / R-23; D24 / S4-AC-24 / T-24 / R-24.
> **Deliverable:** Verified gate and concrete repeatable Template quality/provisioning lessons.

- [ ] Link actual GitHub flagship exact version, clean generation and real supported job proof, independently reviewed S3 M10F/Band 5 acceptance; no mere checked planning gate.
- [ ] Extract useful configuration/permission/manual provision, trust/unsupported/quality and maintenance lessons, ordinary Template/code/component design and genuine prerequisites.
- [ ] Define job-first curation and proof criteria (setup-only recurring value vs purpose-built job vs meaningful combination), requirements and explicit no auto external server download/run behavior.
- [ ] Owner approves gate and criteria before any official extra MCP build/publish; if not ready keep research only and record blocker.

**Concrete verification and evidence:**

- [ ] Link actual S3 M10F proof/review and released or supported dependency versions; no proof inferred from GitHub demo artifacts existing.
- [ ] Extract concrete reusable config structure, user provisioning, credential choice, failure and actual job outcome from verified flagship.
- [ ] Record which authoring friction is real and which proposed extra changes still require evidence, plus owner gate to start new official build.

**M8A exit:** Exact GitHub flagship proof/approval record and practical repeatable Template checklist; absent gate blocks additional official build/publish, not research. Apply the common slice review gate above.

### M8B — Select one genuinely recurring job

> **Requires:** M1E and actual S5 qualified research (manual or app-assisted; no whole S5 band prerequisite); M8A before build, not research. **Contracts:** D21,D23,D28.
> **Binding references:** D21 / S4-AC-21 / T-21 / R-21; D23 / S4-AC-23 / T-23 / R-23; D28 / S4-AC-28 / T-28 / R-28.
> **Deliverable:** Scoped additional experience motivated by concrete user job, not server logo.

- [ ] Evaluate jobs across business/operations/startups/enterprise/academia/developers; actual recurring friction, existing alternatives and desired outcome. Be open to unique multi-service combinations and required new reusable components.
- [ ] Qualify actual server/service requirements, availability/rights/maintainer/source and costs, feasibility, value beyond wrapper, target audience and expected proof; no predetermined provider or number.
- [ ] Choose with Zack after actual flagship gate for implementation, record smallest useful Template/components, compatibility/readiness, owner and ongoing maintenance.
- [ ] Propose useful maintainer docs/example/PR relationship only as authorized; link S5 research and scenario; do not require external partner acceptance.

**Concrete verification and evidence:**

- [ ] Compare qualified recurring job candidates including broader business/academia/operations, current alternative, repeated work and required services.
- [ ] Identify useful value level and necessary ordinary Components; consider creating missing reusable supply rather than restricting to installed inventory.
- [ ] Record selection, proof oracle, upstream/rights/config/cost and actual owner approval; retain nonselected opportunities separately.

**M8B exit:** One scoped real recurring job selection with alternatives, audience, dependencies and expected observable outcome; research can precede flagship. Apply the common slice review gate above.

### M8C — Create the ordinary Template and useful supporting supply

> **Requires:** M8A and M8B actual gate, native local/Template/standard reader prerequisites. **Contracts:** D02,D21,D23–24.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D21 / S4-AC-21 / T-21 / R-21; D23 / S4-AC-23 / T-23 / R-23; D24 / S4-AC-24 / T-24 / R-24.
> **Deliverable:** Selected Template generates a real purposeful runnable project plus justified ordinary Components.

- [ ] Author meaningful task-specific code/Agent/Tool/Skill/Knowledge/etc as justified using actual ordinary Template format, no new kind; review exact dependencies and local vs released candidate/reader gate.
- [ ] Use appropriate consumer Harness config defaults for substitutable server endpoint/auth/extras, clear authored Agent contract only where necessary; no external MCP auto provisioning or credential in generated files.
- [ ] Implement explicit setup/readiness docs/inputs with real remote/local service requirements, software/process/accounts/cost/permissions, output/failure and safe manual actions; consumer can change compatible endpoint.
- [ ] Verify lint/package/generated files/path/overrides/deps and compatibility, include tests for invalid target/overwrites/missing setup; actual release consumers and exact dependencies available before official publish.
- [ ] Separate experiments/personal namespace from official quality/use; no new wrapper inventory just to show system works.

**Concrete verification and evidence:**

- [ ] Author ordinary Template with declared actual package graph, deliberate generated code/config/docs, supporting reusable Components only as justified.
- [ ] Provide consumer-editable compatible endpoint configuration when appropriate, separate authored mandatory requirements, no embedded secrets or external server installation.
- [ ] Validate generated files and native package/standard/readers; isolate user-controlled destinations and confirm external provision manual.

**M8C exit:** Reviewed Template and exact ordinary dependencies/build output, config/docs and clean generation negative provisioning fixture. Apply the common slice review gate above.

### M8D — Prove clean generation, manual provisioning and job outcome

> **Requires:** M8C; authorized real external service/test targets. **Contracts:** D03,D23–24,D29.
> **Binding references:** D03 / S4-AC-03 / T-03 / R-03; D23 / S4-AC-23 / T-23 / R-23; D24 / S4-AC-24 / T-24 / R-24; D29 / S4-AC-29 / T-29 / R-29.
> **Deliverable:** Real clean start to useful job; proof generation never auto executes external server.

- [ ] Generate in clean authorized workspace, instrument/assert no external server code download/install/process start during generation, inspect actual files/exact version and safe defaults.
- [ ] Follow explicit separate manual provision/config/credential steps with actual supported service, verify ready and real meaningful job, output/permissions/cost/limitations.
- [ ] Test missing server/credentials, unavailable/upstream mismatch/denied operation, compatible approved substitute endpoint and incompatible requirement; no default silent permission escalation or scan-as-external-server guarantee.
- [ ] Record exact Template/dep/server/provider/host revisions, real output/evidence, negative cases and actual external actions authorized. Verify native backward compatibility and consumer customization.
- [ ] Review with Zack before official release, no market/uptake claim based on example.

**Concrete verification and evidence:**

- [ ] Observe clean generation without external MCP downloads/execution, then explicitly provision actual authorized external services and run job.
- [ ] Test missing config/denied credentials, compatible approved endpoint substitution and incompatible version/contract failure.
- [ ] Capture actual result and requirements/permissions/cost, including any external side effect explicitly authorized; separate demo from actual uptake.

**M8D exit:** Clean-generation filesystem/process evidence, actual manual setup and job result plus substitution/denial, reviewed scope and publish gate. Apply the common slice review gate above.

### M8E — Make curation reusable and proof distributable

> **Requires:** M8D outcome or explicit evaluated disposition. **Contracts:** D21,D23,D26,D28.
> **Binding references:** D21 / S4-AC-21 / T-21 / R-21; D23 / S4-AC-23 / T-23 / R-23; D26 / S4-AC-26 / T-26 / R-26; D28 / S4-AC-28 / T-28 / R-28.
> **Deliverable:** Maintenance/proof record and next opportunity filter, not ongoing preset inventory backlog.

- [ ] Store curated job, exact artifact(s), upstream provenance/version, actual provisioning/verification, known limits, maintenance owner and refresh/removal criteria; link Integration Directory and ordinary Explore where applicable.
- [ ] Prepare honest short/long proof (possibly generated app/code demo, not just recording Harness), actual outcomes, accessible scenario and cost/trust caveats for Stage 5.
- [ ] Where approved, give maintainer exact example/PR and native publication/ownership support; record actual response or unknown, no unauthorized contact.
- [ ] Decide next inventory only using qualified demand and reusable supply gap, mark experiment disposition and R5 actual release readiness; no requirement further Templates.

**Concrete verification and evidence:**

- [ ] Record which actual pattern, components and proof assets can be reused; differentiate official integration quality from personal experiments.
- [ ] Document maintenance owner, external version/refresh triggers, configuration caveats and upstream documentation/relationship opportunity.
- [ ] Link source/revision and safe scenario or longer walkthrough to S5 work/proof, note negative outcome/disposition and next evidence required.

**M8E exit:** Reusable curation checklist, ownership/evidence links and reviewed proof/disposition; no implied next Template automatically approved. Apply the common slice review gate above.

## Milestone 9: Integration extensibility and interoperability discovery (M9)

**Classification:** Foundational + bounded experiment.  
**What we are doing:** Help people find AgentPM from their existing ecosystem and make it possible for others to integrate without us building every adapter.  
**When:** Use real M6/M7 operations and existing integration edges; no need to wait for official additional Template to start directory.  
**Founder check — what finished looks like:** A practical operation/report contract, actual examples, a curated directory, and a badge submission/review path.  
**Scope note:** No new kind, universal plugin runtime, automated public approval or redundant Explore.

### M9A — Extract shared native/external operation conventions

> **Requires:** M6A, M7A/C actual contract design (coordinate, no circular completion prerequisite). **Contracts:** D02,D19,D22,D25.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D19 / S4-AC-19 / T-19 / R-19; D22 / S4-AC-22 / T-22 / R-22; D25 / S4-AC-25 / T-25 / R-25.
> **Deliverable:** Small documented role/operation and human/JSON contract grounded in a real target.

- [ ] Reuse actual selected native import/bridge/export report behavior; define describe/analyze/generate/report/verify responsibilities, versioned compatibility expectations and reproducible structured diagnostics.
- [ ] Differentiate native first-class CLI vs independently distributed implementations; external code owner handles integration, AgentPM native lifecycle/backend auth; minimum authorized inputs and outputs, no external generator Registry credentials by default.
- [ ] Add contract fixtures/tests and actual selected operation reference incl unknown/unsupported/loss, essential refusal, unauthorized paths and no analyze write, verification failure.
- [ ] Record future external seam compatibility without generic plugin loader/runtime or mandatory format; material new protocol only qualified M16. Skills teach actual operation/JSON and report reading.
- [ ] Align docs and native code owner once, not duplicate M7C behavior.

**Concrete verification and evidence:**

- [ ] Define role and operation shapes for describe/analyze/generate/report/verify in a real selected flow; record versioning and diagnostic conventions.
- [ ] Provide deterministic good/partial/unsupported examples consumed through human and JSON output; native lifecycle owned by AgentPM.
- [ ] Prove input boundaries and output conflicts, no external generator backend credentials or implicit source execution; identify actual reusable seam not a new plugin engine.

**M9A exit:** Reviewed common conventions, real operation/report fixture and native-vs-independent responsibility map. Apply the common slice review gate above.

### M9B — Guide independent ecosystem builders by role

> **Requires:** M9A; actual APDS/SDK/native fixtures and reader status. **Contracts:** D02,D22,D25,D34.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D22 / S4-AC-22 / T-22 / R-22; D25 / S4-AC-25 / T-25 / R-25; D34 / S4-AC-34 / T-34 / R-34.
> Dormant decision references in this core slice apply only to guidance, qualification or disposition unless separately activated.
> **Deliverable:** Docs/fixtures for realistic native readers, tooling and bridges without requiring them to be Runners.

- [ ] Identify actual supported versioned roles: read/inspect/visualize/docs/author/generate/verify/bridge and Runner where real, distinguish native APDS support vs SDK use vs export; no unsupported conformance claims.
- [ ] Demonstrate existing SDK/CLI/native fixture invocation or nonexecuting reader using real versioned API/APDS, bounded inputs/outputs and report contract, actual permissions and verification conditions.
- [ ] Publish/prepare concise ecosystem developer guidance and example fixture tests; independent distributors own code/install trust, no backend secret handoff, no mandatory registration.
- [ ] S5 qualify candidate partners and distinct second example, record evidence and limitations; not implement second pilot without M16 activation.

**Concrete verification and evidence:**

- [ ] Differentiate inspection/visualization/docs/authoring/Manager/Runner roles; offer actual APDS current-version fixtures with scope and unsupported cases.
- [ ] Show independent consumer can read/use selected data without requiring a Runner or framework-specific SDK adapter; label execution not verified where applicable.
- [ ] Include target/implementation/standard versions, compatibility and credentials/lifecycle ownership; verify docs against actual flags/schema.

**M9B exit:** Role-specific guide and reproducible fixture/independent consumption proof, no unearned conformance or partner claim. Apply the common slice review gate above.

### M9C — Create a curated Integration Directory from real useful edges

> **Requires:** M9A relevant scope, at least one genuine verified existing integration edge; M10A; M8 not prerequisite for existing edges. **Contracts:** D25–26,D28–29.
> **Binding references:** D25 / S4-AC-25 / T-25 / R-25; D26 / S4-AC-26 / T-26 / R-26; D28 / S4-AC-28 / T-28 / R-28; D29 / S4-AC-29 / T-29 / R-29.
> **Deliverable:** Initial integration discovery page/entry where people start from a host/job.

- [ ] Inspect existing site/nav/Explore/package/template/doc surfaces and current actual integration evidence; choose minimal curated model/taxonomy with need/host, mode/role, supported versions/requirements/limits, artifact/docs/proof/maintainer and owner/status.
- [ ] Manually curate real useful existing edges, including relevant host guides/templates and native bridges/export where proven; ordinary package remains in Explore, planned ideas labeled or not listed as available.
- [ ] Implement incremental reachable directory and meaningful links/breadcrumbs as appropriate, accessible responsive UI, real status/evidence and curation/refresh/removal ownership; no mirrored all-packages table.
- [ ] Verify stale/missing link, unsupported role/target, unauthorized/private absence, accurate proof/available vs future distinction, no automatic installation or endorsement.
- [ ] Review whether machine-readable edges genuinely needed now via M2 service; if not document M17 trigger, no duplicate search index.

**Concrete verification and evidence:**

- [ ] Establish structured curated entries separating upstream ecosystem from specific many-to-many integration edges/maintainers and actual roles.
- [ ] Populate from real existing verified links, version/requirements/availability and proof; show Template remains discoverable via Explore.
- [ ] Verify environment/job/package navigation, public graph/privacy and stale/unverified status; initial manual owner/update workflow.

**M9C exit:** Working curated directory or scoped released surface from real edges, link/navigation/privacy verification and maintenance policy. Apply the common slice review gate above.

### M9D — Make badge addition the independent integration submission

> **Requires:** M9C curation model and M9B guidance. **Contracts:** D25–27.
> **Binding references:** D25 / S4-AC-25 / T-25 / R-25; D26 / S4-AC-26 / T-26 / R-26; D27 / S4-AC-27 / T-27 / R-27.
> **Deliverable:** Low-friction badge and documented detection, review, approval/removal workflow.

- [ ] Design simple badge and public instructions to add to actual README/site; addition constitutes submission, no mandatory lengthy registration form. Define actual how candidates found/associated (manual review/discovery acceptable), no promise surveillance/automatic discovery.
- [ ] Record candidate identity/URL/role/scope/version/evidence and maintainership/attribution, private-safe admin review statuses; verify actual badge and claimed support without executing untrusted code.
- [ ] Require explicit human approval before public curated entry; support duplicate/spoof/stale/removed badge, decline/removal, attribution and correction; no automatic endorsement/certification/partner.
- [ ] Test real fixture/candidate path from badge-present to reviewed/not-approved and approval only when verified; actual directory links and status, no external code install.
- [ ] Coordinate S5 M13 ecosystem relationship and recognition separate from Founding Publisher, no required external signup/outreach.

**Concrete verification and evidence:**

- [ ] Provide simple copyable README badge/link, test discovery of actual repository placement via approved manual or bounded automated process without separate mandatory form.
- [ ] Treat badge request/appearance as candidate only; verify repo/attribution and actual capability evidence before reviewed curated listing.
- [ ] Exercise spoofed placement/duplicate/stale removed badge, correction/decline/non-endorsement status; no unknown code execution or tracking beyond approved purpose.

**M9D exit:** Copyable badge and reviewed synthetic/actual candidate flow with approve/decline/removal and false attribution evidence. Apply the common slice review gate above.

### M9E — Link user journeys and maintain integration edges

> **Requires:** M9C/D; actual M4/M5/M7/M8 available edges, M10 selected paths. **Contracts:** D05,D25–29.
> **Binding references:** D05 / S4-AC-05 / T-05 / R-05; D25 / S4-AC-25 / T-25 / R-25; D26 / S4-AC-26 / T-26 / R-26; D27 / S4-AC-27 / T-27 / R-27; D28 / S4-AC-28 / T-28 / R-28;
> D29 / S4-AC-29 / T-29 / R-29.
> **Deliverable:** People can find correct integration from ecosystem, job, package or proof with honest readiness.

- [ ] Add appropriate links from actual docs/home/Registry package/Template/Skill and directory as scoped, show known setup/requirements and availability, not full site redesign.
- [ ] Verify links both directions, accurate versions/permissions/evidence, curation owner and stale/update/removal process; no disclosure of private edges.
- [ ] Native and distributed operation claims reflect actual report/role; document machine-readable discovery when justified and use canonical service, otherwise M17 candidate.
- [ ] Demonstrate real selected user path starting from familiar ecosystem rather than understanding all APDS kinds, including unsupported/no-fit; route actual friction and proof to S5, no partner count.
- [ ] Record R5 directory sub-release independently of S3 extra Template if actual available edges; security/approval/claims gate.

**Concrete verification and evidence:**

- [ ] Link actual directory entry to supported package/Template/guide and reverse from relevant detail; demonstrate multiple edges without duplicating artifacts.
- [ ] Verify explicit role/version/status and maintenance refresh/known incompatibility; external listing not installable package or compatibility guarantee.
- [ ] Check no private references/counts through integration discovery; if machine-readable route justified, verify consistent authorized typed result and bounded support.

**M9E exit:** Bidirectional real navigation, status/maintenance evidence and privacy tests; machine-readable scope explicitly supported or not yet. Apply the common slice review gate above.

## Release Band S4-R5: Deliver a useful MCP-backed experience and curated integration discovery

Directory can launch from genuine existing edges ahead of additional official Template. M8 official build/publish requires actual S3 M10F/Band 5 done/tested/proven and approval; no gate on independent research or listing existing edges.

- [ ] For official experience verify flagship gate, one qualified job, ordinary generated project, deliberate manual external MCP provisioning, actual useful outcome and compatible substitution/denial.
- [ ] For directory verify real curated role/version/requirements/maintenance links and badge-as-submission review, no claims of unverified compatibility or partnership.
- [ ] Verify scenario/proof and honest availability/limits; actual packages/reader dependencies released before new official publication.
- [ ] Record independent directory/Template statuses, review and Zack release decision, bounded experiment alternative if applicable without claiming shipment.

## Milestone 10: Adoption journeys, trust and scenario portfolio (M10)

**Classification:** Foundational, cross-cutting.  
**What we are doing:** Explain AgentPM through recognizable real jobs and make setup, CLI trust and costs obvious.  
**When:** Begin early using released evidence, iterate across R1–R6; Stage 5 owns creative distribution/learning.  
**Founder check — what finished looks like:** Small recognizable portfolio including nontraditional agents users, understandable side-by-side visual examples, clearer real trust and no-result routes.  
**Scope note:** No full redesign, all-scenarios obligation, generic video/media platform or one security badge.

### M10A — Define outcome-first audience journeys

> **Requires:** M1A; coordinate with M1E as its audience selection becomes available, no completion dependency for early design; previous feedback and S5 evidence. **Contracts:** D03,D10–12,D28–29.
> **Binding references:** D03 / S4-AC-03 / T-03 / R-03; D10 / S4-AC-10 / T-10 / R-10; D11 / S4-AC-11 / T-11 / R-11; D12 / S4-AC-12 / T-12 / R-12; D28 / S4-AC-28 / T-28 / R-28;
> D29 / S4-AC-29 / T-29 / R-29.
> **Deliverable:** Clear journeys and incremental touchpoints written in language people understand.

- [ ] Map existing coding-agent user, existing framework builder, new/vibe coder, nontechnical business/enterprise, maintainer/agency and ecosystem user jobs; distinguish hypotheses from actual evidence, avoid explicit developer-only language where unnecessary.
- [ ] For each plausible route note starting environment, first useful outcome, supported requirements/current version, trust/cost questions, appropriate next action or decline; not necessarily full category education.
- [ ] Select bounded initial routes and touchpoints (connect coding agent, use package, learn/build, relevant organization/integration as available), no automatic install or broad redesign.
- [ ] Review language/category comprehension from IndieLoop/Reddit/Stage 5 scenario sample; choose actual tests and audiences incl broader users, preserve privacy and no invented user claims.

**Concrete verification and evidence:**

- [ ] Create audience/job map that includes business owners, nontechnical enterprise employees and vibe coders alongside technical builders; choose actual representative entry routes.
- [ ] Connect recognizable problem to realistic alternative, existing capable surface, trust need, next action or no-action; avoid category vocabulary prerequisite.
- [ ] Record scope and claim/evidence status of candidate scenarios with S5 feedback, explicitly not a full redesign.

**M10A exit:** Reviewed audience/job/entry map and chosen initial real scenarios with claim status, nondeveloper route and next step. Apply the common slice review gate above.

### M10B — Create recognizable before/after scenarios tied to proof

> **Requires:** M10A; actual released evidence for the selected claim from S2/S3/S4; accepted S3 M1B proof. Coordinate S5 M14 using available approved manual/operating evidence; do not wait for M14 completion or D3 to seed verified current-product scenarios. **Contracts:** D03,D21–24,D28–29.
> **Binding references:** D03 / S4-AC-03 / T-03 / R-03; D21 / S4-AC-21 / T-21 / R-21; D22 / S4-AC-22 / T-22 / R-22; D23 / S4-AC-23 / T-23 / R-23; D24 / S4-AC-24 / T-24 / R-24;
> D28 / S4-AC-28 / T-28 / R-28; D29 / S4-AC-29 / T-29 / R-29.
> **Deliverable:** An initial standalone/progressive portfolio with matched job and evidence; recognizable terminal visual or equivalent.

- [ ] Design consistent AgentPM before/after format, accessible static/caption/reduced-motion option, short terminal side-by-side GIF or equivalent with readable real commands/results and no fake timing; standalone and longer linked proof.
- [ ] Select bounded portfolio across reuse/version/pinning, coding-agent ordinary tasks/delegation, migration/interop follow-ups, useful Template combos, trust/setup and nondeveloper-friendly composition; agency/hosting only clearly future until real proof.
- [ ] Record audience/job/real alternative, same inputs/outcome, actual versions/setup/effort/cost/permissions, evidence or explicit conceptual status, date and owner; do not compare cherry-picked trivial baseline or imply future availability.
- [ ] Produce and review representative actual records/assets with S5 owner, redact data/secrets; early use shipped features rather than wait all stages, link deeper real proof (including app demos).
- [ ] Evaluate comprehensibility to broader users and progressive education, select next based on actual research, no every-cluster quota or new media platform.

**Concrete verification and evidence:**

- [ ] Make before/after scene match job/input/observable outcome; capture actual released path version or label conceptual future clearly.
- [ ] Produce recognizable side-by-side CLI sequence or comparable visual with static/reduced-motion accessible equivalent; keep text legible and timing not fake benchmark.
- [ ] Connect each asset to canonical proof and optional longer sequence, record intended audience, claim limits, refresh/version and distribution rights.

**M10B exit:** Initial proof-linked assets including broad audience, standalone/progressive visual and before/after source evidence, explicit conceptual labels. Apply the common slice review gate above.

### M10C — Improve CLI trust and honest requirements/cost disclosure

> **Requires:** M1A/C, M10A; accepted S3 M1F and actual relevant source/releases. Start disclosure of verified current install/source/cost/limits early; M2C actual enforcement evidence required before claims relying on M2C, not for early design or existing supported evidence. **Contracts:** D04,D11,D14,D17,D29.
> **Binding references:** D04 / S4-AC-04 / T-04 / R-04; D11 / S4-AC-11 / T-11 / R-11; D14 / S4-AC-14 / T-14 / R-14; D17 / S4-AC-17 / T-17 / R-17; D29 / S4-AC-29 / T-29 / R-29.
> **Deliverable:** Approachable source/release/Health/limits/cost and verification instructions for actual product.

- [ ] Audit homepage/docs/CLI/package entry trust questions: actual source/license and release provenance, official install verification, scan/signature/Health indicators vs limitations and local executable code permissions; use confirmed evidence only.
- [ ] Write/implement incremental surfaced disclosures: actual requirements and scope, CLI download/consent, source/release/security reporting, supported OS/runtime/keys/backends/approvals and available controls, no implicit confinement claim.
- [ ] Distinguish free discovery/deterministic import/local authoring from paid plans/inference/external service; current verified pricing/requirements and model choices where relevant, no hidden spend or promised savings.
- [ ] Verify actual instructions and negative missing control/unsupported target; no badge equals security or open-source promise unsupported; route genuine new trust blocker M18, native core failures fixed by owner.
- [ ] Review with Zack and S5 for recognizable trust scenario/transparent founder narrative, no false verified claim.

**Concrete verification and evidence:**

- [ ] Inventory actual CLI source/release availability, integrity/scanning/signature evidence, security reporting and runtime limitations; distinguish these claims.
- [ ] Verify supported first-install and consumption docs disclose free/account/paid/provider/external requirements and human approval before actions.
- [ ] Test real path and user interpretation of security/cost caveat; link current source/releases, avoid badge=safety or presumed open-source claim.

**M10C exit:** Current released CLI trust/requirements evidence and revised real entry docs, verified claim source and no unsupported safety/cost assertion. Apply the common slice review gate above.

### M10D — Give no-result and unsupported users a useful next path

> **Requires:** M2 public and M4 guidance; M10A; private/hybrid where actually released. **Contracts:** D05–06,D10–12,D26,D29.
> **Binding references:** D05 / S4-AC-05 / T-05 / R-05; D06 / S4-AC-06 / T-06 / R-06; D10 / S4-AC-10 / T-10 / R-10; D11 / S4-AC-11 / T-11 / R-11; D12 / S4-AC-12 / T-12 / R-12;
> D26 / S4-AC-26 / T-26 / R-26; D29 / S4-AC-29 / T-29 / R-29.
> **Deliverable:** A user/agent can refine, inspect, learn, move on or choose native setup, without forced signup.

- [ ] Audit Explore/package detail/docs/host Skill/Developer available paths; distinguish zero vs denial, ambiguity/no-fit and missing readiness where authorized, no existence leak.
- [ ] Implement scoped useful next actions (refine, inspect, link exact Registry/docs, authorized install only if helpful, optional package creation for useful missing capability, move on), actual accurate availability/cost/requirements.
- [ ] Test newcomer no CLI, declined install/auth, no match, unsupported/disabled capability, private denied and native-ready paths, accessible UI/copy; no mandatory conversion/publish, no hidden collection.
- [ ] Use D06 only approved optional correlation/outcome, record true unknown/zero and relevant feedback through Stage 5 qualification; educational search results M17 only justified.
- [ ] Verify actual entry links from integration and proof and safe customer actions; document limitations and preserve adjacent UI/SEO/contracts.

**Concrete verification and evidence:**

- [ ] Show no-result, uncertain candidate, explicit denied and unsupported states to human/agent without revealing private existence.
- [ ] Test useful refine/inspect/learn or skip paths, plus optional official CLI/auth only where appropriate; don't force signup/installation.
- [ ] Confirm approved outcome category or explicit unknown/not collected and link relevant permitted integration/docs with actual availability.

**M10D exit:** Real human/agent empty/denied/unsupported demonstrations and accurate optional next steps, no forced conversion and privacy-safe measurement. Apply the common slice review gate above.

### M10E — Learn from scenarios and sharpen the initial experience

> **Requires:** M10A–D as relevant to available features; coordinate S5 M9/M14/M15 learning owner with actual manual/operating evidence, no whole-band wait. **Contracts:** D03,D06,D28–29.
> **Binding references:** D03 / S4-AC-03 / T-03 / R-03; D06 / S4-AC-06 / T-06 / R-06; D28 / S4-AC-28 / T-28 / R-28; D29 / S4-AC-29 / T-29 / R-29.
> **Deliverable:** Evidence of whether people understand real value, trust and prerequisites; actual revisions or remaining blockers.

- [ ] Use real scenario comprehension and adoption-friction evaluation with approved audience/data, independent vs progressive assets, real baseline and outcome interpretation; no claim broad market based on sample.
- [ ] Ask whether audience understands job, AgentPM vs harness/hosting, switching/installation/permissions/cost, actual next action or no fit; include nontraditional users and low-code composition.
- [ ] Compare current and incremental copy/route/proof, record verified observations/unknown/negative, not just conversion; feed approved qualitative/quant signals to S5 and candidate activation only after qualification.
- [ ] Refine actual touchpoints and shared Skill docs where warranted, scope further assets/changes explicitly; no full redesign or every sample support.
- [ ] Owner accepts portfolio scope, proof links and evidence of released vs illustrative claims, ongoing distribution/maintenance owner.

**Concrete verification and evidence:**

- [ ] Use neutral scenario research with real authorized audience or documented controlled evaluation, distinguish recognition/comprehension/trust from actual reuse.
- [ ] Record alternatives and negative feedback, unknown/sampling limits and what changed; no inference from clicks or founder demo alone.
- [ ] Coordinate S5 owner to qualify evidence and choose bounded message/route improvement; link before/after and remaining blocker.

**M10E exit:** Actual feedback/proof records and prioritized revision or explicit limitation; scope/evidence distinction and owner next decision. Apply the common slice review gate above.

## Milestone 11: Integrated verification and finite closeout (M11)

**Classification:** Foundational.  
**What we are doing:** Check that the experiences agreed in Stage 4 actually work together and close the stage with a clear remaining opportunity list.  
**When:** After required core and approved bounded dispositions; no need full S3/5 or dormant activation.  
**Founder check — what finished looks like:** One release/evidence matrix, verified supported user journeys and honest limits, next work routed to the correct owners.  
**Scope note:** No duplicate test factory; reuse accepted individual proof, rerun integration/affected regressions where required.

### M11A — Verify integrated adoption contracts and supported outcomes

> **Requires:** M1–M10 actual required scope/accepted experiment dispositions. **Contracts:** D01–29.
> **Binding references:** D01 / S4-AC-01 / T-01 / R-01; D02 / S4-AC-02 / T-02 / R-02; D03 / S4-AC-03 / T-03 / R-03; D04 / S4-AC-04 / T-04 / R-04; D05 / S4-AC-05 / T-05 / R-05;
> D06 / S4-AC-06 / T-06 / R-06; D07 / S4-AC-07 / T-07 / R-07; D08 / S4-AC-08 / T-08 / R-08; D09 / S4-AC-09 / T-09 / R-09; D10 / S4-AC-10 / T-10 / R-10;
> D11 / S4-AC-11 / T-11 / R-11; D12 / S4-AC-12 / T-12 / R-12; D13 / S4-AC-13 / T-13 / R-13; D14 / S4-AC-14 / T-14 / R-14; D15 / S4-AC-15 / T-15 / R-15;
> D16 / S4-AC-16 / T-16 / R-16; D17 / S4-AC-17 / T-17 / R-17; D18 / S4-AC-18 / T-18 / R-18; D19 / S4-AC-19 / T-19 / R-19; D20 / S4-AC-20 / T-20 / R-20;
> D21 / S4-AC-21 / T-21 / R-21; D22 / S4-AC-22 / T-22 / R-22; D23 / S4-AC-23 / T-23 / R-23; D24 / S4-AC-24 / T-24 / R-24; D25 / S4-AC-25 / T-25 / R-25;
> D26 / S4-AC-26 / T-26 / R-26; D27 / S4-AC-27 / T-27 / R-27; D28 / S4-AC-28 / T-28 / R-28; D29 / S4-AC-29 / T-29 / R-29.
> **Deliverable:** End-to-end acceptance matrix for supported current release bands.

- [ ] Trace every D01–29 to corresponding AC/T/R, task/split, code revision, actual deterministic/real manual evidence and independent review; record unverified/fixture-only/unsupported and explicit scope decisions.
- [ ] Run integrated paths from public no CLI discovery+Skill to supported native Tool/Skill/Knowledge and Agent direct/local MCP, no-fit/denial/progressive setup, deterministic import/ordinary lifecycle/real pilot, authorized Template job and directory/journeys; use exact supported versions and real proofs.
- [ ] Check authorization graph and exact identity/standard/readers, search fallback/index/privacy, approval/credential/target and no auto external MCP provision, host config/legacy behavior and actual cost/limits. No unresolved blocker advertised as supported.
- [ ] Review release status separately, actual dependency/candidate vs release rules and performance/operating/coverage; missing required real proof blocks affected claim unless scope explicitly changed.
- [ ] Confirm no duplicated owner/source/contracts, same shared proof/work and S3/S5 updates; independent Claude review and actual fixes, not blanket all-repo tests for unrelated changes.

**Concrete verification and evidence:**

- [ ] Map every core AC to slice evidence, exact owning repo/release and required test/review; mark verified, approved experiment alternative, blocker or not applicable with reason.
- [ ] Re-run affected integrated clean-host/lifecycle/authorization/hostile-content scenarios; check all supported releases and unaffected earlier behavior with concrete outputs.
- [ ] Verify each band independently and private/experimental scope accurately, reconcile actual S3/5 changes and operative pins; no dormant test masquerades as passed.

**M11A exit:** Complete core acceptance matrix plus linked actual release tests (including clean host consent/hostile fixtures), independent reviewer findings resolved or blockers explicit. Apply the common slice review gate above.

### M11B — Review demand-triggered candidates and ongoing ownership

> **Requires:** M11A evidence and available S5 qualification records (including evidence-limited/not-qualified cases); applicable actual changes. No required S5 band completion or new candidate activation. **Contracts:** D01,D06,D21–22,D26–38.
> **Binding references:** D01 / S4-AC-01 / T-01 / R-01; D06 / S4-AC-06 / T-06 / R-06; D21 / S4-AC-21 / T-21 / R-21; D22 / S4-AC-22 / T-22 / R-22; D26 / S4-AC-26 / T-26 / R-26;
> D27 / S4-AC-27 / T-27 / R-27; D28 / S4-AC-28 / T-28 / R-28; D29 / S4-AC-29 / T-29 / R-29; D30 / S4-AC-30 / T-30 / R-30; D31 / S4-AC-31 / T-31 / R-31;
> D32 / S4-AC-32 / T-32 / R-32; D33 / S4-AC-33 / T-33 / R-33; D34 / S4-AC-34 / T-34 / R-34; D35 / S4-AC-35 / T-35 / R-35; D36 / S4-AC-36 / T-36 / R-36;
> D37 / S4-AC-37 / T-37 / R-37; D38 / S4-AC-38 / T-38 / R-38.
> Dormant decision references in this core slice apply only to guidance, qualification or disposition unless separately activated.
> **Deliverable:** Recorded next-decision status for all M12–M20, no automatic activation.

- [ ] For each candidate record dormant/qualified/declined/alternate/authorized scoped status, concrete or missing evidence, actual prerequisites/cost/risk and next review/owner; absent demand is not passed implementation.
- [ ] Check activated tasks if any against companion-approved D/AC/T/R/verification, actual owner decision and release approval; unresolved candidate cannot silently block unrelated core closure.
- [ ] Link relevant S5 work/opportunity/learning and S3 owner handoffs, actual G3/4/7 gates/candidate scope status, continued proof and maintenance/curation ownership.
- [ ] Review known limitations and actual opportunity routing including negative outcomes/no-match, privacy/unknown; no invented demand, adoption or paid service.
- [ ] Zack chooses priorities, deferral or successor scope; stage remains finite even if candidates preserved.

**Concrete verification and evidence:**

- [ ] For each M12–M20 record trigger evidence or absence, actual dependency/cost/risk owner, next review date/trigger and approved or dormant status.
- [ ] Separate approved analysis from implementation, pilot and production approval; confirm no dormant checkbox required for closeout.
- [ ] Route actual qualifying opportunities via existing S5 two-gate workflow and document outstanding native/S3 ownership without creating duplicate backlog.

**M11B exit:** Nine candidate disposition records with evidence, owner/revisit and scoped approvals if any; inactive implementation unchecked. Apply the common slice review gate above.

### M11C — Close Stage 4 with owner-approved evidence and next portfolio handoff

> **Requires:** M11A/B, actual release decisions. **Contracts:** D01–38 (dormant criteria disposition only unless activated).
> **Binding references:** D01 / S4-AC-01 / T-01 / R-01; D02 / S4-AC-02 / T-02 / R-02; D03 / S4-AC-03 / T-03 / R-03; D04 / S4-AC-04 / T-04 / R-04; D05 / S4-AC-05 / T-05 / R-05;
> D06 / S4-AC-06 / T-06 / R-06; D07 / S4-AC-07 / T-07 / R-07; D08 / S4-AC-08 / T-08 / R-08; D09 / S4-AC-09 / T-09 / R-09; D10 / S4-AC-10 / T-10 / R-10;
> D11 / S4-AC-11 / T-11 / R-11; D12 / S4-AC-12 / T-12 / R-12; D13 / S4-AC-13 / T-13 / R-13; D14 / S4-AC-14 / T-14 / R-14; D15 / S4-AC-15 / T-15 / R-15;
> D16 / S4-AC-16 / T-16 / R-16; D17 / S4-AC-17 / T-17 / R-17; D18 / S4-AC-18 / T-18 / R-18; D19 / S4-AC-19 / T-19 / R-19; D20 / S4-AC-20 / T-20 / R-20;
> D21 / S4-AC-21 / T-21 / R-21; D22 / S4-AC-22 / T-22 / R-22; D23 / S4-AC-23 / T-23 / R-23; D24 / S4-AC-24 / T-24 / R-24; D25 / S4-AC-25 / T-25 / R-25;
> D26 / S4-AC-26 / T-26 / R-26; D27 / S4-AC-27 / T-27 / R-27; D28 / S4-AC-28 / T-28 / R-28; D29 / S4-AC-29 / T-29 / R-29; D30 / S4-AC-30 / T-30 / R-30;
> D31 / S4-AC-31 / T-31 / R-31; D32 / S4-AC-32 / T-32 / R-32; D33 / S4-AC-33 / T-33 / R-33; D34 / S4-AC-34 / T-34 / R-34; D35 / S4-AC-35 / T-35 / R-35;
> D36 / S4-AC-36 / T-36 / R-36; D37 / S4-AC-37 / T-37 / R-37; D38 / S4-AC-38 / T-38 / R-38.
> Dormant decision references in this core slice apply only to guidance, qualification or disposition unless separately activated.
> **Deliverable:** Accepted finite Stage 4 scope, evidence and handoff for ongoing parallel work.

- [ ] Produce concise public sanitized completion/release matrix and private evidence links with exact revisions, AC/T/R disposition, verified actual versions, unverified/unsupported and experiment decisions, no stale claims.
- [ ] Confirm actual cross-stage amendments/owner/dependency/freeze/reader and coverage/billing status, known unresolved issues and separate work selection; no other stage checkbox changed merely by S4 closure.
- [ ] Confirm baseline and comparisons, meaningful user paths and trust/requirements, all required core verification or owner-approved changes; no quota buyers/installs/partners, no dormant feature requirement.
- [ ] Independent Claude review; Zack explicitly accepts finite Stage 4 with limitations/release authorization as applicable, and chooses next portfolio activity. Preserve records and update actual stage status only after acceptance.

**Concrete verification and evidence:**

- [ ] Confirm all required scoped core acceptance and independent review, actual checked-box state, band release/withheld limits and any Zack-approved scope amendments.
- [ ] Reconcile actual operative S3/5 planning revisions and shared owner guide; preserve accepted counterpart tasks and record outstanding follow-up gates.
- [ ] Obtain explicit Zack acceptance, publish only approved safe status summary and private evidence links, record next cross-stage priority.

**M11C exit:** Founder-approved closeout matrix and release/status/handoff record, reviewed limitations, finite completion without dormant implementation or uptake quotas. Apply the common slice review gate above.

## Release Band S4-R6: Complete and hand off the finite core

Integrated closeout, not a requirement to bundle all releases or implement any dormant candidate. M10 evidence/learning applies across bands and M11 reconciles actual scope.

- [ ] Review integrated core acceptance matrix: real native and external journeys, authorization and adversarial cases, actual supported version/readiness, current trust and costs, reviewed M10 scenarios and outcomes.
- [ ] Reconcile actual earlier band released/withheld statuses, approved experiment dispositions and limitations, companion revisions and cross-stage gates.
- [ ] Review all M12–M20 candidate records for explicit dormant/approved status, owner/next evidence; do not mark inactive implementation done.
- [ ] Obtain Zack's finite closeout acceptance and next cross-stage decision; update safe summaries/evidence links and actual review record.

## Part B — Dormant demand-triggered candidates (M12–M20)

**Do not execute these implementation checklists as the next numerical tasks.** The user-facing outcome below is the idea being preserved, not a feature announcement. Every candidate first needs qualifying evidence (actual person/job/barrier or genuine technical need, current alternative, why insufficient, rights/permission, urgency/confidence/unknowns, engineering/operating cost/trust, actual prerequisites, exact smallest scope, expected proof and owner/revisit). Reuse S5 opportunity/work/intelligence and S3 M18B or S5 M12C urgent owner choice; no submission alone authorizes building. Zack decides defer/decline/alternate/approve bounded experiment or specific implementation, records actual decision. For material work prepare separate scoped companion and explicit AC/T/R and repo ownership before coding (especially access/hosting). Authorization of a feasibility experiment does not authorize production, spending, public deployment, broad arbitrary execution or publishing. Candidate gate below then actual approved tasks; do not mark inactive boxes passed. If only partial scope is approved, record precise included/excluded parts and adapt actual verification, retain unapproved parts dormant. Stage 4 can close without any of M12–M20 active.

## Milestone 12: Organizational sharing, independent derivation and handover (M12)

**Classification:** Dormant — qualified agency/enterprise Team need.  
**What we are doing:** A paid Team agency can share one exact private release with multiple paid Team clients while retaining ownership, and clients can maintain their authorized derivatives.  
**When:** Only specific real multi-client reuse/handoff or commercial blocker; M1C audit, native D04 fixes, actual Team entitlement authority and version-aware scope prerequisites.  
**Founder check — what finished looks like:** Two independent clients have access to the same release, not an agency namespace; their own 1.0.1 can be separately owned, and loss of Team eligibility prevents new shared acquisitions.  
**Scope note:** No automatic future versions, source/IP transfer, whole-namespace share or revocation of existing installed bytes.

### M12A — Approve precise grant, entitlement and release-aware contract

> **Requires:** Candidate gate; M1C actual graph audit/fix, S5 billing/Team owner, M2C private auth. **Contracts:** D04,D30.
> **Binding references:** D04 / S4-AC-04 / T-04 / R-04; D30 / S4-AC-30 / T-30 / R-30.
> **Deliverable:** Scoped companion defining immutable release grant and current eligibility, not generic transfer.

- [ ] Document concrete agency/client job, alternatives, actual plan/namespace/role/delete/access models; Team-to-Team only active both ends, explicit package release grants, no publish power or automatic future version.
- [ ] Specify grant/revoke/acceptance/restore/current entitlement authority and caches, direct/transitive private independently authorized graph, no failed successful lock, private release-aware search/asset and lineage access.
- [ ] Clarify source/license/ownership vs install access, current offline/local retention and operational handover; source right required for independent ordinary derivation, no branch under existing identity.
- [ ] Owner approves data migration/compatibility/roles, UI/API/CLI decisions and test threat model; do not add sharing to billing migration or new org hierarchy by default.

**M12A exit:** If activated, required evidence: approved companion contract with two active paid Team namespaces, exact immutable grant, role/dependency/entitlement/revocation and recipient access decisions, including release-aware discovery and source-rights boundaries; no claim implementation. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

### M12B — Implement and verify approved exact release sharing

> **Requires:** M12A explicit approved scope; native auth and entitlement actual. **Contracts:** D04,D30.
> **Binding references:** D04 / S4-AC-04 / T-04 / R-04; D30 / S4-AC-30 / T-30 / R-30.
> **Deliverable:** Package-specific immutable grant works for two clients with current independent access.

- [ ] Implement only approved native Registry authority/grant and asset/dependency checks, caller namespace membership and explicit release selection; search/inspect/cache may show only authorized shared release versions, not canonical future/latest/provenance.
- [ ] Verify agency owner and two eligible recipients, public deps and separately authorized private deps, denied missing direct/transitive deps incl frozen/cache acquisition, unrelated/non-Team/invalid caller no leak, ordinary installs unaffected.
- [ ] Test issuing source 1.0.1 does not grant it, explicit future share distinct; client stops paying loses incoming acquisitions, agency stops paying all outgoing clients lose access, no installed byte recall; restored eligible unrevoked grant and revoke while suspended.
- [ ] Confirm no namespace/ownership/publish authority granted, secure entitlement invalidation and audit/visibility, no cost/pricing or deletion semantics expansion beyond approved contract.
- [ ] Document supported local/offline/cache and access change semantics, real exact release authorization evidence, independent review.

**M12B exit:** If activated, required evidence: two-client exact release grant test with independent graph access, newer release hidden, both Team lapse/reinstatement/revocation and native acquisition/asset checks; local retained bytes and unrelated access unaffected. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

### M12C — Enable rights-aware derivation and first-class handover

> **Requires:** M12A/B applicable; actual recipient rights/source and approved scope. **Contracts:** D02,D04,D12,D30.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D04 / S4-AC-04 / T-04 / R-04; D12 / S4-AC-12 / T-12 / R-12; D30 / S4-AC-30 / T-30 / R-30.
> **Deliverable:** Recipient-owned ordinary derived identity/version history and evidence of operational handoff.

- [ ] Define origin/lineage visibility and authorized source/license/consent, derive into client's own namespace ordinary package, no client edits canonical release history or auto sync to agency/other client.
- [ ] Verify agency and both clients can independently publish 1.0.1 under their own distinct identities (only authorized test publication), exact graphs and inaccessible lineage redaction; artifact-only recipient cannot be promised source/change right.
- [ ] Implement/verify scoped handover flow/record: exact grant/graph, recipient config/keys/permissions, source/license/maintenance and actual install/run proof using their own approved environment, clearly optional rights transfer separate.
- [ ] Test revoke/lapse before acquisition and inaccessible private deps; no cross-client leakage, no incoming source copy, preserve normal lifecycle and local bytes. Record outcome and maintenance, actual customer learning not invented.
- [ ] Owner approval for any real share or release; further true ownership transfer or org abstraction separate evidence.

**M12C exit:** If activated, required evidence: authorized source/right derivation to new client-owned package, independent same version numbers for agency and two clients, scoped provenance and verified recipient handover with own configuration/credentials. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

## Milestone 13: Advanced import and migration (M13)

**Classification:** Dormant — qualified additional source/complexity.  
**What we are doing:** Help someone bring harder existing capabilities or an entire workflow in incrementally when simple import is not enough.  
**When:** M6 existing supported paths fail actual need; approved source/data rights and cost; real native local paths.  
**Founder check — what finished looks like:** An approved additional importer or assisted project analysis produces ordinary usable packages, with honest unsupported/loss report.  
**Scope note:** Not all frameworks/kinds, no mandatory model or rewrite.

### M13A — Qualify specific source format and plan

> **Requires:** Candidate gate, M6A–E actual tested scope. **Contracts:** D19–21,D25,D31.
> **Binding references:** D19 / S4-AC-19 / T-19 / R-19; D20 / S4-AC-20 / T-20 / R-20; D21 / S4-AC-21 / T-21 / R-21; D25 / S4-AC-25 / T-25 / R-25; D31 / S4-AC-31 / T-31 / R-31.
> **Deliverable:** Small reviewed candidate with source selection, difficulty and actual expected outcome.

- [ ] Classify Level 1/2 unavailable extension vs Level 3 project analysis vs Level 4 framework migration; prove actual barrier and alternatives, selected capability boundaries, rights/private data/provider budget.
- [ ] Choose specific source/kind(s), native target/standard, input contract/dependencies, placement/source preservation and preflight loss/unknown; optional inference only approved and manual/external/Developer equivalents.
- [ ] For Vector consider native chunk/embed or validating supplied chunks/vectors with model/dimension/metric/version; Profile/Context explicit inputs; Memory/Loop semantics and actual data separate, no universal conversion.
- [ ] Write companion bounded implementation/test and actual approval, not entire repo auto-conversion.

**M13A exit:** If activated, required evidence: qualified source/selected capability, Level 3/4 boundary and expected native output with actual data/LLM cost/rights decision, supported vs unknown mapping and owner-approved companion. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

### M13B — Implement only selected importer and prove native output

> **Requires:** M13A approved scope; relevant S3 local/runtime/standard. **Contracts:** D19–21,D25,D31.
> **Binding references:** D19 / S4-AC-19 / T-19 / R-19; D20 / S4-AC-20 / T-20 / R-20; D21 / S4-AC-21 / T-21 / R-21; D25 / S4-AC-25 / T-25 / R-25; D31 / S4-AC-31 / T-31 / R-31.
> **Deliverable:** Selected incremental ordinary artifact and real proof/limitations.

- [ ] Extend shared plan/input/apply/report, preserve path safety/license/source truth, no unknown code analysis execution or wholesale refactor. Reuse native manifest/dependency/authoring; distinguish deterministic steps and explicitly approved cost/data inference.
- [ ] Test exact selected source fixtures incl missing/ambiguous/unsupported semantics, private/unsafe content and decline, human/programmatic equivalent, model/provider failure if used.
- [ ] Verify actual native lint/package/resolve/install/execute or compatible bridge and maintenance, report loss/unverified real runtime not equivalent by format; no automatic publish.
- [ ] Return qualified owner outcome, actual cost/permissions and limits, S5 opportunity learning; defer other sources.

**M13B exit:** If activated, required evidence: approved source-specific plan and generated ordinary artifact, native validation/installation/use proof and explicit unsupported/partial paths; no universal conversion claim. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

## Milestone 14: Maintainer claim-and-publish (M14)

**Classification:** Dormant — willing maintainer with specific last-mile friction.  
**What we are doing:** Let a willing maintainer review an already prepared non-public artifact, select their namespace, and publish without requiring CLI setup in the very first step.  
**When:** Actual consented high-touch import/PR proof and observed remaining friction; M6 and native public/private publisher contracts.  
**Founder check — what finished looks like:** A genuinely authorized maintainer can review exact artifact, claim their own namespace and deliberately publish; can maintain future versions normally.  
**Scope note:** No automatic publication, identity/namespace claim by link alone or bypass normal validation.

### M14A — Design pending artifact and consent flow

> **Requires:** Candidate gate; M6D/E, S5 maintainer opportunity. **Contracts:** D04,D12,D21,D32.
> **Binding references:** D04 / S4-AC-04 / T-04 / R-04; D12 / S4-AC-12 / T-12 / R-12; D21 / S4-AC-21 / T-21 / R-21; D32 / S4-AC-32 / T-32 / R-32.
> **Deliverable:** Approved exact pending/private artifact lifecycle and real namespace/authority review.

- [ ] Validate genuine willing maintainer and appropriate rights, last-mile friction and current alternative, choose smallest signup/namespace selection/review path without immediate CLI.
- [ ] Define pending artifact integrity/version/preview/license/attribution, invite identity/account/namespace authority, roles/entitlement, expiry/revoke/replay/decline/conflict, non-public visibility and explicit final publish.
- [ ] Use native validation/scanning/signature/ordinary publish semantics as authority; do not mint ownership or implicit consent, private artifact access scoped. Owner approves UI/backend companion/security checks.

**M14A exit:** If activated, required evidence: reviewed pending privately held exact artifact/identity/rights, recipient verification/invite expiry/decline and explicit namespace/visibility/version and native publish authorization design. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

### M14B — Implement and prove approved claim flow

> **Requires:** M14A approved scope; actual native Registry/publish. **Contracts:** D04,D12,D32.
> **Binding references:** D04 / S4-AC-04 / T-04 / R-04; D12 / S4-AC-12 / T-12 / R-12; D32 / S4-AC-32 / T-32 / R-32.
> **Deliverable:** Verified invited maintainer controlled exact artifact and ordinary release.

- [ ] Implement selected pending state/invite/review/claim/explicit publish flow with native validation/authorization, no public exposure or sign-up auto-publish, safe failure/retry.
- [ ] Test wrong identity/namespace/expired/replay/revoke/decline/conflict, invalid artifact/private dependency, review mismatch, no upload on signup; authorized exact receipt and future ordinary CLI lifecycle if explicitly approved.
- [ ] Verify actual rights/provenance, status/audit and no privacy leak; record real maintainer outcome/unknown and cost/effort, no mandatory external contribution or automated outreach.

**M14B exit:** If activated, required evidence: real authorized exact review-and-claim flow with native validation/receipt, no publish before consent, wrong-recipient/expired/replayed/declined rejection and ordinary future maintenance. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

## Milestone 15: Expanded external-host integration management (M15)

**Classification:** Dormant — proven setup/management barrier.  
**What we are doing:** Make it easier to connect/manage AgentPM in other hosts or repeatedly manage persistent host references when manual/bundle setup is not enough.  
**When:** Actual repeated setup/update/rollout friction after M4/M5 or qualified new host.  
**Founder check — what finished looks like:** Supported native host manager/adapter previews changes, respects scope, and can update/remove only its own configuration.  
**Scope note:** Do not make initial M4 setup or both M5 Skill modes dormant; no all-host matrix.

### M15A — Qualify target and management operation

> **Requires:** Candidate gate; M4C/M5C real proof. **Contracts:** D10–11,D15,D25,D33.
> **Binding references:** D10 / S4-AC-10 / T-10 / R-10; D11 / S4-AC-11 / T-11 / R-11; D15 / S4-AC-15 / T-15 / R-15; D25 / S4-AC-25 / T-25 / R-25; D33 / S4-AC-33 / T-33 / R-33.
> **Deliverable:** Approved smallest host automation or new supported target.

- [ ] Collect actual repeated friction, host version/layout/config/access/Skill/transport support, manual/bundle alternatives and required identity/ownership. Decide user/project/organization scope.
- [ ] Specify preview/consent, merge/ownership/status, JSON and actual safe update/removal/rollback/error, version and credential strategy; illustrative connect/disconnect names not fixed.
- [ ] Review with Zack actual effort/trust and current contract; approve only targeted operation, no auto install/plugin all hosts.

**M15A exit:** If activated, required evidence: qualified host/version/workspace/config management need, actual compatible operation/ownership and safe commit/recovery/removal scope with approved plan. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

### M15B — Deliver compatible scoped host lifecycle

> **Requires:** M15A approved scope. **Contracts:** D11,D15,D25,D33.
> **Binding references:** D11 / S4-AC-11 / T-11 / R-11; D15 / S4-AC-15 / T-15 / R-15; D25 / S4-AC-25 / T-25 / R-25; D33 / S4-AC-33 / T-33 / R-33.
> **Deliverable:** Actual host connection/projection and recovery without collateral writes.

- [ ] Implement chosen native adapter/operation on shared contract, exact supported host, opt-in scope, detect existing entries/versions, preview and safe merge, owned metadata; do not copy secrets or write unrelated globals.
- [ ] Test fresh/pre-existing/config conflict/unsupported host, decline, idempotent reconnect, version update and rollback/disconnect only owned entries, permission/credential errors, actual connection/use.
- [ ] Document actual unsupported versions, proof/setup time and maintenance; track S5 outcome, no claims other hosts supported.

**M15B exit:** If activated, required evidence: verified real target connection/projection lifecycle with preview, limited config diff, failed/declined and idempotent retry/cleanup, unrelated user configuration retained. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

## Milestone 16: Additional interoperability and ecosystem participation (M16)

**Classification:** Dormant — distinct qualified role/partner/format.  
**What we are doing:** Show a second meaningfully different interoperability use, or support an independent ecosystem builder.  
**When:** Qualified distinct useful need after real M7/M9, not just another similar coding agent.  
**Founder check — what finished looks like:** A real visualization/docs/authoring/Runner or other verified bridge/export with clear scope and meaningful outcome.  
**Scope note:** No universal exporter/plugin/runtime or framework-specific SDK sprawl.

### M16A — Qualify distinct ecosystem need and contract

> **Requires:** Candidate gate; M7/M9, actual standard/reader availability. **Contracts:** D02,D22,D25–27,D34.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D22 / S4-AC-22 / T-22 / R-22; D25 / S4-AC-25 / T-25 / R-25; D26 / S4-AC-26 / T-26 / R-26; D27 / S4-AC-27 / T-27 / R-27;
> D34 / S4-AC-34 / T-34 / R-34.
> **Deliverable:** Role-specific proposal with actual partner/user need and maintenance expectation.

- [ ] Select distinct candidate profile, actual use/job and source permissions, alternatives, native reader vs bridge vs independent export/actual Runner, supported APDS/target and required fidelity.
- [ ] Define report/fixture/actual verify and scope of external independent code/AgentPM backend authority; no overclaim partnership, conformance or mandatory external distribution through AgentPM.
- [ ] Decide whether existing SDK/CLI/contract sufficient; only justify new bounded external operation protocol if real missing seam. Review risk, output/network/secret boundaries and cost; owner approval.

**M16A exit:** If activated, required evidence: qualified distinct ecosystem role and partner/problem evidence, selected contract/source-version/target and intended role-level compatibility proof with approved scope. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

### M16B — Prove the approved independent integration

> **Requires:** M16A explicit scope; actual supported target/readers. **Contracts:** D02,D22,D25–27,D34.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D22 / S4-AC-22 / T-22 / R-22; D25 / S4-AC-25 / T-25 / R-25; D26 / S4-AC-26 / T-26 / R-26; D27 / S4-AC-27 / T-27 / R-27;
> D34 / S4-AC-34 / T-34 / R-34.
> **Deliverable:** Actual useful role-specific output/bridge and truthful report.

- [ ] Implement only justified native example/seam or collaboration using shared lifecycle and describe/analyze/generate/report/verify, human/JSON, origin/unknown/loss/essential refusal.
- [ ] Test real target/version/fixture, unauthorized input/output/secret/invalid contract/failed verify and correct artifact identity; do not install external code automatically or claim sandbox.
- [ ] Verify target useful result, support/maintenance and scope proof with real role, optional badge via review not automatic endorsement; record actual relationship/unknown and S5 feedback.
- [ ] Route future standards and other pilots only on evidence, no generic plugin loader/new kind.

**M16B exit:** If activated, required evidence: actual independent role-supported input/output or execution evidence as appropriate, versioned compatibility/report and verified directory/badge status distinct from partnership. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

## Milestone 17: Expanded discovery and recommendations (M17)

**Classification:** Dormant — demonstrated relevance or education gap.  
**What we are doing:** Help users find complementary packages, capability metadata or relevant educational scenarios when initial discovery proves insufficient.  
**When:** Actual D03 benchmark or qualified unmet need; M2/M3 evaluated baseline.  
**Founder check — what finished looks like:** Measured improvement to shared authorized discovery without forcing more recommendations.  
**Scope note:** No universal graph/recommender or mandatory capability fields/new APDS.

### M17A — Select justified expanded evidence or result type

> **Requires:** Candidate gate; M1B/M3 results, M9/M10 actual records. **Contracts:** D03–08,D26,D28,D35.
> **Binding references:** D03 / S4-AC-03 / T-03 / R-03; D04 / S4-AC-04 / T-04 / R-04; D05 / S4-AC-05 / T-05 / R-05; D06 / S4-AC-06 / T-06 / R-06; D07 / S4-AC-07 / T-07 / R-07;
> D08 / S4-AC-08 / T-08 / R-08; D26 / S4-AC-26 / T-26 / R-26; D28 / S4-AC-28 / T-28 / R-28; D35 / S4-AC-35 / T-35 / R-35.
> **Deliverable:** Specific evidence gap and reviewed smaller improvement, not a second search engine.

- [ ] Analyze real false negatives/positives, missing descriptive data, relation/educational need or integration discoverability; compare better initial docs/lexical/manual routes and author burden.
- [ ] Specify optional capability metadata or supported relation/composition/evidence/result type, exact version/auth/index policy and UI/host representation; educational scenario and integration edges distinct from package.
- [ ] Agree benchmark additions and held-out comparison, privacy and cost, owner decision; any authored APDS change via proper S3/future standards owner, never mandatory unapproved schema.

**M17A exit:** If activated, required evidence: judged search or education gap, approved proposed result/evidence type, baseline and privacy-aware comparative evaluation plan, not an automatic metadata requirement. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

### M17B — Implement and verify approved discovery improvement

> **Requires:** M17A approved scope. **Contracts:** D03–08,D26,D28,D35.
> **Binding references:** D03 / S4-AC-03 / T-03 / R-03; D04 / S4-AC-04 / T-04 / R-04; D05 / S4-AC-05 / T-05 / R-05; D06 / S4-AC-06 / T-06 / R-06; D07 / S4-AC-07 / T-07 / R-07;
> D08 / S4-AC-08 / T-08 / R-08; D26 / S4-AC-26 / T-26 / R-26; D28 / S4-AC-28 / T-28 / R-28; D35 / S4-AC-35 / T-35 / R-35.
> **Deliverable:** Useful measured addition, safe fallback and permission-aware result.

- [ ] Extend shared canonical search/document/index/projections, optional metadata backward compatible, scoped relations or distinct educational result with real proof links/status; no forced server action.
- [ ] Test old/new corpus and no-fit, exact filters/private permission/revocation/leak/fallback, payload/cost and human/agent confusion; maintain actual index rebuild/version identity.
- [ ] Document measured outcome/limitations and disposition; actual evidence tied to S5 learning, no adoption inference or automated publishing.

**M17B exit:** If activated, required evidence: matched baseline/held-out improvement or tested approved alternative, authorization and fallback/abstention tests and actual supported typed result/report boundaries. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

## Milestone 18: Expanded runtime trust and isolation (M18)

**Classification:** Dormant — qualified trust or control blocker.  
**What we are doing:** Provide a justified stronger local execution boundary when existing trust controls are not enough for a real user need.  
**When:** Actual accepted M2C findings or qualified blocker beyond obligated fixes.  
**Founder check — what finished looks like:** Supported target-specific mitigation with demonstrated refusal when mandatory protections cannot be enforced.  
**Scope note:** No broad arbitrary-code safety claim or generic sandbox commitment.

### M18A — Qualify mitigation and supported environment

> **Requires:** Candidate gate; S3 M1F/M2C and M1C actual trust/authorization. **Contracts:** D04,D14,D17–18,D29,D36.
> **Binding references:** D04 / S4-AC-04 / T-04 / R-04; D14 / S4-AC-14 / T-14 / R-14; D17 / S4-AC-17 / T-17 / R-17; D18 / S4-AC-18 / T-18 / R-18; D29 / S4-AC-29 / T-29 / R-29;
> D36 / S4-AC-36 / T-36 / R-36.
> **Deliverable:** Threat/control feasibility plan and explicit scope.

- [ ] Identify actual unauthorized data/process/network/files/credential/approval threat and affected targets, existing controls, alternatives; obligated native defects fixed regardless of candidate.
- [ ] Evaluate actual feasible control and compatibility/cost/permission on selected OS/runtime; distinguish mandatory deny vs optional, fail closed if required unavailable, no blanket confinement claim.
- [ ] Review fixture/negative test and deployment/trust messaging risks with Zack, approve specific mitigation or defer; cloud tenant isolation separate.

**M18A exit:** If activated, required evidence: qualified concrete threat/blocker and environment, required vs optional control, native owner, actual compatibility and scoped test/approval decision. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

### M18B — Implement/verify approved stronger boundary

> **Requires:** M18A approved target and native owner. **Contracts:** D14,D17–18,D29,D36.
> **Binding references:** D14 / S4-AC-14 / T-14 / R-14; D17 / S4-AC-17 / T-17 / R-17; D18 / S4-AC-18 / T-18 / R-18; D29 / S4-AC-29 / T-29 / R-29; D36 / S4-AC-36 / T-36 / R-36.
> **Deliverable:** Actual supported control and tested limits, not a new security badge.

- [ ] Implement only approved native mitigation, no bypass or implicit weakening; preserve old authorized workflows and documented unsupported targets.
- [ ] Test actual target/process/workspace against safe controlled negative permission/resource/egress cases and required-protection unavailable refusal, regression of native execution and trace; no unsafe test targeting others.
- [ ] Record exact tested protections/limits and false claims to avoid; update verified trust guidance and S5 evidence, no other target implication.

**M18B exit:** If activated, required evidence: real target negative boundary/control tests and useful native execution, required unavailable protection refusal, no generic sandbox claim; limitations listed by environment. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

## Milestone 19: Managed Tool execution / private paid MCP (M19)

**Classification:** Dormant — qualified willingness and managed execution feasibility.  
**What we are doing:** Let paying users compose Tools into a remote private authenticated MCP endpoint without operating a local server, including agency client access.  
**When:** Real demand/paying job, feasibility/security/cost/provider decision and explicitly scoped approval; D04 and M12 only where shared Tools in approved scope; S5 billing remains independent.  
**Founder check — what finished looks like:** Consumer chooses compatible Tools, AgentPM makes deployment ready, endpoint authorizes intended callers, ordinary CLI executes exact packages in suitable environments.  
**Scope note:** Internal first-party feasibility is not intended customer catalog restriction; no public arbitrary execution or provider/pricing/production commitment.

### M19A — Qualify real use and product / paid entitlement boundaries

> **Requires:** Candidate gate; M1C, D29 actual trust, S5 research/billing owner. **Contracts:** D01,D04,D30,D37.
> **Binding references:** D01 / S4-AC-01 / T-01 / R-01; D04 / S4-AC-04 / T-04 / R-04; D30 / S4-AC-30 / T-30 / R-30; D37 / S4-AC-37 / T-37 / R-37.
> **Deliverable:** Reviewed small paid private use/agency case with actual demand and cost/security questions.

- [ ] Compare local CLI/serve, user-hosted MCP and managed convenience; qualify actual paid user/agency job, composition of Tools, desired sharing/access and acceptable requirements/cost/latency; no inferred pay willingness.
- [ ] Define logical deployment owner and authorized consumers, private authenticated initially, exact package assets/Team grant scope where applicable, endpoint auth distinct from install/publish and client access; desired AgentPM subdomain subject to actual feasibility.
- [ ] Select internal first-party capped feasibility scope (not eventual catalog restriction), eligibility progression for approved compatible third-party/authorized private/shared Tools, actual no-downtime/idle goals not promises. Public/customer cloud separate.
- [ ] Document architectural/security/operating and business constraints, actual provider options and cost risks, dependency owner; review with Zack before any deployment/spend, no billing migration expansion.

**M19A exit:** If activated, required evidence: qualified paid private deployment need and approved feasibility scope, actual eligible release/agency/client entitlement model, alternatives/cost/readiness and separate pilot approval gate. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

### M19B — Design target-aware native execution and tenant security

> **Requires:** M19A approved feasibility scope; actual native runtime/CLI package graph. **Contracts:** D02,D04,D30,D37.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D04 / S4-AC-04 / T-04 / R-04; D30 / S4-AC-30 / T-30 / R-30; D37 / S4-AC-37 / T-37 / R-37.
> **Deliverable:** Reviewable deployment design for logical server and independently compatible Tool environments.

- [ ] Audit actual release target variants OS/arch/ABI/runtime/deps and separate Tool invocation contract; plan per-Tool placement in compatible isolated workspace/container/environment, group only where safe, never imply shared state/files/credentials across independent contexts.
- [ ] Use ordinary CLI Manager/Runner/serve execution and exact pinned graph/revision, not expose local server directly or build another resolver. Define actual allowed targets/reject unsupported, deploy readiness AgentPM verifies, review user requirements and lifecycle/rollback/teardown.
- [ ] Threat model untrusted Tool/build/code/egress/metadata/SSRF/filesystem/process/tenant secret/data and credential misuse, scope deployment-owned secret storage and per-Tool need, endpoint auth/headers or OAuth actual support, quotas/concurrency/cancel/timeouts/storage/network/log redaction and incident controls.
- [ ] Define entitlement/share access on acquisition and future endpoint/run/revocation, separate owner/client credentials, cache/data retention/deletion, audit/monitoring and error readiness; no cross-tenant leakage.
- [ ] Compare container on-demand/provider availability/cold-start and actual cost build/idle/runtime/egress/support/metering, rate and cap. Approve actual feasibility environment/budget and negative tests; no general hosting guarantee.

**M19B exit:** If activated, required evidence: reviewed logical server and per-Tool environment mapping, target/runtime/graph constraints, isolation/secrets/auth/quotas/retention and cost/stop controls with native CLI owner, no service launch. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

### M19C — Run a capped first-party feasibility experiment

> **Requires:** M19B architecture/security/cost and explicit spending approval; controlled targets/data. **Contracts:** D02,D04,D37.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D04 / S4-AC-04 / T-04 / R-04; D37 / S4-AC-37 / T-37 / R-37.
> **Deliverable:** Actual mixed compatible Tool collections execute through native CLI under tested bounded conditions.

- [ ] Use controlled first-party allowed exact release(s) with different compatible targets/env/deps where feasible, native install/execution, deployment-owned fixture credential and private endpoint in approved environment only. Do not admit customer arbitrary code/data.
- [ ] Verify AgentPM-owned readiness, actual logical Tool list/inputs/results, proper per-Tool environment selection and unsupported target refusal, no implied shared filesystem, stale version or cross-deployment secret/state.
- [ ] Test unauthorized caller/client/revoked/grant/entitlement control as scoped, resource/time/concurrency/deny/failed readiness/startup/retry/cancel, actual scoped isolation and egress/secret negative cases, no leakage in logs.
- [ ] Measure actual cold-start/runtime/idle/build/store/network/cost and quota/teardown behavior incl failures, cleanup/retention and observed limitations. Record actual provider/version tests, not promise all arches or production readiness.
- [ ] Review outcome and further security requirements with Zack/Claude; first-party proof alone does not approve any real arbitrary Tool endpoint or pricing.

**M19C exit:** If activated, required evidence: capped controlled first-party native invocation across selected environment(s), endpoint/auth/tenant/secret/resource/failure/teardown evidence and measured cost; no production assurance or arbitrary code eligibility. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

### M19D — Only if separately approved, prove eligible customer-composed private pilot

> **Requires:** M19C actual proof, separately scoped product security/tenant/provider/billing/entitlement/usage and owner approval; M12 if sharing. **Contracts:** D04,D30,D37.
> **Binding references:** D04 / S4-AC-04 / T-04 / R-04; D30 / S4-AC-30 / T-30 / R-30; D37 / S4-AC-37 / T-37 / R-37.
> **Deliverable:** Approved narrow paid private pilot uses eligible authorized user-selected Tools and actual client access.

- [ ] Define actual supported eligibility/targets and controlled compatible third-party/private/shared releases, review licenses/rights and all graph current permissions; not first-party-only product scope or every target automatically.
- [ ] Implement minimal UI selection/composition/deployment revision/readiness/auth/control and supported endpoint naming, deployment-owned secrets and explicit role/client access, independent environment placement. Verify native CLI is execution authority.
- [ ] Test real approved user composition and agency-client private authorization, eligible client composing authorized shared Tools (if M12 active), no cross-tenant data/credential use, revoked access/new acquisitions and explicit rollout/rollback/deletion; actual unsupported releases/failure.
- [ ] Implement only separately approved payment/usage/limits contract if necessary using actual billing authority, idempotent metering and cost controls; no price change or billing migration disruption implied.
- [ ] Record operational, security and commercial evidence/limits and independently reviewed pilot acceptance; any wider Catalog/public launch or customer-owned cloud separate.

**M19D exit:** If activated, required evidence: separately approved consumer-composed private pilot including eligible authorized Tool supply, actual exact version/target/Team access and isolation/credential/billing/usage readiness, verified suspension/teardown, scope and residual risks. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

## Milestone 20: Managed complete Agent execution (M20)

**Classification:** Dormant — separate complete remote Agent need.  
**What we are doing:** Explore executing a complete specialized Agent remotely without operating Harness locally.  
**When:** Separate qualified paid use and security/cost scope; actual native Harness/readiness; M19 lessons if available, not automatic dependence/activation.  
**Founder check — what finished looks like:** Authorized bounded complete Agent run with exact composition, model/provider/approval/trace and cost isolation remotely.  
**Scope note:** Not an arbitrary public Agent host or mandatory extension of managed MCP.

### M20A — Qualify independent remote Agent use and semantics

> **Requires:** Candidate gate; M5E/F actual supported Run contracts, M19 learnings if relevant. **Contracts:** D02,D04,D17,D38.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D04 / S4-AC-04 / T-04 / R-04; D17 / S4-AC-17 / T-17 / R-17; D38 / S4-AC-38 / T-38 / R-38.
> **Deliverable:** Separate reviewed complete-Agent remote feasibility plan.

- [ ] Qualify actual customer/job need vs local delegation/self-operated route, scope supported input/result/config/credentials/model/provider/cost, session/run/phase/memory/knowledge/approval semantics and data/persistence/retention.
- [ ] Reuse native Manager/Runner/Harness and appropriate target placement, distinguish Tool-only MCP vs entire Agent, endpoint transport not prematurely coupled; threat/cost/tenant/resource/caller rights and entitlements.
- [ ] Specify actual provider/interaction/approval and refusal if human gate unavailable, trace/error/cancel/budget, tenant data and deployment-owned secrets, paid/private eligibility. Separate customer-cloud/public/publisher fees.
- [ ] Owner approves separate feasibility and scoped test/budget; no code or launch based only on M19 success.

**M20A exit:** If activated, required evidence: qualified distinct whole-Agent paid/operational use, native Harness model/context/Memory/approvals/result semantics, supported target and cost/tenant scope with approved companion. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

### M20B — Prove scoped native remote complete Agent run

> **Requires:** M20A explicit approved experiment; specific native prerequisites/isolation. **Contracts:** D02,D04,D17,D38.
> **Binding references:** D02 / S4-AC-02 / T-02 / R-02; D04 / S4-AC-04 / T-04 / R-04; D17 / S4-AC-17 / T-17 / R-17; D38 / S4-AC-38 / T-38 / R-38.
> **Deliverable:** Verified real representative remote native Run or evidenced rejected feasibility.

- [ ] Run approved exact ordinary Agent composition with actual configured model/provider/job input, scoped authorized data/tenant/workspace/backend and native trace/output; no rebuilt loop or hidden shared state.
- [ ] Verify terminal/failed/cancel/timeout/approval-required, revocation/entitlement and credentials/isolation/Resource limits/retention, actual per-Tool target placement as relevant, cost/cold start and teardown.
- [ ] Record actual useful result, measured cost and security boundary caveats, unverified cases; compare realistic local alternative; no production claim or automatic paid expanded product.
- [ ] Zack decides defer/alternative/next approved scope, independent review; wider customer cloud, public and billing decisions separate.

**M20B exit:** If activated, required evidence: actual native remote complete Run in approved scoped environment with terminal/partial/approval/cancel/secret isolation and measured resources/cost; no public service or universal Agent hosting claim. Apply the common slice review gate and actual scoped approval; otherwise retain unchecked with disposition.

## Approved cross-stage amendments (coordination reference, not Stage 4 implementation)

Zack approved and merged the targeted coordination of both planning sets on feature/marketing-learning (#156 and #157); map below preserves the agreed scope of those amendments. Before affected implementation verify current approved planning and native source/release revisions and exact D/AC/T/R/help/records, not a stale historical snapshot. Preserve S3's 101 existing slice IDs (sub-splits under parents), S5 accepted M2C, current completed task boxes, gates, accepted M1 records/release requirements and scope; add later handoff links rather than retroactively reaccept. One implementation per shared service. Amend applicable test/review and actual AC definitions only when scope/contract affected; shared portfolio prompts synchronize the three guides, not create additional independent gates.

| Stage 3 decision targets | Agreed amendment direction |
| --- | --- |
| D01 | Settled S4 portfolio, actual sub-slice and release ownership/activation. |
| D02/D03 | Adoption/import/interop and genuine job/proof/scenario links reuse M1B/C. |
| D04 | Approved journey/readiness/outcome coverage/gaps and M1E purpose authority. |
| D05/D06 | Native identity and execution trust reused; actual private graph authorization audit/routes, separate managed isolation. |
| D09/D10/D14–16 | Native configuration/readiness/machine results/approval/cancel for external delegation, no new Runner. |
| D18/D20 | Review actual authored needs before candidate/freeze, no speculative standard expansion. |
| D21/D22 | Import native local lifecycle and Template configuration, no automatic external provisioning. |
| D23/D24 | Existing MCP trust + strict GitHub flagship gate before official M8. |
| D25/D26 | Shared canonical discovery/API/docs, actual current-standard B/D split feasibility; retain multi-standard prerequisites. |
| D28/D29 | Ordinary lifecycle Tools and shared authoring/learning Skills/bootstrap accessible without CLI. |
| D32/D33 | Developer optional delegation, guarded publishable moments/no-result, progressive native readiness. |
| D34/D35 | Actual proof/interop handoffs and finite stage closure. |

S3 upcoming tasks map: M2A–C exact identity/trust/native private dep fix owner as appropriate; M3E–G readiness/machine; M6A/M7 actual authored probes; M8A–F local import reuse; M9A/B trust/runtime; M10F explicit new official Template gate; M11A–D and reviewed B-1/2 D-1/2 split, applicable M11C; M11E/F shared contract consumers; M14A–D shared ordinary guidance and bootstrap; M16B–F/M17C setup/education/consumption/publish/no-result; M18A measurement gaps including G3, M18C actual proof catalog; M19B/C interoperability and operations evidence. Many clarify dependencies not add new mandatory S3 work. M19B consolidation not all-S4 prerequisite. Preserve freeze/reader gate. Align applicable tests/review/acceptance and change control.

| Stage 5 decision targets | Agreed amendment direction |
| --- | --- |
| D01 | Settled S4 core/candidates/bands/actual deps/deadlines and owner choices. |
| D06/D07 | Recurring OSS/interop/adoption/scenario/trust/hosting research themes via existing mission model. |
| D11–13 | Qualified work refers to S4 core/candidate, actual gap/alternatives/prereqs/decision/revisit. |
| D16/D17 | Scenario comprehension, reuse/abstention and external adoption actual learning. |
| D18 | Maintainer import/PR and explicit rights/consent, potential claim-and-publish, badge distinct from Founding Publisher. |
| D21 | Replace preliminary broad copy/transfer wording with exact immutable release grants active Team-to-Team, independent graph access, derivation/lineage and multi-client handover; no automatic future release/transfer. |
| D22 | Distinct ecosystem roles, integration badge submission + verified approval, not just Runners/automatic endorsement. |
| D23/D24 | Early consistent scenarios (side-by-side GIF/static), broad audiences, actual proof, trust/founder transparency and incremental site/message. |
| D25 | First-class MCP + Skill distribution, publicly useful before CLI, native consumption and optional Developer/contribution. |
| D26/D27 | Approved search journeys/zero/unknown, composition/capability hypotheses, privacy/coverage. |
| D28/D29 | Evidence-based comparative S4 dogfood/adoption experiments, actual outcomes and counterevidence. |
| D30 | Mandatory billing continuity unchanged; provider suitability for possible future usage and Team sharing eligibility design awareness only. |
| D31 | Finite closure, ongoing qualification/useful response, no dormant dependency. |

S5 upcoming tasks map: M3A/B future provider/entitlement awareness only; M4A/M5 actual work routing links; M6C recurring allowed missions; M9A/B scenario/interview; M10A–C actual demand/zero/supply routing; M11A maintainer PR/fast-track hypothesis; M12A–C agency/organization/mobility and managed endpoint demand/urgent choice; M13A/B ecosystem/directory/badge/distinct pilot; M14A–D early creative proof/scenario and distribution; M15A/B first-class external MCP+Skill and independent capability-routing hypothesis; M16A–D approved coverage/trace/outcomes/gaps; M17A–C actual dogfood; M18C handoff. Preserve two approval gates, real source/rights/cost/permissions, no automatic outreach/collection/publication. Actual B1 operating loop remains key strategic priority, not technical launch prerequisite to R1. S5 M3A–D independent deadline lane. Mapped T/R and owner guide are updated; do not reopen accepted M2C merely to link these files.

### Stage 5 mission / learning seeds (configuration of existing system, not new subsystems)

Ongoing OSS opportunities: selected reusable functions/Skills, maintainer-controlled publication, recurring barriers and consented PR/proof. External agents: ordinary development work, relevant discovery/abstention/repeated rebuilding, specialized independent model delegation, actual setup/trust/privacy and provider costs. MCP Templates: repeated job across broader business, enterprise, startups, research and technical users, creative combinations and actual new-component gap after flagship gate. Organization: agency multi-client private access, exact updates, rights-aware derivation, real operational handoff and vendor-independent source. Ecosystem: visualization/docs/authoring/inspection/Runner and maintainer affinity, actual independent integration and badge. Managed: concrete paid private remote Tool use, agency clients, need for separate hosted Agent and actual alternatives; no cloud cost to research. Scenario studies: independently understandable before/after, broad audience comprehension and choice, trust/security/cost and no-result. Reuse missions/evidence/two gates, configure recurring research when M6C ready; manual safe approach first. Actual qualification record links relevant ID and approved owner or deferral, no automatic feature/tracking.

**Planning artifact handoff:** these four files are the approved Stage 4 plan in specs/2026-12-31-interoperability; companion amendments merged on feature/marketing-learning. Use the combined Stage 3–4–5 sequencing companion as a navigation/decision aid, not a new dependency authority. The final alignment is planning only; M1A and all implementation still await their actual selection, evidence and review. Actual source changes only in their authorized implementation PRs.
