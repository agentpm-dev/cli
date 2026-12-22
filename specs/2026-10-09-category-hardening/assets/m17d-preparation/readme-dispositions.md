# M17D README disposition index

Recorded 2026-12-21. Recommendations only; no README edits. The owner excludes every README inside a published example package. Other examples README changes require a concrete necessity.

[Preparation report](../../m17d-preparation-report.md) · [Complete path/hash/exclusion register](surface-inventory.json)

The JSON register also enumerates every excluded normative, vendored, fixture, historical and package README and each retained license. No private README body or configuration value is reproduced here.

## agentpm

| README source path                                                     | Disposition     | Reason                                                                                                                                 |
| ---------------------------------------------------------------------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `README.md`                                                            | rewrite         | Concise category framing and tested first use; correct Template output-directory example; move detailed reference to docs.             |
| `crates/agentpm-cli/assets/templates/knowledge_context_README.md.tpl`  | retain          | No necessary source correction identified; preserve existing material.                                                                 |
| `crates/agentpm-cli/assets/templates/knowledge_vector_README.md.tpl`   | retain          | No necessary source correction identified; preserve existing material.                                                                 |
| `crates/agentpm-cli/assets/templates/loop_README.md.tpl`               | retain          | No necessary source correction identified; preserve existing material.                                                                 |
| `crates/agentpm-cli/assets/templates/memory_README.md.tpl`             | retain          | No necessary source correction identified; preserve existing material.                                                                 |
| `crates/agentpm-cli/assets/templates/profile_README.md.tpl`            | retain          | No necessary source correction identified; preserve existing material.                                                                 |
| `crates/agentpm-cli/assets/templates/template_generated_README.md.tpl` | retain          | No necessary source correction identified; preserve existing material.                                                                 |
| `schemas/README.md`                                                    | targeted-update | Incorrect optional/uninterpreted standard claim and invalid Tool entrypoint example; prefer normative APDS links to a second contract. |
| `scripts/README.md`                                                    | retain          | Valid development/parity commands; --apds remains a compatibility alias. Prefer --scope only if this file is otherwise updated.        |

58 excluded surfaces; exact paths and reasons are in the complete register.

## agentpm-api

| README source path   | Disposition     | Reason                                                                                      |
| -------------------- | --------------- | ------------------------------------------------------------------------------------------- |
| `README.md`          | targeted-update | Private maintainer setup: test dependency installation and staged documentation operations. |
| `app/apds/README.md` | retain          | No necessary source correction identified; preserve existing material.                      |
| `config/README.md`   | retain          | No necessary source correction identified; preserve existing material.                      |

5 excluded surfaces; exact paths and reasons are in the complete register.

## agentpm-web

| README source path                  | Disposition     | Reason                                                                                                                        |
| ----------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `README.md`                         | targeted-update | Private maintainer setup: current auth route, staged preview and docs checks.                                                 |
| `src/components/packages/README.md` | targeted-update | Private architecture guide still describes completed M12A hero adoption as future work; preserve actual privacy/cache design. |
| `src/content/standards/README.md`   | retain          | No necessary source correction identified; preserve existing material.                                                        |

0 excluded surfaces; exact paths and reasons are in the complete register.

## agentpm-examples

| README source path                                     | Disposition     | Reason                                                                                                                                                                                              |
| ------------------------------------------------------ | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `README.md`                                            | targeted-update | Necessary corrections only: contradictory Python vendoring guidance, outdated app count and root-relative test commands that fail when pasted sequentially; retain structure and verified evidence. |
| `agent-app-devwork-python/README.md`                   | targeted-update | Necessary prerequisite correction only: advertised CLI 0.1.43 cannot read provenance-bearing checked-in lock; CLI 0.1.47+ needed.                                                                   |
| `agent-app-ops-python/README.md`                       | targeted-update | Necessary prerequisite correction only: advertised CLI 0.1.43 cannot read provenance-bearing checked-in lock; CLI 0.1.47+ needed.                                                                   |
| `agent-app-research-node/README.md`                    | targeted-update | Necessary prerequisite correction only: advertised CLI 0.1.43 cannot read provenance-bearing checked-in lock; CLI 0.1.47+ needed.                                                                   |
| `agent-app-support-assistant-workspace/README.md`      | targeted-update | Necessary prerequisite correction only: advertised CLI 0.1.43 cannot read provenance-bearing checked-in lock; CLI 0.1.47+ needed.                                                                   |
| `app-cli-automation-worker/README.md`                  | retain          | Maintained non-package source instructions already scoped and verified in Batch 7; retain absent a concrete defect.                                                                                 |
| `app-harness-embedding-provider/README.md`             | targeted-update | Necessary prerequisite correction only: advertised CLI 0.1.43 cannot read provenance-bearing checked-in lock; CLI 0.1.47+ needed.                                                                   |
| `app-harness-mcp-bridge/README.md`                     | retain          | Maintained non-package source instructions already scoped and verified in Batch 7; retain absent a concrete defect.                                                                                 |
| `app-harness-minimal-agent/README.md`                  | retain          | Maintained non-package source instructions already scoped and verified in Batch 7; retain absent a concrete defect.                                                                                 |
| `app-harness-provider-lab/README.md`                   | retain          | Maintained non-package source instructions already scoped and verified in Batch 7; retain absent a concrete defect.                                                                                 |
| `app-harness-sdk-host-node/README.md`                  | targeted-update | Necessary prerequisite correction only: advertised CLI 0.1.43 cannot read provenance-bearing checked-in lock; CLI 0.1.47+ needed.                                                                   |
| `app-harness-sdk-host-python/README.md`                | targeted-update | Necessary prerequisite correction only: advertised CLI 0.1.43 cannot read provenance-bearing checked-in lock; CLI 0.1.47+ needed.                                                                   |
| `app-mcp-tool-server/README.md`                        | retain          | Maintained non-package source instructions already scoped and verified in Batch 7; retain absent a concrete defect.                                                                                 |
| `knowledge-packages/m13-reference-providers/README.md` | retain          | Maintained non-package source instructions already scoped and verified in Batch 7; retain absent a concrete defect.                                                                                 |
| `memory-packages/m16-reference-providers/README.md`    | retain          | Maintained non-package source instructions already scoped and verified in Batch 7; retain absent a concrete defect.                                                                                 |
| `publishing/README.md`                                 | targeted-update | Current-version paragraph still identifies ops-console 0.1.6; confirmed current source/catalog is 0.1.7. Preserve explicitly historical release receipts.                                           |
| `skill-workflow-slack-post-message/README.md`          | retain          | Maintained non-package source instructions already scoped and verified in Batch 7; retain absent a concrete defect.                                                                                 |

65 excluded surfaces; exact paths and reasons are in the complete register.

## agentpm-sdk-node

| README source path | Disposition | Reason                                                                                                                              |
| ------------------ | ----------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `README.md`        | rewrite     | Consumer-first tested example; remove unsupported Node adapter import; distinguish install/load/run and keep accurate CLI baseline. |

0 excluded surfaces; exact paths and reasons are in the complete register.

## agentpm-sdk-python

| README source path | Disposition | Reason                                                                                                   |
| ------------------ | ----------- | -------------------------------------------------------------------------------------------------------- |
| `README.md`        | rewrite     | Consumer-first tested example; clarify Python 3.11 prerequisite and separate editable contributor setup. |

0 excluded surfaces; exact paths and reasons are in the complete register.
