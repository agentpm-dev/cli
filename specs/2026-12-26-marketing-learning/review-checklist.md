# Review Checklist

Stage 5: Category Marketing, User Learning, Early Channel Building & Atomic-Network Seeding. Independent reviewer: Claude Code; implementer: Codex; owner: Zack; Planner/product/UX strategy decisions with Zack. Review against [spec.md](spec.md), [tasks.md](tasks.md), [test-plan.md](test-plan.md); D01–31 / S5-AC-01–31 / T-01–31 / R-01–31 correspond. Review actual implementation/evidence and affected adjacent contracts, not just author explanation. No checkbox pre-passed. Record blocker/fix/retest and conditional disposition.

## Contract surfaces

- [ ] Check actual intended public/private APIs, schema/DB migrations, auth/permissions, job/result contracts, config, evidence/retention, exports, UI and any affected public CLI/SDK/APDS/manifest/lockfile/routes/package/price/entitlements; no accidental change. Read current source and linked accepted decisions. 
- [ ] Stage 3 M1B/M1C/M1D/M1E proof/inventory/work/measurement remain authoritative; Stage 5 broader decisions and outcomes map to them only when appropriate. Preserve existing Stage 3 scope and freeze, no APDS mutation or unsupported 1.1 claims, actual reader and runtime support. Stage 4 approved core/experiment selection and dormant activation follow separate scope/owner gates; Stage 5 does not implement product contracts or require all candidates.
- [ ] No automatic external actions, permissions escalation, secret/model-context leakage, raw browser credential, production dump or contract change outside scope; review visibility across joins/export/attachments/logs/agent tools, actual source and participant permissions. 
- [ ] Billing explicitly Stripe Managed Payments, actual migration and Team pricing only if owner approved exact contract; review cutoff, legacy and new payment/entitlement behavior. No live changes without authority. 

## Correctness

- [ ] For each slice inspect concrete D/AC/T/R and actual branch/PR/evidence; test happy and negative path, especially gate one/two and specific external action approval, stale lease/approval, input validation and evidence provenance. Technical safe failure not automatically success, missing evidence not false zero. 
- [ ] Research deposits evidence into bank; synthesis across bank proposes opportunities; separate entity and independent observations/relationships/provenance, founder approval and verified action/outcome feedback. Contradictory evidence and nonactionable findings persist. No invented identities or responses.
- [ ] Correct actual job/state lifecycle and cost/recurrence, approvals versioned, queue durable independent Mac status, safe cancellation/retry/failure and recovery. Configuration extensible, not arbitrary tool orchestration. 
- [ ] Check actual founder workflow and actionable UI with clear state, deep links, offline queue, WIP and follow-up. Mock is design discussion, not accepted app or real data.
- [ ] Operational verification uses actual meaningful efforts, known external outcomes or honest unknown. Technical proof vs founder action vs independent use/business effect not conflated. Capture lessons and next decision, not numerical output quotas.

## Regressions

- [ ] Verify existing product contracts affected only as intended: APDS 1.0/candidate, CLI/SDK, namespace visibility/access, package resolution, search, Health/stars/trending, docs/Registry, public/private auth/caching and billing/free/Team/Pro. No speculative extra APIs or version bumps.
- [ ] Instrumentation optional/authorized and nonblocking; no extra local network critical path or raw private payload; test offline/no data/coverage, first-party vs independent. Existing analytics/rank unchanged unless agreed. 
- [ ] Verify app migrations/legacy records, merge correction, source policy/role changes, old config/job compatibility and restore; no data leaks through stale UI/cache/exports/summary.
- [ ] Relevant tests when updating provider host/scheduler, security, approval limits and secret rotation; verify degraded/missed window and no unsafe login changes. 
- [ ] Actual live billing continuity evidence and older entitlements retained absent approved pricing change; safe rollback/forward plan before cutoff.

## Tests and verification

