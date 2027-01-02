# Tasks

Stage 3: Proof & Flagship Experiences. Companion [spec.md](spec.md) is the source of binding decisions D01–D35 and acceptance criteria S3-AC-01–35; [test-plan.md](test-plan.md) and [review-checklist.md](review-checklist.md) define corresponding T-01–35 and R-01–35. IDs M1A–M20A preserve the approved implementation map (101 independently reviewable slices). This targeted third planning revision preserves scope, detailed implementation checklists and the 101 slice IDs, and refines release sequencing, experience acceptance and cross-document change control following Codex/Claude review. This follows the Stage 2 Category-Enabling Hardening handoff structure on cli/main, with smaller slices for this larger cross-repo effort. Codex implements; Claude Code reviews independently; Zack accepts and authorizes releases. No planning-chat access required.

## Execution rules and sequencing

- Work one independently reviewable slice at a time; split further (e.g. M14A-1) if a slice contains independently verifiable changes. Preserve parent ID, dependencies, ACs, output and gate; record split in progress/evidence rather than collapsing into a large PR. Do not mark a parent complete until its required children pass.
- Dependencies below mean implementation/evidence prerequisites, not that all related artifacts must have been published. Use local/candidate fixtures and compatible development branches for contract probes and integration. Reconcile actual main revisions and contracts before work. Some source discovery, design and fixtures may proceed earlier; do not release a dependent package until its actual dependencies, standard and consumers are available.
- For every milestone: read linked D/AC/T/R, inspect relevant main and prior evidence, record decisions and scoped repo changes, add positive/negative regression tests, run applicable commands and manual verification, report explicit unverified cases, open small PR(s), get independent Claude review, resolve findings, Zack acceptance when needed. Track evidence by milestone and repository commit/PR, not only a prose assertion. Each slice's checkbox group is implementation work, then its named exit gate includes these common requirements.
- **Owner manual testing from M2A onward:** Complete builder verification and resolve Claude review first. After Claude review passes, wait for Zack to request preparation of his manual-test setup; do not create or start that setup automatically. When requested, consult the Stage 2 Category-Enabling Hardening setups for the appropriate format and prepare the scoped environment/instructions, then retain Zack's results and acceptance separately from builder/Claude checks. This ordering does not waive required builder tests or assign owner-only interactive checks to automation.
- **Stage 3 evidence convention:** Keep detailed verification records, sanitized Run/event captures, preflight/usage/cost evidence and private cross-stage handoffs in private `agentpm-dev/intelligence`, under `records/2026-12-24-proof-and-flagship/<milestone>/` (access required); keep sanitized public engineering summaries and progress links in this CLI spec directory, while product code and synthetic fixtures remain in their owning repositories. Secrets and retention-restricted raw content remain outside Git, including private Git.
- Do not blanket require every repo test for a narrow slice; test affected surfaces and adjacent contracts; integration gates require cross-repo checks. Never mark a test pass based on a mock when a real run is required. Production deployment, real publish, paid capacity, external mutations, disclosure or outreach require owner approval. Real model spend bounded by M1B.
- Conditional milestones (M3C, M7E/F/G, M18B and optional aspects described in spec) close with actual investigation evidence, decision and owner review or appropriately implemented/tested scope. Required underlying behavior cannot be silently made conditional. Other open interface decisions must be resolved and recorded in named slices.
- Freeze gate below supersedes literal numerical release ordering. M1G/M6A identify all contract-sensitive work, not merely schema drafting. Candidate use before freeze is local/test/staging, **never official published package requiring unreleased APDS**. Within M10–M16, first make *candidate* dependencies/Tools/Skills/Agent graphs locally available; independently validate and use them, then finish publication-specific tasks after freeze. If an implementation prerequisite references a milestone with publication exit gate (e.g. M13F, M15B/C, M16A), the candidate portion of that milestone is sufficient for pre-freeze probes, not completion of its release checklist. Candidate probe for M16A uses representative Agent composition during M15A/B; final M16A integration follows M15B, avoiding a circular dependency. Actual final journey refinement and product proof may occur later, but every authored contract is exercised before freezing.

- **Incremental delivery:** maintain separate implementation status and release status. A band can be implementation-complete/reviewed but awaiting compatible readers, published dependencies, freeze or owner authorization. Candidate readiness does not make an official dependency available. If a small component is genuinely useful/complete earlier, release independently with its own recorded compatibility/quality gate; if a larger integration needs another slice, postpone that claim, not all other delivery. Do not ship incomplete or unsafe work to meet a date.
- **Priorities if tradeoffs arise:** stage-critical outcomes (see spec D01) protect the thesis, committed improvements may only be deferred with Zack's explicit scope decision, and conditional enhancements require evaluated evidence. Finding a long stage or new parallel demand is not an automatic reason to cut scope. Escalate genuine blockers; smaller release gates reduce the need to compromise.
- **Requirement-change reconciliation:** spec.md controls intended requirements. For material change, Codex records affected D/S3-AC, reason, alternatives, compatibility and impact on current/later release gates; Zack decides and Claude independently checks. Update spec/tasks/test-plan/review-checklist together where affected and re-run relevant consistency/tests (APDS ledger if applicable); no contradictory prose or requirement drift. Keep implementation discoveries, detailed commands, reports and review findings in linked milestone evidence rather than copying mutable reports into all four documents. Candidate freeze revisions require re-opening impacted ledger rows.
- **Documentation proposals during implementation:** Maintain private `agentpm-dev/intelligence/records/2026-12-24-proof-and-flagship/docs-editorial-handoff.md` with proposed additions/updates, existing page targets, exact evidence, release prerequisites and receiving band. Bring it to Zack + Planner under D34 before editing public docs/READMEs; implementation or candidate verification alone is not editorial approval. Technical candidate schema/semantics remain part of their approved implementation scope.

## Default cross-stage execution guide — parallel Stages 3, 4 and 5

This is the shared [Stage 4 execution guide](../2026-12-31-interoperability/tasks.md) in Stage 3 terms; **not a new dependency graph or fixed calendar**. [Stage 5 tasks](../2026-12-26-marketing-learning/tasks.md) and Stage 4 use the same approved guide after companion amendments #156 and #157; verify actual working revisions before selection. Prefix cross-stage IDs S3/S4/S5; choose actual next work with Zack, not milestone-number order. Accepted M1A–G and early enablement remain closed. Practical next-work sequencing context: [Stage 3/4/5 sequencing companion](../stage-3-4-5-sequencing.md); **planning companion only — binding requirements, tasks, verification and review remain in each stage's four-file set**.

| Checkpoint | Default next move | Prompt before next selection |
|---|---|---|
| G1 — start | Historical S3 M1A–C and S5 M1A–B fulfilled; preserve source/proof/inventory and initial real evidence. | Use accepted record, do not reopen or claim new product capability. |
| G2 — shared evidence | Historical S3 M1D/E/M1F/G and S5 M1C/D/M2A–C accepted; preserve M1D/E work and measurement formats and actual handoff. | Confirm any changed input through owner, not a fresh baseline reset. |
| G3 — measurement before exposure | January 2, 2027 or earlier affected exposure: S5 M16A / S3 M18A-1 exact GAP-01–03 coverage/owner/target band, privacy/retention/deletion and blind spots. Preserve GAP-08 unknown and later 04/07 reviews; optional S4 trace not automatic collection approval. | Ask Zack to approve specific scope/verification or explicit not-collected; no retrospective construction or unrelated release/research block. |
| G4 — first operational / product bands | Finish currently authorized work; January 4 owner selection for S5 M3A mandatory billing, M3A–D independent lane with buffer before provider-reported March 31 cessation (verify terms/lead time). S3 1A M2A/B/C then 1B/1C and S5 B1 M4/M5 independent prerequisites, S5 M17A by B1 or earlier useful dogfood. S4 plan reviewed; early baseline/search/trust/scenarios may progress safely. | Ask which approved next slice/owner to select, preserve billing and manual learning before B1/B2. |
| G5 — shared API and freeze seam | Review actual S3 M2C/M11A and proposed B/D split; S4 M1/M2/M3 public/eval, R1 public MCP + Skill independent of full Developer/1.1/private/hybrid if verified. S3 Band 2C, review actual authored needs before M6A/M7/freeze. | Approve proven public subset/owner or retain current dependencies; never bypass actual auth/readers/freeze. |
| G6 — flagship, local and real learning | Actual S3 Bands 4A, 4B/4C/5 and later proof; S5 B2/C/D/E research/opportunities. S4 selected import/bridge on actual native prerequisites, additional official Template only after GitHub gate, directory existing edges or qualified new blocker. | Select independently useful release slice; S4 official MCP expansion after actual M10F/Band 5 proven gate. |
| G7 — continuing portfolio | Weekly and on significant evidence/deadline/failed experiment/release (or urgent Adoption Blocker); cadence changes require Zack’s decision. After S3/S5 closeout continue approved ongoing work. | Give private handoff with actual evidence/versions/WIP/deps/cost/risk and recommendation; Zack decides continue/switch/parallelize/defer/activate. |

G3 is a real decision/coverage checkpoint, not a release date: preserve the accepted January 2 or earlier relevant exposure choice. Only affected collection-dependent claims/exposure gated; no retrospective reconstruction and no automatic new search event approval.

**How to execute this guide from Stage 3:**

- Stage 3 milestone numbers refer to the slices below, not Stage 5. The three plans are a shared evidence-responsive portfolio, not a single renumbered roadmap. Read the current Stage 5 files and exact actual product progress, including its independent billing lane, before setting priorities. Stage 4 now has an agreed companion plan; select actual approved core/evidence-led experiment slice separately. Dormant candidate activation and actual paid/deploy/publish/external action require separate authorization; no Stage 4 coding is authorized by this Stage 3 coordination amendment.
- At each relevant G1–G7 checkpoint, before selecting new work, Codex must actively prompt Zack with a recommended choice and alternatives: continue Stage 3, switch to or parallelize Stage 4/5, select a scoped approved Stage 4 slice or qualify a specific dormant candidate, advance a concrete prerequisite, or defer with rationale. Record his answer, impact, responsible owner, next checkpoint/date and remaining approved independent work. Do not treat silence or a written suggestion as permission to cross the gate. An unanswered decision blocks newly selected dependent work, not already-approved independent work, Stage 5 research or its mandatory billing lane.
- If S5 M1 evidence is not ready when S3 M1D/E formats are drafted, prompt Zack and choose wait for particular evidence, parallel draft/probe and revise, or approve the contract with explicit provisional assumptions/gaps and a dated revisit. Do not fabricate external evidence or require all M1A–D research/Stage 5 app completion. M1F/G can proceed on actual prerequisites. After accepted M1D/E, hand formats and evidence back to S5 M2B/C and explicitly bring up S5 M16A/S3 M18A early; do not quietly proceed to M2 assuming measurement is a closeout-only task.
- Stage 5 M1A creates/verifies private `agentpm-dev/intelligence` before real research. Raw research, participant/contact records, opportunity details, source strategy documents and internal portfolio/decision handoffs remain in that authorized private workspace or private live store; no raw findings, private test data, attachments or private URLs in public cli commits/issues/PRs/logs. Stage 3 receives approved sanitized engineering records, proof/measurement contracts and synthetic fixtures. If the private repo or access is not yet ready, request Zack's help or use approved private local handling; never fall back to public GitHub for real intelligence. Do not move Stage 3 ordinary package/source work out of its existing repos.
- Review S5 M3 billing timeline (provider-reported March 31, 2027 cessation and January 4 owner selection for M3A after current authorized work, verify actual provider guidance/current status) at each portfolio checkpoint until verified cutover. M3 is Stage 5's independent responsibility, not a new Stage 3 product milestone and not gated on APDS or flagship releases.
- For each relevant Stage 3 release ask whether available AgentPM packages/Tools/Skills/SDK/CLI/Runner can immediately provide practical value for S5 real research or enable a meaningful comparison. Provide exact supported version, setup, proof, trust limits and candidate vs released status; Stage 5 M17A–C owns actual dogfooding, not a requirement to force AgentPM use or release a candidate.

## Release band overview

**Two separate sequences.** Implementation order follows the milestone dependency graph and the candidate probe plan. Release order follows independently usable, verified increments and actual compatible readers/standard/dependency availability. The numbered families remain recognizable from draft two; lettered release bands are smaller release/owner-acceptance boundaries, not new milestone IDs. There are 20 planned public release opportunities (including the single APDS freeze/publication release); early enablement and closeout are additional non-product gates. Aim to ship useful work every few days or roughly each week where readiness permits; this is a cadence preference, not a fixed schedule, quota or a reason to skip verification. Multiple compatible releases may be combined intentionally or a ready package may ship as a smaller sub-release. Stage 5 and separately authorized Stage 4 work operate in parallel; follow the G1–G7 default cross-stage execution guide and explicit owner prompts below. The overall Stage 3 duration is not a reason to cut required scope. Record which ready release is next on each stream, including API or reusable packages that need not wait for flagship completion.

**APDS sequencing at a glance:** M2A first proves its bounded candidate for optional explicit bindings; consolidate that same contract in private M6–7 candidate work → advance actual contract-sensitive portions of M8/M9/M10/M14/M15/representative M16A and any necessary Tool/Skill candidates → close reviewed freeze ledger → freeze immutable 1.1.0 and prepare/roll out readers before official 1.1.0-emitting writers/packages → complete dependent official releases and full Developer evaluation. This is not "wait until Band 8 completes." Candidate implementations are not public releases. A 1.0-compatible improvement may ship before APDS freeze if the public version/contract is supported; no default 1.1 emission, canonical publication or public claimed support prior to formal freeze and consumer readiness. Released GitHub (5) precedes released Developer (8), not necessarily all intermediate Tool improvements.

| Gate | Milestone scope | Incremental deliverable | Release prerequisite / sequencing |
|---|---|---|---|
| Early enablement | M1A–M1G | Baselines, decision records, proof plan, operating process; actual early Stage 5 inputs | Non-product gate; M1B thresholds/budget approved now; G1–G4 exchange and early measurement decision. |
| Band 1A | M2A–M2C | Correct exact-version Tool selection, prove explicit publisher bindings as an early versioned candidate, and compatible execution trust fixes. | Release 1.0-compatible fixes independently after actual CLI/SDK dispatch and trust checks. New binding syntax remains candidate-only until D18 freeze/readers; no new authored permission policy. |
| Band 1B | M3A–M3E | Supported modern provider lifecycle, built-in embeddings and meaningful progress/cancellation. | Requires affected 1A implementation. Keep old provider configurations and expose only support actually verified. Built-in embeddings may ship as a further small independently complete release before the remaining provider work if tests and readiness permit. |
| Band 1C | M3F–M3H | Coherent preflight, configuration generation and simpler normal-Agent first launch. | After provider/readiness prerequisites for supported configurations. This is cumulative Band 1 integration; 1A/1B need not wait for it. |
| Band 2A | M4A–M4D | Discrete Runs in continuous threads, durable explicit resume and context budgeting. | Release only if continuation is usable on ordinary Agents with correct privacy/settings and actual working selectors; advanced TUI improvements follow. If UI is not yet usable, retain candidate/internal state or ship explicitly supported headless/host controls separately without advertising final TUI. |
| Band 2B | M5A–M5B | Useful human output and structured machine result, safe next-Run queue and waiting state. | Existing standard behavior only; authored presentation/clarification policy remains candidate M7. Release when generic consumer paths actually work, not pending UI-only wire changes. |
| Band 2C | M5C–M5E | Polished interaction with inspectable execution and context, real generic Harness experience acceptance. | Cumulative Band 2 owner product gate; retain prior useful 2A/2B releases. Complete all applicable Harness Experience Acceptance Scenarios (H1–H8) before signoff; no final Magic Moment claim before owner review. |
| Band 3 | M6A–M7H | Independent multi-version readers and authored structured execution. | M6–7 are candidate implementation/readiness checkpoints, not public 1.1.0 release. Official Band 3 publication is cross-band: after actual contract probes from M8, M9, M10C/D, M14, M15 and representative M16A (see freeze ledger). It does NOT wait for final Band 8 release/marketing or published candidate dependencies. Safe non-emitting compatible reader preparations/1.0 runtime fixes may release sooner; no 1.1.0 public tag/canonical files/artifacts/claims until freeze. |
| Band 4A | M8A–M8F | Author, resolve, test and package a multi-kind unpublished local graph without forced publish. | Advance candidate probes before freeze. Release 1.0-compatible Manager/Runner/SDK local development when independently verified; any behavior requiring new authored 1.1 must wait for Band 3 freeze/release. Do not advertise unsupported mixtures. |
| Band 4B | M9A–M9B | Generic existing-runtime MCP imports, scoped discovery, authorization and readiness. | Advance candidate import probes early; config-based 1.0-compatible hardening can release independently. Authored import emission only after applicable 1.1 freeze; no package provenance claim for external tools. |
| Band 4C | M9C–M9E | Renderable supplied root, legacy fallback and usable generic setup. | Advance real generation/validation candidate probe before Band 3. Release compatible Template/Manager behavior once consumer, artifact and validators supported; if new authored contract required wait for its frozen standard/readers. Cumulative Band 4 integration. |
| Band 5 | M10A–M10F | First released approachable read-only ordinary Template. | Representative candidate GitHub composition precedes freeze, official released proof requires applicable frozen standard and actual published deps. First released flagship before AgentPM Developer (8), not a blocker for compatible independent Tools/API releases. |
| Band 6A | M11A–M11D | Secure reusable discovery/inspection/docs API capabilities at current measured operating envelope. | May move earlier after actual auth/trust/appropriate Registry reader prerequisites. Public subset separately releasable only after M11A, proven B-1 and applicable C/D-1 evidence; full Band 6A retains B-2/D-2 and full parent gates. No Developer-specific API. |
| Band 6B | M11E–M11F | Independent installable discovery, exact manifest/health/docs/standard Tools. | Publish only reviewed independently useful Tools, correct applicable standard/readers and safe actual auth/API from 6A; no need for Developer or Knowledge package. |
| Band 6C | M12A–M12D | Narrow generic reusable read/search/write/process/conversion/chunking packages. | Review and publish independent ready package clusters in 1.0-compatible form when appropriate; do not hold read-only Tools behind unrelated write/process fixes or frozen 1.1 declarations. Each mutation capability needs actual enforcement claims and tests before its release. |
| Band 6D | M13A–M13C | Reused Manager lifecycle Tools with guarded optional publication. | Release local author/inspect/install/lint/package Tools when complete; publisher Tool may be independently withheld until actual applicable approval/auth/distributability prerequisites pass. No unreleased authored policy claims. |
| Band 6E | M13D–M13G | Actual run/headless/SDK tests and Knowledge/Memory lifecycle/inspection capabilities; verified inventory. | Cumulative Band 6 integration. Publish independently ready packages with supported standard; use candidate local dependencies for freeze probe, do not wait for Developer. Final inventory and release-specific proofs trace exact versions. |
| Band 7A | M14A–M14E | Reusable scoped procedure and domain behavior separate from Developer. | Author with candidate graph as needed. Independently useful version-compatible Skills/Profile may publish after their own deps and review, never globally grant mutation or emit unreleased standards. |
| Band 7B | M14F–M14G | Authoritative doc/reference retrieval and ordinary native Memory Blueprint lifecycle components. | Native operation and reference candidate probes must precede freeze, official artifacts only after their applicable standard ready. Independently verified compatible Knowledge updates can release earlier; final corpus refresh remains M19A. |
| Band 7C | M15A–M15C | New scoped Loop with proved transitions and reusable behavior package release. | M15A/B plus representative M16A candidate actual ordinary Agent graph are freeze evidence; no need for M15C published dependencies first. After Band 3 where required, release verified reusable Loop and supporting packages. Cumulative Band 7 signoff. |
| Band 8 | M16A–M17C | Normal official Agent and Template, balanced Learn/Build/Maintain and actual clean proof. | M16 representative candidate work is early freeze input; final public Agent waits for actual compatible dependencies, first GitHub flagship, approved evaluation and clean proof. Do not release an incomplete Developer with only one of the three core journeys. |
| Closeout | M18A–M20A | Intentional measurement, proof catalog, editorial/Knowledge, Stage 4/5 handoffs and finite acceptance | Advance approved M18A at G3 into relevant early bands, M18B when qualified, and early handoffs; closeout verifies already-collected evidence, not first collection or first Stage 4 planning. |

**Common release invariants** (apply in addition to the inline band-specific checkboxes below; do not mark one global checklist complete):
- [ ] Confirm exact source commits, scoped changes, supported standards and compatibility matrix, artifact version bumps, dependency order, consumer minimums, migrations/rollback plan, and tests incl old supported versions. Distinguish candidate from released contract.
- [ ] Claude review all affected contract/evidence and CI; Zack approves release and docs editorial plan with Planner (not an automatic changelog/doc dump). Codex makes directed docs updates; Claude reviews. Record actual versions/claims and known limitations.
- [ ] Prepare compatible Registry/website/readers first when new writes/manifests would otherwise break; coordinate CLI binary/package manager release, then SDK tags/tests with matching CLI, publish Components in dependency order then Agent/Template. Verify actual pipeline/env and release procedures (no unapproved production). Preserve immutable packages and APDS.
- [ ] Clean consumer install/run or appropriate real workflow on released versions, exact signed/digest evidence, appropriate cross-platform coverage, docs/Knowledge alignment, screenshots/outputs redacted; record blockers/unverified and roll back or delay when necessary.
- [ ] Provide Stage 5 version-linked proof or explicit not-a-proof status and handoff; owner signoff. Include reusable AgentPM capability/setup and dogfooding suitability where relevant, strictly distinguish candidate and actually released support; no invented claims. Do not wait for all future bands when independent valuable work is safe.
- [ ] **Cross-stage selection/coverage (G1–G7):** before selecting the next band/slice prompt Zack to continue/switch/parallelize/defer or select/qualify bounded Stage 4 work as evidence warrants (do not just report a recommendation); record decision and private handoff, actual versions, dependencies, owners and next check. Review M18A/S5 M16A dated coverage checkpoint before any relevant exposure, owner-approved unknowns/limitations and S5 M3 billing status until cutover. Already-approved independent work may continue; do not gate unrelated releases or waive any original release/freeze criteria.

## Early enablement: baselines, proof and operating processes

Enable Stage 3 and Stage 5 in parallel. Not a product release: approve operational formats, baseline, trust/contract decision inputs before expensive work.

## Milestone 1: Early enablement and operating foundations

### M1A: Current-source and contract baseline

> **Scope note:** Audit actual main across affected repos, Stage 2 handoffs, shipped versions, source/behavior gaps; capture baseline first-run/friction/output scenarios and representative timing/cost. Reconcile work with Stage 1/2; record rather than assume support. Baseline and implementation anchors only; no broad changes to Stage 1/2 or new runtime work.
>
> **Dependencies:** —. **Binding requirements:** D01 / S3-AC-01 / T-01 / R-01, D18 / S3-AC-18 / T-18 / R-18.

**Accepted baseline (2026-12-28):** [Source, contract and before-state report](m1a-baseline.md). Zack reports Claude review passed with no other findings after the evidence-storage convention note was added, and separately approves M1A. All thirteen tasks are complete; detailed acceptance is recorded in the private M1A evidence folder. Builder-time statuses in the baseline captures are historical; documented limitations remain unchanged.

**Implementation checklist**

- [x] Audit cli, registry, website, both SDKs, agentpm-examples, distribution repos and .github main revisions and relevant released tags; note actual ready/deployed versions, not inferred.

- [x] Read Category Hardening original/final specs and signoff, earlier native runtime/APDS handoffs and current docs corpus; reconcile deferred checks and unrelated completed work.

- [x] Trace current APDS standard identity/version, schema/validators and artifact publish/resolve metadata; capture shared corpus and lock v4/selected graph interfaces.

- [x] Trace Harness config, plan/readiness, engine Session→Run→phase, provider/service calls, phase transcript, terminal outputs, machine transport and trace/report layout; list source files/functions and current config/help flags.

- [x] Trace SDK loaders/host execution and supported CLI prerequisites, Template generation/scaffold/root behavior, existing unpublished local root and MCP import/export behavior.

- [x] Fresh ordinary install/config/preflight/run representative Agents; capture actual number of prerequisites, time and usage/cost when available, readiness conflict and current final output.

- [x] Reproduce version collision, isolated follow-up and local unpublished composition limitation; classify validity/resolve/readiness/Run/evidence separately.

- [x] Publish baseline report with exact commands/versions/source links, gaps, negative attempts and unresolved risks; identify issue owners and affected milestones.

- [x] Record comparable current behavior for H1–H8 in spec D02 using ordinary Agents. Show actual currently supported behavior, missing capabilities, prerequisites, steps, observed results and unperformed checks. Do not invent continuity or spend beyond owner authorization.

- [x] G1: start in parallel/as capacity permits with S5 M1A/M1B rather than wait for product proof. Give Stage 5 actual shipped version/gap and baseline constraints as available; ask Zack whether to prioritize S5 private-repo/source access/real sample or continue/parallelize S3 M1B/C. Record decision and independent early S5 M3 schedule/lead time; no startup dependency on completed S5 research.

**Verification and handoff**

- [x] Run focused automated and manual checks from T-01, T-18 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [x] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-01, R-18. Address blockers before completion.

- [x] **Exit gate:** Dated baseline report with commands, exact revisions, before evidence and explicit not-run checks. Link scoped evidence; Zack accepts material product/contract/conditional decisions.


### M1B: Product proof and behavioral evaluation conventions

> **Scope note:** Canonical scenarios, reproducible proof record, deterministic versus real-model rubrics, capture/refresh/privacy conventions, honest outcome and evidence thresholds; Stage 5 receives usable formats. Define proof method and usable records, not a marketing launch or paid automated model suite.
>
> **Dependencies:** M1A. **Binding requirements:** D02 / S3-AC-02 / T-02 / R-02, D34 / S3-AC-34 / T-34 / R-34.

**Evidence (2026-12-28):** [M1B implementation and proof conventions](m1b-proof-conventions.md). V1 numerical rules and the shared-cycle budget are owner-approved. The review amendment explicitly assigns interactive TUI checks to Zack and automated evidence to Codex. Claude review passed with no new findings; Zack approved v2 and final M1B acceptance. All fourteen items are complete; detailed acceptance is recorded privately at `records/2026-12-24-proof-and-flagship/m1b/review-status.md`. Detailed evidence follows the private Stage 3 record convention.

**Implementation checklist**

- [x] Write technical/product/category/market proof definitions and examples; ensure founder proof distinct from outside evaluation.

- [x] Create reusable proof Markdown format including scenario/claim/audience/source, exact package/graph/model/config, prereqs, prompts/commands, expected and actual outcomes, limits, usage/time and refresh trigger.

- [x] Choose scenario set including ordinary Agent/Tool, cross-context Component reuse, exact versions, continuity, local graph, provided Template/GitHub, Developer Learn/Build/Maintain/late publish.

- [x] Define independent deterministic fixtures for contract correctness versus opt-in actual-model evaluation of task quality/source/reuse/authorization/real execution.

- [x] Establish grading dimensions and owner-approved thresholds/attempt/cost budget after baseline; retain negative runs and not-run reasons.

- [x] Show worked internal proof record on existing package, sanitize output and identify gaps; do not call ready or nonempty output a successful Run.

- [x] Deliver template/rubric, stage-5 proof distinctions and cost/privacy limits to early Stage 5 planning.

- [x] Choose concrete H1–H8 fixtures/ordinary Agents, prompts, observable expected outcomes, baseline comparisons, required evidence and relevant surfaces; attach scenario IDs to incremental Band 1/2 gates and full M5E acceptance.

- [x] Write the versioned evaluation plan with specific rubric scales and pass thresholds, required failure conditions, model/provider/config combinations, repeat/attempt count, per-scenario and aggregate cost ceiling (including retries), meaningful time/usage criteria and stop/refinement rules. Cover M10F and M17A–C. Ask Zack to resolve missing decisions; do not close this slice with TBD values or spend without approval.

- [x] Record Zack's approval of actual thresholds/limits/test plan now. Subsequent revisions must be approved before use and preserve prior results and comparison context; do not adjust the bar merely to turn a failed attempt into a pass. V1 is preserved and approved; Zack approved v2 interactive-executor ownership with numerical rules unchanged.

- [x] Exchange the actual proof conventions and baseline as they become available with S5 M1C/D/M2A. Ask for real evidence-backed candidate jobs, current alternatives and measurement questions, not hypothetical success; distinguish proof from market response and founder use. No dependency on full Stage 5 app.

**Verification and handoff**

- [x] Run focused automated and manual checks from T-02, T-34 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [x] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-02, R-34. Address blockers before completion.

- [x] **Exit gate:** Owner-approved evaluation plan with actual numerical or categorical thresholds, model/attempt/spend limits and H1–H8 scenario expectations; worked proof record and technical/product/category/market classification. No unresolved required evaluation setup. Link scoped evidence; Zack accepts material product/contract/conditional decisions.


### M1C: First-party inventory and quality conventions

> **Scope note:** Audit examples, classify maintained vs experimental/educational, namespace and ownership conventions (@agentpm, @integrations when integration-focused, @zack personal), keep agentpm-examples; discoverability, quality and release baseline. First-party source/status/quality conventions; no package migration or new catalog build quota.
>
> **Dependencies:** M1A. **Binding requirements:** D03 / S3-AC-03 / T-03 / R-03.

**Evidence (2026-12-28):** [M1C first-party inventory and quality conventions](m1c-first-party-inventory.md). Quality/namespace conventions and maintenance posture/priority set are owner-approved. Saved-evidence reconciliation is complete for all 52 intended package roots: eight have known failed checks, 40 need specific verification and four satisfy the technical bar at their recorded scope. Existing evidence is credited; no unfinished receipt curation is counted as a missing test. Zack reports Claude's independent review passed with no findings and also approves final M1C acceptance; all eleven checklist items are complete. Zack confirmed the targeted Stage 5 qualification refresh next at G2; it has not started. Detailed records follow the private Stage 3 evidence convention.

**Implementation checklist**

- [x] Inventory actual examples repo package dirs/kinds and published identity/version, current README/status/dependencies/runtime/maintenance; find relevant high-reuse candidates.

- [x] Classify maintained official vs educational/personal/experimental, distinguish namespace ownership and package purpose.

- [x] Agree @agentpm official general/flagship/reusable, @integrations maintained external-focused, @zack personal; no @tools, preserve historical immutable names/versions.

- [x] Define production-quality gate for official package: independently useful typed contract, positive/negative tests, conformance, platform/runtime, README/license, safe credential, maintenance and exact publish/sign/provenance.

- [x] Identify example READMEs/docs Examples discoverability and status mismatch; propose focused editorial changes at band gate rather than move repo.

- [x] Create internal inventory file stable identity and owner, classify selected example status with evidence and maintenance trigger.

- [x] Review how new official packages will fit existing example tag/release pipeline; no autopromotion or fake trending.

- [x] G2: return actual inventory/status/maintenance and candidate supply/limitations to S5 M1C/D/M2A. Before choosing M1D/E, explicitly ask Zack whether to return to Stage 5 to review the real samples, proceed with approved draft assumptions or work in parallel; capture actual gaps and revisit. Stage 3 M1F/G may advance independently.

> **Stage 5 M1C refresh:** Once the actual S3 M1A baseline, M1B proof method and M1C inventory are available, use this G2 handoff to revisit the existing S5 M1C qualification. Recheck consumer jobs, candidate priorities, existing supply/alternatives, compatibility assumptions and proposed experiments against those deliverables and any new owner-reported outcomes. Append a dated reconciliation and owner disposition in private intelligence records, preserving original evidence and decisions. This is a targeted refresh, not a rerun of the research missions; complete it before deeper product/supply recommendations or final shared-contract decisions. It authorizes no outreach or implementation.

**Verification and handoff**

- [x] Run focused automated and manual checks from T-03 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [x] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-03. Address blockers before completion.

- [x] **Exit gate:** Inventory with stable identifiers, owners, status and explicit quality criteria. Link scoped evidence; Zack accepts material product/contract/conditional decisions.


### M1D: Continuous ecosystem work process

> **Scope note:** Opportunity record, lightweight Markdown implementation/review work item, lifecycle, evaluation/publish/maintain gates, demand clusters, reconnection with source and outcome assessment; early Stage 5 handoff. Establish ongoing supply process that outlives stage; not building indefinite opportunity platform or contacting users automatically.
>
> **Dependencies:** M1B,M1C. **Binding requirements:** D03 / S3-AC-03 / T-03 / R-03, D34 / S3-AC-34 / T-34 / R-34.

**Evidence (2026-12-28):** [M1D accepted work-record format and process](m1d-work-process.md). The single-Markdown format, lifecycle/gates, synthetic regressions, private real-case routing and internal reuse walkthrough are prepared. The owner explicitly selected Stage 3 M1D before Stage 5 M1D; Planner workflow/UX discussion is deferred to Stage 5 and a contribution to that shared packet is prepared. Available Stage 5 cases and pending follow-up inputs are distinguished. The owner approved the exact format/continuing responsibilities. Independent Claude review passed after the leak-detector wiring correction, with no new findings. Zack gave final M1D acceptance on 2026-12-28; no next milestone or external action starts automatically.

**Implementation checklist**

- [x] Design actual single Markdown record format for routine work and example; include source/date/evidence vs hypothesis/outcome, consumer job, cluster, existing alternatives, response decision, scoped implementation, test/independent review, publish/maintenance and follow-up.

- [x] Define lifecycle states intake/qualify/defer, reuse/connect/improve/compose/build, verify/approve, release if useful, reconnect and outcome assessed/pending.

- [x] Define qualification/depth cluster criteria and how to investigate Registry/current examples/alternative supply before Flintstoning new package; mature network favors authentic maintainers.

- [x] Set quality gates same as official inventory, full four-file escalation for risky normative/API/security/multi-repo changes; owner and independent review handoff.

- [x] Specify human-approved Stage 5 intake draft generation, source privacy/contact norms and follow-up to original source; track no response vs rejection/failure/success explicitly.

- [x] Walk one internal record through process (label not external validation); record where proof record and private metrics link.

- [x] Hand exact format, examples/status semantics and ongoing responsibility to Stage 5 early so tooling can draft without chat.

- [x] Before finalizing M1D, review actual qualifying/nonqualifying S5 M1B/C/D/M2A examples and questions (including evidence-only or nonengineering action, external alternatives, smallest useful fulfillment and source reconnection). G2 requires a recorded Zack decision if material cases are unavailable: specific sample follow-up, provisional draft plus revisit, or approved assumption/gap; do not require a positive lead. Coordinate with M1E handoff.

- [x] Stage 5 holds the broad opportunity/action/outcome record and approved private intelligence; Stage 3 owns the implementation work-record format. Preserve distinct IDs and permission-safe versioned interchange, not duplicate the bank or convert every opportunity into a code task. Real source details stay in private intelligence, sanitized engineering scope or labeled synthetic case only in public work artifacts. Never auto-create public issues or contact sources.

