# Tasks

Stage 4: Adoption, Migration & Interoperability Infrastructure. Companion [spec.md](spec.md) controls D01–38 and S4-AC-01–38; [test-plan.md](test-plan.md) T-01–38 and [review-checklist.md](review-checklist.md) R-01–38 mirror them. **Every D number in a slice implies the corresponding AC, T and R obligation.** Codex implements; Claude reviews independently; Zack accepts and authorizes actual releases. No planning-chat access required. All Stage 4 checkboxes start unchecked. **76 independently reviewable slices: 55 across the 11 core milestones, and 21 preliminary slices across the nine dormant candidates.** The 21 do not count toward core completion.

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

Current Stage 3/5 spec/tasks revisions fetched on main match the checkpoint. S3 M1A–G + early integration gate accepted (99 boxes); S5 M1A–D/A1/M2A–C/A2 (85 boxes). Later implementation unchecked at read. Refresh actual status before work. This guide is the Stage 4 view of the same G1–G7 shared guide; eventual targeted amendments synchronize the other two, not replace the dependency graph. Gates are decisions, not new technical prerequisites for unrelated work.

| Gate | Default next move and founder decision |
| --- | --- |
| G1 — start | Historical S3 M1A–C/S5 M1A–B fulfilled; preserve source/proof/inventory and initial real research evidence. |
| G2 — shared evidence | Historical M1D/E, S5 M1C/D/M2A and M1F/G trust/preflight; accepted M2B/C evidence and handoff. Do not reopen completed work just for S4. |
| G3 — measurement before exposure | Jan 2, 2027 or earlier affected exposure: S5 M16A / S3 M18A-1 exact GAP-01–03 coverage/owner/target band, privacy/retention/deletion and blind spot decision; keep GAP-08 unknown and later 04/07 review. Ask Zack for specific scope/actual verification or explicit not-collected, no reconstruction. No unrelated release/research block. S4 optional trace is not automatic event approval. |
| G4 — first operational / product bands | Finish current authorized work; Jan 4 owner selection S5 M3A mandatory billing (M3A–D separate deadline lane; verify provider-reported Mar 31, 2027 cutoff and lead time, preserve buffer). S3 Band 1A M2A/B/C, then 1B/1C and S5 B1 M4/M5 independent prerequisites; S5 M17A by B1 or earlier genuine reuse. S4 plan reviewed now; ask next actual slice, baseline/search/trust/scenarios may progress safely. Manual learning before B1/B2. |
| G5 — shared API and freeze seam | Review relevant S3 M2C/M11A and proposed B/D sub-split, S4 M1/M2/M3 public/eval, S4-R1 independently useful before 1.1/Developer/full hybrid. Revisit actual new authored needs before S3 M6A/M7/freeze; preserve actual reader/trust/authorization gates. Ask approve split and owner or alternative, not bypass. |
| G6 — flagship, local and real learning | S3 Bands 4A, 4B/4C/5 and actual later proof; S5 B2/C/D/E opportunities/research. Select real S4 import/interop/official Template after GitHub gate, directory edges, or qualified new blocker. Review useful release slices rather than all stages synchronized. |
| G7 — continuing portfolio | Weekly/biweekly or evidence/deadline/failed experiment/release, private handoff: evidence, revisions, current WIP, actual dependencies, cost/risk and next recommendation. Zack choose switch/continue/parallelize/defer/activate, preserve independent scope and actual completion. |

### S3 shared dependency seam — don't accidentally wait for all of 1.1

Currently M11A depends M1F/M2C; M11B depends M11A/M6D; M11C depends M11A; M11D B/C; M11E/F consume B/C/D. At M1D/M2A evaluate proposed M11B-1 public current-standard subset demonstrably independent of M6D (otherwise no bypass); B-2 full multi-standard after M6D, D-1 actual public endpoint/docs operating envelope, D-2 full envelope. Explicit approval/owner and affected S3 docs, preserve full parent gate and relevant trust/auth/M2C. Actual generic shared API implemented once in owning repo by assigned S3/S4 slice, M2 adoption-specific projections/ranking/namespace/trace are S4. Existing supported endpoints may suffice after actual verification. No separate service simply to meet early date. M4 bootstrap shares source with S3 M14 but compatible current-standard guidance can ship before full Developer. D04 transitive private gap core even if sharing never activated. S3 M8 local and M9 compatibility actual dependencies only; M10F/Band 5 done/tested/proven absolute gate for new *official* MCP integration build/publish, not research or directory listing existing edges. S3 1.1 ledger/freeze/reader gates and GitHub-before-Developer proof stay intact.

### Release bands — what becomes available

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
> **Deliverable:** A current-state delta record rather than redoing earlier audits.

- [ ] Check exact latest CLI/Registry/Web/SDK/examples/Intelligence revisions, relevant docs, CI/scripts and deployed/released versions/capability boundaries; preserve accepted S3 and S5 checkboxes.
- [ ] Inspect current search/index/inspect/namespace/docs routes, helper strictness, local Tool MCP/Harness, manifest/root/lock and SDK contracts, actual target/host support, Health and source/release trust evidence; list fact vs assumption and current gaps.
- [ ] Verify supported CLI help and existing test workflow; document baseline conditions and actual owners, supported standard/readers and relevant freeze risks; do not use private evidence on public docs.
- [ ] Identify source/contract discrepancies, next safe native owning slices, actual dependencies and release gates; revalidate private handoff if authorized, record unavailability.
- [ ] Review delta with Zack, link accepted S3/5 evidence and do not mark another stage's work complete.

**M1A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M1B — Build the relevance benchmark before changing search

> **Requires:** M1A. **Contracts:** D03,D05–08,D10.
> **Deliverable:** Reproducible judged discovery corpus, baseline and acceptance thresholds.

- [ ] Select representative real sanctioned inventory snapshot and versioned query/judgment cases with S3 dogfood and S5 qualified needs where possible; sanitize and label synthetic/real.
- [ ] Include identity/version/exact/typos, capability synonyms, all appropriate kinds, Agent/Skill direct dependencies and Tool-to-Agent discovery, complementary items, unknown constraints, absent/ambiguous/false-match jobs, private/denied and human filters/paging/sort.
- [ ] Record baseline current FTS/fuzzy actual rankings, payload, latency/cost, inspect usefulness and appropriate abstention/false positive examples; freeze corpus and hold-out set before tuning.
- [ ] Define evaluated rank/quality/no-fit and no-leak gates, representative agent journey trials (no integration, MCP-only, both) and resource budget; agree thresholds and measurement conditions with Zack, no numeric targets after tuning.
- [ ] Save actual commands, fixtures, reference judgments and results in appropriate repos/evidence; distinguish actual external outcomes from deterministic/proof observations.

**M1B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M1C — Audit namespace roles and every private dependency acquisition path

> **Requires:** M1A; S3 M1F/M2A–C appropriate native owner. **Contracts:** D02,D04,D29,D30.
> **Deliverable:** Audit of current authorization graph; any real bypass has a native fix/blocker disposition.

- [ ] Read namespace visibility/ownership/roles/plan/delete, PAT scopes, auth_optional routes, asset/direct download and resolver/lock/cache code; verify no-token/valid/invalid behavior, actual entitlement source and permit identity.
- [ ] Create controlled fixture graph with authorized root but inaccessible direct and transitive private deps, public deps, unrelated caller, revoked access; exercise actual supported normal/frozen/cached/download/offline new acquisition paths.
- [ ] Check failed attempt cannot report successful inconsistent active state/lock and leaks no private metadata; document native atomic behavior and legitimate existing local/offline bytes/no recall.
- [ ] If bypass found, reproduce and route to actual Registry/Manager/S3 owner, scope smallest fix with deterministic regressions, verify denial and old authorized paths; don't defer to M12. Preserve unresolved blocker to affected release explicitly, not accept unsafe result.
- [ ] Record role/ownership/entitlement findings (no new org entity), strict new discovery contract and cache/offline choices for approved implementation; no sharing mutation introduced.

**M1C exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M1D — Decide shared ownership, review gates and measurement

> **Requires:** M1A; approved S3 M1D/E and S5 M2B/C. **Contracts:** D01–04,D06,D25.
> **Deliverable:** One implementation owner map, contract reuse and actual measurement/deadline decisions.

- [ ] Reconcile accepted S3 WORK/MEASURE/PURPOSE, S5 qualification/proof and private records; name native repo/slice owner for search API, auth, local execution, Skill guidance, work routing and proof, one change once.
- [ ] Evaluate actual S3 M11A/B/C/D dependency seam; specify proposed B-1/2, D-1/2 and docs subset with actual trust/auth/M6D independence (if not independent keep prerequisite). Owner decision and affected S3 files required before split; no unchecked parent completion.
- [ ] Confirm G3 Jan 2/earlier exposure actual M16A/M18A-1 coverage, GAP-01–03, retention/deletion/unknown/GAP-08, later GAP-04/07; record approved event scope or not-collected decision; search trace purpose not automatic permission.
- [ ] Verify G4 Jan 4 billing continuity decision and actual provider schedule via S5, current WIP/capacity; preserve deadlines. Confirm private record/public summary location, owner scope, proof costs and approval process.
- [ ] Prepare targeted cross-stage amendment references below; do not implement duplicate backend or re-open accepted early gate.

**M1D exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M1E — Select first adoption paths and independently useful releases

> **Requires:** M1A/B/D; M1C relevant risks identified. **Contracts:** D01,D03,D09–12,D28–29.
> **Deliverable:** Founder-approved early R0/R1 scope and real user jobs.

- [ ] Summarize useful initial jobs across ordinary coding work and broader audiences; choose concrete current capability examples and relevant likely non-match cases, initial public supported MCP/Skill flow and explicit unsupported paths.
- [ ] Record smallest viable R1 public read-only scope/source version, expected proof, dependencies, permission/host/operating constraints and optional later R2 private/hybrid splits.
- [ ] Identify earliest evidence-based trust/scenario work from shipped S2 and actual S3 proof; coordinate with Stage 5 research/distribution without requiring app complete.
- [ ] Review baseline/benchmark/current contract and gate map with Zack; record M1 acceptance and unresolved blockers by affected slice, not claim everything fixed.

**M1E exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 2: Canonical discovery and inspection (M2)

**Classification:** Foundational.  
**What we are doing:** Make it easy for agents and humans to find and inspect the same actual packages.  
**When:** Public contract first; private and trace can follow independently.  
**Founder check — what finished looks like:** A real compact search result that lets an agent inspect exact Agent/Skill dependencies and choose a smaller capability; authorized namespace listing and safe empty/error behavior.  
**Scope note:** Registry is canonical; use S3 M11 owner and actual public subset, do not duplicate search backend.

### M2A — Agree and implement the shared public discovery/inspection boundary

> **Requires:** M1A/C relevant audit and M1D; S3 M11A and actual B-1/D-1 supported subset (or actual approved alternative); relevant M11C docs. **Contracts:** D02,D04,D05,D09.
> **Deliverable:** One supported current-standard public search/inspect API contract with safe auth/errors.

- [ ] Inspect actual endpoints/API, existing Explore and namespace service, public and private fields, S3 M11 owners; document minimal additive/current-contract path and exact compatible shape versus intentional revisions.
- [ ] Implement or consume authorized shared public discovery and exact package inspection (all relevant kinds), page/filter/sort, bounded query/payload, version/standard and link semantics, clear missing/unsupported/error handling.
- [ ] New discovery path rejects explicitly invalid supplied token; no leak via denied/absent behavior or service credentials, preserve anonymous and unrelated old auth semantics; use controlled tests.
- [ ] Coordinate actual docs/current-standard read surface and rate/operating requirements with M11C/D; no private access promised until M2C. Avoid redundant API or unreviewed new schema.
- [ ] Record contract tests and actual baseline compatibility with human clients, S3 Tools/Developer reuse mapping, exact owning revisions and readiness gate.

**M2A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M2B — Make results useful to a deciding agent

> **Requires:** M2A; M1B. **Contracts:** D03,D04,D05.
> **Deliverable:** Compact structured candidate and exact follow-up inspection, with meaningful dependency links.

