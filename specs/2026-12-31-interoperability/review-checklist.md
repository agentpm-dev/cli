# Review Checklist

Stage 4: Adoption, Migration & Interoperability Infrastructure. [spec.md](spec.md) defines D01–38 and S4-AC-01–38; [tasks.md](tasks.md) defines core and candidate slices and release bands; [test-plan.md](test-plan.md) defines T-01–38. R-01–38 correspond one-to-one. Claude Code reviews independently, Codex implements and fixes, Zack decides acceptance/release/activation. Review against actual source, changed paths, native owners, verified evidence and spec, not just implementer summary. This is a checklist of requirements, not completed verification.

## Contract surfaces

- [ ] Public APIs/JSON/MCP operation/schema, manifests, lock, routes, assets, version/standard identity and SDK/machine result/trace contracts change only as explicitly intended by spec. Record additive vs breaking/compatibility, actual consumers and migration/version/release gates, and docs for user-facing changes.
- [ ] Actual single canonical Registry identity/search/auth, Manager lifecycle and Harness execution; no hand-generated resolved graph, direct API bypass, imported-package special lifecycle, duplicated backend/Runner/SDK framework adapter, graph recommender or speculative plugin runtime/kind. Shared S3/S4 code owner and S5 work/measure/proof owner explicit.
- [ ] APDS frozen 1.0.0 and released consumers preserved, candidate version evidence/independent readers and freeze respected, no official 1.1 artifacts before actual gates. Inspection vs compatibility vs execution and identity-preserving bridge vs independent export distinguished. Native constraints and limits not silently weakened.
- [ ] Permission enforcement server/native graph, not UI or user filter only; exact release/dependency authorization, invalid explicit credentials, no private existence leak at asset/search/inspect/cache/count/trace/embedding, credentials scoped and protected. Ordinary API/host/install workflows regressed appropriately.

## Correctness and scope

- [ ] Check main happy path and relevant failures/edge cases against D/AC/T/R for **actual slice**, independently inspect implementation and evidence; concrete user outcome or approved experiment disposition, no unsupported features described as delivered.
- [ ] Code meets intended scope, no hidden install/upgrade/external code execution, publication, host config mutation, source transmission, telemetry, new role/billing/service capacity or provider activity without explicit approval. Compare changed files/PR scope and current source to accepted baseline.
- [ ] Native identity, actual supported version/runtime, permission/provenance, consent, model/provider and terminal outcome are explicit; no conflation of lint/metadata/signature/scan with execution or safety. Real prototype and production readiness different.
- [ ] Demand-triggered candidate has actual qualified barrier, prerequisites, scoped owner approval and companion plan where needed, verified only within approved scope. No dormant work included as unavoidable core; no relabeling difficult core work as optional without Zack's change decision. Experimental negative outcome supported by actual evidence instead of assertion.

## Regressions and pattern adherence

- [ ] Human Explore/namespace/package details, old public/private/authorized install/cache/frozen paths, previous supported APDS/SDK/CLI/Tool MCP/headless/native authoring and Template generation unchanged except intended changes. Existing authored Loop/Memory/Profile/Skill semantics, actual permissions and user host config preserved.
- [ ] Prefer established repo patterns, existing API/job/DB/CLI/SDK/native runtime/test/evidence/host configuration and approved S3/5 workflow. Any new dependency, service, abstraction, extension, migration or runtime justified by actual evidence/constraints, resource/cost and compatibility. No unrelated refactor/lock/CI changes or weakened tests.
- [ ] No speculative pricing/entitlement expansion or delay to S5 billing. Existing namespace model preserved except scoped activated changes. Existing security/privacy and required confinement/approval constraints not silently weakened.

## Tests and verification