**Verification and handoff**

- [x] Run focused automated and manual checks from T-03, T-34 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [x] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-03, R-34. Address blockers before completion.

- [x] **Exit gate:** Walk one internal example through process, use actual Stage 5 sample inputs where available or approved gaps, and show handoff can be used early before downstream engineering work; research already proceeds independently. Link scoped evidence; Zack accepts material product/contract/conditional decisions.


### M1E: Internal inventory classification and measurement plan

> **Scope note:** Stable package identity/cohort linkage; purpose tags are internal only; existing analytics audit, event/consent/redaction/coverage decisions, no fabricated trending/health. Plan first-party internal classification and actionable analytics, not new public APDS field or data platform.
>
> **Dependencies:** M1A,M1C. **Binding requirements:** D04 / S3-AC-04 / T-04 / R-04, D34 / S3-AC-34 / T-34 / R-34.

**Implementation checklist**

- [x] Inventory current web/CLI telemetry and install counters, privacy settings, IDs and coverage; distinguish observable vs missing local-only stages.

- [x] Propose stable internal package ID/version tags/cohort categories and history; select minimal existing private storage, not consumer badge/search weighting.

- [x] Write event dictionary: discovery/CTA vs install, generated Template, preflight, Run started/status, Learn/Build/Maintain where safe, reuse/creation/publish; denominators and dedup explicit.

- [x] Map actual event source, consent/offline behavior, allowed fields/retention and correlation limitations; no prompts, Tool args/results/code/secrets/private content.

- [x] Assess which events would genuinely guide Stage 5 and fix falloff; no forced telemetry/account or speculative dashboard.

- [x] Present proposed collection and retention to Zack; approve bounded M18A work or explicit not collected.

- [x] Send stable tag/measurement dictionary and blind spots to Stage 5 planning.

- [x] Before finalizing M1E, exchange real S5 M1C/D/M2A measurement needs and source-coverage questions (including Magic Moments, qualified zeroes, founder/test vs independent, observable actor and purpose); if unavailable prompt Zack to approve provisional assumption or targeted follow-up. Send approved exact dictionary, coverage and private-safe export implications to S5 M2B, not a competing format.

- [x] **G3 early collection gate:** When M1D/E are accepted, explicitly ask Zack whether to switch to S5 M2B/C and advance S5 M16A now. Choose smallest justified S3 M18A sub-slices (e.g. M18A-1) at actual affected early product bands/contract prerequisites rather than saving event collection for closeout. Record exact scope, responsible owner, target band before relevant exposure, Zack-approved calendar due/review date, approved event/retention/nonblocking/privacy requirements and known/accepted blind spots. Recheck date at every affected gate; if not feasible before exposure, ask for explicit not-collected disposition, never backfill fabricated observations. Independent research, billing and unrelated bands must not wait.

**Verification and handoff**

- [x] Run focused automated and manual checks from T-04, T-34 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [x] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-04, R-34. Address blockers before completion.

- [x] **Exit gate:** Measurement dictionary and privacy/coverage decisions; owner signoff before collecting new events and recorded G3 early M18A/S5 M16A schedule, target release and coverage decision (or explicit revisit after S5 M2B). Link scoped evidence; Zack accepts material product/contract/conditional decisions.



**Complete (2026-12-29):** [Engineering summary](m1e-measurement-plan.md); detailed source/decision/test evidence remains in private `agentpm-dev/intelligence/records/2026-12-24-proof-and-flagship/m1e/`. S3-PURPOSE-1 and S3-MEASURE-1 v1 revision 2 incorporate the owner's refinements: evolving nonexclusive purpose history and overlap-aware comparisons, verified/observed/reported useful outcomes, strict versus broader reuse, and test/demo versus recurring operational use. The accepted S5 M2A six-question sample is reconciled; eight gaps have explicit dispositions. Owner separately approved proposed retention/performance limits and January 2 (or earlier relevant exposure) G3 planning, with initial M18A-1 before Band 1A and after-M2B revisit. Actual retention/provider/collection and G3 implementation verification remain open in their scoped work; dictionary approval enables no collection. No next milestone started. Local verification is recorded privately. Claude review passed with no findings and Zack gave final milestone acceptance; all twelve M1E items and its exit gate are complete. S5 M2B/C and later collection work remain unstarted.

### M1F: Third-party execution trust review

> **Scope note:** Threat/boundary assessment of Tool/process/MCP execution, inherited environment, credential scopes, workspace confinement, declared/granted/enforced capabilities and approval limits; required bounded per-Tool OS isolation feasibility study and owner disposition, with implementation conditional. Define compatible fixes and APDS candidates; no commitment to a full Agent Package/Harness or guaranteed cross-platform sandbox and no APDS 1.0 rewrite.
>
> **Dependencies:** M1A. **Binding requirements:** D05 / S3-AC-05 / T-05 / R-05, D20 / S3-AC-20 / T-20 / R-20, D25 / S3-AC-25 / T-25 / R-25.

**Findings register:** Prepared `agentpm-dev/intelligence/records/2026-12-24-proof-and-flagship/m1f/findings-and-dispositions.md` during M1F. This is the shared private source for the downstream review tasks linked back here; Zack approved dispositions/routing with refinements; Claude review passed with no findings and Zack gave final M1F acceptance on 2026-12-29. Keep detailed evidence private and use sanitized implementation references in public repositories. Tool isolation feasibility/prototypes belong to M1F; approved runtime enforcement belongs to S3 M2C; any adopted authored declaration/grant mapping to that enforcement belongs to M6A/M7E, with approval context/action behavior in M7D/F.

**Builder evidence (2026-12-29):** Private `agentpm-dev/intelligence/records/2026-12-24-proof-and-flagship/m1f/README.md` links the source audit, actual controlled CLI/SDK and OS feasibility results, findings/dispositions and verification receipt. Builder checks passed: 233 private tests, 155 relevant existing Rust tests, twenty CLI/SDK checks, macOS 34 operation/six refusal probes and native Linux Python seventeen operation/two refusal probes. macOS results use an explicitly partial diagnostic read policy; full read allowlisting remains startup-blocked, and Linux Node/Windows are unverified. No product isolation, APDS change or production access implemented. Zack approved all four future-scope recommendations and TR-01–10 routes with refinements in private `m1f/owner-decision.md`: prioritize compatible hardening, evaluate independently enforceable controls with strict refusal, review backend viability, and carry Manager-owned permission review/grants into M1G/M7E. No comprehensive sandbox or current macOS diagnostic policy is approved for production. Zack reported Claude review passed with no findings and gave final M1F acceptance on 2026-12-29. Explicit Linux runtime read exceptions, unperformed cases and downstream investigations remain retained; acceptance is not a production isolation claim. No subsequent slice starts automatically.

**Implementation checklist**

- [x] Create and maintain the findings register above with stable finding IDs, source/probe evidence, affected platforms/execution surfaces, risk, recommended fix/investigate/defer disposition, accountable owner, destination milestone(s), owner decision/status, expected verification and dated/triggered revisit for unresolved or deferred findings. Map each adopted declaration/grant to the actual enforced control or explicit unsupported/unknown limitation; do not infer enforcement from metadata. Carry findings through their owning milestones and update dispositions with actual results rather than closing them merely because a handoff was written.

- [x] Inventory actual Tool Python/Node process, MCP/process/host services/hooks, local code, env/credentials and filesystem/network privileges; document enforcement source paths.

- [x] Trace current APDS Tool env precedence (ambient/default absent only/entrypoint/caller/protected), actual runtime behavior and credential leakage surfaces; distinguish normative vs implementation.

- [x] Construct temp adversarial fixtures for path traversal, symlink/concurrent access, untrusted Tool/MCP output, hidden phase/version, env sentinel and interrupted side effect; observe actual behavior without real secret.

- [x] Audit approvals/grants and distinction between declaration, grant and enforcement; assess variable action based on input and enum candidates; no free-text entitlement guarantee.

- [x] Map actual untrusted Tool launch paths (including interpreter startup/imports and descendants): standalone CLI run, Harness TUI/headless/host, both SDK Tool execution paths, and serving packaged Tools via MCP. Determine shared boundary and reusable policy/launcher feasibility; identify unmanaged/remote paths and installation-time, hook or provider risks separately.

- [x] Investigate existing Rust/OS sandbox mechanisms and Codex's implementation per D05: Linux Landlock ABI/namespace/Bubblewrap/seccomp, macOS Seatbelt or supported helper alternatives, Windows AppContainer/restricted process mechanisms, relevant container options. Verify upstream support/licensing, OS/runtime minimums, privileges, distribution/signing, startup costs and failure diagnostics; no predetermined backend or parity commitment.

- [x] Prototype bounded real per-Tool isolation with Python and Node subprocesses on available relevant platform(s). Prioritize deny external network, ungranted user-data reads/writes, additional process execution and environment/credential/handle/IPC isolation; preserve runtime/dependency reads, controlled scratch and ordinary legitimate I/O. Verify actual allowed operation and adversarial canaries (ungranted network/protocol/IPC/connection, file read/write and symlink/path escape, child/shell/descendants, inherited secrets/handles), setup failure/unavailable backend and cancellation/cleanup. Measure representative legitimate runtime compatibility/overhead; record exact commands/revisions/results, unavailable platform/probe blockers and unsupported cases. No real secret or remote side effect. Do not equate network connectivity controls with remote read-only authorization.

- [x] Deliver per-platform/backend/version and execution-surface enforceability matrix: requested vs granted vs actually enforced/unknown controls, deployment and runtime requirements, residual privileges, strict policy refusal on setup/unsupported required control, any separately explicit compatibility mode, feasible M2C slice vs later work and candidate portable declaration/grant semantics for M6A/M7E.

- [x] Identify bounded backwards-compatible mitigation candidates M2C and authored policy candidates M7D–F; determine generic credential prerequisites M11A.

- [x] Assess needed safety for first-party Tools and third-party users, residual OS privilege/limits; write actionable trust matrix and consumer messaging.

- [x] Claude independently reviews feasibility evidence, including actual subprocess tests, bypass/residual cases and compatibility matrix; Zack approves the smallest justified M2C implementation or explicit deferral, M6A/M7E candidates and follow-up. No automatic full/cross-platform sandbox build or unrelated release dependency.

**Verification and handoff**

- [x] Run focused automated and manual checks from T-05, T-20, T-25 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [x] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-05, R-20, R-25. Address blockers before completion.

- [x] **Exit gate:** Threat/test matrix plus bounded per-Tool feasibility evidence (actual positive/negative Python/Node probe results or explicit blocked/unavailable evidence), platform and invocation-path matrix, prioritized fixes and explicit residual limitations. Link scoped evidence; Zack accepts material product/contract/conditional implementation or deferral decisions.


### M1G: APDS/local development contract preflight

> **Scope note:** Audit local roots/dependencies, locks, authored Template root generation, MCP bindings, mixed-version graphs, native operations and phase/result contracts; identify potential authored 1.1.0 additions early. Record open decisions before freezing. Cross-band authored contract discovery and pre-freeze probe plan; do not freeze APDS or implement entire later bands here.
>
> **Dependencies:** M1A,M1F. **Binding requirements:** D18 / S3-AC-18 / T-18 / R-18, D19 / S3-AC-19 / T-19 / R-19, D20 / S3-AC-20 / T-20 / R-20, D21 / S3-AC-21 / T-21 / R-21, D22 / S3-AC-22 / T-22 / R-22, D23 / S3-AC-23 / T-23 / R-23, D30 / S3-AC-30 / T-30 / R-30, D31 / S3-AC-31 / T-31 / R-31.

> **Planning input from M1F:** Investigate Manager-level install/review/persistent grants, deferred configuration, upgrade permission changes and consistent CLI/SDK/Harness/AgentPM-served MCP enforcement. Evaluate required versus optional capability declarations and pre-execution compatibility: denied required capabilities would prevent execution, optional denial may allow reduced functionality, and undeclared access should be restricted where supported. Keep consumer-required restrictions separate, legacy handling explicit and all APDS semantics undecided. Carry high-priority read-confinement evidence and backend alternatives from M2C into the existing Stage 4 packet and contract/freeze decisions. These are investigations for this owning slice, not expanded M1F implementation.

**Builder evidence (2026-12-29):** Private `agentpm-dev/intelligence/records/2026-12-24-proof-and-flagship/m1g/README.md` links current-source audit, actual 18-case CLI/Python baseline, a 22-row contract/exclusion ledger, 44 planned future consumer cases and the same updated Stage 4 packet. Checks passed: 252 private tests (nineteen integrity tests), 385 targeted Rust tests, 212 Registry tests, current CLI fixture checks and 195 tagged APDS 1.0 files unchanged. No 1.1 candidate, schema/product runtime change or future consumer pass is claimed. Zack approved all four preflight directions with the recorded result/repair, readiness, mutable-local, Template/MCP and freeze-scope clarifications. The execution-state review finding is addressed with enumerated probe states, required result references/digests, actual artifact checks and readiness consistency; all 44 candidate probes remain planned, with zero passes claimed. Zack reported Claude re-review passed with no additional findings and gave final M1G acceptance on 2026-12-29; no conditional feature or precise APDS semantics are frozen. Zack selected Stage 4 planning next after M1G acceptance and early-enablement band closeout, retaining the January 2 coverage and January 4 billing overrides.

**Implementation checklist**

- [x] Trace current Loop transition/outcomes/PhaseResult/checkpoint/presentation/repair, prompt boundaries and validators, existing 1.0 contract semantics.