- [ ] Check tests per affected T sections, actual commands and exact versions/exits/fixture vs actual/environment, real scheduled job/real research/real AgentPM operation/proof and separate actual Managed Payments sandbox/live verification. Do not accept only happy path, mocked provider for real proof, or unsupported assertion.
- [ ] Check consent/privacy, real paid calls/remote mutations authorize only approved test scope, actual provider limitations/cost, no hidden unapproved production/user exposure.
- [ ] Confirm real source corroboration/quality, synthesis with prior evidence and counterexamples, actual founder decision and action feedback, outcomes and limitations. External response not guaranteed; don't fabricate or count labeled internal proof as external evidence. 
- [ ] Conditional dispositions explicit owner decision; required unverified engineering behavior is blocker or deliberate approved spec change across documents; not silently "not applicable." 
- [ ] Actual band deployment/release/owner authorization and changed docs/claims, exact dependency evidence; release-ready not deployed, candidate not released. 

## Pattern adherence

- [ ] Reuse existing repo patterns, Stage 3 interfaces and proof/inventory/engineering/event contracts, plain portable Postgres and narrow serverless/worker architecture. No dedicated paid Render, generic research/CRM/marketing platform, speculative dependency or unjustified framework.
- [ ] Low-cost/budget and genuine AgentPM dogfood at relevant slices, ordinary Components/Manager/Runner, evidence-driven iteration, no secret privileged AgentPM. Keep Codex/Claude where appropriate.
- [ ] Playbooks and source/profile configuration extend supported behavior without code for each common new case; bounded tool adapters for genuinely new capability. Do not build general orchestration designer.
- [ ] Maintain exact small slice IDs, scoped PRs, independent review, escalation to new four-file spec when required and Zack cross-stage/UX/billing owner decisions. Preserve Stage 3 work. 

## Task-specific review (R-01–31)


### R-01 — Portfolio, release discipline and cross-stage gates (D01 / S5-AC-01 / T-01)

- [ ] Verify implementation sequencing matches actual Stage 3 graph, preserves 101 existing slices and immutable APDS freeze/readers; no changing official 1.1 claims or schema without review. Existing release gates not diluted.

- [ ] Check shared M1B/C/D/E and M18A/B responsibilities, evidence-based Stage 4 trigger and Zack decision. Deadline lane explicit. No plan to cut stage scope merely to accommodate new opportunities.

- [ ] Verify G1–G7 and inline gates give Codex explicit prompts before selecting next work, actual Zack decision and handoff, including early M16A owner/date/target band and S4 selection/candidate activation; review default order vs real prerequisites, no forced serial work or unapproved S3/4 changes.

- [ ] Confirm shared G1–G7 with approved S3/S4, actual early G3/G4 dates and independent prerequisites, existing accepted task checks/IDs preserved, no dormant scope hidden in core or forced joint release; review one evidence/selection/activation record.

### R-02 — Early real research and sample (D02 / S5-AC-02 / T-02)

- [ ] Review source permissions and concrete scope, actual not fabricated sample, independent facts vs inference; source diversity and behavior-focused search not only AgentPM keywords.

- [ ] Check early learning fed architecture and actual shared formats, not an app that stalls useful research or requires demand claim for every observation.

- [ ] M1A created or verified private `agentpm-dev/intelligence` before M1B; review real access/visibility, private input index and artifact destination. Inspect actual mission × source-family matrix, useful read-only checks and representative multi-source sample (Reddit API and Zack/AgentPM socials if relevant, permitted and available, plus other families); evidence-backed limitations or approved substitutes, not GitHub-only presented as comprehensive.

### R-03 — Private cloud control plane, DB and recovery (D03 / S5-AC-03 / T-03)

- [ ] Inspect actual schema, transaction ownership, deployment secrets and integration boundaries; app store separate from prod and browser raw DB credentials.

- [ ] Check portability and low-cost selection, migration/backup and restore evidence; static UI availability independent of worker, no generic platform or silent high-cost infrastructure.

- [ ] Confirm M4B extends existing M1A private repo with code/fixtures separated from real research, private CI, no duplicate repository or public CLI app. Check DB authority vs early approved artifacts.

### R-04 — Authorization, privacy and untrusted inputs (D04 / S5-AC-04 / T-04)

