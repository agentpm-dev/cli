# Test Plan

Stage 5: Category Marketing, User Learning, Early Channel Building & Atomic-Network Seeding. [spec.md](spec.md) defines D01–31 / S5-AC-01–31; [tasks.md](tasks.md) maps independently reviewable slices and release gates; [review-checklist.md](review-checklist.md) mirrors T-01–31 with R-01–31. Verification contract for Codex and Claude Code; no chat required. Commands below are planning requirements, not passing results.

## Required verification

- At M1A/M4A and affected repo baseline record actual main/branch revision, current installed/deployed versions, CI/toolchain/dependencies and baseline behavior/limits. For new app choose scripts and test infrastructure in M4B, record exact runnable commands. For each slice run affected deterministic tests, explicit failure cases, repo CI, actual manual/operational scenario where applicable and independent review; not all repos on every narrow change.
- Classify evidence as deterministic fixture, controlled local/integration, staging, actual provider, production, real external research/conversation/action, response/outcome, or unknown/unperformed. Label synthetic mock content. Fixture/stub can validate a failure condition but cannot substitute actual approved research, real Mac wake, actual dogfood, real billing sandbox/live or evidence of founder action.
- Require all applicable AC/T/R and independent review, resolve required technical blockers or Zack explicitly decides material scope change and documents impact. Conditional product/partner/event scope may close with evidence and decision; no arbitrary guarantee of external conversions. Show real meaningful bounded research and appropriate attempted actions or permission/relevance-based defer. No invented responses/market fit or completed based on draft.
- Use approved cost/time/model/tool/source scope and private isolation, disposable DB/test accounts/repos, explicit authorization for real external action, publishing/deploying, paid API calls, recordings and payments. Do not circumvent access terms, operate on important production database from reset scripts, or leak secrets/personal/private evidence in logs/artifacts.
- Re-run cumulative changed surfaces at band gates. APDS 1.1.0 candidate is not public support; Stage 3 freeze/readers and actual ordinary CLI/SDK/security gates remain authoritative. Approved S4 core/experiments and dormant candidates have independent scope and acceptance; use actual available releases for S5 evidence. No dormant activation or duplicated product verification unless separately authorized. Billing actual verified Managed Payments cutover before provider cessation is mandatory, not optional Stage 5 research.
- Reconcile D/AC/T/R on material changes; record exact tests/commands/exits vs not run, known failure, reasons and owner decision. Real quality: source verification, relevance, prior context, counterevidence, evidence-only and human review, not just JSON.

## Automated checks

### New intelligence application (stack selected M4A/M4B)

