# Dependent package publish handoff

The first nine owner publications are [confirmed](m17c-batch7-a-release-confirmation.md). The next group contains eight prepared releases: the six remaining dependents plus two additional upstream Components explicitly approved after strict graph validation found their missing standard declarations. All source changes remain local and uncommitted on `docs/m17c-batch7-example-usability`. No new commit, push, PR or publication was performed.

## Publish in this order

| Order | Package | Previous | Prepared | Source directory |
| --- | --- | --- | --- | --- |
| 1 | `@zack/incident-response-loop` | 0.1.0 | **0.1.1** | `agentpm-examples/loop-packages/incident-response-loop` |
| 2 | `@zack/incident-operator-style` | 0.1.0 | **0.1.1** | `agentpm-examples/profile-packages/incident-operator-style` |
| 3 | `@zack/ops-console` | 0.1.6 | **0.1.7** | `agentpm-examples/agent-packages/ops-python` |
| 4 | `@zack/harness-sdk-host-python` | 0.1.2 | **0.1.3** | `agentpm-examples/template-packages/harness-sdk-host-python` |
| 5 | `@zack/harness-provider-lab` | 0.1.2 | **0.1.3** | `agentpm-examples/template-packages/harness-provider-lab` |
| 6 | `@zack/harness-mcp-bridge` | 0.1.1 | **0.1.2** | `agentpm-examples/template-packages/harness-mcp-bridge` |
| 7 | `@zack/support-assistant-workspace` | 0.1.9 | **0.1.10** | `agentpm-examples/template-packages/support-assistant-workspace` |
| 8 | `@zack/triage-worker-python` | 0.1.4 | **0.1.5** | `agentpm-examples/template-packages/triage-worker-python` |

The Incident Loop and Instruction Profile must be available before Ops Console, and Ops Console before Support/Triage. The other three Templates use already-published Component versions. Following the table order satisfies every dependency.

From the Examples repository root:

```bash
cd /Users/zackhine/projects/agentpm-project/agentpm-examples

for package in \
  loop-packages/incident-response-loop \
  profile-packages/incident-operator-style \
  agent-packages/ops-python \
  template-packages/harness-sdk-host-python \
  template-packages/harness-provider-lab \
  template-packages/harness-mcp-bridge \
  template-packages/support-assistant-workspace \
  template-packages/triage-worker-python \
; do
  (cd "$package" && agentpm publish --namespace zack) || break
done
```

Use your normal signing options as applicable. The default API URL is production; no environment override is required.

## Changes

- Incident Loop/Profile 0.1.1 add explicit standard agentpm / 1.0.0, pinned schema, README declaration and patch version; their authored payloads are unchanged.
- Ops Console 0.1.7 adopts Incident Loop/Profile 0.1.1, incident-handoff-checklist 0.1.1 and conversation-continuity 0.1.2. Bindings, prompts and its latest Agent Package Card remain intact. Its earlier catalog description incorrectly said no Loop; the source already has incident-response-loop, so that catalog text is corrected.
- Python SDK host 0.1.3 selects React Loop 0.1.1 and uses uv for its generated test command.
- Provider lab 0.1.3 selects React Loop/support Memory 0.1.1 and updates the Memory process attestation to the same version. A real read/write regression test holds that identity. Guidance now correctly states that full embedding calls need a key and may incur cost even though the model is deterministic; preflight need not perform an embedding request.
- MCP bridge 0.1.2 selects React Loop 0.1.1 and aligns its already-tested CSV 0.1.5/JSON 0.1.2 pins with the maintained source app.
- Support workspace 0.1.10 adopts all four support Component 0.1.1 versions and Ops Console 0.1.7. Triage worker 0.1.5 selects Ops Console 0.1.7. Embedded runtime constants, tests and affected READMEs are updated together; local Agent and record-schema versions remain unchanged.

## Verification

- Eight strict standalone lint checks, eight CLI packaged lint checks, eight publication dry-runs and eight archive/source byte checks pass. Independent Registry packaged APDS validation is conformant for all eight.
- Ops Console complete resolved candidate graph is conformant. It reads the actual new approved Loop/Profile source, and actual CLI-installed selected artifacts for other dependencies. This is explicit offline inspection context, not fabricated installed state or a claim that unpublished versions are in the Registry.
- Initial Ops source installation/frozen replay, deterministic CSV invocation and SDK loading prove the newly published checklist/Memory dependencies work. This initial snapshot retained the prior two upstream versions; exact final install must follow their publication. The recorded strict failure explains why the owner approved those two extra patches.
- Five generated Template payloads pass fifteen tests: SDK host two, provider lab three, MCP two, support three, triage five. The Python SDK host completes a deterministic Run with three model callbacks; MCP import completes and actual managed exports return Ada through the installed JSON Tool.
- Provider lab completes a real local Harness Run with six model calls, one embedding request, two Knowledge requests and one Memory write. Its model and reference services are local; embedding uses a loopback fixture vector. No paid provider/backend service, GitHub/Slack action or real customer data was used.
- Support/Triage exact generation correctly waits for Ops Console 0.1.7. Their payload verification copies change only that Template dependency to released 0.1.6, retaining final authored runtime pins. The already-corrected local CLI candidate handles the known Python setup issue; a no-key Tool call reaches INPUT_MISSING_API_KEY. Neither a successful model-backed app task nor exact future Registry resolution is claimed.
- Native authored-file formatting passes. Corrected catalog data compiles and docs platform tests pass: 26 tests / 104 subtests. Local staged preview is refreshed and public latest remains v0.1.

## After publication

Codex will confirm all eight exact public manifests/READMEs, clean-install/load the two Components and Ops Console, and generate all five exact Templates against final releases. The seven unpublished source consumer apps can then refresh through real AgentPM installs. Catalog source pins still wait for the owner’s commit/push of the changed public source. Checkpoint B/C and whole-batch review/CI remain open.

Evidence: [publication plan](assets/m17c-batch7-a-dependent-preparation/publication-plan.json), [summary](assets/m17c-batch7-a-dependent-preparation/verification-summary.json), [packaging](assets/m17c-batch7-a-dependent-preparation/packaging.json), [resolved candidate graph](assets/m17c-batch7-a-dependent-preparation/ops-resolved-candidate.json), [Template checks](assets/m17c-batch7-a-dependent-preparation/template-checks.json), [provider lab Run](assets/m17c-batch7-a-dependent-preparation/provider-lab-run.json).