- [ ] Review threat model and code, real authentication/authorization at API and worker; strings from source/model cannot grant permission or execute. Check secret handling, SSRF, escaping and cross-role data visibility, least privilege and actual rights/terms.

- [ ] No auto posts/outreach/publish/payment, unsupported scope expansion or private user data/relationship scraping; explicit authorization, retention/deletion and consent. Check safe profile fallback and no unsafe OS setting.

- [ ] Verify actual private repo/remote and explicit no-real-data public policy, redaction and approved safe work/proof handoffs. No private research records, contacts, artifacts, inputs, secrets, or real-data fixtures in public commits/issues/PRs/logs; retention-sensitive records not committed to Git merely because private.

### R-05 — Bank evidence, living entities and provenance (D05 / S5-AC-05 / T-05)

- [ ] Inspect identity keys/constraints, independent observation versioning, canonical aliases and merge/correction history. Name similarity not enough; no forced dedup of separate evidence, no overconfident relationship or invented source.

- [ ] Check rights/visibility preserved by joins/export/summary, fact/claim/inference and missing/unavailable explicitly distinguishable.

### R-06 — Domains, configuration and source growth (D06 / S5-AC-06 / T-06)

- [ ] Check configurability versioned and validated, no generalized control language or broad arbitrary fetch, no credentials embedded nor unapproved native source.

- [ ] Different missions may prioritize socials vs technical sources; exploratory and new-domain evidence valid, disabled access visible with permitted workaround only.

- [ ] Verify M6D operationalizes representative usable approved source configurations based on M1A/B actual tests and coverage, tracks unavailable paths and owner-approved substitutions; source/channel roles independent and priority mission-specific.

- [ ] New OSS/integration/adoption/scenario/hosting research themes use existing approved config/source/mission contracts and limits; no bespoke pipeline.

### R-07 — Mission approval, scope and recurring lifecycle (D07 / S5-AC-07 / T-07)

- [ ] Confirm versioned founder approval gate separate from opportunity/external actions; enforce at worker/carrier not just UI. Recurrence time/count/cost bounded, no perpetual permission, founder conclusion and edited feedback retained.

- [ ] Scope autonomy allowed for relevant investigation, unrelated leads stored/proposed not expanded, mission/job separation and evidence-only valid.

- [ ] Recurring mission behavior bounded and separate from outreach/implementation permission; no-fit/review/stop maintained.

### R-08 — Queue concurrency, validation and failure accounting (D08 / S5-AC-08 / T-08)

- [ ] Examine actual atomic state/lease fencing and transaction semantics; duplicate/spurious results cannot grant authority or overwrite history. Retrying cannot blindly repeat irreversible external action.

- [ ] Fail closed on authorization/scope, bound output/cost/time/retry and child cleanup; actual technical failure distinct from empty research. Don't overclaim exactly once model call.

### R-09 — Execution profiles, context and quality (D09 / S5-AC-09 / T-09)

- [ ] Review actual subprocess/tool/runtime boundary and provider plan/cost, not assume subscriptions imply unlimited headless/SDK calls. No secret in prompts or unbounded local permissions.

- [ ] Profiles and roles decoupled, selection and rerun explicitly approved, selective independent review not automatic every job; quality measured actual usefulness, not output volume.

### R-10 — Mac Mini scheduling and offline use (D10 / S5-AC-10 / T-10)

- [ ] Verify actual scheduled locked-session proof, security settings unchanged, outbound worker and durable missed-run behavior; no inbound local public service or assumption machine auto logs in after restart.

- [ ] No unnecessary always-on infra or infinite polling. Evidence actual recovery and cost/schedule bounds.

### R-11 — Synthesis and proposal from bank (D11 / S5-AC-11 / T-11)

- [ ] Ensure research deposits bank first, cross-mission independent synthesis reads committed evidence, no report-to-lead shortcut. Claims attributed and counterevidence retained, no rigid filtering/closed taxonomy.

- [ ] Check candidate rationale/priority not mere keyword match/opaque rank; approved owner action separate.

- [ ] Classify active core/dormant/no-fit evidence, alternatives, qualified blocker and uncertainty; no automatic activation.