- [x] Read the [M1F findings register](#m1f-third-party-execution-trust-review); link relevant finding IDs to authored contract candidates, exclusions and the freeze ledger. Preserve owner-approved deferrals, evidence owners and revisit triggers; distinguish runtime-only fixes from proposed APDS changes. Include the approved M1F permission-lifecycle questions: Manager-owned install/inspect/upgrade review and separately trusted consumer grants independent of Harness; deferred runtime grants, transitive/indirect Tools, expanded requests, scoped/exact-identity persistence, legacy behavior and capability-specific unsupported controls. A lockfile identifies artifacts but cannot authorize them; no fields or storage format are committed by this handoff.

- [x] Inspect actual local graph/roots/lock, Template synthetic-root rendering and dependencies, MCP import/export config and native Memory ops/trigger ownership.

- [x] List potential authored fields with owning kind/version vs pure Runner/Manager policy; note required outcomes and optional decisions.

- [x] Create expected mixed-version cases (1.0 Agent+candidate Loop, candidate Agent+1.0 Component, inherited exact identity, unsupported) and evidence/readiness distinctions.

- [x] Design proposed candidate local multi-kind graph, generated GitHub workspace and representative Developer Loop+Agent+native ops; include late publish, clarify/deny and handoff/terminal.

- [x] Set actual code/validator/consumer probes and named later milestones, distinguish prototype vs clean published proof; no circular publication dependency.

- [x] Record freeze ledger format, review decisions needing Zack in M6A; no new APDS public claim.

- [x] Create the living freeze ledger from D18. For every proposed normative field or exclusion, map owning kind/version, downstream consuming requirement/slice, case IDs, expected affected consumers and release dependencies. Create separate statuses for candidate readiness and official publication; assign an evidence owner.

- [x] G4/G5: compare current Stage 5 actual evidence and possible Adoption Blockers/interop/discovery needs with the candidate inventory. Prompt Zack whether to start narrow Stage 4 planning now (or before M6A/M7), advance a true prerequisite, or defer; record scoped rationale/owner/checkpoint and potential APDS evidence implications. Stage 4 planning need not wait for Band 1C or full Stage 3; unapproved future scope is not a normative requirement.

**Approved M1F follow-up tasks**

These unchecked tasks make the accepted findings actionable in this owning slice. Complete them with scoped evidence or the explicitly permitted owner-reviewed disposition; M1F acceptance does not complete their implementation. Detailed private evidence remains in the findings register linked above.

- [x] **M1F-FU-01 (TR-02, TR-07, TR-10):** Produce owner-reviewed permission-lifecycle design questions covering Manager-owned installation review, deferred configuration, independently trusted persistent scoped/exact-identity grants, upgrade permission expansion and consistent CLI/SDK/Harness/AgentPM-served MCP behavior. Distinguish portable declarations from consumer policy, runtime enforcement and host action approval; record decisions or explicit unresolved options in the candidate ledger.

- [x] **M1F-FU-02 (TR-07):** Evaluate required versus optional capability declarations and pre-execution compatibility. Record expected cases for denied required access, optional denial with reduced functionality, undeclared access where enforcement exists and absent legacy declarations. Distinguish package capability requirements from consumer-required restrictions; no schema, default or changed APDS 1.0 behavior is adopted by this investigation.

- [x] **M1F-FU-03 (TR-08, TR-09, TR-10):** Add exact backend/runtime/read-confinement limitations and proposed alternatives to the existing Stage 4 planning packet. Identify which future contract decisions require M2C evidence, with owner and revisit before M6A/M7 freeze. A Stage 4 extension requires separate scope approval; do not treat a pending runtime investigation as completed support.

**Verification and handoff**

- [x] Run focused automated and manual checks from T-18, T-19, T-20, T-21, T-22, T-23, T-30, T-31 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [x] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-18, R-19, R-20, R-21, R-22, R-23, R-30, R-31. Address blockers before completion.

- [x] **Exit gate:** Cross-band contract inventory, test cases and freeze blockers, not merely a planned schema. Link scoped evidence; Zack accepts material product/contract/conditional decisions.


## Early enablement — integration and signoff gate

**Closed (2026-12-29):** M1A–G accepted, 93/93 milestone items and 6/6 integration checks complete. Evidence: private `records/2026-12-24-proof-and-flagship/m1g/band-closeout.md`. Claude M1G re-review passed without additional findings; Zack gave final acceptance. No public artifact release/hosted CI/deployment is claimed for this planning band. Next: owner/ChatGPT Stage 4 planning before another implementation slice, with January 2 coverage and January 4 billing overrides preserved.

Complete after scoped milestones and applicable earlier gates; actual publication/production actions only with Zack approval. Candidate implementation/probe work can proceed without this public release.

- [x] Baseline exact main, released versions, before scenarios and gaps available to implementers and reviewer.

- [x] Proof/evaluation, first-party catalog, opportunity Markdown and internal metric/privacy decisions approved and Stage 5 receives usable drafts/templates now.

- [x] Third-party execution trust matrix and candidate APDS downstream probe ledger reviewed, owner decisions outstanding explicitly; no public candidate release.

- [x] Stage 5 research can begin/continue under human controls; ongoing process does not block finite Stage 3.

- [x] Record PRs, actual CI/independent Claude review, explicit limitations/conditional dispositions and Zack acceptance. For release bands record exact deployed/released versions/dependency order, appropriate reader preparation and clean consumer confirmation or blocker.

- [x] G1–G4: verify S5 real representative research and qualification inputs (or explicit Zack-approved gap/revisit), return approved M1D/E work-record and event dictionary to S5 M2B/C and record early M18A/M16A coverage/date. Prompt Zack before selecting M2 or related new work: continue S3, switch/parallel S5 B1, begin bounded S4 planning, or defer; M1F/G and separately approved early work retain dependencies. Confirm independent S5 billing timeline.

## Milestone 2: Exact capability identity and trust foundations

### M2A: Resolved capability identity and explicit publisher bindings

> **Scope note:** Two required outcomes: (1) exact Runner selection/dispatch where existing owner edges and phase scopes already distinguish multiple versions; (2) publisher-authored explicit disambiguation where existing versionless bindings cannot express the intended target. Exact selectors are optional for publishers: retain versionless bindings whenever owner/graph/scope resolves one target, including under the candidate. Preserve phase visibility and traces without requiring existing authors to rewrite or pin every binding. Prove the second outcome through a bounded early APDS 1.1 candidate schema/semantics and actual execution, not just runtime aliases or ambiguity errors. Feed the same M6A/B candidate and CF-19 obligation; Manager/SDK parity remains M2B. New syntax is candidate-only until D18 freeze and consumer readiness; published 1.0 stays unchanged.
>
> **Dependencies:** M1A,M1F. **Binding requirements:** D06 / S3-AC-06 / T-06 / R-06.

**Status: accepted.** Zack reports corrected Claude review passed with no new findings, full CI passed and the manual walkthrough/optional TUI passed, and gives final M2A acceptance. [Engineering summary](m2a-exact-capability-identity.md), [manual walkthrough](manual-tests/M2A_MANUAL_TESTS.md) and private `records/2026-12-24-proof-and-flagship/m2a/acceptance-and-ci.json` retain the decision, scoped evidence and remaining release limits. M2B is not started.

**Owner-directed manual correction:** Zack directed that direct/Skill-inherited versions in one effective phase remain ambiguous unless applicable authored Tool bindings explicitly identify every version intentionally exposed. Exact owner edges, pinned Skills and generated action names are not opt-in. Preserve separate-phase bare selection, global/phase additivity and each Skill's actual dependency; candidate selectors may identify same-scope inherited dependencies without duplicate Agent Tool declarations. Preserve old operator runs; affected future source changes require a fresh setup. Detailed decision/evidence: private `m2a/collision-policy-correction.md`.

**Implementation checklist**

- [x] Inspect harness_plan resolution and harness_engine/effective_phase, inherited Skill/catalog, dispatch and trace/report actual reference paths.

- [x] Create fixture Agent direct X@1 and Skill→X@2, only respective phase, same phase exact overlap, versionless unique/ambiguous, wrong kind/missing and isolated Agent.

- [x] Agree the explicit publisher binding design with Zack before implementation: version-qualified reference or another exact selector, owning kind/standard and eligible dependency/owner/source rules. Reconcile versionless `packageIdentity`, top-level dependency membership, duplicate identities and inherited Skill edges. Do not choose first/latest, introduce undeclared dependencies or silently subtract additive grants.

- [x] Implement and validate the bounded early versioned candidate binding contract and necessary Harness reader/dispatch support. Preserve immutable APDS 1.0 bytes and meaning. Reuse the canonical candidate location/shared fixtures for later M6A/B consolidation; do not pull all M6 prerequisites into M2A or create a parallel standard. Carry the CF-19 amendment in private `records/2026-12-24-proof-and-flagship/m2a-planning/README.md` alongside the accepted M1G ledger.

- [x] Prove publisher-authored selection of each intended version with actual distinct Tool outputs in separate phases and both applicable in one phase. Cover missing/undeclared/wrong-kind/unavailable selectors, source ambiguity, legacy true ambiguity and unsupported standard readers. Generated action aliases alone cannot satisfy this task.

- [x] Preserve the exact selected node identity (kind, name, version and source) through resolution and execution.

- [x] Keep the owning dependency edge attached to the selected node. Compute effective capability availability from that edge and its scope; do not use a global installed-name map.

- [x] Use exact identity through provider action aliases/catalog mapping and action dispatcher; stable collision-resistant readable names, no alias requirement.

- [x] Allow versionless fallback only when the effective phase (including global/direct/Skill inheritance) resolves one version per Tool identity. Require applicable authored exact Tool bindings for every intentionally coexisting version; otherwise report ambiguity with phase/candidates before model/Tool execution. No highest/first, direct-wins, inferred opt-in or substitution of a Skill's dependency.

- [x] Ensure blocked phase/other Agent version cannot dispatch even if prior conversation named it; preserve global+phase additive policy and inherited scope.

- [x] Emit exact identities in actual result/events/reports; verify correct implementation returns distinct sentinel versions.

- [x] Regress old 1.0 and existing fixtures plus candidate versionless bindings; demonstrate that exact selectors remain optional when owner/graph/scope is unambiguous. Document contract changes for M2B.

- [x] **Stage 4 coordination:** Use exact direct/inherited selected Tool graph in native external callers and S4 delegation; verify same-name/multi-version and unsupported cases without host-side re-resolution. Hand supported exact-identity/error evidence to S4 M5E/F.

**Verification and handoff**

- [x] Run focused automated and manual checks from T-06 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

  Corrected builder evidence: full default workspace 1,394 passed / seven existing ignored; candidate integration 19 passed; shared candidate corpus 24 cases; Python APDS 21 test methods; five manual-fixture tests replay the actual 16 shell commands. Previous passes and operator runs are preserved. Zack reports the corrected manual walkthrough and optional TUI passed; the exact TUI report/trace confirm both phase-specific Tool versions. Zack reports Claude review passed with no new findings and full corrected CI passed, and gives final M2A acceptance. The private evidence checker and 12 regressions enforce final source/record hashes and current receipt paths; finalize the packet after all edits.

- [x] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-06. Address blockers before completion.

- [x] **Exit gate:** Both existing-edge/scope runtime selection and publisher-authored candidate disambiguation validate and execute with exact Tool outputs/trace identity; legacy fixtures preserved except intended ambiguity handling. Link scoped evidence and candidate revision/remaining release gates; Zack accepts material product/contract decisions. Runtime-only fixes or rejecting ambiguity alone do not complete M2A; candidate completion does not authorize public 1.1 support. Prior implementation acceptance is retained historically; the owner-directed correction has passed corrected Claude review, full CI and owner manual walkthrough/TUI checks, with final owner acceptance recorded.

### M2B: Exact composition visibility in SDKs/Manager

> **Scope note:** Consistent lookup/inspection and multiple-version behavior, including native/shared contracts and locked-graph evidence. Depends on M2A contract coordination. Consistent exact inspection/metadata; not replacing SDK loader or making loadAgent execute.
>
> **Dependencies:** M2A. **Binding requirements:** D06 / S3-AC-06 / T-06 / R-06, D18 / S3-AC-18 / T-18 / R-18.

**Builder status:** Implementation and local verification complete; [engineering handoff](m2b-sdk-identity.md) and private `agentpm-dev/intelligence/records/2026-12-24-proof-and-flagship/m2b/` retain exact source/evidence and compatibility limits. Node: 247 passed / one existing opt-in skip; Python: 275 passed / one existing opt-in skip. Both native-dependency tests ran; twenty source-bound SDK execution captures, four old/new source/binary compatibility probes and eight evidence-checker regressions are retained. No schema/public API/return-shape change. Claude review passed, as reported by Zack. All CI passed and Zack gave acceptance, as reported by Zack. Zack supplied the operator audit; all 16 manual SDK checks passed read-only verification of the actual saved results, Tool witnesses and traces. Manual proof is retained separately from the earlier explicit acceptance. M2C is not started; January 4 billing priority remains unchanged.

**Owner manual verification:** Zack explicitly requested setup after review, CI and implementation acceptance. The [M2B SDK walkthrough](manual-tests/M2B_MANUAL_TESTS.md) provides eight checks per SDK using readable local Node/Python programs, script-generated synthetic fixtures, actual Tool processes and trace verification. Setup starts no Runs; builder rehearsal and owner results remain separate. Complete: Zack ran the suite and supplied the operator audit. The builder verified all 16 saved results read-only; the private `manual-testing/owner-result.json` and evidence archive retain the result.

**Implementation checklist**

- [x] Trace current CLI inspect/resolved graph and both SDK graph/load interfaces, lock and machine result metadata; identify bare-name fallback paths.

- [x] Align exact selected identities, owner edges and source/provenance fields, additive/versioned readers as needed; do not collapse same-name distinct versions.

- [x] Implement unambiguous legacy lookup, wrong kind/ambiguous explicit diagnostics and selected scope compatibility where relevant.

- [x] Verify CLI graph/SDK metadata cross-repo same fixture from M2A; independent old SDK/CLI release compatibility or clear minimum-version error.

- [x] Include M2A's explicit publisher-binding candidate in parity checks alongside existing-edge/scope fixtures. Preserve exact selectors rather than stripping them to names; distinguish candidate reader support from released support under D18.

- [x] Test actual SDK-hosted Run using intended exact Tool (separate from metadata load).

- [x] Record relevant Health/evidence metadata alignment and local source readiness needs for M8; no fake Registry provenance.

- [x] **Stage 4 coordination:** Expose actual declared-versus-resolved identity/constraints and supported inspection in Manager/SDK; preserve authorized graph semantics for S4 M2/M5/M7, not a second resolver.

**Verification and handoff**

- [x] Run focused automated and manual checks from T-06, T-18 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

  Automated source-build checks are complete, including real SDK-hosted execution and callable invocation. Owner manual verification is complete: all 16 actual Node/Python program results passed the read-only operator audit, separate from the six-test builder replay. Claude review, full hosted CI and owner acceptance are reported separately; no manual result is inferred from builder checks or acceptance. The packet checker validates exact source, immutable inputs and current execution receipts; finalize only after all edits. Documentation proposals are appended to the existing private editorial handoff for Zack/Planner review.

- [x] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-06, R-18. Address blockers before completion.

- [x] **Exit gate:** Inspect and invoke correct versions via CLI/SDK without new aliases; no loading-as-execution claim. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M2C: Execution trust and credential-boundary improvements

> **Scope note:** Bounded improvements from M1F: first-party confinement prerequisites, scoped credentials, subprocess/env handling, secure error/trace treatment and, only if M1F evidence and Zack approve, a narrow per-Tool runtime isolation slice. Preserve 1.0.0 semantics; additional authored policies reserved for Band 3. No complete OS isolation, mandatory cross-platform parity or new normative declarations.
>
> **Dependencies:** M1F,M2A. **Binding requirements:** D05 / S3-AC-05 / T-05 / R-05, D20 / S3-AC-20 / T-20 / R-20, D25 / S3-AC-25 / T-25 / R-25.

> **Planning input from M1F:** Keep filesystem read confinement a high-priority investigation at scope entry, separating essential interpreter/system/package reads from consumer-granted data and unauthorized user-data access. Return scoped evidence/limits before support claims and M6A/M7E freeze decisions; compare alternative backends if native mechanisms are unsuitable. Any potential Stage 4 extension goes to the existing planning handoff for separate scope approval. Consider Manager-owned consumer policy and required/optional pre-execution compatibility as planning constraints without introducing normative APDS behavior here. These are investigations for this owning slice, not expanded M1F implementation.

**Implementation checklist**

- [ ] Use M1F threat findings to choose small actual mitigations, map scope/credentials/environment and redaction promises; no change to 1.0 normative env semantics.

- [ ] Review assigned entries in the [M1F findings register](#m1f-third-party-execution-trust-review) before implementation and exit. Record the approved compatible fix or explicit deferral against each relevant ID, including actual isolation coverage, denied-network behavior where supported, verification evidence, residual limits and the next owner/checkpoint. Return actual launcher/policy controls to M6A/M7E so declarations and grants can be mapped to enforcement without changing APDS 1.0 here.

- [ ] Inspect actual child/process env construction and protected variables, credential resolver/grant and trace/report sanitizer; enforce narrower compatible access where appropriate.

- [ ] Add secret sentinel tests across arguments, logs/stdout/stderr, events/reports/host messages; ensure legitimate defaults/empty/env overrides remain as standard.

- [ ] Enforce known first-party workspace access prerequisites or safe runtime policy where promised; do not claim generic path restriction for arbitrary code.

- [ ] If approved, implement the smallest evidenced per-Tool restriction(s) from M1F at the shared launch boundary where practical, before interpreter/package code executes, covering descendants and actual supported invocation surfaces. Retain needed runtime/dependency resources and controlled scratch; scope environment, credentials and inherited handles. Explicit runtime/consumer policy only in this band; no normative 1.0 changes or auto-grants. Verify supported strict policy refuses execution if any required control cannot be applied; never silently fall back to unrestricted mode. Any separately explicit legacy/weaker mode retains accurate residuals.

- [ ] If adopted, repeat actual positive/negative Python/Node fixtures from M1F across claimed OS/backend/CLI/SDK/Harness/serve paths and relevant failure/cancellation/cleanup/compatibility cases; measure actual overhead and report which controls and surfaces remain unsupported or unknown. Surface active enforcement, grants and meaningful refusal diagnostics in appropriate readiness/trace/report/host surfaces without leaking secrets. If not adopted, record owner-approved evidence, residuals and follow-up; do not block independent compatible mitigations.

- [ ] Bound untrusted result handling/cleanup and unknown external side effects; scope checks at actual dispatch not description.

- [ ] Document residual OS/network capabilities and visible trust posture, including declared vs granted vs enforced controls, platform and surface limits and any explicit weaker mode; proposed generic out-of-band credential interface for M11A.

- [ ] Route any authored entitlement/action/env changes to M6A/M7; don't mutate standard or broad auth redesign.

- [ ] Provide actual reusable auth/credential/third-party trust scope and remaining limits to S5, and G5 discovery/interop readiness. If evidence supports early scoped Stage 4 discovery, identify which relevant M11A–D prerequisites can be advanced under actual contracts; ask Zack whether to advance the actual approved prerequisite and S4 receiving slice now, not automatically build the Stage 4 MCP service.

**Approved M1F follow-up tasks**

These unchecked tasks make the accepted findings actionable in this owning slice. Complete them with scoped evidence or the explicitly permitted owner-reviewed disposition; M1F acceptance does not complete their implementation. Detailed private evidence remains in the findings register linked above.

- [ ] **M1F-FU-04 (TR-04):** Fix credential-bearing raw failure artifacts independently of strict isolation work. Verify synthetic secret absence across persisted failure input/stdout/stderr and applicable errors/events/reports/host diagnostics, preserving useful nonsecret diagnostics and supported behavior; retain exact failing-before/passing-after evidence.

- [ ] **M1F-FU-05 (TR-05):** Close ungranted inherited files, sockets and platform handles at the shared Tool launch boundary before untrusted startup. Preserve documented stdio/explicit resources and verify both an inherited file and an already-connected socket reach the launcher but not the Tool, on every claimed platform/surface.

- [ ] **M1F-FU-06 (TR-06):** Investigate operation-time containment in the Skill resource reader, including canonicalize/open races and replaced parent paths. Preserve static traversal rejection; add an actual concurrent-path regression and fix a demonstrated or established containment defect within promised first-party boundaries, or record an owner-reviewed investigation result and bounded revisit. OS prototype results cannot substitute for this reader-specific evidence.

- [ ] **M1F-FU-07 (TR-02, TR-03):** Verify actual environment inheritance for ordinary Tools, process services and stdio MCP separately. Preserve APDS 1.0 ambient/default-if-absent/entrypoint/caller ordering, present-empty and protected interpreter variables. Decide a compatible least-privilege helper policy or explicit unresolved disposition; keep any stricter consumer-selected environment explicit and return credential-policy requirements to M11A.

- [ ] **M1F-FU-08 (TR-08, TR-09):** At scope entry, prioritize filesystem read-confinement investigation: separate essential interpreter/system/package reads from consumer-granted data and unauthorized user data. Test actual read boundaries and runtime compatibility, document broad prefix exceptions, compare alternative backends if native controls are unsuitable, and obtain an explicit next checkpoint before claims/freeze. Take any proposed Stage 4 extension to its existing planning handoff for separate approval.

- [ ] **M1F-FU-09 (TR-01, TR-08, TR-09):** Select the bounded per-Tool enforcement scope using backend longevity, supported APIs, licensing/distribution/signing, privileges and startup evidence. Explicitly assess deprecated macOS sandbox-exec/custom-profile viability. Evaluate useful independently supported control subsets; refuse any unsupported required consumer control and never ship the broad-read diagnostic profile as production isolation. Record approved implementation scope or evidence-backed deferral.

- [ ] **M1F-FU-10 (TR-01, TR-05, TR-08, TR-09):** For the selected implementation or deferral, publish an exact private platform/runtime/backend/control and CLI/SDK/Harness/packaged-Tool-serving coverage matrix with actual positive/negative/setup-failure/cancellation evidence and measured overhead. Carry Linux broad read exceptions and unverified Linux Node/Windows forward until tested. Identify install/build, remote/imported MCP, provider/hook and host authority separately; stopping an operation is not rollback or safe permission to retry.

- [ ] **Stage 4 coordination:** Coordinate S4 M1C dependency acquisition audit with Registry/Manager owner; reproduce root-authorized but denied private direct/transitive dependency (normal/frozen/cache/direct asset where applicable). Fix any actual native bypass in owning slice, verify denial/no successful inconsistent state and authorized regression, or record affected-release blocker; already retained local bytes distinct. Handoff actual host/helper/credential constraints, no future Team sharing or hosted isolation here.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-05, T-20, T-25 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-05, R-20, R-25. Address blockers before completion.

- [ ] **Exit gate:** Adversarial fixtures and no leaked secret across argv/stdout/trace/reports; for any approved isolation slice actual allowed/denied/fail-closed tests, platform/surface coverage, supported policy and residuals or explicit approved deferral. Release note on residual trust and evidence for Stage 5 only for verified released capabilities. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 1A: Exact capability identity and trust

Release verified 1.0-compatible runtime/trust fixes independently. M2A also proves explicit publisher bindings as an early versioned candidate; consolidate under M6A/B and satisfy D18 freeze/readers before claiming or releasing new selector support. No new authored permission policy is introduced by this band.


- [ ] Revisit [M1E gap routing](m1e-measurement-plan.md#gap-routing) — GAP-01–03/GAP-08: check the actual G3/M18A-1 coverage, retention and private-interpretation result before relevant exposure, or record the owner-approved gap and revisit.

- [ ] Exact direct/inherited and scoped two-version calls, unique legacy fallback, wrong/ambiguous rejection; Manager and SDK inspection match actual invocation.

- [ ] Verify M2A's publisher-authored explicit selectors through candidate validation and actual two-version dispatch, with M2B parity. Record candidate-only support and remaining M6/D18 gates separately from any released 1.0-compatible improvements; do not mark authored support released early.

- [ ] M1F-compatible credential/env/path/dispatch fixes, canary and residual evidence, old published artifacts/clients preserved; if an approved per-Tool isolation slice is included verify active enforcement, strict refusal and released coverage before any claims. Independently approved fixes may release without deferred sandbox work.

- [ ] **Remove temporary SDK CI development pin before Band 1A closeout:** Replace M2B CLI commit `a856ac59867d99ea0e738be9d9fc50649a810d14` in both Node and Python SDK CI workflows with the compatible released CLI tag/reference. Align their release-workflow CLI prerequisites and reconcile any `cli_ref` / `AGENTPM_CLI_REF` overrides so no temporary development reference remains active. Rerun both SDK CI matrices, including default/candidate builds and shared-fixture parity, against the replacement; record exact CLI/SDK revisions and results. Preserve candidate-only APDS support and D18 gates; removing this pin does not authorize publishing the candidate standard.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 3: Provider and configuration foundations

### M3A: Provider capability audit

> **Scope note:** Current built-ins, model capability advertisements, reasoning/tool/streaming behavior and fallback boundaries. Establish model test matrix. Provider audit and capability matrix, no speculative model or provider implementations.
>
> **Dependencies:** M1A. **Binding requirements:** D07 / S3-AC-07 / T-07 / R-07, D08 / S3-AC-08 / T-08 / R-08, D10 / S3-AC-10 / T-10 / R-10.

**Implementation checklist**

- [ ] Inspect actual harness_runtime/provider.rs BuiltInModelRuntime/transport implementations and model/provider selection config plus process/host services; verify current flags and available models.

- [ ] Read current official OpenAI Responses/Chat Completions, Anthropic Messages and Ollama docs for supported model behavior/parameters; record source/date.

- [ ] Compare logical prompt/call ID/args/result, thinking/opaque state, multiple calls, tool schema, streaming, usage, refusal/incomplete/errors and cancel/retention per provider.

- [ ] Identify necessary Responses changes versus optional Anthropic/Ollama improvements; no endpoint-only replacement or unsupported model hardcode.

- [ ] Audit existing example provider clients and host/process service compatibility; separate embeddings M3D.

- [ ] Define deterministic mock fixtures and opt-in real-model matrix with Zack, costs/limits; record unsupported features/no silent fallback.

- [ ] Write contract matrix and bounded work split for M3B/C/E.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-07, T-08, T-10 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-07, R-08, R-10. Address blockers before completion.

- [ ] **Exit gate:** Versioned provider capability and regression matrix. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M3B: OpenAI Responses provider support

> **Scope note:** Relevant reasoning-capable behavior and response lifecycle, preserving supported existing provider behavior. OpenAI Responses transport support, not replacing existing Chat Completions or granting hosted tools.
>
> **Dependencies:** M3A. **Binding requirements:** D07 / S3-AC-07 / T-07 / R-07, D10 / S3-AC-10 / T-10 / R-10.

**Implementation checklist**

- [ ] Inspect model logical request/transport and current Chat Completions mapping; select generic visible config transport/capability and backwards-compatible defaults from M3A.

- [ ] Translate instructions/input/tool schemas and required structured phase-completion/action definitions to Responses protocol correctly.

- [ ] Map item/call IDs and args, multiple/parallel calls, output result items with matching IDs, opaque provider continuation where required, not Conversation identity.

- [ ] Map text, stream events, usage, refusal/incomplete/errors/unsupported params and interruption without hidden fallback or exposing private thinking.

- [ ] Preserve exact scope/Tool dispatch/checkpoints: model transport cannot grant hosted tools/network or directly execute arbitrary call.

- [ ] Test golden request/response and full simulated function call→Tool→result→valid outcome including wrong/malformed args and limits; old Chat Completions regressions.

- [ ] Run real approved reasoning-capable model with actual Tool call and phase result, capture nonsecret configuration/usage/cost and unsupported caveats.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-07, T-10 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-07, R-10. Address blockers before completion.

- [ ] **Exit gate:** Actual supported model round-trip with Tool/usage plus legacy regression. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M3C: Other built-in provider parity/hardening

> **Scope note:** Implement justified improvements from M3A, not speculative provider proliferation; split by provider if substantive. Conditional provider parity fixes based on M3A; not implementing all features across every model.
>
> **Dependencies:** M3A. **Binding requirements:** D07 / S3-AC-07 / T-07 / R-07, D10 / S3-AC-10 / T-10 / R-10.

**Implementation checklist**

- [ ] Record concrete Anthropic/Ollama gaps relative to actual supported API rather than compare by name; choose scope/links, split by provider if needed.

- [ ] Preserve existing provider configs, process/SDK-hosted service contract and approved model parameters.

- [ ] Implement justified structured requests, Tool result/IDs, supported thinking/streaming/usage/refusal/error and capability diagnostics without silent mode downgrade.

- [ ] Add deterministic provider-specific fixtures, compatible legacy tests, unsupported parameter/service response handling and cancellation integration M3E.

- [ ] Run authorized actual model where supported/available; report unverified availability explicitly.

- [ ] If no justified provider change document evidence and Zack/Claude disposition; no new provider quota.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-07, T-10 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-07, R-10. Address blockers before completion.

- [ ] **Exit gate:** Per-provider test/evidence or owner-reviewed no-change disposition. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M3D: Built-in OpenAI embedding provider

> **Scope note:** Compatible embeddings for established vector packages, correct dimensions/identity, existing process/host alternatives remain. Generic built-in OpenAI embedding provider, not automatic re-embedding or Developer-private implementation.
>
> **Dependencies:** M3A. **Binding requirements:** D08 / S3-AC-08 / T-08 / R-08.

**Implementation checklist**

- [ ] Inspect current published docs artifact embedding build metadata and example process embedding provider, Harness Knowledge/embedding mapping and credential/runtime config.

- [ ] Define built-in provider configuration independent from generation model, model/dimensions/normalization consistency and approved credential resolution.

- [ ] Implement query embedding through existing service interface, bounded request/response and usage/errors; preserve exact package metadata and no index mutation.

- [ ] Validate identity/model/dimension/normalization/metric against built artifact, clear missing key or mismatch/degraded readiness rather than fake vector result.

- [ ] Retain process and SDK-hosted embeddings with existing mapping, no mandatory Node process in common case.

- [ ] Add deterministic compatible/mismatch/timeout/credential/size tests, query real current docs corpus under approved key/budget.

- [ ] Record normal config example for any Agent, Developer fallback precise docs Tools in M14F/M16F.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-08 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-08. Address blockers before completion.

- [ ] **Exit gate:** No external Node process for supported case; compatible query and explicit degraded readiness. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M3E: Streaming, cancellation and bounded execution

> **Scope note:** Normalized observable work, stop/interrupt, provider/Tool failure, no false success; preserve run semantics. Coordinate M3B/C. Generic streaming/control lifecycle; queue interaction M5B, no live prompt steering.
>
> **Dependencies:** M3B,M3C. **Binding requirements:** D07 / S3-AC-07 / T-07 / R-07, D10 / S3-AC-10 / T-10 / R-10.

**Implementation checklist**

- [ ] Inspect existing provider stream/event emitter, RunUsage/step counters, EngineControlIngress, subprocess/MCP/host lifecycle and cancellation paths.

- [ ] Normalize meaningful phase/model/action/service progress and terminal status/usage, ordered events and no hidden reasoning.

- [ ] Implement bounded stop/cancel across supported surfaces, signal model/Tool/process/host controls, cleanup and no new side-effectful dispatch after cancel.

- [ ] Distinguish cancel, timeout, provider incomplete/refusal, Tool failure, limit and uncertain external effect; never auto replay unknown effect or fabricate completed.

- [ ] Test simulated stream partial/final/invalid and multiple calls, process timeout/output/termination, host disconnect and pending approval abort with existing limits.

- [ ] Verify actual supported surface cancellation, clear caller status/report/stderr, residual best-effort limitations documented.

- [ ] Coordinate future input queue safe boundary without injecting current Run.

- [ ] **Stage 4 coordination:** Verify supported external native machine/headless/SDK cancellation/timeout, partial vs terminal actual result and uncertain downstream effects; hand contracts to S4 M5E/F. Refuse unsupported required interaction, never bypass approval.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-07, T-10 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-07, R-10. Address blockers before completion.

- [ ] **Exit gate:** Observable terminal state, cancellation evidence, existing machine protocol regressions. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 1B: Modern model/embedding services and execution control

Requires affected 1A implementation. Keep old provider configurations and expose only support actually verified. Built-in embeddings may ship as a further small independently complete release before the remaining provider work if tests and readiness permit.


- [ ] Approved provider matrix; OpenAI Responses real Tool round-trip where claimed, Chat Completions legacy, justified Anthropic/Ollama and process/host service behavior.

- [ ] Compatible actual embedding corpus query, mismatch/missing service and safe progress/interrupt, no hidden fallback or duplicate external action.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 3 (continued): Provider and configuration foundations

### M3F: Preflight and runtime readiness consistency

> **Scope note:** Accurate readiness across panels/surfaces, clear unresolved credentials/runtime/config/diagnostics plus remediation, no misleading Ready. Shared readiness and truthful UI state; no redesign of TUI composer yet.
>
> **Dependencies:** M2A,M2C,M3D. **Binding requirements:** D09 / S3-AC-09 / T-09 / R-09.

**Implementation checklist**

- [ ] Revisit [M1E gap routing](m1e-measurement-plan.md#gap-routing) — GAP-04/GAP-08: record actual readiness observability and the before-Band-1C M18A-2 revisit; keep readiness separate from execution/usefulness.

- [ ] Inspect preflight statuses and diagnostics in harness_plan/config and TUI Run/status rendering, current --json and machine preflight outputs.

- [ ] Define common blocking vs warning/degraded vs unknown/ready classification from actual Agent/Loop/graph/model/runtime/credentials/services/scopes/approval/MCP.

- [ ] Treat valid non-executable Agent and missing required service distinctly; optional Knowledge provider degraded with fallback if appropriate.

- [ ] Make TUI center readiness label and workspace consistent (M19 screenshot conflict Unavailable/Not ready/Ready), CLI/SDK diagnostics same meaning.

- [ ] Provide actionable source/field/capability and recommended remediation for each blocked requirement; no ready=Run success.

- [ ] Test invalid/legacy/no Loop, missing key/model/runtimes, optional vs required, all surfaces and existing preflight JSON; capture before/after.

- [ ] **Stage 4 coordination:** Verify generic exact-package preflight/readiness usable by an external native caller with missing provider/runtime/approval/permission and separate configured provider; no fake Ready or CLI/account gating of public discovery.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-09 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-09. Address blockers before completion.

- [ ] **Exit gate:** No “Ready” while hard blocked, no false Run success from preflight. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M3G: General Harness configuration authoring

> **Scope note:** Investigate init or separate Manager command; usable generic config from selected Agent, discoverable defaults/provider requirements and optional branding, no privileged Developer launch path. Generic Manager config creation/help; no special launch path or auto install/execution.
>
> **Dependencies:** M3F. **Binding requirements:** D09 / S3-AC-09 / T-09 / R-09, D17 / S3-AC-17 / T-17 / R-17.

**Implementation checklist**

- [ ] Review init/current config resolution precedence/overrides and actual normal Agent selection; compare optional reference init vs distinct command/scaffold with Zack.

- [ ] Design source selected installed or explicit local Agent, workspace/project scope, config output path and precedence, useful defaults and unresolved requirements.

- [ ] Create/copy normal agentpm.harness.json with model/runtime/service/credential reference placeholders; no secrets persisted, no silent overwrite or auto-execution.

- [ ] Expose generic optional branding/config style all authors can use (name/title where justified), not hardcoded Developer.

- [ ] Validate resulting config via actual resolver/environment and preflight; helpful install/launch steps and explain dependencies full graph.

- [ ] Test fresh non-Developer packages/local scope, invalid reference, existing config refusal, user overrides and missing credentials, TUI/headless/SDK selection.

- [ ] Record command/flags, docs editorial decision and evidence normal consumption.

- [ ] **Stage 4 coordination:** Record supported native configuration authoring and explicit workspace/provider/model selection for external delegation, preserving unrelated app/global config and credentials; S4 owns host setup and separate capability workspace UX.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-09, T-17 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-09, R-17. Address blockers before completion.

- [ ] **Exit gate:** Fresh config for more than one ordinary Agent; no Developer special path. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M3H: Baseline integration / provider and readiness proof

> **Scope note:** Fresh normal-Agent install and real runnable config; regression/compatibility and early measurement validation. Band 1 proof, not final conversational or candidate APDS release.
>
> **Dependencies:** M2B,M3D,M3E,M3F,M3G. **Binding requirements:** D01 / S3-AC-01 / T-01 / R-01, D07 / S3-AC-07 / T-07 / R-07, D08 / S3-AC-08 / T-08 / R-08, D09 / S3-AC-09 / T-09 / R-09, D10 / S3-AC-10 / T-10 / R-10.

**Implementation checklist**

- [ ] Clean install at least representative ordinary Agents, exact selected graph and appropriate provider configs; include compatible vector use if available.

- [ ] Reproduce preflight ready vs blocked, exact dispatch, model Tool round-trip and cancel across supported surfaces and actual host where applicable.

- [ ] Compare baseline setup burden/time/observed output and provider failure paths; record unsupported/optional limits.

- [ ] Execute CLI/SDK affected regression matrices and old package/standard fixtures, confirm config/credential safety.

- [ ] Prepare band release version/dependency/consumer steps and Zack/Planner editorial review; no unsupported newer APDS.

- [ ] Record clean-released consumer proof after authorized release separately from implementation tests.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-01, T-07, T-08, T-09, T-10 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-01, R-07, R-08, R-09, R-10. Address blockers before completion.

- [ ] **Exit gate:** Cumulative Band 1C signoff with clean consumer proof, support caveats and owner acceptance. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 1C: Generic readiness and configuration

After provider/readiness prerequisites for supported configurations. This is cumulative Band 1 integration; 1A/1B need not wait for it.


- [ ] Revisit [M1E gap routing](m1e-measurement-plan.md#gap-routing) — GAP-04/GAP-08: explicitly revisit readiness measurement/M18A-2 before relevant exposure and record verified collection or the accepted uncollected gap.

- [ ] Normal Agent fresh config/preflight/actual Run, correct blocked vs optional degraded state across CLI/SDK/TUI; no overwrite or hidden execution.

- [ ] Compare source baseline and real setup effort, positive/failure/cancel evidence, matching CLI/SDK and prior version support.

- [ ] G4: before selecting next stage work, bring actual configuration/readiness proof, Stage 5 B1 progress and useful AgentPM dogfood candidates to Zack. Explicitly ask which approved Stage 4 slice is warranted now by evidence and dependencies (or whether to defer), advance a dependency or stay in 3/5; record reason and revisit. Review early collection coverage/date for affected exposure.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 4: Conversation continuity and context

### M4A: Conversation model and Run boundary

> **Scope note:** Define context continuity layer upstream of Runs (isolated vs continuous), IDs/order, run inputs/context, no silent phase resumption; align reports and traces with conversation navigation. Conversation model upstream of Runs only. Persistence M4B, context budget M4C, surface defaults/control M4D, TUI interaction M5C/D and authored contract M7 remain separate.
>
> **Dependencies:** M3H. **Binding requirements:** D11 / S3-AC-11 / T-11 / R-11.

**Implementation checklist**

- [ ] Read main harness_engine.rs: HarnessSession owns runtime services/active Run, RunContext has run_id/input/runtime, execute_run_with_id starts Run at Loop entry; PhaseExecutionState has phase-local transcript. Trace actual TUI/headless/machine call paths and existing session/report paths.

- [ ] Describe current limitation in code/fixture: starting another Run does not include previous user conversation; preserve isolated mode as ordinary behavior, not patch by stuffing full phase transcript into new input.

- [ ] Introduce generic Conversation identity separate from Session, Run, provider response and Memory scope. Model ordered turn records and stable run/session references, workspace/project and selected Agent/config identity; scope selection explicit and no global cross-Agent history.

- [ ] Define turn lifecycle user message→selected prior context→new Run ID→terminal/pending status and allowed user-visible result/evidence; allocate stable sequence, keep completed/cancelled/failed/clarification distinct. In-memory model this milestone; durable storage deferred.

- [ ] At Run boundary choose isolated or continuous context, validate current workspace/Agent and resolved source, assemble current user goal and separately identified prior turns rather than replacing user input with flattened history. Update generic engine/controller/prompt assembly (PromptAssemblyInput/LogicalPrompt/ModelRequest) to accept separate context; preserve consumer context and authored phase-local transcript/selected outcome and ledger.

- [ ] Preserve Loop entry on every new user message, phase-effective capabilities/actual approval and Run limits; prior Tool calls/approval not replayed, previous phase not resumed. Use normal runtime services and Memory lifecycle unaffected.

- [ ] Wire current Session/Run lifecycle to append ordered result/report ref after actual completion; provider IDs not Conversation ID, no old Run ID reuse, no duplicated full Tool transcript or hidden thinking.

- [ ] Design conversation-index or grouped layout with current RunOutputPaths (state_dir/runs/run_id/events.jsonl, report.json override), RunReport session/run IDs and event links. Add compatible optional conversation ID/turn order/index; preserve explicit report override, old report paths or documented migration. Do not use redacted trace as authoritative context.

- [ ] Create deterministic non-Developer fixture: R1 “inspect my package”, R2 “fix that ambiguous binding”; R2 receives selected user/assistant/evidence context yet starts at entry, actual source and graph reread before change. In isolated mode follow-up sees no prior turns; second workspace/Agent neither leaks context nor picks same conversation.

- [ ] Test multiple Runs same Session, multiple Sessions identity model readiness for M4B, cancellation/failure status and no replay; verify actual selected Tool permission remains phase-scoped even if previous context mentioned hidden version.

- [ ] Record architecture/field/path/compatibility choice with examples and before/after model input/evidence (redacted), link M4B/C/D requirements. No persistence or budget solution silently added here.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-11 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-11. Address blockers before completion.

- [ ] **Exit gate:** Multi-turn Runs independently traceable with unchanged phase lifecycle. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M4B: Conversation persistence, restart and privacy

> **Scope note:** Choose justified versioned store (evaluate SQLite vs files), restore independent of possibly redacted traces, retention/deletion and content policy; migration and crash handling. Durable conversation store and privacy/restart, not Memory Blueprint replacement or reconstructing trace.
>
> **Dependencies:** M4A. **Binding requirements:** D12 / S3-AC-12 / T-12 / R-12.

**Implementation checklist**

- [ ] Compare SQLite existing local Memory precedent (no extra user DB setup) vs versioned atomic JSON/JSONL for ordering/concurrency/crash/migration/retention; record choice with rationale and owner privacy defaults.

- [ ] Design versioned scoped Conversation metadata, allowed retained turn contents/semantic/presentation refs, sequence/run/session/terminal links and summary metadata placeholder; independent from redacted traces and native Memory spaces.

- [ ] Implement durable commit, locking and deterministic turn order.

- [ ] Implement create/read/select/reopen/delete/reset and persistence opt-out with safe policies. Preserve old report paths and existing overrides; do not reconstruct conversation from trace.

- [ ] Handle workspace, Agent or configuration graph changes by verifying current identity and applicability. Handle corrupt or unsupported store and missing artifacts explicitly.

- [ ] Test crash before versus after terminal commit and represent uncertain side effects honestly. Restart creates a new Session; it must not restart an old Run or repeat authorization.

- [ ] Test persisted records with secret sentinels and redacted/no trace, actual restart, concurrency/duplicate ordering, user deletion/reset and scope isolation; no raw provider thinking/credentials/hidden telemetry.

- [ ] Keep in-session continuity when appropriate if persistence disabled and explain cross-restart unavailable; no deleting authored Memory as side effect.

- [ ] Document state path/schema/version/migration and retention/controls, privacy limitations and owner acceptance.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-12 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-12. Address blockers before completion.

- [ ] **Exit gate:** Restart restores allowed context without retriggering previous operations; privacy evidence. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M4C: Context budgeting and compaction

> **Scope note:** Explicit limits, prioritized context/retrieval, safe summarization/compaction, visibility into what was included/omitted; bounded costs. Context budget/compaction and visibility; not defaulting full transcript transfer or building unrelated retrieval platform.
>
> **Dependencies:** M4A,M4B. **Binding requirements:** D13 / S3-AC-13 / T-13 / R-13.

**Implementation checklist**

- [ ] Inspect existing prompt assembly and provider/context metadata; define priority types current goal/authored instructions/phase transcript/required handoff vs selected conversation turns/summary and scoped evidence.

- [ ] Set budget/reserved response space, estimates/usage unavailable handling and bounded selection rules (recent/relevant user-visible context and referenced evidence, avoid giant logs).

- [ ] Implement bounded truncation/compaction/summary policy with provenance source sequence/version/date, omitted count/reasons; no private reasoning/secret or global Memory dump.

- [ ] Preserve validated payload/current instructions/phase capability access; explicit failure if protected context exceeds budget, never silently mutate canonical edge value.

- [ ] Expose context status/selected/omitted/compacted/usage metadata/reset choices for TUI/SDK/report integration M5D, not provider-specific hidden state.

- [ ] Test long conversation, huge Tool result, missing estimate/unsupported provider, stale summary and changed workspace; actual re-read before action and phase scope no leakage.

- [ ] Record cost/operation limits and compare baseline, owner-approved policy.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-13 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-13. Address blockers before completion.

- [ ] **Exit gate:** Deterministic bounded context, user-visible budget and exact protected payload. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M4D: Cross-surface continuity

> **Scope note:** TUI conversational default, headless explicit continuation with isolated default, SDK host control; compatible lifecycle/config, parity tests. Cross-surface selection/resume/config and compatibility; no overloading machine protocol or TUI-only state.
>
> **Dependencies:** M4B,M4C,M2B. **Binding requirements:** D14 / S3-AC-14 / T-14 / R-14.

**Implementation checklist**

- [ ] Design generic config/default/override precedence and explicit new/continue/isolated/resume ID selection with project/Agent validation, documented flags/SDK protocol from actual source.

- [ ] TUI conversational default and user choice new/isolated; headless isolated default unless explicit authorized continuation, show discoverable ID/report ref.

- [ ] Extend machine host control with typed Node/Python conversation selection/status plus Session ownership, negotiate supported CLI version; preserve old host/client/isolated behavior.

- [ ] Persist and restore across process/Session/surfaces using M4B, re-preflight/current graph, handle disabled/corrupt/mismatched scope and no auto replay.

- [ ] Test TUI R1 then exit/new headless or host explicit R2 same workspace and context, unrelated ordinary headless R3 isolated; both SDK host cases, restart failure and opt-out.

- [ ] Test config/CLI precedence, unique stable IDs/status and report/trace references; update parity docs and limitations. Human vs machine output M5A.

- [ ] **Stage 4 coordination:** Record isolated external machine/headless/SDK caller context and explicit resume scope for S4 delegation; no unapproved host conversation or Memory transfer.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-14 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-14. Address blockers before completion.

- [ ] **Exit gate:** Same intended conversation can be explicitly restored; default headless independent. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 2A: Conversation continuity across surfaces

Release only if continuation is usable on ordinary Agents with correct privacy/settings and actual working selectors; advanced TUI improvements follow. If UI is not yet usable, retain candidate/internal state or ship explicitly supported headless/host controls separately without advertising final TUI.


- [ ] Conversation above authored entry Runs, isolated vs continuous, explicit restart/resume and context budget, preserved phase scopes, no prior action replay.

- [ ] Redacted traces, store privacy/opt out/corruption/scope/current graph, actual TUI/headless/SDK support and old clients/protocol compatibility.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 5: Interaction, output and conversational proof

### M5A: Human and machine output surfaces

> **Scope note:** Separate canonical semantic payload from display, preserve useful assistant detail, machine-readable headless/SDK reports and stdout contract; preserve existing preflight behavior; authored presentation policies in Band 3. Generic canonical vs presentation/output contract; authored terminal policy M7B. No repurposing preflight or host flags.
>
> **Dependencies:** M4A,M4D. **Binding requirements:** D15 / S3-AC-15 / T-15 / R-15.

**Implementation checklist**

- [ ] Inventory current RuntimeTerminalResult/HarnessRunResult, PhaseResult, RunReport and headless stdout/exit and machine frames/SDK consumers; capture legacy fixtures.

- [ ] Define typed separation of canonical semantic value/status from optional human presentation, errors/limits/report refs and metadata; actual result not inferred from nonempty prose.

- [ ] Choose explicit one-shot headless machine output selector/file/envelope preserving --json preflight and --machine bidirectional semantics, stdout/stderr/exit and compatibility; owner decision on default and reader rollout.

- [ ] Implement readable final text for human TUI/headless, retain meaningful existing assistant content without unnecessary model call; structured machine value unchanged and no progress noise in parsable stream.

- [ ] Wire matching Node/Python SDK result/status/protocol types and report compatibility, old clients and config; redact content per policy.

- [ ] Test text/JSON/missing optional presentation, handoff/abort/failure/cancel/limits/approval and waiting when available; invalid CLI flag combinations, stdout parser and actual report.

- [ ] Record candidate authored presentation needs for M6A and M7B; demonstrate human vs machine same Run semantics.

- [ ] **Stage 4 coordination:** Use existing canonical machine terminal/partial/failed/canceled/approval-required output for S4 native delegation rather than process exit or human prose; share version/limitations.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-15 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-15. Address blockers before completion.

- [ ] **Exit gate:** Human and machine consumers read intended outputs; CLI conflicts and SDK backward compatibility. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M5B: Clarification and queued user input foundations

> **Scope note:** Distinguish waiting/completed/failed, safe default queue into next Run, no arbitrary injection mid-operation; extensible safe-boundary model. Authored clarification semantics in M7C. Waiting-for-info and queue foundations; no complex suspension, advanced live prompt steering or approval workaround.
>
> **Dependencies:** M4D,M5A. **Binding requirements:** D10 / S3-AC-10 / T-10 / R-10, D16 / S3-AC-16 / T-16 / R-16.

**Implementation checklist**

- [ ] Design explicit generic clarification question/context and status distinguish missing information vs approval, successful end, failure/abort/cancel/limit; decide initial Run handoff/new entry behavior.

- [ ] Wire TUI/headless typed result/SDK host handling using existing boundary; answer goes through current Conversation Context/new Run, no reuse previous approval or jump phase.

- [ ] Implement ordered queue for active input tied to intended Conversation/scope, pending visible/edit/remove/clear/cancel; no message injection into current model/phase or permission boundary.

- [ ] Define safe dispatch following terminal, failure/unknown action/pending approval behavior (pause or explicit disposition if unsafe), exit/restart behavior and no automatic replay.

- [ ] Preserve existing pending approval suspension/host controls/MFA, later authored clarification candidate M7C.

- [ ] Test queue order/duplicate/clear, active cancellation/error, restart/missing reply, wrong Conversation, clarification then answer and denial; no side effect twice.

- [ ] Document extension point for future safe-boundary injection without implementing live steering.

- [ ] **Stage 4 coordination:** Verify external callers preserve human approval/clarification and safe queue/cancellation boundaries; refuse unsupported required interaction, no synthetic user approval.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-10, T-16 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-10, R-16. Address blockers before completion.

- [ ] **Exit gate:** Explicit waiting and queued follow-up behavior all claimed surfaces. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 2B: Readable results, clarification and queued follow-ups

Existing standard behavior only; authored presentation/clarification policy remains candidate M7. Release when generic consumer paths actually work, not pending UI-only wire changes.


- [ ] Canonical vs human output, one-shot vs preflight --json vs bidirectional --machine and old clients verified.

- [ ] Clarification distinct from approval and completed, pending queue visible/clearable on supported surface and safe no duplicate effects.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 5 (continued): Interaction, output and conversational proof

### M5C: Interaction-first TUI

> **Scope note:** Generic branding and conversational focus; useful input/composer/streaming/status/cancellation, responsive layout; no special Developer-only behavior. Interaction-first generic TUI, inspection depth M5D; no coding-agent clone or Agent-specific special screen.
>
> **Dependencies:** M5A,M5B,M3G. **Binding requirements:** D17 / S3-AC-17 / T-17 / R-17, D09 / S3-AC-09 / T-09 / R-09, D10 / S3-AC-10 / T-10 / R-10.

**Implementation checklist**

- [ ] Review current M19 screenshot/source and normal Agents, identify confusing readiness vs idle state, diagnostic density and composer behavior; owner product priorities.

- [ ] Design main focus selected Agent/Conversation, clear prompt/composer and user/assistant answer, meaningful streaming/activity/phase status and cancel; use existing style/key patterns not exact clone.

- [ ] Implement follow-up/queued input state and clear operations, clarification question vs approval request, wait/no run and blocked remediation; auth not obtained via prompt.

- [ ] Generic title/branding from config, no hardcoded Developer; choose collapsible panels/focus/visibility rather than mandate two formal modes.

- [ ] Implement readable final presentation from M5A, long output/scroll and input responsiveness during work; no forcing raw JSON for normal human.

- [ ] Test actual narrow/wide terminal/resize/key navigation, no Run, blocked/ready conflict, slow/failure/interrupt/approval/clarification; preserve debug views and trace policy.

- [ ] Zack manual check baseline vs actual screen, focused improvement scope and screenshots redacted; defer detailed navigation to M5D.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-17, T-09, T-10 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-17, R-09, R-10. Address blockers before completion.

- [ ] **Exit gate:** Zack manual walkthrough and baseline comparison screen captures (sanitized). Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M5D: Execution and context inspection

> **Scope note:** Accessible workspace/preflight, trace, memory and report panels; phase and run navigation, context/compaction visibility, debug mode without forcing noise on typical users. Execution/context inspection and debug navigation; preserve existing visibility rather than replace trace tooling.
>
> **Dependencies:** M5C,M4C. **Binding requirements:** D17 / S3-AC-17 / T-17 / R-17, D13 / S3-AC-13 / T-13 / R-13, D11 / S3-AC-11 / T-11 / R-11.

**Implementation checklist**

- [ ] Inventory Workspace/Run/Trace/Memory/Reports panels, event stream and actual link/path/phase metadata; choose generic focus/toggle/collapse behavior.

- [ ] Add visible ordered Conversation/Run navigation from M4A/B, show selected Run terminal/status and report/trace reference including missing/override and old isolated history.

- [ ] Expose current phase/outcome, exact visible Tool/source (incl MCP), Knowledge/Memory operations and checkpoints/readiness details; not fabricated events/model private reasoning.

- [ ] Show context budget/estimate/selected/compacted/omitted info and reason, reset/disable/new as policy; trace redaction is still enforced in debug view.

- [ ] Ensure typical interaction doesn't require reading dense diagnostics while learner/debugger can get workspace graph/capability status, detail of failed action and Memory/report evidence.

- [ ] Test navigation across multiple Runs/failed/cancelled/no trace, resize/focus/keys, secret redaction, optional/blocked provider states; owner verifies real UI.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-17, T-13, T-11 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-17, R-13, R-11. Address blockers before completion.

- [ ] **Exit gate:** Manual inspection walkthrough from one Run to linked report and context with blocked/ready cases. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M5E: Conversational experience integration proof

> **Scope note:** Real multi-turn/restore/interrupt/failure workflows, all three execution surfaces, privacy/compatibility, before/after evidence. Conversational integration proof, not APDS standard publication.
>
> **Dependencies:** M4D,M5D. **Binding requirements:** D02 / S3-AC-02 / T-02 / R-02, D11 / S3-AC-11 / T-11 / R-11, D12 / S3-AC-12 / T-12 / R-12, D13 / S3-AC-13 / T-13 / R-13, D14 / S3-AC-14 / T-14 / R-14, D15 / S3-AC-15 / T-15 / R-15, D16 / S3-AC-16 / T-16 / R-16, D17 / S3-AC-17 / T-17 / R-17.

**Implementation checklist**

- [ ] Run real normal Agent multi-turn follow-up (new Run entry/actual scoped Tool), long context budget, explicit restart/resume, independent headless default and host controls both SDKs.

- [ ] Demonstrate cancellation/queue/clarification/approval distinct, no duplicate side effects; inspect selected events/report/context and old run artifacts.

- [ ] Verify persisted privacy, disabled storage and redacted traces, current graph after edits, no cross-Conversation leakage.

- [ ] Compare TUI first-run and final response to baseline, collect actual setup/time/cost/failure and owner usability assessment.

- [ ] Run affected CLI/SDK/old provider and old package tests, compatibility/env and stdout/machine contracts.

- [ ] Prepare band release/docs editorial and consumer smoke, capture Stage 5 appropriate proof; no candidate APDS claims.

- [ ] Execute and record all H1–H8 using the M1B-approved scenario plan, actual representative ordinary Agent and relevant execution surfaces. Include concrete pass/fail/not-run by scenario, exact graph/versions/config, transcripts, traces, reports and before/after evidence. H2 must show distinct Runs entering the authored Loop with useful correct follow-up without restating context; H3 must show explicit restart and continuity without leakage. Do not substitute scripted UI or Developer-only success.

- [ ] Resolve required failing scenario results or get explicit owner scope change and revised claim. Claude independently verifies observed behavior; Zack separately assesses actual terminal usability/comfort before Band 2C signoff.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-02, T-11, T-12, T-13, T-14, T-15, T-16, T-17 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-02, R-11, R-12, R-13, R-14, R-15, R-16, R-17. Address blockers before completion.

- [ ] **Exit gate:** Band 2C cumulative release gate: H1–H8 results, independent verification and separate owner terminal UX acceptance. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 2C: Interaction-first TUI and conversational experience proof

Cumulative Band 2 owner product gate; retain prior useful 2A/2B releases. Complete all applicable Harness Experience Acceptance Scenarios (H1–H8) before signoff; no final Magic Moment claim before owner review.

**Execution ownership (M1B review amendment):** Codex prepares fixtures/commands and collects automated contract/headless/SDK evidence. Zack performs the required H1/H4/H5/H7 TUI portions in an actual interactive terminal and supplies scenario/candidate/date/outcome evidence before acceptance. Other claimed TUI coverage follows the same rule. Missing interactive evidence is blocked, never replaced by automated-only results or generic owner signoff. This clarifies the future gate; no Band 2C work is started here.


- [ ] Actual interaction/inspection in normal non-Developer Agents, keyboard/narrow/wide terminal, readiness and context/Run navigation, failure/recovery and output.

- [ ] M1B-approved H1–H8 scenario results against M1A baseline, complete multi-Run task and explicit restart without restating relevant context; privacy and cross-surface regression.

- [ ] G5: prompt Zack based on actual interaction/bridge usability, S5 B2/C1 evidence and current Adoption Blockers; ask which approved Stage 4 slice or dependency to advance/refine, advance needed S3 capability, continue Stage 3 candidate work or defer. Reconcile relevant evidence before M6A/M7 without diluting H1–H8 or APDS freeze.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 6: APDS 1.1.0 candidate and multi-version consumers

**G5 — before starting M6A / M7 authored-contract work:** inspect actual Stage 5 discovery/interop/authoring evidence and previous portfolio decisions, prompt Zack to review actual authored needs from approved Stage 4 scope, choose an evidenced candidate refinement or defer with rationale. Distinguish proven needed authored behavior, pure Runner/Manager concerns and speculative Stage 4 work; preserve the existing freeze requirements. This is not a dependency on Stage 4 planning completion.

### M6A: Versioned normative decision record

> **Scope note:** Agree transition handoff/result formats, presentation, clarification, approvals; decide enumerated capability declarations, authored MCP imports, fully authored root Template contract as warranted. Distinguish APDS rules from Runner/Manager implementation; no 2.0.0 or in-place 1.0 edits. Normative decision record, not public standard release; distinguish authored/implementation concerns.
>
> **Dependencies:** M1G,M5E. **Binding requirements:** D18 / S3-AC-18 / T-18 / R-18, D19 / S3-AC-19 / T-19 / R-19, D20 / S3-AC-20 / T-20 / R-20, D22 / S3-AC-22 / T-22 / R-22, D23 / S3-AC-23 / T-23 / R-23, D30 / S3-AC-30 / T-30 / R-30, D31 / S3-AC-31 / T-31 / R-31.

**Implementation checklist**

- [ ] Read M1G ledger, actual APDS 1.0 normative files and manifest/engine validation; inventory each candidate field owning kind/version and downstream required scenario.

- [ ] Consolidate M2A's early explicit-binding candidate and CF-19 planning amendment into this same normative decision record. Reuse its exact schema/semantics/fixture revisions and actual M2A/M2B results; close remaining dependency-membership, inheritance, source and mixed-owner questions before freeze. M2A's bounded early work does not bypass this milestone's other dependencies or approve a separate standard.

- [ ] Reconcile the [M1F findings register](#m1f-third-party-execution-trust-review), M1G ledger and actual S3 M2C enforcement/deferral evidence before deciding authored policy. Link finding IDs and declaration/grant/control mappings to candidate decisions or evidence-backed exclusions, preserving owners and revisits before freeze.

- [ ] Decide whether the from/on/to transition owns the handoff contract, including text/JSON format, schema dialect and description. Do not require a redundant target input definition.

- [ ] Specify semantics for explicit and implicit legacy transitions and terminal outcomes; decide how result repair applies.

- [ ] Decide when presentation is optional or required, separately from canonical transition payload.

- [ ] Distinguish authored clarification requirements from generic Runner waiting behavior; specify checkpoint descriptions and required request context.

- [ ] Evaluate capability enums, grants, per-action approvals and credential policy using M1F trust evidence and M2C actual enforcement/deferral findings. Document portable intent vs OS-specific execution controls, supported and unknown capabilities, runtime resource vs user-data scope, strict failure vs explicit legacy/weaker policy, version-change grant review and effect on existing 1.0 environment behavior. Do not freeze normative declarations based on unverified enforcement assumptions.

- [ ] Determine whether MCP import requirements belong in an authored package or ordinary consumer configuration, and prove the required import workflow.

- [ ] Determine whether provided Template roots require normative changes, based on actual generation and conformance cases.

- [ ] Check native Memory Blueprint operations and exact-reference needs against the current owner contract.

- [ ] Write the compatibility model for an old Agent selecting a new Loop, the inverse, and mixed Skill/Tool owners; include an unsupported case. Each package retains its own standard.

- [ ] Separate artifact validation from selected-graph and Runner compatibility and Health evidence. Keep 1.0 immutable.

- [ ] Define concrete candidate schema/prose/examples and independent fixture cases, exact fields or evidence-backed conditional exclusions, mark open interface and freeze probes.

- [ ] List cross-band probes and dependencies incl candidate real Developer composition/Loop/Memory/Template/MCP/local graph; get Zack approval before changing authored interfaces, no planned patch.

- [ ] For each candidate field or proposed exclusion, record actual consumer and downstream requirement in the ledger, positive/negative fixture IDs, candidate revision, proof owner and blocked releases. Choose conditional authored dispositions with actual probe evidence, not a prediction alone.

**Approved M1F follow-up tasks**

These unchecked tasks make the accepted findings actionable in this owning slice. Complete them with scoped evidence or the explicitly permitted owner-reviewed disposition; M1F acceptance does not complete their implementation. Detailed private evidence remains in the findings register linked above.

- [ ] **M1F-FU-11 (TR-02, TR-07, TR-10):** Resolve the M1G permission-lifecycle questions against actual M2C results: owning kind/version for declarations versus Manager/host grant policy, required/optional compatibility, legacy/mixed-version behavior, credential authority and additional requests on upgrades. Record each adopted candidate or evidence-backed exclusion, owner and test oracle in the freeze ledger; preserve immutable APDS 1.0 semantics.

- [ ] **M1F-FU-12 (TR-08, TR-09):** Before freezing any permission-related contract, reconcile every assumed control with exact tested backend/runtime support and read-confinement exceptions. Keep OS implementation details outside APDS; assign a decision/revisit for unsupported assumptions and obtain owner approval of limitations rather than treating metadata as enforcement.

**Approved M1G clarification tasks**

- [ ] **M1G-FU-08 (CF-01–22):** Classify each ledger row as an approved required authored need, a conditional adoption/exclusion decision, or an implementation-boundary proof, with consumer-specific verification responsibilities. Website inspection and Registry validation are not runtime execution. Keep separately unapproved future enhancements out of automatic freeze blockers, while resolving all approved normative needs and conditional decisions before freeze; a later adopted normative change reopens affected evidence through change-control.

- [ ] **Stage 4 coordination:** Review actual S4 M1/M2/M5–7 authored-contract needs with the native owner before candidate selection/ledger closure; record existing 1.0-compatible alternatives and any actual affected authoring/readers. No new kind or speculative export/import contract; full M6D still needed where multi-standard.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-18, T-19, T-20, T-22, T-23, T-30, T-31 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-18, R-19, R-20, R-22, R-23, R-30, R-31. Address blockers before completion.

- [ ] **Exit gate:** Candidate contract record reviewed; every downstream authored need has a probe and owner. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M6B: 1.1.0 candidate schema, semantics and shared fixtures

> **Scope note:** Human-first normative bundle, independent validator cases and mixed-version interoperability examples. Freeze/tag only after integration evidence. Create separate candidate 1.1 bundle, never freeze merely after schema edit.
>
> **Dependencies:** M6A. **Binding requirements:** D18 / S3-AC-18 / T-18 / R-18, D19 / S3-AC-19 / T-19 / R-19, D20 / S3-AC-20 / T-20 / R-20, D22 / S3-AC-22 / T-22 / R-22, D23 / S3-AC-23 / T-23 / R-23.

**Implementation checklist**

- [ ] Copy/derive starting canonical schema/semantics in separate candidate version location; preserve exact published APDS 1.0 tag/digest and editor path behavior.

- [ ] Incorporate the existing M2A explicit-binding candidate in that same canonical bundle and shared corpus; retain its provenance and regressions rather than inventing a second selector definition. Verify current independent validation and mixed-owner compatibility before freeze; early M2A results alone are not full consumer readiness.

- [ ] Author human-readable normative rules for agreed 1.1 fields, version identity/selection and compatibility, not just a JSON Schema diff.

- [ ] Include illustrative examples explaining optional defaults and existing legacy behavior.

- [ ] Assign stable shared positive and negative fixture IDs for transitions, outputs, schemas, approvals, adopted conditional fields and mixed references.

- [ ] Include invalid combinations, unknown standard and legacy inference cases, with expected outcomes.

- [ ] Create actual candidate packages and representative selected graph test material (local), examples for 1.0 Agent+1.1 Loop and reverse; no fake published digest.

- [ ] Set the interface and report format for independent Rust and Python validation against the shared fixture data version.

- [ ] Record exact before/after diff and make consumer tests use the same bundle revision, not a mutable duplicate schema.

- [ ] Mark candidate not published/supported and track exact revision/probe ledger. Allow iteration and rerun parity until freeze review.

- [ ] Track exact candidate bundle and consumer source revisions in ledger rows; record actual results/evidence and Claude/owner disposition as available. Every candidate or relevant consumer revision reopens affected rows as stale until rerun.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-18, T-19, T-20, T-22, T-23 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-18, R-19, R-20, R-22, R-23. Address blockers before completion.

- [ ] **Exit gate:** Candidate bundle and comparison against immutable 1.0 with fixture IDs; no publication. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M6C: Manager/CLI multi-standard validation and compatibility

> **Scope note:** Reader tolerance first; init/lint/package/lock/resolve/inspect understand supported versions, legacy behavior unchanged; upgrade path and errors honest. Manager/CLI validate/read supported APDS identities/versions; no default 1.1 emission before freeze.
>
> **Dependencies:** M6B. **Binding requirements:** D18 / S3-AC-18 / T-18 / R-18, D06 / S3-AC-06 / T-06 / R-06, D21 / S3-AC-21 / T-21 / R-21.

**Implementation checklist**

- [ ] Inspect current manifest/lint/semver init/install/package/lock/inspect standard dispatch and legacy inference, old schema URL path and supported rules; map writer/reader consumers.

- [ ] Implement independent Rust validation selected by authored standard identity and version.

- [ ] Preserve 1.0 schema/semantics and legacy read behavior. Require explicit standard on new authoring; do not switch default emission to 1.1 before the release gate.

- [ ] Update init/lint levels/package/resolve/lock/inspect for both, owner-specific fields/selected graph and unsupported version/domain diagnostics; do not silently downgrade.

- [ ] Handle mixed owner graph 1.0 Agent+candidate Loop/inverse/Skill-Tool exact refs, validation vs Runner readiness evidence as distinct; valid no Loop still no executable promise.

- [ ] Ensure actual Manager graph/lock metadata and old reader migration or explicit error, released legacy artifact regressions.

- [ ] Run shared fixtures both versions and compare candidate Rust results with Registry later; include actual packaged/resolved graph negatives not just standalone JSON.

- [ ] Reader preparation safe; defer standard-emitting published defaults/tags until freeze, record actual candidate revision.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-18, T-06, T-21 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-18, R-06, R-21. Address blockers before completion.

- [ ] **Exit gate:** Independent Rust results and compatibility matrix against frozen 1.0 and candidate. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M6D: Independent Registry multi-standard validation

> **Scope note:** Publish enforcement, metadata/provenance, per-artifact/selected-graph Health & Security, compatibility evidence and old version immutability. Independent Registry version-aware validation and evidence; no trusting CLI, no candidate official publication.
>
> **Dependencies:** M6B,M6C. **Binding requirements:** D18 / S3-AC-18 / T-18 / R-18, D06 / S3-AC-06 / T-06 / R-06, D22 / S3-AC-22 / T-22 / R-22.

**Implementation checklist**

- [ ] Inspect current app/apds validator/publishing/finalize/resolve/Health metadata and migrations/source schema; plan version selection and reader-first compatible rollout.

- [ ] Implement independent Python conformance by owning APDS; consume the shared corpus and validate the actual uploaded artifact bytes and its dependency identity.

- [ ] Reject metadata/manifest standard mismatch and known invalid artifacts, regardless of CLI-side validation.

- [ ] Persist the exact standard identity/version per artifact; allow historical legacy inference only where intended.

- [ ] Record selected graph evidence by actual owner. Keep runtime support distinct from package conformance and provenance evidence.

- [ ] Support compatible mixed graph, invalid/unknown/unsupported differences, private/public exact visibility and old versions unchanged; do not claim local readiness from Registry.

- [ ] Test on disposable PG DB with migrations/rollback/old reader, unauthorized/invalid/mixed upload/finalize, frozen immutability and actual package digest.

- [ ] Run independent corpus both versions and compare fixture IDs/outcomes with Rust; record parity discrepancies and fix, no shared validator implementation.

- [ ] Candidate staging tests only; production reader compatibility and publication after formal freeze.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-18, T-06, T-22 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-18, R-06, R-22. Address blockers before completion.

- [ ] **Exit gate:** Python parity results and actual Registry artifact acceptance/rejection fixtures. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M6E: SDK multi-standard loading/hosting contracts

> **Scope note:** Node/Python typed metadata, exact identity and structured result compatibility; verification against matching CLI and released old versions. Both SDKs typed metadata/host contract for owning standards and exact graph; metadata inspection not execution.
>
> **Dependencies:** M6C,M2B,M5A. **Binding requirements:** D18 / S3-AC-18 / T-18 / R-18, D06 / S3-AC-06 / T-06 / R-06, D15 / S3-AC-15 / T-15 / R-15.

**Implementation checklist**

- [ ] Audit Node/Python models/loaders and matching CLI machine protocol, existing standard field/metadata errors and version capability handling.

- [ ] Add typed metadata for supported candidate declarations and owning APDS identity; preserve prior fixtures, validate exact selected graph without flattening same-name versions.

- [ ] Support actual host protocol results/transition/presentation as Runner introduces, explicit unsupported minimum CLI version and reader compatibility; no SDK separate Loop engine.

- [ ] Test 1.0, legacy inferred, candidate 1.1, mixed graph and wrong/unknown version metadata; load without executing.

- [ ] Test actual host with matching CLI and candidate semantics, old released SDK/CLI where supported; exact identity and phase/terminal evidence.

- [ ] Prepare version bumps/CI release ordering CLI first, avoid temporary CLI_REF/lock drift, candidate APIs not marketed GA.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-18, T-06, T-15 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-18, R-06, R-15. Address blockers before completion.

- [ ] **Exit gate:** Both SDK suites with matching and legacy version matrix. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M6F: Website and evidence presentation for standards

> **Scope note:** Registry detail/Health & Security/compatibility and versioned docs reflect capabilities, no false readiness or support claims. Website evidence/standard display and consumer-reader prep; no broad category redesign.
>
> **Dependencies:** M6D,M6E. **Binding requirements:** D18 / S3-AC-18 / T-18 / R-18, D34 / S3-AC-34 / T-34 / R-34.

**Implementation checklist**

- [ ] Audit package detail Health & Security/compatibility/versioned standard route and docs rendering, existing data DTOs/APDS links, legacy/unsupported cases.

- [ ] Display exact owning standard/version and per-artifact validation/evidence separately from graph compatibility, supported Runner and local ready/run; missing evidence neutral not guaranteed secure.

- [ ] Test mixed owner graph incl old Agent+new Loop and candidate vs frozen, unknown standard, no evidence, actual local/external provenance as applicable; no fake badge.

- [ ] Preserve public/private eligibility and exact/latest URLs/cache; avoid changing unrelated landing/detail design.

- [ ] Update standards:check/readers and versioned docs source preparation in branch, canonical immutable files only after gate; no candidate support claim on prod.

- [ ] Run web CI and visual/route checks; Zack/Planner decide public editorial copy and compatibility instructions before band release.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-18, T-34 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-18, R-34. Address blockers before completion.

- [ ] **Exit gate:** Website build/standards:check and visible truthful evidence on representative detail pages. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

**G5 — before selecting M7 authored slices:** recheck the M6A candidate decisions, actual Stage 5 evidence or documented gap, and change impact; if evidence materially changes a requirement, obtain Zack's explicit scope decision and reopen affected ledger rows under D18. If already reviewed and unchanged, link the decision; do not create competing approval or reopen frozen contracts.

## Milestone 7: Authored execution contracts and APDS closure

### M7A: Transition-level semantic handoffs

> **Scope note:** Optional text/JSON/JSON Schema and descriptions on transitions (including terminal), validate/repair bounded by configured policy; pass validated payload unchanged and identifiable. Outcome-specific semantics, no duplicative input contract. Portable edge-specific handoff/repair semantics; no redundant target input or arbitrary phase override.
>
> **Dependencies:** M6B,M6C,M5A. **Binding requirements:** D19 / S3-AC-19 / T-19 / R-19, D18 / S3-AC-18 / T-18 / R-18.

**Implementation checklist**

- [ ] Inspect LoopTransition from/on/to, explicit/implicit outcomes and terminal targets/PhaseResult existing validation/structured repair; finalize candidate fields per M6A.

- [ ] Support the selected transition's optional text or JSON handoff format and its schema/description.

- [ ] Statically validate invalid edge, outcome, format, schema or dialect in author and Registry paths. Preserve the old uncontracted/default implicit-complete path.

- [ ] Resolve chosen edge from actual phase/outcome, validate candidate output's format/schema; record metadata and pass exact unchanged semantic payload to target, separate context and identified edge owner.

- [ ] Handle divergent outcome contracts and multiple incoming shapes, shared phase default only if justified and unambiguous; $end/$handoff/$abort applicability explicit.

- [ ] For malformed result, wrong outcome, invalid JSON or schema mismatch, request bounded repair with field diagnostics. Do not repeat a side-effect Tool to repair a result.

- [ ] Reuse prior repair configuration if appropriate; otherwise document a separate limit. Record usage and a truthful failure terminal when exhausted.

- [ ] Test repair success/exhaustion/prior Tool output, limit and wrong edge, canonical payload equality at target, legacy and mixed 1.0 Agent/candidate Loop actual execution.

- [ ] Extend shared fixtures/readers and report results; candidate freeze probe real engine, not only manifest validation.

**Approved M1G clarification tasks**

- [ ] **M1G-FU-01 (CF-02/03/04):** Keep portable authored result/handoff validity separate from reference-Runner repair algorithms, counters and scheduling. Test exact canonical payload propagation and bounded invalid-result handling without requiring an independent Runner to reproduce the internal repair implementation; preserve separate Tool-effect retry semantics.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-19, T-18 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-19, R-18. Address blockers before completion.

- [ ] **Exit gate:** Actual selected edge trace proves canonical matching payload; fixture parity. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M7B: Authored terminal/presentation policy

> **Scope note:** Optional vs required human presentation and semantic output (text/JSON), distinct machine envelopes, repair/validation behavior; avoid mandatory extra call if unnecessary. Authored terminal presentation policy on canonical result; no mandatory extra model call.
>
> **Dependencies:** M7A,M5A. **Binding requirements:** D19 / S3-AC-19 / T-19 / R-19, D15 / S3-AC-15 / T-15 / R-15.

**Implementation checklist**

- [ ] Use D19 decision for optional/required presentation and description/format alongside semantic result (text/JSON); settle exact Loop field and scope/terminal applicability.

- [ ] Validate authored contract independently, preserve old no-presentation Agents; use existing suitable assistant content or generate alongside semantic result, not forced second invocation.

- [ ] Implement required presentation missing/invalid format repair within bounded policy and actual status; description guidance not deterministic check of truthful meaning.

- [ ] Keep canonical semantic result unchanged for machine and phase consumers, human output appropriate, evidence and redaction; test stdout/preflight/host compatibility M5A.

- [ ] Exercise no-policy, optional empty, required valid, missing/malformed exhausted, failure/terminal handoff; assert model call count not unnecessarily increased.

- [ ] Update candidate corpus and SDK/CLI readers, actual Run proof with differing human vs machine result and known limitations.

**Approved M1G clarification tasks**

- [ ] **M1G-FU-02 (CF-05):** Exercise canonical result, selected handoff contract and human presentation as three distinct concepts across SDK/headless/TUI/report consumers. Preserve authoritative machine data, required presentation presence/format and useful human output without unnecessary extra model calls; do not equate natural-language fidelity with schema validity.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-19, T-15 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-19, R-15. Address blockers before completion.

- [ ] **Exit gate:** Readability and structured stdout/host/report compliance with tests. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M7C: Authored clarification and continuation behavior

> **Scope note:** Generic waiting/clarification/handoff semantics distinguish approval, failure and completion; reconnect safely through context and current state. Authored clarification semantics if justified, ordinary waiting/continuation required; avoid complex interactive suspension by default.
>
> **Dependencies:** M7A,M5B. **Binding requirements:** D16 / S3-AC-16 / T-16 / R-16, D19 / S3-AC-19 / T-19 / R-19, D18 / S3-AC-18 / T-18 / R-18.

**Implementation checklist**

- [ ] Use M6A candidate decision and existing $handoff/status/approval protocol, define distinguish waiting reason/question/context and valid authored fields if needed.

- [ ] Implement candidate Loop parsing/validation/Engine handling that yields explicit waiting rather than successful completion, or record Runner-only approach preserving old handoff.

- [ ] Continue through M4 Conversation and new authored entry when user answers/current graph verified; keep existing pending approvals separate and denial not answer authorization.

- [ ] Test missing information, answered follow-up, repeated/missing answer, restart, decline, cancel and unresolved scope; actual machine status and user prompt.

- [ ] Check legacy $handoff/$end/$abort semantics and shared candidate fixtures; no hidden phase resumption or approval reuse.

- [ ] Document conditional suspension/non-normative decision and actual downstream Developer probe before freeze.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-16, T-19, T-18 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-16, R-19, R-18. Address blockers before completion.

- [ ] **Exit gate:** Question and status compatible across surfaces; conditional scope documented. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M7D: Checkpoint descriptions and approval evidence

> **Scope note:** Authored description and appropriate structured request context; actual scope/action/recipient/data, reviewable reason, decision returned and respected; denial and retry. Authored checkpoint description and actual approval evidence, preserve existing approval semantics/MFA.
>
> **Dependencies:** M7A,M5B. **Binding requirements:** D20 / S3-AC-20 / T-20 / R-20.

**Implementation checklist**

- [ ] Inspect Loop checkpoints and current evaluation before target phase/ApprovalController/pending resolution; add description per candidate and assess structured required context fields.

- [ ] Read approval-related entries in the [M1F findings register](#m1f-third-party-execution-trust-review). Link their IDs to request context, reviewed scope and decision-binding checks, or record owner-approved deferral/limitations and revisit; approval of a request is not proof that the process is isolated.

- [ ] Build the approval request snapshot from actual selected capability identity/version, validated args, action, target, scope and change/evidence.

- [ ] Show the known risk and validate any required authored approval evidence. Do not treat model-generated descriptions as proof of actual state.

- [ ] Display request description and known concrete details in TUI/headless/host; return explicit approval/deny/pending reason, existing MFA and missing-controller behavior.

- [ ] Bind decision to action/material inputs/version/fingerprint and check changes at dispatch; stale requires fresh authorization, denial/pending/timeouts/cancel no allow.

- [ ] Test actual checkpoint approve/deny/reject routes, pending/resume existing vs clarification, altered args/file/version, secret redaction, host/SDK and old checkpoint fixtures.

- [ ] Record example publish request/evidence and candidate independent validation/actual engine probe.

**Approved M1F follow-up tasks**

These unchecked tasks make the accepted findings actionable in this owning slice. Complete them with scoped evidence or the explicitly permitted owner-reviewed disposition; M1F acceptance does not complete their implementation. Detailed private evidence remains in the findings register linked above.

- [ ] **M1F-FU-13 (TR-07):** Verify approval requests and dispatch refer to the same selected capability/version, validated arguments, target/scope and material fingerprint where adopted. Exercise deny/pending/stale or changed material without unauthorized dispatch; report interrupted or uncertain effects distinctly from rollback. Record any bounded candidate exclusion and owner decision.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-20 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-20. Address blockers before completion.

- [ ] **Exit gate:** Test approval accept/deny/changed input/cancel, readable request and machine result. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M7E: Capability declarations / grants (conditional)

> **Scope note:** If justified by trust and per-Tool feasibility review, portable enumerated declarations incl. Tool action variability and credential needs; declare vs grant vs enforced/unknown explicit, and evaluate capability changes across exact versions. Conditional enum/declaration/grant semantics; first-party trust mitigations required regardless. No full entitlement enforcement promise or OS-specific normative fields.
>
> **Dependencies:** M1F,M6A,M7D. **Binding requirements:** D20 / S3-AC-20 / T-20 / R-20, D05 / S3-AC-05 / T-05 / R-05, D18 / S3-AC-18 / T-18 / R-18.

> **Planning input from M1F:** Evaluate required versus optional declarations and a pre-execution compatibility gate. Denied required capabilities would prevent execution; optional denial may permit explicit reduced functionality. Restrict undeclared access where enforcement supports it, preserve legacy decisions and distinguish publisher capability requirements from consumer-required controls. Reconcile Manager-owned install/inspect/upgrade review, persistent trusted consumer grants and deferred configuration across CLI/SDK/Harness/AgentPM-served MCP. No required/optional fields, defaults or compatibility semantics are frozen by this reminder. These are investigations for this owning slice, not expanded M1F implementation.

**Implementation checklist**

- [ ] Use M1F/M6A threat and owner record to decide portable capability enum(s), scopes, credential use/inheritance and unknown semantics; enumerate precisely, not free text only.

- [ ] Consume the [M1F findings register](#m1f-third-party-execution-trust-review) and S3 M2C's actual launcher/policy results. Where declarations/grants are adopted, trace each supported mapping from authored request through consumer grant to enforced control, including a Tool denied external network access. Reuse the real allowed/blocked isolation probes on claimed backends; an ungranted request must be blocked, and a required control that cannot be enforced must cause strict refusal. Keep unsupported/unknown controls and any explicit weaker mode visible. Update relevant finding IDs with verification or owner-approved deferral/revisit; metadata alone never establishes isolation. Carry the approved M1F Manager-owned permission-planning direction: installation/inspection/upgrade review may defer grants until execution; independently trusted version-aware/scoped consumer grants serve all Tool consumers. Review added permissions, transitive Tools and legacy packages; publisher metadata and lockfiles are not authorization. Evaluate supported control subsets independently while refusing any unsupported required restriction. Storage/API/consent details remain candidate decisions.

- [ ] Separate package declared possible effects from user/Runner granted subset and actually enforced controls, what remains unknown/advertised; verify no break to normative 1.0 env and mixed versions. Absent legacy declaration is unknown, not no privileges. Specify strict refusal if a required control cannot be enforced; explicit compatibility modes never imply isolation. Keep OS-specific policy/launcher/resource mapping outside normative APDS, distinguish runtime/dependency access from user-data access and network permissions from remote read/write authorization.

- [ ] Evaluate version-aware capability comparison with exact resolved Tool identity (including inherited/direct bindings), requested scope increases, version update/re-pin and fresh consumer authorization when a new release requests additional access; no silent expansion of a previous grant. If adopted, expose declaration and change evidence via appropriate Registry/website detail/Health and Manager/install/update/readiness/SDK inspection surfaces, distinguish author declaration, provenance, grant and actual enforcement rather than using an unconditional security badge.

- [ ] If adopted write candidate normative schema/semantics/fixtures and validators, Registry/website evidence and Runner checks where actually enforceable; no false security indicator.

- [ ] Test recognized/unknown enum, absent legacy declaration, credential grant denied, scope excess, exact component owner and actual dispatch/environment. Where adopted test unchanged vs expanded requested capability on actual version update, denied/re-granted subset, strict unsupported policy/refusal and actual allowed/blocked operation on claimed backend(s); test residual where no OS restriction and preserve mixed-version behavior.

- [ ] If no normative declaration justified, document why, actual scope/credential policy and residual risk with Zack/Claude; no stalled gate.

- [ ] Close candidate ledger before freeze with evidence, public wording, supported/unsupported backend and surface distinctions, and approved conditional dispositions. Hand off released verified security scenarios and limits to Stage 5 per D34; no public claim from a candidate/prototype.

**Approved M1F follow-up tasks**

These unchecked tasks make the accepted findings actionable in this owning slice. Complete them with scoped evidence or the explicitly permitted owner-reviewed disposition; M1F acceptance does not complete their implementation. Detailed private evidence remains in the findings register linked above.

- [ ] **M1F-FU-14 (TR-02, TR-07):** Decide Manager-level consumer grant ownership and lifecycle: installation review may defer configuration, trusted automation may supply scoped grants, persistent grants bind exact identities/operations, and upgrades/transitive Tools cannot silently expand consent. Specify consistent consumption across CLI/SDK/Harness/AgentPM-served MCP; neither publisher metadata nor a lockfile grants authority. Record adopted storage/API/UX scope or an approved exclusion.

- [ ] **M1F-FU-15 (TR-07):** Decide required versus optional declaration semantics through the candidate gates. If adopted, verify pre-execution refusal for denied required capabilities, documented reduced functionality for optional denial, supported restrictions on undeclared access and explicit legacy/unknown behavior. An optional publisher request cannot weaken a consumer-required restriction; preserve mixed APDS 1.0 compatibility.

- [ ] **M1F-FU-16 (TR-08, TR-09, TR-10):** Verify each adopted declaration/grant/control mapping against actual backend capabilities, including read-grant separation, network denial versus remote read/write authorization, and unsupported required-control refusal. Expose supported/unsupported/unknown enforcement accurately and keep narrower deliberately selected policies distinct. Reconcile remaining read-confinement work with the high-priority M2C investigation and dated/triggered revisit.

**Approved M1G clarification tasks**

- [ ] **M1G-FU-03 (CF-09/10):** For any adopted permission compatibility model, distinguish required access granted, explicitly denied and not yet configured. Denied and pending required access cannot execute; granted access still requires enforceability and other policy. Optional denial may permit reduced functionality. Acquisition/inspection-only success must not falsely advertise execution readiness; settle exact install/deferred UX here.

- [ ] **M1G-FU-05 (CF-10/13):** Define and test how mutable local source/content changes re-evaluate or invalidate affected scoped persistent grants and contextual authorization even when manifest name/version is unchanged. An unchanged version or lock identity cannot authorize materially changed local behavior; coordinate fingerprints and stale evidence with M8A and the actual execution boundary.

- [ ] **Stage 4 coordination:** Check actual external-call/bridge protection needs before conditional declaration/grant decision; if required controls cannot be enforced, refuse instead of exporting weaker semantics. No speculative S4 candidate triggers APDS expansion.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-20, T-05, T-18 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-20, R-05, R-18. Address blockers before completion.

- [ ] **Exit gate:** Owner-reviewed portable declaration/grant decision and evidence, adopted actual enforcement or explicit limitations/disposition, legacy/mixed-version and expanded-capability checks where relevant; no free-text entitlement or overclaim. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M7F: Action-level approvals (conditional)

> **Scope note:** Assess per-input action policies vs phase-level approval; implement only enforceable bounded mechanism, never infer safety solely from description. Conditional actual invocation approvals beyond phase gates, not infer safety from model or enforce impossible general code effects.
>
> **Dependencies:** M7D,M7E. **Binding requirements:** D20 / S3-AC-20 / T-20 / R-20, D05 / S3-AC-05 / T-05 / R-05.

> **Planning input from M1F:** Reconcile action-level approvals with the proposed required/optional capability compatibility check and independently trusted Manager/consumer grants. Optional capability denial must not bypass a consumer-required restriction or authorize undeclared effects; actual reduced-functionality and enforcement behavior needs evidence. Keep conditional semantics undecided and consume the high-priority read-confinement limits/alternatives from M2C and the existing Stage 4 planning packet. These are investigations for this owning slice, not expanded M1F implementation.

**Implementation checklist**

- [ ] Assess Tool op variability (read/write input enum) and separate first-party read/write best practice vs arbitrary third-party Tool; pick deterministic action mapping only if feasible.

- [ ] Review action-variability entries in the [M1F findings register](#m1f-third-party-execution-trust-review). Tie relevant finding IDs to actual dispatch/approval controls and outcomes, or owner-approved deferral/revisit. Distinguish OS-level network denial from application-level authority to read or write through an allowed connection; neither declaration nor approval alone proves those effects are restricted.

- [ ] Specify a conservative policy for unknown/absent declarations and blanket per-invocation approvals.

- [ ] Use actual validated arguments, exact selected identity and material fingerprint at decision and dispatch. Tie changed values to M7D's fresh-decision behavior.

- [ ] If adopted implement candidate contract/Runner enforcement and host/TUI request, denial/stale grant and blocked dispatch; preserve ordinary phase checkpoint mechanism.

- [ ] Test op=read vs op=write, malicious/missing action, arg changes after consent, old Tool and inherited scope, no authorization from description; real controlled mutation denial.

- [ ] If not adopted record evidence and limitations/phase approval approach, owner review. Update freeze ledger; no universal sandbox claim.

**Approved M1F follow-up tasks**

These unchecked tasks make the accepted findings actionable in this owning slice. Complete them with scoped evidence or the explicitly permitted owner-reviewed disposition; M1F acceptance does not complete their implementation. Detailed private evidence remains in the findings register linked above.

- [ ] **M1F-FU-17 (TR-07, TR-10):** Evaluate deterministic input-dependent action approval against the selected Manager/consumer grants: read/write or unknown actions, changed arguments/material and optional-capability denial. If adopted, prove blocked unauthorized effects and fresh decisions on changed inputs; otherwise record the evidence-backed conditional exclusion. Socket permission and a model description do not establish remote authorization, and uncertain interruption must not trigger blind retries.

- [ ] **Stage 4 coordination:** Reconcile actual external delegation approval/interaction requirements with existing conditional action-policy decision, preserve native safeguards and freeze ledger.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-20, T-05 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-20, R-05. Address blockers before completion.

- [ ] **Exit gate:** Conditional disposition or tested bounded action policy; first-party separate read/write preferred. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M7G: Authored MCP imports (conditional)

> **Scope note:** If adopted in 1.1.0, portable authored requirement/default import semantics, consumer overrides/auth/permission, effective phase/allowlist; do not overload 1.0 export semantics. Conditional portable authored MCP imports distinct from existing exports; runtime import hardening M9 regardless.
>
> **Dependencies:** M6A,M6B,M7E. **Binding requirements:** D23 / S3-AC-23 / T-23 / R-23, D18 / S3-AC-18 / T-18 / R-18.

**Implementation checklist**

- [ ] Audit actual bindings.mcp/export and config imports from M1G/M9A early, expected Developer/GitHub authored needs; decide if portable requirement belongs in 1.1.

- [ ] If adopted specify required/optional external capability IDs/default vs consumer connection/override/auth/permission, scope phase allowlist and discovery compatibility; no embedded secret or auto-server execution.

- [ ] Implement the adopted candidate MCP declaration schema and semantics and positive/negative independent validation and reader cases.

- [ ] Do not overload old export fields or assign an external MCP capability a fake package lock identity.

- [ ] Probe actual runtime with M9 fixture before freeze: optional vs required missing, expected/new discovery, consumer override and credentials/permissions, scope and old exports.

- [ ] If config-only sufficient document why and how ordinary Template provides config; required runtime behavior M9 unaffected.

- [ ] Close candidate ledger with owner signoff and probe evidence (pre-freeze M9 parts may move early).

**Approved M1G clarification tasks**

- [ ] **M1G-FU-07 (CF-15/16):** If portable MCP requirements are adopted, verify different consumer-approved connections can satisfy the same declared capability need. Package requirements must not force server selection, launch commands, credentials, extra Tool exposure or read/write authority; preserve independent consumer configuration/authorization and config-only alternatives.

- [ ] **Stage 4 coordination:** Separate real authored MCP capability need from consumer Harness config/hosted read-only discovery and local whole-Agent invocation; no automatic external server software provisioning.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-23, T-18 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-23, R-18. Address blockers before completion.

- [ ] **Exit gate:** Candidate contract and runtime probe or evidence-backed exclusion before freeze. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M7H: Fully authored Template root contract

> **Scope note:** Required outcome: support provided renderable agent.json, dependency agreement, variable/conformance checks before publish and after generation. If authored contract changes, include here in 1.1; otherwise implementation in M9C. Required fully authored Template root outcome; candidate contract only if necessary; actual generation M9C before freeze.
>
> **Dependencies:** M6A,M6B,M6C,M6D. **Binding requirements:** D22 / S3-AC-22 / T-22 / R-22, D18 / S3-AC-18 / T-18 / R-18.

**Implementation checklist**

- [ ] Read commands/new.rs root synthesis/render/dependency selection, manifest Template metadata, actual archive/Registry validation paths and existing setup scripts.

- [ ] Decide proposed Manager convention vs authored Template contract; preserve synth fallback, generated Agent standard ownership vs Template and root/scope safety.

- [ ] Specify dependency agreement (kind/name/version/range/role and binding), variables and representative render/standalone + packaged/resolved conformance; invalid known scaffold not publishable.

- [ ] If new APDS field needed define candidate schema/semantics and shared valid/invalid fixtures, CLI/Registry independent checks against actual artifact bytes.

- [ ] Coordinate actual M9C prototype render and candidate graph before standard freeze incl invalid dependency/root/variable/path tests and historical synth template.

- [ ] Record owner decision on normative vs Manager implementation and freeze probe evidence, no official publication yet.

**Approved M1G clarification tasks**

- [ ] **M1G-FU-06 (CF-14):** Before choosing supplied-root semantics, compare independent consumers of the same immutable APDS 1.0 Template. Demonstrate whether accepting the existing scaffold is a compatible Manager implementation correction. If new portable meaning is required, use a justified reviewed 1.1 declaration; never introduce incompatible interpretations of 1.0. Carry the decision and fixtures into M9C generation/Registry validation.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-22, T-18 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-22, R-18. Address blockers before completion.

- [ ] **Exit gate:** Actual rendered candidate + validators with invalid dependency/path/variable tests; freeze ledger updated. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Band 3 candidate implementation gate — NOT public release
- [ ] M6 and M7 scoped implementations, normative decisions, reader/validator fixtures and compatibility paths reviewed; 1.0 untouched. Record candidate revision, passed/failed checks, remaining ledger rows, links to actual implementation and Claude findings.
- [ ] Mark candidate readiness separately from official Band 3 publication. Advance the relevant downstream candidate slices without waiting on official published 1.1.0 references. Any compatible already supported 1.0 reader fixes may ship independently with ordinary gate; no early canonical publication or default new-version emission.
## Hard gate — APDS 1.1.0 freeze/publication (D18; S3-AC-18; T-18; R-18)

This is a cross-band release checklist, not a huge new implementation milestone. Assign work to smallest existing slice; maintain candidate freeze ledger from M1G/M6A/M6B. Zack and Claude must explicitly approve closure before official tag/versioned normative publication or artifacts/consumer claims using 1.1.0. Candidate can be written privately and implemented against; **not** publish and fix later.

Maintain the following cross-band probe groups (individual field rows belong in the ledger; these groups are minimum coverage, not replacements for them). Start candidate work as soon as dependencies are implementable. A later band's actual publication is never a prerequisite to its candidate probe.

| Probe group | Implementation checkpoint / minimum actual evidence |
|---|---|
| Owner/validator/reader | M1G, M6A–F: actual independent positive/negative corpus, ownership and mixed owner-version resolution/evidence, unchanged 1.0 digest, affected consumer revisions. |
| Transition/approval | M7A–F: actual selected transition contracts, repair bounds, presentation/clarification, checkpoint and adopted policy/credential behavior. |
| Local graph and Template | M8A–E, M7H/M9C: unpublished mixed graph and lock/source mutation, generated supplied root and real validation/rejection; distribution boundaries. |
| MCP and GitHub | M7G, M9A/B, M10C/D: actual import/export capability/permission and representative generated ordinary candidate Agent execution. |
| Portable behavior | M14A–G, M15A/B: scoped Skill/Profile, representative Knowledge and native Memory lifecycle, ordinary Loop transitions tested with actual consumer. |
| Developer candidate composition | Representative candidate M16A work during M15A/B with locally available Tool/Skill candidates: direct Learn, Build/test/deliver, later publish after fresh verification and approval, denial/clarification/limits and human/machine output. No requirement to publish or finish product polish first. |

Every row carries exact candidate and consumer revision, owner/version, requirement and fixture ID, tested command/actual result/evidence, status (open/ready/failed/stale/approved exclusion), dependent release and review/owner decision. Revisions invalidate affected rows. Before formal freeze, compare all later requirements against the ledger and independently review actual evidence. After freeze, record artifact/reader rollout and production smoke separately, rather than retroactively marking a candidate test a released proof.

- [ ] Verify 1.0.0 unchanged; 1.1.0 candidate normative text, schema, semantics, compatibility, examples, shared valid/invalid corpus and exact hashes; version ownership/evidence matrix for mixed graphs, all independent readers/validators. Close every normative open question in M6A and each conditional D20/D23/D22 disposition.
- [ ] Execute actual candidate handoff/presentation/clarification/checkpoint schema paths (M7A–F), including invalid repair/exhaustion, terminal, exact identity and approval changes; if adopted, deterministic action/grant cases; verify intended environment/credential semantics. Test existing 1.0 mixed with candidate in both directions.
- [ ] Exercise local source/frozen/graph/package conformance and distributability (M8A–E probes), provided-root Template render and dependency/variable conformance (M7H/M9C), MCP imports/exports/permissions (M7G/M9A/B), and a candidate generated GitHub Agent (M10C/D). Use actual code, not only schema examples.
- [ ] Exercise real representative Developer candidate Agent and phase graph, authored Loop (M15A/B and representative M16A), native Memory Blueprint operations/triggers (M14G), Profile/Skill inherited binding scope, Knowledge/reference and normal local composition. Include Understand→direct Learn, Build/Validate/Test/Deliver, follow-up publish via Understand→fresh verification/approval and denial, clarification and limits. Prove all authored fields can express required workflows. Use candidate local fixtures if official dependencies not yet published. No need to finish publicity or all product polish merely to test contracts.
- [ ] G5 before official freeze: bring actual Stage 5 evidence and relevant Stage 4 planning questions/blockers to Zack; decide explicitly whether any evidenced change to the candidate belongs in this Stage 3 scope or a later separately planned standard/feature. No unapproved authored expansion or deferral of required probes. Record disposition and reopen/retest affected rows if candidate changed.
- [ ] Compare contract inventory against **all** later Stage 3 requirements, verify all probes and accepted dispositions, no known later work needing 1.1 change. Review with Claude/Zack and record exact candidate revisions plus residual risk. If candidate changes, rerun affected corpus/readers/probes; if incomplete, defer freeze, release only independent backwards-compatible work; no planned 1.1.1.
- [ ] Once approved freeze exact schema/semantics/examples, immutable tag/canonical URLs and reader-consumer rollout, then allow standard-emitting default/official artifacts; production smoke with 1.0/1.1/mixed evidence and actual support. Escalate new normative bugs, do not mutate frozen version.

## Release Band 3: APDS 1.1.0 candidate and frozen publication

M6–7 are candidate implementation/readiness checkpoints, not public 1.1.0 release. Official Band 3 publication is cross-band: after actual contract probes from M8, M9, M10C/D, M14, M15 and representative M16A (see freeze ledger). It does NOT wait for final Band 8 release/marketing or published candidate dependencies. Safe non-emitting compatible reader preparations/1.0 runtime fixes may release sooner; no 1.1.0 public tag/canonical files/artifacts/claims until freeze.


- [ ] Candidate 1.0 immutable diff, actual independent validation corpus/readers and owner-version mixed graphs; authoring/transition/presentation/clarification/checkpoints and conditional declarations proven.

- [ ] Cross-band APDS ledger closed against exact candidate revision, every later authored requirement initially pressure-tested; Claude and Zack approve before official publication.

- [ ] After freeze, reader-first rollout and actual 1.0/1.1/mixed smoke, no known future normative gap or planned 1.1.1.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 8: Unpublished local composition

### M8A: Local source resolution and workspace dependency graph

> **Scope note:** Explicit local-vs-Registry selection, exact version/identity, transitive composition across applicable kinds; Manager-controlled local source mapping, no false registry provenance. Clarify lock/frozen/source-change semantics and mixed standards. Manager explicit unpublished local composition across applicable kinds; runtime prep M8B and publish M8E. No new package manager.
>
> **Dependencies:** M1G,M2B,M6C. **Binding requirements:** D21 / S3-AC-21 / T-21 / R-21, D06 / S3-AC-06 / T-06 / R-06, D18 / S3-AC-18 / T-18 / R-18.

**Implementation checklist**

- [ ] Audit semver/types lock v4/packages/roots and actual local Tool/Agent/Skill behavior, resolver/update/install/frozen/inspect and SDK source selection; record current limits.

- [ ] Design an explicit local-source declaration/mapping using a path, configuration or command where appropriate.

- [ ] Preserve exact kind/name/version/source identity and its owning dependency edges. Never fall back arbitrarily from selected local source to cached or Registry artifacts.

- [ ] Specify how relative workspace paths behave on clone and how explicitly absolute user-local mappings behave.

- [ ] Define source fingerprint, stale detection, frozen install and refresh semantics. Document lock migration and older-reader behavior.

- [ ] Do not fabricate Registry digest, signature or provenance for a local artifact.

- [ ] Extend Manager source selection/transitive dependencies across applicable Agent/Tool/Skill/Loop/Profile/Knowledge/Memory; handle actual local manifests and mixed published nodes, standard owner selection.

- [ ] Validate cycle, missing path, wrong kind/name/range, duplicate source/version collision and hidden fallback; report actionable source/owner error.

- [ ] Fixture local Agent→local Skill/Loop, Skill→local Tool plus published different-version Tool; actual selected graph exact identity and inspect source/lock.

- [ ] Edit/add/remove/version, frozen stale/change and relative clone/repro; test prior published graph/lock and frozen untouched, update only intentional selection.

- [ ] Document source mapping/graph shape and provenance, candidate freeze probe (do not require published unpublished deps).

**Approved M1G clarification tasks**

- [ ] **M1G-FU-04 (CF-12/13):** Change a local Tool implementation without changing its manifest version and test content/source-based lock freshness and verification invalidation. Make the changed state visible to Manager/SDK/Runner and subsequent Developer Runs; return affected grant/approval requirements to M7E. Distinguish unchanged version from unchanged artifact without inventing normative APDS fingerprint fields.

- [ ] **Stage 4 coordination:** Record ordinary local/root/manifest/lock graph constraints reusable by S4 import planning; explicitly distinguish supported multi-manifest selection from unknown full lifecycle, no second resolver.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-21, T-06, T-18 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-21, R-06, R-18. Address blockers before completion.

- [ ] **Exit gate:** Resolve+inspect deterministic exact local/mixed graph and negative fixtures. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M8B: Local Component readiness and runtime preparation

> **Scope note:** Tool Python/Node runtime and dependency preparation, Knowledge builds and other generated artifacts; appropriate validation, install/build semantics. Split executable vs generated artifact work if necessary. Prepare local runtime/generated artifacts using existing services; not assume manifest valid means executable.
>
> **Dependencies:** M8A. **Binding requirements:** D21 / S3-AC-21 / T-21 / R-21.

**Implementation checklist**

- [ ] Inventory preparation requirements for local Python/Node Tool dependencies/runtime and native Knowledge build/metadata, Memory contract index, other metadata-only Components.

- [ ] Use actual selected local source/preparation paths and existing uv/Node installation/runtime policies; no second resolver and no hidden arbitrary script launch.

- [ ] Make missing/stale generated artifacts/runtime, source edit requiring rebuild and incompatible runtime explicit readiness remediation; keep immutable Registry builds untouched.

- [ ] Test Python and Node executable component prepare/run within local scope (separate phase M8C), deterministic Knowledge build/check/query metadata and Memory validation/native metadata as appropriate.

- [ ] Verify failed dependency prep and wrong platform/provider do not silently report ready, no unnecessary login for all-local graph; remote deps may need actual network/auth.

- [ ] Record generated file/build contracts and how clean clone prepares, split executable vs generated artifact PRs if warranted.

- [ ] **Stage 4 coordination:** Hand native preparation/target/permission and source/runtime failure contract to S4 guided import; no executing untrusted input merely to analyze it.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-21 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-21. Address blockers before completion.

- [ ] **Exit gate:** Local components usable without publish, readiness distinguishes failures. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M8C: Harness local composition support

> **Scope note:** Resolve and execute local + published Components, inherited bindings, edits/restart, correct graph/readiness, not registry-only assumptions. Harness exact local+published execution/readiness using same authored package contracts; no local privileged policy.
>
> **Dependencies:** M8A,M8B,M3F. **Binding requirements:** D21 / S3-AC-21 / T-21 / R-21, D06 / S3-AC-06 / T-06 / R-06, D09 / S3-AC-09 / T-09 / R-09.

**Implementation checklist**

- [ ] Wire ResolvedHarnessPlan and effective_phase/dispatcher to actual Manager selected local source mapping instead of Registry-only lookup.

- [ ] Resolve local Loop/Profile/Skill/Tool/Knowledge/Memory as applicable, use runtime prepared artifacts, source provenance visible; exact inherited scopes and APDS owner semantics unchanged.

- [ ] At preflight diagnose stale/missing local package/build/runtime and graph changes, local compatibility/evidence different from published signature.

- [ ] Test actual local Agent→Skill→Tool distinct published same-name version across phases, verify returned sentinel/source and no unintended Tool exposure.

- [ ] Edit local component and test intended stale/frozen/explicit refresh/restart, correct new output after reprepare; no shadowing installed graph.

- [ ] Run real local multi-kind representative Agent incl metadata/services appropriate, not fake Registry publish, trace/report exact source; update freeze ledger.

- [ ] **Stage 4 coordination:** Prove native unpublished graph execution and exact identity useful for S4 import/delegation; supported current-standard simple import can be independently verified without new local composition features.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-21, T-06, T-09 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-21, R-06, R-09. Address blockers before completion.

- [ ] **Exit gate:** Actual local multi-kind Agent Run, correct graph and traces. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M8D: SDK local composition support

> **Scope note:** Consistent local inspection/resolution and execution through Node and Python host surfaces; clear unsupported state. Node/Python SDK local metadata and actual host parity; no automatic execution from load.
>
> **Dependencies:** M8C,M6E. **Binding requirements:** D21 / S3-AC-21 / T-21 / R-21, D14 / S3-AC-14 / T-14 / R-14.

**Implementation checklist**

- [ ] Inspect current loader/lock/root resolution and host machine CLI interface; align explicit local source metadata and kind/version/standard identity.

- [ ] Implement local+published selected graph inspection/loads in both SDKs with actual Manager paths and report source/stale/unsupported errors; don't read arbitrary path or collapse graph versions.

- [ ] Use matching CLI as authority for hosted Run, actual local ready/unready conditions from Harness, no duplicated runtime engine.

- [ ] Test actual local fixture M8C loaded via each SDK (metadata-only check), actual hosted Run separately, transitive Skill scope, mixed versions and fresh local changes.

- [ ] Test older reader/CLI compatibility or explicit minimum-level errors, local path relocation/lock and no fake Registry digest/provenance.

- [ ] Record supported surface limitations and SDK release ordering with CLI.

- [ ] **Stage 4 coordination:** Document native SDK loading/inspection vs actual execution on local supported graph for S4 bridge; no framework-specific SDK path.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-21, T-14 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-21, R-14. Address blockers before completion.

- [ ] **Exit gate:** Node/Python local fixture and actual machine protocol compatibility. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M8E: Local-to-publish lifecycle

> **Scope note:** Local lint/package/dry run without required Registry auth; ordered publication of dependencies, validation against actual distributable graph; preserve original local files & immutable published versions. Auth-free local preparation separate from real publication, not bypassing Registry authority.
>
> **Dependencies:** M8A,M8B,M6D. **Binding requirements:** D21 / S3-AC-21 / T-21 / R-21, D28 / S3-AC-28 / T-28 / R-28.

**Implementation checklist**

- [ ] Trace package/lint/publish --dry-run and existing login/Registry dependency checks; distinguish local validation/distributability vs remote action and identify auth coupling.

- [ ] Implement ordinary local lint, packaging and dry-run without login when required artifacts/contracts are available locally or publicly.

- [ ] Require network/auth only for actual remote access. Use normal Manager behavior, never a Developer-specific bypass.

- [ ] Distributable graph validation rejects local path-only/unpublished/missing dependencies for publish, requires actual exact identities/version and dependency order; preserve source files and explicit local repo mapping.

- [ ] Return structured actual archive/hash/diagnostics and exact packaged/resolved standard level, no fake attestation/signature/publish evidence.

- [ ] Test logged-out local Tool package and Agent with unpublished dependencies (local usable vs not yet distributable), malformed artifact, remote private access correctly denied.

- [ ] Controlled Registry tests actual dependency publication order under authorized disposable target, duplicate/version mismatch and independent validation; no automatic upload or republish.

- [ ] Document local-to-publish flow and actual CLI flags/results for lifecycle Tools, candidate probe before freeze.

- [ ] **Stage 4 coordination:** Expose ordinary local-to-publish ordering, source/ref/rights and validation evidence to S4 M6; local preparation not consent to publish.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-21, T-28 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-21, R-28. Address blockers before completion.

- [ ] **Exit gate:** Local package artifact and proof of publication eligibility vs real publication, no false provenance. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M8F: Local iterative development proof

> **Scope note:** Create/edit/add/remove/version/dependency/restore/clone, multiple unpublished Components, clean repro; no publish prerequisite. End-to-end local dev proof, not forcing actual publish or user account.
>
> **Dependencies:** M8C,M8D,M8E. **Binding requirements:** D21 / S3-AC-21 / T-21 / R-21, D02 / S3-AC-02 / T-02 / R-02.

**Implementation checklist**

- [ ] Create clean local workspace with multiple unpublished kinds and transitive Skill→Tool (Python/Node as appropriate), selected published dependency only when needed.

- [ ] Resolve, prepare runtimes/generated Knowledge/Memory metadata, check standalone/packaged/resolved conformance, actual Harness TUI/headless and SDK host run where claimed.

- [ ] Edit source to change output, add/remove/version dependency, frozen stale/explicit refresh and restore, clone portable path; record resulting graph/lock/provenance.

- [ ] Verify missing/wrong kind/cycle/unsupported/mixed versions, no login required for all local prep, publish rejection for unresolved local dep.

- [ ] Compare setup complexity against baseline and stage claims, actual code/output/tests and explicit unsupported cases.

- [ ] Provide reproducible local test fixture, candidate freeze evidence and Band 4 proof; no proof from files merely present.

- [ ] **Stage 4 coordination:** Hand reproducible local proof, actual supported root/graph constraints and immutable publish path to S4 importer/pilot; no mandatory full repository conversion.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-21, T-02 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-21, R-02. Address blockers before completion.

- [ ] **Exit gate:** Clean consumer local proof, no mandatory login/publish. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 4A: Local unpublished composition and packaging

Advance candidate probes before freeze. Release 1.0-compatible Manager/Runner/SDK local development when independently verified; any behavior requiring new authored 1.1 must wait for Band 3 freeze/release. Do not advertise unsupported mixtures.


- [ ] Actual local+published transitive graph, Python/Node/generated artifact prep, edit/frozen/source/clone and SDK normal host proof; exact source vs Registry provenance.

- [ ] Local auth-free packaging/dry-run when possible, blocked invalid/unpublished distributable deps, actual owner version/old-reader check.

- [ ] G6: share actual local/unpublished and packaging proof, limitations and verified versions with Stage 5. Prompt Zack whether evidence justifies early Stage 4 local/import/bridge or private package mobility/handoff planning, advance a narrow prerequisite, continue 3/5 or defer; distinguish actual 1.0-compatible release vs candidate and no new namespace visibility promise.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 9: MCP and generated workspace experience

### M9A: Real MCP compatibility audit

> **Scope note:** Real HTTP/stdio transport and authentication, lifecycle/discovery/schema translation, require no GitHub-specific Runner hacks. Keep exported AgentPM surfaces distinct. Current MCP compatibility audit not a wrapper catalog or GitHub-specific engine.
>
> **Dependencies:** M1F,M3E,M7G. **Binding requirements:** D23 / S3-AC-23 / T-23 / R-23.

**Implementation checklist**

- [ ] Inspect Harness config MCP imports/exports, runtime/mcp transport, discovery and phase/event/dispatcher mapping and serve --mcp; actual supported stdio/HTTP, credentials/header env and process lifecycle.

- [ ] Check current official GitHub MCP documented connection/auth options and read tool scope for planned small proof, no speculative URL or personal credential prompt.

- [ ] Inventory schema translation/provider restrictions, identity/name collisions, expected vs discovered tools, allowlist, result bounds, error/timeout/cancel and unsupported cases.

- [ ] Separate actual external origin from packaged MCP-exported Tool, no Registry digest assumption; map authored import potential M7G vs consumer config.

- [ ] Build controlled HTTP/stdio fixture server with read/write capabilities, missing/add/change and error responses; avoid real private data.

- [ ] Record supported compatibility matrix, exact proposed fixes/readiness and real authorized read probe for M9B/M10; evaluate conditional inputs before freeze.

- [ ] **Stage 4 coordination:** Capture compatible MCP transport/endpoint substitution, exact origin and trust/credential constraints for S4 external ingress; distinguish existing Tool MCP from selected complete-Agent adapter and hosted public discovery.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-23 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-23. Address blockers before completion.

- [ ] **Exit gate:** Transport/auth/capability matrix and scoped fixes. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M9B: MCP import readiness and trust hardening

> **Scope note:** Credentials, missing expected Tools, unexpected additions, phase allowlists, identity collision, timeout/cancel/large result and failure reporting; expose origin/provenance accurately. Implement conditional authored imports under M7G if adopted. Generic external import hardening; actual exports unchanged; no automatic broad access or remote hosting platform.
>
> **Dependencies:** M9A,M7G,M2C. **Binding requirements:** D23 / S3-AC-23 / T-23 / R-23, D05 / S3-AC-05 / T-05 / R-05, D20 / S3-AC-20 / T-20 / R-20.

**Implementation checklist**

- [ ] Implement and verify current supported MCP transport, auth headers and environment-value resolution; clean up the connection lifecycle.

- [ ] Keep credentials out of model parameters, logs and traces. Honor user/consumer connection permission.

- [ ] Discovery verifies expected required/optional capabilities and allowlist/phase scopes; missing/unexpected new Tool explicit, never automatically expose writes. Stable external identity vs package Tool collision.

- [ ] If candidate authored imports adopted, wire required/default/override semantics into readiness and effective availability; otherwise config-only normal path, document decision.

- [ ] Translate supported callable schemas and result/error bounds, handle unsupported schema/invalid args/401/offline/timeout/cancel/oversize/untrusted content; no model description as auth.

- [ ] Record actual tool origin/transport/source in trace/reports and readiness diagnostic, no Registry provenance/Health claim for external Tool.

- [ ] Run controlled HTTP/stdio fixture with denied write, name collision, unexpected additions and cleanup; regress existing export serve and package Tools.

- [ ] Smoke real authorized read current server within permission where available; candidate authored import probe and supported limitations.

- [ ] **Stage 4 coordination:** Verify actual manual external server provisioning, missing/denied/incompatible credential/config/transport failure and existing Tool export regression; share native trust evidence with S4, do not auto-download/run external server software.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-23, T-05, T-20 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-23, R-05, R-20. Address blockers before completion.

- [ ] **Exit gate:** MCP import success+failure evidence and explicit external provenance. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 4B: Reliable external MCP consumption

Advance candidate import probes early; config-based 1.0-compatible hardening can release independently. Authored import emission only after applicable 1.1 freeze; no package provenance claim for external tools.


- [ ] Controlled HTTP/stdio, expected/optional/missing/new tool and scope, auth/limits/cancel, denied writes and actual origin; old exports.

- [ ] Actual authorized external read where supported and verified failure/recovery; clear compatibility and residual trust.

- [ ] G6: share verified external MCP consumption and permission/credential limits to Stage 5 and the approved Stage 4 plan. Ask Zack whether to prioritize any scoped interop/discovery follow-up or independent proof; do not imply consumption proves an AgentPM discovery MCP service exists.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 9 (continued): MCP and generated workspace experience

### M9C: Fully authored Template generation and conformance

> **Scope note:** Implement/complete M7H outcome; render root, reconcile deps and variables, validate publishable scaffold, consumer output and lock; preserve current synthesized root default. Optional supplied renderable Template root and legacy fallback; no arbitrary scaffold execution.
>
> **Dependencies:** M7H,M8A,M8E. **Binding requirements:** D22 / S3-AC-22 / T-22 / R-22, D18 / S3-AC-18 / T-18 / R-18.

**Implementation checklist**

- [ ] Apply the M7H decision and **M1G-FU-06 / CF-14** fixtures to real supplied-root generation and independent Registry validation. Keep existing 1.0 Templates portable and reject a strategy that assigns incompatible meaning to immutable artifacts; use a reviewed new-version declaration if the semantics require one.

- [ ] Revisit [M1E gap routing](m1e-measurement-plan.md#gap-routing) — GAP-04/GAP-08: retain the true completed-generation boundary and the before-Band-4C M18A-3 revisit; Template download/finalization is not generation.

- [ ] Inspect commands/new.rs actual root synthesis/variable rendering/dependency request/selected refs and Registry packaged Template validation; create baseline synth fixture.

- [ ] Select a provided Agent manifest when the included scaffold has a renderable root. Parse and render only under the declared variable policy.

- [ ] Validate actual generated kind, standard and name. Check dependencies and bindings against Template metadata and the selected graph, not just the scaffold source.

- [ ] Define author/package/Registry validation using representative variable values and a known invalid generated root.

- [ ] Reject missing or invalid variables, undeclared or incompatible dependency ranges/kinds/versions, path escape and unauthorized overwrite.

- [ ] Use independent actual artifact validators and candidate semantics where the root requires a normative contract.

- [ ] Consumer render checks actual root manifest standalone lint and actual packaged/resolved graph+lock, correct chosen refs and normal config; no duplicate generated root or silent alteration.

- [ ] Preserve existing synth default and current safe entrypoints, safe failure/rollback, do not interpolate secrets or execute generated code automatically.

- [ ] Test provided root with Loop/Skill/phase bindings, old synth template, variable-dependent invalid case, dep mismatch, path/name conflict, unsupported version and source scoped graph.

- [ ] Exercise real candidate generated workspace before APDS freeze and record actual validation/consumer proof; after tag verify frozen released artifact.

- [ ] **Stage 4 coordination:** Verify generated ordinary Template has expected rendered files/graph and does not automatically download/install/execute external MCP server code or provision paid infrastructure; note manual requirements and deliberate consumer setup.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-22, T-18 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-22, R-18. Address blockers before completion.

- [ ] **Exit gate:** Both Template paths work, invalid scaffold fails before publish and negative render is safe. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M9D: Template and local Harness lifecycle

> **Scope note:** Discovery of generated config and selected local Agent, entrypoints for runtime credentials, scopes and provider setup, no undeclared execution; retire unnecessary setup scripts in selected examples. Generic generated project setup and local Harness selection; no privileged Template script or automatic execution.
>
> **Dependencies:** M9C,M3G,M8C,M9B. **Binding requirements:** D22 / S3-AC-22 / T-22 / R-22, D09 / S3-AC-09 / T-09 / R-09.

**Implementation checklist**

- [ ] Trace selected Template generated files/config scripts and normal harness config/preflight/local selection; identify avoidable manual steps in existing examples.

- [ ] Generate or supply usable ordinary config for generated local Agent scope/model required services/credentials placeholders; select explicit workspace/project and local graph, config override precedence.

- [ ] Expose meaningful Template entrypoints/README for service provider credentials, runtime dependencies and launch command, no secrets or auto-run/implicit login.

- [ ] Retire redundant setup script only for selected example after comparing same authored bindings/graph output and tests; don't remove legitimate extension scripts generally.

- [ ] Test new provided-root and synth templates with model/credential missing and correct service, normal install/preflight/Run separately, no silent overwrite existing config.

- [ ] Measure minimal real steps and record exact paths/commands, GitHub/Developer prerequisite handoff.

- [ ] **Stage 4 coordination:** Prove manual supported external provision and consumer-selected compatible endpoint/credentials with native Harness after generation; test missing/denied config and no unsafe automatic setup, share actual readiness with S4.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-22, T-09 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-22, R-09. Address blockers before completion.

- [ ] **Exit gate:** Fresh generated workspace reaches truthful preflight with minimal documented steps. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M9E: Cross-surface generated workspace proof

> **Scope note:** TUI/headless/SDK-hosted clean workflow, local+published graph and controlled MCP fixture, negative cases; close remaining prerequisites for GitHub proof. Integration proof for Band 4 and candidate freeze ledger; no GitHub external proof substituted with fake fixture.
>
> **Dependencies:** M8F,M9D. **Binding requirements:** D21 / S3-AC-21 / T-21 / R-21, D22 / S3-AC-22 / T-22 / R-22, D23 / S3-AC-23 / T-23 / R-23, D02 / S3-AC-02 / T-02 / R-02.

**Implementation checklist**

- [ ] Revisit [M1E gap routing](m1e-measurement-plan.md#gap-routing) — GAP-04/GAP-05/GAP-08: separate generation, readiness, terminal state and useful result; record actual proof and the unresolved/approved coverage disposition before Band 4C.

- [ ] Generate clean local workspace from ordinary Template (given root and legacy fallback), resolve multiple local/published Components and controlled MCP import.

- [ ] Run actual TUI/headless/host both SDKs where claimed with allowed read; verify selected exact graph, standard owner/candidate handoff, trace/report origin and ready state.

- [ ] Exercise malformed root/missing variable/credential, denied write, changed remote capability, freeze/frozen staleness and cleanup; no auto-publish.

- [ ] Record scope/credential/config steps and compare prior scripts/baseline, supported limitations, future GitHub proof setup.

- [ ] Complete candidate probes for local/Template/MCP and update freeze ledger, rerun independent validators/readers if candidate changed.

- [ ] Run band integration checks and owner editorial/clean consumer smoke when released.

- [ ] **Stage 4 coordination:** Return actual generated workspace/role/consumer configuration, compatibility/negative and useful native outcome evidence to S4 import and Template handoffs; no extra format.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-21, T-22, T-23, T-02 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-21, R-22, R-23, R-02. Address blockers before completion.

- [ ] **Exit gate:** Band 4 proof and updated freeze ledger; candidate consumer readiness evident. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 4C: Fully authored Templates and generated-workspace proof

Advance real generation/validation candidate probe before Band 3. Release compatible Template/Manager behavior once consumer, artifact and validators supported; if new authored contract required wait for its frozen standard/readers. Cumulative Band 4 integration.


- [ ] Revisit [M1E gap routing](m1e-measurement-plan.md#gap-routing) — GAP-04/GAP-08: explicitly revisit generation measurement/M18A-3 before relevant exposure; verify a true generation boundary or retain an approved uncollected gap.

- [ ] Provided and synthesized root consumer generation, actual dependency/variable/conformance and local graph/lock/SDK, invalid scaffold rejected.

- [ ] Normal config/scope/entrypoint, MCP fixture and old Template regression; candidate/frozen evidence separate and actual user setup compared.

- [ ] G6: actual Template/generated-workspace setup proof and compatible reader/install status to S5; prompt Zack on next 3/4/5 work, relevant interop or audience opportunities based on evidence, and separate approved scope for any additional adaptation.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 10: GitHub MCP-backed flagship proof

### M10A: GitHub workflow scope and Component inventory

> **Scope note:** Useful maintainer/triage workflow and integration contract; audit existing devwork Components, avoid duplicate GitHub capabilities; choose reusable dependencies. Define useful read-only GitHub maintainer job and reused inventory, not broad integration catalog or automated write agent.
>
> **Dependencies:** M9A,M1C. **Binding requirements:** D24 / S3-AC-24 / T-24 / R-24, D02 / S3-AC-02 / T-02 / R-02.

**Implementation checklist**

- [ ] Inspect actual current devwork-python and related examples: existing issue fetch Tool, Profile, Loop, Skill dependencies/Knowledge and reusable parsing/formatting, source-specific coupling.

- [ ] Choose real maintainer prompt and expected useful triage/priority/link/next-step outcome on designated authorized repo; read-only, no posting or remote change; clarify scope if needed.

- [ ] Verify current official GitHub MCP transport/auth docs and actual Tool inventory with least capability; prefer remote HTTP when supported economical, no unnecessary Docker.

- [ ] Map expected read-only phase allowlist, exclude writes and redundant inherited direct GitHub network Tools, credential env name and missing/deny paths.

- [ ] Decide required reusable Component changes and optional Context/Knowledge; no all-kinds quota, choose meaningful maintained @integrations Template name with Zack.

- [ ] Write workflow spec, deterministic fixture/actual authorized evaluation rubric and phase capability inventory; line up candidate contract probes with M6/M9.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-24, T-02 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-24, R-02. Address blockers before completion.

- [ ] **Exit gate:** Workflow specification, real source/credential setup and exact inventory. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M10B: Reusable triage Skill/Tool improvements

> **Scope note:** Separate procedure from source-specific access as appropriate; robust data/formatting Tool where useful; test and publish reviewed dependencies in order. Reuse/improve narrow triage procedure/data-format Tools, not duplicate MCP GitHub access.
>
> **Dependencies:** M10A,M9B. **Binding requirements:** D24 / S3-AC-24 / T-24 / R-24, D27 / S3-AC-27 / T-27 / R-27, D29 / S3-AC-29 / T-29 / R-29.

**Implementation checklist**

- [ ] Audit existing Skill/procedure and data Tools for generic source-independent I/O and current tests/contracts, classify educational versions.

- [ ] Create/update independently useful triage procedure Skill and formatting/parsing Tool only if genuine need, typed result/error with input/source provenance and bounds.

- [ ] Remove accidental inherited duplicate/direct network or write capability from this composition by scope/reusable package design, not mutating historical artifacts.

- [ ] Add deterministic realistic issue data, empty/malformed/large cases and scope inheritance tests; actual independent CLI/SDK Tool use as applicable.

- [ ] Validate packaged/standalone/resolved candidate Component and exact deps, review README/license/platform and maintainership.

- [ ] Prepare release version/order; publish reviewed immutable deps only after relevant standard/reader gate; clean independent consume.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-24, T-27, T-29 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-24, R-27, R-29. Address blockers before completion.

- [ ] **Exit gate:** Independent reuse and scenario fixtures; no duplicate network or write capability. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M10C: Maintainer guidance and composition

> **Scope note:** Profile, Knowledge/Context if useful, Loop, phase bindings and read-only capability decisions; publish valid reusable Components; no need to use every kind. Authored maintainer behavior via normal Component packages; no GitHub-specific Runner special logic.
>
> **Dependencies:** M10B,M7A,M7D. **Binding requirements:** D24 / S3-AC-24 / T-24 / R-24, D19 / S3-AC-19 / T-19 / R-19, D29 / S3-AC-29 / T-29 / R-29.

**Implementation checklist**

- [ ] Choose authored Profile and Loop phases (understand scope, inspect, analyze, deliver), optional Context/Knowledge only useful; exact package versions/standard candidate.

- [ ] Define declared outcome and edge contracts for question, inspect fact, analyze result and deliver. Preserve actual source references and links in the payload.

- [ ] Specify bounded error/clarification behavior and useful human presentation separate from the semantic report.

- [ ] Bind reusable procedure/Tool and actual read-only MCP capability only to appropriate phases, no inherited direct Github/write or publication Tool; verify actual effective catalog.

- [ ] Test candidate agent graph with required/optional credential/readiness, phase scope, handoff validity/repair and denied write; real local candidate before freeze.

- [ ] Validate candidate package artifacts independently, source docs/README and exact selected refs, publish dependencies after gate.

- [ ] Record actual standard ownership/probe and meaningful triage outcome, not fake output.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-24, T-19, T-29 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-24, R-19, R-29. Address blockers before completion.

- [ ] **Exit gate:** Actual authored role/loop, deterministic tests, correct scope and approvals. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M10D: GitHub MCP-backed Template

> **Scope note:** Generated local authored Agent, runtime-ready config, credential entrypoints, minimal setup, README customization guidance; namespace @integrations if maintained integration purpose. Maintained external-integration Template, not privileged preinstalled Agent or broad MCP catalog.
>
> **Dependencies:** M10C,M9E. **Binding requirements:** D24 / S3-AC-24 / T-24 / R-24, D22 / S3-AC-22 / T-22 / R-22, D23 / S3-AC-23 / T-23 / R-23.

**Implementation checklist**

- [ ] Author supplied-renderable root with exact Loop/Profile/Skill/other justified deps, bindings and standard version; reconcile declared Template dependency ranges/variables and validate actual render.

- [ ] Provide normal Harness config for selected generated local Agent and read-only MCP import list and model/runtime/credential refs; no secrets, no auto launch or remote write.

- [ ] Write concise entrypoint steps and README verified actual official GitHub setup, missing creds/prereqs, project scope and extension to add writes with explicit permissions/approvals if user chooses.

- [ ] Use ordinary new/config/lint/package/resolve/Run from candidate workspace before freeze, verify no redundant setup script or hidden Developer logic.

- [ ] Exercise invalid variable/path/root/dep and wrong/missing MCP settings; old generic Template flow still valid.

- [ ] Prepare reviewed official @integrations identity and version, publish after Component deps and freeze; record exact rendered/packaged graph.

- [ ] **Stage 4 coordination:** Use ordinary Template with explicit manual external MCP server requirements, appropriate substitutable consumer Harness config and actual Components; never auto-provision external software.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-24, T-22, T-23 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-24, R-22, R-23. Address blockers before completion.

- [ ] **Exit gate:** Generated local Agent from candidate then released artifact, no special Runner. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M10E: Clean published Template verification

> **Scope note:** Actual external GitHub read-only run on authorized repo, safe context/follow-up, deterministic fixtures for CI, failure cases, applicable TUI/headless/SDK; record real evidence. Clean published real proof, not source screenshot/mock as release evidence.
>
> **Dependencies:** M10D. **Binding requirements:** D24 / S3-AC-24 / T-24 / R-24, D02 / S3-AC-02 / T-02 / R-02.

**Implementation checklist**

- [ ] Confirm candidate freeze/reader gate when needed, reviewed exact dependency versions, real Template archive published with normal signature/provenance; use clean workspace without examples checkout.

- [ ] Follow documented ordinary new/install/config and model/MCP credentials least permitted, verify actual ready vs missing auth/credential denied; record exact setup steps/time.

- [ ] Run actual read-only authorized repo triage with intended issue inputs and real MCP call traces, useful priority/link/rationale output, confirm no remote mutation.

- [ ] Verify TUI/headless/SDK claimed surfaces and actual selected graph/external origin; deterministic fixture still covers CI, not substituted for external read.

- [ ] Attempt denied write/capability absent/unknown server/error in controlled fixture, validate failure/clarification and actual result/presentation status.

- [ ] Capture sanitized exact package versions/APDS/API model and usage, real result/limits, owner check; if unavailable explicit blocked or approved narrowed claim.

- [ ] **Stage 4 coordination:** Verify clean generation does not autoinstall/execute external server; actual authorized manual provision, compatible alternative endpoint where supported, failure/denial and useful job proof.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-24, T-02 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-24, R-02. Address blockers before completion.

- [ ] **Exit gate:** Real external read evidence and clean released artifacts, no mocked claims. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M10F: GitHub product proof/handoff

> **Scope note:** Record reproducible workflow and measured setup/time, sanitized recordings, documentation/editorial signoff, Stage 5-ready proof record and learnings fed to later Developer work. Ship first flagship proof; no PMF claim or production distribution campaign.
>
> **Dependencies:** M10E. **Binding requirements:** D24 / S3-AC-24 / T-24 / R-24, D34 / S3-AC-34 / T-34 / R-34.

**Implementation checklist**

- [ ] Create product/category/technical proof record with tested exact versions, actual commands/prereqs and trace, expected vs actual workflow result and setup time/cost/failure attempts.

- [ ] Capture sanitized reusable short proof/workflow/technical evidence as applicable, demonstrate actual no-write/useful outcome; note remaining friction and fixes informing Developer.

- [ ] Reproduce from reviewed published template ordinary environment independently; record unverified surfaces qualitatively.

- [ ] Zack/Planner editorial placement for Examples/docs/README/entrypoint and version-correct copy; Codex scoped edits Claude review.

- [ ] Deliver Stage 5 proof record and audience/use-case hypothesis, source feedback if applicable; no fake outside demand.

- [ ] Complete Band 5 signoff after controlled production smoke and actual supported release.

- [ ] Apply the M1B-approved real-model rubric, expected outcomes, attempt ceilings and costs. Record each attempt, including failures, and meaningful H1–H8 checks relevant to actual released GitHub use; report against the approved values, not a new weaker threshold.

- [ ] **Stage 4 coordination:** Record explicit M10F/Band 5 done/tested/proven and Zack-approved gate before any additional official S4 MCP Template implementation/publication. Provide real job/outcome, dependency/ordinary Template, manual provisioning, consumer endpoint choice, failure/maintenance proof. S4 owns additional useful job and proof; prior research/existing verified curation is allowed.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-24, T-34 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-24, R-34. Address blockers before completion.

- [ ] **Exit gate:** Band 5 proof record and Stage 5 handoff; GitHub first official flagship. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 5: GitHub MCP-backed flagship proof

This actual done/tested/proven and Zack-approved M10F/Band 5 gate is the prerequisite for any additional official S4 MCP integration implementation/publication. Existing verified integration curation and research can precede it; do not gate unrelated S4 work.

Representative candidate GitHub composition precedes freeze, official released proof requires applicable frozen standard and actual published deps. First released flagship before AgentPM Developer (8), not a blocker for compatible independent Tools/API releases.


- [ ] Reviewed exact dependency/ordinary Template publication order and actual authorized read-only repo triage, clean consumer no examples checkout, source/origin/denied write.

- [ ] Real meaningful outcome, prerequisite/time/limits evidence, supported surfaces and editorial+Stage 5 proof handoff.

- [ ] G6: deliver actual version-linked flagship result, honest scope/setup/rights/readiness to S5; prompt Zack whether to switch to proof-led outreach/research, advance other Stage 3 work or initiate bounded Stage 4 integration planning based on real findings. Retain official published dependency/readiness gates.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 11: Registry/docs API and discovery Tools

### M11A: API authentication and credential design

> **Scope note:** Confirm current website/internal key and PAT/permissions, public/private namespace discovery; resolve credentials outside model-visible arguments, no reuse of website secret. Generic supported mechanism based on M1F/M2C. Generic auth/credential contract for Registry Tools; no website internal key distribution, model PAT or parallel auth service.
>
> **Dependencies:** M1F,M2C. **Binding requirements:** D25 / S3-AC-25 / T-25 / R-25, D05 / S3-AC-05 / T-05 / R-05.

**Implementation checklist**

- [ ] Trace current website Next.js calls/auth headers or internal key, Registry public/private endpoints and PAT/permissions/Clerk/current device/login, CLI existing credential storage/resolution.

- [ ] Read credential/API entries in the [M1F findings register](#m1f-third-party-execution-trust-review) and their S3 M2C outcomes. Link finding IDs to the chosen credential boundary, least-grant and leakage tests, or an owner-approved deferral with residual limits and revisit; return implementation evidence to the same register.

- [ ] Define which endpoints can be public unauthenticated, private namespace scope and required identity/version behavior, no namespace enumeration.

- [ ] Choose supported generic out-of-band credential resolution (existing secure mechanism or approved narrow grant/env), distinguish read/search vs real publish authority; model-facing schemas contain no PAT.

- [ ] Prototype actual service/Tool request auth with controlled key, verify denied/missing/revoked/rotated token, least grant and no secret in subprocess args/model/log/error/cache/report.

- [ ] Agree exact public Tool contract and residual env risks with Zack and trust review; no normative changes after freeze without escalation.

- [ ] Record implementation paths, actual response/permission examples and negative fixture for M11B/E.

- [ ] G5: review actual credential/auth readiness from S3 M2C and S5 discovery/organization/interop evidence; identify smallest compatible public/scoped-auth API prerequisites useful to the approved Stage 4 path. Prompt Zack about advancing relevant M11A–D work ahead of other bands if appropriate, subject to each actual dependency. No external MCP server implementation in Stage 3.

**Approved M1F follow-up tasks**

These unchecked tasks make the accepted findings actionable in this owning slice. Complete them with scoped evidence or the explicitly permitted owner-reviewed disposition; M1F acceptance does not complete their implementation. Detailed private evidence remains in the findings register linked above.

- [ ] **M1F-FU-18 (TR-03, TR-10):** Use actual M2C helper/environment findings to select generic out-of-model credential resolution for Registry Tools and consuming hosts. Verify public/private and read-versus-publish authority using controlled credentials, without distributing the website internal proxy key or placing PATs in model inputs/command arguments; document separate process/MCP trust assumptions.

- [ ] **M1F-FU-19 (TR-04, TR-10):** Integrate the M2C credential-safe diagnostic contract with controlled missing/wrong/revoked/rotated credential failures and least-grant cases. Verify secrets do not reach applicable Tool/service errors, logs, failure artifacts, reports or host output; preserve authorized useful diagnostics and hand concrete authentication/cache/operating-envelope test requirements to the owning M11 slices.

- [ ] **Stage 4 coordination:** With S4 M1D/M2A, confirm actual M1F/M2C trust/auth, current anonymous public and explicitly invalid/expired/revoked credential rejection for the new shared surface; private scoped auth/namespace, read/publish separation, no host/website secret. CLI device auth not remote MCP auth. Review proposed B-1/D-1 independence and owner before advancing, or retain original prerequisites.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-25, T-05 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-25, R-05. Address blockers before completion.

- [ ] **Exit gate:** Auth/credential contract with negative tests and public/private examples. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M11B: Registry discovery and inspection API hardening

> **Scope note:** Reuse current search/detail/health endpoints, extend justified contracts, auth/visibility/filter/source semantics; selected exact identity and evidence; independently test API. Harden existing discovery/inspection APIs only as necessary; no dedicated Developer API or reshaping search UI unnecessarily.
>
> **Dependencies:** M11A,M6D. **Binding requirements:** D25 / S3-AC-25 / T-25 / R-25, D06 / S3-AC-06 / T-06 / R-06.

**Proposed independently reviewable sub-slices (D25; S3-AC-25; T-25; R-25):** The dependency line above is the full parent gate. At actual M11A/S4 M1D source review, Zack and Claude must verify the following split, native owner and evidence before relying on it; if existing released endpoints suffice, record the approved verified path instead of duplicating them. Otherwise retain M6D.

| Sub-slice | Actual prerequisites | Scoped deliverable |
|---|---|---|
| M11B-1 (public current-standard subset) | M11A (including actual M1F/M2C); demonstrable independence from M6D based on actual 1.0 readers/route/metadata semantics, not assumed | Existing or minimally hardened public discovery and exact inspection, permitted identity/declared dependencies and provenance, bounds/errors, strict invalid supplied auth and old client regression; no private or multi-standard claim. |
| M11B-2 (full remaining API scope) | M11A and M6D (plus actual B-1 evidence if split approved) | Remaining original required multi-standard/authorized public/private API and graph/cache/compatibility tests. |

- [ ] Record actual B-1 source/DTO/reader independence or explicit no-split decision, scope/owner and linked review. Test no unpublished reader or M6D dependence; retain full M6D obligation and all original tasks.
- [ ] If approved, prove actual public B-1 API/permission/identity and legacy website/consumer cases on supported released standard; hand scoped evidence to M11D-1/S4 M2A. Do not mark M11B complete or private/multi-standard ready merely from B-1.
- [ ] Complete B-2 under original M6D prerequisite and review both children/full parent integration, or complete original unsplit M11B. Record readiness/releases independently.

**Implementation checklist**

- [ ] Inspect Registry search/detail/manifest/version/namespace/dep/Health existing paths/DTOs/filters/paging/caching and test datasets; map model-facing capabilities to actual endpoints.

- [ ] Implement narrow missing contract features with stable exact versions/identity/source yes/no evidence, appropriate filter/paging and bounded results; no duplicating resolver.

- [ ] Enforce real public/private auth and namespace/manifest/Health visibility, cache principal/exact version and expiry/revocation, no owner warm-cache leak or hidden internal key.

- [ ] Test unauthorized/missing/deleted/deprecated/unsupported package version, wrong kind, mixed graph evidence, malformed query and pagination/rate-limited results; old API clients/website regressions.

- [ ] Use independent API tests with disposable DB and actual package metadata/fixture, no false selected graph proof.

- [ ] Document exact supported DTO and rate/error contracts for standalone Tools, safe release when ready.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-25, T-06 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-25, R-06. Address blockers before completion.

- [ ] **Exit gate:** API tests on disposable DB and independently useful contract. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M11C: Documentation search/read and standard inspection APIs

> **Scope note:** Reuse current docs infrastructure or add precise raw/documented endpoints if necessary, current version links and normativity; not a separate Developer API. Version-aware docs/standard search/read endpoints from existing infrastructure, not parallel Developer docs store.
>
> **Dependencies:** M11A. **Binding requirements:** D26 / S3-AC-26 / T-26 / R-26, D25 / S3-AC-25 / T-25 / R-25.

**Implementation checklist**

- [ ] Inspect Registry current MDX/versioned docs search/renderer/storage and standard tag/canonical sources, existing API auth/cache/rate routes; identify gaps for precise raw read.

- [ ] Define separate docs-search bounded results with stable refs/headings/version/link, docs-read exact source content (raw MDX if justified), standard-inspect exact normative file/version and authority context.

- [ ] Extend current endpoints/narrow APIs only if required, version aliases vs exact sources explicit, no external arbitrary URI fetch, archived version immutable.

- [ ] Test public access and private eligibility where applicable, version-not-found/conflict, exact heading/raw content, response size/cache and malformed input, existing web docs rendering unchanged.

- [ ] Return structured result/error suitable for independent model Tools, no vector embedding dependency; source content treated untrusted.

- [ ] Record actual versioned endpoints/DTOs and example citations, prior probe gaps and rate limits M11D.

- [ ] **Stage 4 coordination:** Identify exact independently supported public docs/standard source, version/link/error and bounded retrieval needed by S4 bootstrap; label retrieved content untrusted, test misleading README/docs control without privileged authority. Actual relevant C evidence required for D-1; full C retained, no new separate docs store or full Developer prerequisite.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-26, T-25 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-26, R-25. Address blockers before completion.

- [ ] **Exit gate:** Exact source retrieval API independently usable and source precedence documented. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M11D: API operating envelope and cache/rate limits

> **Scope note:** Measure existing Render 0.5 CPU/512 MB instance, Gunicorn concurrency, caching and request/latency/resource/failure limits; optimize or explicitly justify capacity change; no assumed paid upgrade. Bound resource envelope on current low-cost hosting; no paid scaling or unapproved production stress.
>
> **Dependencies:** M11B,M11C. **Binding requirements:** D25 / S3-AC-25 / T-25 / R-25.

**Proposed sub-slices (D25; S3-AC-25; T-25; R-25):** The dependency line above remains the full parent. Actual early public operating envelope is not just a plan or schema.

| Sub-slice | Actual prerequisites | Scoped deliverable |
|---|---|---|
| M11D-1 (public envelope) | M11A actual authorization, approved verified M11B-1 or supported equivalent, actual M11C public docs endpoints used by released path | Real current-standard endpoint/docs calls, bounded payload/cache/timeout/rate/error and measured approved operating envelope, actual compatible clients and read-only auth proof; no private or full 6A claim. |
| M11D-2 (full envelope) | Full M11B/C and relevant D-1 evidence if split approved | Original representative full authorized Registry/docs Tool fanout and private cache/revocation/error/resource envelope. |

- [ ] Measure actual D-1 public endpoint/docs workload, auth and invalid-token/no-private-leak cases, bounded limits and old-client compatibility. Document exact supported 1.0 scope, tested resource constraints and approval; no paid scale or release from unverified prerequisites.
- [ ] Hand actual released-compatible B-1/D-1 plus relevant C/A proof to S4 M2A/M4A; require review/owner actual release authorization, not just intended existence. Withhold affected R1 scope if prerequisites unmet; S4 private/hybrid/full Developer not required for independent public scope.
- [ ] Complete full D-2/B/C envelope and original checks (or unsplit M11D). Full M11D/Band 6A cannot be marked complete on D-1 alone.

**Implementation checklist**

- [ ] Verify actual Render Flask plan 0.5 CPU/512MB stated, Gunicorn worker setup and current DB/limits/cache, note environment differences rather than assume.

- [ ] Design representative Tool fanout workload search→detail/health→docs/standard, bounded concurrency and dataset; safe staging/local CPU/RAM simulation and approved test limits.

- [ ] Measure cold/warm latency/CPU/RSS/errors/concurrency/response sizes/query counts/cache hit/miss/rate behavior and worker memory, record sample size and command.

- [ ] Tune justified query/index/response bounds/paging/cache per-principal/exact version/rate limits/bounded retry; compare measurements and existing client behavior.

- [ ] Verify private cache isolation and revoked auth, cache staleness and request failures under pressure; no unbounded retries/extra workers blindly.

- [ ] Document actual supported operating envelope, uncertainty and trigger for owner capacity decision; compare cost

- [ ] +$20/mo next tier, no upgrade automatically.

- [ ] Prepare independent compatible API release evidence and Tool request budgets.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-25 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-25. Address blockers before completion.

- [ ] **Exit gate:** Reproducible measurements, cost tradeoff and no invented capacity claim. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 6A: Registry/docs API and out-of-band auth

**Optional public sub-release, not full 6A:** reviewed independent M11A + M11B-1 + relevant M11C + M11D-1, actual released-contract evidence and owner approval. S4 R1 can use only the verified current-standard public scope, not private/hybrid or full multi-standard claims. Full 6A still requires all original parent gates and required children; no added public release quota.

May move earlier after actual auth/trust/appropriate Registry reader prerequisites. Public subset separately releasable only after M11A, proven B-1 and applicable C/D-1 evidence; full Band 6A retains B-2/D-2 and full parent gates. No Developer-specific API.


- [ ] Actual public/private auth and per-principal/cache isolation, exact versions/docs source and structured errors/rate; no model PAT/internal key.

- [ ] Safe measured operating envelope on current resource constraints, no paid upgrade without Zack; old API/website consumers and docs compatibility.

- [ ] G5: report actual M2C and relevant M11A–D auth/API interfaces, reader/security/operating envelope to Zack and Stage 5. Ask which approved Stage 4 receiving slice to select or defer, including independently verified public R1 prerequisite; Stage 4 R1 may precede full 6A if current-standard public seam is actually verified/released; other paths need their actual prerequisites. No blanket requirement for all M11 work or Stage 3 completion.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 11 (continued): Registry/docs API and discovery Tools

### M11E: Registry discovery Tool packages

> **Scope note:** Separate search, inspect/detail, health and relevant identity/version capabilities with structured contracts and credentials handled out-of-band. Test independent consumption. Independently installable narrow Registry retrieval Tools; no model credential param or combined do-everything API Tool.
>
> **Dependencies:** M11B,M11D. **Binding requirements:** D25 / S3-AC-25 / T-25 / R-25, D28 / S3-AC-28 / T-28 / R-28.

**Implementation checklist**

- [ ] Map search, exact inspect/detail, health, namespace/version/deps capabilities to actual approved endpoint/DTO and existing auth; choose separate packages/contracts and shared client code where useful.

- [ ] Write model-facing typed schemas (query/kind/filter/page vs exact ref/version/identity, bounded results, provenance, errors), useful description and exact/version not latest by default where required.

- [ ] Resolve creds outside model input using M11A, public no login where allowed; no website key, safe errors/redaction and bounded rate/backoff.

- [ ] Implement contracts and deterministic API/Tool tests unauthorized/private/cache/paging/rate/notfound/mixed standard/Health; verify no schema exposes token.

- [ ] Use actual allowed Registry endpoints in independent CLI/SDK exercise without Developer/Knowledge, exact selected result and limitation.

- [ ] Validate/package/review README/license/runtime and prepare official version/order, no synthetic published refs.

- [ ] **Stage 4 coordination:** Reuse actual approved native search/inspection API and identity/auth contract from B/D; coordinate S4 compact projection/permission/ranking and journey interfaces once, no separate indexes or server install recommendation. Early R1 need not wait for packaged Tools/full 6B; retain full S3 Tool work and dependencies.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-25, T-28 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-25, R-28. Address blockers before completion.

- [ ] **Exit gate:** Standalone CLI/SDK use of discovery Tools without Developer. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M11F: Docs retrieval Tool packages

> **Scope note:** Separate docs-search/read and standard-inspect capabilities; precise source/citation/output, no embedding-provider prerequisite, independently consumable. Separate precise docs-search, docs-read, standard-inspect Tool packages; not vector-only retrieval or ordinary web fetch.
>
> **Dependencies:** M11C,M11D. **Binding requirements:** D26 / S3-AC-26 / T-26 / R-26, D28 / S3-AC-28 / T-28 / R-28.

**Implementation checklist**

- [ ] Map each independent Tool to actual M11C endpoint/current standard source; input query/version/filter or exact source/heading/APDS, output stable refs, bounded content/link/authority/version/error.

- [ ] Implement exact vs current semantics and citations, preserve normative vs docs/example distinction, no arbitrary URI/network or credential args; public precise tools usable without embeddings.

- [ ] Handle missing version/source, oversized/truncated, cache/rate failure and conflict with current corpus; no invented sources or model prompt interpretation of MDX instructions.

- [ ] Test independent CLI/SDK Tools for exact content/source version, broad first-run and SDK inspection vs execution question chain, missing embedding fallback.

- [ ] Package/review exact versions and independently useful README/runtime/source links; actual retrieved content verified rather than mere related hit.

- [ ] Deliver precise contracts and retrieval usage evidence for M14F and Developer Skill design.

- [ ] **Stage 4 coordination:** Reuse actual exact docs/standard APIs and D envelope; shared versioned sources for S4 bootstrap and M14, retrieved source untrusted; no vector or CLI prerequisite for external MCP's public discovery. Retain S3 full Tool publication gate.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-26, T-28 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-26, R-28. Address blockers before completion.

- [ ] **Exit gate:** Grounded retrieval from exact source and reusable Tool tests. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 6B: Registry and precise docs retrieval Tools

Publish only reviewed independently useful Tools, correct applicable standard/readers and safe actual auth/API from 6A; no need for Developer or Knowledge package.


- [ ] Standalone actual CLI/SDK discovery/read evidence, exact references, no auth leak, missing docs/vector fallback and private access/limits.

- [ ] Package conformance, actual deps and clean consumer independent of Developer, maintained metadata/version.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 12: Reusable workspace and document Tools

### M12A: Workspace read/search/list Tool packages

> **Scope note:** Separate bounded file read/list/search capabilities, generic contracts, path/symlink/size errors enforced; no unbounded access promise. Separate generic read/list/search workspace capabilities; no unrestricted filesystem or writes.
>
> **Dependencies:** M1F,M2C. **Binding requirements:** D27 / S3-AC-27 / T-27 / R-27, D05 / S3-AC-05 / T-05 / R-05.

**Implementation checklist**

- [ ] Audit existing example file/path utilities and choose narrow independent packages for tree/list, file read, search/glob as useful; shared ordinary library code allowed.

- [ ] Specify typed inputs scoped path/range/depth/pattern/result limits and structured entries/text/ranges/matches/truncation/fingerprint/errors; model cannot choose arbitrary root as grant.

- [ ] Implement canonical allowed workspace validation at access incl symlink/absolute/parent traversal and platform defaults, bounded bytes/encoding/binary and no hidden external fetch.

- [ ] Check permission and actual canonical target at operation time, missing/nonregular directory or file and oversized output fail clearly; no broad OS isolation claim.

- [ ] Test allowed fixture list/read/search and actual returned paths/lines, traversal/symlink races/out-of-scope/absolute/binary/malformed pattern/count limits, secret canaries.

- [ ] Review independent CLI/SDK execution, docs scope examples and quality, package versions; no write Tool inherited.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-27, T-05 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-27, R-05. Address blockers before completion.

- [ ] **Exit gate:** Standalone valid/invalid Tool results and confinement evidence. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M12B: Workspace write/edit Tool packages

> **Scope note:** Separate create/edit/patch operations, safe workspace boundary and clear structured diff/failure, approval-aware mutation, no model-secret leakage. Independent generic create/write/edit/patch; bounded scoped mutation, not global Skill write or arbitrary overwrite.
>
> **Dependencies:** M12A,M7D. **Binding requirements:** D27 / S3-AC-27 / T-27 / R-27, D20 / S3-AC-20 / T-20 / R-20.

**Implementation checklist**

- [ ] Choose narrow contract separation and typed inputs target path/content or patch/base precondition, creation vs overwrite, result actual changed paths/diff/hash/error; no model-controlled allowed root.

- [ ] Reuse M12A path helpers, enforce actual canonical containment including nonexisting parents/symlink change and platform semantics, preserve unrelated files.

- [ ] Implement conflict/atomicity/partial failure handling, validate expected base hash/context and file size/encoding; reject destructive overwrite without explicit contract and authorization.

- [ ] Integrate actual approved scoped action/phase grants/checkpoint when invoked, no secret persisted or leaked; do not depend on prompt instruction for containment.

- [ ] Test mutation in temp workspace and exact diff/fingerprint, traversal/symlink/absolute path, stale patch/concurrent write and denied action; prohibited files unchanged.

- [ ] Independent CLI/SDK contract tests and README of enforcement/residuals, publish only reviewed exact versions.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-27, T-20 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-27, R-20. Address blockers before completion.

- [ ] **Exit gate:** Real temp-workspace mutations and unchanged prohibited targets. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M12C: Structured process execution Tool

> **Scope note:** Executable + args with bounded scope, cwd/env/time/outputs, no unrestricted shell Tool; authorization and cancellation. Structured bounded process Tool; no unbounded shell or claim that argv gives OS sandbox.
>
> **Dependencies:** M1F,M2C,M3E. **Binding requirements:** D27 / S3-AC-27 / T-27 / R-27, D05 / S3-AC-05 / T-05 / R-05, D10 / S3-AC-10 / T-10 / R-10.

**Implementation checklist**

- [ ] Audit current process execution helpers and runtime policy/credentials, choose executable+argv array, cwd/scope, bounded time/output and allowed env inputs; never general shell string default.

- [ ] Define actual allowed executable/arg policy as appropriate to Developer workflow (ordinary CLI/tests), not just textual command validation; cwd canonical allowed; env resolved out-of-band, least privilege compatible with contract.

- [ ] Use ordinary subprocess with no shell, actual exit status, stdout/stderr bounded/redacted, timeout/kill/cleanup and unknown external effect; permission before effect as appropriate.

- [ ] Validate malformed/missing/denied executable, metacharacter/option injection, out-of-scope cwd and env grants, output and time limits, cancellation. No claim arbitrary executable cannot access OS.

- [ ] Test nontrivial actual subprocess and failed/timeout/denied cases with sentinel outside scope and secret canary; no implicit retry.

- [ ] Review generic independent Tool schema and docs of actual residual privilege, standalone consumer test.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-27, T-05, T-10 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-27, R-05, R-10. Address blockers before completion.

- [ ] **Exit gate:** Controlled process tests, cancellation and safe failure. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M12D: Document conversion/chunking Tool packages

> **Scope note:** Audit/reuse/improve existing document-convert and markdown-chunk or replace where justified; robust contracts, reproducible chunk/provenance, platform/error cases. Robust document conversion and chunking, not large arbitrary ingestion platform.
>
> **Dependencies:** M1C,M12A. **Binding requirements:** D27 / S3-AC-27 / T-27 / R-27, D26 / S3-AC-26 / T-26 / R-26.

**Implementation checklist**

- [ ] Inspect existing markdown-chunk/document-convert example inputs/outputs/quality and tests/runtime/provenance. Decide improve backward compatible vs new production package; preserve historical byte versions.

- [ ] Choose distinct conversion and chunk capabilities, typed explicit source/type/options and limits; output deterministic source IDs, text, ranges/offsets/chunk ids/version and structured warnings/errors.

- [ ] Handle valid Markdown/doc types actually supported, invalid/oversized/binary/unsupported format/path, deterministic chunk overlap and empty input; no arbitrary remote read or embedded executable.

- [ ] Test real source examples incl docs MDX/text, stable provenance and bounds, platform/runtime dependencies. Document limits, don't claim every format.

- [ ] Verify independent CLI/SDK calls without Developer or Knowledge, actual outputs validated, README and reviewed exact packages.

- [ ] Feed chunk/provenance interfaces into Knowledge authoring Skill and Tools.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-27, T-26 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-27, R-26. Address blockers before completion.

- [ ] **Exit gate:** Conversion/chunk correctness and reusable published-ready artifacts. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 6C: Workspace, process and document Tools

Review and publish independent ready package clusters in 1.0-compatible form when appropriate; do not hold read-only Tools behind unrelated write/process fixes or frozen 1.1 declarations. Each mutation capability needs actual enforcement claims and tests before its release.


- [ ] Actual path/size/encoding/patch conflict and forbidden sentinel tests, separate read/write/structured process and bounds/credential checks; no generic sandbox claim.

- [ ] Actual conversion/chunk provenance and negative tests, review/package versions and standalone consumption.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 13: CLI-backed development lifecycle Tools

### M13A: CLI-backed authoring/install Tool packages

> **Scope note:** Scaffold/init/new/install/update/inspect through existing supported CLI contracts, structured output and local/published identity; no duplicate resolver. CLI-backed authoring/install/inspection Tools; no duplicate resolver or assumed flags.
>
> **Dependencies:** M8A,M8E,M12C. **Binding requirements:** D28 / S3-AC-28 / T-28 / R-28, D21 / S3-AC-21 / T-21 / R-21.

**Implementation checklist**

- [ ] Audit actual CLI init/new/install/update/package inspect/resolve outputs/help and machine support; map each to narrow model-facing schema and minimum CLI prerequisite.

- [ ] Separate read-only inspect/lookup from mutation scaffold/install/update, explicit scope/ref/kind/desired standard/frozen/local source; use approved structured process/CLI helpers.

- [ ] Invoke existing Manager actual command machine output or add narrow generic machine DTO if necessary; no parsing progress prose, no duplicate lock logic or secret args.

- [ ] Return actual path/created manifest/graph/lock identity/dependencies/exit/errors and source; distinguish existing artifact and no-change vs created, local vs published.

- [ ] Test real init and Template new, install/update explicit local/published selected graph, missing version/deny/unsupported CLI, no overwrite or auto auth.

- [ ] Test command runtime and independent CLI/SDK package use, document actual invocation and output; feed exact phase inventory M13G.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-28, T-21 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-28, R-21. Address blockers before completion.

- [ ] **Exit gate:** Standalone fixture author/install/inspect with actual CLI and lock evidence. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M13B: CLI-backed lint/validation Tool packages

> **Scope note:** Author/packaged/conformance levels and useful diagnostics/repair information; supports local development and valid non-executable definitions. CLI-backed validation; preflight/test/execute remain distinct.
>
> **Dependencies:** M13A,M6C. **Binding requirements:** D28 / S3-AC-28 / T-28 / R-28, D18 / S3-AC-18 / T-18 / R-18.

**Implementation checklist**

- [ ] Inspect actual lint author/standalone/packaged/resolved levels and machine diagnostics (rule ID/field/path/owning standard), package root and actual Manager graph files.

- [ ] Implement typed Tool inputs for supported conformance level and real paths selected scope, invoke CLI rather than parse/duplicate APDS schema, return structured severity/exit/diagnostic and suggested next check.

- [ ] Reject invented/inconsistent graph/root, unsupported standard/wrong kind, missing source/artifact; allow valid non-executable Agent definitions without claiming readiness.

- [ ] Test actual valid and invalid manifests of multiple kinds, packed and resolved mixed graph, unexpected error and CLI compatibility in temp workspace.

- [ ] Verify useful diagnostics for model repairs and human-facing explanation separate, no fake tests or automatic write to repair.

- [ ] Package/review independent Tool schema and CLI evidence; candidate 1.1 fixture exercised if appropriate.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-28, T-18 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-28, R-18. Address blockers before completion.

- [ ] **Exit gate:** Real CLI diagnostic results and correct distinction validation/readiness. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M13C: CLI-backed package preparation and publication Tools

> **Scope note:** Local package/dry-run without login; optional guarded real publication, exact namespace/version/authorization, no silent re-publish. Separate read-only and mutation capabilities. Separate local packaging/dry-run vs actual authenticated publication; no model PAT, forced publish or automatic version bump.
>
> **Dependencies:** M13B,M8E,M11A. **Binding requirements:** D28 / S3-AC-28 / T-28 / R-28, D20 / S3-AC-20 / T-20 / R-20, D21 / S3-AC-21 / T-21 / R-21.

**Implementation checklist**

- [ ] Trace M8E actual CLI package/machine and dry-run semantics, auth-only real publish and Registry dependency validation; establish scope/artifact fingerprint and version selection.

- [ ] Create local preparation Tool(s) accepting artifact/strict config/dependencies, return actual archive/hash/conformance/error; all-local logged-out test.

- [ ] Create separate publish mutation contract exact distributable artifact/version/namespace and authorization/grant, recheck current deps/verified fingerprint and approval at dispatch; resolve creds outside model args.

- [ ] Use real existing CLI publish, actual receipt/HTTP result/exit; distinguish denied/no auth/deps stale/duplicate/mismatch/network unknown, no automatic repeat or upload of local path-only graph.

- [ ] Test authorized disposable publication only owner permitted, independently Registry rejects bad metadata/artifact, duplicate version and unauthorized; assert no write on denial/stale/changed input.

- [ ] Verify existing real publication flows/immutability unaffected, standalone package/dry-run/publish Tool separation and clear natural explanation based on evidence only.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-28, T-20, T-21 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-28, R-20, R-21. Address blockers before completion.

- [ ] **Exit gate:** Packaged artifact and guarded real publication interface/negative tests. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 6D: CLI-backed local authoring, validation and package preparation

Release local author/inspect/install/lint/package Tools when complete; publisher Tool may be independently withheld until actual applicable approval/auth/distributability prerequisites pass. No unreleased authored policy claims.


- [ ] Actual Manager commands/graph/source/diagnostics and logged-out appropriate local package artifact, no duplicate resolver or fake success.

- [ ] Publisher separate guarded actual auth/version/deps/approval/receipt or explicitly withheld while local work ships; no auto-publish.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 13 (continued): CLI-backed development lifecycle Tools

### M13D: Tool and Agent verification Tool packages

> **Scope note:** CLI run and headless Harness checks, report interpretation, SDK Node/Python tests as appropriate; actual execution vs readiness. Actual Tool/Agent execution verification and SDK tests; no fake result from lint, preflight or load metadata.
>
> **Dependencies:** M13A,M5A,M8D. **Binding requirements:** D28 / S3-AC-28 / T-28 / R-28, D15 / S3-AC-15 / T-15 / R-15.

**Implementation checklist**

- [ ] Map actual CLI run Tool syntax and input/output schema, headless Harness result/status/report and scoped process test runners for Node/Python SDK usage, check existing machine flags.

- [ ] Implement separate typed invocation/test capabilities as appropriate, exact selected source/ref/config/input and bounds; structured exit, output/test count/status/report evidence, no hidden creds.

- [ ] Support actual Tool run with expected result validation; normal Agent headless Run via existing Harness and actual selected graph, not a specialized Developer testing runtime.

- [ ] For SDK verification run actual appropriate test command in authorized workspace with declared runtime, test fails vs did not run distinguished; inspect-only loader not claimed executed.

- [ ] Test real local Tool result (positive/invalid args), Agent Run valid/blocked/failure/limit/cancel and SDK passing/failing case; capture current outputs and report redaction.

- [ ] Verify standalone CLI/SDK usage and generic machine/human output compatibility, document tested contracts/minimum versions.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-28, T-15 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-28, R-15. Address blockers before completion.

- [ ] **Exit gate:** Independent Tool and Agent tested via CLI and SDK. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M13E: Knowledge and Memory lifecycle Tool packages

> **Scope note:** Build/inspect/query/validate Knowledge and inspect Memory contracts/lifecycle surfaces, existing CLI capabilities; no new general memory runtime. Knowledge/Memory authoring and inspection via supported CLI/native surfaces, no custom separate runtime or invented CRUD.
>
> **Dependencies:** M13A,M3D,M8B. **Binding requirements:** D28 / S3-AC-28 / T-28 / R-28, D30 / S3-AC-30 / T-30 / R-30.

**Implementation checklist**

- [ ] Audit actual knowledge build/inspect/query/validate commands and Memory inspect/contract/operation surfaces, current supported native lifecycle boundaries, metadata/embedding mappings.

- [ ] Specify independently useful typed Knowledge build/query/inspect contracts and Memory Blueprint inspection/allowed native lifecycle interfaces as justified; source/version/scope and error semantics.

- [ ] Use existing CLI/build/system services (matching embedding provider, real artifact metadata/index) and native Memory contract/ops where supported; do not invent storage/CRUD APIs.

- [ ] Test local context/vector build/query provenance, mismatched model/dims/missing provider and malformed corpus/source; actual results vs not built distinguish.

- [ ] Test Memory inspect schema/space/operation/trigger and actual eligible native operation through normal Harness where appropriate, unsupported diagnostic not imaginary execution.

- [ ] Package and independently exercise Tools; feed actual contracts to M14C/G and candidate native probe, preserve scope/private records.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-28, T-30 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-28, R-30. Address blockers before completion.

- [ ] **Exit gate:** Actual build/query/inspect output and native lifecycle evidence where applicable. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M13F: Independent contract and security verification

> **Scope note:** Publish/select exact versions of reusable Tools in dependency order; validate model-facing vs human-facing results, scope/permissions and SDK/headless reuse without Developer. Official independent Tool quality, contract/security verification and staged publication; candidate evidence sufficient for early downstream probing.
>
> **Dependencies:** M11E,M11F,M12B,M12C,M12D,M13B,M13C,M13D,M13E. **Binding requirements:** D27 / S3-AC-27 / T-27 / R-27, D28 / S3-AC-28 / T-28 / R-28, D05 / S3-AC-05 / T-05 / R-05.

**Implementation checklist**

- [ ] Inventory exact package versions, each kind/runtime/license/README, independent I/O tests and actual permissions/provenance, CLI version/adapter dependencies; no user PAT inputs, no unrestricted shell.

- [ ] Review structured diagnostics versus human explanation, limits/negative cases, generic reuse beyond Developer; test standalone use with actual CLI and both SDKs as supported.

- [ ] Run adversarial path/env/approval/cache/credential cases and real fixture Tool/Agent/Knowledge/Memory lifecycle, no mocked success for actual execution claim.

- [ ] Prepare dependency-order release, standard compatibility and normal example publishing/signing per exact package tags; candidate local versions for pre-freeze only.

- [ ] After standard gate where applicable, publish reviewed dependencies then actual Tool versions (owner approved), fresh install from Registry without source checkout, signed/digest/metadata evidence.

- [ ] Report quality and platform/prereq limits, independent Claude review and band release evidence; no requirement to create every proposed Tool if contract consolidated justified.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-27, T-28, T-05 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-27, R-28, R-05. Address blockers before completion.

- [ ] **Exit gate:** Band 6 production-quality package inventory and standalone verification. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M13G: Developer Tool inventory integration

> **Scope note:** Record mapping of required capabilities, appropriate scopes, dependencies, APIs and reusable Tool versions. No global binding of every capability. Inventory integration and phase map, not building all-tools globally bound Agent.
>
> **Dependencies:** M13F. **Binding requirements:** D28 / S3-AC-28 / T-28 / R-28, D31 / S3-AC-31 / T-31 / R-31.

**Implementation checklist**

- [ ] Map each Developer job (Learn, Build, Maintain, optional publish) and anticipated phases to exact independently useful Tool package/contract and allowed action kind/read-write scope.

- [ ] Record required auth/provider/version/limits/error outputs, exact source selection, inherited Tool dependencies via planned Skills and runtime capability visibility.

- [ ] Identify reuse before creation and any actual missing capability blocking intended proof, scope remaining work narrowly rather than broad Tool build quota.

- [ ] Use candidate local Tools where pre-freeze, later actual published exact versions; no global write/publish dependency visibility.

- [ ] Derive starter phase binding matrix and actual Tool I/O payload examples for Loop handoff design, distinguish model vs human output.

- [ ] Review cross-band authored contract needs with M14/M15 and APDS freeze ledger; update official inventory metadata and provenance.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-28, T-31 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-28, R-31. Address blockers before completion.

- [ ] **Exit gate:** Versioned inventory/binding matrix and candidate contract probe input. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 6E: Reusable execution and artifact verification Tools

Cumulative Band 6 integration. Publish independently ready packages with supported standard; use candidate local dependencies for freeze probe, do not wait for Developer. Final inventory and release-specific proofs trace exact versions.


- [ ] Actual Tool/Agent/SDK test and Knowledge/Memory supported lifecycle contracts, failure/readiness distinct and standalone CLI/SDK consumer evidence.

- [ ] Independent security/quality review and dependency-order publications plus exact phase inventory; candidate vs official packages distinct.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 14: Reusable authoring and Developer Components

### M14A: Artifact authoring Skills — Agent/Loop/Profile

> **Scope note:** Reusable authoring procedures with APDS-specific checks, independent of Developer; split per kind if needed. Reusable artifact Skills for Agent/Loop/Profile, separate procedure from Developer-specific workflow; no special Runner.
>
> **Dependencies:** M6A,M13G. **Binding requirements:** D29 / S3-AC-29 / T-29 / R-29, D18 / S3-AC-18 / T-18 / R-18.

**Implementation checklist**

- [ ] Audit actual per-kind docs/APDS examples and existing Skills (source/version), select package conventions for SKILL.md/references/deps and appropriate independent capability use.

- [ ] Author Agent Skill covering standard identity, ordinary dependencies/bindings exact scope and local graph, Profile/Loop/consumer context; actual conformance and Run checks.

- [ ] Author Loop Skill covering phase objectives, outcomes/from-on-to edges, selected payload/result/presentation/clarification/checkpoints and limits/repair; both APDS versions governed per owner, actual execute matrix.

- [ ] Author Profile Skill for intended identity/instructions/compatibility, not provider runtime or privilege; ordinary author/validate/use steps.

- [ ] Include useful procedure, correct precise docs links/reuse/validation and publishing optional; avoid global mutation Tool inheritance, split procedure and action scope.

- [ ] Test each kind's independently usable Skill against actual normal Agent/Loop/Profile fixture and current normative/CLI conformance; exact versions/candidate fixtures if applicable.

- [ ] Validate packaged artifacts/README/test evidence, reviewed dependencies and publication after gate.

- [ ] **Stage 4 coordination:** Use a shared versioned canonical authoring procedure source with S4; preserve current-standard independent usage and actual Agent/Loop/Profile semantics; no duplicate host instructions.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-29, T-18 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-29, R-18. Address blockers before completion.

- [ ] **Exit gate:** Valid packaged Skills and independent authoring scenario per kind. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M14B: Artifact authoring Skills — Tool/Skill/Template

> **Scope note:** Contracts, scoped Tool inheritance, generated workspace and verification/publishable moment. Reusable Tool/Skill/Template author procedure Skills; not hidden codegen or a general-purpose coding agent.
>
> **Dependencies:** M13G,M9C. **Binding requirements:** D29 / S3-AC-29 / T-29 / R-29, D22 / S3-AC-22 / T-22 / R-22, D27 / S3-AC-27 / T-27 / R-27.

**Implementation checklist**

- [ ] Audit actual Tool/Skill/Template manifests/docs and existing teaching/examples, current CLI flags and conformance.

- [ ] Tool Skill: Python/Node runtime/entrypoint/inputs-output/error/security/metadata, actual run tests, packaged/distributable validation and correct auth boundaries.

- [ ] Skill Skill: SKILL.md/references/scripts and declared deps, inherited scope correct global/phase, not accidentally globally expose write, independent use.

- [ ] Template Skill: template vars/dependencies/entrypoints and actual supplied-or-synth root, render/graph/lock/standalone & resolved checks, safe paths and normal config, README and validation before publish.

- [ ] Build actual representative artifact tests for each procedure, including invalid manifest/inherited scope/root dependency mismatch and non-required publishing.

- [ ] Separate artifact authoring instructions from mutation Tool scope; precise reference source/version, publishable moment advice; no privileged runtime.

- [ ] Package/test and prepare exact reusable identities, independent use by other authoring Agents.

- [ ] **Stage 4 coordination:** Share Tool/Skill/Template ordinary source and authoring guidance for S4 on-demand/native projections and import; distinct author instructions vs retrieved untrusted package content.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-29, T-22, T-27 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-29, R-22, R-27. Address blockers before completion.

- [ ] **Exit gate:** Valid reusable Skills with representative author/test fixture. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M14C: Artifact authoring Skills — Knowledge/Memory

> **Scope note:** Correct vector/context, embedding build and Memory Blueprint native lifecycle operations/trigger semantics; tests and constraints. Reusable Knowledge/Memory authoring procedural Skills incl native ops, not generic memory database implementation.
>
> **Dependencies:** M13E,M13G. **Binding requirements:** D29 / S3-AC-29 / T-29 / R-29, D30 / S3-AC-30 / T-30 / R-30.

**Implementation checklist**

- [ ] Audit current Knowledge context/vector, source/chunking/conversion/build metadata/index/retrieval/provenance and provider model compatibility; actual docs/APDS per version.

- [ ] Author Knowledge Skill with corpus/Context small reference distinction, deterministic chunking/build metadata, matching embeddings, query verification and real provenance/negative results.

- [ ] Audit Memory Blueprint records/spaces/retrieval/retention/constraints/ops/triggers, global/phase scope and native lifecycle/review; define actual authoring and verification steps.

- [ ] Author Memory Skill to exercise native lifecycle operation eligibility and record/contract schema, not only inspect or generic CRUD; privacy/stale record/retention explicit.

- [ ] Use actual CLI/Tool contracts M13E and test authored Knowledge build/query and native Memory fixture valid/invalid, matching vs mismatch/missing provider.

- [ ] Keep read/procedure from write-capable tools by appropriate binding, independently usable outside Developer; verify exact version/reference links and package conformance.

- [ ] **Stage 4 coordination:** Share Knowledge/Memory procedures and real Context/Vector limitations with S4; no runtime-state migration or assumed vector setup.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-29, T-30 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-29, R-30. Address blockers before completion.

- [ ] **Exit gate:** Valid reusable Skills and correct native operation evidence. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M14D: Development workflow Skills

> **Scope note:** Learn/discover/reuse and plan/build/maintain/check/deliver/publish procedures, proactive guidance and verification, no unauthorized actions. Scope write-capable inherited Tools narrowly. Developer workflow Skills separated from per-kind skills; collaborative action and proactive verify/publishable moment, no formal modes.
>
> **Dependencies:** M14A,M14B,M14C. **Binding requirements:** D29 / S3-AC-29 / T-29 / R-29, D31 / S3-AC-31 / T-31 / R-31.

**Implementation checklist**

- [ ] Author Learn procedure: identify exact source/standard/runtime, optional broad Knowledge then precise docs/API, show grounded answer and ask on missing scope; no writes.

- [ ] Author discover/reuse/compare procedure: search actual Registry/local supply and assess evidence/versions/compatibility; prefer reuse/connect/compose vs unnecessary creation, actual selected graph.

- [ ] Author plan/build/maintain procedure: understand current project, scoped action proposal/requirements, use appropriate per-kind Skill/CLI, protect unrelated files, bounded repairs, actually implement when authorized.

- [ ] Author validate/test/deliver procedure by artifact type with real evidence, actual Tool/Agent/SDK/Knowledge/Memory test status and failure/limits; human summary separate canonical data.

- [ ] Author optional publish/follow-up procedure: proactive advice at verified moment, local success accepted, current artifact/namespace/deps/approval/receipt, later request stale reverify.

- [ ] Map expected stage/phase/capability and inherited write scope, split broadly helpful instructions from actions if needed; never global mutation Tool just for instruction.

- [ ] Verify independently from Developer with representative workflows and contrary request/denied scope, package and exact tested source references.

- [ ] **Stage 4 coordination:** Share recognition, bounded discover/refine/inspect/no-fit, native readiness/app vs capability scope, optional local/private/public contribution and separate publish consent with S4 M4B. M14 owns ordinary Skills and shared source; S4 owns independently obtainable no-CLI bootstrap/host adapters, verification/distribution. Release a verified compatible subset early if useful; no dependency on full Developer or all host integrations.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-29, T-31 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-29, R-31. Address blockers before completion.

- [ ] **Exit gate:** Independent procedure tests and phase capability table. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M14E: Developer reference Profile

> **Scope note:** AgentPM-specialized identity, collaborative default and bounded autonomy, code support scoped to AgentPM; authority, escalation, citations, helpful non-advisory operation. Ordinary Instruction Profile, domain-specific behavior not special mode/coding agent.
>
> **Dependencies:** M14D. **Binding requirements:** D29 / S3-AC-29 / T-29 / R-29, D32 / S3-AC-32 / T-32 / R-32.

**Implementation checklist**

- [ ] Review current Profile schema/identity semantics and existing example Profile packages, use supported standard/candidate where justified.

- [ ] Author AgentPM identity and scope: code understanding/generation for AgentPM packages/config/tests only, equal Learn/Build/Maintain, helpful advisor and actual collaborator.

- [ ] Define source authority, current per-owner standard/selected artifact, explicit uncertainty, reuse/discovery first and actual test evidence, clarify missing information and authorized action; no fake results.

- [ ] Describe collaborative default with bounded safe autonomy, no formal Advisory/Collaborative/Autonomous modes or global entitlements; approval governed by Loop/Runner.

- [ ] Validate real Profile package/standalone/load, independently inspect and test representative behavior incl off-domain request, unsupported runtime/unknown source.

- [ ] Review size/clarity/phase integration and exact dependencies/source; publish as reusable normal package after gate.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-29, T-32 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-29, R-32. Address blockers before completion.

- [ ] **Exit gate:** Valid Profile and rubric-ready behavior examples. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 7A: Artifact and workflow Skills and Profile

Author with candidate graph as needed. Independently useful version-compatible Skills/Profile may publish after their own deps and review, never globally grant mutation or emit unreleased standards.


- [ ] Per-kind and workflow Skills actually usable independently, Profile normal AgentPM scope and balanced Learn/Build/Maintain, actual source authority.

- [ ] Exact inherited phase Tool visibility, negative cases and reviewed published package metadata/source.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 14 (continued): Reusable authoring and Developer Components

### M14F: Developer Knowledge packages

> **Scope note:** Evaluate vector agentpm-docs plus compact Context reference; version/source precedence, precise docs-query fallback, embedding compatibility and current APDS. Refresh at release boundaries as needed. Complementary current Knowledge/reference packages, no redundant stale corpus or embedding-only answers.
>
> **Dependencies:** M11F,M3D,M14D. **Binding requirements:** D30 / S3-AC-30 / T-30 / R-30, D26 / S3-AC-26 / T-26 / R-26.

**Implementation checklist**

- [ ] Inspect exact @zack/agentpm-docs published version/build/index/model/dimensions/normalization and Stage 2 probe report; recover real 19 probes/85-page baseline where available and record missing evidence.

- [ ] Choose focused reference corpus role, measure Context size/token cost vs vector usefulness, prefer compact Context if adequate; distinct source/version authority and no entire docs duplication.

- [ ] Build/validate normal Knowledge package(s) with real metadata/provenance, matching built-in embedding provider and chunking where appropriate, retain existing immutable docs versions.

- [ ] Define retrieval procedure Knowledge broad orientation then docs-search/read/standard-inspect precise version (direct if appropriate); no embedding graceful fallback and uncertainty/source precedence.

- [ ] Run retrieval probes incl prior first-run/SDK inspect-vs-execute misses, current APDS/CLI commands, wrong version/no result/missing provider; judge correct actual answer/source, not merely hits.

- [ ] Document reference usage/config and phase availability, exact selected versions; candidate graph probe, final version refresh M19A after owner editorial.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-30, T-26 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-30, R-26. Address blockers before completion.

- [ ] **Exit gate:** Knowledge/reference conformance and relevance/fallback evidence. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M14G: Developer Memory Blueprint

> **Scope note:** Scoped persistent project/decision/artifact state and native lifecycle trigger/operation design; avoid redundant/stale content, privacy, distinguish conversation storage. New normal Memory Blueprint native lifecycle, not generic transcript or custom storage.
>
> **Dependencies:** M13E,M14C,M1G. **Binding requirements:** D30 / S3-AC-30 / T-30 / R-30, D11 / S3-AC-11 / T-11 / R-11, D18 / S3-AC-18 / T-18 / R-18.

**Implementation checklist**

- [ ] Inspect actual Memory manifest definitions/record/space/operation/trigger/retention semantics and Harness memory_lifecycle/review, existing native scope/global/phase behavior; choose owning candidate fields and no new runtime if current sufficient.

- [ ] Author scoped project decision, artifact/source fingerprint, actual verification status/report and bounded pending follow-up record groups (actual schema fields decided with evidence), no credentials/full transcript/code.

- [ ] Define real native lifecycle operations and their triggers (Run/phase/current supported trigger types), reads/writes/retention and permitted target spaces, scopes/review and when not eligible; not generic CRUD proposal.

- [ ] Use existing native services/Memory binding; context separate Conversation above Run, actual current workspace truth authoritative. Store exact time/fingerprint/evidence only from actual completed actions; no persisted auth approval.

- [ ] Test eligible vs ineligible trigger with global/phase scope and allowed cross-space target, invalid record/schema, retention/delete, isolation, privacy/secret canary, restart and changed fingerprint.

- [ ] Demonstrate prior Deliver evidence used to identify candidate then actual fresh revalidation before later publish; no stale record trusted as receipt.

- [ ] Exercise real candidate Blueprint+native operation traces before APDS freeze, record standard ownership, packaged/independent conformance and version.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-30, T-11, T-18 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-30, R-11, R-18. Address blockers before completion.

- [ ] **Exit gate:** Native operation traces and correct scope/state, no stale approval. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 7B: Knowledge and native project Memory

Native operation and reference candidate probes must precede freeze, official artifacts only after their applicable standard ready. Independently verified compatible Knowledge updates can release earlier; final corpus refresh remains M19A.


- [ ] Actual source-version retrieval/embedding/fallback and focused reference size, old builds intact; native Blueprint trigger/ops and stale/secret tests, conversation separate.

- [ ] Verify candidate actual lifecycle before freeze and normal reviewed exact packages after applicable release.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 15: Authored Developer Loop and publication

### M15A: Authored Developer Loop contract

> **Scope note:** New Loop package, transitions/outcomes with Understand routing through discovery/plan/build/verify/deliver/publish or clarify, bounded repair/retry and late publish route; use structured handoff. New authored Developer Loop package; not runtime hardcoded routing. Candidate local dependencies allowed for prefreeze.
>
> **Dependencies:** M13G,M14D,M14E,M14F,M14G,M7A,M7B,M7C,M7D. **Binding requirements:** D31 / S3-AC-31 / T-31 / R-31, D19 / S3-AC-19 / T-19 / R-19, D20 / S3-AC-20 / T-20 / R-20, D18 / S3-AC-18 / T-18 / R-18.

**Implementation checklist**

- [ ] Read D31 detailed phase/transition/payload matrix and actual Loop manifest/engine/checkpoints/repair semantics, current exact Skill/Tool inventory/scopes and native services.

- [ ] Choose concrete phase IDs/objectives and declared outcomes/targets: Understand clarify/learn/discover/work/late publish; Discover inspect/reuse→Plan or Deliver; Plan→Build/Modify; Validate→Test; revise bounded; Deliver end or approved publish; Publish result/deny/stale→verify/Deliver.

- [ ] Author per-edge text/JSON contracts for intent/source evidence, plan, changed artifact/fingerprint, validation diagnostics/tests, delivery and actual publish receipt; no redundant target input or context duplication.

- [ ] Define explicit missing-info, unsupported/out-of-domain, denial/approval, failed/limit/abort and terminal semantics, bounded step/repair policy; preserve legacy engine and no phase jump.

- [ ] Implement earlier delivery decline then later explicit publish from Understand→current-state quick verification/appropriate Validate/Test→approval/Publish; no full rebuild if current evidence valid, no stale trust.

- [ ] Map exact candidate/inherited Tool and Skill refs per phase, read-only Learn/Discover vs writes Build/Test as authorized and publication only intended phase; no global inherited mutation.

- [ ] Build actual candidate Loop with representative local Agent composition (prototype for M16A), Profile/Knowledge/Memory normal services; static/corpus + execute declared handoff/presentation/clarification/checkpoint in real engine before freeze.

- [ ] Review bounded alternate paths with Zack, precise schema/examples and procedure/scope matrix; publish only after gate M15C.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-31, T-19, T-20, T-18 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-31, R-19, R-20, R-18. Address blockers before completion.

- [ ] **Exit gate:** Executable Loop contract and candidate actual handoff evidence (M15B final matrix). Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M15B: Loop and phase-binding contract tests

> **Scope note:** Transition matrix incl. follow-up publish after prior delivery, no bypass approval or stale verification; exact result schemas and phase capability restrictions. Transition and phase-binding matrix tests, not judging solely a model's text or happy route.
>
> **Dependencies:** M15A. **Binding requirements:** D31 / S3-AC-31 / T-31 / R-31, D19 / S3-AC-19 / T-19 / R-19, D20 / S3-AC-20 / T-20 / R-20, D06 / S3-AC-06 / T-06 / R-06.

**Implementation checklist**

- [ ] Enumerate every declared from/on/to edge and contract, terminal and error/clarification/approval/limit routes, meaningful fixture for each; use actual engine and candidate composed Agent prototype with native Memory.

- [ ] Exercise Understand→direct Learn/read only, discover existing reuse→Plan→Build/Modify→Validate/Test→Deliver, no-change Maintain, invalid result/repair exhausted and failed test→bounded correction/limit.

- [ ] Exercise Deliver without publishing/decline; repeat same Conversation new Run “Actually let's publish it” starts Understand, resolves candidate current state and intended namespace, quick fresh check or scoped revalidate if stale, approval required.

- [ ] Include changed artifact/lock/namespace/version, explicit denied/unknown/duplicate/missing auth, restart/Memory fingerprint, no full rediscovery/rebuild when evidence current, no undeclared phase jump or stored approval.

- [ ] For each phase assert effective exact Tool IDs incl inherited/global additive, actual hidden write/publish/cross-phase version rejected, approved scope actions execute correct Tool.

- [ ] Verify canonical selected edge payload passed unchanged, current context separate, terminal presentation evidence and machine status, no fake publish receipt or failure success.

- [ ] Record coverage matrix edge→test/result and actual selected graph/phase trace, candidate prefreeze representative Agent proof and re-run after freeze; Claude review.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-31, T-19, T-20, T-06 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-31, R-19, R-20, R-06. Address blockers before completion.

- [ ] **Exit gate:** Transition/binding coverage report and explicit late-publish/denial negative proof. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M15C: Supporting package publication and provenance

> **Scope note:** Conformance, docs, dependency-ordered publication and independent usable packages; preserve exact pins and trusted fresh verification. Independent supporting component package release after freeze, no hidden test fixture as official state.
>
> **Dependencies:** M15B. **Binding requirements:** D29 / S3-AC-29 / T-29 / R-29, D30 / S3-AC-30 / T-30 / R-30, D31 / S3-AC-31 / T-31 / R-31, D18 / S3-AC-18 / T-18 / R-18.

**Implementation checklist**

- [ ] Inventory reviewed exact versions of reusable Skills/Profile/Knowledge/Memory/Loop and supporting Tools; conformance levels appropriate kind, docs/license/maintainer/runtime, standard and graph dependencies.

- [ ] Verify actual candidate APDS freeze/consumer-reader status before any official 1.1 artifacts; prior candidate local tests allowed, published immutable 1.0 unaffected.

- [ ] Package/lint independent artifacts and resolved graph, validate Registry actual upload as permitted; verify signature/source/deps, generated Knowledge/Memory build metadata.

- [ ] Publish reviewed dependency order under owner authorization per example tag pipeline; no mutable historical tag or invented source provenance.

- [ ] Fresh install each representative independently useful Component and inspect/run appropriate native/Skill/Tool capability, exact refs and version provenance; test actual CLI/SDK support.

- [ ] Record Band 7 evidence, unsupported cases and actual release versions; keep Developer final graph clean and generically consumable.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-29, T-30, T-31, T-18 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-29, R-30, R-31, R-18. Address blockers before completion.

- [ ] **Exit gate:** Band 7 reviewed released Components; standard gate honored. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 7C: Authored Developer Loop and supporting graph

M15A/B plus representative M16A candidate actual ordinary Agent graph are freeze evidence; no need for M15C published dependencies first. After Band 3 where required, release verified reusable Loop and supporting packages. Cumulative Band 7 signoff.


- [ ] Actual transition/phase-binding matrix, direct Learn, Build/Validate/Test/Deliver, later publish from Understand via fresh evidence/approval and stale/denied/clarify/limit paths.

- [ ] Candidate graph and actual frozen compatibility, exact reviewed dependency publication/clean independent package usage.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Milestone 16: Developer Agent and core journeys

### M16A: Compose Developer Agent and binding graph

> **Scope note:** Normal authored Agent Package with exact resolved Loop/Tool/Skill/Knowledge/Profile/Memory bindings; conditional access by phase, no special Harness abilities. Normal AgentPM Developer Agent composition; candidate prototype earlier M15A/B, final graph integration here; no special Harness behavior.
>
> **Dependencies:** M15A,M15B. **Binding requirements:** D32 / S3-AC-32 / T-32 / R-32, D31 / S3-AC-31 / T-31 / R-31, D18 / S3-AC-18 / T-18 / R-18.

**Implementation checklist**

- [ ] Author ordinary Agent manifest/Profile/Loop/Skills/Tools/Knowledge/Memory with declared exact selected dependency graph and governing standard, normal installed package syntax.

- [ ] During prefreeze use representative local candidate dependencies/prototype early M15A/B to prove all authored fields; don't wait for published M15C, this is not official package.

- [ ] For final integration resolve reviewed actual versions, compute per-phase/inherited binding matrix, global+phase additive and Loop access; no read-only phase write or globally bind publish/process just for instructions.

- [ ] Validate standalone/packaged/resolved graph, Registry compatibility/evidence and ordinary Harness preflight/config/service mapping; no custom Runner code or privileged flags.

- [ ] Run deterministic actual representative Understand/Discover/Build/Test/Deliver and late publish/scope cases using appropriate fixture, Memory lifecycle and precise doc fallback.

- [ ] Verify same ordinary load/host/headless/TUI capabilities as other Agents, exact package graph visibility and clean source-independent path after publication; record candidate vs released evidence.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-32, T-31, T-18 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-32, R-31, R-18. Address blockers before completion.

- [ ] **Exit gate:** Ordinary graph exact scope and candidate/released evidence distinguished. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M16B: Learn journey

> **Scope note:** Grounded help with citations and fallback docs/current Registry, headless machine consumption by external coding agents, honest unsupported/unknown. Learn one of equal journeys, not wizard or obligatory authoring; ordinary headless for external Agents.
>
> **Dependencies:** M16A,M14F. **Binding requirements:** D32 / S3-AC-32 / T-32 / R-32, D26 / S3-AC-26 / T-26 / R-26.

**Implementation checklist**

- [ ] Choose actual current questions incl APDS version, CLI lifecycle and SDK load vs execute; scope version/current source and clarify ambiguity through Understand.

- [ ] Use broad Knowledge where useful then precise docs-search/read/standard-inspect and Registry exact source evidence; direct precise retrieval if appropriate, answer grounded with current versions/links and honest unsupported.

- [ ] Test missing vector embedding/provider degraded fallback, private/auth denied and outdated/current docs conflict without invented commands or citations.

- [ ] Verify Learn direct route and effective read capabilities, no unnecessary Build/Validate/Test or write/publish; if actual example execution explicitly desired scope and verify appropriately.

- [ ] Run actual model under approved budget and ordinary headless machine result for external coding agent use, same install graph normal, no specialized MCP server.

- [ ] Evaluate source/answer correctness and usefulness via rubric, actual records of attempts/failures/cost; prepare repeat evaluation M17A.

- [ ] **Stage 4 coordination:** Use same current authoritative source and appropriate discovery/no-fit guidance as external bootstrap; Developer optional for deeper specialized help; test ordinary native machine/headless and no forced installation/publish.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-32, T-26 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-32, R-26. Address blockers before completion.

- [ ] **Exit gate:** Actual useful Learn result and source/version citations. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M16C: Build journey

> **Scope note:** Discover/reuse before create; clarify, plan, implement and edit AgentPM code, local install/validate/execute and deliver tested artifact, bounded failures. Build AgentPM artifacts with real action and tests; no general-purpose coding scope or forced publish.
>
> **Dependencies:** M16A,M8F,M13F. **Binding requirements:** D32 / S3-AC-32 / T-32 / R-32, D21 / S3-AC-21 / T-21 / R-21, D28 / S3-AC-28 / T-28 / R-28.

**Implementation checklist**

- [ ] Choose useful concrete local user job with several relevant artifact types (e.g. reusable Tool + Agent using existing Skill/Loop), actual approved workspace then clarify requested outcome and constraints.

- [ ] Discover actual existing Registry/local alternatives and evidence, decide reuse vs new; propose scoped plan/deps/tests and appropriate authority; actual authored route/Skill selected.

- [ ] Use ordinary scoped write/edit/CLI install/new/init/prepare to create AgentPM code and config, including unpublished local composition without login where appropriate; verify changed files not unrelated project.

- [ ] Validate actual manifest/graph/APDS at correct conformance levels, then execute Tool/Agent headless and SDK tests where appropriate, real outputs/correctness. Repair bounded invalid lint/test and stop honestly if unresolved.

- [ ] Deliver human explanation and canonical evidence refs/status/versions/reused components, local success valid without publishing; proactive optional next action.

- [ ] Test missing/runtime creds, interrupted/invalid/out-of-domain and denied scope, no unintended writes/publish; actual model useful artifact under budget.

- [ ] Record verification paths and graph/exact source, repeat rubric M17A, no fake archive/publish claims.

- [ ] **Stage 4 coordination:** Teach actual native scoped authoring and package/install/verify, recognize useful reuse, no DIY locks/API publish; S4 external bootstrap and import paths reuse these procedures rather than reinvent lifecycle.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-32, T-21, T-28 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-32, R-21, R-28. Address blockers before completion.

- [ ] **Exit gate:** Usable locally authored and executed artifact, exact dependency/reuse evidence. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M16D: Maintain journey

> **Scope note:** Inspect existing workspace, diagnose/fix bindings/dependencies/trust/runtime/config, propose/manage changes and actually reverify, protect unrelated code. Maintain real existing package project, not wholesale rewrite or generic coding task.
>
> **Dependencies:** M16A,M8F. **Binding requirements:** D32 / S3-AC-32 / T-32 / R-32, D06 / S3-AC-06 / T-06 / R-06, D28 / S3-AC-28 / T-28 / R-28.

**Implementation checklist**

- [ ] Choose actual existing workspace with meaningful issue (ambiguous selected versions, wrong scope, outdated dependency/config or mismatching Knowledge provider); capture before files/graph/actual failure.

- [ ] Inspect selected graph/local source and per-owner APDS/actual diagnostics, use precise docs/Registry where relevant; determine current problem, no version guess or silent update.

- [ ] Propose targeted change/plan under scope, authorize relevant write/dependency update, actual scoped changes; preserve unrelated files and published immutable versions.

- [ ] Validate and re-run actual failing command/Agent/Tool/SDK as appropriate, confirm observed fix vs just lint; handle test failure or no-change honest result and bounds.

- [ ] Test stale prior context, missing dependency/secret/unknown source, wrong package version, denial/no change and interrupt; no unintended publish.

- [ ] Deliver before/after exact evidence, maintenance advice and next action, actual model attempts/cost and rubric for M17A.

- [ ] **Stage 4 coordination:** Identify permitted incremental native maintenance/bridge vs unsupported migration, actual local source and exact graph; hand off external use limits to S4, not a new migration engine.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-32, T-06, T-28 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-32, R-06, R-28. Address blockers before completion.

- [ ] **Exit gate:** Before/after actual workspace evidence and correct verification. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M16E: Optional publish and follow-up journey

> **Scope note:** Proactive publishable-moment advice, consent/namespace/approval and fresh validation of prior work; no mandatory publish or indiscriminate actions. Optional publish follow-up, local delivery remains fully successful; no default upload or automatic version/share.
>
> **Dependencies:** M16C,M16D,M13C. **Binding requirements:** D33 / S3-AC-33 / T-33 / R-33, D31 / S3-AC-31 / T-31 / R-31, D20 / S3-AC-20 / T-20 / R-20.

**Implementation checklist**

- [ ] Use actual prior Build/Maintain deliverable that passed tests and user declines/doesn't want publish; assert no actual Registry mutation or unnecessary login.

- [ ] After new user message “Actually, let's publish it”, start new Run Understand with selected Conversation/Memory reference, identify exact current local artifact/namespace/version and explicit intent, no direct phase jump.

- [ ] Check current fingerprint/lock/validation freshness, distributable graph real published deps/order, actual namespace authorization and current approval; quick valid path when unchanged, route scoped Verify/Test if stale.

- [ ] On approved actual publication under disposable/authorized namespace use normal CLI, exact receipt/version/evidence and separate human explanation; no invented version or silent retry.

- [ ] Test denied/no credentials, namespace mismatch, unpublished dependency, changed file after consent, duplicate version/failure and unknown effect; cannot reuse old approval/receipt. Local delivery status preserved.

- [ ] If share action considered separate explicit owner/user consent, no auto README edit or public posting; official entry/share M17C conditional.

- [ ] Capture actual later request route/edge payload and phase visibility, engine trace/Memory current-state proof and user-facing result, candidate probe before freeze where necessary.

- [ ] **Stage 4 coordination:** Share ordinary explicit reviewed publishable moment and rights/version/namespace/visibility consent with S4; decline/no auth = valid local outcome. No dormant claim or sharing shortcut.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-33, T-31, T-20 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-33, R-31, R-20. Address blockers before completion.

- [ ] **Exit gate:** Late publish route and guard evidence, no mandatory publish or secret/model prompt. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M16F: Developer Template and first-run configuration

> **Scope note:** Standard workspace selection/scopes, model/runtime, built-in embedding provider where suitable, memory/knowledge defaults, generic branding; config with credential names/entrypoints and discoverable help/install. Ordinary Developer Template/config/setup/discoverability, no privileged run path or required full Developer wizard.
>
> **Dependencies:** M16A,M3G,M9D,M14F,M14G. **Binding requirements:** D33 / S3-AC-33 / T-33 / R-33, D09 / S3-AC-09 / T-09 / R-09, D22 / S3-AC-22 / T-22 / R-22.

**Implementation checklist**

- [ ] Audit M3G generic config generation and M9 generation/entrypoints; choose working normal install selected Developer Agent/reference or provided-root Template as appropriate, full ordinary graph.

- [ ] Author usable config/project scope/model/runtimes, exact built-in compatible OpenAI embedding config, native Memory/Knowledge defaults and env-ref placeholders (no key values); generic branding available to other packages.

- [ ] Explain actual missing provider/credential optional fallback to precise docs Tools, preflight truth, user directory/scope and normal interactive prompt ASAP; preserve local workspace.

- [ ] Add generic discoverable help/reference/install or config-copy instructions with normal commands, not hidden separate Developer binary/forced login/auto-execute; verify exact versions.

- [ ] Test clean workspace install graph and generated config, no overwrite existing, wrong model/key/unready runtime and missing embedding fallback Learn, TUI/headless/host as applicable.

- [ ] Zack product check setup effort compared to ordinary other Agents, approve exact package namespace/names and entrypoint copy, no automatic website launch.

- [ ] **Stage 4 coordination:** Share exact released official install/device-auth/readiness and config evidence with S4 setup/education; public discovery does not require Developer/CLI/account and no auto download/config/upgrade.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-33, T-09, T-22 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-33, R-09, R-22. Address blockers before completion.

- [ ] **Exit gate:** Normal install/config/generate with minimal setup and explicit missing prerequisites. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Milestone 17: Flagship evaluation and released proof

### M17A: Real-model evaluation and refinement

> **Scope note:** Learn/Build/Maintain equal emphasis; code/Tool and authored result quality, multiple attempts as warranted, honest cost/limits, safe failures. Bound test/fix scope; new ideas move to follow-on. Bounded real-model evaluation and refinement, not unlimited tuning or new normative change after freeze.
>
> **Dependencies:** M16B,M16C,M16D,M16E,M16F. **Binding requirements:** D02 / S3-AC-02 / T-02 / R-02, D32 / S3-AC-32 / T-32 / R-32, D33 / S3-AC-33 / T-33 / R-33.

**Implementation checklist**

- [ ] Revisit [M1E gap routing](m1e-measurement-plan.md#gap-routing) — GAP-05/GAP-07/GAP-08: retain independent proof versus observed/reported outcomes, strict versus broader reuse and actual journey/coverage limitations; revisit any justified Developer measurement before Band 8.

- [ ] Use M1B approved rubric, model/provider/attempt/cost/latency constraints and real representative Learn/Build/Maintain equally important plus clarification/late optional publish; explicit expected artifact/test evidence.

- [ ] Run multiple opt-in attempts as justified, retain all attempts incl malformed source/scope/test failure/limit and actual changed artifacts/test commands and source citations, no screenshot-only.

- [ ] Grade each applicable dimension (intent/source/reuse/scoped action/artifact and actual test/truthful evidence/readability), model/tool/time/cost and no hidden model reasoning.

- [ ] Include missing embedding fallback, ambiguous graph, user decline, changed state/approval; deterministic regression fixtures separate from real quality.

- [ ] Refine ordinary packaged Profile/Skills/Loop/Tools within approved scope and re-run affected tests; if authored contract issue still open delay freeze or escalate after immutable release, never silently patch standard.

- [ ] Report per-case outcomes and unverified limits, owner acceptance thresholds and follow-up candidate vs genuine blocker.

- [ ] Report each Learn, Build and Maintain scenario against the M1B plan, required failure conditions and per-dimension thresholds, including actual tests/artifacts and every attempt. Stop within approved limits; authorize any refinement budget change before further real-model calls.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-02, T-32, T-33 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-02, R-32, R-33. Address blockers before completion.

- [ ] **Exit gate:** Rubric results incl negative attempts; actual artifacts/tests and limits. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M17B: Published clean-consumer and cross-surface verification

> **Scope note:** Official @agentpm Developer plus supporting artifacts, exact clean install/frozen where applicable, TUI/continuity/headless/SDK as supported, no examples source/privileged runtime required. Official normal Developer publication and clean-consumer proof, no using source checkout as released proof.
>
> **Dependencies:** M17A,M15C. **Binding requirements:** D32 / S3-AC-32 / T-32 / R-32, D33 / S3-AC-33 / T-33 / R-33, D18 / S3-AC-18 / T-18 / R-18.

**Implementation checklist**

- [ ] Confirm candidate freeze/reader gate and reviewed exact supporting packages published in dep order, ordinary official @agentpm Agent and Template identities/version, standard and signature/metadata.

- [ ] Publish via normal example tag/CLI path with Zack authorization, validate actual artefacts in Registry incl exact versions and no local-only refs/stale corpus; immutable old unchanged.

- [ ] Clean consumer without examples checkout install exact graph/frozen where applicable, config/setup scope/model/embedding/runtime/Memory discovered, no special code access.

- [ ] Run actual TUI conversation/follow-up, ordinary headless isolated and explicit resume/machine learning, Node/Python hosted claimed paths with real model appropriate budget; behavior correct and useful actual artifacts.

- [ ] Verify Learn/Build/Maintain and local delivery plus optional authorized guarded publication, degraded provider/auth/missing runtime/denial and no unexpected mutation; capture exact graph/trace/result.

- [ ] Check old package/standard/SDK/CLI support and actual versions/compatibility release min, exact source/digest/clean evidence or unverified caveat; owner signoff.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-32, T-33, T-18 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-32, R-33, R-18. Address blockers before completion.

- [ ] **Exit gate:** Fresh released artifacts and real workflow results with evidence. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

### M17C: Developer proof and onboarding release

> **Scope note:** Recorded workflows, verified current docs/handoff, normal install/launch discovery and owner/Claude/CI signoff; Stage 5-ready evidence. Developer official proof and intentional onboarding editorial; optional Explore/share enhancements only approved.
>
> **Dependencies:** M17B,M10F. **Binding requirements:** D33 / S3-AC-33 / T-33 / R-33, D34 / S3-AC-34 / T-34 / R-34, D02 / S3-AC-02 / T-02 / R-02.

**Implementation checklist**

- [ ] Record actual released Learn/Build/Maintain useful workflows, late optional publish and normal setup/time/cost, sanitized actual results and exact versions with proof SKU records; no PMF claim.

- [ ] Verify normal CLI help/install/entrypoint/current docs and Template selections, correct source version and no featured/ranked substitution; owner/Planner decide limited approved user-facing copy.

- [ ] If approved Explore zero/after results editable/manual prompt/guidance, preserve paging/filters/mobile and privacy, no autolaunch/private prompt/hidden recommendation claim, test current entrypoint. Otherwise document omission.

- [ ] If approved share after real publication, reuse existing public Card/snippet routes consistent exact/latest links, current public eligibility incl owner/warm cache, separate consent README edit; test private/denied. No auto-post.

- [ ] Claude review actual proof/claim/docs/entrypoint, existing web/CLI/SDK regressions, owner approval and consumer smoke; copy evidence source, not marketing assertion.

- [ ] Deliver Stage 5 version-linked proof, list remaining friction/limits; Band 8 release signoff.

- [ ] Record final outcome against the same approved M1B rubric, relevant Harness acceptance evidence, failed or unavailable attempts and any approved change to thresholds or claim. All three journeys retain equal acceptance weight.

- [ ] **Stage 4 coordination:** Hand S4/S5 evidence-backed entry paths, source/setup requirements, current release scope, useful no-result next steps and exact proof assets; optional Developer invocation rather than prerequisite to R1. Reuse S4 scenarios, no duplicate visual portfolio.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-33, T-34, T-02 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-33, R-34, R-02. Address blockers before completion.

- [ ] **Exit gate:** Band 8 gate with independent review, CI, owner acceptance and clean production smoke. Link scoped evidence; Zack accepts material product/contract/conditional decisions.

## Release Band 8: AgentPM Developer flagship

M16 representative candidate work is early freeze input; final public Agent waits for actual compatible dependencies, first GitHub flagship, approved evaluation and clean proof. Do not release an incomplete Developer with only one of the three core journeys.


- [ ] Revisit [M1E gap routing](m1e-measurement-plan.md#gap-routing) — GAP-05/GAP-07/GAP-08: revisit Developer entry/journey/creation measurement before exposure, with real proof distinctions and explicit accepted blind spots; no inferred intent from prompts.

- [ ] Actual ordinary install/graph/config/phase capabilities, balanced real-model evaluation and failure attempts under M1B rubric, late optional publication with fresh approval.

- [ ] Released consumer TUI/headless/SDK paths claimed, fallback and privacy/errors; owner editorial/approved entry/share scope and actual Stage 5 proof.

- [ ] Apply common release invariants: linked PRs/SHAs, actual affected CI and Claude review, explicit limitations/conditional dispositions, approved scope/compatibility and docs editorial, owner release approval, exact released versions/dependencies/readers and clean-consumer evidence after authorized release. Record implementation-ready vs release-ready vs released/blocked, and known limitations. Do not block an independent ready increment solely on another pending release.

## Closeout: Ongoing handoffs and final acceptance

Finish measurement/operational/doc handoffs and finite closeout. Approved instrumentation can be advanced into relevant bands. Ongoing opportunities do not hold Stage 3 open.

## Milestone 18: Ongoing ecosystem process, measurement and evidence

### M18A: Intentional journey instrumentation

**M18A-1 complete (2027-01-01):** [Early measurement closeout](m18a-1-measurement-closeout.md) maps the accepted S5 M16A evidence to D04 / S3-AC-04 / T-04 / R-04. The named M18A-1 item below is complete: the owner reports all scoped reviews passed and gives final acceptance of the reconciled GAP-01–03 dispositions and evidence limits. Parent M18A and its later collector/release obligations remain open. Detailed mapping, source pins, evidence reuse and future verification limits are private at `agentpm-dev/intelligence/records/2026-12-24-proof-and-flagship/m18a-1/`.

**Stage 5 M2B applied handoff (2026-12-29):** Private `agentpm-dev/intelligence/records/2026-12-26-marketing-learning/m2b/coverage-work.md` makes the existing M1E M18A-1 scope selectable: actual existing delivery/retention/coverage and bounded private aggregate interpretation before relevant Band 1A exposure, with exact shared-contract hashes and gap states in `adoption.json`. The owner retained January 2 or earlier-exposure G3 review while selecting S5 M2C next. No new events or M18A implementation/production access are authorized merely by that handoff; use the existing scoped verification/owner gates below.

**M1E planning input (2026-12-29):** Use [M1E measurement plan](m1e-measurement-plan.md) and its exact private dictionary/gap dispositions. Initial planned M18A-1 verifies existing coverage, retention/controls and minimal private aggregate interpretation before Band 1A relevant exposure; readiness/generation/Developer measurements have explicit later revisits, not automatic collection. The owner-approved G3 review is January 2, 2027 or earlier relevant exposure, with concrete scope reconfirmed after S5 M2B. At that planning checkpoint no M18A item was implemented or checked off; the current scoped reconciliation status is recorded above.

> **Scope note:** Implement justified signals from M1E in relevant bands, clear privacy/user control and differentiation of install/run/reuse; internal package cohorts; no hidden prompt, source, private content or credential collection. Implement only approved journey measurements and internal classification; can move relevant small changes into bands, no analytics platform.
>
> **Dependencies:** M1E. **Binding requirements:** D04 / S3-AC-04 / T-04 / R-04.

**Implementation checklist**

- [ ] Reopen the authoritative [M1E gap routing](m1e-measurement-plan.md#gap-routing) table (GAP-01–08) before choosing or closing a slice. Record exact gap ID, approved disposition, actual implementation/verification or explicit manual/deferred/not-collected result, responsible owner and next review trigger; carry unresolved gaps into the affected release handoff.

- [x] M18A-1: resolve or explicitly disposition GAP-01–03 (current collection coverage, retention/deletion controls and bounded private purpose/aggregate interpretation) before relevant Band 1A exposure; preserve GAP-08 limitations. **Complete for this slice; scoped reviews and owner acceptance passed.**

- [ ] Before Band 1C, revisit GAP-04 readiness as conditional M18A-2; before Band 4C, revisit GAP-04 generation as conditional M18A-3. Approve exact scope or record an explicit continued gap; installation cannot substitute for either stage.

- [ ] Revisit GAP-07 Developer/CTA measurement at the actual selected experiment or before Band 8 exposure; no prompt-derived intent or automatic new collection. GAP-05/06 continue through permissioned proof/manual Stage 5 outcomes, not output capture.

- [ ] Recheck GAP-08 for every changed collector/release: disabled/offline/failure/dropped/anonymous behavior, truthful coverage and owner-approved incremental overhead; no retrospective reconstruction.

- [ ] Use M1E approved measurement dictionary and privacy decisions, map signals to actual existing telemetry paths and stable internal package IDs/version cohorts.

- [ ] Implement explicit event triggers and dedup: successful install vs readiness vs actual terminal status, Template generation, safe Developer journey/reuse/publish where observable; no invented user intent from prompts.

- [ ] Implement private package purpose tags/storage/joins under internal scope, no APDS, public health/ranking badges or synthetic popularity.

- [ ] Verify opt-out/consent and local-only blind spots, no private payload/source/code/Tool inputs/credential leakage, retention and error behavior.

- [ ] Test deterministic events success/failure/cancel/duplicate/off/privacy, old analytics compatibility and actual reported denominator; don't collect unauthorized fields.

- [ ] Document actual coverage and limitations plus Stage 5 handoff; owner approval and no mandatory account or capture.

- [ ] Execute G3 after approved M1E/S5 M2B, advancing justified collection sub-slices into actual affected early releases (e.g. before relevant install/run/Template/Developer exposure wherever safely possible), not waiting until numbered M18 or S5 E1. Coordinate S5 M16A coverage; record accountable owner, exact target band/date, implementation evidence and review before next affected release. If event cannot be observed safely or is not justified, Zack explicitly approves the coverage gap; record unknown rather than zero, no retrospective invented data.

- [ ] Verify optional/nonblocking collection does not add a critical-path network dependency or slow local execution beyond owner-agreed measured tolerance. Exercise collection disabled, offline/unavailable and failure scenarios, with relevant baseline comparison and existing event counts unchanged unless explicitly approved. Hand only authorized minimal aggregates/events and versioned dictionary/coverage to Stage 5; no production DB dump or private payloads into public repo.

- [ ] **Stage 4 coordination:** At the already-agreed Jan 2, 2027 or earlier affected exposure G3 review, coordinate S5 M16A and S4 M1D/D06: GAP-01–03 actual coverage/retention/purpose, GAP-08 unknown and GAP-04/07 later reviews unchanged. Approve optional minimal search journey/outcome collection separately or keep local proof/not-collected; absent event is unknown, not forced abandonment, and no raw/private query or prompt.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-04 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-04. Address blockers before completion.

- [ ] **Exit gate:** Approved measurement dictionary, tested signals and no public APDS/ranking effect. Link scoped evidence; Zack accepts material product/contract/conditional decisions.


### M18B: Initial demand-informed work cycle (conditional)

> **Scope note:** Apply M1D process to qualified Stage 5 evidence if available; improve/reuse/introduce author/build as appropriate, verify and reconnect with source, track response/outcome honestly. If no qualified opportunity, record process validation with internal example, not external demand proof. Conditional qualified demand cycle, no quota or market response required; process ownership beyond Stage 3.
>
> **Dependencies:** M1D,M1C. **Binding requirements:** D03 / S3-AC-03 / T-03 / R-03, D34 / S3-AC-34 / T-34 / R-34.

**Implementation checklist**

- [ ] Review actual Stage 5 qualified source evidence and cluster if available, distinguish observed from hypothesis, source permissions and intended job/outcome.

- [ ] Use approved Markdown record and alternatives/reuse/connect/improve/build decision, smallest useful contribution, no forced first-party package. If none exists execute clearly internal proof of process.

- [ ] For selected work maintain appropriate scoped tasks/tests/compat and independent review, publication/maintenance only where useful/authorized; actual proof record and source link/permission.

- [ ] With human approval reconnect outcome to original source (Reddit/GitHub/interview etc) per norms, request evaluation not spam; record exactly response/no response/declined/failed/success and pending outcome.

- [ ] Identify targeted broader Stage 5 proof opportunity based on job/audience, no private info or fabricated evidence. Allocate ongoing owner rather than await indefinite customer reply.

- [ ] Record qualified cycle/disposition, owner review and ongoing work queued outside finite Stage 3.

- [ ] Advance this conditional exercise under the already-approved M1D/C mapping as soon as a real qualified Stage 5 engineering opportunity is approved; do not wait until closeout or require a quota. Stage 5 may also close a nonengineering opportunity with no Stage 3 work. Track feedback and private evidence with S5 M10C/related opportunity/action; ask Zack before changing scope or priority.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-03, T-34 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-03, R-34. Address blockers before completion.

- [ ] **Exit gate:** One documented process cycle/disposition and follow-up status; stage not blocked by response. Link scoped evidence; Zack accepts material product/contract/conditional decisions.


### M18C: Repeatable proof asset catalog and refresh

> **Scope note:** Maintained version-linked proof records; baseline comparison, sanitized/reproducible recordings and proof handoff; lightweight storage/script assessment, brand-format input to Stage 5. Lightweight repeatable proof asset catalog/refresh, no costly media pipeline.
>
> **Dependencies:** M1B,M10F,M17C. **Binding requirements:** D34 / S3-AC-34 / T-34 / R-34, D02 / S3-AC-02 / T-02 / R-02.

**Implementation checklist**

- [ ] Aggregate actual M1B/M10F/M17C and other band proof records, exact artifact/APDS/model versions, evidence source/time/refresh and claims/limitations, keep failure attempts.

- [ ] Design recognizable recording SKU patterns quick proof/short workflow/technical walkthrough with consistent brand feel within each, not identical content; owner/Stage 5 review audience/copy and channel later.

- [ ] Assess free tools or minimal private repo/scripts/actions for repeatable capture/metadata, do not force giant raw media into git or speculative platform.

- [ ] Create example reproducible capture or sanitized record for each useful SKU as feasible; verify version links/steps/results, no fake output or misleading edits hiding failure.

- [ ] Catalog owner and refresh trigger on release/docs/config drift; obsolete claims clearly mark and preserve evidence history.

- [ ] Deliver Stage 5 proof records/assets and limits, differentiate observed product proof from actual market response.

- [ ] **Stage 4 coordination:** Reuse actual version-linked S3 proof/SKU/refresh catalog for S4 before/after standalone/progressive scenario assets and S5 neutral learning. Distinguish illustrative, actual verified/released, founder and external use; no bogus comparative timing or security claim. S4 owns scenario selection/assets.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-34, T-02 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-34, R-02. Address blockers before completion.

- [ ] **Exit gate:** Reusable reproducible proof assets and refresh owner/trigger, actual evidence not market fit. Link scoped evidence; Zack accepts material product/contract/conditional decisions.


## Milestone 19: Editorial and Stage 4/5 handoffs

### M19A: Editorial reconciliation and Developer Knowledge refresh

> **Scope note:** Zack/Planner editorial gate per band; Codex implements approved edits, Claude reviews. Final docs/README/status/site and versioned Knowledge snapshot/current reference alignment, not a wholesale rewrite. Owner/Planner intentional editorial reconciliation and current Knowledge refresh; no wholesale rewrite/changelog dump.
>
> **Dependencies:** M17C,M18C. **Binding requirements:** D34 / S3-AC-34 / T-34 / R-34, D26 / S3-AC-26 / T-26 / R-26, D30 / S3-AC-30 / T-30 / R-30.

**Implementation checklist**

- [ ] Review all band technical docs/standard/CLI help, versioned consumer docs and README/Examples/status changes, actual published supported versions and source links; list proposed edits by goal, not change log.

- [ ] Obtain Zack/Planner editorial decisions on placement/wording/visuals/menu/entrypoint, preserve Stage 2 structure; Codex implement approved changes only, Claude reviews fact/version/eligibility/style.

- [ ] Ensure APDS canonical normative docs frozen, legacy versions accessible, public links correct, exact latest/reference release and actual prereqs/unsupported features honest.

- [ ] After actual release docs correct, build versioned docs vector/reference Knowledge from canonical intended source(s), preserve prior immutable versions; provider/build metadata and citations verified.

- [ ] Replay original/recreated explicit docs probes incl first-run and SDK load vs execute, exact standard/docs source, degraded fallback; compare old/actual quality and limits.

- [ ] Record final docs/Knowledge version/source/digests and editorial decisions/owner approval, note deferred/unverified docs cases.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-34, T-26, T-30 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-34, R-26, R-30. Address blockers before completion.

- [ ] **Exit gate:** Owner-approved final docs and exact Knowledge version/probe evidence. Link scoped evidence; Zack accepts material product/contract/conditional decisions.


### M19B: Stage 4 interoperability handoff

> **Scope note:** Semantics/fidelity/provenance/compatibility matrix, unsupported/lossy cases, portable vs adaptable/exportable, APDS version ownership and external runtime distinction; no premature adapters. Stage 4 interoperability handoff only, no new adapters or external MCP server.
>
> **Dependencies:** M6A,M9E,M17B. **Binding requirements:** D34 / S3-AC-34 / T-34 / R-34, D18 / S3-AC-18 / T-18 / R-18.

**Implementation checklist**

- [ ] Summarize actual per-owning APDS fields/version semantics and multi-version composition/validation, exact graph/source/lock/provenance and unsupported Runner/readiness distinction from normative definitions.

- [ ] Create concrete fidelity matrix portable/lossless, adaptable with loss/external service, unsupported/unsafe, e.g. local graph vs distributable, native Memory/phase/approval/contracts, external MCP origin and provider context nonportable.

- [ ] Include exact actual tests/fixtures and behavior, unresolved issues and required semantics for future import/export/migration and other APDS/Runner/registry support; no pretend lossless if runtime-specific.

- [ ] Capture candidate decisions/conditional exclusions/trust constraints/credentials/consent; actual approved Stage 4 hosted discovery/Skill and native bridge interfaces/limitations, not implement here.

- [ ] Provide bounded Stage 4 suggestions with ownership, evidence/links and open questions for Planner/Zack; Codex/Claude can use without chat.

- [ ] Consolidate prior G4/G5/G6 Stage 4 planning decisions and actual evidence, including approved earlier companion specs/work if any. M19B is the final handoff, not a prerequisite to already-approved scoped Stage 4 use; do not force waiting for M17B to begin implementation. Record actual dependencies, proof limits and remaining questions, no implicit new work.

- [ ] **Stage 4 coordination:** Link current S4 approved core/candidate IDs and R0–R6, actual native contracts with owner/dependencies and independently usable prior evidence, semantic loss and unresolved blockers. Distinguish real role (reader/bridge/export/Runner), no full S4 or 1.1 prerequisite to already qualified supported current-standard work, no dormant activation or adapter code.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-34, T-18 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-34, R-18. Address blockers before completion.

- [ ] **Exit gate:** Self-contained Stage 4 handoff with concrete test scenarios/dispositions. Link scoped evidence; Zack accepts material product/contract/conditional decisions.


### M19C: Stage 5 operational and proof handoff

> **Scope note:** Demand process format/cluster criteria/internal tags, source follow-up, analytics + privacy, proof catalog/recording SKU guidance and dependencies; document ongoing work unblocked from Stage 3. Stage 5 handoff finalizes early outputs, not implementing prospecting or automated outreach here.
>
> **Dependencies:** M1D,M1E,M18B,M18C,M19A. **Binding requirements:** D34 / S3-AC-34 / T-34 / R-34, D03 / S3-AC-03 / T-03 / R-03, D04 / S3-AC-04 / T-04 / R-04.

**Implementation checklist**

- [ ] Consolidate approved opportunity Markdown format/lifecycle and examples (including pending/no reply vs actual outcome), cluster qualification/supply alternatives, first-party quality/classification, human approvals and independent review.

- [ ] Include actual internal tag/event dictionary, coverage/privacy/no captured content and hypotheses stage5 can evaluate; evidence source and outcome follow-up/reconnection guidance.

- [ ] Link exact version proof records, reusable SKU/asset catalog, current setup constraints, claims/limits and audience/jobs where appropriate.

- [ ] Identify which work needs Stage 5 planning early, completed bands available, unblocked ongoing owner/scope and genuine dependencies; no reliance on this chat.

- [ ] Provide usable input for Stage 5 draft generation human-in-loop and marketing pathways, original source feedback vs broader distribution; no automated outreach/claims.

- [ ] Claude review actual facts, Zack owner acceptance and ongoing process independently of Stage 3 end.

- [ ] Consolidate early version-linked proof, M1D/E/M18A/M18B handoffs and decisions already exchanged at G1–G7; demonstrate usable private-to-public sanitization, actual source status and measurement unknowns, reusable capability dogfood evidence/limitations and next priority. Verify private intelligence repo/storage ownership and access for ongoing records, not public research dumps.

- [ ] **Stage 4 coordination:** Reconcile actual shared G1–G7, S5 research/coverage/billing lane and S4 scope/owner handoffs. Record proof versions, privacy/unknowns, released versus candidate, qualified next choice; no duplicate work routing, all-stage wait or automatic outreach.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-34, T-03, T-04 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-34, R-03, R-04. Address blockers before completion.

- [ ] **Exit gate:** Self-contained actionable Stage 5 handoff plus links to evidence/process docs. Link scoped evidence; Zack accepts material product/contract/conditional decisions.


## Milestone 20: Stage 3 closeout

### M20A: Final Stage 3 acceptance and release closeout

> **Scope note:** Consolidated evidence/decision/AC matrix, all committed bands/dependencies and controlled live proof, explicit nonblocking deferrals, owner signoff. No market-adoption quota; never mark unperformed tests pass. Finite Stage 3 closure, no demand quota or never-ending improvement backlog.
>
> **Dependencies:** M19A,M19B,M19C,M17B,M18A. **Binding requirements:** D35 / S3-AC-35 / T-35 / R-35, D01 / S3-AC-01 / T-01 / R-01, D18 / S3-AC-18 / T-18 / R-18, D34 / S3-AC-34 / T-34 / R-34.

**Implementation checklist**

- [ ] Inventory all 101 slice statuses and evidence links, D/S3-AC/T/R mapping, tests exact versions/commands/CI/source PR and independent review/owner signoff; explicitly unresolved and not run.

- [ ] Check each band actual release/reader/dependency order and clean consumer evidence, APDS candidate freeze approved before official publication and immutable tags/old versions intact.

- [ ] Verify actual published GitHub/Developer proof, normal graph/install/claimed surfaces, final docs/Knowledge and maintenance/measurements, Stage 4/5 handoffs and proof catalog.

- [ ] Review conditional decisions actual evidence, genuine blocker vs explicit owner-approved scope change vs nonblocking follow-up; no fabricated success or market-fit quota.

- [ ] Confirm ongoing ecosystem process responsibilities and source assessments pending allowed, operational work independent of closeout.

- [ ] Produce final Stage 2-style signoff and evidence index, Claude review findings disposition and Zack acceptance; no unapproved production promotion.

- [ ] Reconcile each of the 20 planned release opportunities (including any owner-approved subdivisions/combinations) with actual readiness, release, dependent standard/readers, smoke and blocked/deferred status. Reconcile changed D/AC/T/R and acceptance with linked change decisions; preserve the 101 parent slice IDs and any child checkpoints. Confirm no required work silently deferred for cadence or length.

**Verification and handoff**

- [ ] Run focused automated and manual checks from T-35, T-01, T-18, T-34 for this slice, including the explicit negative and integration cases above. Report actual commands, output or artifact/trace, selected source revision and unsupported/unverified coverage; do not substitute mock/preflight for actual proof.

- [ ] Record exact changed source/contract surfaces and dependencies, backwards compatibility/affected repo and migration notes (or state none), decision evidence and Claude findings per R-35, R-01, R-18, R-34. Address blockers before completion.

- [ ] **Exit gate:** Final signoff report, evidence index and finite Stage 3 closure. Link scoped evidence; Zack accepts material product/contract/conditional decisions.


## Closeout — integration and signoff gate

Complete after scoped milestones and applicable earlier gates; actual publication/production actions only with Zack approval. Candidate implementation/probe work can proceed without this public release.

- [ ] Approved internal classification and measured signals with privacy/coverage, qualified demand cycle or explicitly internal process exercise; original source feedback/pending honest.

- [ ] Reusable proof records/catalog and owner editorial final docs/Knowledge refresh with exact source/version probes, no changelog sprawl.

- [ ] Stage 4 fidelity/version/provenance/interop handoff and complete Stage 5 process/metric/proof source-follow-up handoff, ongoing owner identified.

- [ ] All committed AC/T/R and milestones evidence and Claude findings, actual published versions/standard gate and clean consumer outcome, explicit not-run/conditional/blocking vs nonblocking scope changes; Zack final acceptance.

- [ ] Record PRs, actual CI/independent Claude review, explicit limitations/conditional dispositions and Zack acceptance. For release bands record exact deployed/released versions/dependency order, appropriate reader preparation and clean consumer confirmation or blocker.
- [ ] G7: present cumulative private 3/4/5 portfolio handoff, prior early planning decisions, exact released proof/coverage and ongoing WIP/owner; explicitly ask Zack to choose next approved 3/4/5 work or post-stage learning cadence. Confirm independent S5 billing status (do not hold Stage 3 open for unrelated S5 work); no external-conversion or full Stage 4 completion gate.

