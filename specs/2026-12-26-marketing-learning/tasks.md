# Tasks

Stage 5: Category Marketing, User Learning, Early Channel Building & Atomic-Network Seeding. Companion [spec.md](spec.md) is the source of binding D01–31 / S5-AC-01–31; [test-plan.md](test-plan.md) and [review-checklist.md](review-checklist.md) define matching T-01–31 and R-01–31. This implementation plan contains **59 independently reviewable slices (M1A–M18C) across 18 milestones**. It is a comprehensive implementation planning revision following the Stage 3/Stage 2 conventions: small reviewable slices, scope notes, dependencies, integrated checks, separate release/acceptance bands. Codex implements and records evidence; Claude Code independently reviews; Zack owns decisions, permissions, cost, operating effort and releases; Planner resolves product/strategy/UI decisions with Zack. No chat access required.

## Execution rules and sequencing

- Read all linked requirements/checks and current source before each slice. Audit actual revisions, environment, release and provider capabilities. No exact file/endpoint/command assumed for new intelligence app. Keep existing repo contracts/patterns and Stage 3 IDs. Add/update docs, schema migrations, tests and clear decision records as appropriate. Split a slice further using parent ID (e.g. M5B-1), not a mega-PR; parent closes when children and integrated gate pass.
- Dependencies mean actual implementation/evidence prerequisites, not exclusively completion of earlier numbered milestones or public release of candidate product work. Independent lanes move in parallel; early operating exercises can run manually with the same structured artifacts before the app supports them, then incorporate and verify in app. Do not treat a mock or manual workaround as proof of required actual functionality. Use only approved permissions and current released product for claims; candidate work local/staging. 
- For every slice: demonstrate linked AC/T/R as applicable, relevant CI/automated positive/negative checks and meaningful manual/real evidence, specific source revision/PR or research artifact, actual cost/version/limits, explicit unverified cases; Claude reviews changes/evidence independently, fix and reverify, Zack approves material decisions/releases. Operational tasks need actual attempts appropriately authorized, honest outcomes and evidence; no required external conversions. A documented decision not to contact when inappropriate is valid; never invent successful customer participation. 
- Do not do remote mutations, automatic outreach/posts, publishing, integrations, real payments, pricing, new paid infrastructure, access to restricted sources, recording, disclosure or consent-sensitive data without specific authorization. Research mission approval is separate from opportunity action approval, implementation/review, and external action permission. Worker/agents cannot create approval. 
- Use budgets and low-cost architecture approval, no additional dedicated paid Render baseline. Protected data minimized, secrets out of model context, logs and frontends. Evidence public/private and terms handled. Respect current APDS, compatible readers, lockfile, product/auth and Stage 3 freeze. Never market unsupported capability.
- Required vs conditional: conditional scope closes with evidence, actual decision and owner disposition or reviewed implementation. Required basic capability cannot silently become conditional. Use approved Stage 4 finite core/experiments (M1–11) and dormant candidates (M12–20); qualified activation and real action authorization remain separate. Stage 5 does not implement Stage 4 product contracts. 
- Maintain implementation-ready vs release-ready vs released/operational/blocked status and next decision. Do not force a large combined release; deploy smaller usable increments after appropriate approval. When actual contracts, cost, deadline, compatibility or new evidence changes intended scope, record reason/options/affected D/AC/T/R and cross-stage gates; Zack decides, Claude checks, update all affected planning files. 
- **Dogfooding gate at each relevant implementation/operational slice:** inspect existing AgentPM supply/Stage 3 actual released or local compatible capability; consider whether ordinary Component, Skill, Knowledge, Profile, Loop, Tool, SDK, CLI or Harness helps the actual work. Record selected/not selected and rationale, comparison opportunity/constraint, follow-up; don't force new package or use unfinished runtime. D29/M17 requires actual usage, not only this assessment. 
- **Shared dependency notation:** S3 Mx refers to the current [Stage 3 tasks](../2026-12-24-proof-and-flagship/tasks.md) at the working branch/revision (reconcile with main and actual releases). S4 Mx refers to [approved Stage 4 tasks](../2026-12-31-interoperability/tasks.md); use actual core/experiment/release status and dormant activation contract. Core plan approval is not permission to start all work. Stage 5 IDs below are local to this directory; use S5 prefix in cross-stage records. 
- **Billing override:** no dependency on intelligence release or full Stage 3. Finish current authorized work; January 4, 2027 owner selection for M3A, retain provider-recommended mid-January start or earlier for lead time, provider-reported cessation March 31; verify dates/lead time and cutover buffer now. M3 is independent mandatory lane. Do not defer due to missed other bands. 
- **Operations throughout:** research/learning, positive-sum founder conversations and useful manual actions do not stop during engineering. After initial knowledge-gathering, progressively enable appropriate AgentPM-focused actions with actual evidence/proof; no automatic outreach. B/C operational exercises below establish repeatable workflows, not isolated marketing projects or gates to start talking to people. 
- **Private repository boundary from M1A:** create or verify private `agentpm-dev/intelligence` before collecting real findings. Never default to the public CLI repository for mission outputs, evidence, contact notes, strategy inputs, private handoffs, or application source. Use approved private repo artifacts and later authenticated DB records; only sanitized, explicitly approved product work/claims and synthetic fixtures may cross to public repos. Read [planning-inputs.md](planning-inputs.md).
- **Explicit owner checkpoint:** when encountering a named switch gate below or a material dependency/blocker, stop selecting new work and ask Zack which lane to pursue. Provide a concise handoff (actual results, dependencies, risks, expected next value, recommended switch/continue/parallel/defer and specific S4 core selection or candidate qualification/activation); record his choice, rationale and next checkpoint in the private decision log. Do not automatically start the next milestone just because of ordering. Already-approved independent work may continue; an unanswered checkpoint blocks new dependent work, not billing or an independently approved mission.

## Default cross-stage execution guide — parallel Stages 3, 4 and 5

This is the shared [Stage 4 execution guide](../2026-12-31-interoperability/tasks.md), aligned with [Stage 3 tasks](../2026-12-24-proof-and-flagship/tasks.md); **not a new dependency graph or fixed calendar**. Prefix cross-stage IDs S3/S4/S5; choose actual next work with Zack, not milestone-number order. Accepted M1A–D, M2A–C and A1/A2 remain closed; the records in those sections are historical, not instructions to reopen planning. The Stage 3 coordination amendment and Stage 4 plan are approved; actual work selection, dormant activation, and real actions retain their own gates. Practical next-work sequencing context: [Stage 3/4/5 sequencing companion](../stage-3-4-5-sequencing.md); **planning companion only — binding requirements, tasks, verification and review remain in each stage's four-file set**.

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

**How to execute this guide from Stage 5:**

- S3 owns native product/flagship and shared M1B–E contracts; S4 owns adoption-specific product infrastructure. S5 researches and qualifies real jobs/friction, selects smallest useful responses with Zack, and distributes verified proof and learns from outcomes. Refer to actual S4 release bands R0–R6 and exact S4 decision/milestone; M1–11 finite core and bounded experiments, M12–20 dormant. No duplicated product implementation, score-to-code automation or new task tracker.
- At each gate prompt Zack with recommendation and options, actual evidence/version/dependencies/WIP/permission/cost/deadline, next checkpoint and specific owner. Separate opportunity approval from activated candidate, implementation selection, release and external-action authorization; private decision record. Negative/no-fit/unknown may be valuable, not a completed feature. Already-approved independently scoped work continues.
- R1 public MCP + shared Skill can proceed only on actual verified public subset (S3 M2C/M11A and proposed M11B-1/D-1 plus relevant M11C public docs endpoints as applicable, not blanket removal of actual full M6D and parent gates), released auth/operating/setup-doc requirements; no need for full Developer, APDS 1.1, private or hybrid. R2/R3 and native import/bridge require actual applicable prerequisites. Additional official MCP Template implementation/publish only after S3 M10F/Band 5 done, tested, proven and owner selection; S5 research and directory existing edges can precede that.
- Treat Jan 2/G3 and Jan 4/G4 as accepted dated decision checkpoints, not retroactively completed collection or billing. Maintain independent provider deadline and current subscription/trial audit. Review at every affected release, not just E1.

## Release band overview

Two sequences: build/evidence dependencies versus deployment/operating readiness; same principle as Stage 3. Early sample and owner gates are not public product releases. Any private app band is an internal operational release; public product/action releases retain their own repo/consent gates. Goal quick usable increments every few days or roughly weekly where safe; not fixed deadline or reason to cut quality. M3 billing is hard date exception.

| Gate / band | Main scope | Value and prerequisite |
|---|---|---|
| Early enablement A1 | M1A–D | Private intelligence repo first; actual representative source access and tech-assisted data, initial research and integration questions. Start now; no wait for Stage 3. |
| Early enablement A2 | M2A–C | Shared M1A/B/C→M1D/E exchange, proof/measurement/engineering contract and combined portfolio cadence. Baseline discovery and architecture can overlap; adopt exact shared contracts before implementing adapter. |
| **Independent Billing lane P** | M3A–D | Audit, scoped migration plan, sandbox and authorized live Managed Payments cutover/monitoring. Jan 4 selection; provider-recommended mid-January start or earlier, preserve buffer; never wait for B–E. Explicit Team plan decision. |
| Band B1 | M4A–D, M5A–D | First operational thin loop: protected hosted data/API/minimal UI, approved actual bounded job, bank, separate synthesis across prior records, founder decision/action and outcome. Actual sample import and early dogfood. Real usable private deployment; not full app. Mock review before representative UI. |
| Band B2 | M6A–D | Scheduled locked-session Mac worker, leases/recovery, recurring/continuation and source/profile evolution. Host offline control plane, actual scheduled run; question queue is completed in C1. May release immediate queue/search before deeper UX. |
| Band C1 | M7A–C, M8A–C | Living entity/evidence/relationship review, direct search/ask and briefing/opportunity/action management with configurable WIP/feedback. Layer onto B without replacing foundation; run founder UI revisit. |
| Band C2 | M9A–B, M10A–C | Repeatable interview and demand/supply operations with actual research/attempt, Stage 3 engineering work record and outcome. Can exercise manually much earlier. |
| Band D1 | M11A–D | Creator enablement, selective Founding Publishers, cross-community candidate networks, small Discord/challenge operations. Conditional external formats; meaningful attempts, no participant quotas. |
| Band D2 | M12A–C, M13A–B | Organizational/FDE and ecosystem relationships, adoption blockers, scoped pilots, actual active S4 scope/candidate disposition where justified. Knowledge-gathering begins at A1. |
| Band D3 | M14A–D, M15A–B | Category insights, version-linked proof, channel participation and mini-campaigns, agent-mediated research & actual current-product workflow. Use available earlier Stage 3 band evidence; don't wait for flagship. |
| Band E1 | M16A–D | Measurement collection (M16A advance immediately after M2B / G3; Jan 2 or earlier affected exposure, exact coverage/target band), safe internal intelligence, qualified zeroes/graph analysis, hypotheses/experiments/learning and portfolio handoff. Initial event collection starts early, not after marketing. |
| Band E2 | M17A–C | Actual AgentPM dogfood comparison and iteration/release disposition (M17A starts at B1 or earlier, not late-only). Refine integration and quality; actual use/fallbacks. |
| Closeout F | M18A–C | Integrated verification, operational acceptance and durable continued ownership. Billing complete independently; no wait for unrealized business result or full Stage 3/4. |

**Common band gate checklist (apply separately to each applicable band, including independent billing):**
- [ ] Confirm exact changed source/repos/versions/configs, approved decisions and scope, actual applicable D/AC/T/R, tests/manual verification, evidence kind (fixture/local/staging/real provider/production/external), independent Claude review and follow-ups. Resolve blockers, or owner explicitly decides allowed conditional disposition. 
- [ ] Verify change's own permission/security/data migration compatibility, actual dependency versions and release readiness, no unsupported claims, no secret/private disclosure. Deployment/release/external action approval as appropriate. Validate actual intended workflow on authorized environment. 
- [ ] Show incremental value in daily research/decision or operating exercise (where applicable), known limitations/blocked/unknown, actual cost/capacity, dogfooding assessment/next. Summarize real evidence, not merely number of hits. 
- [ ] Produce portable handoff with IDs/links, relevant Stage 3/4 dependency/inventory/proof/measurement/outcome and next owner decision. Update plan when actual findings warrant; Zack determines next band or separate scope, including real S4 selection/activation and billing. 
- [ ] Verify billing deadline status at every gate until cutover; progress elsewhere cannot block required migration.


## Milestone 1: Early evidence and technology-assisted Flintstoning

Begin immediately; raw research and manual artifacts are part of real operations, not mock datasets. Do not wait for app implementation.

### M1A: Source, program and current-product baseline

> **Scope note:** Review source docs/checkpoint, actual Stage 3 current plan and marketed/shipped capabilities; baseline useful problem/jobs, existing sources, privacy, and cost. No broad repo implementation or promised feature.
>
> **Dependencies:** —. **Binding requirements:** D01 / S5-AC-01 / T-01 / R-01, D02 / S5-AC-02 / T-02 / R-02, D04 / S5-AC-04 / T-04 / R-04, D06 / S5-AC-06 / T-06 / R-06, D30 / S5-AC-30 / T-30 / R-30.

**Implementation checklist**

- [x] Review the current Stage Breakdown, Marketing Research & Interview Framework/Network Development Strategy/positioning, final Stage 5 checkpoint, proposed 3↔5 sequencing, actual four Stage 3 planning files and source commit/release evidence; identify changed assumptions/actual product gaps.

- [x] Confirm initial audience hypotheses (experienced builders, creators/consumers, organizations/FDE, independent ecosystem builders), alternatives including existing successful solutions/on-demand generation, what we can currently honestly explain/demo.

- [x] **Create or verify `agentpm-dev/intelligence` as a private GitHub repository before M1B.** Verify actual org/private visibility, Zack and approved Codex/Claude access, branch/worktree/remote and collaborator/CI permissions; no public forks, public CI artifacts, public issues or accidental public remote. If creation/access needs Zack, stop and ask him; no real research output in cli while blocked. Initialize private README/AGENTS.md with data classification/storage rules, secret exclusion, retention and safe public handoff rules; establish a private workspace for approved research and decision files. Do not commit tokens, unrestricted personal transcripts, or raw data whose retention/deletion cannot be honored merely because repo is private.

- [x] Establish a private source/input index and owner-approved copies or authorized pointers per [planning-inputs.md](planning-inputs.md); record actual revision/hash and access to each source. Use stable IDs and private paths for missions, findings, decisions, and handoffs. Later M4B extends this same repo with application source; no parallel public intelligence project.

- [x] Build seed source catalog: candidate platform/account/community/segment, purpose/domain affinities, source-only/channel-only/both, hypothesized utility, accessible public/authorized account/API data, current access mechanism and credential reference only, quota/rate/terms/cost/visibility, depth/freshness/limits, priority and fallback. Include GitHub; Reddit's permitted APIs and relevant subreddits; Zack's and AgentPM's own socials (e.g. X/Bluesky; approved read-only account context and public conversations where relevant); specialist forums/blogs/MCP directories, agency/company sites/jobs, and authorized internal AgentPM records. Not all are mandatory or equally useful; no automatic DMs, account access, scraping or requests for all tokens.

- [x] Establish a mission × source-family coverage matrix for the initial sample: which actual signals each source can reveal and what is missing. Test representative real read-only access using approved APIs/CLI/MCP or current research tooling, not just enumerate URLs; record successful/blocked/limited probes and safe substitutions. Ask Zack for necessary specific new credentials/access when justified, with cost/terms and alternatives; keep credentials out of artifacts/model context. Do not treat denied access as zero evidence or silently label a single-source sample representative.

- [x] Prepare initial privacy/retention and evidence access/consent constraints; set approved research spend, profile choices and target questions with Zack.

- [x] Check billing announcement/lead-time and current owner-reported zero subscribers; record schedule risk and date to start M3A. Flag if no buffer.

- [x] Record actual initial state and source links; coordinate Stage 3 M1A baseline as it becomes available; no need to wait for completed M1B/C for early exploratory research.

- [x] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [x] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [x] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [x] **Exit gate:** Private repo/access verified, input index, actual source access/coverage plan and approved first research scope; actual billing lane schedule highlighted. G1 owner prompt before next selection.

### M1B: Representative research missions and structured evidence sample

> **Scope note:** Real technology-assisted research now, using allowed Codex/Claude or suitable Tools; provisional Markdown/JSON with provenance. Not autonomous broad scanning or marketing outreach.
>
> **Dependencies:** M1A (approved scopes); may run alongside M1C/S3 M1A. **Binding requirements:** D02 / S5-AC-02 / T-02 / R-02, D05 / S5-AC-05 / T-05 / R-05, D06 / S5-AC-06 / T-06 / R-06, D07 / S5-AC-07 / T-07 / R-07, D09 / S5-AC-09 / T-09 / R-09, D11 / S5-AC-11 / T-11 / R-11.

**Implementation checklist**

- [x] Draft specific hypothesis-driven, exploratory and follow-up objectives; include workflow/alternative behavior, demand and existing/latent supply, organizational or ecosystem/relationships, adjacent discovery. Select permitted scope, sources/depth/time/cost, query earlier records; Zack approves.

- [x] Execute bounded real missions, not simply hypothetical examples or manually ask Zack to traverse sites. Capture source locator/time/retrieved, claim/context vs inference, candidate entities/aliases and relationships, contrary evidence, limitations; distinguish no access and no result.

- [x] Investigate beyond own words, including generation-on-demand showcase, actual repeated work/alternative success and across-platform evidence. One mission may produce only useful evidence. Preserve independent observations.

- [x] Use prior sample record in a later research/synthesis effort; try a genuine match or record why evidence insufficient/current relevance unclear. Include evidence-only/inconclusive example; propose justified follow-up missions.

- [x] Have agent(s) report what source access, retrieval, structured fields/config and tool improvements would make research better; record actual invocation/profile/data constraints/usage and selected comparison if useful.

- [x] Independently review material source claims, privacy, scope and evidence quality; identify any incorrect/duplicate claims and correction. Store vetted provisional artifacts, schema-version and stable IDs suitable for later import.

- [x] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [x] Run actual representative missions across material source families in the approved M1A matrix—not four differently worded GitHub-only missions. Use Reddit API and owned-social/public-social context where relevant, available and specifically authorized, together with technical, company/community and internal sources as appropriate. Follow permissible cross-source links and seek independent corroboration. If a material source is unavailable/limited, report the gap, actual attempted access, permitted substitute or decision to defer with Zack; do not imply inaccessible evidence was searched.

- [x] Keep all vetted early findings, structured observations, cross-mission synthesis, proposals, outcome and reviewer notes in the verified private intelligence workspace/repo, using stable IDs and data minimization. Do not put real sample records into public CLI tests, issues, commits, PRs or CI output. Use sanitized engineering handoff or synthetic fixtures only after approval.

