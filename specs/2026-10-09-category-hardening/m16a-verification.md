# M16A verification and review handoff

The implementation connects Try, Build and Template journeys through the existing
homepage entry section, Guides sidebar, package Get started sections and catalog
next steps. [Journey map and exact UI inventory](m16a-journey-map.md) records D15,
every changed location/destination and the owner-selected production Template.
There is no separate hub. Builder verification is complete. The owner confirms
Claude review passed with no more findings. [Review record](assets/m16a/claude-review.json).
Owner visual acceptance also passed. The owner will schedule the separate
walkthrough and explicitly makes it nonblocking for this milestone and release;
no session is claimed. The owner confirms all hosted CI passed. **M16A is complete.**
CI acceptance is owner-reported; no run/SHA was independently fetched. Production rechecks belong
to Release Band 5. [Owner acceptance](assets/m16a/owner-acceptance.json).

## Delivered behavior

- Try retains M15B's independent exact Agent selection and measured live-run
  evidence. Its ending now leads to Build/Template; unavailable Try links to the
  Build guide rather than a Tool-only Quickstart.
- Build is a new Guides page with default init, explicit valid-but-not-runnable
  explanation, three pinned Components, bindings/context, install/frozen,
  provider setup, preflight, headless execution, optional TUI, packaging,
  optional authorized publishing and Registry/Card inspection. No Build selector.
- Template is a new Guides page driven by independent `first-run-template.json`.
  The owner chose CLI Automation Worker0.1.1. The whole flow is rendered:
  create/cd, inspect/test, customize, environment variables, authored execution,
  inspect output and next steps. It demonstrates shell orchestration of Tools.
- Template variables/defaults, execution surface and run entrypoint must match the
  selected manifest. Generated `new` overrides are shell-quoted; destination and
  environment-variable names are validated. Multiple or zero environment
  variables are supported. Missing/private/withdrawn/unsupported/malformed
  selections fail closed without substituting either Agent or a ranked package.
- Local override is ignored and enabled only by LocalConfig. It uses an available
  local scaffold-inspection Template, explicitly separate from the production
  automation example. Its actual CLI scaffold/inspection succeeds.
- Shared grid rows align all three desktop cards' headings, descriptions,
  command starts and links. Mobile stacks naturally. Both guide package links
  wrap long unbroken identities. Build credentials use one toggled code box.

## Executed verification

[Native results](assets/m16a/native-checks.json) and logs record:

| Check                                                                                                                               | Result                                                                                                                                                                                                                |
| ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm test`                                                                                                                         | 1,157 tests / 143 files passed.                                                                                                                                                                                       |
| `pnpm typecheck`, `pnpm lint`                                                                                                       | Passed; five pre-existing lint warnings remain.                                                                                                                                                                       |
| Final focused guide tests after long-link styling                                                                                   | Seven passed.                                                                                                                                                                                                         |
| API `.venv/bin/python -m pytest -q` with dummy Registry key and `PYTHONPATH=.:tests`                                                | 1,078 passed, 530 subtests passed; 218 dedicated-environment tests skipped.                                                                                                                                           |
| `cargo test -p agentpm-cli --test authoring --test ci_publishing`                                                                   | 24 passed, including real CLI publication protocol/receipt output. No Rust source changed.                                                                                                                            |
| Applicable API `uv tool run pre-commit run --files …`                                                                               | Black, isort, flake8, mypy, pylint, bandit, pyupgrade and content hooks passed.                                                                                                                                       |
| Isolated native `pnpm build`                                                                                                        | Passed using current web source; separate snapshot avoids the owner's `.next`/dev server.                                                                                                                             |
| MDX compile with GFM/directives and relative-link checks                                                                            | All three Guides passed.                                                                                                                                                                                              |
| Actual Chrome production-route matrix                                                                                               | 1440, 1024, 390 and 320px: alignment, reflow, clipboard, all three guide entries, credential toggle, TUI disclosure, Explore recovery, selection swap/unavailable/independence. Keyboard Space copying/toggling, live |
| copy feedback, retained focus and Enter disclosure activation pass at1440/320px. Additional long identities on both guides at320px. |

Browser evidence is actual Next rendering backed by a local fixture API, not a
real Clerk/model session. Signed-in/profile-unavailable/signed-out composition and
private/owner/no-permission boundaries are held by the native suites and staged
Registry tests; no real account flow is newly claimed. The final full suite
precedes the last wrapping-class adjustment, which is covered by the focused guide
tests and final production build/browser matrix. [Browser report](assets/m16a/browser-verification.json).

### Real Template flow

The actual published Template was fetched anonymously and scaffolded with real
`agentpm new`, explicit project/label variables, local lint, scaffold tests and
frozen replay. A no-key workflow fails with the named missing-key message. The
configured key then completes the authored script, writing the Markdown brief.
A second run after editing the generated input produces an updated brief.
[Initial flow](assets/m16a/template-evaluation.json),
[customization](assets/m16a/template-customization.json),
[initial output](assets/m16a/template-example-output.json) and
[customized output](assets/m16a/template-customized-output.json).

The initial diagnostic `--scope` probe failed because this supplied CLI source
still exposes `--apds`. A separate resolved invocation without its required graph
was incomplete. These are recorded in [diagnostic probes](assets/m16a/implementation-probes.json),
not counted as successful resolved validation. The reader guide uses plain lint;
actual install, Registry checks and workflow execution are separate evidence.

### Real Build flow and staged publication

The guide's literal JSON and text fences produced a clean reader-owned package.
Default init/lint succeeds and default Harness preflight fails without a Loop.
The composed package passes strict lint, real install, byte-identical frozen
replay, missing-key preflight and an actual successful headless Run. The Run
ended `handed_off` with one Harness model call and no Tool/Knowledge/Memory calls.
Packaging dry-run succeeds. [Commands/results](assets/m16a/build-evaluation.json),
[Run report](assets/m16a/build-run-report.json).

The exact CLI-produced archive was then finalized by the real Registry service in
a disposable PostgreSQL schema with staged copies of its installed dependencies
and their real lock-recorded Python resolution. Actual archive bytes persist,
APDS scopes are conformant, selected manifest/version are inspected, and the
receipt has the correct Agent detail URL. This is local staged publication, not a
publicly reachable production publication. [Staged result](assets/m16a/staged-build-publication.json).
Ten additional real PostgreSQL cases cover all-kind receipt paths, namespace
permission denial and private-dependency redaction. Existing CLI tests hold receipt
printing and existing detail-route tests hold rendering; the ephemeral receipt
UUID was not published to the production website. An anonymous smoke read of
the existing public Devwork0.1.11 detail URL returned200 with its exact identity
and version present: [published detail smoke](assets/m16a/published-detail-smoke.json).

Staged commands use
`AGENTPM_M13A_TEST_DATABASE_URL=postgresql://postgres:postgres@localhost:5433/agentpm_m13a`.
The fixture enforces the disposable database name and uses temporary schemas;
the application database is not a staging target.