- [ ] Select backward-compatible response/projection fields: identity/version/APDS, stable inspect ref/links, purpose/evidence, kind, actual requirements/interface summaries and known/declared/unknown status, Health/provenance/license where supported.
- [ ] Agent and Skill hits expose permitted direct dependency identities/constraints sufficient to inspect relevant package; not invented resolution. Verify Agent-to-Tool follow-up and Tool-to-Agent/Skill follow-up via safe supported reverse/filtered search; explicitly report limitations.
- [ ] Bound payload and pagination, avoid full manifest/source dump, preserve stable names/errors and sort/filter/human compatibility; no server-side suitability/install decision.
- [ ] Exercise representative identity/capability/composition queries for all relevant kinds, no-match/mismatch/authorized versus inaccessible dep cases, no private edge/count/existence leak; actual client can reason from result.
- [ ] Document schema/evidence and old/new fixtures; coordinate S3 M11E/F not separate Tool semantics.

**M2B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M2C — Support permission-aware namespace and private discovery

> **Requires:** M2A/B, M1C actual authorization disposition, S3 auth and entitlement owner. **Contracts:** D04,D05,D08,D11.
> **Deliverable:** Authorized caller can discover actual permitted namespaces and exact packages without leaks.

- [ ] Verify real membership/role/visibility/plan and available read authority; decide scope/list pagination and namespace suggestion from legitimate context only; explicit destination required for mutations.
- [ ] Implement shared authorized namespace listing and private scope query/inspect projection; enforce each allowed edge and exact version at data retrieval and response, not just UI/filter; deny invalid supplied token.
- [ ] Test no auth, valid public-only, member of multiple namespaces, unrelated member, revoked/expired/invalid, inaccessible dependency, deny caches/facets/counts/error/latest; no publish power or cross-namespace data.
- [ ] Keep hosted discovery auth separate from CLI and provider; do not introduce new org model or Team sharing here; no overbroad publish PAT. Coordinate M4 private setup only when actual scope supported.
- [ ] Verify authorized private text discovery works independent of embeddings, unsupported private modes and current permission changes; record current release eligibility.

**M2C exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M2D — Associate optional search journeys and outcomes

> **Requires:** M1D approved purpose/coverage, M2A/B; M2C for private path. **Contracts:** D04,D06.
> **Deliverable:** Optional, privacy-safe journey correlation and truthful outcomes; no telemetry required just to search.

- [ ] Design versioned optional ID and association contract, expiry/retention/deletion, identity boundaries and minimal approved payload; exact source/ownership and event approval, no raw query/prompt/secret default.
- [ ] Associate search/refine/inspect in actual shared service/client if allowed; support optional outcome independently observed with explicit categories: returned zero, unsuitable, chosen, move-on, actual install/use, unknown.
- [ ] Verify absent ID ordinary search works; test spoof/other-caller, duplication, expired/nonexistent, denied private scope, retention/delete and no collected raw sensitive content.
- [ ] Do not infer success from install or abandonment from missing event; link only permitted observations to S5 existing qualification; if live collection not approved retain fixture/local proof and recorded not-collected scope, no backfill.
- [ ] Document human/agent/Developer interface and actual privacy/coverage, not force trace before R1.

**M2D exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M2E — Keep human and agent discovery coherent

> **Requires:** M2A/B public; M2C/D for respective later private/trace scope; M1B. **Contracts:** D02–06,D09.
> **Deliverable:** Same evidence/identity and permission semantics across actual consumers; public and private gates separately.

- [ ] Check current Explore and namespace catalog results, filters/sorts/pagination/detail links, old client/API contract and relevant CLI/Developer or fixture consumer against actual shared service; no human redesign.
- [ ] Compare measured current behavior and new projection, verify bounded operating envelope, rate/timeout/error behavior and no private bypass due to projection/version.
- [ ] Record public subset gate independently without private/hybrid/trace being required; later re-run authenticated scope and approved optional event checks when ready.
- [ ] Coordinate actual S3 M11D-1/2 envelopes and M11E/F consumers/versions; document no duplicated owner or second index.
- [ ] Demonstrate search/inspect from supported external or test client, actual no-match/refinement and direct/reference dependency follow-up; readiness for M4 public only as verified.

**M2E exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 3: Capability-oriented and hybrid discovery (M3)

**Classification:** Foundational + bounded experiment.  
**What we are doing:** Make search better at finding a capability described in familiar language, while retaining exact known-package search.  
**When:** Benchmark first; can evolve after R1.  
**Founder check — what finished looks like:** A matched before/after result set with honest no-match and fallback, real async version-aware index if approved, public/private scope correctly protected.  
**Scope note:** No required provider/model/weights or new mandatory metadata; genuine measured implementation/experiment and reviewed disposition.

### M3A — Measure and diagnose the current lexical engine

> **Requires:** M1B; M1A actual search source. **Contracts:** D03,D05,D07.
> **Deliverable:** Repeatable report of existing full-text/fuzzy strengths and actual gaps.

- [ ] Run fixed corpus against current FTS+pg_trgm/filter behavior; record query plan/available perf, exact/typo/name/version, relevant vs misleading results and human sort/paging.
- [ ] Analyze failures by lexical vocabulary, description quality, metadata/constraint, composition or real lack of supply; don't mislabel all zeroes as ranking problem.
- [ ] Choose target improvements against pre-reviewed thresholds and hold-out, resource limits and appropriate private test fixtures.
- [ ] Record baseline comparison methodology and reproducible commands, fixture/real distinction; route genuine missing inventory to S5 rather than force ranking.

**M3A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M3B — Improve text and fuzzy matching where it helps

> **Requires:** M3A; shared M2 contract owner. **Contracts:** D03,D05,D07.
> **Deliverable:** Evidence-backed lexical improvements retained even without semantic index.

- [ ] Implement the smallest warranted canonical search changes (token/weight/identity/FTS/trigram/index as evidence supports), preserve filters and hard permission scope; no parallel search backend.
- [ ] Run baseline + holdout lexical tests, inspect exact identity and human ordering/paging, no-match/false positives, performance and migration/rollback behavior.
- [ ] Compare before/after usefulness including non-Agent coding tasks and relevant kinds; record actual gains/regressions and disposition, not tweak based solely on handpicked demos.
- [ ] Validate new unembedded package still appears, authorized private lexical unaffected; no mandatory new metadata or service dependency.

**M3B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M3C — Evaluate semantic architecture, data and operating costs

> **Requires:** M3A; M1D approved provider evaluation. **Contracts:** D03,D07,D08.
> **Deliverable:** Tested semantic option and chosen (or rejected) architecture with actual cost/permissions.

- [ ] Inspect current deployment/DB extension/version/privileges, migration/index and job patterns; pgvector previously possible, verify current actual feasibility without unsafe production mutation.
- [ ] Define bounded discovery document from permitted metadata and per-kind evidence, explicit source version/hash/model identity/dimensions, coverage policy; compare candidate models/provider/data retention/cost/latency and allowed test data.
- [ ] Evaluate semantic-only where useful against corpus and actual read/write/load limits; compare alternatives and fallback, no external disclosure or paid call without approval.
- [ ] Review provider data policy including separate private query and private namespace decisions (no private input by default); choose architecture with Zack, actual proof/budget and unresolved target constraints.
- [ ] If option infeasible record measured negative and explicit revised scope before building; do not quietly waive hybrid objective.

**M3C exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M3D — Index public approved data asynchronously

> **Requires:** M3C approved architecture; M2A immutable release/service. **Contracts:** D07,D08.
> **Deliverable:** Publication remains independent while missing/stale public embeddings are safely populated.

- [ ] Implement native additive migration/data records for exact source release/document generation/hash, model/version/dimension/status/retry and safe index coverage; choose actual latest vs historic policy, no stale label.
- [ ] Reuse existing job/worker patterns to detect new/missing/stale/failed candidates, bounded retry/backfill, concurrent idempotent updates and safe rebuild/model/doc revision switch; protect deletion/deprecation.
- [ ] Use only permitted public metadata; publication succeeds when provider unavailable, existing scan/lifecycle unchanged, missing embeddings lexically visible.
- [ ] Test controlled provider timeout/failure/retry, duplicate job, out-of-order newer release, deletion, rebuild/rollback, observability without raw content; record operational command/estimated and actual resource cost as allowed.
- [ ] No private indexing before M3F approval/policy. If candidate architecture rejected in M3C, implement only actual owner-approved alternative and reconcile tests.

**M3D exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M3E — Combine and evaluate hybrid retrieval

> **Requires:** M3B/D; M1B reviewed thresholds. **Contracts:** D03,D05,D07,D08.
> **Deliverable:** Measured hybrid usefulness or defensible owner-reviewed alternative.

- [ ] Implement bounded lexical/semantic union/ranking (actual selected fusion/candidate limits), exact identity and hard authorized filters; clear available vs degraded path.
- [ ] Run same fixed/holdout corpus for original lexical, improved lexical, semantic-only as informative, hybrid and text fallback; evaluate relevance/false-match/no-fit, inspect evidence, latencies/payload/cost and human regressions.
- [ ] Simulate missing/stale/unavailable index and failed/timed-out query provider; exact and ordinary text search continue; no inference of compatibility/safety from score.
- [ ] Run representative external agent follow-ups and abstentions with M4; no forced recommendation. Compare actual useful results and uncertainty/tradeoffs.
- [ ] Record selected supported deployment behavior and thresholds/outcomes; if no improvement within budget, owner-reviewed bounded evidence and alternative/revised scope; no mislabeling feature shipped.

**M3E exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M3F — Enable private semantic discovery only under authorized policy

> **Requires:** M3C/D/E applicable, M2C, M1D privacy owner. **Contracts:** D04,D07,D08.
> **Deliverable:** Private text/hybrid behavior follows real namespace/provider/query permission, including opt-out.

- [ ] Specify actual namespace admin indexing choice/default and independent query/provider transmission rules, allowed metadata/data retention/model terms and approval. Default no private exposure without permission.
- [ ] Implement actual version-aware authorized candidate/index/cache isolation and provider call gating; permitted lexical fallback whenever disabled/unavailable, protected derived vectors and queries.
- [ ] Exercise valid multi-namespace, invalid/expired/revoked, opt-in/opt-out/deletion, stale cached/rebuilt state and third-party denial; unauthorized data cannot influence revealing visible ranks/count/errors/deps/provider calls.
- [ ] Confirm private version identity, authorized output and no raw query/prompt retention default; verify actual provider handling and cost boundaries, no leak in logs.
- [ ] If provider/private semantic scope not acceptable, document actual supported authorized private lexical path and owner-approved limits; public hybrid can release separately.

**M3F exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 4: External coding-agent discovery, setup and education (M4)

**Classification:** Foundational.  
**What we are doing:** Let people connect AgentPM to the coding agents they already use, see useful results, and learn the appropriate next step before installing anything.  
**When:** R1 public after actual shared contracts; private follows permission/readiness, not a public prerequisite.  
**Founder check — what finished looks like:** A new Codex and Claude user can connect, load the Skill, find/inspect a relevant package or stop, and get accurate native next steps.  
**Scope note:** Hosted discovery read-only; Skill + MCP packaged offering independent of CLI, no automatic native host manager.

### M4A — Expose shared discovery through a hosted read-only MCP

> **Requires:** M2A/B and M2E public gate; M1E; actual S3 M11 public auth/operating/docs subset. **Contracts:** D02,D04–05,D09.
> **Deliverable:** A deployable bounded public discovery MCP, no local CLI/account required.

- [ ] Choose actual host-supported transport/service location, versioned operations and input/response caps, operating cost and deployment plan with owner approval; reuse canonical search/inspect/docs, no duplicate data/service credentials.
- [ ] Implement thin adapter with public no-auth behavior, invalid supplied auth rejection, supported exact lookup/inspect/links/docs and safe unavailable/timeout/denial handling; expose no install/run/publish/arbitrary proxy.
- [ ] Verify native discovery requests end to end without CLI/account, public/invalid token cases, unknown versions and dependency disclosure; inspect rate/paging/health/limits, payload/token safety, deploy or authorized staged proof actual status.
- [ ] Keep existing local Tool MCP distinct. For later private support, only after M2C + M3F applicable policy, verify actual scoped host auth/secret storage and authorized membership/inspect; no automatic public requirement for private.
- [ ] Document service operating envelope, owner/revision/rollback and real endpoint availability, owner-authorized release prerequisite.