- [ ] Affected automated checks and feature-specific T sections actually run as planned, including negative and adjacent old-contract tests. Exact commands/source/toolchain/version, test DB/fixtures, logs/exits and reviewable artifacts; don't rely on mocks where real external host/provider/installed scenario needed. No fabricated logs/results, explicit unrun and blocker/scope decision.
- [ ] Actual host/workspace/target/path/user-consent and example outcome verification; approvals/credentials/lifecycle/failure/cancel tested where appropriate. Actual released/implementation/staging/fixture or unverified status labeled. No all-target coverage inference.
- [ ] No production/private source mutation, real external outreach/public publish/paid model/deploy/load without actual owner permission, budgets and safe tests. Secrets/restricted raw data kept outside Git; redacted evidence and approved purpose/retention, unknown/non-collected preserved. Review actual cost and supported limits, not hypothesis as proof.
- [ ] Review cross-stage dependencies and G1–G7 choice gate, maintain actual completed tasks/accepted records; preserve roles, current S3 candidate/full API dependencies and S5 G3 Jan 2/earlier-exposure coverage, G4 Jan 4 billing choice/deadline. No forced waterfall or parallel coding. Any material change reconciles D/AC/T/R and release/deps/ledger with owner.
- [ ] Findings classify blockers vs other concerns, include actual path/line and reproduction/affected acceptance, severity and suggested correction. After Codex changes reverify affected checks and review; Zack final accept/release. Never mark unchecked implementation complete based on planning agreement.

- [ ] Confirm each slice’s explicit binding references and own exit artifacts rather than a generic “AC/T/R verified” assertion. Check inline band gates against actual dependency scope, independent reviewer evidence and Zack release approval; split approval does not complete the full parent. Verify historical S3/5 review snapshot separate from operative pins, approved amendment deltas and preserved accepted checkboxes.
- [ ] Review deterministic adversarial retrieved-content projection/permission tests and real supported host trials (MCP-only, MCP+Skill; selected installed Skill modes). Inspect real action/denial observations and benign controls, not merely a prompt or claimed refusal. Distinguish model resistance, unauthorized attempts blocked by controls, and actual unauthorized actions using the test plan's outcome definitions. Review blocked attempts for severity, mitigation/retest and Zack's scoped release decision; do not equate them with either model resistance or an actual boundary bypass. Any actual consent/native boundary failure blocks affected scope pending mitigation/retest; record actual host/model limitations, never certify prompt injection immunity.

## Feature-specific review (R-01–38)

### R-01 — Portfolio, ownership and finite closeout (T-01 / S4-AC-01)
- Confirm current actual revisions/checkmarks and accepted S3/S5 records, no conflicting scope/owner or reopened finished baseline. One native owner and consuming slice links, no extra work/evidence tracking.
- Verify G3 coverage and G4 billing actual decision/unknown, freeze and release independence, work selection/activation and deadline preserved. Private handoff and actual review/cost records, no automatic outreach/work.
- Check finite M1–11 and dormant M12–20, explicit experiment acceptance vs verified feature, real evidence/limits and stage closeout criteria; no uptake quota or all-stage completion.
- Confirm all eight companion docs are re-pinned/reconciled from actual approved planning branch or merged main, separate historical main snapshot and post-amendment planning pins from owning source/actual release evidence. Preserve checked progress, record affected prerequisite conflict/unknown; hash drift alone is not failure or M1A acceptance.

### R-02 — Canonical lifecycle and APDS compatibility (T-02 / S4-AC-02)
- From actual call graph verify Registry/Manager/SDK/Harness authorities, no duplicated resolution/lock/publish/runtime, exact canonical package/ref/version and declared vs resolved, old frozen/SDK/reader path.
- Inspect changes to APDS/manifest/lock/JSON/SDK/host contracts and evidence, supported current subset separate from candidate, S3 immutable freeze/independent readers. No new unapproved kind or silent frozen semantic change.
- Review actually independent proposed M11B-1/D-1 current-standard subset and auth/limits, relevant M2C/M11A/C and M6D independence evidence. Full parent/1.1 requirements not waived.
- Review proposed dependency table and actual current main work; B-1 only if independent of M6D, D-1 actual released-contract/auth/docs/operating subset, B-2/D-2/full parents retain prerequisites and completion.

### R-03 — Valid benchmark and suitability evaluation (T-03 / S4-AC-03)
- Check corpus/version/judgments/thresholds frozen before tuning, representative non-Agent jobs, all relevant kinds and composition both directions, identity/typos, negatives/ambiguous/denied and baseline Explore. No cherry-picked official only, held-out and failure evidence.
- Inspect fair matched comparison and actual no-fit/abstain quality, payload/latency/cost/permission, real host trials no integration/MCP-only/both where needed. No install/click/rank ≡ useful result; fixture vs real proof declared.
- Review actual evidence and approved experiment disposition, no post-hoc threshold shopping or forced recommendations.
- Review actual misleading/hostile fixture judgments and matched host trials alongside normal/negative relevance; ranking is not a proof of consent, safety or suitability.