### R-12 — Opportunity approval, WIP and backlog (D12 / S5-AC-12 / T-12)

- [ ] Confirm independent gate two enforced with actor/version and explicit action authority; avoid conflating draft/approval/activation/sent. No automated communication or repo mutation.

- [ ] Inspect capacity limits configurable and decision history, preserved deferred/merged/rejected data, outcome not inferred from task status.

- [ ] Check separate founder decision, WIP, exact candidate activation/approval and revisit, no gate bypass.

### R-13 — Action, outcome and shared M1D work item (D13 / S5-AC-13 / T-13)

- [ ] Check actual outcomes/evidence and privacy; no completed due to message drafted/PR merged, no false attribution. Type-specific action guidance not generic CRM.

- [ ] Verify exact Stage 3 handoff contract and existing review/publication/maintenance gates, no automatic GitHub ticket creation or demand fulfillment first-party bias.

- [ ] M1D shared record maps S4 ID/scope, actual prereq and small response; separate scope escalation, no duplicate tracker or automatic repo action.

### R-14 — Search and asynchronous questions (D14 / S5-AC-14 / T-14)

- [ ] Review direct search usable independently of agent, queued questions don't imply external permission or cost beyond approved profile; roles/visibility and source citations correct.

- [ ] No generalized chat SaaS or unsupported real-time SLA, answer and evidence links truthful, feedback retained.

### R-15 — Founder workspace and prototype review (D15 / S5-AC-15 / T-15)

- [ ] Check design gate evidence and owner decisions, mock synthetic not production, actual implemented interaction verified. Important decisions high-level and detail available, no overbuilt UI or false status.

- [ ] Review accessibility/responsive, auth, state/error/permissions, founder load/WIP and distinguish mission from opportunity/action.

### R-16 — Interviews and discovery (D16 / S5-AC-16 / T-16)

- [ ] Check candidate and question selection not confirmation bias, pure discovery separate from solution pitch, visionary goals first. Repeated interview fatigue/consent and no unapproved incentives or disclosure.

- [ ] No fabricated transcripts or outcomes; actual recruitment/learning drives hypotheses, counterexample retained.

- [ ] Task-first scenarios, CLI trust, external coding-agent relevance and nondeveloper audience covered appropriately; actual observation vs inferred uptake.

### R-17 — Demand/supply and fulfillment (D17 / S5-AC-17 / T-17)

- [ ] Demand for capability not AgentPM; evidence of similar words/generation or likes not sufficient; alternatives including do nothing/working solution. Prioritize independent creator support while permit first-party justified.

- [ ] Check licensing/provenance/version/quality, original-source relevant follow-up and truthful outcome. No forced supply or artificial success.

- [ ] Qualified all-kind/composition discovery case, rights/alternative/no-fit vs unknown; no spurious zero or fulfillment quota.

### R-18 — Creators and Founding Publishers (D18 / S5-AC-18 / T-18)

- [ ] Check invite-only/personal cohort strategy and owner designation, no mass badge/false certification/boost; help and mutually valuable behavior, not pay-for-signup.

- [ ] Creator motivations not stereotypes, no copyright/IP republish without author permission, public spotlight only consented; outcome independent vs first party.

- [ ] Maintainer import/PR rights/testing and deliberate maintainer consent/namespace; dormant claim flow exact artifact nonpublic, no auto-publish, badge recognition separate.

### R-19 — Atomic network evidence (D19 / S5-AC-19 / T-19)

- [ ] People are network, packages supply; no inferred durable network from co-membership/download. Cross-source connection respect consent and uncertain roles; small group plausible not forced.

- [ ] Check meaningful interaction hypothesis and actual proof, failure causes/unknown plus next action, no invented independent reuse.

### R-20 — Discord and focused challenges (D20 / S5-AC-20 / T-20)

- [ ] No event platform or automatic Discord integration; verify conduct/privacy, available product claims, accessible optional formats and real participant rights.

- [ ] Durable contribution and meaningful reuse separate from attendance, optional sharing, no artificial incentive metrics; avoid repetitive interview sampling bias.

