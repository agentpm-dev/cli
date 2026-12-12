# M16B verification and review handoff

M16B delivers a [standalone future AgentPM Developer brief](agentpm-developer-handoff.md),
a [newcomer walkthrough script](m16b-comprehension-walkthrough.md) and an explicit
[participation/observations record](m16b-observations.md). **The owner confirms Claude review passed for M16B.**
The owner also confirms all CI passed. **M16B is complete.**
[Review record](assets/m16b/claude-review.json), [CI acceptance](assets/m16b/owner-acceptance.json). No new
product UI, assistant or Harness behavior is implemented.

The owner will schedule the actual walkthrough and has explicitly made it
nonblocking for the milestone and release. There are zero participant sessions.
Empirical S2-AC-21 comprehension remains unverified; technical regression checks
and prior owner/reviewer acceptance are not substituted for newcomer observations.

## Acceptance and decisions

| Requirement                     | Delivered evidence / disposition                                                                                                                                                                                                                                                                             |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| S2-AC-20 / T-ONB-07             | Self-contained brief includes the category/layer model, Registry supply rationale, existing foundations, own idea → reuse/create → real lint/test/run → optional publish → optional sharing, inputs, proposed future acceptance, meaningful outcomes and open decisions. Implementation explicitly deferred. |
| S2-AC-21 / T-ONB-08             | Script probes first impressions before providing answer notes, manifests/immutable standard, readiness/evidence, Try execution and discovery of Build/Publish/Template. Recording and triage prepared. Actual observations unverified; owner-scheduled/nonblocking.                                          |
| D15                             | Keep existing homepage paths and Guides, with manual/Template alternatives; no separate hub. The owner's new Explore suggestion is a future candidate only: no-result recovery and/or a quiet action after search results. Placement, editable intent and return-state behavior need future planning.        |
| D16                             | Card infrastructure is delivered. Future Developer work offers the existing link/snippet after optional publication, with latest/pinned choice and separately chosen README edits. No second renderer or premature assistant CTA. See reconciliation below.                                                  |
| Owner's Harness-first direction | The brief prioritizes Harness/TUI and explicitly separates Run/session context, workspace progress and optional durable Memory. Potentially substantial continuity work requires assessment and its own approved prerequisite scope. No Runner refactor is authorized here.                                  |
| Supporting package plan         | ChatGPT's future planning session must inventory existing capabilities to reuse/update, new Tools and other package kinds, contracts, tests/docs/publication and dependency order, distinguishing host prerequisites. No package inventory is falsely presented as already decided or implemented.           |
| Independent review              | The owner confirms independent Claude review and all CI passed for M16B. Acceptance is owner-reported; no hosted CI run/SHA was independently fetched.                                                                                                                                                       |

No participant finding was invented to justify a product edit. Source review
found no additional material copy/UX blocker. Any actual misunderstandings found
later must be recorded with fixes/retests or explicit follow-up disposition.

## Cross-check against active implementation

The check uses current source, not only planned contracts. Repository revisions
and hashes are recorded in [source baseline](assets/m16b/source-baseline.json).

| Contract in the brief/script                                         | Current source checked                                                                                                                                                                                                                                                                                                                                                            |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Three distinct entry paths and real destinations                     | Web `src/components/landing/StarterPaths.tsx`; API `docs/v0.1/getting-started/{try-an-agent,build-an-agent,start-from-a-template}.mdx`, including Guides metadata and optional publication.                                                                                                                                                                                       |
| Exact independent first-use selections; honest unavailable state     | API `config/first-run-agent.json`, `config/first-run-template.json`, `app/stats/application/first_run.py`, `first_run_template.py`; web `src/lib/get-first-run-agent.ts`, `get-first-run-template.ts` and both guide components. Current choices are Devwork0.1.11 and CLI Automation Worker0.1.1, not permanent feature logic.                                                   |
| Raw selected-version definition and immutable declared standard      | Web `src/components/packages/PackageSource.tsx`, manifest route helper and Agent overview tests. Legacy compatibility-only references and declarations remain distinct from validation.                                                                                                                                                                                           |
| Init, lint, install, publish and actual execution boundaries         | CLI `crates/agentpm-cli/src/commands/{mod,init,lint,install,publish,harness}.rs`, guide literal commands and help/authoring regressions. Audited scope flag is `--apds`; no new flag or schema is proposed.                                                                                                                                                                       |
| Harness sessions do not promise conversational continuity            | CLI `commands/harness/tui.rs` `start_run_from_composer` clears displayed transcript and starts a Run; `harness_engine.rs` `HarnessSession::start_run_with_id` creates fresh Run state. Existing Session events/usage and Memory support are acknowledged, not mislabeled as absent. No claim that a second input automatically receives the previous Run's complete conversation. |
| Existing Card URL pairing, authored presence and public-only sharing | Web `src/lib/package-card-links.ts`, `package-card.ts`, `components/packages/{ShareAgentCard,PackageCardFace}.tsx`, `lib/package-card-renderer.tsx`, `app/packages/[packageId]/[version]/card.png/route.ts`; API `app/tools/application/public_card.py`.                                                                                                                          |