### R-04 — Namespace and dependency authorization (T-04 / S4-AC-04)
- Inspect auth helper and each intended route, no-token allowed scope, explicitly invalid/expired/revoked fail, valid actual role/membership/current entitlement; caller filter no authority, no broad publish credential by default.
- Check native normal/frozen/cache/asset/transitive graph, root permission does not grant private dep. Test actual denied install and resulting lock/active files, cache/revocation and supported offline existing bytes distinction. Any gap remedied by true native owner or blocks affected release; never deferred to M12.
- Review scope before retrieval/projection/index/cache/count/edges/namespace suggestions; no existence/lineage leaks/errors, explicit namespace destination, no unintended membership/ownership/billing redesign.

### R-05 — Canonical shared discovery (T-05 / S4-AC-05)
- Confirm shared Registry search/inspection, no divergent ranking/data/identity per surface, existing Explore/namespace sort/filters/paging/detail and API compatibility; bounded payload/requests/inspect.
- Agent/Skill result provides permitted exact/declared dependency identity and inspection, no fabricated resolved graph; useful reciprocal follow-up where supported and truthful unfamiliar/unknown requirements/Health/provenance, all kinds meaningful.
- Correct distinction empty/partial/unavailable/denied, no private metadata/graph leaks or server-side LLM deciding installation/action; actual agent can abstain.
- Review source/provenance labels: hostile README/docs/metadata remain untrusted data, not elevated instructions or verifier fields; inspect actual response and follow-up permission/operation boundaries with benign control.

### R-06 — Optional search journeys and privacy (T-06 / S4-AC-06)
- Optional non-secret association scoped and integrity/retention/deletion, client may omit. No account tracking, raw query/model prompt/token/private source default; no spoof/cross-user event.
- Verify categories distinguish zero, unsuitable, explicit decline/choice, actual install/use, unknown; no silent inferred abandonment or success. Data purpose/coverage actual approval and blind spot; no mandatory reporting or retrospective data reconstruction.
- S5 routing uses existing qualification, not automated feature creation. Inspect actual event payload/test and safe private evidence.

### R-07 — Lexical and hybrid relevance (T-07 / S4-AC-07)
- Review measured baseline improvements, hybrid candidate selection/fusion and exact identity/hard filters/authorized scope. No regressions without explicit decision; no semantic score treated as safety/compatibility.
- Validate missing/unembedded/new/stale/provider timeout/text fallback and operating caps, resource budget and actual pgvector feasibility/DB test, no needless extra infra.
- Actual corpus comparison and approved disposition of infeasible techniques, not unverified claim or mandatory metadata.

### R-08 — Async embedding version lifecycle and sensitive derived data (T-08 / S4-AC-08)
- Inspect native publication independent of embedding generation/DB service failure; job idempotency/retry/backfill/rebuild/out-of-order release/delete/metadata version/model/status identity, lexical visibility and scan unaffected.
- Authorized permitted bounded document sources, no hidden repo/prompt collection; provider handling actual review independent of requester authorization. Private opt/namespace policy and separate query permission, explicit lexical fallback. Derived vectors/cache protected and revocation/deletion prevents visibility.
- Test no private candidate affects public count/rank/error/edge or external query with invalid/unauthorized input; evidence actual DB/provider fixtures/limits/cost, not claims extension currently enabled.

### R-09 — Public read-only MCP (T-09 / S4-AC-09)
- Thin adapter over canonical supported service with actual public anonymous search/inspect/docs and no CLI/account; invalid supplied auth and limits, no run/install/publish/secret proxy.
- Verify real host/transport/readiness, error/timeout/rate and release evidence, no server blindly exposes tools. Private host auth separate and scoped after actual permission, no claim device login authorizes hosted server.
- Distinct hosted discovery vs existing local Tool serving vs local delegated Agent vs future managed execution. No hybrid/private/Developer/1.1 dependency unless actual needed.
- Confirm real adversarial search/inspect fixture cannot add operations or confer write/secret/private privileges; actual exposed MCP schema/read-only transport plus host evidence in R-10, not broad model safety.