### R-21 — Organizations, pilots and Adoption Blockers (D21 / S5-AC-21 / T-21)

- [ ] Successful homegrown/competitor approach still learning, no fabricated org approver or private research. Pilot one real workflow, no enterprise custom service or product promise.

- [ ] Namespace visibility immutable; mobility separate scope/explicit rights and access incl private→private. Adoption blocker evidence-driven and verified; no blanket Stage 4 commitment or revenue count.

- [ ] Reject default copy/transfer or namespace-wide access: exact release active Team-to-Team both ends, multi-recipient, no later releases, independent private closure, expiry/revoke future acquisition only, separate lawful client derivation identity and secrets/config. Audit actual native gap and qualified paid-hosting case; no promised M12/M19/M20 implementation.

### R-22 — Ecosystem relationships and interoperability (D22 / S5-AC-22 / T-22)

- [ ] Check positive-sum openness without unverified formal partnership/federation or support, distinct APDS/Manager/Registry/Runner and execution compatibility. No speculative standards changes.

- [ ] Bound effort and actual trust requirements, proof real or explicit candidate, Stage 4 gate individually approved.

- [ ] Directory actual curated job/host edge, diverse partner profiles, badge itself candidate submission with human verification/moderation, no trust/certification/partnership claim or unsafe execution.

### R-23 — Category insight, editorial and proof assets (D23 / S5-AC-23 / T-23)

- [ ] Review actual evidence/claims rather than words alone; standard conformance/readiness/portability distinct. Respect existing Stage 2 category and stage 3 proof contract and frozen standards.

- [ ] Private notes not public, no false endorsement/speed claims, refresh ownership and authentic founder POV; no generic CMS or broad redesign.

- [ ] For blog work, review existing PIPELINE.md and artifacts showing Claude outline → Codex draft → Claude polish → Zack final approval; factual proof/rights verified independently. Do not omit outline.

- [ ] Recognizable standalone/progressive comparable scenarios, terminal GIF/static counterpart, exact actual proof/limits vs labeled concept, CLI trust and broad audience; no unapproved redesign or false claim.

### R-24 — Channels, authentic participation and mini-campaigns (D24 / S5-AC-24 / T-24)

- [ ] Source need not equal channel; authenticity and relevance first, no automated posts/DMs, broad email, spam, mass paid program or forced campaign. Verify actual release version in proof.

- [ ] Check outcomes beyond vanity metrics, no false attribution, time-sensitive hijack respectful and relevant, follow-up preserves prior context.

- [ ] External MCP+Skill distribution and founder involvement are evidence-led and independently releasable; actual host/directory/support scope, permissions, flagship gate for follow-on official Templates, real outcomes/unknown.

### R-25 — Agent-mediated discovery and capability routing (D25 / S5-AC-25 / T-25)

- [ ] Agent-mediated distribution different from Developer, no mandatory search or auto publish/install/overbroad private scope. Search relevance not keywords alone; no invented MCP/semantic release.

- [ ] Check reuse-aware hypothesis and like-for-like measurement incl overhead, no blanket savings or own router scope; Stage 4 implementation only separately approved, verified product claims.

- [ ] R1 no-account/CLI path with public MCP+Skill, native progressive action only with approval, no homemade lifecycle; evidence of reasoned relevance and abstention, actual R2/R3 prerequisites, Developer optional and guidance shared. No guarantee of savings or conflation with external adoption.

### R-26 — Measurement, coverage and Magic Moments (D26 / S5-AC-26 / T-26)

- [ ] Check no competing analytics contract; actual Stage 3 M1E and M18A approvals. Local execution not slowed/blocked, no forced telemetry/account or private content, low scope and record coverage.

- [ ] No invented funnel or person linkage, HVA/LVA contextual and first-party not independent, unknown denominators and blind spots explicit. Metrics not public ranking or APDS changes.

- [ ] Review G3/M2B actual M16A advance into relevant early S3 M18A work, dated review/due checkpoint, owner and target band, verification before relevant exposure or authorized coverage gap. No retroactive fabrication, unrelated work not blocked.