No repository or package scripts yet exist at planning time. M4B creates documented actual stable CI scripts for lint/format, typecheck (if appropriate), deterministic unit/integration with disposable Postgres migrations, API auth/role/state checks, queue concurrency and failure, web UI/browser checks, static production build and secret scanning. If React/TypeScript/pnpm chosen, use explicit scripts e.g. `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, and repository-defined integration/end-to-end and migration commands; only cite commands actually implemented and verified. Alternative stack must supply equivalent recorded commands and test coverage. Use fixture/provider stubs for repeatable parser/approval/role/failure tests; isolated actual provider/worker runs separately. Include tests for scheduled time/expiry, transactions, dedup/idempotency, source/access, redaction/visibility, responsive protected workflows, migration upgrade and restore. Tests must not invoke live paid agents or real source/contact by default.

### Existing AgentPM repos (when touched; use Stage 3's actual test-plan)

The following commands are from retrieved Stage 3 test plan; revalidate exact repo names/paths and current CI before running. Keep Stage 3 test-plan authoritative (including all applicable standard, target and compatibility checks). Never alter lockfiles/lint/CI simply to get pass.

- CLI / Harness: `cargo fmt --all -- --check`, `cargo clippy --all-targets -- -D warnings`, `cargo test --all`, `cargo build -p agentpm-cli`. For affected APDS checks actual independent corpus in Stage 3 incl `AGENTPM_APDS_RESULTS=target/apds-rust-results.json cargo test -p agentpm-cli --test apds_validation -- --nocapture`, frozen 1.0.0 and candidate/reader rules only as relevant. Real ordinary CLI workflows use actual current `agentpm <command> --help` and Stage 3 command guidance, no invented flags; lint vs actual package/install/execute status separate. 
- Registry: `uv run python -m pytest`, `uv run pre-commit run --all-files`; actual documented disposable Postgres env/signer, migration/API/visibility/rate limits/search/contract/event/entitlement tests incl old behaviors. Use actual documented test DB conditions for migrations and independent validator corpus; never point at production. 
- Website: `pnpm install --frozen-lockfile`, `pnpm standards:check`, `pnpm test`, `pnpm typecheck`, `pnpm lint`, `pnpm build` as current repo confirms. Responsive/auth/route/docs/checkout changes verified when touched.
- SDK Node: `pnpm install --frozen-lockfile`, `pnpm build`, `pnpm test`, `pnpm lint`, `pnpm typecheck`. SDK Python: `uv sync --extra dev`, `uv run black --check src tests`, `uv run ruff check src tests`, `uv run mypy src`, `uv run pytest`, `uv run python -m build`, `uv run twine check dist/*` verify current dev prerequisites. CLI integrated tests and supported channel/version coverage as applicable. 
- Examples/packages/dist: actual package tests/strict validators, provenance, real installed supported version and ordinary workflow, existing publishing/tag dependency order, safe approved publication only. No forced publish/unreleased APDS or all platform claim. 
- Billing M3: scoped companion four-file spec with exact discovered repo/provider integration commands, deterministic webhook/checkout/entitlement/migration suites and actual sandbox/live verification. Do not run live transactions by default.

## Feature-specific verification (T-01–31)

Apply each corresponding section where changed, at relevant integration gate and final acceptance; "automated" means when the behavior is code, not force meaningless automation of founder learning. Actual manual evidence required for operational work.


### T-01 — Portfolio, release discipline and cross-stage gates (S5-AC-01)

**Automated / contract checks (where applicable)**

- Check all D/AC/T/R mappings and slice dependency references, actual release-ready vs deployed state and no contradictory handoff/freeze conditions. If Stage 3 files are amended, mechanically compare old/new M IDs and existing checklist items; trace affected D/AC/T/R and explicitly reviewed additions or changes.

- Validate handoff format against actual records/revisions and deadline; link M1D/M1E formats and version, M18A/B priorities and actual product constraints.

**Manual / actual evidence**

- Review baseline of relevant current repos and actual released versions, proof inventory and stage handoff with Zack/Planner. Bring Stage 5 qualifying/nonqualifying samples to S3 M1D/E; record what was received/approved vs pending and independent steps.

- At each named gate run actual owner check (including pre-freeze, Band 1C/2C, auth/API readiness, local/MCP proofs, weekly and significant event portfolio check per G7); cite exact relevant band/milestone and decisions to proceed/defer/plan with reason. No new Stage 4 implementation selection, dormant activation or external actions without explicit appropriate approval.

- Prove a blocked product opportunity can remain pending while independent Stage 5 work proceeds and billing not delayed. Record an actual portfolio handoff with scope/constraints and next choice.

- At G1–G7 inspect actual next-work prompts and Zack decision/rationale/next checkpoint (continue/switch/parallel/defer or S4 slice selection/candidate qualification/activation). Verify distinct stage IDs, real handoff back from S3 M1D/E, independent lane status and no automatic stage switching.

- Compare this coordination amendment with base: completed S5 M1–M2/A1/A2 exact content/checks, 59 slice IDs and original prerequisites, 31 D/AC/T/R remain. Reconcile same G1–G7 with S3/S4, Jan 2/earlier coverage and Jan 4 owner selection/independent billing; show R1 subset actual gating and flagship-dependent additional official Template work, no release/all-candidates serial dependency. Given qualified vs unqualified dormant case, record distinct owner decision and no automatic execution.

### T-02 — Early real research and sample (S5-AC-02)

**Automated / contract checks (where applicable)**

- Validate provisional sample/interchange schema (source/time/observation/inference/permission, stable links, unknown and versions); distinguish actual source and fixture; later import repeat idempotence.

- Check scope/limit record and actual sample provenance links, required field failures and absence of approval for proposed future action.

**Manual / actual evidence**

- Inspect several authorized representative real missions with Codex/Claude or appropriate tools before broad implementation. Open source(s) as permitted to corroborate material observations and counterexamples, show inference and missing/limited access.

- Review actual cross-mission trace, non-actionable or inconclusive evidence and plausible match or explicit not found, both exploratory and focused; agent feedback on source/search/data friction and potential AgentPM value.

- Zack reviews sample and impact on first UI/schema, M1D/E questions and immediate safe activity. Do not count imaginary data or hit totals.

- Verify M1A private `agentpm-dev/intelligence` visibility, authorized collaborator/agent access and actual output workdir/remote before real data. Inspect private planning-input index and hash/revision; inspect actual mission × source coverage and read-only access probes, including relevant Reddit APIs, owned/public socials and non-social/internal source families where available and authorized. Demonstrate distinct source types and actual directed/cross-source research; document unavailable/denied paths, substitute decision and missing coverage without claiming zero. Inspect retained real artifacts only in approved private storage, no real samples in public cli fixtures/commits/logs.

### T-03 — Private cloud control plane, DB and recovery (S5-AC-03)

**Automated / contract checks (where applicable)**

- Run selected repo lint/type/test/build/migrations, schema changes from clean and previous supported state; error/timeout/connection pooling, restart and permission tests.

- Restore authorized export/backup including references/history into isolated test DB; compare IDs, row/link counts and approved retained metadata, ensure deletion/retention and private visibility maintained. Validate static bundle has no secrets or record data.

- Simulate worker unavailable: browser/API queries and new queue/approval persist; API short response and durable job, no long synchronous model call.

**Manual / actual evidence**

- Review provider/region/actual quotas/cost, auth, approved budget, env/credential plan and migration portability; actual deployment HTTPS desktop/mobile with Mac off.

- Record actual revisions/config and test restore/rollback/redeploy routine, recovery limitations; confirm no dedicated paid Render or production DB shared by assumption. Check unauthorized browsing/exports denied.

- Verify M4B extends the M1A private repository, with isolated private CI, source/layout and synthetic fixtures, not a duplicate project or public CLI application. Inspect repository visibility and deployment/DB separation.

### T-04 — Authorization, privacy and untrusted inputs (S5-AC-04)

**Automated / contract checks (where applicable)**

- Negative tests for anonymous/stale/invalid identity, cross-object and worker trying owner approval, forged/stale lease/result or source membership, private search/count/attachments/log/export. Validate origin/session/CSRF/CORS as applicable.

- Threat fixtures: injected source instructions to contact/publish/grant access/change scope/execute command; malicious link/redirect/internal endpoint/unsafe rendered markup; malformed oversize artifact; secret scanning and allowed credential resolution. Assert blocked operation and no private leakage.

- Test retention/delete/correction across derived summary, attachment/export and ethical visibility; sensitive source excluded for wrong role. Consent/opt-out enforcement and no agent-driven authorizing action.

**Manual / actual evidence**

- Inspect real auth provider roles and least privilege (not rely on prompt instructions), configured agent execution/workspace/sandbox limitations, source access/terms; actual denied attempt in isolated test, no destructive external action.

- Review actual redacted logs/artefacts including private notes and profile invocation, access and expiry/rotation runbook, allowed manual recording consent. Document limitations and supervisor-only profiles if cannot safely bound.

- Verify public-handoff redaction and explicit approval; test destination/worktree/remote guard including public destination rejection without actual public write. Check private Git retention restrictions, no secrets or restricted/deletion-sensitive raw data in history/CI/attachments; protected live data and deletion handled in permitted stores.

### T-05 — Bank evidence, living entities and provenance (S5-AC-05)

**Automated / contract checks (where applicable)**

- Ingest fixture with same observation repeated and independent observations about same entity; changed/stale/unavailable version and conflicting claim. Assert idempotence, links, provenance and retained independent evidence.

- Test exact stable platform/package identifier, same-name different people, uncertain match/merge defer/reject or owner merge, redirect/history and reversible correction without loss; restricted relationship/merge doesn't broaden access.

- Validate missing times/unknowns/source roles and malformed links, unauthorized evidence, retention and derived summary correctness.

**Manual / actual evidence**

- Inspect actual sample import and living summary; independently verify material source claim, date/context vs inference, relationship directed and uncertain. Show actual possible match or controlled labeled fixture and owner correction.

- Navigate from single entity to distinct observations and linked hypothesis/action, see unavailable source not presented fresh; founder warm connection only if attributable, no speculative acquaintance.

### T-06 — Domains, configuration and source growth (S5-AC-06)

**Automated / contract checks (where applicable)**

- Test known/new multi-label domain, approved vs candidate/paused/unavailable source, rejected invalid template/credential/limit override, version pinned and stale approval denied, old results interpretable.

- Add config-only mission/type/source with existing adapter and validate priority different by mission, source rate/quota/network error/backoff, link/follow-up restricted from new source. No config secret in artifact/client.

**Manual / actual evidence**

- Use actual source strategy spanning permitted platforms/domain priorities, evidence leads to plausible candidate new source; Zack approves or declines and documents why/access/cost; do not require new API token if not justified.

- Show config-driven extension and bounded adapter, source not misclassified as distribution channel by default. Research outside initial vocabulary with actual evidence/limits.

- Review M1 source catalog/probes against M6D configuration, permissions and actual mission-specific source use. Verify relevant Reddit/social access or explicitly documented gap/owner decision, authorized new-source addition and source/channel independence. Never fabricate API success.

- Load representative configured mission/source themes for OSS maintainers, diverse integration edges, scenario/trust friction and managed execution economics under existing validation/authorization; demonstrate no new engine or automatic expansion and preserve evidence-only cases.

### T-07 — Mission approval, scope and recurring lifecycle (S5-AC-07)

**Automated / contract checks (where applicable)**

- State transition tests draft/proposed/approved/queued/running/partial/awaiting review/paused/closed/canceled; prove unapproved/expired/stale/revoked mission cannot claim or execute, approved bounded relevant link follow allowed.

- Test material scope/new source/cost edit requires reapproval, unrelated signal only follow-up proposal, freeform draft and manual structured mission, evidence-only, recurrence max/time expiry and duplicate scheduling. Preserve founder continuation text and completion history.

**Manual / actual evidence**

- Approve actual real mission and show exact scope/config/profile, execute with separate attempt; continue over multiple executions, Zack accepts/declines suggested closure with feedback and then approves completion or bounded continuation.

- Review recommendation mission from actual gap/contradiction/response/history; no automatically run unapproved suggestion. Show expired/paused/blocked UI and honest conclusion/unknowns.

- Verify recurring/continuing approved opportunity research can pause/close with bounded budget/sources and review; no automatic outreach or activation from mission success.

### T-08 — Queue concurrency, validation and failure accounting (S5-AC-08)

**Automated / contract checks (where applicable)**

- With real disposable Postgres and concurrent worker attempts, claim exactly one lease; expire/retry, stale finalize denied, crash before/after commit, idem schedule/ingest, prior partial allowed data handled; no duplicate committed events.

- Test cancel requested vs acknowledged and child process cleanup, revoked approval, timeout, provider quota/invalid auth, malformed/oversize out-of-scope output, spending limit, worker restart, backoff maximum, no retry storm.

- Assert transaction and attempt state/cost/status on invalid output (technical valid vs quality) and accurate UI error. No result altered by later config.

**Manual / actual evidence**

- Run actual on-demand worker with approved job, capture attempt ID/times and persisted result; safely interrupt one test run or simulate process crash with actual DB, verify recovery, no duplicate records or mutation.

- Inspect queue/offline view and logs redacted, reported unknown cost vs measured. Report guarantee boundary (calls may repeat, records idempotent).

### T-09 — Execution profiles, context and quality (S5-AC-09)

**Automated / contract checks (where applicable)**

- Adapter contract tests success/partial/error/timeout/cancel; validate pinned version/profile/model/available Tools, allowed record scope, secret refs outside model input, blocked unsupported plan/profile and no costly fallback.

- Same objective rerun with alternate approved profile yields distinct attempt and idempotent evidence/linked comparison; role-specific retrieval and bank-only distinctions respected. Inject source instruction and invalid references in fake provider fixtures.

**Manual / actual evidence**

- Verify actual installed noninteractive commands/help and current approved plan/provider terms, runtime auth and spend. Run actual bounded task with selected profile and source citations; compare real profile where warranted, note usage/time/relevance/limits.

- Founder/Claude inspect source links, unsupported assumptions, context use and counterevidence; no quality pass merely because schema valid. Confirm supported and unavailable profiles accurately.

### T-10 — Mac Mini scheduling and offline use (S5-AC-10)

**Automated / contract checks (where applicable)**

- Test configurable timezone/windows/max jobs/spend/time, duplicate scheduling/idempotency, missed/last heartbeat and recoverable pending jobs using clock fixtures; restart/revoked scope checks.

- No need automated OS wake claim from mocked timers; test actual worker command and failure/cleanup on approved machine.

**Manual / actual evidence**

- On actual new Mac Mini, use supported wake/scheduler and locked logged-in session (not auto-login/FileVault disabled), observe actual overnight or test scheduled wake, execution of genuine authorized mission and cloud persistence; capture times/versions and exit.

- Test missing window/offline, manual login after restart if necessary, retry within next permitted window. Desktop/phone UI while worker asleep can browse, approve and queue/retrieve later. Owner accepts schedule and manual recovery, no guaranteed SLA.

- Document exact OS steps/settings/permissions, actual failure and limitations. If cannot wake/execute securely, report required real check blocked and obtain scope decision, no manual-only substitution.

### T-11 — Synthesis and proposal from bank (S5-AC-11)

**Automated / contract checks (where applicable)**

- Test evidence-only and multiple independent mission observations combined; same evidence may support different candidate types, no unsupported IDs or hidden auto job. Stale/contradictory entries flagged, no automatic opportunity per item.

- Check proposal fields/links, taxonomy multi-label/manual routes, duplicate/merge with lineage, founder correction and typed priority reasons; untrusted output cannot enact or approve.

**Manual / actual evidence**

- Use actual previous mission data and newer research in separate synthesis, show retrieved record IDs/source evidence, reasoned cluster/match/other insight, contradictory/unknown case and actual founder-authored/refined or rejected proposal.

- Check relevant historical action outcome/context, new product/infra opportunity vs marketing not only leads, review output usefulness and false positives with Zack. Record no immediate opportunity if appropriate.

- Show actual or labeled fixture for active S4 core, qualified dormant candidate, insufficient/no-fit and competing S3/5 response; evidence/alternative/counterevidence and explicit scope/permission; automatic conversion must not occur.

### T-12 — Opportunity approval, WIP and backlog (S5-AC-12)

**Automated / contract checks (where applicable)**

- Test lifecycle and distinct approved/active status, stale approval version, authorize specific response, agent cannot approve/carry unapproved external effects. Reject/defer/reconsider/merge with history and retained evidence.

- Configure WIP type cap, saturation and waiting/deferred category, exception by approved owner with rationale, release capacity and reopen; no lost approved backlog or auto drop. Test duplicate and authorization permission.

**Manual / actual evidence**

- Use actual opportunity shortlist and founder triage, revise one, approve bounded response, defer another or explain no action, show queued vs active and follow-ups. Walk real WIP/priority choice incl urgent deadline/blocker without auto execute.

- Review activity/decision history, drilldown, reconfirm permissions if changed. No require dispatch of all proposals.

- Review founder record rejects/defer/approves opportunity separately from S4 dormant activation or new work. Saturated WIP and unapproved candidate do not execute; owner/date/revisit and separate publication/action permission.

### T-13 — Action, outcome and shared M1D work item (S5-AC-13)

**Automated / contract checks (where applicable)**

- Validate playbook config/fields/version, action status and outcomes fact vs interpretation, type statuses including no reply/decline/unknown/attempted/actual successful outcome; wrong permission/invalid attachment rejected.

- Check actual Stage 3 M1D draft format/status/links and redaction, same opportunity can yield nonengineering, one or more actions; full-spec escalation marker; export/draft does not create repo mutation. Outcome ingestion idempotent and read in later synthesis.

**Manual / actual evidence**

- Walk actual approved action or clear internal process example and capture artifact/outcome/time/source and attribution/permission; follow-up and next proposal using it, distinguish attempted from received/verified.

- Review applicable actual M1D work draft, acceptance and owner authorization, actual version-linked proof and source reconnect if appropriate; scope separate engineering, no fabricated external demand.

- Inspect M1D-format scoped work packet with S4 ID/status, rights/prerequisites, alternatives, evidence and next review; reject unsanitized or automatic repo action. Candidate may remain pending with unrelated work active.

### T-14 — Search and asynchronous questions (S5-AC-14)

**Automated / contract checks (where applicable)**

- Test direct search/filter/aliases/pagination while worker inactive, role/access and missing evidence/private counts, safe query/render. Question queue bank-only scope, duplicate/cancel/error/stale answer provenance and no external fetch.

- Verify answer records persist, links are allowed and unknowns/follow-up research proposed not auto approved; founder feedback and selected rerun with new attempt.

**Manual / actual evidence**

- Actually browse/search from phone/desktop while Mac offline and submit question; after actual worker processes, inspect cited bank-based answer/limitations, compare relevant earlier evidence and contradicting case. User can drill to source, no need for inbound local API.

- Demonstrate delayed result, failed job/unknown answer and correction/research proposal; capture actual answer without private content leakage.

### T-15 — Founder workspace and prototype review (S5-AC-15)

**Automated / contract checks (where applicable)**

- Run actual UI/API integration tests for auth, empty/error/loading/offline/unknown states, owner decision version/conflict, mobile layout and keyboard/accessibility; no disabled guard only client side.

- Test briefing drillthrough, task status, merge/source review, WIP and question state backend truth, config no secrets. Static prototype isn't test fixture claiming behavior.

**Manual / actual evidence**

- Record mock discussion with real sample and Zack/Planner decision before UI build, later actual B1/B2 usability review. Show desktop/phone real workflow briefing→mission approval/view evidence→opportunity decision/action/outcome→ask/status.

- Compare actual expected owner capacity and time/friction, explicit revisions to mock rather than blindly matching styling. Capture redacted screenshots and real action status/unknown, offline queue; review what remains manual.

### T-16 — Interviews and discovery (S5-AC-16)

**Automated / contract checks (where applicable)**

- Test template config/linking and consent/privacy access, participant/previous contact and recommendation history, structured outcome states incl unavailable/declined vs interviewed. No automation sends invitations.

**Manual / actual evidence**

- Review actual candidate mission, tailored preparation with real past-behavior questions/successful alternatives and permissions, appropriate founder recruitment attempt or documented reason not appropriate. Call preferred, text/Discord acceptable; no requirement to record.

- If conversation occurs, show consented facts vs interpretation/unknown, market-development fields where applicable, counterexample/next learning and actual follow-up. If no conversion, record attempts/decision and next approach, never fake interview.

- Review research cadence and repeated participant selection; aspiration not quota, question templates not sales pitch.

- Review actual interview or permitted attempts for scenario comprehension, trust/CLI hesitancy, agent use beyond building agents and nontraditional audiences; compare same job/baseline, response vs unknown, no guaranteed conversion.

### T-17 — Demand/supply and fulfillment (S5-AC-17)

**Automated / contract checks (where applicable)**

- Test qualification mapping job/alternative/recency/rights and zero taxonomy, actual identity/visibility/compatibility, links to multiple evidence, defer/reject not drop, small response choices and outcome states.

- Verify actual M1D export/approval if engineering, no automatic publish or forced create; for supported package response run actual repo tests and clean install/run as relevant.

**Manual / actual evidence**

- Use actual cross-source demand and supply sample (including latent generation/showcase case where relevant), inspect alternatives and actual package readiness, qualified real match or explain no match. Distinguish explicit request vs interest and current relevance.

- Owner selects smallest useful response (recommend, intro, enable, improve, compose/create, product blocker or defer), appropriate attempt/reconnect/completed evidence if possible, actual feedback/no reply/unknown. Internal demonstration explicitly labeled if no external evidence qualified.

- Review meaningful demand/coverage and why response chosen, not catalog growth.

- Provide realistic benchmark jobs and negative/composition/permission cases with actual source and rights; distinguish appropriate Tool/Agent/other kind, alternative or abstention, inaccessible/unknown from qualified zero; verify smallest useful response and S4 routing, not compulsory new supply.

### T-18 — Creators and Founding Publishers (S5-AC-18)

**Automated / contract checks (where applicable)**

- Check record archetypes/motivations as hypotheses, contact history and founder-only designation, role/visibility and consent; if badge approved verify accurate rendering and no effect on rankings/Health or automatic assignment.

**Manual / actual evidence**

- Review real creator candidate/work and proposed assistance tailored to actual need/motivation, invitation vs designation decision, rights, recognition permission, actual attempt/no response/feedback and follow-up.

- Inspect public recognition if chosen for truthful description, no false contribution, show potential organic creator and case-by-case visionary exception. Actual independent reuse/creator magic moment counted only evidence.

- Evidence from actual maintainer candidate/PR collaboration or reason not appropriate. Verify original code rights, explicit maintainer namespace and consent, deterministic/guided import evidence and ordinary version maintenance; mock claim-and-publish idea nonpublic pending exact artifact and express approval only, remains dormant without activation. Integration badge distinct from Founding Publisher.

### T-19 — Atomic network evidence (S5-AC-19)

**Automated / contract checks (where applicable)**

- Validate links between candidate roles/groups/evidence incl across platforms, hypothesis vs actual exchange/repeat status, permissions and explicit unknown; independent observations not conflated with actual participant connection.

**Manual / actual evidence**

- Review concrete actual small candidate cluster with complementary work/needs; selected founder-introduction/assistance decision and appropriate attempt (consent/no private disclosure), real response outcome or no interaction.

- Inspect evidence of actual cross-author reuse/recurrence only if observed, distinction candidate/interest/attempt/exchange/repeat/independence; if not ready preserve next experiment.

- Show standalone useful action and founder mediation learning, not attendance/discord member count.

### T-20 — Discord and focused challenges (S5-AC-20)

**Automated / contract checks (where applicable)**

- If optional site link/other product change approved, check route/access, no Discord auth sync or leakage. Playbook validation duration/role/approved proof/rights/consent and outcome states incl nonfinish/unknown.

**Manual / actual evidence**

- Review actual approved lean venue/channel/conduct/moderation and support, private conversations not public. Test actual invite/link if approved.

- Draft real demand/cluster-led small challenge with build/reuse balance, manageable asynchronous timing and optional live session, actual supported starter, rules/quality and optional social consent. Pair format only feasible participant condition.

- Show actual invitation/pilot/appropriate bounded activity or reason not enough participants/permissions, capture nonfinisher feedback where consented, artifact verification and follow-up. No attendance quota.

### T-21 — Organizations, pilots and Adoption Blockers (S5-AC-21)

**Automated / contract checks (where applicable)**

- Validate organization/role records and uncertain relationships, private data visibility, blocker evidence/baseline/alternative/expected verification fields; owner prioritization and handoff gates, no namespace access changes unless separately scoped.

- If approved extended trial/other product changes, test actual entitlements/expiry and private namespace access according to applicable companion spec; no scope creep.

**Manual / actual evidence**

- Review real organization mission (case studies/jobs etc), actual observed reuse/alternatives and roles, pilot/extended trial hypothesis and permission/constraints, tailored appropriate attempt or defer/no conversion record.

- Evaluate specific adoption blocker and actual current product, owner fast-track Stage 3/4 choice or no build, actual cost/constraints and owner decision.

- If pilot occurs inspect real reuse/handoff, repeated economics/ownership/permission, failed or unknown outcome not paid adoption; private vs public clear.

- Exercise qualification using real evidence or labeled cases: agency shares 1.0.0 to two active Team clients, agency retains, later 1.0.1 unseen; independently authorized public/private dependency closure, inaccessible required dependency install fails (verify actual native M1C audit rather than assume); client/agency derived 1.0.1 identities differ with source rights, consumer vs publisher lapse and revocation/resumption only future acquisition, not local recall. Research commercial need and delivery vs client-composed private hosted Tools; M12/M19/M20 are dormant. Validate proposals do not claim implementation; actual access/security tests belong to S4 if activated.

### T-22 — Ecosystem relationships and interoperability (S5-AC-22)

**Automated / contract checks (where applicable)**

- Validate affinity hypothesis provenance/role/uncertainty, proposed pilot status and permission, external-reference not installable by implication; approved technical integration separate test suite.

- Use actual compatible version/standard and current supported API/SDK/runtime in any pilot, check auth/compatibility constraints and immutable APDS; fixtures not external production support.

**Manual / actual evidence**

- Review actual emerging/established ecosystem candidate even if no pain, mutual-value hypothesis/alternative APDS possibility, tailored genuine discussion or appropriate defer and response/unknown.

- Present narrow experiment and Stage 4 decision to Zack with actual Stage 3 trust/auth/reader constraints. If pilot approved execute bounded useful proof and review, no partner claim until observed/permission.

- Record category credibility vs product use vs distribution/infrastructure distinct; genuine contribution may be non-AgentPM.

- Check representative directory edge and badge-as-submission candidate with actual authorized README placement, identity/role/version evidence, stale/spoofed/duplicate/unverified moderation and rejection, no account/form mandatory and no badge as proof/partnership. Include a distinct ecosystem candidate (not necessarily Runner); actual independent bridge or supported proof labeled.

### T-23 — Category insight, editorial and proof assets (S5-AC-23)

**Automated / contract checks (where applicable)**

- Validate linked brief/claims/proof/version/source/permissions and refresh flag; if edited docs/site tests current repo and exact released behavior. Verify no accidental private evidence in public asset; optional proof formats not assumed required videos.

**Manual / actual evidence**

- Review actual insight and brief with owner/Planner incl title/hook/angle/keywords/POV and problem first. Check actual Stage 2 language, current source and real version-linked proof, precise timing only if measured, consent/rights; inspect asset depths and limitations.

- Produce appropriate real approved article/proof/brief or documented publication constraint, record actual publication/outcome where approved, source feedback/gaps and targeted doc opportunity.

- Verify category piece can teach without AgentPM pitch, technical vs product vs external outcome differentiated, no unshipped claims.

- When blog work is chosen, trace approved brief through actual existing PIPELINE.md sequence: Claude outline, Codex draft, Claude polish, factual/proof/rights assertions and Zack final publication authorization; no skipping outline. Record actual pipeline source version or ask Zack if unavailable.

- Review scenario assets with equivalent inputs/job, verified release refs/limits/reproduction, conceptual label where not tested, quick/short/deep linkage, recognizable visual language and static/reduced-motion alternative to terminal GIF. Check comprehension and audience beyond developers, CLI trust and honest costs/requirements, evidence vs guarantee.

### T-24 — Channels, authentic participation and mini-campaigns (S5-AC-24)

**Automated / contract checks (where applicable)**

- Test independent source/channel catalog and segment/roles/config, participation queue and prior contact/history/permissions, campaign record assets/target/outcome/attribution and no automatic external action.

- No target data leaks; pending or draft not sent; automated tests for approval states and role restrictions.

**Manual / actual evidence**

- Inspect actual channel research (specific community/thread/segment, not whole platform), relevant timely signal if accessible, founder vs brand decision, actual context-specific participation or justified no action.

- Run appropriately scoped actual proof-led campaign or approved preparedness with real release constraints, quick/short/deep formats where useful, adapted channels and concrete desired outcome. Record links/approval and actual response/unknown, direct vs weak attribution and costs/time.

- Review follow-up and channel learning, personalized relationship retention, durable assets and proof references. No guaranteed reach/engagement.

- Review real approved proof distribution and early founder participation; if external MCP+Skill listing/tutorial used check actual supported setup, package and channel claim, genuine audience relevance and actual action/response/unknown. Verify additional official Template proof follows actual flagship/follow-up evidence; no auto posts or launch quota.

### T-25 — Agent-mediated discovery and capability routing (S5-AC-25)

**Automated / contract checks (where applicable)**

- For actual approved Stage 4 implementation run its separate contract tests: public/auth scoped metadata, correct visibility before search/ranking, private inputs and identity/credential handling, relevance benchmark/compatibility and exact selected versions, supported host setup. Stage 5 tests linked hypotheses and comparison records, not invented endpoint.

- Test publishable-moment recommendation/approval separation and private access fields, no automatic install/publish.

**Manual / actual evidence**

- Use actual coding-agent workflow/authorized tools to see if task warrants reuse, inspect current supported package, evaluate fit vs generate incl no match/partial; record actual setup friction and limitations of current discovery.

- Verify approved Stage 4 MCP/hybrid/Skill/consumption scope and actual prerequisites; current pgvector/host support and relevance/cost if scoped, no unverified claims.

- For routing comparison if undertaken use equivalent workflow and record search/adaptation/quality/time/total costs incl token unknown and negative result. Review actual providers, affinity and possible founder conversation; no claim of established routing or universal savings.

- Evaluate actual available R1 MCP-only discovery with independent Skill and no CLI/account, then if R3 ready native authorized consumption; no DIY install/lock/publish, private scope only if authorized, Codex/Claude actual setup, agent relevance/follow-up/no-fit. Consult corresponding S4 T sections, e.g. adversarial content, benchmark and access; record actual supported versions or limitation rather than duplicate Stage 4 integration suites. Optional distinct-model delegation cost only if measured; do not gate S5 on unfinished R2/R3.

### T-26 — Measurement, coverage and Magic Moments (S5-AC-26)

**Automated / contract checks (where applicable)**

- Use actual shared event dictionary/version, deterministic trigger/event dedup, successful install vs readiness vs run/cancel/failure/reuse/publish/unknown, stable ID and purpose tags. Permission-safe export/ingest/coverage, scope and optout/consent/retention and prohibited field rejection.

- Test local CLI/runtime with collection disabled, network unavailable/failing and before/after overhead per owner-approved threshold; no added critical path or account. Check existing metrics/rank/health unchanged.

- Verify deny unauthorized internal query/export and identity links; optional context truly optional and no raw prompts/code/secrets/private search etc. If event unavailable show explicit unknown not zero.

**Manual / actual evidence**

- Review actual M1E/M18A source/trigger audit and appropriately early collection before relevant exposure, evidence of actual product event sample/source/coverage and no double count. Record known gaps and denominator; local/external runtime unobservability.

- Use actual permissioned data to analyze at least one path toward meaningful product or network Magic Moment, distinguish first-party/proof/test/independent and activation vs meaningful use. Note multi-path hypotheses, actual outcome attribution vs unknown.

- Report minimal implementation, not a data lake, explicit privacy/overhead results and proposed further measurement only when justified.

- Inspect G3 early M16A checkpoint immediately following shared dictionary acceptance: actual owner, calendar date, target affected band, justified S3 M18A scope, verification before exposure or explicit owner-approved blind spot. Check M2B handoff and repeated status at affected gates; absent events are unknown, not reconstructed or represented as zero.

- Check exact Jan 2 or earlier coverage decision for GAP-01–03 and later GAP-04/07, GAP-08 unknown. For optional journey ID/outcomes, test record-level permission/coverage/consent/retention/deletion/opt-out and actual authorized fields only, no raw private query/prompt or silent inference; absent follow-up unknown, explicit abstention and failure distinct.

### T-27 — Internal hidden relationships and qualified zeroes (S5-AC-27)

**Automated / contract checks (where applicable)**

- Validate stable scoped package/version/declared dependency vs observed use vs inference, actor/purpose/visibility, stale/unsupported/unknown. Test unknown coverage and no result distinguish actual absence vs discovery/compatibility/trust/setup, external link with permission.

- Check no private package graph leakage through export/search/count, no public ranking/graph, actual authorized data ingestion version/coverage.

**Manual / actual evidence**

- Use actual permitted sparse internal inventory/signal and external specific job evidence, investigate real apparent gap/zero or coverage unknown, inspect alternatives and classify, suggest match/challenge or follow-up. Label first-party/test and actual independent behavior only when observed.

- Review combined synthesis usefulness, potential complementary or redundant supply and no fabricated dependency-to-network value, honest limits.

- Use permitted case both composition directions; hidden/private dependency not inferable from root grants; distinguish unavailable/search coverage/no-fit/true qualified gap. Evidence does not require public graph or rank mutation.

### T-28 — Hypotheses, experiments and learning (S5-AC-28)

**Automated / contract checks (where applicable)**

- Test first-class hypothesis history/support/counter, state revision; experiment scoped intervention/baseline/limits/linked mission/action/outcomes and conclusion/next decision, unknown allowed; approvals not duplicated or bypassed.

- Feedback and outcomes influence bounded proposal/analysis with actual refs, recurring suggestions no auto execution, config playbook updates require approval; failure doesn't permanently suppress valid future candidate.

- Check actual handoff rendering and permission/linked source coverage.

**Manual / actual evidence**

- Review actual hypothesis/experiment (actual attempt/comparison can be inconclusive), contrary evidence and alternative explanation, resulting mission/action suggestion/revision/owner decision. Show Zack feedback from real quality review.

- Demonstrate daily briefing and periodic handoff from bank, source/agent and action quality/time/cost, next decision incl scope/deadline. No arbitrary daily mission or success goal.

- Check actual comparable adoption experiment with predeclared observation, alternative, quality/cost/trust, exact version and contrary or inconclusive evidence; show owner choice/no activation and revisit.

### T-29 — AgentPM dogfooding and comparative evaluation (S5-AC-29)

**Automated / contract checks (where applicable)**

- For actual selected package/component run current supported AgentPM/SDK/CLI/Tool/Harness contract checks, exact version/standard and expected result, isolation/permission and fallback; validate adapter profile result schema and provenance equivalence, no hidden internal powers.

- Test private context excluded from public artifacts, actual conditional publisher gates and old compatible functionality. Compare actual result fields/costs where available, no fabricated inputs to assert success.

**Manual / actual evidence**

- Execute actual supported AgentPM capability on real intelligence/operations work and comparably bounded ordinary Codex/Claude/tool approach, inspect actual quality/time/error/usage and source refs; record where fit or not.

- Iterate/evaluate another appropriate opportunity/actual gap during stage, candidate package may be independently useful even if not pipeline fit. Record actual continued use/fallback and version-linked proof, no forced harness choice.

- Review early-band assessments and explicit blocker if cannot run safe real capability; no conceptual example as acceptance.

- Inspect actual beneficial S4 reuse/delegation/import/bridge if available, compare total effort/quality/cost/model constraints with ordinary approach; record no fit and current limitations; distinguish internal evidence from external market proof.

### T-30 — Managed Payments migration and pricing (S5-AC-30)

**Automated / contract checks (where applicable)**

- Run actual companion repo checks with disposable DB, provider test credentials: mapping products/prices/customers/entitlements/checkout links, verified signature wrong/replayed/malformed/out-of-order events, idempotence, payment success/failure/cancel/refund/renewal, entitlement and old/new coexistence/rollback.

- Test approved Team quantity/membership/seat semantics and UI/docs if changed; preserve existing price/entitlements if not. Test no unauthorized member access, double charges or duplicate entitlement.

- Check actual sandbox migration toolkit/checkout/fulfillment where supported, environment separation/credentials. Production customer data never used as test fixture.

**Manual / actual evidence**

- Review actual current official provider docs/account/eligibility and dates/fee (promotional fee vs standard processing) and reported no subscribers rechecked, customer notices/PayPal if applicable. Signed owner timeline, cutover authority and exact price/interval/seat decision or defer.

- Verify actual Managed Payments sandbox and reviewed migration checklist, actual authorized live cutover/status/new links and entitlement/webhook continuity before March 31, 2027, monitoring/support/rollback/forward plan. Any live controlled charge must be authorized; no fabricated payments or subscriptions.

- Evidence exact revisions/actual dates, provider-mode test vs live configuration and verified continuity, remaining blind spots/customer renewal unobserved if none. Billing not gated by other stage.

- Review provider evaluation includes future usage-based and active Team billing status as considerations only; audit actual customer/trial status and Jan 4 selection/provider start/cutover buffer. Check no new metering/hosting/share entitlement or unapproved prices; existing actual sandbox/live continuity remains mandatory.

### T-31 — Integrated closure and ownership (S5-AC-31)

**Automated / contract checks (where applicable)**

- Run relevant CI/contract/integration suites and cumulative auth/queue/ingest/version/restore/regressions across actual affected repos, check no changes to unrelated public contracts, preserve APDS freeze. Link D/AC/T/R coverage and documented conditional disposition.

- Check artifact versions and permission-safe evidence references; verify no missing required actual checks are mislabeled pass.

- Validate billing mandatory completion/continuity evidence and current owner handoff links.

**Manual / actual evidence**

- Actual founder end-to-end workflow and overnight worker/offline Q&A with failure recovery, actual evidence/source/decision/action/outcome/learning and genuine AgentPM use; review real operational exercises across lanes (attempts/declines/unknown acceptable when external outside control).

- Run actual portfolio closeout with owner/Claude: receipts, known limitations/unverified cases/permissions/costs, ongoing source/profile/schedule/restore and backlog, Stage 3/4 status and later hypotheses, no requirement full Stage 3/4 or market fit.

- Zack explicitly accepts or reopens required checks, no auto acceptance from elapsed time. Evidence actual billing migration complete, next support/maintenance ownership and future reviews.

- Verify closeout packet includes actual operating evidence, mandatory cutover, continuing S4 core/candidate status/owner/revisit; simulate unresolved dormant candidate not blocking S5 and explicit limitation for missing concrete capability. No required market adoption.

## Manual checks / release integration matrix

| Gate | Required representative evidence |
|---|---|
| A1/A2 | T-01/02/16/17 initial actual research, nonqualifiers, source permissions, founder decisions, M1A–E exchange and scope/coverage planning; initial timeline check. |
| P | T-04/30 actual approved Managed Payments sandbox, live cutover and operational continuity before deadline; separate Team plan decision. Independent of app. |
| B1 | T-03–09/11–15 first authenticated hosted slice, actual sample/import and manual worker approved mission, separated synthesis, owner decision and recorded outcome, privacy/deny and recovery baseline, mock gate. |
| B2 | T-06–10/14 recurring versioned scope, actual safe scheduled locked Mac and cloud status/queue independent, failure and duplicate tests, source/profile extension. |
| C1 | T-05/11–15 actual living bank, uncertain merge review, search and queued cited answers, founder decision and WIP/outcome, actual UX review/mobile. |
| C2 | T-16/17/13 actual research and creator/need qualification, tailored contact/attempt/unknown, M1D work or appropriate nonengineering path, outcome. |
| D1 | T-18–20/23/24 actual creator/network/challenge effort/authorized venue, rights/permissions and no fabricated participation. |
| D2 | T-21/22/25 actual organizational/affinity mission and pilot/blocker decision, appropriate attempts and explicit Stage 4 gate. |
| D3 | T-23–25 current real version-linked proof, actual appropriate participation/campaign/agent-mediated workflow, truthful unknown outcomes. |
| E1 | T-26–28 actual minimal earlier collection/correct coverage, privacy/local nonblocking, internal+external synthesis, real hypothesis/experiment/feedback. |
| E2 | T-29 actual dogfood trial starts B or earlier; real comparison and iteration/decision with ordinary supported capability. |
| F | T-31 cumulative affected checks incl restore, permission failures, real overnight and founder operation, real evidence of operating exercises, billing continuity, ongoing owner and cross-stage handoff. |

## Expected evidence

For each slice/band: D/AC/T/R, task IDs, actual branch/commit/PR or operation record, exact product and environment versions/config identifiers (no values of secrets); exact executed commands/exit/test counts and failed/unperformed checks; fixtures vs real local/provider/staging/production, permission and actual research source/evidence IDs, redacted screenshots/output snippets/actual approved actions, measured cost/time/coverage and limits. For operational work distinguish evidence, opportunity, actual action, response/unknown and inference. Record owner approval/decision, Claude independent findings and fix/retest, exact released/operational status and next decision. Billing evidence includes actual timeline/prod cutover and reused/changed price/access with authority, no actual sensitive/payment identifiers. Maintain links to canonical records. 
Final acceptance evidence includes actual hosted offline access, actual locked-session scheduled job and recovery, genuine AgentPM use, bank cross-mission synthesis, owner decisions/feedback, restore drill, legitimate operational attempts, actual proof and measurement limitations, verified billing, ongoing runbook and scope/portfolio handoff. 

## Out of scope

No guarantee of revenue, external conversion/interviews, arbitrary package/publisher count or self-sustaining network; no mass marketing/Lightning Strike, full Stage 4 system or unsupported interoperability, public graph or enterprise analytics, all platforms/providers/sources, load test of production or new data collection without approved scope. No live payment/outreach/deployment/publication without Zack authorization. Conditional product changes need actual evidence/decision, not unperformed required technical check marked pass.