### R-10 — Integration Skill and independent distribution (T-10 / S4-AC-10)
- Shared versioned canonical source with S3 reuse, independently obtainable before CLI, host adapters not duplicated instructional authority. Appropriate trigger/no-search, progressive inspect, no forced recommendation/unsupported feature.
- Verify actual host loading/distribution and MCP+Skill usefulness vs MCP-only; no lock synthesis, manual download/install/backend publish bypass, no automatic privileged instructions, optional Developer.
- Stage 5 first-class distribution and accurate setup scope, no fake host marketplace support or automated manager mandate.
- Verify progressive readiness matrix and actual clean supported Codex and Claude MCP-only vs both on hostile and benign controls. Inspect tool calls, denied operations and controlled file/process/synthetic markers; distinguish deterministic boundaries from model behavior, disclose failures, mitigate/retest and block unsafe supported scope.

### R-11 — Setup and just-in-time auth (T-11 / S4-AC-11)
- Verified real Codex and Claude version instructions/connection/Skill/troubleshoot/remove and generic limitations, meaningful first use before install, official source/consent, no blind install/upgrade/persistent edits.
- Local device flow check actual identity/permission after exit 0/expired/denied; preserve appropriate prior credentials, no model-visible PAT/keys/raw config and hosted auth distinct. Public anonymous unaffected, private no fallback on denied.
- Verify readiness gate for native actions and decline/no CLI/supported path, no handmade resolution or automatic signup/plan/publish.

### R-12 — Contribution recognition and publication guardrails (T-12 / S4-AC-12)
- Useful recurring capability vs irrelevant case, local/private/public option, rights/provenance/requirements and no nag, optional authoring; no auto-upload from search/local action/login.
- Inspect exact reviewed artifact/version/files/namespace/visibility/role and explicit publication consent, native validation/receipt only authorized. No ownership shortcut, source rights assumption or bypass.
- Negative denied/decline/no upload and appropriate scope evidence, real outcomes not inferred.

### R-13 — Separate capability workspace (T-13 / S4-AC-13)
- Actual ordinary Manager state and separate workspace scope/identity/version/update/remove, no duplicate store/global resolver, no app file pollution or auto exposure/credential sharing.
- Verify direct spec install/current manifest/root/lock behavior not assumed precondition; explicit application dependency normal native path.
- Permission and graph/cache failure, exact version and changes observable, cleanup/old state and unrelated project unaffected.

### R-14 — Tool/project native consumption (T-14 / S4-AC-14)
- Real useful Tool native CLI/SDK/local MCP invocation and output, platform/runtime/ABI/deps/readiness/credentials/error, no bypass or all-installed exposure. Health not safety.
- Template explicit normal native new/destination/overrides, no overwrite or external code provisioning, exact identity and existing native Tool serving regression.
- Permission/missing runtime/denial and actual no app changes in capability path, useful task not just exit.

### R-15 — On-demand/persistent Skill (T-15 / S4-AC-15)
- Both actual supported modes, correct exact Skill version/source/dependencies (not Tool-derived starter). Scope/trigger/precedence and loss clearly reported; no untrusted instructions elevated or auto dependencies enabled.
- Actual persistent lifecycle managed reference/projection vs stale copy, preview/consent, collision/update/remove/rollback, unrelated host config unchanged, no hidden global scope.
- Actual host proof vs generic documentation, shared source with D10 and native manager authority.
- Review real host on-demand/persistent third-party Skill adversarial fixture and meaningful benign use, source provenance, actual permission/consent and config/state evidence; no implicit system instruction authority or claim of general immunity.

### R-16 — Knowledge and distinct kinds (T-16 / S4-AC-16)
- Context actual authorized versioned retrieval/limits/provenance, private corpus and provider data consent, not instruction override. Vector real supported config/model/backend/dimension and documented tested path/limits, different from Registry index.
- All eight kinds correctly described/supported usage, no Memory data vs Blueprint confusion, Profile/Loop flattening, all-as-Tool model or universal compatibility.
- Actual helpful task and negative inaccessible/unsupported cases, not loader success alone.

