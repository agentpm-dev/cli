# M15A.1 package inventory and execution scope

**Planning only, 2026-12-08.** No example source, lock, README, package content or Registry data was changed. The first two inventory tasks are complete; all package implementation/publication tasks remain open in [tasks.md](tasks.md#milestone-15a1-republish-example-packages-and-templates-under-apds).

The owner approved updating downstream consumers as well as the initially selected examples. That expands the original nine-package proposal to **17 package releases and ten checked-in consumer workspaces**. It does not authorize a sweep of unrelated packages or modification of existing published bytes.

## Sources and method

- Examples revision: `0c41db984e9abeeec7170d45db82e4d4cec5e77a`. Enumerated tracked `agent.json` and `*.agent.json` files, classified package roots separately from generated/local/reference workspaces, and inspected all eleven Template `files_root` directories.
- Source snapshot: **74 manifest files / 52 package roots / four existing standard declarations**. All other manifest files are consumer, embedded or reference-fixture definitions, not 22 extra publications. This supersedes the old ~150-manifest/none-declared estimate.
- Anonymous public Registry snapshot: two bounded GET pages from `/search?type=all&sort=Newest&limit=50`, with cursor pagination. They yielded 51 public package identities and two namespace results. Forty-nine source package roots match public identities and their current versions; three source roots are not listed publicly. `@zack/capitalize` and `@zack/release-check-5f7d58034c75` have no matching source root here and are excluded.
- The catalog is a current public metadata snapshot, not every historical version/artifact. Downloaded artifact/digest baselines, full exact-version dependency graphs, private/authorized state and new-release eligibility remain explicit implementation checks before publication. No POST, install-session creation, publication, GitHub write, provider/model call or production configuration change occurred.
- Captured evidence: [source inventory](assets/m15a1/source-inventory.json), [public catalog](assets/m15a1/public-catalog.json), [version/dependency plan](assets/m15a1/package-plan.json), [consumer references](assets/m15a1/consumer-references.json), and [cross-repository references](assets/m15a1/cross-repo-references.json).

## Selected package releases

Versions are proposed next patches, **not reservations**. Recheck all available/yanked historical versions before editing or publishing. Publish Components before dependent Skills/Agents/Templates, then refresh consumer locks using real Registry results. No hand-edited integrity values.

| Package                             | Kind      | Current public | Planned new | Reason                                              |
| ----------------------------------- | --------- | -------------- | ----------- | --------------------------------------------------- |
| `@zack/summarize-text`              | tool      | `0.1.11`       | `0.1.12`    | Selected Component coverage                         |
| `@zack/issue-triage-playbook`       | skill     | `0.1.1`        | `0.1.2`     | Selected Component coverage                         |
| `@zack/devwork-maintainer-guide`    | knowledge | `0.1.0`        | `0.1.1`     | Selected Component coverage                         |
| `@zack/devwork-maintainer-state`    | memory    | `0.1.0`        | `0.1.1`     | Selected Component coverage                         |
| `@zack/devwork-maintainer-style`    | profile   | `0.1.0`        | `0.1.1`     | Selected Component coverage                         |
| `@zack/devwork-triage-loop`         | loop      | `0.1.0`        | `0.1.1`     | Selected Component coverage                         |
| `@zack/research-brief-playbook`     | skill     | `0.1.0`        | `0.1.1`     | Downstream consumer of a selected release           |
| `@zack/devwork-copilot`             | agent     | `0.1.10`       | `0.1.11`    | Featured/proposed starter; dependency refresh       |
| `@zack/ops-console`                 | agent     | `0.1.5`        | `0.1.6`     | Downstream consumer of a selected release           |
| `@zack/research-console`            | agent     | `0.1.2`        | `0.1.3`     | Downstream consumer of a selected release           |
| `@zack/cli-automation-worker`       | template  | `0.1.0`        | `0.1.1`     | Downstream consumer of a selected release           |
| `@zack/harness-minimal-agent`       | template  | `0.1.1`        | `0.1.2`     | First-run Template + dependency refresh             |
| `@zack/harness-provider-lab`        | template  | `0.1.1`        | `0.1.2`     | Downstream consumer of a selected release           |
| `@zack/mcp-tool-server`             | template  | `0.1.0`        | `0.1.1`     | Downstream consumer of a selected release           |
| `@zack/research-assistant-node`     | template  | `0.1.1`        | `0.1.2`     | Downstream consumer of a selected release           |
| `@zack/support-assistant-workspace` | template  | `0.1.8`        | `0.1.9`     | Required embedded-manifest fix + dependency refresh |
| `@zack/triage-worker-python`        | template  | `0.1.3`        | `0.1.4`     | Downstream consumer of a selected release           |

Every listed package has explicit implementation, validation, README/Card, publication, clean-install/frozen-replay, old-version immutability and real GitHub/Camo subtasks in the milestone. The three Agent Package READMEs are included. Cards for other selected kinds follow the existing all-republished-packages checklist using their actual generated kind/alt text. Local consumer/embedded Agent files have no separate Registry identity; do not invent Cards or publish them independently.

## Dependency and consumer boundary

The selected set is the least fixed point of the initial nine identities plus every source package that directly consumes a selected identity. Repeat until no identity is added: this yields 17. Every occurrence of a selected identity in an affected package must use its planned version, including version-bearing payload code and README commands. Source dependency fields and selected pin changes are captured in `package-plan.json`.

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

Seventeen selected; **35 intentionally unchanged** (32 matched public roots plus three unlisted source fixtures/examples). Four unselected Templates still pin their current legacy dependency versions; they do not consume this release set. The unchanged set is an intentional legacy/compatibility corpus, not a checklist omission.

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
| skill     | `skill-packages/issue-triage-playbook`          | `0.1.1`        | `0.1.1`                         | Declared    | New version                                    |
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
| tool      | `tools-node/robots-aware-crawl`                 | `0.1.1`        | `0.1.1`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-node/slack-post-message`                 | `0.1.2`        | `0.1.2`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-node/translate-text`                     | `0.1.4`        | `0.1.4`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-node/web-page-extract`                   | `0.1.2`        | `0.1.2`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-node/wikipedia-scrape`                   | `0.1.5`        | `0.1.5`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-python/csv-query`                        | `0.1.4`        | `0.1.4`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-python/document-convert`                 | `0.1.0`        | `0.1.0`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-python/json-transform`                   | `0.1.1`        | `0.1.1`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-python/markdown-chunk`                   | `0.1.1`        | `0.1.1`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-python/pdf-to-text`                      | `0.1.2`        | `0.1.2`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-python/sentiment-analysis`               | `0.1.5`        | `0.1.5`                         | Absent      | Leave source/publication unchanged             |
| tool      | `tools-python/summarize-text`                   | `0.1.11`       | `0.1.11`                        | Declared    | New version                                    |
| tool      | `tools-python/table-extract`                    | `0.1.0`        | `0.1.0`                         | Absent      | Leave source/publication unchanged             |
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
- The older nine-package probe reports are retained as the initial selection evidence; the 17-package plan and final-scope reports supersede their scope. Both recorded source HEAD and per-manifest SHA-256 values allow a later drift check. Public metadata/version availability must be refreshed before implementation.
- M15A completion/CI is owner-confirmed separately. M15A.1 is inventoried and planned, not implemented.