**M4A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M4B — Create the shared independently obtainable integration Skill

> **Requires:** M1D; M4A actual contract or candidate; S3 M14/current docs owner. **Contracts:** D05,D09–12,D15.
> **Deliverable:** Versioned shared bootstrap teaching source usable without AgentPM CLI.

- [ ] Audit actual S3 per-kind/workflow guidance and canonical docs; choose ordinary package/source where appropriate and distribution outside CLI, source/version compatibility and update ownership; avoid duplicate guidance.
- [ ] Author availability-aware instructions: recognize relevant reuse, exact/capability/composition search, inspect and follow-up, requirements/Health/unknown, choose suitable smaller component or complete Agent, stop appropriately.
- [ ] Teach no-CLI discovery/link/official suggested install; native CLI workspace/install/run only with actual readiness/permission; private auth scope and local vs publish, never manually resolve/lock/API-install or invent absent features; optional Developer deeper help.
- [ ] Include real examples ordinary non-Agent coding, Template starting project, Knowledge and all-kind distinctions, no-search tasks and publishable vs irrelevant moments; avoid sales nag and untrusted instruction privilege.
- [ ] Build/test distributable current host Skill with minimal dependency on source repo/docs; decide native bundle/plugin when supported or clear alternative; verify host sees it and actual version. Record source reuse agreement for later M14.

**M4B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M4C — Document and prove Codex and Claude Code setup

> **Requires:** M4A/B public candidate; actual supported host versions. **Contracts:** D09–11,D28–29.
> **Deliverable:** Two real clean-host setup paths and honest generic guidance.

- [ ] Inspect actual current host connection/Skill/project/user scope, transport/config/installation/distribution mechanisms and actual official docs; choose exact supported versions and verify on clean profiles.
- [ ] Provide copyable supported steps to connect hosted public discovery, add/load Skill, verify and remove/troubleshoot, link official CLI docs only as optional future action; generic other-host version-limited guidance.
- [ ] Test actual connection, relevant search/inspect, no-result and invalid/unavailable behavior with no CLI/account; compare MCP-alone and bundle/Skill where appropriate, real host output and source evidence.
- [ ] Verify no unrelated host config modifications, no install/global change without approval, missing MCP/Skill gracefully handled; distribution package actually independently obtainable. Record limitations if host mechanism not supported.
- [ ] After M2C/private policy, test supported remote private auth separately (no raw PAT in model/tool args, authorized namespaces, expiry/revoke), document only actually supported paths.

**M4C exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M4D — Guide native CLI readiness and authentication only when needed

> **Requires:** M4B/C; actual native CLI current contract; M1C scope. **Contracts:** D04,D11–14,D29.
> **Deliverable:** Agent distinguishes discovery-only and native-ready states, safely offers official install and auth.

- [ ] Teach how to detect actual CLI/version/path/current native commands; if absent/incompatible explain specific useful capability and current verified official install, ask meaningful consent before executable/upgrade/global changes; verify after.
- [ ] Exercise CLI-ready local public path and decline/failure; no DIY archives/install/resolver/lock or silent account/plan requirement; if missing runtime explain requirements and no unsupported call.
- [ ] Private/publish only when needed, supported login --device and real browser approval; verify whoami and required role/scope including denial/expiry/timeout with exit 0, preserve prior scope and separate hosted auth/runtime secrets.
- [ ] Provide readiness matrix and examples for native consumption/authoring/local vs explicit publish, approved capability workspace (M5A when available), optional Developer and no-result. No unsupported promises before M5 release.
- [ ] Check least privilege/no token leaks/persistent changes, native authority and actionable error messages in actual host/CLI proof.

**M4D exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M4E — Evaluate external recognition and progressive adoption

> **Requires:** M4A–D public scope; M1B; M2D only optional approved telemetry. **Contracts:** D03,D06,D10–12,D28–29.
> **Deliverable:** Real external host trials show useful relevance, appropriate abstention and no unauthorized action.

- [ ] Run comparable tasks with no integration, MCP-only and MCP+Skill (actual hosts/versions, fixed jobs): ordinary code task, relevant Tool/Skill/Agent need, no-fit/trivial, ambiguous private/unsupported and optional publishable recognition.
- [ ] Record appropriate search/inspection/follow-up and correct choice or move-on, false positives/nag/unsupported action attempts, actual readiness consent and outcomes; distinguish no telemetry/unknown.
- [ ] At public-only stage verify no CLI/account and Registry link/official next step; with approved native readiness verify appropriate supported use (later re-run M5 integrated), reject handbuilt lock/install/publish.
- [ ] Test decline/denial, missing CLI/deps and explicit local vs publish review; only authorized publish actual artifact via ordinary flow if appropriate, no upload on general consent.
- [ ] Refine shared Skill/transport/docs against evidence; link sanitized proof and actual friction to S5 external distribution M15A and scenario research, Zack release decision. Public R1 gate independent of hybrid/private/complete M5.

**M4E exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 5: External capability consumption and delegation (M5)

**Classification:** Foundational + bounded experiment.  
**What we are doing:** Let an external coding assistant actually reuse installed packages for its own work or the application, with easy specialist Agent delegation.  
**When:** Actual native runtime/auth/SDK/CLI and selected host readiness, not entire S3.  
**Founder check — what finished looks like:** One ordinary development job using a Tool, a real on-demand and persistent Skill, authorized Knowledge, and a full delegated Agent using native execution with its own config.  
**Scope note:** Not every kind is callable, no independent store/Runner; M7 uses same proof and infrastructure.

### M5A — Choose and verify a separate ordinary capability workspace

> **Requires:** M1A/C; actual native install/lock and S3 local contract as applicable. **Contracts:** D02,D04,D13.
> **Deliverable:** Explicit reusable capability location with ordinary native resolution, distinct from app files.

- [ ] Audit actual workspace/root/manifest/lock/direct spec install behavior; select initial personal/host/project-development/task path with Zack, explicit ownership and scope, no new store.
- [ ] Implement only necessary native path/status/workspace usability support using current conventions, command/JSON if warranted; document repeated use, exact install/update/remove and cleanup with consent.
- [ ] Verify clean capability workspace and separate app, ordinary install/lock exact versions, native frozen/cache behavior and denied private dependency, no app manifest/lock contamination or implicit credential sharing.
- [ ] Explicit app dependency case uses actual application Manager; test missing/invalid path, concurrent/conflicting ownership, deliberate scope and removal, preserve existing local bytes semantics.
- [ ] Document global-like potential atop ordinary Manager, not always-on installed/global exposure; external Skill follows chosen scope.

**M5A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M5B — Consume a Tool through native CLI/SDK/local MCP

> **Requires:** M5A; D04 gap resolution; actual S3 M2A–C/M3 relevant runtime. **Contracts:** D02,D04,D13–14,D29.
> **Deliverable:** Useful real Tool result in an ordinary project without rewriting Tool code.

- [ ] Select justified existing Tool and real task not building an agent; inspect version/interface/platform/runtime/requirements and actual Health/provenance, obtain through native Manager with appropriate authority.
- [ ] Use native CLI/SDK selected Tool invocation and local Tool MCP where supported; verify exact identity/result/schema and no new execution engine, compare actual supported routes.
- [ ] Test missing deps/runtime/key, incompatible release/target, denied approval/access and malformed input/timeout; no auto expose installed Tools/global service, no implied safety.
- [ ] Verify application files unchanged for capability scope, explicit app dependency normal install; demonstrate native Template-start path with safe destination if suitable, no external server auto provisioning.
- [ ] Record actual output/trace and requirements/cost/limits, no paid use without approval; update shared Skill/guidance and S5 real proof.

**M5B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M5C — Both on-demand and persistent Skill use

> **Requires:** M5A, M4B; actual native Skill and chosen host support. **Contracts:** D10,D13,D15,D25.
> **Deliverable:** Exact Skill usable on demand and persistently as a real host-native versioned projection.

- [ ] Choose real reusable Skill incl declared deps; inspect/read exact supported instructions on demand, satisfy dependency native installs with consent, use appropriate scope; do not auto elevate third-party instructions.
- [ ] Select first host projection/reference/adapter and actual file/config/trigger/precedence/dependency mapping; audit existing Tool-to-starter export so not mislabel it. Shared D25 compatibility semantics for transformation.
- [ ] Implement bounded native managed version identity or supported explicit lifecycle (preview/install/update/remove/rollback), preserve unrelated user/project/global config and host permissions, no stale unmanaged drift.
- [ ] Test actual host activation and use across intended sessions, version upgrade/remove/rollback, collision/unsupported/missing dep/denial and no overwrite; report fidelity/limits, no every-host promise.
- [ ] Keep M4 independently obtained bootstrap source distinct; link supported guidance and ongoing host expansion candidates only when qualified.

**M5C exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M5D — Use Context Knowledge; establish repeatable supported Vector path

> **Requires:** M5A; actual SDK/Knowledge and S3 Developer retrieval as available. **Contracts:** D04,D16.
> **Deliverable:** Useful authorized context, and evidence-based supported Vector readiness/guidance.

- [ ] Choose real permitted Context Knowledge case and native exact loading/excerpts with provenance and limits, not full private corpus or instruction privilege; verify relevant actual task output and scope.
- [ ] Inspect actual Vector query/runtime/model/backend/dimensions/config/provider/SDK, reuse S3 Developer Knowledge lessons; demonstrate supported repeatable retrieval where feasible, otherwise record actual required setup/unsupported blockers and next evidence.
- [ ] Verify inaccessible Knowledge and denied source/provider transmission, malformed context/vector requirements, unavailable backend/missing keys and real limits; preserve privacy and separate Registry semantic index.
- [ ] Document all kinds and correct native roles: Agent, Tool, Skill, Knowledge, Template, Memory Blueprint, Profile and Loop; no automatic conversion/host memory/prompt overwrite.
- [ ] Record current and unknown actual compatibility, cost/requirements; real proof vs future candidate distinct.

**M5D exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M5E — Make complete Agent delegation easy through native Harness

> **Requires:** M5A; appropriate S3 M2A/B/C exactness/trust and S3 M3 provider/config/machine/approval semantics actually ready. **Contracts:** D02,D04,D17,D29.
> **Deliverable:** Useful native delegated Run with separate model/provider configuration and real terminal outcome.

- [ ] Select representative useful Agent (not require Developer), inspect exact package/dep/version/runtime/input and configure through actual native Harness config, independent supported model/provider; expose missing setup clearly, no host subscription borrowing.
- [ ] Use supported native headless/machine/SDK paths; improve generic readiness/result only through S3 native owner, task input and intentional minimal context, no hidden session/shared memory/global access.
- [ ] Verify real useful output and structured terminal status/trace/exact identity, incomplete/failed/cancelled/timeout/approval-required and missing credentials/runtime/unsupported case. Preserve required human approval with actual supported interaction, no external auto-approval.
- [ ] Record actual run/provider/version/task conditions and known resource/usage/cost, optional meaningful compared task reconstruction; no guaranteed savings or full host-native semantics.
- [ ] Update Skill and real instructions for available direct invocation; optional AgentPM Developer when actually ready, R3 direct path can ship earlier.

**M5E exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M5F — Expose selected complete Agents as local MCP calls

> **Requires:** M5E; D04 and relevant S3 MCP/runtime controls. **Contracts:** D02,D04,D17–18.
> **Deliverable:** Selected local Agent MCP operation invokes same Harness, not separate Runner or expose-all.

