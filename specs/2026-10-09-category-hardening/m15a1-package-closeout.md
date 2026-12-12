# M15A.1: package phase closeout before apps

**Subsequent update:** The ten owner-authorized consumer workspaces are now complete; see [App verification](m15a1-app-verification.md). The package-phase snapshot below preserves what had been verified before app work.

**All 28 selected package work items are complete.** The owner confirms publication and web appearance. This closes the package phase, not the entire milestone; no checked-in app source was changed.

There are 26 newly released identities in 28 new versions, including the two owner-approved Node intermediate patches, plus two unchanged verified releases. All seven Templates now have exact public-version checks on the builder and released CLI builds.

## Verification

- Fresh anonymous Registry receipts confirm all 28 selected archive hashes and published README bodies match the recorded final source/build evidence. All are explicitly declared, author-signed and Registry-attested. Root standalone/packaged scopes pass; Ops, provider lab, support and triage retain only documented historical missing declarations in resolved scope. No conformance error or unsafe content exception is hidden by a checkmark.
- All 26 recorded original release digests and the two Node intermediate digests match their before baselines. Original trusted-install/frozen evidence is linked in the summary; support0.1.8’s real frozen graph was replayed after 0.1.9 publication. This audit covers recorded baseline versions, not invented before measurements for every unrecorded historical release.
- The actual published support0.1.9 matches the final retry archive and README. Both CLI builds generate it, strict-lint root plus both local Agents, run scaffold tests and trusted-install/frozen-replay the exact 18-artifact closure. Its SDK no-key path and real installed sentiment Tool work; model summarization is explicitly skipped. Both local resolved graphs had complete validation against the same exact dependency bytes.
- The previous six published Templates retain their corresponding two-client production checks. Original published Templates also generate/lint/frozen-replay on the released client. Valid no-Loop scaffolds retain their honest Harness diagnostics.
- Eight declared published-kind examples and 24 deliberately unchanged source roots are recorded below. The two already-conformant releases were reused instead of needlessly bumped. Unselected source manifests remain byte-identical; no extra package or app is silently added.
- Package/root/publishing README updates are complete; current published README hashes are checked. Both existing release-selector/Agent-verification tests pass with unchanged dynamic fixtures. Historical release tags remain labeled completed; no repeat tags or publications are needed.
- Owner web acceptance is recorded separately from automated checks. All three Agent Cards had already passed owner GitHub rendering acceptance. No new private-package/Card-cache measurements or hosted CI/Claude approval are inferred.

Scan states are recorded exactly as observed: 27 complete/clean and one running/unknown in this snapshot. A pending scan is not called clean. No live model, Slack or GitHub action was made during this closeout.

## Declared examples by kind

| Kind      | Published example                      |
| --------- | -------------------------------------- |
| agent     | `@zack/devwork-copilot@0.1.11`         |
| knowledge | `@zack/devwork-maintainer-guide@0.1.1` |
| loop      | `@zack/devwork-triage-loop@0.1.1`      |
| memory    | `@zack/devwork-maintainer-state@0.1.1` |
| profile   | `@zack/devwork-maintainer-style@0.1.1` |
| skill     | `@zack/issue-triage-playbook@0.1.1`    |
| template  | `@zack/cli-automation-worker@0.1.1`    |
| tool      | `@zack/summarize-text@0.1.11`          |

## Selected package outcomes

| Kind      | Package                             | Version  | Decision                 |
| --------- | ----------------------------------- | -------- | ------------------------ |
| tool      | `@zack/summarize-text`              | `0.1.11` | Verified unchanged reuse |
| skill     | `@zack/issue-triage-playbook`       | `0.1.1`  | Verified unchanged reuse |
| knowledge | `@zack/devwork-maintainer-guide`    | `0.1.1`  | Published and verified   |
| memory    | `@zack/devwork-maintainer-state`    | `0.1.1`  | Published and verified   |
| profile   | `@zack/devwork-maintainer-style`    | `0.1.1`  | Published and verified   |
| loop      | `@zack/devwork-triage-loop`         | `0.1.1`  | Published and verified   |
| tool      | `@zack/web-page-extract`            | `0.1.4`  | Published and verified   |
| tool      | `@zack/robots-aware-crawl`          | `0.1.3`  | Published and verified   |
| tool      | `@zack/document-convert`            | `0.1.1`  | Published and verified   |
| tool      | `@zack/table-extract`               | `0.1.1`  | Published and verified   |
| tool      | `@zack/markdown-chunk`              | `0.1.2`  | Published and verified   |
| skill     | `@zack/research-brief-playbook`     | `0.1.1`  | Published and verified   |
| agent     | `@zack/devwork-copilot`             | `0.1.11` | Published and verified   |
| tool      | `@zack/csv-query`                   | `0.1.5`  | Published and verified   |
| tool      | `@zack/json-transform`              | `0.1.2`  | Published and verified   |
| tool      | `@zack/slack-post-message`          | `0.1.3`  | Published and verified   |
| tool      | `@zack/translate-text`              | `0.1.5`  | Published and verified   |
| skill     | `@zack/slack-status-update`         | `0.1.1`  | Published and verified   |
| agent     | `@zack/ops-console`                 | `0.1.6`  | Published and verified   |
| agent     | `@zack/research-console`            | `0.1.3`  | Published and verified   |
| template  | `@zack/cli-automation-worker`       | `0.1.1`  | Published and verified   |
| template  | `@zack/harness-minimal-agent`       | `0.1.2`  | Published and verified   |
| template  | `@zack/harness-provider-lab`        | `0.1.2`  | Published and verified   |
| template  | `@zack/mcp-tool-server`             | `0.1.1`  | Published and verified   |
| template  | `@zack/research-assistant-node`     | `0.1.2`  | Published and verified   |
| tool      | `@zack/sentiment-analysis`          | `0.1.6`  | Published and verified   |
| template  | `@zack/support-assistant-workspace` | `0.1.9`  | Published and verified   |
| template  | `@zack/triage-worker-python`        | `0.1.4`  | Published and verified   |