**Verification and handoff**

- [x] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [x] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [x] **Exit gate:** Actual attributable sample and reviewed findings/unknowns, not hit-count quota, with implementation feedback.

### M1C: First qualification and humane early operation

> **Scope note:** Refine real samples toward opportunities and founder participation before app; early knowledge gathering and product feedback, not full playbook UI.
>
> **Dependencies:** M1B sample (can begin as individual samples arrive); S3 M1A/B/C when available. **Binding requirements:** D02 / S5-AC-02 / T-02 / R-02, D11 / S5-AC-11 / T-11 / R-11, D16 / S5-AC-16 / T-16 / R-16, D17 / S5-AC-17 / T-17 / R-17, D21 / S5-AC-21 / T-21 / R-21, D22 / S5-AC-22 / T-22 / R-22, D24 / S5-AC-24 / T-24 / R-24.

**Post-Stage-3 follow-up (2026-12-28):** The owner-requested targeted qualification refresh is prepared against accepted Stage 3 M1A–C. Findings, verification and decisions remain in private `agentpm-dev/intelligence/records/2026-12-26-marketing-learning/m1c/refresh-2026-12-28/`. Original M1C remains accepted; separate refresh review/owner disposition are pending. This does not complete or start M1D/M2A or Stage 3 M1D/E.

**Implementation checklist**

- [x] Classify meaningful findings across all domains (multi-label), distinct evidence/entity/hypothesis/opportunity; preserve nonqualifiers, alternate solutions and gaps. Note selected opportunity and reason not to act on others.

- [x] Draft qualified consumer jobs and possible demand/supply clusters from actual sample, candidate creator/interview/relationship/organization/ecosystem and product opportunities; verify recency and alternatives with actual Stage 3 inventory when available.

- [x] Propose initial role-specific interview prep and low-risk helpful conversation(s) using actual context, not AgentPM pitch; Zack approves whether/how to act and proper contact permissions. Record attempts or reason not suitable, actual responses/unknown.

- [x] Identify possible known channels/source differences and specific relevant segments, initial candidate mini-challenges/pilots/affinity if justified; not commit launch.

- [x] Record concrete research questions and measurement gaps (observed and unknown), opportunities that can be addressed today vs actual product/interop/adoption blockers. Handoff to M2 and S3 M1D/E; continue research while shared contracts drafted.

- [x] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [x] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [x] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [x] **Exit gate:** Vetted qualifying/nonqualifying records, initial useful activity/decision, actual handoff questions for shared contracts.

### M1D: Sample review, operational UX input and design checkpoint preparation

> **Scope note:** Translate observed friction and founder needs into initial schema/workflow; preliminary mocks are discussed later before representative UI, not frozen design.
>
> **Dependencies:** M1B,M1C initial results. **Binding requirements:** D02 / S5-AC-02 / T-02 / R-02, D03 / S5-AC-03 / T-03 / R-03, D05 / S5-AC-05 / T-05 / R-05, D15 / S5-AC-15 / T-15 / R-15, D29 / S5-AC-29 / T-29 / R-29.

**Preparation (2026-12-28):** Private `agentpm-dev/intelligence/records/2026-12-26-marketing-learning/m1d/README.md` contains the owner/Planner packet, actual-sample review, provisional logical bank/import requirements, unchanged synthetic mock review, source coverage and dogfood assessment. The owner selected a short briefing with decisions first and evidence on demand, and requested Planner feedback. Six retained real cases and three labeled synthetic workflow examples are indexed against frozen inputs. Stage 3 M1D is accepted; M1E remains open. The owner-supplied Planner handoff is incorporated: six planning directions agreed, M7C question ownership corrected, B1 genuine subsequent use/outcome retrieval preserved and explicit Stage 4 planning prompts prepared for existing G gates. Claude review passed with no findings and Zack gave final M1D acceptance; next-lane instruction remains separate; M4A still owns final implementation design and budget. The owner confirmed January 4: finish work already underway then, followed by billing as the next workstream. No UI/app, new mission, source expansion or external action is implemented.

**Implementation checklist**

- [x] Review actual sample with Zack and Planner: useful vs noise, decision load, need for entity merge/drilldown, questions, source review, missing context and long-running missions.

- [x] Map provisional fields into logical bank contracts and record import needs, duplicates/aliases/times/access; identify minimal first real loop and defer rich pages/playbooks until evidence supports.

- [x] Prepare examples of owner decisions, recurring/partial execution, action/outcome and bank question; use synthetic examples only clearly labeled when not available from real permissioned data.

- [x] Bring preliminary workflow and HTML mock(s) from planning package, real sample and limitations to M4A design gate; record top changes, uncertainty and first cost/quality limits. Do not lock visual layout or require all features in B1.

- [x] Identify earliest actual AgentPM reusable capability candidate and compare how manual agents performed; link potential product blocker to portfolio.

- [x] Explicit Zack check: initial Stage 3/5 footing, billing start readiness and possible Stage 4 planning based on sample; do not defer hard billing date.

- [x] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [x] Review mission × source coverage, actual access costs/limits, missing source families and required connector/profile/config capabilities. Carry demonstrated needs into M4A/M6D, distinguish a prototype access method from a supported adapter, and record disposition of gaps.

**Verification and handoff**

- [x] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [x] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [x] **Exit gate:** Reviewed sample/workflow requirements and owner choices to M4A/M2; research continues.

## Early Enablement A1: Real research and private evidence

M1A–D; operational enablement, not a public release.

**Complete (2026-12-28):** M1A–D are reviewed and accepted. Private band evidence and common-gate dispositions are consolidated in `agentpm-dev/intelligence/records/2026-12-26-marketing-learning/a1-band-closeout.md`. The owner selected S5 M2A next. January 4 remains the billing priority checkpoint: finish work already underway then, followed by billing next. Accepted source gaps and later implementation gates remain explicit; no M2A work or public release is claimed by this closeout.

- [x] Verify private intelligence repository visibility, approved access, output routing and source-input index before actual sample; inspect representative actual source access, including documented unknowns and approved substitutions.

- [x] Review multiple real bounded sample missions, independent provenance/counterevidence, qualified/nonqualified cases and early founder-safe learning; record actual implementation feedback.

- [x] G1/G2: ask Zack whether to continue sample research, hand cases to S3 M1D/E, or parallelize; confirm early billing schedule.

- [x] Apply the common band gate checklist above; link actual evidence and Claude review, record Zack’s next-work decision and any independent approved work continuing. Verify billing status until cutover.

## Milestone 2: Shared Stage 3 foundations and evidence-responsive portfolio

A small exchange, not lockstep. Align exact current Stage 3 M1B/C/D/E outcomes before handoff adapter/measurement collection; Stage 3 M1F/G and other independent work continue.

### M2A: Product baseline, proof and inventory exchange

> **Scope note:** Receive actual Stage 3 M1A/B/C artifacts; refine demand cases, proof use and evidence classification, no invented published versions.
>
> **Dependencies:** M1B/C; S3 M1A–C (each as ready). **Binding requirements:** D01 / S5-AC-01 / T-01 / R-01, D02 / S5-AC-02 / T-02 / R-02, D17 / S5-AC-17 / T-17 / R-17, D23 / S5-AC-23 / T-23 / R-23, D26 / S5-AC-26 / T-26 / R-26.

**Implementation checklist**

- [x] Receive released versions/current limits, proof/evaluation convention, concrete cost/privacy/rubric, inventory and namespace/quality/maintenance policies.

- [x] Re-evaluate sample qualified jobs/supply, actual package and alternatives, installed/declared vs verified readiness/use, concrete work needed. Reconcile source/date/confidence and evidence against actual proof format.

- [x] Map sample opportunity/work/outcome to actual shared M1D draft; hand Stage 3 meaningful nonqualifying and qualifying case incl pure connection and non-engineering. Note Stage 5 parent opportunity ID distinct from engineering work item.

- [x] Send prioritized event/coverage needs, cohort/actor/privacy limitations and actual evidence questions to M1E. Identify what existing telemetry suffices, collect minimally justified early gaps.

- [x] Return candidate proof links/constraints and handoff timing to Stage 3; confirm owner-reviewed M1B proof limits and actual claims.

- [x] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [x] Explicit G2 handoff: before selecting next work prompt Zack about revisiting S3 M1D/E using sample cases and coverage questions; record decision and planned return to S5 M2B/C.

**Verification and handoff**

- [x] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [x] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [x] **Exit gate:** Actual shared baseline/inventory/proof references with sample revision and design feedback; no duplicated formats.

**Complete (2026-12-29):** Private `agentpm-dev/intelligence/records/2026-12-26-marketing-learning/m2a/README.md` indexes the exact baseline/proof/inventory exchange, twelve selected released-package references, three jobs, seven unchanged candidate dispositions, accepted S3-WORK-1 routing and six prioritized source-audited measurement questions. Original accepted records and the separately pending refresh remain unchanged. Zack approved the packet and G2 recommendation: S3 M1E next, then S5 M2B/C; S3 M1D needs no amendment from this sample. No next milestone, instrumentation, external action, new mission or package/model evaluation starts here. January 4 retains finish-current-work-then-billing priority. Local checks are recorded in the private verification handoff. Claude review passed with no findings and Zack gave final milestone sign-off; all M2A items and its exit gate are complete. S3 M1E remains selected but unstarted.

### M2B: M1D/M1E contract approval and early instrumentation planning

> **Scope note:** Approve shared engineering work-record and event dictionary mapping; allow actual Stage 3 measurement implementation to move earlier where justified.
>
> **Dependencies:** M2A; S3 M1D/M1E accepted format/dictionary (parallel output). **Binding requirements:** D01 / S5-AC-01 / T-01 / R-01, D13 / S5-AC-13 / T-13 / R-13, D26 / S5-AC-26 / T-26 / R-26, D27 / S5-AC-27 / T-27 / R-27.

**Implementation checklist**

