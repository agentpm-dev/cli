# Component and Template publish handoff

**Post-publication status:** All nine owner publications and exact clean-consumer checks are confirmed. The earlier generation gate below is closed; see [confirmation](m17c-batch7-a-release-confirmation.md).

The owner-authorized group of seven Components and two Templates is prepared on the Examples branch `docs/m17c-batch7-example-usability`. Changes are local and uncommitted. No new PR, commit, push or publication was performed.

## New versions

| Package | Kind | Previous | Prepared | Source directory |
| --- | --- | --- | --- | --- |
| `@zack/incident-handoff-checklist` | skill | 0.1.0 | **0.1.1** | `agentpm-examples/skill-packages/incident-handoff-checklist` |
| `@zack/support-response-handbook` | knowledge | 0.1.0 | **0.1.1** | `agentpm-examples/knowledge-packages/support-response-handbook` |
| `@zack/support-customer-state` | memory | 0.1.0 | **0.1.1** | `agentpm-examples/memory-packages/support-customer-state` |
| `@zack/conversation-continuity` | memory | 0.1.1 | **0.1.2** | `agentpm-examples/memory-packages/conversation-continuity` |
| `@zack/support-response-style` | profile | 0.1.0 | **0.1.1** | `agentpm-examples/profile-packages/support-response-style` |
| `@zack/support-escalation-loop` | loop | 0.1.0 | **0.1.1** | `agentpm-examples/loop-packages/support-escalation-loop` |
| `@zack/react-loop` | loop | 0.1.0 | **0.1.1** | `agentpm-examples/loop-packages/react-loop` |
| `@zack/harness-embedding-provider` | template | 0.1.2 | **0.1.3** | `agentpm-examples/template-packages/harness-embedding-provider` |
| `@zack/harness-sdk-host-node` | template | 0.1.2 | **0.1.3** | `agentpm-examples/template-packages/harness-sdk-host-node` |

## Changes and verification

- All nine manifests now declare standard agentpm / 1.0.0 and its version-pinned editor schema. The seven Component payloads are otherwise unchanged.
- Both Memory Blueprints were rebuilt with the released CLI. Their four resolved record schemas have identical rules, with updated versioned IDs and derived build/index hashes. Context Knowledge build/inspection confirms the same three documents and content metadata.
- Both Templates load .env.local with terminal environment values taking precedence, include the integration regression test, update generated guidance, and request React Loop 0.1.1. Standalone embedding CLI/TUI instructions now explicitly load the credential into the terminal.
- All nine pass agentpm lint --strict, agentpm publish --dry-run --strict, agentpm package --strict and independent Registry packaged APDS validation. All seven Components also pass resolved validation with their complete dependency-free graphs.
- Every inspected archive matches the final source files and contains the declared README; both Template archives contain the env-file fix and regression test. No local credential file or node_modules is included.
- Generated payload tests pass: Node SDK host three tests; embedding host five. Both builds pass. The Node deterministic Harness Run ends with three model callbacks. The embedding process returns the expected vector and metadata against a loopback fixture; missing-key preflight is verified. No paid provider or external model/backend call occurred.
- Authored JSON, Markdown, TypeScript and JavaScript pass formatting. Generated Memory JSON retains the native CLI formatting and linked byte hashes.

## Publication order and exact-generation gate

**Publish the seven Components first, then the two Templates.** Both Templates select the newly prepared React Loop 0.1.1, so they should not be published before that dependency is available.

Exact candidate agentpm new currently reports no_satisfying_version for 0.1.1, as expected before publication. To test the generated payload now, verification copied each Template to a temporary directory and changed only its Loop request to the already-published 0.1.0. Actual installed state and locks were produced by agentpm new, not hand-built. The Loop authored body is unchanged between those versions. This is scoped payload proof, not a claim of successful remote generation against an unpublished dependency. Exact new-version generation and published artifact checks remain for confirmation after owner publication.

From the Examples repository root, the following runs the usual publish command in dependency order and stops on an error:

```bash
cd /Users/zackhine/projects/agentpm-project/agentpm-examples

for package in \
  skill-packages/incident-handoff-checklist \
  knowledge-packages/support-response-handbook \
  memory-packages/support-customer-state \
  memory-packages/conversation-continuity \
  profile-packages/support-response-style \
  loop-packages/support-escalation-loop \
  loop-packages/react-loop \
  template-packages/harness-embedding-provider \
  template-packages/harness-sdk-host-node \
; do
  (cd "$package" && agentpm publish --namespace zack) || break
done
```

Use your normal signing options if supplied explicitly in your publication flow. No AGENTPM_BASE_URL override is needed.

## After owner publication

Codex will confirm all nine exact public manifests/READMEs, clean-install/load the seven Components, generate both exact new Templates through AgentPM, and repeat their applicable tests. The catalog and source/verification pins are updated only after publication is confirmed and source is accessible. Existing historical versions and captures remain immutable.

The eight dependent published packages include these two Templates. After this group, six other published packages remain for the next group: ops-console, harness-sdk-host-python, harness-provider-lab, harness-mcp-bridge, support-assistant-workspace and triage-worker-python. Their source and the seven unpublished consumer apps have not been changed here.

Evidence: [publication plan](assets/m17c-batch7-a-release-preparation/publication-plan.json), [summary](assets/m17c-batch7-a-release-preparation/verification-summary.json), [CLI checks](assets/m17c-batch7-a-release-preparation/preparation.json), [independent APDS checks](assets/m17c-batch7-a-release-preparation/independent-apds.json), [Template checks](assets/m17c-batch7-a-release-preparation/template-generation.json), [scope/contract guard](assets/m17c-batch7-a-release-preparation/scope-and-contract-guard.json).