## Deliberately not republished

`summarize-text@0.1.11` and `issue-triage-playbook@0.1.1` were already declared/conformant and their actual archives matched source. Both are reused unchanged. The 24 unselected source package roots below remain outside the approved publication set; this preserves their legacy/fixture and existing dependency behavior. Three are unlisted source fixtures, not new Registry releases. MCP-bridge/Slack-related expansion remains an explicit follow-up decision rather than an implied new publication.

| Kind      | Unselected source root                         | Baseline version |
| --------- | ---------------------------------------------- | ---------------- |
| knowledge | `knowledge-packages/agentpm-docs`              | `0.1.1`          |
| knowledge | `knowledge-packages/m13-reference-corpus`      | `0.1.1`          |
| knowledge | `knowledge-packages/support-response-handbook` | `0.1.0`          |
| loop      | `loop-packages/incident-response-loop`         | `0.1.0`          |
| loop      | `loop-packages/react-loop`                     | `0.1.0`          |
| loop      | `loop-packages/support-escalation-loop`        | `0.1.0`          |
| memory    | `memory-packages/conversation-continuity`      | `0.1.1`          |
| memory    | `memory-packages/m16-reference-memory`         | `0.1.1`          |
| memory    | `memory-packages/support-customer-state`       | `0.1.0`          |
| profile   | `profile-packages/incident-operator-style`     | `0.1.0`          |
| profile   | `profile-packages/support-response-style`      | `0.1.0`          |
| tool      | `publishing/native-release-check`              | `0.1.0`          |
| skill     | `skill-packages/incident-handoff-checklist`    | `0.1.0`          |
| template  | `template-packages/harness-embedding-provider` | `0.1.2`          |
| template  | `template-packages/harness-mcp-bridge`         | `0.1.1`          |
| template  | `template-packages/harness-sdk-host-node`      | `0.1.2`          |
| template  | `template-packages/harness-sdk-host-python`    | `0.1.2`          |
| tool      | `tools-node/github-issues`                     | `0.1.2`          |
| tool      | `tools-node/html-to-markdown`                  | `0.1.1`          |
| tool      | `tools-node/http-fetch`                        | `0.1.1`          |
| tool      | `tools-node/resize-image`                      | `0.1.7`          |
| tool      | `tools-node/wikipedia-scrape`                  | `0.1.5`          |
| tool      | `tools-python/pdf-to-text`                     | `0.1.2`          |
| tool      | `tools-python/validate-order`                  | `0.1.1`          |

## Still open

- Ten approved checked-in consumer app/workspace updates with README/lock/native checks.
- Explicit scope decision before adding MCP-bridge/Slack consumers beyond the existing ten; no extra package automatically selected.
- Feature-local API docs exact-version sync and recorded featured-Agent config/release-band activation.
- Consumer README/manifest reference audit after app changes.
- Remaining broader Card privacy/cache checks; actual three-Card GitHub owner acceptance already recorded.
- Whole-milestone Claude review, CI and release acceptance; no new completion claim.

The next approved work is the ten consumer app/workspace task groups in tasks.md. Existing consumer pins/locks and source are unchanged by this closeout. Completed package checkboxes do not claim those future updates, overall milestone approval or deployment.

## Evidence

- [Current package-phase summary](assets/m15a1/package-closeout/final-summary.json).
- [Fresh Registry/source/digest audit and per-kind selection](assets/m15a1/package-closeout/registry-audit.json).
- [Explicit no-release decisions and unchanged source hashes](assets/m15a1/package-closeout/no-release-decisions.json).
- [Owner publication/web acceptance](assets/m15a1/package-closeout/owner-web-acceptance.json).
- [Actual public support two-client checks](assets/m15a1/templates/support-assistant-workspace/postpublication-verification.json), [SDK/runtime/original-graph final checks](assets/m15a1/templates/support-assistant-workspace/postpublication-final-checks.json).
- [All seven exact public Template checks](assets/m15a1/templates/all-published-verification.json).
- [Existing seven-Template compatibility evidence](assets/m15a1/templates/released-cli-old-compatibility.json), [previous six exact public releases](assets/m15a1/templates/postpublication-verification.json).
- [Actual sentiment publication/trust/runtime](assets/m15a1/sentiment-analysis/postpublication-verification.json), [earlier Agent closeout](m15a1-agent-closeout.md), [Components/Skill closeout](m15a1-completed-package-batch.md).