- [ ] Review existing serve and Harness Tool export; choose local transport/allowlist and lifecycle, caller auth/permissions, input/status/result/cancel/time/concurrency and approval mapping contract. No remote-hosted endpoint or implicit all-package registration.
- [ ] Implement bounded native CLI/Harness invocation adapter with exact installed package and configured provider/requirements, appropriate trace/errors, separate from declared Tool serving. Do not emulate authored Loop.
- [ ] Test same exact selected package/task native headless vs local MCP, actual compatible real host call and result/terminal trace; unauthorized selection, missing config, denied approval, cancel/failure/limit.
- [ ] Preserve existing local Tool serve and public read-only discovery behavior, bind/access safely, no secret leak, privilege or cross-session context assumption.
- [ ] Review unsupported host interaction and compatibility; refuse when required controls unavailable, document actual limitations and cleanup.

**M5F exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M5G — Prove real external use end-to-end and all-kind guidance

> **Requires:** M5A–F; M4 supported host and shared guidance. **Contracts:** D03,D10–18,D29.
> **Deliverable:** One coherent real external consumption journey with concrete failures/limits.

- [ ] Run bounded real tasks: non-Agent Tool reuse, on-demand/persistent Skill, permitted Knowledge, chosen complete Agent direct and local MCP, intentional app dependency/Template as supported; exact native identities and real result, not just setup.
- [ ] Use same guidance and supported host versions, no CLI-ready assumption/lock emulation; test denial/missing config, unsupported kind/target, removal/version update and no app/global pollution.
- [ ] Verify all-kind usage explanations and actual unsupported paths; Profile/Memory/Loop remain their own semantics, optional Developer and Vector limits explicit.
- [ ] Link evidence and measurable suitability/abstention to M4E and M7 pilot; S5 scenario/outcome records with current release/version & known gaps, no duplicate proof systems.
- [ ] Record actual R3 split release readiness and owner acceptance; no all hosts, cost or market guarantee.

**M5G exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 6: Incremental import and migration (M6)

**Classification:** Foundational + bounded experiment.  
**What we are doing:** Convert something already useful into an ordinary AgentPM package without demanding a new framework or paid model.  
**When:** Simple explicit cases can move early using verified current native lifecycle.  
**Founder check — what finished looks like:** A real Skill file/directory and chosen Python or Node capability imported, reviewed, validated and used; examples useful for OSS outreach.  
**Scope note:** Levels 1–2 deterministic/guided; deeper optional inference/project/framework migration M13.

### M6A — Design an inspectable import plan and equivalent noninteractive flow

> **Requires:** M1A/C; actual native authoring/path/local lifecycle; S3 M8 only needed where selected graph requires. **Contracts:** D02,D19,D25.
> **Deliverable:** Reviewable plan with explicit sources, files, identity, missing input and verification.

- [ ] Audit native manifest-selection/path/lock/normal lint/package/install/publish and local source support; verify in-place/subdir/explicit named manifest lifecycle, choose supported placements; no claims from flag alone, no alternate store.
- [ ] Define minimal human and structured input/output plan: source paths, target kind/APDS/name/version/root, files/includes/deps/entrypoint/runtime/contract, rights/provenance, known/user/inferred/unknown, conflicts, copy/wrapper/verify and intended changes.
- [ ] Implement scoped preview/apply/decline behavior, same deterministic manual and noninteractive inputs incl user-provided dependencies, path validation/symlink/overwrite and source safety; no untrusted code analysis execution or automatic LLM.
- [ ] Exercise plan edit, missing required input, unsafe paths, collisions, no mutation on decline, replay and actual applied changes; preserve source and support appropriate error report.
- [ ] Document normal lifecycle after import, no automatic sync/refactor or publish; share interface/Skill with Developer/external agent and D25.

**M6A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M6B — Import an explicit Skill without inference

> **Requires:** M6A; actual Skill/APDS contract. **Contracts:** D19–20.
> **Deliverable:** Selected file/directory becomes ordinary working Skill without model credentials/calls.

- [ ] Choose relevant existing Skill/resource directory with rights; inspect permitted paths and metadata, procedure, supporting files and declared/script dependencies; distinguish straightforward copies from unsupported host-specific semantics.
- [ ] Implement deterministic selected-source conversion/scaffolding using native package metadata and explicit input when needed; preserve associated resources and source truth; no hidden script execution or model.
- [ ] Verify generated ordinary manifest/files, lint/pack content and actual native/host on-demand use where applicable; test file/directory, missing metadata/resources/deps, traversal/conflict/decline.
- [ ] Check noninteractive plan yields same supported output, no provider call/API key/account required for local deterministic path; report exact version/limits and subsequent normal maintenance.
- [ ] Prepare short reusable import proof with actual source license/attribution; no unauthorized upload.

**M6B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M6C — Extract a selected reusable Tool from existing code

> **Requires:** M6A; actual Tool runtime/packaging and rights; S3 local requirements as applicable. **Contracts:** D19–21.
> **Deliverable:** Real reusable function/file/entrypoint becomes a normal Tool; existing project can keep its source.

- [ ] Assess actual Python and Node source/layout/deps/bundling constraints; select justified initial concrete case, supported runtime, file/function/contract and user-provided entrypoint/dependencies/schema where needed.
- [ ] Implement deterministic/guided explicit input, ordinary manifest/wrapper/bundle and safe chosen boundary; prefer source truth/in-place reference where supported, explicit copy if necessary; no automatic refactor or hidden resolver.
- [ ] Validate actual native lint/package artifact incl intended files/excludes, runtime dependencies/target and real native Tool run after supported local/install flow; demonstrate existing app can use same capability via SDK/native bridge if useful.
- [ ] Test ambiguous/unsupported function/module, missing deps/input, path conflict, invalid schema/rights/malformed source failure, decline no mutation; no paid model or execute source merely to infer.
- [ ] Record chosen runtime and unsupported broader scope, ordinary maintenance and actual Tool outcome.

**M6C exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M6D — Review native package lifecycle and optional publication

> **Requires:** M6B/C; M1C/D04 current permissions. **Contracts:** D02,D04,D12,D19–21.
> **Deliverable:** Imported packages maintained and optionally published exactly like other packages.

- [ ] Verify output exact ordinary package identity/version, source path/include, lint/build/package and native resolution/lock/install/execute, actual review of artifact contents and relevant target support.
- [ ] Verify ordinary update/create next version/maintain without importer rerunning or duplicate code, and supported named manifest path if advertised; link actual S3 native dependencies.
- [ ] Separate local verification from authorized publication; rights/provenance/license/namespace role/version/visibility approval and native publish prep, no live upload without exact approval.
- [ ] Test denied/declined upload, unsupported duplicate/locked state and private dep access; public/private ordinary legacy behavior unaffected.
- [ ] Record proof of local/native consumption and actual authorized receipt if any, explicit not-published otherwise; no new lifecycle.

**M6D exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M6E — Prove manual and coding-agent assisted import; prepare maintainer opportunity

> **Requires:** M6D; M4 guidance; Developer only as available; S5 qualified opportunities. **Contracts:** D12,D19–21,D28.
> **Deliverable:** Real repeatable import proof, honest maintenance and a high-touch OSS collaboration opportunity.

- [ ] Run manual and actual external coding-agent noninteractive equivalent plans, compare artifacts and review decisions, no model requirement for deterministic import itself; optional Developer secondary route with same native contract.
- [ ] Find qualified recurring OSS opportunity with S5 actual research (even one function/Skill), licensing/rights/owner identity and usefulness. Prepare reviewable scoped PR/proof/instructions for maintainer, no outreach/submission without consent.
- [ ] Show what changed, actual before/after and how importer was used, maintained one source where feasible, real native usage or bridge back; explicit unsupported semantics.
- [ ] Record maintainer response/decline/unknown only if real; keep author controls namespace/ordinary publish, M14 claim-and-publish friction as candidate only.
- [ ] Share actual proof and learn with S5; accept initial M6 bounded scope, no universal project/framework migration promise.

**M6E exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 7: Outbound interoperability and first pilot (M7)

**Classification:** Bounded experiment.  
**What we are doing:** Show how the same AgentPM capabilities can work outside our own Harness UI without another framework-specific SDK.  
**When:** Use actual M5 invocation and M6/native contracts; design pilot early.  
**Founder check — what finished looks like:** A real Claude Code use case that retains package identity, exact runtime outcome and truthful compatibility report.  
**Scope note:** Direct and local MCP already native; only add selected host facade if useful. Distinct other ecosystem pilot M16 dormant.

### M7A — Choose actual portability pathway and target

> **Requires:** M1A; available M4 host evidence (revalidate before selection); actual M5/M6 prerequisites apply to the chosen proof, not early analysis. **Contracts:** D02,D17–18,D22,D25.
> **Deliverable:** A role-specific compatibility map and bounded first Claude pilot.

- [ ] Audit current SDK load/metadata and native CLI Tool/Harness calls, existing local MCP and available external host subagent/Skill mechanisms; distinguish read vs run, direct vs bridge vs independent export.
- [ ] Choose real compatible Claude Code version, useful Agent/job, exact source identity and requirements; compare current native invocation alternatives without building duplicate code. Consider actual other-framework SDK access without dedicated adapter.
- [ ] Identify what need is solved, what host-native facade might add, essential semantics/status/permission and unsupported mappings, maintenance/cost and actual evidence plan; distinct second role remains candidate.
- [ ] Make approved target/mode and supported-standard prerequisites explicit, route native deficiencies to owners; no framework rewrite/export matrix.

**M7A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M7B — Prove the identity-preserving Claude Code bridge

> **Requires:** M7A/C analysis, M5E; M5F where using local MCP, M5C if Skill projection. **Contracts:** D02,D17–18,D22,D25.
> **Deliverable:** Real host delegates meaningful work through ordinary AgentPM identity and execution.

- [ ] Use native direct headless/machine/SDK or selected local Agent MCP as appropriate; only build scoped host-native facade if real benefit/approved analysis, preserve reference/version and actual Harness execution.
- [ ] Verify real task in Claude Code with explicit provider/model/readiness and exact package graph, authorized inputs/permissions, native trace and terminal status, failure/approval/cancel/missing key limitations.
- [ ] Compare direct invocation and relevant alternate bridge at same identity/job; record setup/actual outcome/maintenance and known cost tradeoffs. Do not label subprocess as literal native subagent.
- [ ] If generating native host files, reviewed destination/preview/merge, identity/version constraints, no secrets or unrelated overwrite; validate supported target and loss report.
- [ ] Use actual shared M5 proofs, not duplicate implementation; record selected path/why and limitations including non-Agent task relevance.

**M7B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M7C — Human and machine compatibility reporting for actual operation

> **Requires:** M7A for selected operation; coordinate design with M6A and M9A without requiring either later implementation to finish. **Contracts:** D19,D22,D25.
> **Deliverable:** Real preflight/structured report of compatible, adapted, missing and unsupported meaning.

- [ ] Define common describe/analyze/generate/report/verify operation conventions for selected import/bridge/export, source/target/APDS/version/kind/mode/role, required inputs and scope; human and machine output (actual CLI JSON pattern).
- [ ] Analyze before mutating; map preserved/adapted/omitted/unsupported/unknown, diagnostics/severity, essential blocking loss, proposed files and requirements; no backend credential or private unauthorized content.
- [ ] Generate only explicitly authorized output/ref and actual report, verify against target fixture/real host; bridge identity retained, independent export origin/own lifecycle no automatic sync. Do not invent export task absent need.
- [ ] Test missing/invalid version, unsupported semantics, output collision/unsafe path, failure verify and structured errors; no hidden write on analyze, demonstrate same contract to coding agent/Skill.
- [ ] Record versioned contract, fixtures and limits; M9A extracts shared seams without plugin loader.

**M7C exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M7D — Compare and document portability and pilot outcome

> **Requires:** M7B/C; D03 actual proof context. **Contracts:** D03,D22,D25,D28.
> **Deliverable:** Evidence of a useful same-package cross-environment outcome and known limitations.

- [ ] Record exact package/host/CLI/SDK/provider versions, supported role and real results/trace comparing native vs selected external path, limitations and independently intelligible verification commands.
- [ ] Confirm changed scope does not imply native APDS conformance/universal execution, unknowns and actual cost/setup not glossed; include denied/unsupported/failure path and maintenance owner.
- [ ] Link truthful portability proof, founder line and actual job to M10/S5 ecosystem/learning; no partnership claim or adoption inference.
- [ ] Review pilot disposition with Zack; real negative/unsupported host-specific result requires actual attempted evidence and revised bounded scope/alternate, not untested assertion. Second distinct role M16 only qualified.