- [ ] G3 dates/gap coverage and only approved minimal optional search outcome collection; raw private content absent, clear coverage and no inferred follow-up/abandonment, no critical-path collection.

### R-27 — Internal hidden relationships and qualified zeroes (D27 / S5-AC-27 / T-27)

- [ ] Inspect scope/privacy/identity and distinction declaration vs actual network exchange; no unobserved as zero or overclaim from install. Review actual corroboration and qualification rather than speculative full graph.

- [ ] No premature public recommendations/scoring; internal/external link confidence and rights accurate.

- [ ] Permission-aware composition relationships and qualified zero vs unknown/no-fit, no private graph leak or hidden rank change.

### R-28 — Hypotheses, experiments and learning (D28 / S5-AC-28 / T-28)

- [ ] Check hypothesis/experiment distinct from missions/opportunities, first class with traceable revision, evidence and owner approval. Outcome learning not dogma, no rigged comparison or inferred causality.

- [ ] Decision reports actionable with unknowns and scope/priorities, not vanity dashboard; feedback doesn't bypass gates.

- [ ] Comparable job/adoption experiment, real alternatives/contrary evidence and owner disposition, no automatic feature activation.

### R-29 — AgentPM dogfooding and comparative evaluation (D29 / S5-AC-29 / T-29)

- [ ] Check actual normal AgentPM capability not source-only or mock, ordinary contract/versions/trust and private evidence protected. Comparison considers different quality/cost/effort, no forced substitution or fake external proof.

- [ ] Dogfood begins early and continues, not final nominal box, justified product/Stage 4/M1D follow-up and approved public package only if real value and rights.

- [ ] Actual useful dogfood vs reasonable alternative when available; exact versions/limitations and genuine cost/quality evidence, no forced use or invented external proof.

### R-30 — Managed Payments migration and pricing (D30 / S5-AC-30 / T-30)

- [ ] Review current provider plan and actual Manage(d) Payments implementation not generic Stripe; deadline/lead-time and independent owner gates, no assumption zero subs indefinitely.

- [ ] Review actual webhook security, customer/org mapping and access, idempotency/order/rollback and old checkout deactivation, price exact owner approval incl seats/proration/entitlements or preserve. No unapproved live changes or charges, no hidden fee claims.

- [ ] Check real sandbox and production continuity evidence, failure paths and notices if applicable; required live gate not passed from mock.

- [ ] Mandatory independent cutover and Jan 4 selection preserved; future provider usage/Team eligibility evaluation not new entitlement/usage metering/price implementation; verify real current subscriber/trial status.

### R-31 — Integrated closure and ownership (D31 / S5-AC-31 / T-31)

- [ ] Check all required engineering actual proof, actual research/use (not fixture/manual stand-in), honest external effort/unknown, verified billing mandatory. No stage-dependent indefinite pipeline or guaranteed market kpi.

- [ ] Review ongoing runbook and owner decision, evidence/links and residual risks, all changed docs and tests agree; actual scope changes approved/reconciled. Preserve deferred/candidate opportunities and continued operations.

- [ ] Independent S5 acceptance including billing, ongoing owner and scoped S4 evidence response/activation choices. Dormant candidate not a closure gate; no guaranteed customer outcomes.

## Notes for reviewer

- Reconcile sample/candidate versus actual released/deployed and independent user evidence; ask for concrete artifacts/observations, source links, limitations and permission, not persuasive model prose. 
- Protect mandatory billing independent lane, Stage 3 freeze and planned work, explicit owner cross-stage and mock UX gates. Verify task IDs preserved in any separate Stage 3 changes; no unapproved Stage 4 scope. 
- For security/high-risk changes (provider/agent execution, auth/secret, queue, storage/merge/retention, telemetry, billing), inspect actual enforcement and negative test behavior, not only manual confidence. 
- Use scope-specific test plan and report blocking findings with exact evidence and severity; record Claude review outcome and re-verification. Require Zack approval for material changes, stage releases/cutover and consequential external decisions. 
- No requirement that external people accept invites or buy; genuine bounded effort, actual system/permissions/correctness, evidence and learning are the deliverable. Reject fabrication, vanity conflation, or an unused internal app.
