# M17C Batch 7, Checkpoint A verification

**Current closeout (2026-12-18):** All authorized package patches and triage 0.1.6
are owner-published/confirmed, seven apps are updated and verified, and the owner
has pushed source and approved Checkpoint A. [Final source reconciliation](m17c-batch7-a-source-reconciliation.md)
records the current 46-entry catalog, exact public source revision, release pins
and scoped evidence. The original audit below is historical; its pending owner,
publication and source gates are superseded by that closeout. B/C remain unstarted.

**Authorized follow-up:** The owner subsequently approved preparing seven Component and two Template patches. Those nine source directories are now edited locally, with no publication. The audit observations below refer to their pinned initial revisions; see the [current preparation and publish handoff](m17c-batch7-a-release-preparation.md) for the new versions and completed checks.

Recorded 2026-12-18 (America/Denver). Checkpoint A inventory and scoped technical verification are ready for owner review. Published-package source corrections and owner content acceptance remain open. Checkpoints B and C have not started.

## Inventory and source ownership

- Retained all 46 initial candidates; no count target drove selection. The candidate-disposition register explains twelve additional/legacy source-directory decisions.
- Audited exact public source paths, README commands/hashes, manifests, installed release IDs, source/app locks and intended execution/inspection scope. All 29 represented published package manifests match the selected release snapshot; the eleven Template references are actual published versions.
- Source base: `6777a1d903e3c1d4ccfb1b6f3534527943ca31db`. Corrected source: [`fe40135aa4a43556ab3cd05a655f6c4eb358b407`](https://github.com/agentpm-dev/agentpm-examples/tree/fe40135aa4a43556ab3cd05a655f6c4eb358b407) on `docs/m17c-batch7-example-usability`. Exact corrected files were fetched anonymously and compared byte-for-byte with Git source.
- Only unpublished consumer/source examples were corrected. A final path guard covers all 40 published package/Template directories and the root README. None changed. The source correction branch was pushed before the owner clarified that no PRs are wanted; no PR was created. All further commits/pushes belong to the owner.
- The twelve `app-*` / `agent-app-*` cards include Research, Ops, Devwork and Support, and CLI/MCP/SDK/Harness integrations. Legacy `agent-app-node` and `agent-app-python` remain excluded under repo guidance.

## Narrow source corrections

The Examples correction commit adds explicit standard declarations to five unpublished consumers and the unpublished validate-order Tool, regenerates the five real consumer locks through AgentPM, updates source setup instructions and exact Tool requests, loads the documented `.env.local` in two Node hosts while preserving terminal overrides, and exports the Slack Skill scaffold to a fresh directory without overwriting the checked-in tailored sample. Node environment-file integration tests hold both file loading and shell override behavior.

Affected source directories: `tools-python/validate-order`, `skill-workflow-slack-post-message`, `app-harness-sdk-host-node`, `app-harness-sdk-host-python`, `app-harness-mcp-bridge`, `app-harness-embedding-provider`, `app-harness-minimal-agent`, and `app-harness-provider-lab`. Published Template embedded files and published package READMEs are untouched. The MCP source app now requests CSV 0.1.5 / JSON 0.1.2; its immutable published Template still correctly requests 0.1.4 / 0.1.1.

Registry changes keep metadata source-owned in `examples.catalog.json`, pin source/Template links to the accessible correction revision, qualify incomplete/full-service scopes, and record actual evidence. The compiler now rejects unknown verification statuses and missing/nontext/blank evidence; tests exercise both rejected and accepted states and Markdown/search projection. Existing rich-catalog validation was formatted and split into equivalent readable checks to pass the configured linter. No frontend, runtime, SDK contract or agent.json schema change was made.

## Evidence and limits

| Area | Actual observation |
| --- | --- |
| Tool sources | Thirteen isolated source development paths tested/built; translate-text has a build but no test script. |
| Installed Tools | Twelve exact signed/attested Tool releases invoked through agentpm; JSON, CSV, sentiment, chunking, document/table content and HTTP outputs semantically asserted. |
| Service-backed Tools | Summarization/translation/GitHub/Slack and HTTP crawl/extraction requests reached loopback fixtures only. No paid model, real Slack message, GitHub mutation or public crawl. |
| Native Python | validate-order unit tests, strict lint, source input total 9.0 and publish dry-run passed; five distributions resolved with hashes. No upload/publication. Sentiment and other installed native dependencies were exercised through managed Tool environments. |
| Non-Tool definitions | Seventeen exact signed/attested releases loaded with published Python SDK 0.1.18, including no-Loop Agents, both Knowledge modes, procedural/Tool-inheriting Skills, Memory contracts, Profiles and Loops. No runtime persistence/retrieval inferred from loading. |
| Source app checks | Fourteen isolated source projects passed local tests/builds. The Node Research and Python Devwork documented smokes reached the real Tool-level INPUT_MISSING_API_KEY response; no successful model task is claimed. |
| SDK hosts | Source and generated Node/Python hosts each completed a deterministic Harness Run, three model callbacks, approval, report and trace. Published SDK 0.1.18; no paid model. |
| MCP | Source/generated bridge import Runs ended successfully. The actual source app Harness-managed export listed both authored Tools and returned Ada via installed json-transform. The actual standalone source MCP server initialized, listed three Tools and converted a local document. |
| CLI worker | Actual source shell script produced outputs/daily-brief.md through installed document-convert/summarize-text; model response was a loopback fixture. |
| Skill export | Exact Slack Tool 0.1.3 exported to a fresh scaffold directory, preserving the tracked tailored example; no token/action needed. |
| External providers | Knowledge local tests: Node 11 passed / one live skipped, Python 13 passed. Memory: Node seven passed / one live skipped, Python five passed. Full live retrieval/storage and paid embedding lab were not executed. |
| Publishing helpers | Eleven source contract tests passed. No actual publication, signing-key export, native matrix or hosted release was performed for this checkpoint. Earlier native Linux CI is not re-labeled as a complete publishing-matrix run. |
| Existing real first run | Reused the already-authorized 2026-12-15 maintainer-handoff receipt after matching the exact manifest digest and every receipt file hash. It records handed_off and one completed summarize-text invocation on the identified corrected local CLI build; no new paid request. |

The 46 statuses are deliberately scoped: **38 fixture-verified, one reused live-executed receipt, seven illustrative authoring cases awaiting owner decisions**. Fixture-verified does not mean a paid model, external database, TUI or entire model-backed application was run. Cards for those source-development cases are labeled source and their expected outcomes reflect the actual tested scope.

## Template generation and existing release gate

All eleven exact published Templates generated through released CLI 0.1.48. Four require explicit label variables without defaults: CLI worker `workflow_label`, triage worker `worker_label`, support workspace `workspace_label`, MCP server `server_label`. The initial missing-variable diagnostics and corrected successful invocations are both retained. Generated lint, setup/local tests and deterministic host/bridge Runs passed.

The already-known released CLI new/setup defect was reproduced in six generated projects: minimal Harness, CLI worker, research, triage, support and MCP server. A no-key summarize-text call reports a missing/stale managed Python environment rather than reaching the Tool. The existing owner-authorized corrected local CLI candidate generated all six and reached INPUT_MISSING_API_KEY without a second install. Its binary hash and exact invocations are recorded. **Release Band 6 must ship that CLI correction and set the actual released minimum.** Republish is not a fix for this runtime setup issue. No new CLI implementation was made in A.

## Published source changes requiring an owner decision

These are proposals only. No source files, versions or artifacts below have been edited. Existing releases installed/loaded successfully through supported historical handling.

| Published package | Proposed action |
| --- | --- |
| `@zack/incident-handoff-checklist@0.1.0` | Add explicit standard and pinned editor schema; validate source/README/package; decide a new immutable patch release. |
| `@zack/support-response-handbook@0.1.0` | Add explicit standard and pinned editor schema; validate source/README/package; decide a new immutable patch release. |
| `@zack/support-customer-state@0.1.0` | Add explicit standard and pinned editor schema; validate source/README/package; decide a new immutable patch release. |
| `@zack/conversation-continuity@0.1.1` | Add explicit standard and pinned editor schema; validate source/README/package; decide a new immutable patch release. |
| `@zack/support-response-style@0.1.0` | Add explicit standard and pinned editor schema; validate source/README/package; decide a new immutable patch release. |
| `@zack/support-escalation-loop@0.1.0` | Add explicit standard and pinned editor schema; validate source/README/package; decide a new immutable patch release. |
| `@zack/react-loop@0.1.0` | Add explicit standard and pinned editor schema; validate source/README/package; decide a new immutable patch release. |
| `@zack/harness-embedding-provider@0.1.2` | Port the .env.local loading fix and terminal-override test into embedded Template source; validate generation; decide a new patch release. |
| `@zack/harness-sdk-host-node@0.1.2` | Port the .env.local loading fix and terminal-override test into embedded Template source; validate generation; decide a new patch release. |

An optional tenth choice is to refresh the MCP bridge Template’s Tool pins to match the maintained source app. Its existing pins work, so this is not a correctness blocker or required republish. The JSON decision register includes exact source paths and proposed scope.

## Per-entry register

The linked inventory contains exact source/README hashes, published release IDs, current manifest comparison, source lint result, shell commands parsed from README and scoped receipt references for every entry. This table is an index, not an overall readiness score.

| Entry | Scope/status | Exact published reference | Receipts |
| --- | --- | --- | --- |
| json-transform | workflow; fixture-verified | `@zack/json-transform@0.1.2` | development-tools.json, installed-tools.json |
| devwork-copilot | workflow; live-executed | `@zack/devwork-copilot@0.1.11` | Registry docs/v0.2/_fixtures/maintainer-handoff/provenance.json, component-inspections.json, source-lint.json |
| harness-minimal-agent | source; fixture-verified | `@zack/harness-minimal-agent@0.1.2` | app-runtime.json, candidate-generation.json, development-apps.json, generated-workflows.json, template-generation-with-vars.json, template-generation.json |
| csv-query | workflow; fixture-verified | `@zack/csv-query@0.1.5` | development-tools.json, installed-tools.json |
| sentiment-analysis | workflow; fixture-verified | `@zack/sentiment-analysis@0.1.6` | development-tools.json, installed-tools.json |
| markdown-chunk | workflow; fixture-verified | `@zack/markdown-chunk@0.1.2` | development-tools.json, installed-tools.json |
| document-convert | workflow; fixture-verified | `@zack/document-convert@0.1.1` | development-tools.json, installed-tools.json |
| table-extract | workflow; fixture-verified | `@zack/table-extract@0.1.1` | development-tools.json, installed-tools.json |
| web-page-extract | workflow; fixture-verified | `@zack/web-page-extract@0.1.4` | development-tools.json, installed-tools.json |
| robots-aware-crawl | workflow; fixture-verified | `@zack/robots-aware-crawl@0.1.3` | development-tools.json, installed-tools.json |
| validate-order | source; fixture-verified | `Source only` | corrected-source-installs.json, development-tools.json, validate-order-source-preparation.json |
| summarize-text | workflow; fixture-verified | `@zack/summarize-text@0.1.11` | development-tools.json, installed-tools.json |
| translate-text | workflow; fixture-verified | `@zack/translate-text@0.1.5` | development-tools.json, installed-tools.json |
| github-issues | workflow; fixture-verified | `@zack/github-issues@0.1.2` | development-tools.json, installed-tools.json |
| slack-post-message | workflow; fixture-verified | `@zack/slack-post-message@0.1.3` | development-tools.json, installed-tools.json |
| incident-handoff-checklist | source; illustrative | `@zack/incident-handoff-checklist@0.1.0` | component-inspections.json, source-lint.json |
| issue-triage-playbook | source; fixture-verified | `@zack/issue-triage-playbook@0.1.1` | component-inspections.json, source-lint.json |
| research-brief-playbook | source; fixture-verified | `@zack/research-brief-playbook@0.1.1` | component-inspections.json, source-lint.json |
| slack-status-update | source; fixture-verified | `@zack/slack-status-update@0.1.1` | component-inspections.json, source-lint.json |
| support-response-handbook | source; illustrative | `@zack/support-response-handbook@0.1.0` | component-inspections.json, source-lint.json |
| devwork-maintainer-guide | source; fixture-verified | `@zack/devwork-maintainer-guide@0.1.1` | component-inspections.json, source-lint.json |
| support-customer-state | source; illustrative | `@zack/support-customer-state@0.1.0` | component-inspections.json, source-lint.json |
| conversation-continuity | source; illustrative | `@zack/conversation-continuity@0.1.1` | component-inspections.json, source-lint.json |
| devwork-maintainer-state | source; fixture-verified | `@zack/devwork-maintainer-state@0.1.1` | component-inspections.json, source-lint.json |
| devwork-maintainer-style | source; fixture-verified | `@zack/devwork-maintainer-style@0.1.1` | component-inspections.json, source-lint.json |
| support-response-style | source; illustrative | `@zack/support-response-style@0.1.0` | component-inspections.json, source-lint.json |
| support-escalation-loop | source; illustrative | `@zack/support-escalation-loop@0.1.0` | component-inspections.json, source-lint.json |
| react-loop | source; illustrative | `@zack/react-loop@0.1.0` | component-inspections.json, source-lint.json |
| devwork-triage-loop | source; fixture-verified | `@zack/devwork-triage-loop@0.1.1` | component-inspections.json, source-lint.json |
| research-console | source; fixture-verified | `@zack/research-console@0.1.3` | component-inspections.json, source-lint.json |
| ops-console | source; fixture-verified | `@zack/ops-console@0.1.6` | component-inspections.json, source-lint.json |
| cli-automation-worker | workflow; fixture-verified | `@zack/cli-automation-worker@0.1.1` | app-runtime.json, candidate-generation.json, development-apps.json, extra-source-apps.json, generated-workflows.json, template-generation-with-vars.json, template-generation.json |
| research-assistant-node | source; fixture-verified | `@zack/research-assistant-node@0.1.2` | app-runtime.json, candidate-generation.json, development-apps.json, generated-workflows.json, template-generation-with-vars.json, template-generation.json |
| triage-worker-python | source; fixture-verified | `@zack/triage-worker-python@0.1.4` | app-runtime.json, candidate-generation.json, development-apps.json, generated-workflows.json, template-generation-with-vars.json, template-generation.json |
| support-assistant-workspace | source; fixture-verified | `@zack/support-assistant-workspace@0.1.9` | app-runtime.json, candidate-generation.json, development-apps.json, generated-workflows.json, template-generation-with-vars.json, template-generation.json |
| mcp-tool-server | workflow; fixture-verified | `@zack/mcp-tool-server@0.1.1` | app-runtime.json, candidate-generation.json, development-apps.json, extra-source-apps.json, generated-workflows.json, template-generation-with-vars.json, template-generation.json |
| harness-sdk-host-node | workflow; fixture-verified | `@zack/harness-sdk-host-node@0.1.2` | app-runtime.json, development-apps.json, generated-workflows.json, template-generation-with-vars.json, template-generation.json |
| harness-sdk-host-python | workflow; fixture-verified | `@zack/harness-sdk-host-python@0.1.2` | app-runtime.json, development-apps.json, generated-workflows.json, template-generation-with-vars.json, template-generation.json |
| devwork-langgraph | source; fixture-verified | `@zack/devwork-copilot@0.1.11` | app-runtime.json, development-apps.json |
| harness-mcp-bridge | workflow; fixture-verified | `@zack/harness-mcp-bridge@0.1.1` | app-runtime.json, development-apps.json, generated-workflows.json, source-harness-export.json, template-generation-with-vars.json, template-generation.json |
| skill-workflow-slack | workflow; fixture-verified | `Source only` | corrected-source-installs.json, skill-export-corrected.json |
| harness-embedding-provider | source; fixture-verified | `@zack/harness-embedding-provider@0.1.2` | app-runtime.json, development-apps.json, generated-workflows.json, template-generation-with-vars.json, template-generation.json |
| harness-provider-lab | source; fixture-verified | `@zack/harness-provider-lab@0.1.2` | app-runtime.json, development-apps.json, generated-workflows.json, template-generation-with-vars.json, template-generation.json |
| knowledge-reference-providers | source; fixture-verified | `Source only` | development-apps.json |
| memory-reference-providers | source; fixture-verified | `Source only` | development-apps.json |
| publish-from-ci | source; fixture-verified | `Source only` | publishing-tests.txt |

## Verification and remaining acceptance

- Registry targeted docs platform suite: 26 passed / 104 subtests. Final full docs regression against PostgreSQL: **119 passed / 422 subtests**, zero failures/skips. [Test output](assets/m17c-batch7-a/registry-docs-tests.txt) and [configured quality checks](assets/m17c-batch7-a/registry-quality.json) are retained. The local staged v0.2 preview was reconciled through the existing docs CLI; public latest remains v0.1.
- Examples changed Node host and embedding-host tests/builds pass (three and five tests respectively), all five changed consumers pass lint + signed/attested install + frozen replay, validate-order strict lint and local preparation pass.
- Native formatters applied to touched Python/TypeScript/JavaScript/JSON. Configured Black, isort, Flake8, Pylint, mypy, Bandit and pyupgrade equivalents pass for touched Registry Python files.
- No hosted CI or Claude review is claimed for Batch 7. Frontend/catalog filtering/browser/no-JS/AT/whole-page acceptance belongs to B/C and has not begun.
- Remaining A acceptance: owner decisions on the nine published-source proposals (plus optional MCP pin alignment), resulting authorized source/README/release work if requested, and owner editorial/content approval. No need to hold unrelated B design decisions open implicitly; the owner explicitly controls the next checkpoint.

Evidence: [inventory](assets/m17c-batch7-a/inventory.json), [candidate decisions](assets/m17c-batch7-a/candidate-disposition.json), [published-package decisions](assets/m17c-batch7-a/published-package-decisions.json), [summary](assets/m17c-batch7-a/verification-summary.json), [repository revisions](assets/m17c-batch7-a/repository-revisions.json). Other receipt filenames in the table are in the same assets directory.