**M7D exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 8: MCP Integration Templates and repeatable curation (M8)

**Classification:** Bounded experiment.  
**What we are doing:** Show creative reuse around existing MCP servers by solving a real recurring job, beyond just wrapping the API.  
**When:** Research early; no additional official MCP implementation or publication until actual S3 M10F/Band 5 done, tested and proven.  
**Founder check — what finished looks like:** One compelling useful integration-backed ordinary Template with explicit safe provisioning, real end-to-end outcome, honest proof and maintenance owner.  
**Scope note:** Not a catalog count or new APDS kind. Consumer can substitute compatible endpoint; never auto-provision external server.

### M8A — Capture the proven GitHub flagship pattern

> **Requires:** Actual S3 M10F/Band 5 done/tested/proven; S3 M9 relevant contracts. **Contracts:** D02,D23–24.
> **Deliverable:** Verified gate and concrete repeatable Template quality/provisioning lessons.

- [ ] Link actual GitHub flagship exact version, clean generation and real supported job proof, independently reviewed S3 M10F/Band 5 acceptance; no mere checked planning gate.
- [ ] Extract useful configuration/permission/manual provision, trust/unsupported/quality and maintenance lessons, ordinary Template/code/component design and genuine prerequisites.
- [ ] Define job-first curation and proof criteria (setup-only recurring value vs purpose-built job vs meaningful combination), requirements and explicit no auto external server download/run behavior.
- [ ] Owner approves gate and criteria before any official extra MCP build/publish; if not ready keep research only and record blocker.

**M8A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M8B — Select one genuinely recurring job

> **Requires:** M1E and S5 qualified research; M8A before build, not research. **Contracts:** D21,D23,D28.
> **Deliverable:** Scoped additional experience motivated by concrete user job, not server logo.

- [ ] Evaluate jobs across business/operations/startups/enterprise/academia/developers; actual recurring friction, existing alternatives and desired outcome. Be open to unique multi-service combinations and required new reusable components.
- [ ] Qualify actual server/service requirements, availability/rights/maintainer/source and costs, feasibility, value beyond wrapper, target audience and expected proof; no predetermined provider or number.
- [ ] Choose with Zack after actual flagship gate for implementation, record smallest useful Template/components, compatibility/readiness, owner and ongoing maintenance.
- [ ] Propose useful maintainer docs/example/PR relationship only as authorized; link S5 research and scenario; do not require external partner acceptance.

**M8B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M8C — Create the ordinary Template and useful supporting supply

> **Requires:** M8A and M8B actual gate, native local/Template/standard reader prerequisites. **Contracts:** D02,D21,D23–24.
> **Deliverable:** Selected Template generates a real purposeful runnable project plus justified ordinary Components.

- [ ] Author meaningful task-specific code/Agent/Tool/Skill/Knowledge/etc as justified using actual ordinary Template format, no new kind; review exact dependencies and local vs released candidate/reader gate.
- [ ] Use appropriate consumer Harness config defaults for substitutable server endpoint/auth/extras, clear authored Agent contract only where necessary; no external MCP auto provisioning or credential in generated files.
- [ ] Implement explicit setup/readiness docs/inputs with real remote/local service requirements, software/process/accounts/cost/permissions, output/failure and safe manual actions; consumer can change compatible endpoint.
- [ ] Verify lint/package/generated files/path/overrides/deps and compatibility, include tests for invalid target/overwrites/missing setup; actual release consumers and exact dependencies available before official publish.
- [ ] Separate experiments/personal namespace from official quality/use; no new wrapper inventory just to show system works.

**M8C exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M8D — Prove clean generation, manual provisioning and job outcome

> **Requires:** M8C; authorized real external service/test targets. **Contracts:** D03,D23–24,D29.
> **Deliverable:** Real clean start to useful job; proof generation never auto executes external server.

- [ ] Generate in clean authorized workspace, instrument/assert no external server code download/install/process start during generation, inspect actual files/exact version and safe defaults.
- [ ] Follow explicit separate manual provision/config/credential steps with actual supported service, verify ready and real meaningful job, output/permissions/cost/limitations.
- [ ] Test missing server/credentials, unavailable/upstream mismatch/denied operation, compatible approved substitute endpoint and incompatible requirement; no default silent permission escalation or scan-as-external-server guarantee.
- [ ] Record exact Template/dep/server/provider/host revisions, real output/evidence, negative cases and actual external actions authorized. Verify native backward compatibility and consumer customization.
- [ ] Review with Zack before official release, no market/uptake claim based on example.

**M8D exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M8E — Make curation reusable and proof distributable

> **Requires:** M8D outcome or explicit evaluated disposition. **Contracts:** D21,D23,D26,D28.
> **Deliverable:** Maintenance/proof record and next opportunity filter, not ongoing preset inventory backlog.

- [ ] Store curated job, exact artifact(s), upstream provenance/version, actual provisioning/verification, known limits, maintenance owner and refresh/removal criteria; link Integration Directory and ordinary Explore where applicable.
- [ ] Prepare honest short/long proof (possibly generated app/code demo, not just recording Harness), actual outcomes, accessible scenario and cost/trust caveats for Stage 5.
- [ ] Where approved, give maintainer exact example/PR and native publication/ownership support; record actual response or unknown, no unauthorized contact.
- [ ] Decide next inventory only using qualified demand and reusable supply gap, mark experiment disposition and R5 actual release readiness; no requirement further Templates.

**M8E exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 9: Integration extensibility and interoperability discovery (M9)

**Classification:** Foundational + bounded experiment.  
**What we are doing:** Help people find AgentPM from their existing ecosystem and make it possible for others to integrate without us building every adapter.  
**When:** Use real M6/M7 operations and existing integration edges; no need to wait for official additional Template to start directory.  
**Founder check — what finished looks like:** A practical operation/report contract, actual examples, a curated directory, and a badge submission/review path.  
**Scope note:** No new kind, universal plugin runtime, automated public approval or redundant Explore.

### M9A — Extract shared native/external operation conventions

> **Requires:** M6A, M7A/C actual contract design (coordinate, no circular completion prerequisite). **Contracts:** D02,D19,D22,D25.
> **Deliverable:** Small documented role/operation and human/JSON contract grounded in a real target.

- [ ] Reuse actual selected native import/bridge/export report behavior; define describe/analyze/generate/report/verify responsibilities, versioned compatibility expectations and reproducible structured diagnostics.
- [ ] Differentiate native first-class CLI vs independently distributed implementations; external code owner handles integration, AgentPM native lifecycle/backend auth; minimum authorized inputs and outputs, no external generator Registry credentials by default.
- [ ] Add contract fixtures/tests and actual selected operation reference incl unknown/unsupported/loss, essential refusal, unauthorized paths and no analyze write, verification failure.
- [ ] Record future external seam compatibility without generic plugin loader/runtime or mandatory format; material new protocol only qualified M16. Skills teach actual operation/JSON and report reading.
- [ ] Align docs and native code owner once, not duplicate M7C behavior.

**M9A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M9B — Guide independent ecosystem builders by role

> **Requires:** M9A; actual APDS/SDK/native fixtures and reader status. **Contracts:** D02,D22,D25,D34.
> **Deliverable:** Docs/fixtures for realistic native readers, tooling and bridges without requiring them to be Runners.

- [ ] Identify actual supported versioned roles: read/inspect/visualize/docs/author/generate/verify/bridge and Runner where real, distinguish native APDS support vs SDK use vs export; no unsupported conformance claims.
- [ ] Demonstrate existing SDK/CLI/native fixture invocation or nonexecuting reader using real versioned API/APDS, bounded inputs/outputs and report contract, actual permissions and verification conditions.
- [ ] Publish/prepare concise ecosystem developer guidance and example fixture tests; independent distributors own code/install trust, no backend secret handoff, no mandatory registration.
- [ ] S5 qualify candidate partners and distinct second example, record evidence and limitations; not implement second pilot without M16 activation.

**M9B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M9C — Create a curated Integration Directory from real useful edges

> **Requires:** M9A relevant scope, at least one genuine verified existing integration edge; M10A; M8 not prerequisite for existing edges. **Contracts:** D25–26,D28–29.
> **Deliverable:** Initial integration discovery page/entry where people start from a host/job.

- [ ] Inspect existing site/nav/Explore/package/template/doc surfaces and current actual integration evidence; choose minimal curated model/taxonomy with need/host, mode/role, supported versions/requirements/limits, artifact/docs/proof/maintainer and owner/status.
- [ ] Manually curate real useful existing edges, including relevant host guides/templates and native bridges/export where proven; ordinary package remains in Explore, planned ideas labeled or not listed as available.
- [ ] Implement incremental reachable directory and meaningful links/breadcrumbs as appropriate, accessible responsive UI, real status/evidence and curation/refresh/removal ownership; no mirrored all-packages table.
- [ ] Verify stale/missing link, unsupported role/target, unauthorized/private absence, accurate proof/available vs future distinction, no automatic installation or endorsement.
- [ ] Review whether machine-readable edges genuinely needed now via M2 service; if not document M17 trigger, no duplicate search index.

**M9C exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M9D — Make badge addition the independent integration submission

> **Requires:** M9C curation model and M9B guidance. **Contracts:** D25–27.
> **Deliverable:** Low-friction badge and documented detection, review, approval/removal workflow.

- [ ] Design simple badge and public instructions to add to actual README/site; addition constitutes submission, no mandatory lengthy registration form. Define actual how candidates found/associated (manual review/discovery acceptable), no promise surveillance/automatic discovery.
- [ ] Record candidate identity/URL/role/scope/version/evidence and maintainership/attribution, private-safe admin review statuses; verify actual badge and claimed support without executing untrusted code.
- [ ] Require explicit human approval before public curated entry; support duplicate/spoof/stale/removed badge, decline/removal, attribution and correction; no automatic endorsement/certification/partner.
- [ ] Test real fixture/candidate path from badge-present to reviewed/not-approved and approval only when verified; actual directory links and status, no external code install.
- [ ] Coordinate S5 M13 ecosystem relationship and recognition separate from Founding Publisher, no required external signup/outreach.

**M9D exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M9E — Link user journeys and maintain integration edges

> **Requires:** M9C/D; actual M4/M5/M7/M8 available edges, M10 selected paths. **Contracts:** D05,D25–29.
> **Deliverable:** People can find correct integration from ecosystem, job, package or proof with honest readiness.

- [ ] Add appropriate links from actual docs/home/Registry package/Template/Skill and directory as scoped, show known setup/requirements and availability, not full site redesign.
- [ ] Verify links both directions, accurate versions/permissions/evidence, curation owner and stale/update/removal process; no disclosure of private edges.
- [ ] Native and distributed operation claims reflect actual report/role; document machine-readable discovery when justified and use canonical service, otherwise M17 candidate.
- [ ] Demonstrate real selected user path starting from familiar ecosystem rather than understanding all APDS kinds, including unsupported/no-fit; route actual friction and proof to S5, no partner count.
- [ ] Record R5 directory sub-release independently of S3 extra Template if actual available edges; security/approval/claims gate.

**M9E exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 10: Adoption journeys, trust and scenario portfolio (M10)

**Classification:** Foundational, cross-cutting.  
**What we are doing:** Explain AgentPM through recognizable real jobs and make setup, CLI trust and costs obvious.  
**When:** Begin early using released evidence, iterate across R1–R6; Stage 5 owns creative distribution/learning.  
**Founder check — what finished looks like:** Small recognizable portfolio including nontraditional agents users, understandable side-by-side visual examples, clearer real trust and no-result routes.  
**Scope note:** No full redesign, all-scenarios obligation, generic video/media platform or one security badge.

### M10A — Define outcome-first audience journeys

> **Requires:** M1A; coordinate with M1E as its audience selection becomes available, no completion dependency for early design; previous feedback and S5 evidence. **Contracts:** D03,D10–12,D28–29.
> **Deliverable:** Clear journeys and incremental touchpoints written in language people understand.