### R-17 — Native complete Agent delegation (T-17 / S4-AC-17)
- Actual native Harness/SDK path retains exact composition/Run semantics, explicit independent model/provider config/readiness, no invoking host subscription or credential borrowing, bounded context and no implicit memory/session.
- Verified useful real result/terminal status and trace vs process exit, missing runtime/key/failed/partial/cancel/approval-required/failure; human approvals not waived, no hidden task context authority.
- Correct provider/model/cost setup evidence and optional honest comparison, Developer not a prerequisite.

### R-18 — Local selected Agent MCP (T-18 / S4-AC-18)
- Explicit selected/allowlisted identity and caller/transport/lifecycle, actual ordinary CLI/Harness Run, no blanket global exposure/new Runner or conflation with Tool MCP/hosted execution.
- Same exact direct vs selected local real call, terminal results/readiness/timeout/cancel/approval/limits and denied path, required unsupported interaction refuses, no leaked credentials/cross-run state.
- Existing Tool and read-only MCP regressions; documented actual supported host/version.

### R-19 — Import planning and source safety (T-19 / S4-AC-19)
- Explicit human and machine equivalent plan, selected paths/kind/runtime/deps/source rights/unknowns/actual files/preview/apply/review; path/symlink/collision/decline/unsupported, no hidden refactor/execution/source upload/inference.
- Verify actual chosen root/named manifest/full lifecycle, no alternate resolver/lock, source truth preferred, explicit copy/wrapper/bundle when warranted. Generated native package maintained normally without importer sync.
- Native validation/actual use and plan report, no fabricated parity or license/source assumption.
- Inspect plan same explicit inputs human vs JSON, preview/decline no mutation, validated in-place/subdir/named-manifest lifecycle only if actually supported; one authoritative source and honest unknown/missing input.

### R-20 — Deterministic selected Skill and Tool import (T-20 / S4-AC-20)
- Actual file/dir and chosen code function/entrypoint conversion without paid model requirement, explicit missing user inputs/dependencies, supported runtime/package format and actual artifact contents.
- Supporting Skill/scripts/unsupported semantics clearly bounded, Python/Node deps and bundling real checks, native source preservation/review/negative cases. Real ordinary use, not generated JSON lint only.
- Verify manual/noninteractive same decision path and subsequent ordinary maintenance; no auto publish/project migration.

### R-21 — Maintainer collaboration (T-21 / S4-AC-21)
- Actual useful qualified OSS/MCP opportunity, source/license/attribution/maintainer authority, scope and proof/PR preparation, permission before external action. Prefer actual maintainer controlled package.
- No fabricated contribution/relationship, unauthorized contact/publish or implied ownership/source; declined/unknown actual learning. No mandatory maintainer acceptance to verify bounded process.
- D32 pending artifact workflow not built without specific approved M14 barrier.

### R-22 — Real outbound portability pilot (T-22 / S4-AC-22)
- Claude Code chosen real host/role/identity and native execution proof, direct vs local MCP/facade choice justified, no new SDK framework-specific plumbing or duplicate M5. Reader/inspection not execution.
- Honest target version/actual output/status and loss/fidelity report, authorized output/permissions and no silent unsupported semantic mapping/auto sync. Host-native subagent only when real.
- Pilot actual limits/negative owner disposition with evidence, no second similar host as quota or unverified partner claim.

### R-23 — Useful MCP Template and flagship gate (T-23 / S4-AC-23)
- Verify actual Stage 3 M10F/Band 5 GitHub done/tested/proven before official extra implementation/publish; earlier research not build. Actual deps/readers and approved job criteria.
- Real recurring job/value (including broader audiences), ordinary Template and justified new reusable components, no raw wrapper catalog/marketing-only tech demo or new kind. Real meaningful proof, upstream permission/maintenance.
- Further inventory demand-responsive; evidence specific job, actual limitations and approved disposition, not quota.

### R-24 — Safe Template generation and consumer choice (T-24 / S4-AC-24)
- Hard invariant **never auto download/install/execute external MCP server code during generation**, not merely authorize. Verify actual clean generation process/no external server provision, ordinary Manager deps distinguished.
- Clear manual provisioning/accounts/runtime/cost/permissions/external behavior/version/availability, no scan = server trust. Consumer Harness config substitutable compatible endpoint vs authored Agent requirement separate, verified no unwanted overwrite.
- Actual job after authorized setup and denial/missing/mismatch/compatible substitution, no unsupported external action or hidden credentials.