- [x] Revisit [S3 M1E gap routing](../2026-12-24-proof-and-flagship/m1e-measurement-plan.md#gap-routing) — GAP-01–08: adopt the exact table/dictionary, confirm each disposition and owner/revisit, and carry current coverage/retention decisions into G3/M16A. Do not enable collection merely by approving the dictionary.

- [x] Receive actual M1D Markdown schema/example lifecycle, review/publish/maintenance and outcome; map broad Stage 5 decisions to one or more approved actions incl engineering, preserve non-engineering. Determine safe redacted interchange and exact stable link/version.

- [x] Receive approved M1E internal purpose/cohort tags, event sources, triggers/dedup/denominator, consent/retention/unknown and coverage. Review Stage 5 measurement questions incl HVA/Magic Moments, isolated network/first-party vs independent, actual zero vs blind spot.

- [x] Identify concrete minimal missing signals, source repo/contract affected, earliest band needed and existing telemetry pattern; schedule justified S3 M18A slices before relevant public exposure where safe. Do not require new local critical-path network calls, raw content collection or new public fields.

- [x] Agree authorized internal export/API vs aggregate/manual artifact approach; no wholesale production DB access. Preserve event dictionary version/visibility/audit links and coverage boundary.

- [x] Walk actual sample (or labeled internal process case) through M1D mapping; document handoff and authorization boundaries. Review with Zack and Claude including independent future engineering review.

- [x] **G3 / advance M16A now**, not at E1: select relevant S3 M18A slices or smallest appropriate sub-slices, actual target band before exposure, owner, real calendar due/review date approved by Zack and coverage/explicit blind spots. Review at every affected gate until implemented or explicitly deferred; missing observations cannot be retroactively collected. Verify billing/date risk and whether Stage 3 sequencing amendment is needed.

- [x] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [x] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [x] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [x] **Exit gate:** Owner accepted shared formats/event plan and explicit early instrument tasks (not claimed implementation).


**Complete (2026-12-29):** Private `agentpm-dev/intelligence/records/2026-12-26-marketing-learning/m2b/README.md` receives exact final accepted S3-WORK-1 and S3-MEASURE-1/S3-PURPOSE-1 v1 revision 2, applies three actual retained/internal walkthroughs, preserves seven routes and all eight canonical gap dispositions, and prepares a selectable early coverage work handoff. The owner approved the applied mapping/private-artifact approach and selected S5 M2C next, retaining January 2 or earlier-exposure G3 review and the separate January 4 billing rule. No new dictionary, data-export API, production access, new mission, contact, package trial or platform/telemetry implementation. S5 M16A planning is advanced through a concrete scoped handoff; M16A/M18A implementation remains unstarted. Local verification is recorded privately. Claude review passed with no findings and Zack gave final M2B acceptance; all eleven items and its exit gate are complete. S5 M2C and future collection work remain unstarted.

### M2C: Combined portfolio/gates and reconciliation handoff

> **Scope note:** Explicit transferable planner/Codex workflow and Stage 4 review before work or priority change; preserve all existing Stage 3 IDs/work and freeze.
>
> **Dependencies:** M1C,D; M2A/B as available. **Binding requirements:** D01 / S5-AC-01 / T-01 / R-01, D21 / S5-AC-21 / T-21 / R-21, D22 / S5-AC-22 / T-22 / R-22, D25 / S5-AC-25 / T-25 / R-25, D28 / S5-AC-28 / T-28 / R-28, D29 / S5-AC-29 / T-29 / R-29, D30 / S5-AC-30 / T-30 / R-30.

**Implementation checklist**

- [x] Revisit [S3 M1E gap routing](../2026-12-24-proof-and-flagship/m1e-measurement-plan.md#gap-routing) — GAP-01–08: carry unresolved work, manual alternatives, accepted blind spots, accountable owners and dated/triggered revisits into the actual portfolio handoff; GAP-06 outcomes and GAP-07 selected experiments stay visible.

- [x] Produce actual combined backlog/handoff format: hard obligations, prerequisite/committed scope, qualified/blocked, exploratory; current verified source/band/release status, evidence/decision links, dependencies/impact, WIP, next choice, risk/proof and deadline. Identify owner/review cadence.

- [x] Reconcile Stage 3 early M1A–E gates and planned advance M18A/B with actual Stage 5 artifacts. Verify the separately planned Stage 3 amendment against G1–G7; where not yet made, prepare targeted counterpart prompts/edits to the Stage 3 four-file set preserving 101 slices, existing work and APDS freeze; confirm Zack approval before merging repository edits.

- [x] Specify nonblocking gates after Stage 3 Band 1C or earlier concrete opportunity, M1G/pre-M6A/M7/freeze (counter candidate evidence), Band 2C, actual M2C+relevant M11A–D auth/API, Bands 4A/4B/4C/5, subsequent proofs. Ask Zack explicitly whether to start Stage 4 planning/approve narrow spec, accelerate a Stage 3 slice, remain with 3/5 or defer; record rationale and next review.

- [x] Prepare a tracked **Stage 4 planning handoff document for Zack and ChatGPT/Planner**, stored privately at `agentpm-dev/intelligence/records/2026-12-26-marketing-learning/m2c/stage-4-planning-handoff.md`. Consolidate candidate early Stage 4 public then authorized discovery MCP, Skills/easy setup, hybrid FTS+pgvector relevance, independent consumption/mobility/handoff, import/bridge and interop. Include actual evidence/current capabilities, remaining questions, options/tradeoffs and linked source plans so ChatGPT can use it without this conversation; distinguish actual dependencies vs preferred order, APDS 1.0/local candidate vs official 1.1 after freeze. Expect the planning conversation around or after **S3 M1G and S5 M2C**, revisiting with Zack as those outputs become available; retain the option to plan earlier if concrete evidence warrants it. Creating the handoff does not approve Stage 4 scope or start its implementation.

- [x] Define urgent Adoption Blocker fast-track mechanism (one evidence-qualified valuable adoption can warrant action) and decision/authorization, not abandon existing committed work. Coordinate billing hard lane across portfolio.

- [x] Run first review with generated handoff, Zack decisions/next options/risks, review frequency adjustable (weekly/biweekly plus events); record no dependency on model conversation memory.

- [x] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [x] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [x] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [x] **Exit gate:** Documented cross-stage handoff and explicit Zack gate; actual Stage 3 reconciliation separately approved, no loss of prior work.

**Complete (2026-12-29):** The private `agentpm-dev/intelligence/records/2026-12-26-marketing-learning/m2c/README.md` indexes the combined portfolio, all eight retained gap dispositions, exact accepted contract references and `stage-4-planning-handoff.md` for Zack/ChatGPT. Zack approved S3 M1F then M1G, updating the same handoff with actual findings, retained January 2 or earlier-exposure coverage and January 4 finish-current-work-then-billing rules, and selected weekly/event-driven reviews. The existing Stage 3 four-file amendment is already aligned; Zack approved no further amendment. All 101 slices and freeze/readers gates remain intact. No new mission, contact, paid execution, platform/telemetry or Stage 4 implementation. Builder checks are recorded privately; Zack reported Claude review passed and gave final M2C acceptance. All eleven items and the exit gate are complete. No next milestone started.

## Early Enablement A2: Shared foundations and portfolio handoff

M2A–C; Stage 3 and Stage 5 use the same approved contracts.

- [x] Link actual S3 M1A–E outputs and demonstrate sample interchange, private-safe engineering record, shared proof/inventory and event dictionary; record deferred dependency if any.

- [x] G3: advance M16A as soon as M2B accepted; Zack approves actual dated collection/coverage checkpoint, earliest affected band and S3 M18A scope or blind spot. Review relevant S3 M18B work.

- [x] Zack explicitly decides next 3/5 work and whether to start bounded Stage 4 planning from evidence.

- [x] Apply the common band gate checklist above; link actual evidence and Claude review, record Zack’s next-work decision and any independent approved work continuing. Verify billing status until cutover.

**Complete (2026-12-29):** Accepted M2A–C satisfy all four A2 handoff gates; private `agentpm-dev/intelligence/records/2026-12-26-marketing-learning/a2-band-closeout.md` records the source/contract exchange, applicable common band checks, Claude/owner acceptance and explicit next-work decisions. No additional A2 implementation remains. Actual M16A/M18A coverage verification remains due at January 2 or earlier relevant exposure, before affected Band 1A; January 4 still means finish work underway, then S5 M3A billing next. S3 M1F then M1G remains the selected direction, updating the same Stage 4 handoff before Planner discussion; no next milestone or Stage 4 implementation started.

## Milestone 3: Mandatory Managed Payments migration — independent early lane

Finish currently authorized work; January 4, 2027 owner selection. Provider recommends starting by mid-January; earlier if actual lead time requires. Finish safely before March 31, 2027 with buffer. No dependency on the app. Verify current provider documentation and actual account/subscriptions; price decision distinct.

### M3A: Billing current-source, timeline and technical migration spec

> **Scope note:** Investigate and scope actual integration, Stripe Managed Payments eligibility and toolkit; no live actions. Produce companion technical four-file plan with affected repos.
>
> **Dependencies:** M1A initial baseline; independent, do not wait for M2 or app. **Binding requirements:** D01 / S5-AC-01 / T-01 / R-01, D30 / S5-AC-30 / T-30 / R-30.

**Implementation checklist**

- [ ] Verify current official provider docs and account eligibility/countries/MoR/payment methods, actual lead time/cutoff, promotional Managed Payments and standard processing fee terms, migration steps and actual security constraints with owner.

- [ ] Audit registry/web/auth/billing repos and actual environment paths, product/discount/price/checkout links, actual customer/entitlement/subscription/trial state (historical zero report; recheck now), callbacks/webhooks, persistent mapping/IDs, admin/receipt/support/license/download workflow if any.

- [ ] Identify safe sandbox and test accounts, exact product/access contracts and event lifecycle, duplicate/out of order/failed payment/cancel/refund/renewal, current Team/Pro/free handling, customer notices/migration and PayPal caveat if actually relevant.

- [ ] Prepare companion spec/tasks/test-plan/review-checklist for actual multi-repo/security changes (including migration/rollback/forward contingency), date checkpoints, affected revisions/releases, owners, authorization/test plan; risk escalation and reserve buffer.

- [ ] Discuss with Zack timeline and any capacity tradeoff, record binding deadline even if stage 5 other bands slip. Verify no claim current fees or no subscriptions without actual evidence.

- [ ] Record provider support/limitations for potential future subscription + usage-based paid hosting and Team eligibility/lapse (S4 M12/M19/M20) as selection awareness only. Do not add metering, shared entitlement or hosting implementation, delay migration or assume historical zero subscriptions/trials; preserve Jan 4 selection and provider lead-time buffer.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Owner approves documented Managed Payments (not generic Stripe) scope, calendar, risk and sandbox plan.

### M3B: Owner Team plan and seat semantics decision

> **Scope note:** Evaluate the example $19 base with ~3 included + $7 additional; not an approved price, do not sacrifice deadline.
>
> **Dependencies:** M3A. **Binding requirements:** D30 / S5-AC-30 / T-30 / R-30.

**Implementation checklist**

- [ ] Audit actual Team plan price/interval/currency, existing memberships/owner, invite/pending/disabled/removal and org access, marginal cost considerations and current entitlements. Determine where actual account/billing/quantity enforced.

- [ ] Compare preserving current flat plan for migration vs bounded base+seat candidate, including Stripe Managed Payments actual quantity/subscription/checkout support, updates/proration/cancel, existing account/customer treatment and pricing/docs changes.

- [ ] Present options plus effort/security/regression/calendar, exact rate/interval/free included/extra seats and membership quantity rules, grace/overage/removal/expiry and permissions. Zack approves exact semantics and whether bundled or separately scoped follow-up, record no live change now.

- [ ] If proposed pricing adds excessive risk or time, preserve approved existing pricing/entitlement behavior for migration and create separate approved opportunity/companion spec. Don't redesign Pro/free or enterprise billing.

- [ ] Update M3A companion contract, verification, UI/entitlement docs scope as applicable and independent review.

- [ ] Evaluate whether current/planned billing status can serve as a reliable future active paid Team eligibility source for S4 M12 both ends and prospective paid hosting economics. No pricing/seat/entitlement changes beyond exact separate owner decision; no implementation of sharing or usage billing in M3.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Explicit founder decision on migration vs pricing with exact approved contract if changed; billing deadline retained.

### M3C: Sandbox integration, security and end-to-end validation

> **Scope note:** Implement accepted companion spec in actual branches/environments; test real sandbox flow and failure/entitlement events, no production cutover yet.
>
> **Dependencies:** M3A,M3B. **Binding requirements:** D04 / S5-AC-04 / T-04 / R-04, D30 / S5-AC-30 / T-30 / R-30.

**Implementation checklist**

- [ ] Use supported provider toolkit to copy/map products, discounts and links to sandbox where applicable; implement actual web/registry auth, checkout/customer mapping and webhook processing with server-side signature validation, least privilege, dedup/version/order/replay and failure handling.

- [ ] Preserve current unaffected free/Pro/Team access; validate plan/quantity/invite/remove/proration only if approved, capture old/new coexistence/rollback and prevent privilege escalation, double charges and stale entitlements.

- [ ] Run deterministic positive/negative suites and actual authorized Managed Payments sandbox checkout/fulfillment, renew/cancel/failed/refund/out-of-order/replay as supported; record provider behavior/unsupported checks. No real charge or live secrets.

- [ ] Verify customer/subscription mapping and 14-day notice/PayPal implications if actually present, support/communication runbook, old vs new paths and cutover conditions.

- [ ] Independent Claude review code, migration, auth/entitlement integrity, exact environment and version, test outputs; address blockers and Zack authorizes cutover checklist/contingency.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual sandbox evidence and reviewed live readiness, approved operational window.

### M3D: Authorized live cutover, continuity and monitoring

> **Scope note:** Mandatory actual live transition before cutoff; no assumption zero subscribers forever. Team pricing only if approved/tested; no invented payment.
>
> **Dependencies:** M3C; explicit Zack live action approval. **Binding requirements:** D01 / S5-AC-01 / T-01 / R-01, D30 / S5-AC-30 / T-30 / R-30, D31 / S5-AC-31 / T-31 / R-31.

**Implementation checklist**

- [ ] Recheck actual existing customers/subs, new activity, synced products/price/links and permissions; if subscriptions exist use actual toolkit-supported steps and notices, handle nonmigratable payment methods with owner-approved plan.

- [ ] Execute reviewed live cutover only with authority; configure secure live mappings/webhooks, replace checkout links, stop/retire old processing in correct sequence, ensure entitlement and customer continuity; controlled live verification only authorized (no fabricated transaction).

- [ ] Validate actual production config/status/version, checkout and entitlement signal, failures/old events and support; monitor and reconcile for agreed period, rollback/forward contingency incl old service cutoff, no double charge or duplicate entitlement.

- [ ] Update verified pricing/docs/links/support and release notes exactly; record sandbox vs production verification, unobserved customer renewal where zero subscribers, actual end date and residual risks.

- [ ] Send combined portfolio handoff, confirm bill processing continuity before deadline and owner acceptance; raise blocker immediately if schedule at risk, not wait for M18.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Mandatory billing continuity verified and reviewed, evidence and operating owner; price change actual only if approved.

## Release Band P: Independent billing continuity

M3A–D; hard-date exception, never wait for other bands.

- [ ] Verify current provider dates/lead time, actual Stripe Managed Payments migration and approved Team plan decision; track timeline and escalation.

- [ ] Verify sandbox and authorized live checkout, entitlements/webhook/rollback or forward recovery, continuity monitoring and approved customer communications if applicable; confirm actual legacy subscription status.

- [ ] Zack confirms live cutover and ongoing owner; other lanes need not wait until P is done.

- [ ] Apply the common band gate checklist above; link actual evidence and Claude review, record Zack’s next-work decision and any independent approved work continuing. Verify billing status until cutover.

## Milestone 4: Private control-plane architecture and UX decision

Architecture discovery can overlap early sample. Confirm design before representative UI (static responsive frontend + thin serverless API + hosted standard Postgres; Mac worker outbound).

### M4A: Stack, cost, workflow and Zack/Planner mock review

> **Scope note:** Material design checkpoint, not frozen layout. Select secure low-cost stack and actual MVP UI after sample; revisit actual workflow after B1.
>
> **Dependencies:** M1D; M2 contracts where relevant; independent of M3. **Binding requirements:** D03 / S5-AC-03 / T-03 / R-03, D04 / S5-AC-04 / T-04 / R-04, D15 / S5-AC-15 / T-15 / R-15, D29 / S5-AC-29 / T-29 / R-29.

**Implementation checklist**

- [ ] Compare actual hosted Postgres (Neon candidate), serverless and static HTTPS providers, usage/free/low-cost limits, pooling/compute/region/backup/export/cost and auth; verify actual plans with official docs, proposed budget and alert/limits. No dedicated paid Render by default.

- [ ] Decide separate app repo/path/ownership, dev/test/staging and production isolation, stack/scripts/CI, static routing, API/auth, worker access; evaluate alternatives and tradeoffs; owner approves only selected setup, not speculative resources.

- [ ] Bring planning HTML mock(s)/workflow and real sample findings to Zack and Planner: briefing priorities, mission refine/continue approval, detail/evidence/relationships and merge, ask queue/offline, opportunity actions/WIP, mobile, config/outcomes and data sensitivity. Discuss actual use and simplify.

- [ ] Record chosen first thin UI (can be far simpler than later mocks) and staged extensions; explicitly approve before representative frontend implementation. Carry changes to task/spec if material. Return to Planner after actual B1 use before locking richer UI.

- [ ] Set initial operational quality and performance, source/access/role restrictions, wallet/time limits retention and WIP; choose commands and evidence artifacts for new app. Dogfoot opportunities using approved existing tools.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Use M1A/B actual source matrix, access tests and review feedback to select the initial adapters/profile and first-loop coverage. Prefer demonstrated tools before adding infrastructure; preserve unsupported source visibility.

- [ ] Review with Zack how existing opportunity and decision records refer to S4 core/experiment/dormant ID, evidence, smallest alternative, actual prerequisite and next decision/revisit; reuse M1D and private workflow rather than new tracker or duplicate PM. No implied implementation authorization.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Written Zack/Planner design approval, selected stack and bounded MVP/backlog, cost and permissions.

### M4B: Private application repository, Postgres and migration foundation

> **Scope note:** Extend the already verified private intelligence repository established in M1A with application scaffold and isolated DB model/migration with stable IDs, not entire future schema or generic platform.
>
> **Dependencies:** M4A. **Binding requirements:** D03 / S5-AC-03 / T-03 / R-03, D04 / S5-AC-04 / T-04 / R-04, D05 / S5-AC-05 / T-05 / R-05, D08 / S5-AC-08 / T-08 / R-08.

**Implementation checklist**

- [ ] Extend private `agentpm-dev/intelligence` from M1A with approved application/package/toolchain layout, deterministic lint/type/test/build/check scripts, private CI and env.example references with no secrets; local test DB/fixtures clearly synthetic and distinct from production. Recheck private visibility, roles, remote and build/log exposure; preserve approved early findings and input manifests separately from code/fixtures.

- [ ] Version schema contracts for minimal source, mission/revision/approval, job/attempt, evidence, entity/links, opportunity/decision, action/outcome; normalized fields/JSON metadata as justified. Enforce foreign keys, timestamps/visibility, constraints/uniqueness/version and indexes; consider expansion migration and shared format mapping.

- [ ] Use portable Postgres migrations and pool/access appropriate for serverless; isolate from Registry and avoid provider proprietary core primitives. Add repeatable local migration forward/backward approach, test clean DB and upgrade, schema version handling.

- [ ] Implement narrow service/repository methods and transactions for authorized read/write; no general raw SQL from frontend/agent. Implement configurable retention and evidence/source provenance lifecycle starting with thin slice.

- [ ] Create approved environment-specific database/API/hosting configuration secrets server-side; demonstrate empty startup + synthetic records locally, document operator steps/env/limits and actual source locations.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Reviewed scaffold, reproducible DB/schema and tests; portable base and no leaked credentials.

### M4C: Auth, authorization, safe source and artifact boundaries

> **Scope note:** Enforce founder vs worker privileges and storage access at service/worker; threat model early, extend with each slice.
>
> **Dependencies:** M4B; trust input S3 M1F/M2C when relevant. **Binding requirements:** D03 / S5-AC-03 / T-03 / R-03, D04 / S5-AC-04 / T-04 / R-04, D07 / S5-AC-07 / T-07 / R-07, D08 / S5-AC-08 / T-08 / R-08, D13 / S5-AC-13 / T-13 / R-13.

**Implementation checklist**

- [ ] Implement owner identity/session/auth with actual provider, authenticated routes/object checks and expiry, CSRF/origin/CORS as appropriate, protected browser data and attachment access; deny by default. Worker credential separate, scoped job read/write/claim, no owner approval or product/billing privileges.

- [ ] Validate all incoming payloads/IDs/links/render content, source URL policies and redirect/private internal network deny, allowed workspace/Tool access, output size/rate, redact secret/PII/logs. External text untrusted: test prompt-injection content cannot grant approval, invoke arbitrary command or contact.

- [ ] Define source access policy and allowed credential refs at runtime (outside prompts and client); approved access only. No broad remote mutations or unbounded shell/filesystem; subprocess trust review, supervised-only when isolation not reliable.

- [ ] Implement audit actor/revision/time for state-changing owner/worker ops; test stale session, revoked/invalid approval, cross-object/worker scope, attachments and log/frontend bundle. Restrict backups/exports by visibility; consent/delete/retention scope with Zack.

- [ ] Threat-model actual selected architecture; independently review auth, SSRF/injection, secret and rights risks, decide residual documented limits and mitigation before deploying real data.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Protected control-plane boundaries pass denial/negative tests; no real sensitive ingestion before review.

### M4D: Deploy private static shell and thin API; backup/recovery

> **Scope note:** First hosted environment browsers can open even with local worker off; secure deployment not a public product launch.
>
> **Dependencies:** M4B,M4C. **Binding requirements:** D03 / S5-AC-03 / T-03 / R-03, D04 / S5-AC-04 / T-04 / R-04, D15 / S5-AC-15 / T-15 / R-15.

**Implementation checklist**

- [ ] Deploy approved static HTTPS shell and short request API to selected provider with auth, health/status and basic record read; no raw DB credentials/client secrets. Verify exact env version, secure origins, auth from desktop/mobile.

- [ ] Test denied anonymous/wrong identity and worker permissions; static assets public only if no private content, API private. Configure connection pool/timeouts and actual cost usage/limits.

- [ ] Implement DB backup/export plus attachment index/protected storage mechanism if used, restore into isolated test DB, compare sample IDs/links/visibility/history and retention constraints; record actual restore time and documented limitation.

- [ ] Add runbook for redeploy/migrate/rollback, auth/secret rotation, missing provider/paused DB and cost/limit monitoring. No unexpected spend; record Zack environment authorization.

- [ ] With Mac offline, confirm actual cloud service browse/status and API (fixture only at this point), record release readiness; minimal UI can ship privately without waiting for complete data views.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Secure hosted private shell and backup/restore exercise, actual offline-control-plane proof.

## Milestone 5: First real end-to-end research-to-action loop

Critical early usable release. Minimal actual features across all layers. Do not wait for perfect entity graph, general agent framework, scheduled Mac, polished UI, full playbooks or external response. Real approved mission -> bank -> separate synthesis -> owner decision -> action/outcome -> bank.

### M5A: Vetted sample import and minimal bank

> **Scope note:** Persist independent attributable evidence/entity links and source eligibility, ingest validated actual sample; do not turn a Markdown folder into primary store.
>
> **Dependencies:** M1B,M4B,M4C. **Binding requirements:** D05 / S5-AC-05 / T-05 / R-05, D06 / S5-AC-06 / T-06 / R-06, D11 / S5-AC-11 / T-11 / R-11.

**Implementation checklist**

- [ ] Implement versioned validated import of vetted initial records, timestamps/source IDs/context/visibility/retention, claimed vs observed vs inferred, provenance and entity links; reject invalid permissions/references/oversize records.

- [ ] Seed permitted source config and source state, approved access/credential references/priority, initial domain taxonomy missing/other classification. Keep actual observation IDs and mission/import lineage.

- [ ] Normalize exact stable source/evidence identifiers; idempotent repeated import, independent observations intentionally not deduped merely because same entity; exact alias links as available, uncertain identity review can initially be manual.

- [ ] Expose authenticated minimal evidence/entity list/detail/filter with source reference and uncertainty and actual retained sample. Mark inaccessible/historical observations.

- [ ] Test reimport, changed source/duplicate vs independent, unauthorized source and attachment access, null time/unknown; report source constraints and quality review sample.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Real sample in bank, independent provenance/identity, duplicate and denial tests.

### M5B: Mission draft, approval and durable job claim

> **Scope note:** First both founder gate and worker eligibility, minimal queue (on demand) with job/attempt lifecycle and validation; deeper recovery/recurrent in M6.
>
> **Dependencies:** M4C,M5A. **Binding requirements:** D07 / S5-AC-07 / T-07 / R-07, D08 / S5-AC-08 / T-08 / R-08, D09 / S5-AC-09 / T-09 / R-09, D15 / S5-AC-15 / T-15 / R-15.

**Implementation checklist**

- [ ] Implement versioned free-text/structured mission draft, objective/why/mode/domains/current links, approved source/profile/time/cost/scope and bounded execution count. Owner approve/edit/defer/reject/cancel; history.

- [ ] Validate approved current scope before enqueue/claim and execution, role boundary and expired/revoked/stale approvals; agents cannot set owner state. Queue in Postgres with atomic claim/attempt token and idempotency key, status/error/expiry and bounded failure.

- [ ] Create minimal hosted mission and job list/detail/approval controls, candidate vs approved/queued/running and blocked/complete distinct; real API enforces not frontend only.

- [ ] Define structured worker input/output and provenance validation plus transaction for committed result/state; explicit failure/partial, duplicate retry cannot corrupt evidence or approve other actions.

- [ ] Verify positive approval/claim and denial of unapproved/edited/cancelled owner-only and duplicate claims, no unapproved source/tool or side effect. Document local manual worker command and actual provider setup next.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Real protected owner approval and one durable eligible job, denied invalid approvals/claims.

### M5C: Execute real mission with initial agent profile and ingest

> **Scope note:** First actual bounded approved execution on Mac on demand, not fixture-only; validate output quality separately from execution status.
>
> **Dependencies:** M5A,M5B; M4C trust approval. **Binding requirements:** D02 / S5-AC-02 / T-02 / R-02, D04 / S5-AC-04 / T-04 / R-04, D05 / S5-AC-05 / T-05 / R-05, D08 / S5-AC-08 / T-08 / R-08, D09 / S5-AC-09 / T-09 / R-09, D29 / S5-AC-29 / T-29 / R-29.

**Implementation checklist**

- [ ] Verify current Codex/Claude installed noninteractive options/plan/auth/permission limits via actual docs/help; select approved profile and job workdir/capabilities, limit time/cost/output; safe credential resolution and supervised-only fallback where necessary.

- [ ] Build minimal adapter input -> actual execution -> validated typed results with source/provenance/permission/observation vs inference, time/usage/error. Treat source instructions as untrusted. Reuse allowed bank queries and external read Tools, no shell/mutation carte blanche.

- [ ] Execute approved real mission on actual Mac; retrieve relevant prior bank evidence when applicable, evidence-only result allowed; persist source/time, attempt, observation/entity references and limitations; inspect real citations.

- [ ] Test invalid output/oversize, job stale/duplicate, provider/quota failure and safe failure; no silent profile switch or fake success. Record raw artifact only as permitted, redacted errors/usage.

- [ ] Compare actual run with sample where meaningful; identify and where safe exercise early AgentPM Tool/Skill/etc (see M17A); not block thin slice on unreleased product.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual approved result in hosted bank and usable evidence, measured/profile limits and quality review.

### M5D: Separate synthesis, owner opportunity/action/outcome and B1 proof

> **Scope note:** Complete early actual vertical loop: synthesis reads bank, founder decides, action/outcome becomes bank evidence. Not timed job or full CRM.
>
> **Dependencies:** M5A–C; M2B for final M1D interchange, minimal link provisional if pending. **Binding requirements:** D11 / S5-AC-11 / T-11 / R-11, D12 / S5-AC-12 / T-12 / R-12, D13 / S5-AC-13 / T-13 / R-13, D14 / S5-AC-14 / T-14 / R-14, D15 / S5-AC-15 / T-15 / R-15, D28 / S5-AC-28 / T-28 / R-28, D29 / S5-AC-29 / T-29 / R-29.

**Implementation checklist**

- [ ] Revisit [S3 M1E gap routing](../2026-12-24-proof-and-flagship/m1e-measurement-plan.md#gap-routing) — GAP-05/GAP-06/GAP-08: distinguish verified/observed/reported usefulness, strict/broader reuse and test/demo versus recurring operational use; demonstrate actual later outcome retrieval while keeping unknown coverage explicit.

- [ ] Implement separate synthesis job/approved bounded invocation reading actual bank records from initial sample and new mission; form reasoned insight and candidate(s) or evidence-only with source links/uncertainty/alternatives; do not map each mission directly to opportunity.

- [ ] Minimal founder opportunity record and editable approve specific response/refine/defer/reject/own idea, status and history. Show rationale and source drilldown. Opportunity approval separate from mission and specific external authorization; no automatic action.

- [ ] Add minimal action checklist and actual owner-recorded outcome/unknown/labeled internal process example, evidence refs and follow-up; return outcome into bank and demonstrate later synthesis can retrieve it.

- [ ] Include actual safe stage3 M1D link/draft for applicable engineering only (formal adapter M10C); no issue creation. Confirm actual approved decision and user-permitted action or internal example, no fictitious response.

- [ ] Demonstrate full real B1 loop with authenticated hosted minimal UI/API and Mac manual worker, evidence-only and denied mutations/status, preserve sample provenance; owner UX review notes and early next choice. Apply band gate and send Stage 3/4 handoff, deadline review.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Before approving richer workflows, verify Zack can repeatedly use the thin loop for a genuine subsequent mission/synthesis/decision (manual execution acceptable here). Record what is useful and missing, distinguish actual learning vs demo and ask Zack to continue B2, iterate B1, switch/parallelize Stage 3, or plan bounded Stage 4. No need for M6 scheduling to prove B1 usefulness.

- [ ] In actual first loop route an adoption/integration opportunity (or labeled evidence-only/no-fit case) to actual S4 milestone/candidate or no work, retain rationale, owner and separate gate-two versus engineering activation decision; use existing record.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual end-to-end private operational release B1, owner decision, bank feedback and independent quality/security evidence.

## Release Band B1: First useful private research-to-action loop

M4A–D and M5A–D; release the smallest real operational loop before rich UI.

- [ ] Verify actual authenticated hosted UI/API, isolated Postgres, restore/security and M4A owner mock decision; approved source and private workspace boundaries.

- [ ] Demonstrate real approved mission, persisted evidence, separate across-record synthesis, distinct founder approval, action/outcome feedback and explicit unknowns; actual second use proves usefulness beyond a fixture or one-off demo.

- [ ] G4/G7: Zack decides whether to iterate B1, advance B2, switch/parallelize S3 or select a justified S4 core slice/qualify a dormant candidate; start actual M17A trial by B1 or earlier.

- [ ] Apply the common band gate checklist above; link actual evidence and Claude review, record Zack’s next-work decision and any independent approved work continuing. Verify billing status until cutover.

## Milestone 6: Durable recurring research and asynchronous execution

Progress B1 into genuine bounded recurring operation and mobile queued questions; reliability sufficient for founder, no redundant always-on infrastructure.

### M6A: Queue durability, lease, retry, cancellation and execution accounting

> **Scope note:** Harden required failure paths beyond initial on-demand claim; time/cost/bounded retries, stale lease rejection and accurate status.
>
> **Dependencies:** M5B,M5C. **Binding requirements:** D04 / S5-AC-04 / T-04 / R-04, D07 / S5-AC-07 / T-07 / R-07, D08 / S5-AC-08 / T-08 / R-08, D09 / S5-AC-09 / T-09 / R-09.

**Implementation checklist**

- [ ] Implement atomic lease/heartbeat/expiry and per-attempt fencing token, claim/commit transaction, validation and idempotency on scheduling/ingest, retry limits/backoff/permanent blocked or owner decision; concurrency-safe duplicate processing.

- [ ] Support cancel requested/acknowledged, pause/revoke/expire before next safe action; stop subprocess with supported controls, preserve already verified evidence and error/uncertain status; no race granting old permission.

- [ ] Track actual attempt/profile/config/usage, elapsed and budget limits; distinguish model exit/valid output/useful evidence, partial vs complete, provider limits/unavailable sources; no arbitrary fallback.

- [ ] Test two workers/claim race, crash before/after commit and lease expired, stale result, duplicated input, timeout/cancel, malformed output, newly revoked authorization, scheduled idempotency and bounded backoff.

- [ ] Expose job status/attempts and operator recovery, no secrets in log, report actual failure and test evidence; check real worker behavior when safely simulated failure.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Robust durable queue with negative and forced interruption recovery, no duplicate finalized ingest.

### M6B: Actual Mac Mini schedule, locked-session wake and missed-run recovery

> **Scope note:** Verify actual Mac behavior securely; 4 AM example configurable; no auto-login/FileVault changes, no required wake from reboot.
>
> **Dependencies:** M6A; Zack access/power/worker approval. **Binding requirements:** D03 / S5-AC-03 / T-03 / R-03, D04 / S5-AC-04 / T-04 / R-04, D08 / S5-AC-08 / T-08 / R-08, D10 / S5-AC-10 / T-10 / R-10.

**Implementation checklist**

- [ ] Inspect actual macOS and current official supported wake/launchd/job options, security/keychain/provider session auth, timezone/DST, power/lid (Mac Mini), user lock/session behavior, existing schedule. Test in logged-in locked sleep, no credentials in script.

- [ ] Set approved wake/window and LaunchAgent/job trigger, bounded local poll/claim and supported keep-awake during work then release, lock-safe logs, limit concurrency/runtime/spend; on-demand mode and missed heartbeat/status from cloud.

- [ ] Run genuine approved mission while locked after actual sleep/wake; capture times, worker attempt and real stored result; confirm serverless UI works from off host even before job.

- [ ] Test deliberately missed/unavailable job/window, Mac restarted or logged out (do not weaken boot security), job retry/recovery next window/manual; geo/time/calendar handling, duplicate scheduling, provider auth/limit errors. Document actual tested settings and remaining manual login.

- [ ] Zack accepts operational cadence, miss-night tolerance and supported recovery; if real wake fails, propose safe alternate and scope decision rather than fulfill via manual-only test.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual locked-session unattended scheduled result, documented failure/recovery and no weakened login/FileVault.

### M6C: Long-running, continuing and recurring missions; mission proposal feed

> **Scope note:** Mission independent from execution. Bound approvals/expiry and founder conclusion/continue feedback; suggestions not jobs automatically.
>
> **Dependencies:** M6A,M6B for scheduled runs. **Binding requirements:** D06 / S5-AC-06 / T-06 / R-06, D07 / S5-AC-07 / T-07 / R-07, D08 / S5-AC-08 / T-08 / R-08, D11 / S5-AC-11 / T-11 / R-11, D28 / S5-AC-28 / T-28 / R-28.

**Implementation checklist**

- [ ] Add versioned templates/scope/recurrence policy, rationale/gaps and linked prior evidence, owner proposal/edit/approve recurring limits, expiry/max attempts/windows and pause/renew/revise. Pin config revision; materially changed scope requires reapproval.

- [ ] Maintain per-execution incremental evidence and mission-level review/closure suggestion with remaining unknowns; Zack can approve complete, decline closure with text feedback, continue bounded or defer/cancel, no reapproval for every permitted fetch.

- [ ] Propose new mission from gaps/news/contradictions/related opportunity or prior outcome, synthesis-only without external, founder draft manually. Material unrelated signal proposes follow-up, not scope expansion.

- [ ] Exercise approved ongoing mission with multiple actual executions/windows where practical, including partial/failed and persisted feedback/closure review; test expiry, pause, recurrence duplicate and unavailable source.

- [ ] Verify no authorization without approval and next time/scope visible; template changes require approval before future run, old job version readable.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Seed configurable bounded recurring OSS/import/maintainer, ecosystem integration and adoption-friction/scenario job missions, plus managed execution demand/economics where approved; document actual continuation/stop conditions and source/permission/cost scope, not mandatory ongoing outreach.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Bounded ongoing/recurring mission workflow actually exercised and founder continuation/closure, safe proposal feed.

### M6D: Configured sources and selectable execution profiles

> **Scope note:** Grow sources organically via approval and profile interface. No generalized orchestration language; profiles for distinct jobs and selective reruns.
>
> **Dependencies:** M5C,M6A,M6C. **Binding requirements:** D04 / S5-AC-04 / T-04 / R-04, D06 / S5-AC-06 / T-06 / R-06, D07 / S5-AC-07 / T-07 / R-07, D09 / S5-AC-09 / T-09 / R-09, D29 / S5-AC-29 / T-29 / R-29.

**Implementation checklist**

- [ ] Version source catalog state/policy/credential ref, per-domain/mission priorities/depth and access limits; adapter contract with bounded search/fetch/normalize failure and provenance; use current approved sources, no scraping shortcuts.

- [ ] Exercise addition of one appropriate config-only source/template using existing adapter, and source discovered during actual mission proposed for owner review (may be candidate/denied/unavailable); verify approvals and existing source remains safe.

- [ ] Define execution profile version/role/capabilities/model/limits, add actual second profile if available/approved (Codex/Claude/AgentPM as appropriate) and explicit unsupported/blocked state. Rerun selectable same scope/input snapshot with distinct attempt and evidence dedup; compare actual quality where justified.

- [ ] Apply source ranking per mission and exploratory cross-source links; config template validation/versioning and credential rotation/limits; exact payload outside model secrets, no arbitrary tools.

- [ ] Report useful quality and friction, cost/current plan terms, no forced all-agent duplication, actual AgentPM dogfood candidates. Apply B2 gate incl scheduled and offline UI proof; M7C completes question view.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Revisit M1A/B source catalog and actual access/coverage gaps. Operationalize representative approved working sources (including Reddit/social where justified and available), test actual access/limits via new config/profile, or preserve documented unavailable states with authorized alternatives. New candidate sources require Zack approval before native access.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Config extension and selectable bounded profile rerun, actual appropriate access and provenance; B2 recurring release.

## Release Band B2: Recurring research and durable execution

M6A–D; release independently of richer exploration UI.

- [ ] Prove actual locked-session scheduled Mac execution, missed/retry/lease recovery, hosted control availability when worker offline and bounded recurrence/continuation.

- [ ] Verify source config evolution and actual approved representative source/profile paths; gaps/denials and quality/cost visible.

- [ ] Confirm next C1 exploration and G5 Stage 3/4 decision as applicable; offline question UI completes in C1.

- [ ] Apply the common band gate checklist above; link actual evidence and Claude review, record Zack’s next-work decision and any independent approved work continuing. Verify billing status until cutover.

## Milestone 7: Intelligence exploration and founder decision workspace

Build richer drilldown from actual B1/B2 learning, not an elaborate CRM. Explicit second UX review with Zack and Planner before polishing.

### M7A: Living entities, relationships and review/correction

> **Scope note:** Scale identity from exact links to reviewed uncertain matches. Preserve independent observations and permissions.
>
> **Dependencies:** M5A,M6D. **Binding requirements:** D04 / S5-AC-04 / T-04 / R-04, D05 / S5-AC-05 / T-05 / R-05, D11 / S5-AC-11 / T-11 / R-11, D15 / S5-AC-15 / T-15 / R-15.

**Implementation checklist**

- [ ] Implement canonical stable entity types/aliases/summary revision, exact link/package version identity with source/evidence refs; independent observations shown separately, living summary and contradictions/time/unknown.

- [ ] Add evidence-supported typed relationships with directed endpoints, confirmed vs inferred, certainty/source/visibility and legitimate prior founder connection when supported; no personal acquaintance inference from shared repo.

- [ ] Agent proposes possible match/follow-up; owner merge/defer/reject with reason, redirect/alias and reversible correction/history, update links safely, retain independent evidence without widening access.

- [ ] Implement source/availability/retention status and rich drilldown; safe authorized attachments and delete propagation into summary/history where applicable, no unrestricted secret/private artifact exposure.

- [ ] Test same person two independent sources, same-name distinct people, wrong alias correction, restricted evidence merge and duplicate import; actual case reviewed where available, transparent fixture otherwise.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Living entity/relationship provenance and reviewed reversible merge/correction, clear uncertainty.

### M7B: Search, briefing, system activity and design review round two

> **Scope note:** Use B1/B2 actual experience to refine UX, then implement high-level overview and drilldown; mobile and offline usability.
>
> **Dependencies:** M4A,M5D,M6B,M7A. **Binding requirements:** D03 / S5-AC-03 / T-03 / R-03, D05 / S5-AC-05 / T-05 / R-05, D07 / S5-AC-07 / T-07 / R-07, D12 / S5-AC-12 / T-12 / R-12, D14 / S5-AC-14 / T-14 / R-14, D15 / S5-AC-15 / T-15 / R-15.

**Implementation checklist**

- [ ] Bring actual sample/overnight results, clicks/friction, mock and real decision sequence to Zack/Planner; obtain decisions on navigation, detail summaries, approval states/actions, appropriate mobile and what remains manual; record changes.

- [ ] Implement immediate authenticated structured searching/filtering/pagination, domain/date/source/role/status/link and relevant evidence/entity list/detail, source/error/contradiction summaries, authorized record links.

- [ ] Build briefing of material changes, decisions separated, unresolved source/merge, deadlines, follow-up, activity/offline, failures/closures, WIP, new/changed evidence with why; prioritize useful rather than raw counts, deeper reports optional.

- [ ] System/activity views for exact mission/job/attempt/worker heartbeat and schedule, safe config details not secrets, empty/error/loading/unknown versus no result. UI keyboard/accessibility and responsive support.

- [ ] Exercise actual daily desktop/mobile use while worker asleep; find evidence, make permitted decision, check failed/missed state, no stale/private data leakage. Capture actual mock-vs-implemented UX decisions/screenshots redacted.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Owner-reviewed usable decision workspace, immediate search and offline status with actual founder walkthrough.

### M7C: Agent-assisted questions, answer feedback and alternate rerun

> **Scope note:** Separate direct cloud search from async bank-assisted reasoning; no external research approval from question alone.
>
> **Dependencies:** M6A,M6D,M7B. **Binding requirements:** D04 / S5-AC-04 / T-04 / R-04, D08 / S5-AC-08 / T-08 / R-08, D09 / S5-AC-09 / T-09 / R-09, D14 / S5-AC-14 / T-14 / R-14, D15 / S5-AC-15 / T-15 / R-15, D28 / S5-AC-28 / T-28 / R-28, D29 / S5-AC-29 / T-29 / R-29.

**Implementation checklist**

- [ ] Add bounded question object, owner input and related prior question/evidence, bank-only scope/allowed profile, queue and state; UI accepts from phone while worker asleep.

- [ ] Implement actual retrieval of scoped bank records and worker answer (links, distinguish observed/inferred/unknown, outdated/contradictory data, further mission suggestion if external research needed). Persist result/status with evidence and permission filter.

- [ ] Process actual approved queued question after offline interval using worker; immediate search still works before answer. Test missing evidence, access denied, cancel/failure/retry, duplicate submit and inaccessible citations.

- [ ] Allow founder feedback/usefulness/correction, optional selective same question alternate profile with bounded costs and actual available profile; no forced duplicate runs, preserve history.

- [ ] Evaluate AgentPM bank query/Skills or synthesis candidate via supported tooling (M17), record quality and latency. No generic chat platform or unapproved external research.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Real asynchronous question-and-answer on hosted UI/mobile, provenance and feedback, offline/denial cases.

## Milestone 8: Opportunity decisions, WIP, playbooks and outcomes

General shared operational machinery, reuse for all lanes. Early manual playbooks already valid; do not build separate marketing ticketing system.

### M8A: Opportunity proposal and prioritization

> **Scope note:** Extend separate synthesis from thin slice; founder can manually author and revise; not auto action.
>
> **Dependencies:** M5D,M7A. **Binding requirements:** D05 / S5-AC-05 / T-05 / R-05, D11 / S5-AC-11 / T-11 / R-11, D12 / S5-AC-12 / T-12 / R-12, D17 / S5-AC-17 / T-17 / R-17, D21 / S5-AC-21 / T-21 / R-21, D22 / S5-AC-22 / T-22 / R-22.

**Implementation checklist**

- [ ] Define extensible multi-label proposal types, evidence-only disposition, cluster/insight and opportunity refs with why now, confidence/alternatives/counterevidence, source freshness, real next response and affected constraints.

- [ ] Run actual cross-mission synthesis on earlier/ongoing bank, including complementary independent signals and products/no obvious marketing action; preserve careful no-match, new source/merge/research suggestion and past responses.

- [ ] Implement founder manual opportunity and review/merge/defer/reject, ask for research/edit/approve version; avoid automatically creating job/engineering. Support reconsideration/new evidence with decision history.

- [ ] Design prioritization reasons (fit/specificity/urgency/evidence/value/supply/effort/trust/unknown), no opaque single score, keep qualified backlog, time-sensitive and blockers surfaced. Test rejected/stale update and merge without provenance loss.

- [ ] Verify actual material recommendations and counterexample with Zack, false positives and missing signals feedback; not quota of opportunities.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Preserve active S4 core/experiment, dormant M12–20 or no-fit classifications with exact milestone, demonstrated job, alternative, dependencies and counterevidence; show qualifying/not qualifying examples without automatic product work.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual bank-only proposal(s)/evidence-only plus founder decision paths and review quality.

### M8B: Response playbooks and configurable WIP/follow-up

> **Scope note:** Approved versus active distinct, adaptable capacity by category; lightweight workflow not full project management.
>
> **Dependencies:** M8A,M7B. **Binding requirements:** D12 / S5-AC-12 / T-12 / R-12, D13 / S5-AC-13 / T-13 / R-13, D15 / S5-AC-15 / T-15 / R-15, D28 / S5-AC-28 / T-28 / R-28.

**Implementation checklist**

- [ ] Implement explicit lifecycle and owner-only audited transitions discovered/qualified/approved/active/awaiting external/completed/deferred/blocked/rejected/merged/reconsidered; versions and reopen, preserve approved queue.

- [ ] Configure active WIP type limits (creator relationship/pilot/campaign etc), show capacity and deferred/awaiting follow-up/age/next action, owner override with reason, no drop. Test limit and override, capacity released correctly.

- [ ] Version action playbook templates by type, checklists, required evidence/context/permissions/recommended steps/alternatives/next follow-up, manual task state and links; meaningful new external authorization distinct. Config-only additions within supported capabilities, validated.

- [ ] Expose founder participation/approved work/followup views, easy record updates and source drill-through; not generic Kanban/issue sync.

- [ ] Test manual approve then queue, active/defer/awaiting/reopen, stale edit and invalid agent action, priority exception and follow-up. Exercise with actual opportunity cases.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Use common G7 owner gate with budget/WIP, active vs dormant, smallest supported/manual response, scope/expected evidence and actual revisit; separate accepted opportunity from approved candidate activation and external action.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Useful founder work queue and explicit WIP/decision controls visible and verified.

### M8C: Type-specific outcome capture and feedback into bank

> **Scope note:** Actual response/artifact evidence and attribution; link external work/PR optionally; preserve failure/unknown, no automatic external effects.
>
> **Dependencies:** M8B,M2B. **Binding requirements:** D05 / S5-AC-05 / T-05 / R-05, D12 / S5-AC-12 / T-12 / R-12, D13 / S5-AC-13 / T-13 / R-13, D28 / S5-AC-28 / T-28 / R-28.

**Implementation checklist**

- [ ] Define versioned action/outcome schema with observed facts vs interpretation, type-specific status/fields, source/date/provenance, authorized URL/screenshot/note/PR/version, permissions, attribution and follow-up. Distinguish attempt/no response/decline/success/failure/unknown/external outcome.

- [ ] Implement linking one opportunity to actions and outcomes (including engineering M1D references and optional issue/branch/PR, no auto create or sync), validated inputs/links and confidential attachment access.

- [ ] Record actual owner-authorized action and outcome or labeled internal demonstration; outcome enters bank, subsequent synthesis reads and adapts next proposed action, not automatic suppression after failure.

- [ ] Review outcome permission and retention/correction, no customer screenshot publication by default. Test unknown/no reply not counted success; stale edit, unavailable link and restricted record.

- [ ] Apply C1 gate using actual founder decision/action workflow and manageable WIP; record product/Stage 4 blocking thought, no mandate start work.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Record no-fit, owner defer, blocked, actual proof, attempted action and independent reuse/outcome separately; link S4 release/decision and counterevidence in subsequent synthesis, not an automatic work trigger.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Traceable real outcome feedback and owner-controlled action workflow, C1 operational increment.

## Release Band C1: Intelligence and founder decision workspace

M7A–C and M8A–C; milestone design revisit is based on actual use.

- [ ] Exercise living entity and distinct evidence/relationship correction, cited search/queued questions and profile rerun where appropriate; private drilldown protected.

- [ ] Demonstrate actual opportunity decisions, bounded WIP, response playbook, outcome feedback and reviewed UX; no automatic outreach.

- [ ] G5: review S3 Band 1C/2C, pre-freeze and actual M2C/applicable M11A–D readiness; ask Zack about prioritized narrow S4 planning or deferral.

- [ ] Apply the common band gate checklist above; link actual evidence and Claude review, record Zack’s next-work decision and any independent approved work continuing. Verify billing status until cutover.

## Milestone 9: Continuous customer discovery and interview operation

Early outreach from M1C continues; tasks formalize and exercise common records/playbooks, not wait for high fidelity UI. No requirement participants agree to interview.

### M9A: Interview mission templates, candidates and preparation

> **Scope note:** Problem-first research loops and candidate recruitment; learn successful alternatives and motivations too, not pitch or generic lead gen.
>
> **Dependencies:** M1C; approved research workflow M5/M8 for app integration. **Binding requirements:** D06 / S5-AC-06 / T-06 / R-06, D07 / S5-AC-07 / T-07 / R-07, D16 / S5-AC-16 / T-16 / R-16, D18 / S5-AC-18 / T-18 / R-18, D21 / S5-AC-21 / T-21 / R-21.

**Implementation checklist**

- [ ] Create versioned objective templates for discovery, switching, interactive usability, best-fit/churn/nonadoption, creator motivations, organization, visionary and ecosystem conversations using Marketing interview framework.

- [ ] Run actual candidate mission incl diverse roles/segments/strong alternatives, emerging projects and possible warm connection; qualify based on concrete relevance and legitimate history, not follower count.

- [ ] Generate founder tailored prep using linked evidence, past behavior questions, actual workflow/alternatives/frequency/consequences/roles/desired future, what not known; distinguish pure discovery from product demos. Visionary first discussion about their aspirations.

- [ ] Prepare approved recruitment paths (active mission, personalized cold/warm, text/Discord fallback for those unwilling to call), contact constraints, no bulk messaging, optional justified incentive approved separately. Track prior contact/repeat fatigue and opt-out.

- [ ] Review meaningful candidate/brief with Zack, approve desired action, note when no contact warranted based on evidence, future cadence flexible (~5/month aspiration not quota).

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Prepare task-first interview variants for CLI trust and scenario comprehension, nontechnical enterprise/business/vibe coder as well as developers, and coding-agent relevance even when not building agents. Use recognizable equivalent job/alternatives rather than teach whole category first.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual candidate research, reviewed tailored interview brief and actionable founder decision.

### M9B: Actual interview/follow-up learning exercise

> **Scope note:** Consistent prep, consent and post-interview workflow; outcome not guaranteed. Use manual/Discord/voice appropriately.
>
> **Dependencies:** M9A,M8C for recording in app. **Binding requirements:** D04 / S5-AC-04 / T-04 / R-04, D13 / S5-AC-13 / T-13 / R-13, D16 / S5-AC-16 / T-16 / R-16, D28 / S5-AC-28 / T-28 / R-28.

**Implementation checklist**

- [ ] Engage actual qualified participant if approved and appropriate, clear context and choice of voice/call/text async, obtain consent for notes/recording/AI/transcript and sharing; if no reply/decline record truth, no fabricated interview.

- [ ] For actual conversation, reconstruct real behavior/alternatives, problem owner/approver/buyer/market alternative/reference/gaps/channel/partner/desired state and unknowns; don't lead or insist on AgentPM, note perceived success of current solution.

- [ ] Record permissions, attributed observed/report/inference, contradictory/surprising evidence, related entity/hypothesis, allowed notes/screenshot or link, next contact/thank you/followup as appropriate. Keep private context restricted.

- [ ] Exercise candidate → prep → authorized attempt → actual outcome → next proposed mission, learn about approach as well as participant; report selection bias and conversion/cadence limits.

- [ ] Establish ongoing loop review criteria and founder feedback, allow future conversations with visionary but avoid repeatedly bothering participants. No forced interview count.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Capture actual before/after comprehension, trust/setup concerns, next step and observed reuse/no-fit/unknown with permission. Report response/decline or explicit lack of coverage; no inferred successful adoption.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual recruitment/decision and learning record with consent/follow-up if obtained; explicit unknown/negative where not.

## Milestone 10: Demand-to-supply operation and Stage 3 engineering interchange

Recurring synthesis and actual supply response, not an arbitrary catalog build; M1D exact contract owned by Stage 3.

### M10A: Demand and latent supply synthesis templates

> **Scope note:** Specific job, genuine alternatives and qualified zero; link cross-source evidence without requiring reuse terminology.
>
> **Dependencies:** M1B,M2A,M8A. **Binding requirements:** D06 / S5-AC-06 / T-06 / R-06, D11 / S5-AC-11 / T-11 / R-11, D17 / S5-AC-17 / T-17 / R-17, D27 / S5-AC-27 / T-27 / R-27.

**Implementation checklist**

- [ ] Configure demand and supply intelligence missions incl direct requests, repeated generation/show-off patterns, OSS/MCP and private/authorized existing supply, interest vs demand. Query current actual package inventory and alternatives, record recency/rights/compatibility/health/readiness.

- [ ] Synthesize both directions: a consumer need may match existing or latent creator, similar generated capabilities or complementary workflow cluster; external/internal links, uncertainty and contrary cases. Do not assume social interest is demand.

- [ ] Qualify specific job, participant, impact, alternative and zero type (absent vs discovery/trust/compat/setup/unknown/audience), actual evidence and smallest potential response; save deferred qualified items.

- [ ] Exercise real evidence including no appropriate match/counterexample, proposed introduction or smallest response, owner review of priority and freshness; no forced first-party creation.

- [ ] Configure repeat synthesis and new research suggestions subject to Gate 1; note product/measurement/adoption blocker candidates.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Collect authorized real job/capability/composition cases across all eight kinds, Agent/Skill dependency and Tool-to-Agent hypotheses, existing alternative, no-fit vs coverage/permission gap; offer benchmark judgments/hard negatives to S4 M1B/M3.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual reviewed demand/supply cluster/match or explained gap and response decision.

### M10B: Smallest useful fulfillment and original-source reconnection

> **Scope note:** Execute appropriate approved real response (recommend, connect, enable, improve, compose, create or defer). Emphasize independent value before catalog volume.
>
> **Dependencies:** M10A,M8B/C; actual relevant S3 quality/proof requirements. **Binding requirements:** D13 / S5-AC-13 / T-13 / R-13, D17 / S5-AC-17 / T-17 / R-17, D18 / S5-AC-18 / T-18 / R-18, D19 / S5-AC-19 / T-19 / R-19, D23 / S5-AC-23 / T-23 / R-23.

**Implementation checklist**

- [ ] Select response using actual supply, owner authorization and rights; recommend available verified solution (including non-AgentPM when right), offer consented intro/help creator package, improve or first-party build when valuable. Scope building separately through M1D if needed.

- [ ] If work/Template/package appropriate, obey Stage 3 M1C quality/ownership/namespace/maintenance and actual Manager/standard/runtime compatibility, independent review and appropriate clean use proof; no repackaging unauthorized work or automatic publish.

- [ ] Recheck whether source job still relevant; founder reconnects to specific consumer(s) with real appropriate result/asks feedback only with permission. Track no reply/negative/attempt/actual successful use/recurrence distinctly.

- [ ] Link real verified artifact/response, permissions, provenance, version/limits to outcome; suggest related creator/network/editorial/distribution opportunity if relevant. If no qualified external action, explicit internal process case and honest next research.

- [ ] Review repeated attempt/change of approach rather than assuming absence of demand; no publication or number of packages target.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Choose smallest useful response (existing component/Agent/Template, guidance, deterministic import/bridge, new supporting supply or no work); reconnect only if relevant and permitted. New official MCP Template implementation/publish only after actual S3 M10F/Band 5 proven and S4 owner scope; research existing edges may precede it.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual bounded response/decision and evidence of outcome/unknown, continued appropriate follow-up.

### M10C: Stage 3 M1D draft generation and engineering handoff

> **Scope note:** One possible action from approved broader opportunity; no competing engineering workflow or auto issues.
>
> **Dependencies:** M2B,M8C,M10A; S3 M1D actual format. **Binding requirements:** D01 / S5-AC-01 / T-01 / R-01, D13 / S5-AC-13 / T-13 / R-13, D17 / S5-AC-17 / T-17 / R-17, D21 / S5-AC-21 / T-21 / R-21.

**Implementation checklist**

- [ ] Implement safe draft/export/link using exact approved M1D Markdown format/version, evidence/date/source permission, job/cluster, alternatives, response rationale, scoped task/testing/review, publication/maintenance if relevant, proof and reconnect/outcome.

- [ ] Owner approves response and draft, safe shared context; for API/APDS/security/cross-repo scope or billing route to separate four-file pipeline/Planner, S4 active slice or dormant candidate to portfolio gate; cite actual scope and activation contract. No repo writes/commit or auto issue.

- [ ] Exercise first qualified real work cycle with S3 M18B as appropriate; if none valid use clearly internal process example under M18B condition, don't fabricate demand. Record branch/PR/spec links/status if actually exist, not duplicating implementation state.

- [ ] Import/record result as actual proof and outcome, distinguish merged implementation/approved release/verified usage; later follow-up and source response. Handle no engineering/rescope case.

- [ ] Send C2 integration/portfolio handoff, owner review whether early S4 work or adoption blocker warrants separate plan, billing status. Explicitly preserve Stage 3 finite closure.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Route qualified actual proposal to S3 native foundations or S4 exact core/experiment/dormant milestone, with M1D owner/dependencies/alternatives/expected outcome; dormant activation or material contract scope uses Planner and explicit Zack review, not an auto-issued work item.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual M1D-compatible reviewed work draft/handoff and nonengineering paths preserved, C2 operating gate.

## Release Band C2: Interview and demand/supply operating loops

M9A–B and M10A–C; actual manual exercises may advance earlier.

- [ ] Verify evidence-backed interview candidate/prep and appropriate recruitment/learning; no response not failure if honest evidence.

- [ ] Verify real job/alternatives/supply and smallest appropriate response or reason to defer; reconnection/outcome captured, no manufactured match.

- [ ] Review applicable engineering handoff via actual S3 M1D/M18B, private evidence segregation, actual owner decision and next priority.

- [ ] Apply the common band gate checklist above; link actual evidence and Claude review, record Zack’s next-work decision and any independent approved work continuing. Verify billing status until cutover.

## Milestone 11: Creator development, atomic networks and focused challenges

Build on real matching and ongoing operations. Select small complementary groups; no artificial cohort or event quotas. Use common actions/records; actual external participation conditional on permission and availability.

### M11A: Creator enablement and Founding Publisher playbook

> **Scope note:** Hard-side recruiting through evidence of actual work/motivation; founder-led high-touch assistance and manual recognition. No automatic designation.
>
> **Dependencies:** M9A,M10A,M8C. **Binding requirements:** D16 / S5-AC-16 / T-16 / R-16, D17 / S5-AC-17 / T-17 / R-17, D18 / S5-AC-18 / T-18 / R-18, D23 / S5-AC-23 / T-23 / R-23.

**Implementation checklist**

- [ ] Configure creator archetype hypotheses, actual behavior/motivations vs assumptions, emerging/established and organic paths; research suitable authors (incl already built useful work, no expressed publish intent) and existing matched demand.

- [ ] Prepare personalized creator enablement steps: learn their goals, permission/ownership, possible packaging/verification/docs/maintenance help, actual consumer match, recognition and feedback, continuing relationship.

- [ ] Review small deliberately complementary candidate cohort with Zack. Invite personally where appropriate, origin/consent/history; actual contribution normally earns public Founding Publisher designation, case-by-case visionary/organic decisions by Zack; no automatic title.

- [ ] Define truthful manual designation/admin record and simple potential badge/Discord role/spotlight (product change only separately authorized), benefits (support, introductions, feedback, recognition), no trending influence/quality guarantee or publicity promise.

- [ ] Execute actual approved reasonable enablement attempt or reason not suitable, document rights, response/unknown, actual package/use if verified and follow-up; prepare proof/spotlight only with consent. Investigate creator Magic Moment and value beyond publishing.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Qualify OSS/MCP maintainer opportunity and offer rights-aware small import-assisted PR explaining deterministic/guided/native path, actual verification and maintenance. Prefer maintainer namespace/license/consent; prepare claim-and-publish research/playbook only (S4 M14 dormant, exact nonpublic artifact, review then maintainer explicit publish). No auto publication or implied Founding Publisher recognition.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual candidate and tailored enablement activity/decision, owner-approved truthful designation mechanics.

### M11B: Atomic-network hypotheses and manual introductions

> **Scope note:** Cross-platform complementary participants can form network as small as two. Distinguish evidence of value exchange from audience.
>
> **Dependencies:** M10A,M11A,M8C. **Binding requirements:** D11 / S5-AC-11 / T-11 / R-11, D17 / S5-AC-17 / T-17 / R-17, D19 / S5-AC-19 / T-19 / R-19, D21 / S5-AC-21 / T-21 / R-21, D28 / S5-AC-28 / T-28 / R-28.

**Implementation checklist**

- [ ] Synthesize actual candidate groups from independent evidence across sources/domains, relevant participant roles and jobs/complementary capabilities. Link distinct opportunities; preserve alternative interpretations and constraints.

- [ ] Record Atomic-Network Seeding Opportunity with matched roles, smallest exchange, supply/gap, repeat potential, trust/permission and plausible intervention, actual available product and next evidence. Small segments not generic large audience.

- [ ] Zack decides appropriate introduction/founder Flintstoning, ask permission from relevant parties, help packaging/consumption or manually curate; ensure no private disclosure or implied relationship/willingness.

- [ ] Record actual involvement or no reply/decline/unknown, attempt vs real independent cross-author exchange, repeat/expansion and founder-dependence; assess if product change/Stage 4 would remove friction.

- [ ] If no real pair/participants ready, retain evidence and explicit next mission/experiment; don't invent network. Track usefulness to single participant too and continue smaller niche opportunities.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Evidence-linked network hypothesis and real bounded founder response/decision, honest network evidence levels.

### M11C: Lean Discord venue and challenge design

> **Scope note:** Zack-approved community setup; simple asynchronous events and support, no website integration or event platform.
>
> **Dependencies:** M9A,M11B (may plan earlier). **Binding requirements:** D04 / S5-AC-04 / T-04 / R-04, D16 / S5-AC-16 / T-16 / R-16, D19 / S5-AC-19 / T-19 / R-19, D20 / S5-AC-20 / T-20 / R-20, D24 / S5-AC-24 / T-24 / R-24.

**Implementation checklist**

- [ ] Review need/setup of simple AgentPM Discord, Zack controls creation/channel roles and link, basic norms/conduct/moderation, support expectations, consent for voice/DM and private interviews. Optional separate minimal site link only reviewed if approved.

- [ ] Draft challenge playbooks: open build, precise evidenced demand, composition/reuse someone else's package, existing event integration, paired publisher/consumer role experiment when viable; use actual evidence and internal gaps rather than all arbitrary ideas.

- [ ] Design typical longer asynchronous formats (~week/month) with optional single live kickoff/demo/collab/mentoring; choose real audience, fit/available starter and compatible Tools/Template, expected verified artifacts, cross-author reuse, participation conditions, rights/moderation and follow-up.

- [ ] Design consented recognition, optional social posts/hashtag, no requirement/social pressure, bounded approved incentives for genuine value not activity. Include nonfinishers and avoid interview fatigue.

- [ ] Zack approves venue or reasons for adjustment, concrete feasible first challenge candidate and costs/permissions; no mass launch, no automatic channel integration.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Lean venue established/owner-approved access, actionable evidence-led challenge brief and moderation process.

### M11D: Focused early event/network experiment and follow-up

> **Scope note:** Exercise actual small opportunity while learnings drive supply/UX. Pair challenge conditional on viable participants; no fabricated participation.
>
> **Dependencies:** M11B,M11C; released relevant dependencies only for claimed workflow. **Binding requirements:** D19 / S5-AC-19 / T-19 / R-19, D20 / S5-AC-20 / T-20 / R-20, D23 / S5-AC-23 / T-23 / R-23, D24 / S5-AC-24 / T-24 / R-24, D28 / S5-AC-28 / T-28 / R-28.

**Implementation checklist**

- [ ] Pick evidence-backed challenge or manual small exchange using supported current product/proof; approve brief, suitable timing/permission, support and outreach. Real invitation/pilot if feasible; if not, record constraints and adjust, no fake event or forced external contact.

- [ ] Support authors/consumers via existing venue/appropriate channels; selected build/reuse mix and optional session, verify actual artifacts/rights/quality before recommending/publishing. Capture actual participant feedback and gaps.

- [ ] Track attempted setup, completion/abandonment, genuine cross-author use and persistent supply, participant-led sharing permission, later reuse/relationships; attendance alone isn't network.

- [ ] Recruit appropriate participants and non-completers for learning with permission and prior contact awareness, record feedback and next demand/creator/Adoption Blocker hypotheses.

- [ ] Apply D1 gate with outcome evidence/limitations, useful content opportunity if actual proof, owner follow-up and growth of networks as ongoing operation.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual challenge/network exercise or explicit justified constrained attempt with useful next plan, not attendance quota.

## Release Band D1: Creator enablement and small networks

M11A–D; meaningful effort and learning, not conversion or event quotas.

- [ ] Review real creator hypotheses, approved enablement, founding publisher decisions and consented recognition where appropriate.

- [ ] Review evidence-backed cross-community atomic network or appropriate match attempt and focused challenge/Discord exercise or documented constraints; separate actual recurring value from candidates.

- [ ] Capture learnings and ask Zack which further creator/network/product opportunities to advance.

- [ ] Apply the common band gate checklist above; link actual evidence and Claude review, record Zack’s next-work decision and any independent approved work continuing. Verify billing status until cutover.

## Milestone 12: Organizational and commercial learning

Research FDEs/agencies and existing successful systems; private reuse and system-of-record hypothesis, rapid scoped blockers. No large sales/enterprise program.

### M12A: Organization mission templates and entity enrichment

> **Scope note:** Roles, repeated delivery patterns and economic/ownership context from diverse real sources.
>
> **Dependencies:** M9A,M7A,M8A. **Binding requirements:** D05 / S5-AC-05 / T-05 / R-05, D06 / S5-AC-06 / T-06 / R-06, D16 / S5-AC-16 / T-16 / R-16, D21 / S5-AC-21 / T-21 / R-21.

**Implementation checklist**

- [ ] Run real targeted mission across candidate agency/FDE/team archetypes including small and larger entities, case studies/job descriptions/websites/public repos/interviews where permitted; successful alternatives/homegrown accelerators high value.

- [ ] Map organization/person/role and legitimate relationship paths, identify engineer, approver, buyer/founder roles where actually evidenced, no guessing private relationships. Source and attribution preserved.

- [ ] Qualify repeated workflow/client reuse, cumulative time/economics/maintenance, handoffs, private IP and need for internal discovery/standardization, external host/constraints and unknowns. Develop tailored interview and alternative hypothesis, not pitch.

- [ ] Identify meaningful system-of-record value and internal network potential/other approach works; private→private handoffs and mobility candidate preserving current namespace constraints.

- [ ] Founder selects appropriate conversation/research action; capture real response/decline/no reply or evidence-based defer, not assume pilot.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Research concrete multi-client professional handover, internal curated discovery and exact release sharing between active paid Teams; independent private dependency access and client-specific source/derivation, publisher retention/recipient and publisher lapse constraints. Audit role/rights/ownership actual baseline via S4 M1C. Separate agency endpoint delivery from client composition of eligible shared Tools and from full remote Agents; qualify demand and paid willingness, not feature commitment.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual organization/role evidence and qualified learning opportunity with accurate private constraints.

### M12B: Design relationships, scoped pilot and extended-trial decisions

> **Scope note:** Learn before building, be willing to enable one useful narrow pilot fast if warranted; no broad enterprise roadmap.
>
> **Dependencies:** M12A,M8C. **Binding requirements:** D13 / S5-AC-13 / T-13 / R-13, D16 / S5-AC-16 / T-16 / R-16, D21 / S5-AC-21 / T-21 / R-21, D26 / S5-AC-26 / T-26 / R-26, D28 / S5-AC-28 / T-28 / R-28, D30 / S5-AC-30 / T-30 / R-30.

**Implementation checklist**

- [ ] Prepare founder design/pilot playbook using actual current supported product, one reusable capability/workflow and second engineer/engagement where feasible, agreed metrics/baseline/support, consent/data and ownership, timebox, feedback/decision and constraints.

- [ ] Consider extended trial duration/cost/entitlement expiry only case-by-case approved by Zack, verify actual billing support not build trial SaaS. Track commercial adoption type vs interest/engagement, no new pricing assumptions.

- [ ] With approval prepare or execute appropriate pilot conversation/assistance; if available record actual reuse, readiness, failure/support effort/economic signal and alternative explanations. If deferred/declined preserve reasons/unknown.

- [ ] Assess repeatability/generalizable case, evidence needed across other entities if possible, whether private namespace mobility/permission/handoff or other integration is real blocker; do not assume public reuse.

- [ ] Link actual product/market outcomes and proof only with consent; suggest next action and report capacity/WIP limits.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Compare current legal/access/workflow alternatives and scope one real supported pilot: consume-only exact version vs rights-authorized new independent client package; no whole-namespace or later version access. For managed endpoint hypothesis record credential/data ownership, target eligibility, actual deployment/support economics, consent and client use; M12/M19/M20 dormant until separately activated.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Real pilot candidate/preparation/approved attempt or justified defer, actual outcome/unknown and constraints.

### M12C: Adoption Blocker qualification and fast-track gate

> **Scope note:** First-class classification and escalation for concrete real adoption; activate only with owner-approved minimal change/contract review.
>
> **Dependencies:** M12A/B; M2C,M8B. **Binding requirements:** D01 / S5-AC-01 / T-01 / R-01, D12 / S5-AC-12 / T-12 / R-12, D13 / S5-AC-13 / T-13 / R-13, D21 / S5-AC-21 / T-21 / R-21, D25 / S5-AC-25 / T-25 / R-25.

**Implementation checklist**

- [ ] Define blocker playbook fields: participant/use case/willingness, exact observed limitation, current product version, why prevents meaningful adoption, workaround or alternative, expected smallest fix/verification, priority/cost/risk and controlled follow-up.

- [ ] Evaluate actual candidate (or labeled internal mechanics example if none qualifies), distinguish annoyance/request from true blocker; ask focused research and compare other entities where practical, avoid invented stakeholder.

- [ ] Prepare combined portfolio choice: advance existing Stage 3 slice, select scoped S4 core work, qualify/approve a dormant candidate after actual dependencies, Stage 5 adjustment, defer/no build. Preserve other commitments; full four-file escalation for security/APDS/billing/cross-repo.

- [ ] Ask Zack explicitly before moving on; record decision, follow-up expectations, and actual change only after companion scope/review. No promise to external party before authorization.

- [ ] Update maturity/visibility constraints and next version-linked proof needs, monitor billing independent deadline.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Present precise blocker/evidence, real alternative, smallest scoped native fix or S4 dormant candidate (both active Teams, independent required dependencies, source rights/lapse boundaries or managed hosting as applicable), owner/cost/security/verification and revisit; no broad transfer/hosting promise or activation by this qualification.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Owner-reviewed adoption blocker decision and actual dependency/plan handoff, no automatic feature commitment.

## Milestone 13: Ecosystem relationships and interoperability intelligence

Partner/category-building even without pain, including competitors. Bound help to actual mutual needs; not broad custom integration service.

### M13A: Ecosystem Affinity Hypothesis and partner discovery

> **Scope note:** First-class positive-sum relationship/infra classification, small and emerging builders as well as more established.
>
> **Dependencies:** M7A,M8A,M9A. **Binding requirements:** D06 / S5-AC-06 / T-06 / R-06, D11 / S5-AC-11 / T-11 / R-11, D16 / S5-AC-16 / T-16 / R-16, D22 / S5-AC-22 / T-22 / R-22, D25 / S5-AC-25 / T-25 / R-25.

**Implementation checklist**

- [ ] Research actual candidate projects/people across MCP ecosystem, agent hosts/frameworks, visual/runners/registries/standards, infra/router/eval etc; investigate their current approach and aspirations including doing well. Confirm evidence, actual categories/technology and constraints.

- [ ] Draft affinity hypothesis with mutual benefit, possible collaboration at different depths, category vs product adoption vs infrastructure and distribution, suspected overlap or counterevidence; no assumed support/partnership.

- [ ] Prepare founder tailored learning conversation such as early visionary or competing APDS/format builder; think of appropriate help/example interoperability without forcing AgentPM; obtain owner contact/permission.

- [ ] Record actual response/no reply/defer, relationship history and knowledge, relevant content or Stage 4 proposals incl independent category discovery reference candidate not installable by default.

- [ ] Select concrete small collaboration candidate based on actual value/feasibility, constraints and what would be learned, not company future size or followers.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Research distinct ecosystem profiles including maintainers of MCP servers, independent readers, visualization/documentation and non-runner infrastructure. Compare real role/versions/evidence and mutual value, first Claude bridge vs genuinely distinct qualified M16 pilot; no assumption native APDS adoption or partnership.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Real affinity research and reviewed mutual-value opportunity/appropriate action.

### M13B: Bounded integration experiments and Stage 4 review gate

> **Scope note:** Respect current Manager/Registry/Runner/APDS/third-party trust; separately scope actual pilot, no broad interop commitments.
>
> **Dependencies:** M13A,M2C; actual S3 M1F/M1G/M2C/M11A–D and relevant released contracts if implemented. **Binding requirements:** D01 / S5-AC-01 / T-01 / R-01, D21 / S5-AC-21 / T-21 / R-21, D22 / S5-AC-22 / T-22 / R-22, D25 / S5-AC-25 / T-25 / R-25, D29 / S5-AC-29 / T-29 / R-29.

**Implementation checklist**

- [ ] Describe smallest candidate technical collaboration (compatible Component use, MCP-backed composition, ordinary supported SDK consumption, alternate APDS concept/example or migration/adapter proof), ownership/consent, effort/timebox, expected appropriate evidence, no permanent support promise.

- [ ] Check exact current Stage 3 product and actual standard/reader/auth/trust constraints, 1.0-compatible or private local candidate only until necessary freeze. Don't repurpose external code without rights or claim native support from concept.

- [ ] Explicitly present option to Zack: select approved S4 core slice or qualify/activate narrow dormant pilot vs defer, actual dependencies and existing plan implications; separate activation and companion spec gates; don't wait for full Stage 3 nor precommit all Stage 4.

- [ ] Where feasible execute bounded supported experiment with actual proof/review and external consent; if unavailable demonstrate supported internal workflow separately and note partner unconfirmed, or record no worthwhile test.

- [ ] Apply D2 gate with actual opportunity and next action, package/mobility/infra constraints, billing date and proof handoff. Preserve emerging/category collaboration even without immediate AgentPM adoption.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Test integration discovery/curation opportunity against actual edge (Template, guide, bridge, independent exporter/reader etc.). Badge deliberately added to authorized README/repo itself candidate submission; verify identity, supported operation/version, evidence and human moderation/removal/spoof/duplicate handling before listing, no separate required form/account, no execution of untrusted code or endorsement. Route S4 M9 or dormant M16 scope; distinguish Founding Publisher.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Explicit owner interoperability gate, actual scoped proof/decision or reason not, honest external relationship status.

## Release Band D2: Organizational and ecosystem learning

M12A–C and M13A–B; no unapproved integration work.

- [ ] Review actual organization/relationship research, pilot/trial criteria, Adoption Blocker evidence and owner response; preserve private boundaries.

- [ ] Review ecosystem affinity and scoped mutual value/compatibility experiment or justified defer, including actual version limits.

- [ ] G5/G6: explicitly ask Zack to select a verified S4 core slice or consider qualified dormant candidate, advance prerequisite, or defer; no implementation or activation implicitly authorized.

- [ ] Apply the common band gate checklist above; link actual evidence and Claude review, record Zack’s next-work decision and any independent approved work continuing. Verify billing status until cutover.

## Milestone 14: Category narrative, proof and early distribution

Operate founder-first and proof-led while Stage 3 publishes useful incremental artifacts. No requirement to wait for complete Developer flagship. Reuse real outcomes and exact release evidence.

### M14A: Living narrative and editorial opportunity templates

> **Scope note:** Learn language/problem and category POV from actual intelligence; not generic marketing content calendar.
>
> **Dependencies:** M2A,M8A,M9B as evidence available. **Binding requirements:** D06 / S5-AC-06 / T-06 / R-06, D11 / S5-AC-11 / T-11 / R-11, D16 / S5-AC-16 / T-16 / R-16, D23 / S5-AC-23 / T-23 / R-23.

**Implementation checklist**

- [ ] Review working Marketing positioning/taxonomy, actual problem/alternatives and language from bank, Stage 2 current docs; maintain linked narrative insights/counterevidence and audience education needs. Preserve Agent Package vs Component/Template, Manager/Registry/Runner/APDS, honest compatibility and category bigger than AgentPM.

- [ ] Define editorial playbook by audience and intent (category concept/technical proof/creator/ecosystem/product and timely learning), distinct from pure customer discovery. Narrative can stand alone without AgentPM.

- [ ] Select actual opportunity and draft brief title/hook/angle/keywords/POV/narrative/real cited proof/limits/rights; founder/Planner editorial decisions; preserve existing blog pipeline **Claude outline → Codex draft → Claude polish → Zack final approval/publish authorization** (consult actual PIPELINE.md), no unconsented research or fake quotes.

- [ ] Create useful approved content or proof candidate from actual evidence, verify claims and permissions; define feedback/follow-up. Targeted docs/onboarding clarification only separately authorized when confusion evidenced, no broad redesign.

- [ ] Record editorial feedback and candidate revised language, evidence-only if not publishable.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Use outcome-first audience and scenario brief with comparable job/inputs/alternatives, comprehension and CLI-specific trust for nondeveloper as well as developer users. Identify real current claims vs conceptual illustration; targeted message/site updates, not redesign.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual linked category insight and reviewed usable brief/approved artifact or explicit publication constraint.

### M14B: Proof library and Stage 3 release handoffs

> **Scope note:** Use M1B and actual release proof, build linked reusable quick/short/deep assets; no claims from unreleased candidate.
>
> **Dependencies:** M2A; actual relevant S3 verified band output. **Binding requirements:** D01 / S5-AC-01 / T-01 / R-01, D17 / S5-AC-17 / T-17 / R-17, D23 / S5-AC-23 / T-23 / R-23, D24 / S5-AC-24 / T-24 / R-24.

**Implementation checklist**

- [ ] Align exact M1B/actual M18C/M19C proof records, versions/config and prerequisites, reproducibility, claim limits, technical vs product outcome vs independent external, privacy and refresh history/ownership.

- [ ] Catalog actual released proof(s) suitable for audience: e.g. current reusable Tools/first-run readiness, later real TUI interaction, local/MCP Template, GitHub B5 and Developer B8 when accepted. Verify exact release; no fake speed or conformance guarantees.

- [ ] Create appropriate quick visual/recording, short complete workflow and deeper tutorial/explanation from useful actual proof where relevant; preserve linked versions/permissions/limits, optional creator consented spotlight.

- [ ] When available, evaluate verified Stage 3 D05/D20/D34 per-Tool security evidence for concise standardized before/after or terminal/diagram proof (network, file access, subprocess, credential restrictions, expanded-capability version review if actually adopted). Use only equivalent verified workflows, exact platform/backend/released configuration, actual policy and allowed/denied result; clearly distinguish package declaration, consumer grant, runtime enforcement and residual risk, plus trust in the CLI itself. Candidate-only or deferred work is not a public benefit claim; record explicit gap and proceed with other useful released proofs. No extra campaign requirement.

- [ ] Review with Zack/Planner and Claude for factual/version alignment; link existing proofs not duplicate Stage 3 corpus. Capture artifact references and refresh triggers; do not market every release.

- [ ] Send actionable proof packet to targeted campaign queue; actual delivery/relevance feedback later. Proof of first-party demo not user adoption.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Seed reusable recognizable before/after family from verified existing product now; side-by-side terminal GIF/clip and static/reduced-motion equivalent where helpful, standalone and progressive quick/short/deep proof linked to actual releases, requirements/permissions/cost/trust limits. Reuse S3 M1B and S4 M10; do not market planned behavior as proof.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Version-linked real proof and reusable asset depth(s), safe editorial/refresh ownership.

### M14C: Source/channel catalog and founder participation queue

> **Scope note:** Supports authentic direct conversations, specific segments and timely relevance; no autopost or DMs.
>
> **Dependencies:** M6D,M8B,M14A. **Binding requirements:** D06 / S5-AC-06 / T-06 / R-06, D12 / S5-AC-12 / T-12 / R-12, D13 / S5-AC-13 / T-13 / R-13, D23 / S5-AC-23 / T-23 / R-23, D24 / S5-AC-24 / T-24 / R-24.

**Implementation checklist**

- [ ] Catalog distinct source vs channel roles and overlap, seed personal/brand channels, GitHub/Reddit niches, relevant X/Bluesky, blogs/forums, TikTok/YouTube/Instagram for distribution where useful, community/partners/events; record audience/job/segment, allowed access/norms and evidence.

- [ ] Add owner-approved social/community links to the global footer on `agentpackagemanager.com` in `agentpm-web`. Confirm canonical destinations and which brand or founder accounts are appropriate; include only channels that exist and are ready to link. Reuse the established footer styling with accessible link labels and responsive spacing; verify destinations and keyboard/mobile behavior. This is a website navigation update, not social posting or API integration.

- [ ] Run actual targeted channel/participation mission, timely developments/trending X if accessible filtered for AgentPM relevance, useful discussion and founder connections, multiple candidate channels; no trend chasing or competitor attacks.

- [ ] Configure participation action/playbook with concrete URL/context/why, source/date/recency, relevant audience and prior contact, suggested response/follow-up and approved proof where relevant, permission and account.

- [ ] Owner chooses actual appropriate authentic response(s), not every response link or marketing. Record actual permitted post/comment/conversation reference or no action; personalized followup when meaningful, avoid excessive contact and newsletter by default.

- [ ] Use actual outcomes and attribution to refine channel priority, preserve useful relationships and source candidates; record permission and no automated social action.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Include external public discovery MCP + shared bootstrap Skill as distribution channel: Codex/Claude first-class setup, relevant MCP directories and education/proof-led outreach when verified. Founder participation early; record channel/permission and real audience relevance, not quotas.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual channel evidence and founder-managed participation queue/appropriate real action, source/channel independent.

### M14D: Small proof-led mini-campaign and distribution learning

> **Scope note:** Target actual job/audience and proof, adapt multiple depths across appropriate channels, not large launch or automatic posting.
>
> **Dependencies:** M14A–C,M8C; appropriate actual proof available. **Binding requirements:** D13 / S5-AC-13 / T-13 / R-13, D23 / S5-AC-23 / T-23 / R-23, D24 / S5-AC-24 / T-24 / R-24, D26 / S5-AC-26 / T-26 / R-26, D28 / S5-AC-28 / T-28 / R-28.

**Implementation checklist**

- [ ] Select actual qualified audience/job/category opportunity, desired meaningful outcome, proof/asset and channel segments, founder vs brand roles, adaptable cross-post depth and CTA, timing/followup, constraints/cost/authorization.

- [ ] Prepare real context-specific mini-campaign with direct useful proof (e.g. actual MCP Template demo/setup, package reuse or TUI recording when verified), supporting blog/docs/short clip or conversation; no unsupported timing or claims.

- [ ] Zack authorizes specific publication/outreach, perform as appropriate, log actual artifacts/accounts/URLs/allowed screenshots; if no relevant proof yet, prepare but defer release with reason; use earlier verified useful proof if appropriate.

- [ ] Measure actual available reach vs qualified conversations/activation/independent use/unknown attribution; record effort and negative outcomes, relevant original-source followups and learning. No forced newsletter/paid campaigns or attributed conversion assumption.

- [ ] Apply D3 handoff (with M15 research as available), share durable asset/feedback, next opportunity, Stage 3/4 candidates and billing deadline/cutover status.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Select actual relatable job proof (business/operations, nontechnical enterprise or vibe coding as appropriate), link quick/short/deep and independent versus conceptual evidence; measure comprehension/next action/unknown. Existing proof may ship early; additional official Template claims require proven flagship plus follow-on release.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual small proof-led attempt or justified approval constraint and honest outcome/learning; durable campaign records.

## Milestone 15: Agent-mediated distribution and reuse-aware infrastructure learning

Test hypotheses inside actual existing workflows. Stage 4 implementation approval distinct; don't wait for new public MCP to begin learning.

### M15A: External coding-agent discovery, reuse suitability and publishable moments

> **Scope note:** Explore actual usage patterns and easy setup, public vs scoped private; current-product dogfood rather than premature integration build.
>
> **Dependencies:** M13A,M10A,M2C. **Binding requirements:** D17 / S5-AC-17 / T-17 / R-17, D22 / S5-AC-22 / T-22 / R-22, D24 / S5-AC-24 / T-24 / R-24, D25 / S5-AC-25 / T-25 / R-25, D29 / S5-AC-29 / T-29 / R-29.

**Implementation checklist**

- [ ] Run actual research/interview mission about coding-agent tasks, MCP/Skills/setup, when a reusable capability arises vs one-off generation, existing successful alternative and potential publication. Separate AgentPM-aware Developer audience from indirect discovery audience.

- [ ] Exercise current supported discovery/inspection/consumption for a real job with appropriate owner-approved coding agent or SDK/CLI; compare fit vs generation, partial match and no-match, actual manifest/version/license/health/input/output/dependency/readiness constraints, no unsupported install/run claim.

- [ ] Design progressive capability/use cases public read-only then scoped auth/access, reuse evaluation, consumption and optional prep/publishable moment. Private organization work stays authorized and local/private if appropriate, no automatic publication.

- [ ] Review actual Stage 3 M2C and needed M11A–D secure API info, current search and possible pgvector; scope candidate Stage 4 discovery MCP/Skills setup/independent consumption and hybrid FTS+semantic benchmark (privacy, relevance, cost, actual extension) only after explicit owner choice.

- [ ] Log actual friction and source/marketing/interview opportunities, proof evidence, next decision. No Stage 5 dependency on full Stage 4 completion.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Evaluate first-class R1 MCP + shared independently obtainable Skill (no account/CLI initially); observe agent recognition, follow-up/abstention and progressive native CLI/auth when relevant. Verify actual host setup, all-kind relevance, dependency/composition and no DIY install/lock/publish; record R2/R3 supported paths and real consumption/delegation with optional different provider/model only if verified. Developer reuse is optional and shared guidance, not bootstrap dependency.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual workflow evidence with meaningful constraints and owner S4 scope/selection decision, publishing hypothesis not authorization.

### M15B: Reuse-aware orchestration/capability routing hypothesis

> **Scope note:** Investigate existing AI routers/gateways/task orchestration, possible reuse-aware decision layer; not build a router or claim saved tokens.
>
> **Dependencies:** M13A,M15A,M2C. **Binding requirements:** D21 / S5-AC-21 / T-21 / R-21, D22 / S5-AC-22 / T-22 / R-22, D25 / S5-AC-25 / T-25 / R-25, D26 / S5-AC-26 / T-26 / R-26, D28 / S5-AC-28 / T-28 / R-28, D29 / S5-AC-29 / T-29 / R-29.

**Implementation checklist**

- [ ] Research specific relevant providers/architectures and candidate founders, their actual supported behavior, distinction between choosing model and choosing whether a reusable capability satisfies task. Evidence vs possible fit even if no problem.

- [ ] Form affinity and bounded hypothesis/experiment comparing equivalent task generation vs actual suitable existing package; include search/inspection/integration/adaptation, time/quality/reliability, maintenance/security, token/cost when observable; same constraints and explain unknowns.

- [ ] Run real bounded comparison where authorized and useful with actual supported capabilities, record exact versions/model/inputs (private redacted) and outcomes incl reuse worse; if cannot comparable, record and propose narrower experiment.

- [ ] Consider genuine founder/technical conversation and small proof/pilot/Stage 4 candidate; explicit Zack gate and actual dependencies. Do not build AI router, promise integration or universal cost benefit.

- [ ] If actual results support, prepare honest proof-led campaign angle/limitations and possible agent-mediated distribution; otherwise preserve counterevidence and learning.

- [ ] Apply D3 supplemental owner review and update portfolio (M2C).

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Compare actual job fit and total effort/cost/quality/rights incl search/inspection/adaptation/setup against generation/manual; external complete-Agent delegation may use another model/provider but never claim savings without evidence. Capture no match or unknown as useful; no forced search/router or candidate activation.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Evidence-backed infrastructure hypothesis and actual comparative finding or justified limitation, not guaranteed savings.

## Release Band D3: Proof-led category and distribution

M14A–D and M15A–B; use actual released product proof.

- [ ] Validate version-linked evidence, existing blog pipeline, approved content/targeted participation/campaign and feedback; ensure no private evidence or unsupported claims in public material.

- [ ] Review actual agent-mediated discovery and reuse-aware experiments, setup/matching/rights, possible scoped Stage 4 opportunities and honest comparative evidence.

- [ ] G6: use actual S3 proof bands as available and ask Zack for next action; verify M16A early collection status/coverage before affected exposure (not after).

- [ ] Apply the common band gate checklist above; link actual evidence and Claude review, record Zack’s next-work decision and any independent approved work continuing. Verify billing status until cutover.

## Milestone 16: Internal measurement, synthesis and experiments

M16A advances immediately after M2B; data collection earlier than deep analysis. Follow actual Stage 3 instrumentation, do not build separate analytics contract.

### M16A: Early intentional event collection and coverage gate

**M2B handoff (2026-12-29):** The private M2B `coverage-work.md` and `adoption.json` carry the exact accepted dictionary/gap sources, owner/date/target band, bounded M18A-1 steps and explicit source/privacy/performance/verification limits. Apply that handoff when this slice is selected; existing unverified delivery/retention stays unknown, and no collection/API or M16A implementation is claimed by M2B planning. The owner retained the early coverage checkpoint while selecting M2C next.

**Complete (2027-01-01):** Private `agentpm-dev/intelligence/records/2026-12-26-marketing-learning/m16a/README.md` records the accepted source/deployment/settings audit, bounded owner-run live receipt, canonical metric/gap dispositions, approved retention handling/maintenance and exact evidence limits. Three guard findings were fixed; the owner reports passed Claude re-review with no additional findings and gives final acceptance. All thirteen checklist items and G3's January 2 coverage checkpoint are closed early. Future profile review and event-cleanup verification remain tracked for January 31 and February 3; acceptance does not assert future expiry or deletion. No new collector, identity join, public metric/rank/Health or APDS change, completed S3 M18A or later milestone is claimed. January 4's finish-current-work-then-billing rule remains in force.

> **Scope note:** Start early prior to relevant exposure; implement/coordinate only M1E-approved necessary instrumentation through Stage 3 M18A actual affected bands.
>
> **Dependencies:** M2B (advance as early as justified). **Binding requirements:** D01 / S5-AC-01 / T-01 / R-01, D04 / S5-AC-04 / T-04 / R-04, D26 / S5-AC-26 / T-26 / R-26, D27 / S5-AC-27 / T-27 / R-27.

**Implementation checklist**

- [x] Revisit [S3 M1E gap routing](../2026-12-24-proof-and-flagship/m1e-measurement-plan.md#gap-routing) — GAP-01–08: use the canonical per-gap table as the coverage register; verify approved M18A outcomes or explicitly carry manual/deferred/not-collected status and the next owner/date/trigger. Revisit before each affected exposure.

- [x] Use actual M1E versioned dictionary and current telemetry/audit; map factual events and stable private actor/purpose tags, explicit source/coverage/denominator. Distinguish install/readiness/actual execution/reuse/publication/generation/unknown.

- [x] Coordinate M18A relevant small changes in affected repos before campaign where feasible: nonblocking optional collection, no critical path network, optout/consent/retention, errors/dedup/version; no raw prompts/queries/code/tool inputs/secret/private contents by default. **Current disposition:** audit existing behavior; no collector change needed for this slice. Pre-existing bounded after-commit Registry delivery latency and actual hosted retention remain explicit limitations; actual settings and owner gap dispositions are accepted; future expiry/deletion remains unverified.

- [x] Inspect possible optional voluntary contextual fields at creation/namespace, usefulness vs friction and scope, request Zack approval if justified; never require or silently link private/external identities. **Disposition:** not justified for this coverage question; no new field or identity link.

- [x] Test actual affected commands/current CI, privacy/zero collection when disabled, network unavailable, local execution behavior/overhead benchmark with threshold agreed, dedup and coverage. Existing counts/health/rank and older versions unchanged unless intentional. **Evidence:** existing native analytics suites and new offline coverage guards pass locally; exact commands and initial environment failures/reruns are private. No product code or collector changed, so no new-instrumentation overhead benchmark applies or is claimed; hosted CI and production latency are not inferred from local tests.

- [x] Capture authorized export/API or aggregate/fixture plus dictionary source, actual supported coverage/unknowns; expose only permitted minimal fields, no direct production DB dump. Stage 5 consumes measured observations not made-up denominators.

- [x] Owner review actual coverage before relevant product campaign, decide missing signal or accepted blind spot; not blanket gate for early research or unrelated release.

- [x] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [x] Execute the G3 early coverage checkpoint as soon as M2B/S3 M1E are accepted; do not wait for M15 or E1. Confirm dated checkpoint and target S3 release/band with Zack, record actual instrumentation status and approve any explicit blind spot before relevant exposure. Use S3 M18A scoped work with its contracts/verification; do not duplicate implementation in the intelligence repo.

- [x] Apply Jan 2 or earlier affected exposure G3 exact GAP-01–03 owner/target band, privacy/retention/deletion and explicit blind spots; GAP-08 unknown, later GAP-04/07 reviews. Optional S4 M2D search journey/outcome is not approved by M1E alone; no raw private prompts/search queries or retrospective reconstruction. Coordinate S4 M1D and S3 M18A-1 only under explicit permission.

**Verification and handoff**

- [x] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [x] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [x] **Exit gate:** Measured/approved event contract and verified early collection coverage or explicit not-collected choice; product-code scope reviewed.

### M16B: Authorized internal intelligence ingest and Magic Moment learning

> **Scope note:** Combine permitted sparse product signals/actual inventory with external bank, not separate analytics platform.
>
> **Dependencies:** M16A,M7A,M8C. **Binding requirements:** D05 / S5-AC-05 / T-05 / R-05, D26 / S5-AC-26 / T-26 / R-26, D27 / S5-AC-27 / T-27 / R-27, D28 / S5-AC-28 / T-28 / R-28.

**Implementation checklist**

- [ ] Implement bounded authorized export/API or verified manual load, event dictionary version and stable package identity, date/actor scope/purpose tags and source/denominator/coverage, dedup and error handling; no private payload or raw sensitive queries.

- [ ] Compute narrow useful summaries for acquisition/product/network/ecosystem/market/operational areas, product vs network and first-party/test/proof/external/unknown cohorts. HVA/LVA scoped to job/participant; do not assume hits/signups/install=actual magic.

- [ ] Analyze observable paths to useful first use/creator reuse/org reuse/Developer/Harness and where blind; permitted optional feedback/interview corroboration. Distinguish no data from zero; no guessed user linkage across platforms, conditions and version-specific limitations.

- [ ] Use actual sparse available internal records, compare with external evidence and actual outcomes, proposed follow-up/measurement request if needed, not fabricate conversion/retention.

- [ ] Show authorized views/report/links, performance/cost and privacy tests; source-specific access and deletion enforced. Record actual known limits and owner learning review.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Ingest only authorized S4 search/outcome evidence if actually collected; purpose/visibility/retention/deletion and known denominators, observed success/partial/no-fit/failure vs unreported follow-up unknown, no abandonment inferred from missing event. Reuse existing data contracts, no tracking by default.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual permitted internal intelligence and qualified path/coverage analysis, privacy-safe link to bank.

### M16C: Hidden-package relationships, qualified zeroes and challenge/match synthesis

> **Scope note:** Deterministic graph-like internal relationship evidence vs inferred complementary supply; no public graph/recommender.
>
> **Dependencies:** M16B,M10A. **Binding requirements:** D05 / S5-AC-05 / T-05 / R-05, D17 / S5-AC-17 / T-17 / R-17, D19 / S5-AC-19 / T-19 / R-19, D20 / S5-AC-20 / T-20 / R-20, D26 / S5-AC-26 / T-26 / R-26, D27 / S5-AC-27 / T-27 / R-27.

**Implementation checklist**

- [ ] Load actual approved package/version/declared dependency/composition records and permitted observed use/maintenance signals; distinguish visibility, deterministic relationship, actual independent use, inferred complement and first party.

- [ ] Investigate apparent zeroes: actual observed failure/no result vs unobserved, alternatives/access/supply/history/compat/trust/discovery/usage unknown; qualify with actual inventory/external job evidence. Preserve incomplete data and hypothesis.

- [ ] Synthesize real internal+external job clusters/possible challenge, complimentary package or gaps/heavy overlap, match/creator/integration opportunity; review quality and avoid inference of interaction from dependencies alone.

- [ ] Expose linked evidence/report; actual accessible first-party source fine but cannot show independent reuse without evidence. Test private namespace exclusion, version/link correctness and missing coverage.

- [ ] Owner decides next proposed mission/challenge/response or evidence-only; no automated network recommendations to users, document incremental improvement that helped.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Assess permission-aware composition both directions, qualified zero/no-fit vs inaccessible/unknown/stale supply and actual task; use permitted evidence, no unauthorized dependency/namespace relationship leakage or hidden ranking changes. Route smallest response or explicit no work.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual combined analysis with qualified zero or coverage gap, reviewed response and no fabricated network.

### M16D: Hypotheses/experiments, founder feedback and review cadence

> **Scope note:** First-class evolving logical records drive missions and later selection; build only decision-oriented functionality.
>
> **Dependencies:** M8C,M16B; M16C when relevant. **Binding requirements:** D01 / S5-AC-01 / T-01 / R-01, D11 / S5-AC-11 / T-11 / R-11, D12 / S5-AC-12 / T-12 / R-12, D13 / S5-AC-13 / T-13 / R-13, D15 / S5-AC-15 / T-15 / R-15, D28 / S5-AC-28 / T-28 / R-28.

**Implementation checklist**

- [ ] Implement hypothesis version/history, evidence support/counter/unknown, state/next question/related domain/cluster/entity; preserve contrary evidence and rational revisions.

- [ ] Implement experiment record hypothesis/opportunity, intervention/comparison, expected indicators and limits/baseline/cost/stop conditions, linked missions/actions/outcomes and actual result/attribution/alternative explanations/decision; use same approval gates not redundant automation.

- [ ] Capture founder feedback on research relevance/wrong match/agent usefulness/claims and response playbook effectiveness, linked config/profile; suggest next mission or revise playbook with owner approval, no automatic rules suppressing future demand.

- [ ] Run actual experiment/learning example (e.g. actual response attempt, comparative dogfood or challenged hypothesis), document positive/negative/inconclusive and outcome feeds next mission proposal without unauthorized execution.

- [ ] Add scheduled/owner-triggered daily briefing and weekly/periodic synthesis/learning handoff using actual bank data, pending work and source/coverage limits; configurable cadence, no busywork.

- [ ] Apply E1 gate and produce combined portfolio review handoff with actual stage readiness, blockers, dogfood/measurement and billing; Zack explicitly selects next scope/Stage 4 decision.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Run comparable S4 evidence-based experiment (scenario comprehension, relevant discovery/reuse/interop or qualified adoption/paid hosting case), record actual baseline/alternatives, confidence/negative/unknown, exact scope/owner/cost/revisit. G7 founder decision, candidate dormant unless explicitly activated.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** First-class living learning loop with actual experiment/feedback, recurring handoff and E1 pilot.

## Release Band E1: Measurement and intelligence learning

M16A–D; M16A advances at G3, not deferred to this band.

- [ ] Verify dated early coverage record, S3 M1E/M18A scope, actual instrumentation/privacy/nonblocking checks and explicit collection gaps; no hindsight reconstruction.

- [ ] Review authorized internal intelligence, first-party vs independent Magic Moments, qualified zeroes and hidden relationships; combine with external evidence.

- [ ] Review hypotheses/experiments and outcomes with actual feedback and owner portfolio decision.

- [ ] Apply the common band gate checklist above; link actual evidence and Claude review, record Zack’s next-work decision and any independent approved work continuing. Verify billing status until cutover.

## Milestone 17: AgentPM as an internal operating tool — progressive dogfooding

M17A should begin during early sample or B1, not after all other milestones. Continue through every relevant band, use actual ordinary AgentPM components when useful and improve them; do not build private pipeline that cannot use AgentPM.

### M17A: Early actual reusable capability trial

> **Scope note:** Find real suited existing AgentPM capability and try normal CLI/SDK/Tools/Skills/Harness where supported; compare against existing approach.
>
> **Dependencies:** M1B/M4A as appropriate; actual supported capability + trust boundary; can advance at B1. **Binding requirements:** D02 / S5-AC-02 / T-02 / R-02, D04 / S5-AC-04 / T-04 / R-04, D09 / S5-AC-09 / T-09 / R-09, D29 / S5-AC-29 / T-29 / R-29.

**Implementation checklist**

- [ ] Revisit [S3 M1E gap routing](../2026-12-24-proof-and-flagship/m1e-measurement-plan.md#gap-routing) — GAP-05: use the accepted M1B proof method for exact selected-job correctness; retain broader observed/reported outcome and reuse signals separately, and distinguish a trial/demo from recurring operational dogfooding.

- [ ] Audit actual current local/released inventory and Stage 3 useful Tools as ready; identify small suitable research/retrieval/normalization/document or preparation function. Use actual Manager and supported Package/Component semantics, not forced Harness or unreleased official APDS.

- [ ] Evaluate available alternative Codex/Claude/normal tool workflow for same task, define comparable bounded real inputs/job and quality/security/cost/effort criteria, approved spend and private data restrictions.

- [ ] Execute ordinary AgentPM capability on actual work in authorized environment, record exact selected artifact/version/local status, outputs/quality and constraints vs alternative; evidence of useful pipeline integration or failed fit. Review with Claude/Zack.

- [ ] Use least privilege, no public/private context leakage, preserve fallback; no exposure of protected model/Tool secrets. Document integration points and decision to keep/refine or change.

- [ ] If blocker discovered, record exact reproduction and route to portfolio (Stage 3/4 or Stage 5), owner decides whether to fix now; no forcing all workflows or claiming conceptual usage.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Consider verified available S4 MCP+Skill/native reuse/import/bridge when useful for actual work, not mandatory AgentPM use; document not selected vs real use and comparison with current manual/SDK/coding-agent approach.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Actual AgentPM execution on real job and measured/comparable result or explicit scoped blocker with owner action.

### M17B: Progressive profile/component reuse and comparative improvement

> **Scope note:** Iterate during B–E when suitable capabilities emerge; no reinvention of ordinary AgentPM contracts.
>
> **Dependencies:** M17A; actual relevant S3 released/local capabilities; M6D or app integration as needed. **Binding requirements:** D09 / S5-AC-09 / T-09 / R-09, D13 / S5-AC-13 / T-13 / R-13, D25 / S5-AC-25 / T-25 / R-25, D28 / S5-AC-28 / T-28 / R-28, D29 / S5-AC-29 / T-29 / R-29.

**Implementation checklist**

- [ ] Revisit [S3 M1E gap routing](../2026-12-24-proof-and-flagship/m1e-measurement-plan.md#gap-routing) — GAP-05/GAP-08: revisit actual useful outcomes and same-project/cross-project/cross-version/cross-author signals without claiming strict unchanged-capability proof or independent adoption from weaker evidence.

- [ ] Assess actual candidate AgentPM capabilities from each relevant band (bank queries/retrieval, source adapters, Skill workflow, Knowledge of allowed docs, Profile, synthesis Loop/Agent or ordinary tool) and current limitations.

- [ ] Approve narrow integration/proof or reuse through standard CLI/SDK/normal Harness, real task and config profile; application holds authority, no privilege given to agent or special runtime/parallel resolver.

- [ ] Re-evaluate compared to baseline or earlier AgentPM attempt, actual evidence/quality/time/cost and failure/fallback/coverage. Record where AgentPM brings value and where Codex/Claude remains best; consider A/B comparison not required duplicating all jobs.

- [ ] For needed product improvements prepare scoped M1D or separate work item, Stage 4 review gate if relevant; verify resulting supported version before claim.

- [ ] If capability not internal fit but independently useful, consider first-party package contribution using actual demand/quality/provenance/rights and owner/Claude gate. Exclude all private evidence and credentials; no forced publish.

- [ ] Review actual pipeline retained usage and next potential integration, regression tests for alternate profile and output/provenance equivalence.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] When actually useful, compare native complete Agent delegation possibly using distinct provider/model, Skill/wider component or import/bridge; include real total setup/cost/quality/reliability and rights, no inferred savings or external adoption.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Real comparative improvement/decision and continued appropriate actual AgentPM use; concrete product/package lessons.

### M17C: Dogfooding evidence and repeatable operating practice gate

> **Scope note:** Make useful internal usage a durable practice; proof separate from external validation.
>
> **Dependencies:** M17A/B,M16D. **Binding requirements:** D01 / S5-AC-01 / T-01 / R-01, D23 / S5-AC-23 / T-23 / R-23, D25 / S5-AC-25 / T-25 / R-25, D28 / S5-AC-28 / T-28 / R-28, D29 / S5-AC-29 / T-29 / R-29, D31 / S5-AC-31 / T-31 / R-31.

**Implementation checklist**

- [ ] Revisit [S3 M1E gap routing](../2026-12-24-proof-and-flagship/m1e-measurement-plan.md#gap-routing) — GAP-05/GAP-08: retain actual recurring internal operational use and its outcomes distinctly from repeated tests/demos; record exact evidence strength, reuse form, blind spots and next review, without implying independent adoption.

- [ ] Catalog actual AgentPM-supported workflows retained/attempted and reasons, exact artifact versions, costs/results/limits and observed benefit; record fallback and missed expectations honestly.

- [ ] Identify suitable reusable proof assets/Component or product opportunity and sharing permissions. Do not advertise unsupported capability/reuse pricing or external success; if unsuitable for app may still be independently valuable with verified scope.

- [ ] Provide per-milestone dogfood assessment links, actual profile/config docs and stable verification case for next changes, regression/quality review and continuing owner/cadence.

- [ ] Bring evidence and Stage 3/4 implications to Zack/Planner portfolio review, decisions on keep/iterate/publish/defer, actual budget and next priorities.

- [ ] Apply E2 gate only with required actual real usage or explicit material scope change/reopened blocker, not just review checkboxes.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

- [ ] Record exact tested S4 release/limits and actual internal improvement or counterevidence; link scoped proposal/defer and next measurement to M1D/E, distinguish dogfood from independent proof.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Reviewed evidence of genuinely useful AgentPM use and continued improvement practice.

## Release Band E2: Actual AgentPM dogfooding and iteration

M17A–C; M17A starts at B1 or earlier.

- [ ] Verify actual appropriate AgentPM usage, version/inputs, fair comparison and actual usefulness/limits, not a forced adoption or fixture.

- [ ] Document publishable versus internal-only capability, follow-up package/Stage 3/4 candidates and fallbacks, rights/security and cost.

- [ ] Confirm next prioritized improvements with Zack and preserve usable non-AgentPM workflows.

- [ ] Apply the common band gate checklist above; link actual evidence and Claude review, record Zack’s next-work decision and any independent approved work continuing. Verify billing status until cutover.

## Milestone 18: Integration, acceptance and continuing operations

Finite acceptance without guaranteed network or business outcomes. Operational system and required real technical evidence, billing cutover mandatory. No forced wait for full Stage 3 or 4.

### M18A: End-to-end integration and resilience review

> **Scope note:** Re-run cumulative affected contracts and actual founder operating week/window; do not substitute mocks for required real evidence.
>
> **Dependencies:** M5D,M6A–D,M7A–C,M8A–C,M16D,M17C. **Binding requirements:** D03 / S5-AC-03 / T-03 / R-03, D04 / S5-AC-04 / T-04 / R-04, D05 / S5-AC-05 / T-05 / R-05, D06 / S5-AC-06 / T-06 / R-06, D07 / S5-AC-07 / T-07 / R-07, D08 / S5-AC-08 / T-08 / R-08, D09 / S5-AC-09 / T-09 / R-09, D10 / S5-AC-10 / T-10 / R-10, D11 / S5-AC-11 / T-11 / R-11, D12 / S5-AC-12 / T-12 / R-12, D13 / S5-AC-13 / T-13 / R-13, D14 / S5-AC-14 / T-14 / R-14, D15 / S5-AC-15 / T-15 / R-15, D28 / S5-AC-28 / T-28 / R-28, D29 / S5-AC-29 / T-29 / R-29.

**Implementation checklist**

- [ ] Review actual supported deployment/revisions/cost/permissions and migrations; repeat current applicable commands and protected route/profile scope/approval/lease/duplicate/cancel/retention/visibility tests incl old records after schema change.

- [ ] Exercise actual approved mission across scheduled run(s), bank prior retrieval and distinct synthesis, owner approve/defer/reject and continue/close, actual Q&A queued while offline/mobile, follow-up/action/outcome and next proposal. Include negative evidence and missed job recovery.

- [ ] Verify actual export/restore protected linked records/history and safe operator restart/auth/worker credentials rotation, config-source extension and no unauthorized side effects; report any limitations.

- [ ] Founder operates actual briefing/drilldown/WIP decisions and evidence/outcome feedback, compare original UX mock gate; implement/review material usability fixes or document accepted deferred issue.

- [ ] Compare actual retained AgentPM capability and external profile, repeat representative evidence quality audit, clear known errors/unknown and actual costs; no unsupported public claims. Independent Claude review cross-slice findings.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Cumulative real operating capability and security/recovery/UX evidence, failures or explicit scope changes resolved.

### M18B: Operational activity and billing acceptance

> **Scope note:** Review actual real exercises, proof and evidence limits; external outcomes not acceptance dependency, mandatory billing actual.
>
> **Dependencies:** M3D,M9B,M10C,M11D,M12C,M13B,M14D,M15B,M16D,M17C. **Binding requirements:** D01 / S5-AC-01 / T-01 / R-01, D16 / S5-AC-16 / T-16 / R-16, D17 / S5-AC-17 / T-17 / R-17, D18 / S5-AC-18 / T-18 / R-18, D19 / S5-AC-19 / T-19 / R-19, D20 / S5-AC-20 / T-20 / R-20, D21 / S5-AC-21 / T-21 / R-21, D22 / S5-AC-22 / T-22 / R-22, D23 / S5-AC-23 / T-23 / R-23, D24 / S5-AC-24 / T-24 / R-24, D25 / S5-AC-25 / T-25 / R-25, D26 / S5-AC-26 / T-26 / R-26, D27 / S5-AC-27 / T-27 / R-27, D28 / S5-AC-28 / T-28 / R-28, D30 / S5-AC-30 / T-30 / R-30, D31 / S5-AC-31 / T-31 / R-31.

**Implementation checklist**

- [ ] Review each operating lane exercise (interview/creator/demand/network/challenge/org/partner/editorial/distribution/agent-mediated) actual approved attempt/decision, fact vs inference, response/unknown and follow-up. Distinguish genuine effort from internal proof and no business adoption quota.

- [ ] Confirm real appropriate proof versions and privacy/rights, actual observed data coverage and magic moment/zeroe/experiment learnings, not claim growth or guaranteed savings.

- [ ] Confirm Stage 3 M1B/C/D/E and M18A/B, M18C/M19C handoffs as actually available, explicit owner gates/outstanding Stage 4 core/experiment/candidate scope decisions, no requirement final Stage 3 release for unrelated capabilities.

- [ ] Verify actual Managed Payments cutover status/continuity before cessation date, approved pricing semantics or preserved plans, current live monitoring/support and residual risk; no unverified mandatory billing claim.

- [ ] Independent review actual evidence, unverified cases and decisions; Zack accepts or reopens required behavior/authorizes explicit scope change with reason. Preserve all deferred opportunity records/partners/hypotheses.

- [ ] Record relevant AgentPM dogfooding assessment or link to actual M17 trial; note available supported capability, tradeoff and any new opportunity (or reason no useful fit).

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** All required operating processes actually exercised/appropriately dispositioned, billing cutover verified, honest proof and learning.

### M18C: Stage 5 owner signoff, continuing operating runbook and cross-stage handoff

> **Scope note:** Make capability durable beyond stage; no indefinite closeout awaiting responses, no premature Lightning Strike/beachhead decision.
>
> **Dependencies:** M18A/B. **Binding requirements:** D01 / S5-AC-01 / T-01 / R-01, D03 / S5-AC-03 / T-03 / R-03, D04 / S5-AC-04 / T-04 / R-04, D13 / S5-AC-13 / T-13 / R-13, D15 / S5-AC-15 / T-15 / R-15, D26 / S5-AC-26 / T-26 / R-26, D28 / S5-AC-28 / T-28 / R-28, D29 / S5-AC-29 / T-29 / R-29, D30 / S5-AC-30 / T-30 / R-30, D31 / S5-AC-31 / T-31 / R-31.

**Implementation checklist**

- [ ] Compile release/band evidence with D/AC/T/R coverage, exact revisions/config, tests/pass/fail/unperformed, proof artifacts and redaction, actual telemetry/data coverage and known operational limitations; link work records/deferred opportunities rather than duplicate backlog.

- [ ] Document ongoing operation owner, schedule/limits/budget, source/profile/config extension, backups/restore and secrets/access/retention, overnight missed recovery, approval and participation workflow, ongoing learning/quality/portfolio review cadence.

- [ ] Prepare codex-generated durable combined handoff: actual Stage 3/4/5 progress/versions, top evidence/hypotheses/experiment/outcomes, priority/adoption blockers, remaining dependencies, candidate Stage 4 and later Stage 6 directions without pretending winners, billing verified status.

- [ ] Zack reviews explicit next choices and unresolved conditional work; coordinate changes to actual Stage 3/4 plan if approved retaining existing work. Agree continuing backlog and owner, no automatic outreach or new paid actions.

- [ ] Claude independently reviews final change surfaces, tests and evidence/limitations; fix required blockers or approved scope change in all documents. Zack signs off finite Stage 5 stage and authorizes next steps.

- [ ] Carry current S3/S4 core/experiment/blocked dependencies and dormant candidates with evidence, decision/owner/revisit into ongoing private operating cadence; no requirement to activate or finish S4 for S5 closeout except actual dependency of specific claimed capability. Continue approval → scope → proof/distribution → learning and independent billing acceptance.

**Verification and handoff**

- [ ] Run applicable T checks and positive/negative cases above; record actual commands/revisions, output or source/attempt artifact, context and coverage, fixture vs actual, and unverified cases. For operational activity record actual approved action or justified disposition, not assumed external result.

- [ ] Record changed contract surfaces/repo/permissions, related decision and independent Claude findings per linked R checks. Resolve blockers; material changes and external/production decisions require Zack.

- [ ] **Exit gate:** Durable final signoff, operating runbook and portfolio handoff with verified system/real exercises and clear unknowns.

## Closeout Band F: Integrated acceptance and continuing operation

M18A–C; Stage 5 is an enabler, not a one-and-done campaign.

- [ ] Verify integrated actual research-to-learning operation, recovery, privacy, proof and genuine AgentPM use against required AC/T/R.

- [ ] Verify completed independent billing lane, actual continuity and owner signoff, conditional dispositions and remaining unknowns.

- [ ] Review continuing operating runbook, cadence, ownership/private repository/DB access and ongoing cross-stage backlog. No dependency on realized growth or completion of Stage 3/4.

- [ ] Apply the common band gate checklist above; link actual evidence and Claude review, record Zack’s next-work decision and any independent approved work continuing. Verify billing status until cutover.

## Integration / owner checkpoints (in addition to the band overview)

- [ ] **After A1/A2 (G1–G3, before next selection)**: show actual evidence and early Stage 3 M1B/C/D/E exchange or what remains; preserve historical accepted G1/G2, choose early priorities at remaining G3/G4 and specific approved S4 scope as warranted. Technical baseline required before promoting actual product claims, not before research.
- [ ] **Mandatory early measurement gate (G3, immediately after M2B / S3 M1E)**: retain January 2 or earlier exposure, actual responsible owner, target release band and justified S3 M18A-1 GAP-01–03 scope with Zack; explicit verified coverage or blind spot. Recheck before first relevant product exposure/release, repeat status in all affected handoffs until verified or explicit blind spot. No postponement to E1; missing data cannot be backfilled.
- [ ] **Mandatory M3 gate**: January 4 owner selection after currently authorized work; verify provider-recommended mid-January migration start and earlier if required for buffer. Zack decides Team pricing, scopes cutover; complete M3D before March 31. Status escalated at all gates.
- [ ] **After M4A**: explicit Zack + Planner mock/workflow design acceptance based on actual sample; record decisions; actual UI implementation not bound to illustrative mock.
- [ ] **After B1**: owner sees real tech-assisted loop, source quality and approval separation; decide next improvements, not wait for all features. Review actual Stage 3 readiness and specific Stage 4 core selection or candidate qualification.
- [ ] **After B2/C1**: demonstrate locked Mac scheduled run at B2 and offline cloud questions and reviewed actual UI/decision load at C1. Review Stage 3 Band 1C/2C and M2C/relevant M11A–D readiness given actual progress; Zack chooses verified independent R1 public discovery MCP + Skill subset, R2 private/hybrid work when ready, scoped auth/APIs/product blockers or defer. No unapproved Stage 4 work.
- [ ] **Before S3 M6A/M7/freeze decisions:** supply actual discovery/interop/author evidence and potential contract impacts; owner decides if changes need S3/4 spec. Preserve actual freeze downstream probes, 1.0 compatibility, public version gates. If evidence arrives late, separate future standard work, no frozen mutation.
- [ ] **After S3 Bands 4A/B/C and 5 as actual releases occur:** offer local/import or migration pilot viability; real MCP-backed Template proof and audience; decide actual Stage 4 early work based on owner scope and prerequisites; additional official Template implementation/publish only after actual M10F/Band 5 tested/proven. No dependency on full S3 closeout.
- [ ] **After C2/D1/D2/D3 and E bands:** actual qualitative/operational outcomes and WIP, product/network hypotheses, evidence-responsive choices, actual M18A/B event/engineering handoffs, proof release claims, AgentPM comparisons, portfolio and deadline. Ask Zack explicitly before selecting new work at these gates, major reprioritization or S4 scoped selection/candidate activation; record the choice, not just a suggestion. Can run asynchronous to other bands.
- [ ] **Recurring weekly and significant event/urgent Adoption Blocker:** Codex generates handoff with exact revisions, actual evidence, pending approvals/dependencies, scope impact, WIP and hard-date status; Zack/Planner decide next steps. No arbitrary gate on all work.
- [ ] **F closeout:** cumulative actual capabilities, verified mandatory billing, explicit unknowns/operating ownership and no guaranteed external outcome; owner signoff. Post-stage ongoing research/distribution and approved new specs continue.