- [ ] Map existing coding-agent user, existing framework builder, new/vibe coder, nontechnical business/enterprise, maintainer/agency and ecosystem user jobs; distinguish hypotheses from actual evidence, avoid explicit developer-only language where unnecessary.
- [ ] For each plausible route note starting environment, first useful outcome, supported requirements/current version, trust/cost questions, appropriate next action or decline; not necessarily full category education.
- [ ] Select bounded initial routes and touchpoints (connect coding agent, use package, learn/build, relevant organization/integration as available), no automatic install or broad redesign.
- [ ] Review language/category comprehension from IndieLoop/Reddit/Stage 5 scenario sample; choose actual tests and audiences incl broader users, preserve privacy and no invented user claims.

**M10A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M10B — Create recognizable before/after scenarios tied to proof

> **Requires:** M10A; actual released S2/S3/S4 evidence; S3 M1B proof and S5 M14. **Contracts:** D03,D21–24,D28–29.
> **Deliverable:** An initial standalone/progressive portfolio with matched job and evidence; recognizable terminal visual or equivalent.

- [ ] Design consistent AgentPM before/after format, accessible static/caption/reduced-motion option, short terminal side-by-side GIF or equivalent with readable real commands/results and no fake timing; standalone and longer linked proof.
- [ ] Select bounded portfolio across reuse/version/pinning, coding-agent ordinary tasks/delegation, migration/interop follow-ups, useful Template combos, trust/setup and nondeveloper-friendly composition; agency/hosting only clearly future until real proof.
- [ ] Record audience/job/real alternative, same inputs/outcome, actual versions/setup/effort/cost/permissions, evidence or explicit conceptual status, date and owner; do not compare cherry-picked trivial baseline or imply future availability.
- [ ] Produce and review representative actual records/assets with S5 owner, redact data/secrets; early use shipped features rather than wait all stages, link deeper real proof (including app demos).
- [ ] Evaluate comprehensibility to broader users and progressive education, select next based on actual research, no every-cluster quota or new media platform.

**M10B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M10C — Improve CLI trust and honest requirements/cost disclosure

> **Requires:** M1A/C and S3 M1F/M2C actual evidence; M10A. **Contracts:** D04,D11,D14,D17,D29.
> **Deliverable:** Approachable source/release/Health/limits/cost and verification instructions for actual product.

- [ ] Audit homepage/docs/CLI/package entry trust questions: actual source/license and release provenance, official install verification, scan/signature/Health indicators vs limitations and local executable code permissions; use confirmed evidence only.
- [ ] Write/implement incremental surfaced disclosures: actual requirements and scope, CLI download/consent, source/release/security reporting, supported OS/runtime/keys/backends/approvals and available controls, no implicit confinement claim.
- [ ] Distinguish free discovery/deterministic import/local authoring from paid plans/inference/external service; current verified pricing/requirements and model choices where relevant, no hidden spend or promised savings.
- [ ] Verify actual instructions and negative missing control/unsupported target; no badge equals security or open-source promise unsupported; route genuine new trust blocker M18, native core failures fixed by owner.
- [ ] Review with Zack and S5 for recognizable trust scenario/transparent founder narrative, no false verified claim.

**M10C exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M10D — Give no-result and unsupported users a useful next path

> **Requires:** M2 public and M4 guidance; M10A; private/hybrid where actually released. **Contracts:** D05–06,D10–12,D26,D29.
> **Deliverable:** A user/agent can refine, inspect, learn, move on or choose native setup, without forced signup.

- [ ] Audit Explore/package detail/docs/host Skill/Developer available paths; distinguish zero vs denial, ambiguity/no-fit and missing readiness where authorized, no existence leak.
- [ ] Implement scoped useful next actions (refine, inspect, link exact Registry/docs, authorized install only if helpful, optional package creation for useful missing capability, move on), actual accurate availability/cost/requirements.
- [ ] Test newcomer no CLI, declined install/auth, no match, unsupported/disabled capability, private denied and native-ready paths, accessible UI/copy; no mandatory conversion/publish, no hidden collection.
- [ ] Use D06 only approved optional correlation/outcome, record true unknown/zero and relevant feedback through Stage 5 qualification; educational search results M17 only justified.
- [ ] Verify actual entry links from integration and proof and safe customer actions; document limitations and preserve adjacent UI/SEO/contracts.

**M10D exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M10E — Learn from scenarios and sharpen the initial experience

> **Requires:** M10A–D as relevant to available features; S5 M9/M14/M15 learning owner. **Contracts:** D03,D06,D28–29.
> **Deliverable:** Evidence of whether people understand real value, trust and prerequisites; actual revisions or remaining blockers.

- [ ] Use real scenario comprehension and adoption-friction evaluation with approved audience/data, independent vs progressive assets, real baseline and outcome interpretation; no claim broad market based on sample.
- [ ] Ask whether audience understands job, AgentPM vs harness/hosting, switching/installation/permissions/cost, actual next action or no fit; include nontraditional users and low-code composition.
- [ ] Compare current and incremental copy/route/proof, record verified observations/unknown/negative, not just conversion; feed approved qualitative/quant signals to S5 and candidate activation only after qualification.
- [ ] Refine actual touchpoints and shared Skill docs where warranted, scope further assets/changes explicitly; no full redesign or every sample support.
- [ ] Owner accepts portfolio scope, proof links and evidence of released vs illustrative claims, ongoing distribution/maintenance owner.

**M10E exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 11: Integrated verification and finite closeout (M11)

**Classification:** Foundational.  
**What we are doing:** Check that the experiences agreed in Stage 4 actually work together and close the stage with a clear remaining opportunity list.  
**When:** After required core and approved bounded dispositions; no need full S3/5 or dormant activation.  
**Founder check — what finished looks like:** One release/evidence matrix, verified supported user journeys and honest limits, next work routed to the correct owners.  
**Scope note:** No duplicate test factory; reuse accepted individual proof, rerun integration/affected regressions where required.

### M11A — Verify integrated adoption contracts and supported outcomes

> **Requires:** M1–M10 actual required scope/accepted experiment dispositions. **Contracts:** D01–29.
> **Deliverable:** End-to-end acceptance matrix for supported current release bands.

- [ ] Trace every D01–29 to corresponding AC/T/R, task/split, code revision, actual deterministic/real manual evidence and independent review; record unverified/fixture-only/unsupported and explicit scope decisions.
- [ ] Run integrated paths from public no CLI discovery+Skill to supported native Tool/Skill/Knowledge and Agent direct/local MCP, no-fit/denial/progressive setup, deterministic import/ordinary lifecycle/real pilot, authorized Template job and directory/journeys; use exact supported versions and real proofs.
- [ ] Check authorization graph and exact identity/standard/readers, search fallback/index/privacy, approval/credential/target and no auto external MCP provision, host config/legacy behavior and actual cost/limits. No unresolved blocker advertised as supported.
- [ ] Review release status separately, actual dependency/candidate vs release rules and performance/operating/coverage; missing required real proof blocks affected claim unless scope explicitly changed.
- [ ] Confirm no duplicated owner/source/contracts, same shared proof/work and S3/S5 updates; independent Claude review and actual fixes, not blanket all-repo tests for unrelated changes.

**M11A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M11B — Review demand-triggered candidates and ongoing ownership

> **Requires:** M11A evidence, S5 qualification; applicable actual changes. **Contracts:** D01,D06,D21–22,D26–38.
> **Deliverable:** Recorded next-decision status for all M12–M20, no automatic activation.

- [ ] For each candidate record dormant/qualified/declined/alternate/authorized scoped status, concrete or missing evidence, actual prerequisites/cost/risk and next review/owner; absent demand is not passed implementation.
- [ ] Check activated tasks if any against companion-approved D/AC/T/R/verification, actual owner decision and release approval; unresolved candidate cannot silently block unrelated core closure.
- [ ] Link relevant S5 work/opportunity/learning and S3 owner handoffs, actual G3/4/7 gates/candidate scope status, continued proof and maintenance/curation ownership.
- [ ] Review known limitations and actual opportunity routing including negative outcomes/no-match, privacy/unknown; no invented demand, adoption or paid service.
- [ ] Zack chooses priorities, deferral or successor scope; stage remains finite even if candidates preserved.

**M11B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M11C — Close Stage 4 with owner-approved evidence and next portfolio handoff

> **Requires:** M11A/B, actual release decisions. **Contracts:** D01–38 (dormant criteria disposition only unless activated).
> **Deliverable:** Accepted finite Stage 4 scope, evidence and handoff for ongoing parallel work.

- [ ] Produce concise public sanitized completion/release matrix and private evidence links with exact revisions, AC/T/R disposition, verified actual versions, unverified/unsupported and experiment decisions, no stale claims.
- [ ] Confirm actual cross-stage amendments/owner/dependency/freeze/reader and coverage/billing status, known unresolved issues and separate work selection; no other stage checkbox changed merely by S4 closure.
- [ ] Confirm baseline and comparisons, meaningful user paths and trust/requirements, all required core verification or owner-approved changes; no quota buyers/installs/partners, no dormant feature requirement.
- [ ] Independent Claude review; Zack explicitly accepts finite Stage 4 with limitations/release authorization as applicable, and chooses next portfolio activity. Preserve records and update actual stage status only after acceptance.

**M11C exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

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
> **Deliverable:** Scoped companion defining immutable release grant and current eligibility, not generic transfer.

- [ ] Document concrete agency/client job, alternatives, actual plan/namespace/role/delete/access models; Team-to-Team only active both ends, explicit package release grants, no publish power or automatic future version.
- [ ] Specify grant/revoke/acceptance/restore/current entitlement authority and caches, direct/transitive private independently authorized graph, no failed successful lock, private release-aware search/asset and lineage access.
- [ ] Clarify source/license/ownership vs install access, current offline/local retention and operational handover; source right required for independent ordinary derivation, no branch under existing identity.
- [ ] Owner approves data migration/compatibility/roles, UI/API/CLI decisions and test threat model; do not add sharing to billing migration or new org hierarchy by default.

**M12A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M12B — Implement and verify approved exact release sharing

> **Requires:** M12A explicit approved scope; native auth and entitlement actual. **Contracts:** D04,D30.
> **Deliverable:** Package-specific immutable grant works for two clients with current independent access.

- [ ] Implement only approved native Registry authority/grant and asset/dependency checks, caller namespace membership and explicit release selection; search/inspect/cache may show only authorized shared release versions, not canonical future/latest/provenance.
- [ ] Verify agency owner and two eligible recipients, public deps and separately authorized private deps, denied missing direct/transitive deps incl frozen/cache acquisition, unrelated/non-Team/invalid caller no leak, ordinary installs unaffected.
- [ ] Test issuing source 1.0.1 does not grant it, explicit future share distinct; client stops paying loses incoming acquisitions, agency stops paying all outgoing clients lose access, no installed byte recall; restored eligible unrevoked grant and revoke while suspended.
- [ ] Confirm no namespace/ownership/publish authority granted, secure entitlement invalidation and audit/visibility, no cost/pricing or deletion semantics expansion beyond approved contract.
- [ ] Document supported local/offline/cache and access change semantics, real exact release authorization evidence, independent review.

**M12B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M12C — Enable rights-aware derivation and first-class handover

> **Requires:** M12A/B applicable; actual recipient rights/source and approved scope. **Contracts:** D02,D04,D12,D30.
> **Deliverable:** Recipient-owned ordinary derived identity/version history and evidence of operational handoff.

- [ ] Define origin/lineage visibility and authorized source/license/consent, derive into client's own namespace ordinary package, no client edits canonical release history or auto sync to agency/other client.
- [ ] Verify agency and both clients can independently publish 1.0.1 under their own distinct identities (only authorized test publication), exact graphs and inaccessible lineage redaction; artifact-only recipient cannot be promised source/change right.
- [ ] Implement/verify scoped handover flow/record: exact grant/graph, recipient config/keys/permissions, source/license/maintenance and actual install/run proof using their own approved environment, clearly optional rights transfer separate.
- [ ] Test revoke/lapse before acquisition and inaccessible private deps; no cross-client leakage, no incoming source copy, preserve normal lifecycle and local bytes. Record outcome and maintenance, actual customer learning not invented.
- [ ] Owner approval for any real share or release; further true ownership transfer or org abstraction separate evidence.