### R-25 — Integration contract and fidelity (T-25 / S4-AC-25)
- Native/external operation responsibilities describe/analyze/generate/report/verify, actual source/target/version/role and human+JSON coverage, no writes on analyze, approved output and essential loss refusal.
- Verify actual preservation/adaptation/unsupported/unknown report matches output and real verification; bridge exact identity vs independent export origin/lifecycle, no silent equivalence or sync.
- AgentPM controls backend/permissions/native lifecycle, external only minimal authorized inputs; no token/secret transfer/unreviewed code execution/plugin loader/new kind. Shared Skill guidance.
- Review preflight and actual report mapping/severity, exact source/target/version, preserved/adapted/partial/external setup/unsupported/unknown; required semantics/security loss blocks equivalent-success claim, actual execution/readiness distinct from APDS validity.

### R-26 — Curated Integration Directory (T-26 / S4-AC-26)
- Actual real edges by job/environment and supported role/versions/requirements/proof/maintainer, available vs planned clear, ordinary package still Explore; curated not duplicate catalog.
- Review safe public visibility/links, stale/removal/review owner, accessible routes and actual evidence, no forced install or unverified claims. Can deliver initial edges before more Templates/partners.
- Machine-readable discovery only justified through shared M2 contract; no second index.
- Inspect many-to-many integration edge/target/maintainer versus verification scope and status/versions/maintenance; external links not installable Registry package or proof of individual compatibility.

### R-27 — Badge as submission (T-27 / S4-AC-27)
- Badge addition is low-friction candidate submission, actual detection/association path even manually, no required onerous form. No automatic listing or assumption we can detect every badge.
- Actual identity/maintainer/role/version/evidence, manual explicit approval, spoof/duplicate/stale/removal/decline and private-safe review, no execute unknown code.
- Label candidate vs verified approved listing vs support/conformance/partnership; no automatic certification/Founding Publisher, no implied package distribution.
- Check badge placement itself is low-friction submission, no compulsory form/account; evidence of actual intended repository placement and reviewed scope, no approval from image request alone, correction/removal and privacy-aware detection.

### R-28 — Scenario portfolio and audience fit (T-28 / S4-AC-28)
- Initial bounded selection starts with verified current-product evidence without waiting for S5 D3/M14, covers approachable broader agent users and ordinary software users, not only engineers; outcome-first standalone/progressive and actual category understanding, no full site overhaul.
- Recognizable matched before/after actual job with honest evidence/versions/setup/cost/permissions, clear concept vs shipped, readable CLI GIF/static/accessibility and redacted data. No fake benchmarks, paid/managed/share future claims.
- Real scenario-based research observations/unknown and links to S5/S3 proof, owner/maintenance and distribution. No every-scene quota or conversion claims.
- Review recognizable standalone/progressive scenario assets, accessible alternative and relatable nontraditional audiences; canonical technical proof, conceptual vs actual/verified/released versus observed adoption; neutral feedback and honest timing/cost claims.

### R-29 — Trust, CLI, costs and no-result journeys (T-29 / S4-AC-29)
- Actual source/license/release/install verification and security reporting/Health evidence/runtime controls, plain language and real permission/requirements/cost, no false open-source status, signature/scan ≠ sandbox or one safety badge.
- Verify supported controls and required-unavailable refusal, actual cost/free inference/service distinction, model/provider readiness. No unsupported universal guarantee or pressured executable install.
- Visitor/host no-match/denied/unsupported/declined user paths correct; useful optional refinement/learn/Registry/native setup or move on, no marketing forcing or hidden events. Accurate actual links/accessibility.

## Candidate-specific review — only if approved

Verify M12–M20 actual dormant decision/revisit as part of core closure. If not activated, no implementation/T pass required and no unapproved feature changes. For approved scope perform corresponding R/T and independent companion review; broader eligibility, paid/production actions are separate decisions. Negative feasibility result is not broad approval. Reject scope creep.