### D16 reconciliation and follow-on location

The [original investigation](m11b-d16-card-decision.md) and
[M11B verification](m11b-verification.md) are historical. The current Card has no
outer margins, transparent rounded corners and branding inside the PNG, as
recorded in [M14B verification](m14b-verification.md). Both exact-version and
latest image/detail selectors already work; all-kind social previews do not
imply that every kind gets the Agent-only interactive sharing action.

Anonymous live eligibility precedes rendering-cache and ETag returns. The
regressions exercise warm-cache/private/unavailable paths and bounded work.
External proxies can retain prior public images. The owner confirmed all three
Agent Cards looked correct in actual GitHub READMEs during M15A.1:
[owner acceptance](assets/m15a1/agent-closeout/github-readme-owner-acceptance.json).
This supersedes a blanket claim that GitHub appearance is still untested. It
does not measure Camo refresh latency or catalog-wide crawler capacity.

The remaining Developer work is **orchestration of existing sharing**, in the
subsequent AgentPM Developer stage's approved spec. That stage also decides
Explore entry placement and assesses the Harness continuity prerequisite. M17's
broad docs refresh, a new assistant/wizard, new storage, schema changes and image
infrastructure are outside M16B.

## Checks executed for this changeset

| Check                                                                                                               | Result and evidence                                                                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Focused web regressions for homepage/Guides, independent selections, exact Source and public Card face/render/cache | 85 tests in 9 files passed; [log](assets/m16b/web-tests.log). Exact command in [summary](assets/m16b/summary.json).                                                                                             |
| Focused API selection/Card regressions                                                                              | 23 tests and 71 subtests passed; [log](assets/m16b/api-tests.log). Includes local-override string guard, recipe required/undeclared variables, selected-release/public visibility and pre-render rate limiting. |
| CLI help and real authoring regressions                                                                             | 20 tests passed, including all eight kinds and real init/lint behavior; [log](assets/m16b/cli-tests.log).                                                                                                       |
| Markdown/JSON formatting and local reference/public-doc source integrity                                            | Final results and exact commands in [document checks](assets/m16b/document-checks.json) and summary. Public URL paths were checked against local route/doc sources; no new production availability claim.       |

The first API attempt failed collection because the required test signing key
was absent. [Diagnostic log](assets/m16b/api-initial-collection.log) is preserved;
the successful rerun uses the same dummy base64 key as existing CI, not a real
credential. No application change was needed.

No new test asserts prose keywords as a substitute for behavior. Existing
regressions hold the implementation assumptions; the requirement/decision matrix
above and a direct read of the brief check the planning deliverable. The owner subsequently confirmed Claude review passed, including the milestone's
portability review requirement. No participant walkthrough is inferred from that acceptance.

## Scope and remaining limitations

Only internal planning/evidence documents changed. No migration or product code,
schema, SDK, CLI parser, lockfile, search/ranking, billing, permission, analytics,
publication or deployment change. Earlier legacy/private behavior is unchanged
and selected public-only negative cases still pass. No package install/model call
or live participant session was performed in M16B.

[M16A verification](m16a-verification.md) separately records actual Build/Template
execution, customization, staged publication, browser/keyboard checks and owner/
review/CI acceptance. Those checks are carried forward, not labeled newly run.
No new visual/browser, full-build, typecheck or full-suite run is needed for these
documentation-only edits; production activation/rechecks stay in Release Band 5.

Implementation, independent review and CI acceptance are complete. Actual participant comprehension remains explicitly unverified
and nonblocking under the owner's scheduling decision. Any future Harness
continuity implementation is a planning prerequisite, not an unmet M16B product
implementation requirement.