**M12C exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 13: Advanced import and migration (M13)

**Classification:** Dormant — qualified additional source/complexity.  
**What we are doing:** Help someone bring harder existing capabilities or an entire workflow in incrementally when simple import is not enough.  
**When:** M6 existing supported paths fail actual need; approved source/data rights and cost; real native local paths.  
**Founder check — what finished looks like:** An approved additional importer or assisted project analysis produces ordinary usable packages, with honest unsupported/loss report.  
**Scope note:** Not all frameworks/kinds, no mandatory model or rewrite.

### M13A — Qualify specific source format and plan

> **Requires:** Candidate gate, M6A–E actual tested scope. **Contracts:** D19–21,D25,D31.
> **Deliverable:** Small reviewed candidate with source selection, difficulty and actual expected outcome.

- [ ] Classify Level 1/2 unavailable extension vs Level 3 project analysis vs Level 4 framework migration; prove actual barrier and alternatives, selected capability boundaries, rights/private data/provider budget.
- [ ] Choose specific source/kind(s), native target/standard, input contract/dependencies, placement/source preservation and preflight loss/unknown; optional inference only approved and manual/external/Developer equivalents.
- [ ] For Vector consider native chunk/embed or validating supplied chunks/vectors with model/dimension/metric/version; Profile/Context explicit inputs; Memory/Loop semantics and actual data separate, no universal conversion.
- [ ] Write companion bounded implementation/test and actual approval, not entire repo auto-conversion.

**M13A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M13B — Implement only selected importer and prove native output

> **Requires:** M13A approved scope; relevant S3 local/runtime/standard. **Contracts:** D19–21,D25,D31.
> **Deliverable:** Selected incremental ordinary artifact and real proof/limitations.

- [ ] Extend shared plan/input/apply/report, preserve path safety/license/source truth, no unknown code analysis execution or wholesale refactor. Reuse native manifest/dependency/authoring; distinguish deterministic steps and explicitly approved cost/data inference.
- [ ] Test exact selected source fixtures incl missing/ambiguous/unsupported semantics, private/unsafe content and decline, human/programmatic equivalent, model/provider failure if used.
- [ ] Verify actual native lint/package/resolve/install/execute or compatible bridge and maintenance, report loss/unverified real runtime not equivalent by format; no automatic publish.
- [ ] Return qualified owner outcome, actual cost/permissions and limits, S5 opportunity learning; defer other sources.

**M13B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 14: Maintainer claim-and-publish (M14)

**Classification:** Dormant — willing maintainer with specific last-mile friction.  
**What we are doing:** Let a willing maintainer review an already prepared non-public artifact, select their namespace, and publish without requiring CLI setup in the very first step.  
**When:** Actual consented high-touch import/PR proof and observed remaining friction; M6 and native public/private publisher contracts.  
**Founder check — what finished looks like:** A genuinely authorized maintainer can review exact artifact, claim their own namespace and deliberately publish; can maintain future versions normally.  
**Scope note:** No automatic publication, identity/namespace claim by link alone or bypass normal validation.

### M14A — Design pending artifact and consent flow

> **Requires:** Candidate gate; M6D/E, S5 maintainer opportunity. **Contracts:** D04,D12,D21,D32.
> **Deliverable:** Approved exact pending/private artifact lifecycle and real namespace/authority review.

- [ ] Validate genuine willing maintainer and appropriate rights, last-mile friction and current alternative, choose smallest signup/namespace selection/review path without immediate CLI.
- [ ] Define pending artifact integrity/version/preview/license/attribution, invite identity/account/namespace authority, roles/entitlement, expiry/revoke/replay/decline/conflict, non-public visibility and explicit final publish.
- [ ] Use native validation/scanning/signature/ordinary publish semantics as authority; do not mint ownership or implicit consent, private artifact access scoped. Owner approves UI/backend companion/security checks.

**M14A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M14B — Implement and prove approved claim flow

> **Requires:** M14A approved scope; actual native Registry/publish. **Contracts:** D04,D12,D32.
> **Deliverable:** Verified invited maintainer controlled exact artifact and ordinary release.

- [ ] Implement selected pending state/invite/review/claim/explicit publish flow with native validation/authorization, no public exposure or sign-up auto-publish, safe failure/retry.
- [ ] Test wrong identity/namespace/expired/replay/revoke/decline/conflict, invalid artifact/private dependency, review mismatch, no upload on signup; authorized exact receipt and future ordinary CLI lifecycle if explicitly approved.
- [ ] Verify actual rights/provenance, status/audit and no privacy leak; record real maintainer outcome/unknown and cost/effort, no mandatory external contribution or automated outreach.

**M14B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 15: Expanded external-host integration management (M15)

**Classification:** Dormant — proven setup/management barrier.  
**What we are doing:** Make it easier to connect/manage AgentPM in other hosts or repeatedly manage persistent host references when manual/bundle setup is not enough.  
**When:** Actual repeated setup/update/rollout friction after M4/M5 or qualified new host.  
**Founder check — what finished looks like:** Supported native host manager/adapter previews changes, respects scope, and can update/remove only its own configuration.  
**Scope note:** Do not make initial M4 setup or both M5 Skill modes dormant; no all-host matrix.

### M15A — Qualify target and management operation

> **Requires:** Candidate gate; M4C/M5C real proof. **Contracts:** D10–11,D15,D25,D33.
> **Deliverable:** Approved smallest host automation or new supported target.

- [ ] Collect actual repeated friction, host version/layout/config/access/Skill/transport support, manual/bundle alternatives and required identity/ownership. Decide user/project/organization scope.
- [ ] Specify preview/consent, merge/ownership/status, JSON and actual safe update/removal/rollback/error, version and credential strategy; illustrative connect/disconnect names not fixed.
- [ ] Review with Zack actual effort/trust and current contract; approve only targeted operation, no auto install/plugin all hosts.

**M15A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M15B — Deliver compatible scoped host lifecycle

> **Requires:** M15A approved scope. **Contracts:** D11,D15,D25,D33.
> **Deliverable:** Actual host connection/projection and recovery without collateral writes.

- [ ] Implement chosen native adapter/operation on shared contract, exact supported host, opt-in scope, detect existing entries/versions, preview and safe merge, owned metadata; do not copy secrets or write unrelated globals.
- [ ] Test fresh/pre-existing/config conflict/unsupported host, decline, idempotent reconnect, version update and rollback/disconnect only owned entries, permission/credential errors, actual connection/use.
- [ ] Document actual unsupported versions, proof/setup time and maintenance; track S5 outcome, no claims other hosts supported.

**M15B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 16: Additional interoperability and ecosystem participation (M16)

**Classification:** Dormant — distinct qualified role/partner/format.  
**What we are doing:** Show a second meaningfully different interoperability use, or support an independent ecosystem builder.  
**When:** Qualified distinct useful need after real M7/M9, not just another similar coding agent.  
**Founder check — what finished looks like:** A real visualization/docs/authoring/Runner or other verified bridge/export with clear scope and meaningful outcome.  
**Scope note:** No universal exporter/plugin/runtime or framework-specific SDK sprawl.

### M16A — Qualify distinct ecosystem need and contract

> **Requires:** Candidate gate; M7/M9, actual standard/reader availability. **Contracts:** D02,D22,D25–27,D34.
> **Deliverable:** Role-specific proposal with actual partner/user need and maintenance expectation.

- [ ] Select distinct candidate profile, actual use/job and source permissions, alternatives, native reader vs bridge vs independent export/actual Runner, supported APDS/target and required fidelity.
- [ ] Define report/fixture/actual verify and scope of external independent code/AgentPM backend authority; no overclaim partnership, conformance or mandatory external distribution through AgentPM.
- [ ] Decide whether existing SDK/CLI/contract sufficient; only justify new bounded external operation protocol if real missing seam. Review risk, output/network/secret boundaries and cost; owner approval.

**M16A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M16B — Prove the approved independent integration

> **Requires:** M16A explicit scope; actual supported target/readers. **Contracts:** D02,D22,D25–27,D34.
> **Deliverable:** Actual useful role-specific output/bridge and truthful report.

- [ ] Implement only justified native example/seam or collaboration using shared lifecycle and describe/analyze/generate/report/verify, human/JSON, origin/unknown/loss/essential refusal.
- [ ] Test real target/version/fixture, unauthorized input/output/secret/invalid contract/failed verify and correct artifact identity; do not install external code automatically or claim sandbox.
- [ ] Verify target useful result, support/maintenance and scope proof with real role, optional badge via review not automatic endorsement; record actual relationship/unknown and S5 feedback.
- [ ] Route future standards and other pilots only on evidence, no generic plugin loader/new kind.

**M16B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 17: Expanded discovery and recommendations (M17)

**Classification:** Dormant — demonstrated relevance or education gap.  
**What we are doing:** Help users find complementary packages, capability metadata or relevant educational scenarios when initial discovery proves insufficient.  
**When:** Actual D03 benchmark or qualified unmet need; M2/M3 evaluated baseline.  
**Founder check — what finished looks like:** Measured improvement to shared authorized discovery without forcing more recommendations.  
**Scope note:** No universal graph/recommender or mandatory capability fields/new APDS.

### M17A — Select justified expanded evidence or result type

> **Requires:** Candidate gate; M1B/M3 results, M9/M10 actual records. **Contracts:** D03–08,D26,D28,D35.
> **Deliverable:** Specific evidence gap and reviewed smaller improvement, not a second search engine.

- [ ] Analyze real false negatives/positives, missing descriptive data, relation/educational need or integration discoverability; compare better initial docs/lexical/manual routes and author burden.
- [ ] Specify optional capability metadata or supported relation/composition/evidence/result type, exact version/auth/index policy and UI/host representation; educational scenario and integration edges distinct from package.
- [ ] Agree benchmark additions and held-out comparison, privacy and cost, owner decision; any authored APDS change via proper S3/future standards owner, never mandatory unapproved schema.

**M17A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M17B — Implement and verify approved discovery improvement

> **Requires:** M17A approved scope. **Contracts:** D03–08,D26,D28,D35.
> **Deliverable:** Useful measured addition, safe fallback and permission-aware result.

- [ ] Extend shared canonical search/document/index/projections, optional metadata backward compatible, scoped relations or distinct educational result with real proof links/status; no forced server action.
- [ ] Test old/new corpus and no-fit, exact filters/private permission/revocation/leak/fallback, payload/cost and human/agent confusion; maintain actual index rebuild/version identity.
- [ ] Document measured outcome/limitations and disposition; actual evidence tied to S5 learning, no adoption inference or automated publishing.

**M17B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 18: Expanded runtime trust and isolation (M18)

**Classification:** Dormant — qualified trust or control blocker.  
**What we are doing:** Provide a justified stronger local execution boundary when existing trust controls are not enough for a real user need.  
**When:** Actual accepted M2C findings or qualified blocker beyond obligated fixes.  
**Founder check — what finished looks like:** Supported target-specific mitigation with demonstrated refusal when mandatory protections cannot be enforced.  
**Scope note:** No broad arbitrary-code safety claim or generic sandbox commitment.

### M18A — Qualify mitigation and supported environment

> **Requires:** Candidate gate; S3 M1F/M2C and M1C actual trust/authorization. **Contracts:** D04,D14,D17–18,D29,D36.
> **Deliverable:** Threat/control feasibility plan and explicit scope.

- [ ] Identify actual unauthorized data/process/network/files/credential/approval threat and affected targets, existing controls, alternatives; obligated native defects fixed regardless of candidate.
- [ ] Evaluate actual feasible control and compatibility/cost/permission on selected OS/runtime; distinguish mandatory deny vs optional, fail closed if required unavailable, no blanket confinement claim.
- [ ] Review fixture/negative test and deployment/trust messaging risks with Zack, approve specific mitigation or defer; cloud tenant isolation separate.