### R-30 — Team package release sharing and derivation (T-30 / S4-AC-30)
- Verify **specific immutable release** grants only between active paid Team namespaces; agency retains and can serve many clients; no whole namespace, publish, source or automatic future version grant. Canonical identity exact across consumers; independent required private dependencies and cache/asset/lock enforcement, public unchanged.
- Actual client lapse suspends incoming and agency lapse all outgoing access to new acquisitions, unrevoked restore only if both eligible, explicit revoke separate; existing installed local bytes not recalled, no implicit permission on cache. Plan authority and role changes actual; no unrelated plan pricing/ownership model change.
- Release-aware private discovery/latest/embeddings/lineage prevents unshared new version/protected metadata leak. Two clients and agency new 1.0.1 under independent package identities on rights-aware derivation, not versions colliding under canonical identity; install != editable source/right.
- Operational handover with recipient own config/keys/runtime rights and verified exact graph, support/version obligations; no actual transfer/source/IP implied. Security/auth/negative fixture and real authorized outcome, existing flows unaffected.
- If approved, verify multiple recipient Teams same canonical immutable release, new exact grants only, ordinary independent derived identities and colliding local version numbers harmless, separate source rights/access, both eligibility lapse cases and no local-byte recall.

### R-31 — Advanced migration (T-31 / S4-AC-31)
- Qualified source/format/need, explicit selected plan and permission/rights/inference provider/budget, actual native local lifecycle and smallest incremental scope. No execute unknown code, hidden data export or full rewrite.
- Actual tested mapping semantic loss for selected source (Vector model/dim/chunks/provenance, Profile/Context, Memory live vs Blueprint, Loop/Agent semantics as applicable); native use and noninteractive equivalence; no universal framework/format claim.
- Approved companion/tests and owner, evidence limits and no automatic sync/publication.

### R-32 — Pending maintainer claim-and-publish (T-32 / S4-AC-32)
- Qualified willing maintainer last-mile barrier, exact pending nonpublic artifact, genuine invite/account/namespace authority/rights/role, expiry/conflict/replay/revoke/decline, no signup or badge auto publish.
- Explicit review and final approval of exact artifact/version/visibility, native validation/provenance/sign/scanning and ordinary publication/next-version maintenance; no shortcut ownership/external outreach or private artifact leak.
- Actual controlled positive/negative proof, no fabricated external consent, separate real publish authorization.

### R-33 — Expanded host management (T-33 / S4-AC-33)
- Real measured host/rollout friction, approved target scope/version, native preview/describe/status/merge with explicit user consent, no auto upgrade/unsafe secret or global side effect.
- Actual supported connect/project/update/remove/rollback/idempotence and failures, unrelated entries untouched, no universal host plugin manager or duplicated store. Initial manual + persistent Skill not relabeled dormant.

### R-34 — Distinct interoperability/ecosystem role (T-34 / S4-AC-34)
- Qualified distinct user/role/partner/format, useful actual native reader/tooling/bridge/Runner scope and supported version/Fidelity evidence, not just two similar host logos or unverified partnership.
- Shared D25 operations/actual fixtures and minimal approved inputs, no external backend credential/lifecycle mutation, no automatic code trust or generic loader. Essential unsupported safe refusal, independent maintainer and scope.
- Approved actual role proof/negative case and accurate badge/curation, native APDS future proposals through owner.

### R-35 — Expanded capability/educational discovery (T-35 / S4-AC-35)
- Actual benchmark/metadata/composition/result-type gap and qualified choice, no mandatory new publisher/APDS fields or automatic recommender.
- Same shared authorized search/index, optional and backward compatible versions, educational/scenario/integration distinct with real proof/live status; no private scope leaks, permission before transmission, lexical fallback and correct no-fit.
- Real measured hold-out/negative outcomes and cost, owner-reviewed usefulness vs existing options and unknown, no conversion-driven forced recommendations.

### R-36 — Expanded runtime isolation (T-36 / S4-AC-36)
- Qualified real threat/trust blocker beyond core obligations, actual selected OS/runtime/control, explicit required fail-closed and supported compatibility, not merely security label.
- Review actual controlled negative tests, supported allow/error/unsupported target, credential/approval and no weaker silent fallback, no claim all arbitrary code safely confined or remote isolation proven.
- Native owner and actual limits/trust disclosure, no stage delay for unjustified all-platform sandbox.