## Review follow-up: directly exercised Template guards

The reviewer found three surviving mutations in otherwise correct guards. Added
named regressions for a literal `"true"` local-override flag under all four config
classes, an unused undeclared recipe variable, and an unused required variable
with neither a value nor a default. The recipe fixtures explicitly pass APDS;
unused variables keep unresolved-placeholder checks from masking these guards.
Also corrected the earlier required-variable fixture to include its mandatory
description. Both direct guard exceptions and service-level empty placements are
asserted.

All three exact reported mutations now fail their named regressions in an
isolated temporary app copy. The delivered production source is never mutated;
its hash matches the prior delivery. [Mutation evidence](assets/m16a/review-guard-mutations.json),
[focused results](assets/m16a/review-guard-tests.log) and
[required hooks](assets/m16a/review-guard-hooks.log). Nine focused tests and 29
subtests pass; the full API suite now passes 1,078 tests and 530 subtests, with 218
existing environment skips. No production behavior or UI changed. The owner subsequently confirmed independent
review/re-review passed with no more findings.

## Scope, operational notes and limits

No schema, SDK, CLI parser, install/publish protocol, migration, search ranking,
namespace permission, published artifact or example source changes. No new
analytics event: existing privacy-controlled landing/docs views remain. No new
Developer destination/prompt is advertised; manual creation and Template guidance
are real alternatives. M16B's broader newcomer exercise/future Developer handoff
and M17's broad docs reorganization are untouched.

Three local docs pages were refreshed through the existing upsert helper without
startup/migrations or package edits. The local Template check used an anonymous
loopback install proxy so a cached production CLI credential was neither changed
nor sent to the local Registry. This does not claim that stale cached credentials
will authenticate against another Registry. [Local selection](assets/m16a/local-template-selection.json),
[local docs](assets/m16a/local-docs-ingestion.json).

Live provider execution was on macOS. Native Windows/Linux paid execution and real
mobile hardware are unverified; the Template guide explicitly requires Bash/WSL.
Model output, actions, cost and latency vary; cost is an estimate, not an invoice.
The existing Harness report identity says `synthetic-agent/0.0.0`; actual guide
manifest, commands, preflight and lock identify the composed package. No report
format change is included. No GitHub/Slack action or production publication was
performed. Original M15B Try execution remains independently recorded.

Deployment order is API/config and docs ingestion, then web. Release Band 5 must
verify anonymous selected Template availability, all homepage/Guides links,
selection independence, actual advertised workflow and existing featured placement.

## Acceptance and follow-up

- Claude review, owner visual acceptance and hosted CI have passed (owner-reported).
  M16A is complete.
- Owner-scheduled separate walkthrough is an unperformed, nonblocking follow-up,
  by explicit owner direction. It does not block M16A or release; M16B retains
  its broader script/evidence/handoff work.
- Post-deployment/native checks remain in Release Band 5.
