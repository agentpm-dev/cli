# M15A.1 package inventory and execution scope

> **Package phase complete:** all 28 selected package work items are published/verified or deliberately reused. All seven actual public Templates pass both-CLI generation/lint/tests/trusted install/frozen checks; owner accepts their web appearance. Handoff publication commands below are historical; do not rerun them. Apps and shared milestone gates remain open. See [current closeout](m15a1-package-closeout.md).

**Initial inventory, 2026-12-08; execution updated 2026-12-09.** The first two packages were verified/reused without new releases. Four Component candidates have passing local checks; the research Skill is blocked by dependency packaging defects. Five Tool candidates now have passing local preparation and await owner publication; the research Skill remains unchanged. Owner publication verification is tracked separately. Per-package status is tracked in [tasks.md](tasks.md#milestone-15a1-republish-example-packages-and-templates-under-apds).

The owner approved updating downstream consumers as well as the initially selected examples. That expands the original nine-package proposal to **22 package work items and ten checked-in consumer workspaces**, including five owner-approved dependency packaging repairs. It does not authorize a sweep of unrelated packages or modification of existing published bytes.

**Owner execution cadence (2026-12-09):** handle one package at a time in dependency order, with explicit owner authorization to prepare the five independent Components/Skill from `devwork-maintainer-guide` through `research-brief-playbook` in parallel. Every package has a README completion gate before publication, covering its own README, affected generated/consumer READMEs and the examples repository root README. Synchronize all sections affected by that package, including setup, composition, dependencies, commands, links and readiness claims, rather than only version strings. Verify the affected commands/links or record no impact. Shared READMEs are revisited as each package changes; this is not an end-of-milestone cleanup or a broad M17 rewrite.

**Publication preference (2026-12-09):** the owner expects to publish this milestone through the CLI. Prepare a validated per-package handoff and exact namespace/signing command; do not publish on the owner's behalf. GitHub release tags/workflows are optional. The first two verified existing releases require no publish command.

The five-candidate [verification and corrected owner CLI handoff](m15a1-batch-five-verification.md) records final artifacts, old-release baselines and the research Skill's legacy dependency limitation. Normal user instructions rely on the released CLI's production Registry default.

**Publication correction:** the research Skill is blocked by missing README files in five historical Tool archives. Its earlier manifest-only replay did not cover the actual dependency-content gate. The five Tool repairs are now planned before the Skill, but the owner explicitly requested no implementation until ready. [Repair plan](m15a1-skill-dependency-repair-plan.md). Skill README migration commentary is removed; new pins/build and complete publication-path replay are pending.

**Tool preparation update:** [Five-Tool handoff](m15a1-tool-batch-verification.md) records the final targets and all local checks. Two owner-published Node intermediate versions required two further owner-approved README patch versions; there are still 22 package identities (20 selected for new releases plus two verified reuses), now 22 planned new version publications in total. Actual Skill and consumer changes remain deferred.

## Sources and method

- Examples revision: `0c41db984e9abeeec7170d45db82e4d4cec5e77a`. Enumerated tracked `agent.json` and `*.agent.json` files, classified package roots separately from generated/local/reference workspaces, and inspected all eleven Template `files_root` directories.
- Source snapshot: **74 manifest files / 52 package roots / four existing standard declarations**. All other manifest files are consumer, embedded or reference-fixture definitions, not 22 extra publications. This supersedes the old ~150-manifest/none-declared estimate.
- Anonymous public Registry snapshot: two bounded GET pages from `/search?type=all&sort=Newest&limit=50`, with cursor pagination. They yielded 51 public package identities and two namespace results. Forty-nine source package roots match public identities and their current versions; three source roots are not listed publicly. `@zack/capitalize` and `@zack/release-check-5f7d58034c75` have no matching source root here and are excluded.
- The catalog is a current public metadata snapshot, not every historical version/artifact. Downloaded artifact/digest baselines, full exact-version dependency graphs, private/authorized state and new-release eligibility remain explicit implementation checks before publication. No POST, install-session creation, publication, GitHub write, provider/model call or production configuration change occurred.
- Captured evidence: [source inventory](assets/m15a1/source-inventory.json), [public catalog](assets/m15a1/public-catalog.json), [version/dependency plan](assets/m15a1/package-plan.json), [consumer references](assets/m15a1/consumer-references.json), and [cross-repository references](assets/m15a1/cross-repo-references.json).

## Selected package work items

Execution update, 2026-12-09: `summarize-text@0.1.11` and `issue-triage-playbook@0.1.1` are already declared and their rebuilt archives match published digests exactly. They are verified/reused with no version bump or Card. This leaves **20 identities selected for new releases and two verified existing releases** (22 new version publications including the two further Node patches). Remaining next-patch targets are not reservations; recheck availability and establish a real package change before publication. See [existing-release evidence](m15a1-existing-releases-verification.md).

| Package                             | Kind      | Current public | Planned new      | Reason                                                 |
| ----------------------------------- | --------- | -------------- | ---------------- | ------------------------------------------------------ |
| `@zack/summarize-text`              | tool      | `0.1.11`       | `0.1.11` (reuse) | Verified existing; no new publication                  |
| `@zack/issue-triage-playbook`       | skill     | `0.1.1`        | `0.1.1` (reuse)  | Verified existing; no new publication                  |
| `@zack/devwork-maintainer-guide`    | knowledge | `0.1.0`        | `0.1.1`          | Selected Component coverage                            |
| `@zack/devwork-maintainer-state`    | memory    | `0.1.0`        | `0.1.1`          | Selected Component coverage                            |
| `@zack/devwork-maintainer-style`    | profile   | `0.1.0`        | `0.1.1`          | Selected Component coverage                            |
| `@zack/devwork-triage-loop`         | loop      | `0.1.0`        | `0.1.1`          | Selected Component coverage                            |
| `@zack/web-page-extract`            | tool      | `0.1.3`        | `0.1.4`          | Prepared for owner publication; Skill remains deferred |
| `@zack/robots-aware-crawl`          | tool      | `0.1.2`        | `0.1.3`          | Prepared for owner publication; Skill remains deferred |
| `@zack/document-convert`            | tool      | `0.1.0`        | `0.1.1`          | Prepared for owner publication; Skill remains deferred |
| `@zack/table-extract`               | tool      | `0.1.0`        | `0.1.1`          | Prepared for owner publication; Skill remains deferred |
| `@zack/markdown-chunk`              | tool      | `0.1.1`        | `0.1.2`          | Prepared for owner publication; Skill remains deferred |
| `@zack/research-brief-playbook`     | skill     | `0.1.0`        | `0.1.1`          | Downstream consumer of a selected release              |
| `@zack/devwork-copilot`             | agent     | `0.1.10`       | `0.1.11`         | Featured/proposed starter; dependency refresh          |
| `@zack/ops-console`                 | agent     | `0.1.5`        | `0.1.6`          | Downstream consumer of a selected release              |
| `@zack/research-console`            | agent     | `0.1.2`        | `0.1.3`          | Downstream consumer of a selected release              |
| `@zack/cli-automation-worker`       | template  | `0.1.0`        | `0.1.1`          | Downstream consumer of a selected release              |
| `@zack/harness-minimal-agent`       | template  | `0.1.1`        | `0.1.2`          | First-run Template + dependency refresh                |
| `@zack/harness-provider-lab`        | template  | `0.1.1`        | `0.1.2`          | Downstream consumer of a selected release              |
| `@zack/mcp-tool-server`             | template  | `0.1.0`        | `0.1.1`          | Downstream consumer of a selected release              |
| `@zack/research-assistant-node`     | template  | `0.1.1`        | `0.1.2`          | Downstream consumer of a selected release              |
| `@zack/support-assistant-workspace` | template  | `0.1.8`        | `0.1.9`          | Required embedded-manifest fix + dependency refresh    |
| `@zack/triage-worker-python`        | template  | `0.1.3`        | `0.1.4`          | Downstream consumer of a selected release              |

Every listed package has explicit implementation, validation, README, publication, clean-install/frozen-replay and old-version immutability subtasks. **Owner clarification (2026-12-09): Cards apply only to the three Agent Package READMEs.** Other kinds get necessary README updates without Cards or new web share controls. Local consumer/embedded Agent files have no separate Registry identity; do not invent Cards or publish them independently.

## Dependency and consumer boundary

The work set is the least fixed point of the initial nine identities plus every source package that consumes a selected identity. Two already-declared packages are now verified/reused, leaving 20 selected republication identities (22 new version publications including the two Node follow-ups). Repeat until no identity is added: the initial set yielded 17; the five owner-approved Tool repairs bring the total to 22. Every occurrence of a selected identity in an affected package must use its planned version, including version-bearing payload code and README commands. Source dependency fields and selected pin changes are captured in `package-plan.json`.

**Unselected package pins remain intact.** Updating every unrelated old pin would be another scope change. A newer selected Skill can legitimately bring its own current inherited Tools; verify that exact graph and runtime requirements rather than assuming it is identical to the older Skill. The fact that a caller is updated does not authorize editing historical releases.

Ten consumer workspaces are affected; their detailed file-level tasks are in the milestone:

- `agent-app-devwork-python/`: Update `app/tooling.py`, `app/sdk_smoke.py`, `tests/test_manifest.py` and README Agent pins (`0.1.8` to the new Devwork release). Preserve the explicit test that this app has no local `agent.json`; do not introduce one.
- `agent-app-node/`: Update the selected Tool request/call references in `agent.json`, `src/main.ts` and README. Keep this app labeled legacy, not the recommended Node first-run path.
- `agent-app-python/`: Update the selected Tool request/call references in `agent.json`, `app/main.py` and README. Keep this app labeled legacy, not the recommended Python first-run path.
- `agent-app-ops-python/`: Update the selected Tool, package-root/workspace references and any expected versions in `agent.json`, `agentpm.workspace.json`, `app/tooling.py`, README and `tests/test_scaffold.py`. Preserve its existing LangChain orchestration.
- `agent-app-research-node/`: Update the selected Skill request and its inherited Tool expectations in `agent.json`, README and `src/sdk-smoke.ts`. Preserve its direct OpenAI orchestration and any intentional customization beyond Template output.
- `agent-app-support-assistant-workspace/`: Synchronize selected Agent/Tool pins in `agent.json`, `agentpm.workspace.json`, `app/main.py`, README and scaffold tests; add the declaration/hint to the two local `agents/*.agent.json` mirrors as well.
- `app-cli-automation-worker/`: Update selected Tool pins in `agent.json`, `scripts/run-daily-brief.sh`, README and scaffold tests; retain its matching Template behavior.
- `app-harness-minimal-agent/`: Refresh the installed Devwork root and generated `agentpm.workspace.json`/README graph for the new Agent, without inventing or hand-editing locked package digests.
- `app-harness-provider-lab/`: Update the selected Knowledge pin in `agent.json`, configs, `runtime/model-provider.mjs`, `runtime/reference-knowledge-runtime.mjs`, `scripts/configure-agent-bindings.mjs` and README; preserve its provider contracts.
- `app-mcp-tool-server/`: Update selected Tool pins in `agent.json`, README and scaffold tests; preserve MCP behavior and explicit startup.

For local manifests being refreshed, add/preserve the explicit declaration and pinned schema hint. Five existing consumers omit `$schema` and fail strict lint after adding only `standard`; their planned hint fix is recorded below. The Devwork app explicitly does **not** use a local manifest: preserve that behavior. Regenerate locks from real installs after publication; preserve orchestration and do not blindly overwrite customized apps with Template output. The two older Node/Python apps remain labeled legacy.

Other active references: six feature-local API documentation pages listed in the milestone; relevant release-version instructions/fixtures; and the tracked featured-Agent config version. A grep match in a blog, compatibility fixture, APDS bundle or the packaged docs Knowledge corpus is historical evidence, not a live dependency to upgrade here. In particular `agentpm-docs` regeneration/republication remains M17B.

## Starter assessment and configurable selection

| Existing public Agent          | Planning assessment                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@zack/devwork-copilot@0.1.10` | Best existing candidate: already declares the standard, is the owner-selected featured Agent, and documents a supplied-text summarizer/Harness route without live GitHub actions. Its new version is already in scope. OpenAI/provider credentials, local scopes/context, actual Tool invocation and bounded cost still need M15B evidence; the README is not proof of a successful new run. |
| `@zack/ops-console@0.1.5`      | Real operations example, but larger Tool/Skill/Memory and external-action surface. Refresh because it consumes the selected triage Skill; it is not the proposed first-run default.                                                                                                                                                                                                          |
| `@zack/research-console@0.1.2` | Valid no-Loop composition. Refresh its selected Skill, retain the honest non-Harness-runnable state, and do not add new workflow functionality for this milestone.                                                                                                                                                                                                                           |

**Owner steering:** M15B implements a separately changeable owner-controlled exact-version first-run selection, using the existing featured-Agent configuration pattern. No hardcoded identity in UI/CLI logic, no Trending/newest selection, no implicit coupling to `landing_hero`, and no requirement to retain the initial candidate forever. Validate public/published/unwithdrawn structural eligibility and expose honest runtime prerequisites. Changing selection never rewrites immutable published README bytes or retroactively changes pinned tutorials. No selector implementation or production activation is part of this planning pass.

## All Templates inspected

Only the support-workspace Template directly ships Agent JSON files. The other ten synthesize a root through `agentpm new`; six of them are now also republished because of affected dependencies/first-run use. Do not add artificial nested manifests to those Templates.

| Template                      | Current version | Embedded manifest files under `files_root`                                  | Plan                         |
| ----------------------------- | --------------- | --------------------------------------------------------------------------- | ---------------------------- |
| `cli-automation-worker`       | `0.1.0`         | None                                                                        | Republish                    |
| `harness-embedding-provider`  | `0.1.2`         | None                                                                        | Leave version/pins unchanged |
| `harness-mcp-bridge`          | `0.1.1`         | None                                                                        | Leave version/pins unchanged |
| `harness-minimal-agent`       | `0.1.1`         | None                                                                        | Republish                    |
| `harness-provider-lab`        | `0.1.1`         | None                                                                        | Republish                    |
| `harness-sdk-host-node`       | `0.1.2`         | None                                                                        | Leave version/pins unchanged |
| `harness-sdk-host-python`     | `0.1.2`         | None                                                                        | Leave version/pins unchanged |
| `mcp-tool-server`             | `0.1.0`         | None                                                                        | Republish                    |
| `research-assistant-node`     | `0.1.1`         | None                                                                        | Republish                    |
| `support-assistant-workspace` | `0.1.8`         | `agents/answer-drafter.agent.json`, `agents/escalation-reviewer.agent.json` | Republish                    |
| `triage-worker-python`        | `0.1.3`         | None                                                                        | Republish                    |

For the support Template, add the declaration/hint to both authored files before packaging, verify post-render validation, update the new selected Tool/Agent pins and keep generated local Agent versions local. Validate all generated manifests, install/frozen replay and missing-provider/no-Loop explanations for every selected Template. Cross-check the old published artifact contents at the implementation baseline; do not silently enlarge the package list if source/archive drift is found.

## Every source package root

Seventeen selected; **35 outside the work set** (32 matched public roots plus three unlisted source fixtures/examples). Four unselected Templates still pin their current legacy dependency versions; they do not consume this release set. The unchanged set is an intentional legacy/compatibility corpus, not a checklist omission.

| Kind      | Source directory                                | Source version | Current public version          | Declaration | Disposition                                    |
| --------- | ----------------------------------------------- | -------------- | ------------------------------- | ----------- | ---------------------------------------------- |
| agent     | `agent-packages/devwork-python`                 | `0.1.10`       | `0.1.10`                        | Declared    | New version                                    |
| agent     | `agent-packages/ops-python`                     | `0.1.5`        | `0.1.5`                         | Absent      | New version                                    |
| agent     | `agent-packages/research-node`                  | `0.1.2`        | `0.1.2`                         | Absent      | New version                                    |
| knowledge | `knowledge-packages/agentpm-docs`               | `0.1.1`        | `0.1.1`                         | Absent      | Leave source/publication unchanged             |
| knowledge | `knowledge-packages/devwork-maintainer-guide`   | `0.1.0`        | `0.1.0`                         | Absent      | New version                                    |
| knowledge | `knowledge-packages/m13-reference-corpus`       | `0.1.1`        | Not listed in anonymous catalog | Absent      | Unlisted reference/example; no new publication |
| knowledge | `knowledge-packages/support-response-handbook`  | `0.1.0`        | `0.1.0`                         | Absent      | Leave source/publication unchanged             |
| loop      | `loop-packages/devwork-triage-loop`             | `0.1.0`        | `0.1.0`                         | Absent      | New version                                    |
| loop      | `loop-packages/incident-response-loop`          | `0.1.0`        | `0.1.0`                         | Absent      | Leave source/publication unchanged             |
| loop      | `loop-packages/react-loop`                      | `0.1.0`        | `0.1.0`                         | Absent      | Leave source/publication unchanged             |
| loop      | `loop-packages/support-escalation-loop`         | `0.1.0`        | `0.1.0`                         | Absent      | Leave source/publication unchanged             |
| memory    | `memory-packages/conversation-continuity`       | `0.1.1`        | `0.1.1`                         | Absent      | Leave source/publication unchanged             |
| memory    | `memory-packages/devwork-maintainer-state`      | `0.1.0`        | `0.1.0`                         | Absent      | New version                                    |
| memory    | `memory-packages/m16-reference-memory`          | `0.1.1`        | Not listed in anonymous catalog | Absent      | Unlisted reference/example; no new publication |
| memory    | `memory-packages/support-customer-state`        | `0.1.0`        | `0.1.0`                         | Absent      | Leave source/publication unchanged             |
| profile   | `profile-packages/devwork-maintainer-style`     | `0.1.0`        | `0.1.0`                         | Absent      | New version                                    |
| profile   | `profile-packages/incident-operator-style`      | `0.1.0`        | `0.1.0`                         | Absent      | Leave source/publication unchanged             |
| profile   | `profile-packages/support-response-style`       | `0.1.0`        | `0.1.0`                         | Absent      | Leave source/publication unchanged             |
| tool      | `publishing/native-release-check`               | `0.1.0`        | `0.1.0`                         | Absent      | Leave source/publication unchanged             |
| skill     | `skill-packages/incident-handoff-checklist`     | `0.1.0`        | `0.1.0`                         | Absent      | Leave source/publication unchanged             |
| skill     | `skill-packages/issue-triage-playbook`          | `0.1.1`        | `0.1.1`                         | Declared    | Verify/reuse existing release                  |
| skill     | `skill-packages/research-brief-playbook`        | `0.1.0`        | `0.1.0`                         | Absent      | New version                                    |
| skill     | `skill-packages/slack-status-update`            | `0.1.0`        | `0.1.0`                         | Absent      | Leave source/publication unchanged             |
| template  | `template-packages/cli-automation-worker`       | `0.1.0`        | `0.1.0`                         | Absent      | New version                                    |
| template  | `template-packages/harness-embedding-provider`  | `0.1.2`        | `0.1.2`                         | Absent      | Leave source/publication unchanged             |
| template  | `template-packages/harness-mcp-bridge`          | `0.1.1`        | `0.1.1`                         | Absent      | Leave source/publication unchanged             |
| template  | `template-packages/harness-minimal-agent`       | `0.1.1`        | `0.1.1`                         | Absent      | New version                                    |
| template  | `template-packages/harness-provider-lab`        | `0.1.1`        | `0.1.1`                         | Absent      | New version                                    |
| template  | `template-packages/harness-sdk-host-node`       | `0.1.2`        | `0.1.2`                         | Absent      | Leave source/publication unchanged             |
| template  | `template-packages/harness-sdk-host-python`     | `0.1.2`        | `0.1.2`                         | Absent      | Leave source/publication unchanged             |
| template  | `template-packages/mcp-tool-server`             | `0.1.0`        | `0.1.0`                         | Absent      | New version                                    |
| template  | `template-packages/research-assistant-node`     | `0.1.1`        | `0.1.1`                         | Absent      | New version                                    |
| template  | `template-packages/support-assistant-workspace` | `0.1.8`        | `0.1.8`                         | Absent      | New version                                    |
| template  | `template-packages/triage-worker-python`        | `0.1.3`        | `0.1.3`                         | Absent      | New version                                    |
| tool      | `tools-node/github-issues`                      | `0.1.2`        | `0.1.2`                         | Declared    | Leave source/publication unchanged             |
| tool      | `tools-node/html-to-markdown`                   | `0.1.1`        | `0.1.1`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-node/http-fetch`                         | `0.1.1`        | `0.1.1`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-node/resize-image`                       | `0.1.7`        | `0.1.7`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-node/robots-aware-crawl`                 | `0.1.1`        | `0.1.1`                         | Absent      | Selected repair; prepared `0.1.3`              |
| tool      | `tools-node/slack-post-message`                 | `0.1.2`        | `0.1.2`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-node/translate-text`                     | `0.1.4`        | `0.1.4`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-node/web-page-extract`                   | `0.1.2`        | `0.1.2`                         | Absent      | Selected repair; prepared `0.1.4`              |
| tool      | `tools-node/wikipedia-scrape`                   | `0.1.5`        | `0.1.5`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-python/csv-query`                        | `0.1.4`        | `0.1.4`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-python/document-convert`                 | `0.1.0`        | `0.1.0`                         | Absent      | Selected repair; prepared `0.1.1`              |
| tool      | `tools-python/json-transform`                   | `0.1.1`        | `0.1.1`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-python/markdown-chunk`                   | `0.1.1`        | `0.1.1`                         | Absent      | Selected repair; prepared `0.1.2`              |
| tool      | `tools-python/pdf-to-text`                      | `0.1.2`        | `0.1.2`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-python/sentiment-analysis`               | `0.1.5`        | `0.1.5`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-python/summarize-text`                   | `0.1.11`       | `0.1.11`                        | Declared    | Verify/reuse existing release                  |
| tool      | `tools-python/table-extract`                    | `0.1.0`        | `0.1.0`                         | Absent      | Selected repair; prepared `0.1.1`              |
| tool      | `tools-python/validate-order`                   | `0.1.1`        | Not listed in anonymous catalog | Absent      | Unlisted reference/example; no new publication |

## Remaining tracked manifests

These complete the 74-file inventory. They are local/generated/reference definitions rather than additional source package roots. A selected consumer is refreshed as above; support Template/local Agent mirrors receive declarations; unrelated reference workspaces remain unchanged.

| Path                                                                                               | Kind  | Name/version                                  | Role                                                   |
| -------------------------------------------------------------------------------------------------- | ----- | --------------------------------------------- | ------------------------------------------------------ |
| `agent-app-node/agent.json`                                                                        | agent | `research-assistant@0.1.0`                    | Affected consumer manifest                             |
| `agent-app-ops-python/agent.json`                                                                  | agent | `agent-app-ops-python@0.1.0`                  | Affected consumer manifest                             |
| `agent-app-python/agent.json`                                                                      | agent | `research-assistant@0.1.0`                    | Affected consumer manifest                             |
| `agent-app-research-node/agent.json`                                                               | agent | `agent-app-research-node@0.1.0`               | Affected consumer manifest                             |
| `agent-app-support-assistant-workspace/agent.json`                                                 | agent | `agent-app-support-assistant-workspace@0.1.0` | Affected consumer manifest                             |
| `agent-app-support-assistant-workspace/agents/answer-drafter.agent.json`                           | agent | `answer-drafter@0.1.0`                        | Checked-in support Agent mirror; sync declaration/hint |
| `agent-app-support-assistant-workspace/agents/escalation-reviewer.agent.json`                      | agent | `escalation-reviewer@0.1.0`                   | Checked-in support Agent mirror; sync declaration/hint |
| `app-cli-automation-worker/agent.json`                                                             | agent | `app-cli-automation-worker@0.1.0`             | Affected consumer manifest                             |
| `app-harness-embedding-provider/agent.json`                                                        | agent | `app-harness-embedding-provider@0.1.0`        | Unchanged local/reference/legacy definition            |
| `app-harness-mcp-bridge/agent.json`                                                                | agent | `app-harness-mcp-bridge@0.1.0`                | Unchanged local/reference/legacy definition            |
| `app-harness-minimal-agent/agent.json`                                                             | agent | `app-harness-minimal-agent@0.1.0`             | Affected consumer manifest                             |
| `app-harness-provider-lab/agent.json`                                                              | agent | `app-harness-provider-lab@0.1.0`              | Affected consumer manifest                             |
| `app-harness-sdk-host-node/agent.json`                                                             | agent | `app-harness-sdk-host-node@0.1.0`             | Unchanged local/reference/legacy definition            |
| `app-harness-sdk-host-python/agent.json`                                                           | agent | `app-harness-sdk-host-python@0.1.0`           | Unchanged local/reference/legacy definition            |
| `app-mcp-tool-server/agent.json`                                                                   | agent | `app-mcp-tool-server@0.1.0`                   | Affected consumer manifest                             |
| `knowledge-packages/m13-reference-providers/harness-workspace/agent.json`                          | agent | `m13-reference-harness-agent@0.1.0`           | Unchanged local/reference/legacy definition            |
| `knowledge-packages/m13-reference-providers/harness-workspace/loops/m13-reference-loop/agent.json` | loop  | `m13-reference-loop@0.1.0`                    | Unchanged local/reference/legacy definition            |
| `memory-packages/m16-reference-providers/harness-workspace/agent.json`                             | agent | `m16-reference-harness-agent@0.1.0`           | Unchanged local/reference/legacy definition            |
| `memory-packages/m16-reference-providers/harness-workspace/loops/m16-reference-loop/agent.json`    | loop  | `m16-reference-loop@0.1.0`                    | Unchanged local/reference/legacy definition            |
| `skill-workflow-slack-post-message/agent.json`                                                     | agent | `skill-workflow-slack-post-message@None`      | Unchanged local/reference/legacy definition            |
| `template-packages/support-assistant-workspace/template/agents/answer-drafter.agent.json`          | agent | `answer-drafter@0.1.0`                        | Embedded support Template Agent; add declaration/hint  |
| `template-packages/support-assistant-workspace/template/agents/escalation-reviewer.agent.json`     | agent | `escalation-reviewer@0.1.0`                   | Embedded support Template Agent; add declaration/hint  |

## Planning-only validation and remaining work

- In disposable copies, added only the intended standard declaration and ran strict standalone and packaged validation for all 17 selected package roots: **34 passes**. This found no additional package functionality defect requiring a redesign.
- Also tried nine existing consumer manifests with only the declaration: four strict-lint passes, five failures solely for a missing editor schema hint. Adding the planned pinned `$schema` in disposable copies clears all five. The new Devwork-app root is deliberately not created. See [initial final-scope probes](assets/m15a1/planning-validation-final-scope.json) and [hint follow-up](assets/m15a1/planning-schema-hint-followup.json). Original probe failures are retained as evidence, not reported as passing source files.
- These are lint feasibility probes, not final implementation tests or publication acceptance. No package version/README/source/lock was changed, no proposed dependency graph installed, no Card pasted, no new release published, and no model called. New-version resolved graphs, regenerated content, independent Registry checks, native Tool builds, consumer tests, old/new CLI compatibility, historical digest preservation and actual README/Camo rendering remain unchecked implementation tasks.
- The older nine-package probe reports are retained as the initial selection evidence; the initial 17-package plan and final-scope reports supersede their scope. The current 22-item plan additionally includes five owner-approved Tool packaging repairs that are not implemented or covered by those initial probes. Both recorded source HEAD and per-manifest SHA-256 values allow a later drift check. Public metadata/version availability must be refreshed before implementation.
- M15A completion/CI is owner-confirmed separately. **Current M15A.1 execution:** the first 12 package items through research-brief-playbook are complete: two existing releases reused and ten identities owner-published, with actual Registry/trusted install/frozen/README/historical checks. Three Agents, seven Templates and ten selected consumer workspaces remain open and unstarted. See [current close-out](m15a1-completed-package-batch.md). Initial inventory/probe observations above remain historical baselines.

## Three-Agent preparation follow-up

[Current handoff](m15a1-agent-batch-verification.md) records Devwork ready and Ops/Research blocked on four selected historical Tool archives. The owner requested four unstarted Tool repair tasks immediately after Devwork; a Slack Skill pin release is additionally required before Ops. Active scope is now 27 package items (25 new-release identities and two reused releases; 27 planned versions including the two Node intermediates). Targets require fresh availability/artifact checks before implementation. Original inventory rows remain the source/version baseline. Additional MCP-bridge Template/workspace and Slack-workflow consumers were identified for an explicit scope decision before edits; the ten previously selected consumer workspaces are unchanged in this batch.

## Owner-approved sentiment repair (2026-12-10)

The support Template’s packaged local `escalation-reviewer` selects
`sentiment-analysis0.1.5`, whose original archive omits its declared README and
license. The owner approved its repair immediately before support. Active scope
is now **28 package work items**: 26 new-release identities and two reused
releases, with 28 planned new versions including the two Node intermediates.
The dated source/version inventory above remains the original baseline.

The owner-published `sentiment-analysis@0.1.6` now passes actual Registry,
archive/README, real trusted install/runtime/frozen and historical-preservation
checks. Support selects it and its `0.1.9` retry is ready for owner publication.
Three existing consumer workspace updates remain separately tracked. See
[support retry handoff](m15a1-support-retry-verification.md).