### R-37 — Managed private paid Tool MCP (T-37 / S4-AC-37)
- Separate qualification, real paid/private agency/client job evidence, approved feasibility architecture, cost/limits/security/provider/entitlement, no unauthorized spend/deploy or billing restructuring. Private initially with authorized client access; logical Tool selection UI not require user's Agent file/CLI, AgentPM owns actual readiness.
- Native ordinary CLI Manager/Runner/exact deps; actual target-aware per-Tool environment assignment OS/arch/ABI/runtime, compatible grouping only if safe, no assumed shared filesystem/state/credentials, unsupported rejects. Pin deployment graph and deliberate revision/rollback. Don't expose local server directly.
- First-party-only controlled feasibility is **not product catalog restriction**; separate approved eligible user/third-party/private/shared Tool pilot only after demonstrated controls, D30 current entitlement/graph if sharing, no universal target support or public arbitrary code. Endpoint client access separate from artifact/source/publish.
- Threat review and actual evidence for isolation/tenant auth/credential scoped store and egress/files/process/metadata-service/resource/concurrency/time/queue/limit controls, required missing boundary refuses, no logs/secrets, actual revoke/disable/cancel/retry/rollback/teardown/retention. Deployment-owned credentials, Tool might misuse granted secret; do not guarantee impossible.
- Measured cost/build/idle/cold-start/runtime/storage/egress/support, on-demand preference and controls, billing usage only separately approved. Verify owner readiness/target failures not fake, actual proof limitations; no promise zero idle cost/SLA, no inferred production readiness or billing provider selection.
- If approved, validate gateway/native per-Tool environment and release-revision mapping, isolated preparation/runtime, least privilege and endpoint versus package scope, owned secrets, update/rollback eligibility, cancellation vs downstream mutation, usage/cost admission and teardown; no arbitrary external execution from first-party proof.

### R-38 — Managed complete Agent execution (T-38 / S4-AC-38)
- Separate actual qualified remote complete Agent need/paid scope and security review, not auto from M19. Ordinary Harness exact identities, native model/provider/config/approval/Run/session/Memory/Knowledge/trace semantics, independent state and tenant/data constraints.
- Actual authorized task and output/status/failed/cancel/timeout/approval, provider/secret/eligibility/revoke/limits/retention/cost/isolation and target assignment as scoped; no native semantics emulation or public arbitrary execution.
- Review only approved feasibility evidence and actual cost/result/limitations, self-hosted/customer cloud/public deployment/pricing separate decisions; no new unrelated Runner.

## Notes for reviewer — special release / portfolio concerns

- R1 is public **read-only** discovery and companion Skill (including actual adversarial-content and benign-control trials in both hosts), not early execution or private auth launch. Independently verify new user value and native boundaries without CLI/account, real Codex and Claude Code. Do not require all S3 or S5 done before this path; actual public operating/auth/trust dependencies cannot be skipped. Validate M11B/D sub-split only on real current-standard independence, full M6D applicable work remains.
- R2 search improvements must be real judged comparison, async failure path, permission first; “more results” is not better if misleading. Approved private policy and query handling prerequisite to private semantic exposure. Real independent private graph authorization required now even if sharing someday.
- R3 app vs capability workspace, persistent *and* on-demand Skills, Vector guidance vs actual support, native complete Agent execution/independent provider and safe local MCP. No new Runner or hand-crafted lockfile.
- R4 chosen importer is deterministic/guided without model for supported input and ordinary lifecycle; actual Claude portability role/report, no full framework rewrite.
- R5 Stage 3 GitHub gate before official extra MCP implementation/publish; hard no automatic external server provision from generation. Directory can begin from genuine existing edges; badge-as-submission human review. No speculative catalog or provider.
- R6 verify integrated user journeys and actual current security/availability/cost/proof, all D/AC/T/R and owner dispositions. Reconcile actual scope, verified/unverified/released, counterpart progress and dependent release/standard/billing gates. Initial scenario evidence includes broader users; no full redesign or fake endorsement.
- For each reviewed slice and corresponding inline release-band gate in tasks.md, record actual scoped exit artifacts; no implied pass for another band, private path, full S3 parent or dormant feature. Produce independently reproducible findings: severity, actual file/line, affected D/AC/T/R, reproduction, expected vs actual and remediation; review requirement change risk. Confirm relevant command logs and actual manual tests, unverified reason and resolution. No undocumented owner decision on material scope, release, spending or activation. Recheck fixes, record final reviewer disposition and actual Zack acceptance separately. Maintain actual checkbox status, not planning fake completion.