**M18A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M18B — Implement/verify approved stronger boundary

> **Requires:** M18A approved target and native owner. **Contracts:** D14,D17–18,D29,D36.
> **Deliverable:** Actual supported control and tested limits, not a new security badge.

- [ ] Implement only approved native mitigation, no bypass or implicit weakening; preserve old authorized workflows and documented unsupported targets.
- [ ] Test actual target/process/workspace against safe controlled negative permission/resource/egress cases and required-protection unavailable refusal, regression of native execution and trace; no unsafe test targeting others.
- [ ] Record exact tested protections/limits and false claims to avoid; update verified trust guidance and S5 evidence, no other target implication.

**M18B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 19: Managed Tool execution / private paid MCP (M19)

**Classification:** Dormant — qualified willingness and managed execution feasibility.  
**What we are doing:** Let paying users compose Tools into a remote private authenticated MCP endpoint without operating a local server, including agency client access.  
**When:** Real demand/paying job, feasibility/security/cost/provider decision and explicitly scoped approval; D04 and M12 only where shared Tools in approved scope; S5 billing remains independent.  
**Founder check — what finished looks like:** Consumer chooses compatible Tools, AgentPM makes deployment ready, endpoint authorizes intended callers, ordinary CLI executes exact packages in suitable environments.  
**Scope note:** Internal first-party feasibility is not intended customer catalog restriction; no public arbitrary execution or provider/pricing/production commitment.

### M19A — Qualify real use and product / paid entitlement boundaries

> **Requires:** Candidate gate; M1C, D29 actual trust, S5 research/billing owner. **Contracts:** D01,D04,D30,D37.
> **Deliverable:** Reviewed small paid private use/agency case with actual demand and cost/security questions.

- [ ] Compare local CLI/serve, user-hosted MCP and managed convenience; qualify actual paid user/agency job, composition of Tools, desired sharing/access and acceptable requirements/cost/latency; no inferred pay willingness.
- [ ] Define logical deployment owner and authorized consumers, private authenticated initially, exact package assets/Team grant scope where applicable, endpoint auth distinct from install/publish and client access; desired AgentPM subdomain subject to actual feasibility.
- [ ] Select internal first-party capped feasibility scope (not eventual catalog restriction), eligibility progression for approved compatible third-party/authorized private/shared Tools, actual no-downtime/idle goals not promises. Public/customer cloud separate.
- [ ] Document architectural/security/operating and business constraints, actual provider options and cost risks, dependency owner; review with Zack before any deployment/spend, no billing migration expansion.

**M19A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M19B — Design target-aware native execution and tenant security

> **Requires:** M19A approved feasibility scope; actual native runtime/CLI package graph. **Contracts:** D02,D04,D30,D37.
> **Deliverable:** Reviewable deployment design for logical server and independently compatible Tool environments.

- [ ] Audit actual release target variants OS/arch/ABI/runtime/deps and separate Tool invocation contract; plan per-Tool placement in compatible isolated workspace/container/environment, group only where safe, never imply shared state/files/credentials across independent contexts.
- [ ] Use ordinary CLI Manager/Runner/serve execution and exact pinned graph/revision, not expose local server directly or build another resolver. Define actual allowed targets/reject unsupported, deploy readiness AgentPM verifies, review user requirements and lifecycle/rollback/teardown.
- [ ] Threat model untrusted Tool/build/code/egress/metadata/SSRF/filesystem/process/tenant secret/data and credential misuse, scope deployment-owned secret storage and per-Tool need, endpoint auth/headers or OAuth actual support, quotas/concurrency/cancel/timeouts/storage/network/log redaction and incident controls.
- [ ] Define entitlement/share access on acquisition and future endpoint/run/revocation, separate owner/client credentials, cache/data retention/deletion, audit/monitoring and error readiness; no cross-tenant leakage.
- [ ] Compare container on-demand/provider availability/cold-start and actual cost build/idle/runtime/egress/support/metering, rate and cap. Approve actual feasibility environment/budget and negative tests; no general hosting guarantee.

**M19B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M19C — Run a capped first-party feasibility experiment

> **Requires:** M19B architecture/security/cost and explicit spending approval; controlled targets/data. **Contracts:** D02,D04,D37.
> **Deliverable:** Actual mixed compatible Tool collections execute through native CLI under tested bounded conditions.

- [ ] Use controlled first-party allowed exact release(s) with different compatible targets/env/deps where feasible, native install/execution, deployment-owned fixture credential and private endpoint in approved environment only. Do not admit customer arbitrary code/data.
- [ ] Verify AgentPM-owned readiness, actual logical Tool list/inputs/results, proper per-Tool environment selection and unsupported target refusal, no implied shared filesystem, stale version or cross-deployment secret/state.
- [ ] Test unauthorized caller/client/revoked/grant/entitlement control as scoped, resource/time/concurrency/deny/failed readiness/startup/retry/cancel, actual scoped isolation and egress/secret negative cases, no leakage in logs.
- [ ] Measure actual cold-start/runtime/idle/build/store/network/cost and quota/teardown behavior incl failures, cleanup/retention and observed limitations. Record actual provider/version tests, not promise all arches or production readiness.
- [ ] Review outcome and further security requirements with Zack/Claude; first-party proof alone does not approve any real arbitrary Tool endpoint or pricing.

**M19C exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M19D — Only if separately approved, prove eligible customer-composed private pilot

> **Requires:** M19C actual proof, separately scoped product security/tenant/provider/billing/entitlement/usage and owner approval; M12 if sharing. **Contracts:** D04,D30,D37.
> **Deliverable:** Approved narrow paid private pilot uses eligible authorized user-selected Tools and actual client access.

- [ ] Define actual supported eligibility/targets and controlled compatible third-party/private/shared releases, review licenses/rights and all graph current permissions; not first-party-only product scope or every target automatically.
- [ ] Implement minimal UI selection/composition/deployment revision/readiness/auth/control and supported endpoint naming, deployment-owned secrets and explicit role/client access, independent environment placement. Verify native CLI is execution authority.
- [ ] Test real approved user composition and agency-client private authorization, eligible client composing authorized shared Tools (if M12 active), no cross-tenant data/credential use, revoked access/new acquisitions and explicit rollout/rollback/deletion; actual unsupported releases/failure.
- [ ] Implement only separately approved payment/usage/limits contract if necessary using actual billing authority, idempotent metering and cost controls; no price change or billing migration disruption implied.
- [ ] Record operational, security and commercial evidence/limits and independently reviewed pilot acceptance; any wider Catalog/public launch or customer-owned cloud separate.

**M19D exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Milestone 20: Managed complete Agent execution (M20)

**Classification:** Dormant — separate complete remote Agent need.  
**What we are doing:** Explore executing a complete specialized Agent remotely without operating Harness locally.  
**When:** Separate qualified paid use and security/cost scope; actual native Harness/readiness; M19 lessons if available, not automatic dependence/activation.  
**Founder check — what finished looks like:** Authorized bounded complete Agent run with exact composition, model/provider/approval/trace and cost isolation remotely.  
**Scope note:** Not an arbitrary public Agent host or mandatory extension of managed MCP.

### M20A — Qualify independent remote Agent use and semantics

> **Requires:** Candidate gate; M5E/F actual supported Run contracts, M19 learnings if relevant. **Contracts:** D02,D04,D17,D38.
> **Deliverable:** Separate reviewed complete-Agent remote feasibility plan.

- [ ] Qualify actual customer/job need vs local delegation/self-operated route, scope supported input/result/config/credentials/model/provider/cost, session/run/phase/memory/knowledge/approval semantics and data/persistence/retention.
- [ ] Reuse native Manager/Runner/Harness and appropriate target placement, distinguish Tool-only MCP vs entire Agent, endpoint transport not prematurely coupled; threat/cost/tenant/resource/caller rights and entitlements.
- [ ] Specify actual provider/interaction/approval and refusal if human gate unavailable, trace/error/cancel/budget, tenant data and deployment-owned secrets, paid/private eligibility. Separate customer-cloud/public/publisher fees.
- [ ] Owner approves separate feasibility and scoped test/budget; no code or launch based only on M19 success.

**M20A exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

### M20B — Prove scoped native remote complete Agent run

> **Requires:** M20A explicit approved experiment; specific native prerequisites/isolation. **Contracts:** D02,D04,D17,D38.
> **Deliverable:** Verified real representative remote native Run or evidenced rejected feasibility.

- [ ] Run approved exact ordinary Agent composition with actual configured model/provider/job input, scoped authorized data/tenant/workspace/backend and native trace/output; no rebuilt loop or hidden shared state.
- [ ] Verify terminal/failed/cancel/timeout/approval-required, revocation/entitlement and credentials/isolation/Resource limits/retention, actual per-Tool target placement as relevant, cost/cold start and teardown.
- [ ] Record actual useful result, measured cost and security boundary caveats, unverified cases; compare realistic local alternative; no production claim or automatic paid expanded product.
- [ ] Zack decides defer/alternative/next approved scope, independent review; wider customer cloud, public and billing decisions separate.

**M20B exit:** Deliverable and linked AC/T/R verified in the affected scope, evidence/limitations and actual review disposition recorded; Zack approval for release or other gated action.

## Planned cross-stage amendments (follow-up planning step, not Stage 4 implementation)

Zack approved explicitly coordinating both planning sets, not overwriting completed milestones or silently expanding other stages. Do after Stage 4 four-file review and explicit authorization; verify latest main and exact D/AC/T/R/help/records before edits. Preserve S3's 101 existing slice IDs (sub-splits under parents), S5 accepted M2C, current completed task boxes, gates, accepted M1 records/release requirements and scope; add later handoff links rather than retroactively reaccept. One implementation per shared service. Amend applicable test/review and actual AC definitions only when scope/contract affected; shared portfolio prompts synchronize the three guides, not create additional independent gates.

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

S5 upcoming tasks map: M3A/B future provider/entitlement awareness only; M4A/M5 actual work routing links; M6C recurring allowed missions; M9A/B scenario/interview; M10A–C actual demand/zero/supply routing; M11A maintainer PR/fast-track hypothesis; M12A–C agency/organization/mobility and managed endpoint demand/urgent choice; M13A/B ecosystem/directory/badge/distinct pilot; M14A–D early creative proof/scenario and distribution; M15A/B first-class external MCP+Skill and independent capability-routing hypothesis; M16A–D approved coverage/trace/outcomes/gaps; M17A–C actual dogfood; M18C handoff. Preserve two approval gates, real source/rights/cost/permissions, no automatic outreach/collection/publication. Actual B1 operating loop remains key strategic priority, not technical launch prerequisite to R1. S5 M3A–D independent deadline lane. Update mapped T/R and owner guide; do not reopen accepted M2C merely to link these files.

### Stage 5 mission / learning seeds (configuration of existing system, not new subsystems)

Ongoing OSS opportunities: selected reusable functions/Skills, maintainer-controlled publication, recurring barriers and consented PR/proof. External agents: ordinary development work, relevant discovery/abstention/repeated rebuilding, specialized independent model delegation, actual setup/trust/privacy and provider costs. MCP Templates: repeated job across broader business, enterprise, startups, research and technical users, creative combinations and actual new-component gap after flagship gate. Organization: agency multi-client private access, exact updates, rights-aware derivation, real operational handoff and vendor-independent source. Ecosystem: visualization/docs/authoring/inspection/Runner and maintainer affinity, actual independent integration and badge. Managed: concrete paid private remote Tool use, agency clients, need for separate hosted Agent and actual alternatives; no cloud cost to research. Scenario studies: independently understandable before/after, broad audience comprehension and choice, trust/security/cost and no-result. Reuse missions/evidence/two gates, configure recurring research when M6C ready; manual safe approach first. Actual qualification record links relevant ID and approved owner or deferral, no automatic feature/tracking.

**Planning artifact handoff:** four files here are repo-ready proposal. Select repository directory and branch with Zack; then targeted S3/5 amendments, shared sequencing companion (extends current Stage 3→5 guide), final cross-document reconciliation and owner approval. Actual source changes only in their authorized implementation PRs.
