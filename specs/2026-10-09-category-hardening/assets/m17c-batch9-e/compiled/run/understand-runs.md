# Understand Runs

When Harness executes an Agent Package, it creates **observable execution state**, not just a chat response. Understanding a few terms will help you read its output and integrate it into an application.

Follow one Session through two successive Runs, then use the reports and event trace to see what each Run did.

## One Session can contain multiple Runs

**One Harness Session can contain successive, separately reported Runs**

A Session can handle several Runs, one after another. Each Run has its own input, phases, result and report.

- Diagram element: Run A
Input → phases → result
Own report and trace
- Diagram element: Session stays open
One Run at a time
Services stay available
- Diagram element: Run B
Input → phases → result
Own report and trace
- Initialize the Session once; shut it down after the last Run.

- A **Session** is the lifetime of a selected Agent and its configured runtime services. An interactive TUI or SDK host can keep a Session open.
- A **Run** is one attempt to execute the Agent's Loop with supplied input. A Session can perform multiple successive Runs; it does not run two at the same time.
- A **phase** is one authored Loop stage, such as `reason`, `act` or `reflect`. Each phase visit has an objective and eventually produces an outcome or failure.
- A **transition** maps an outcome to another phase or a terminal target.
- A **terminal** identifies how control ended: for example normal completion (`$end`), abort (`$abort`), or control transfer (`$handoff`). These are not synonyms.

Actions requested by the agent, such as Tool calls or Knowledge requests, execute within the current phase. One phase execution counts as one Loop step, even if it includes several actions. Revisiting that phase counts as another step.

## What does a real Run produce?

| Observable artifact | What to look for |
|---|---|
| **Events / trace** | Ordered evidence of phases, model requests, Tool actions, approvals, errors and other observed behavior |
| **Phase result** | Structured output and selected outcome for one phase; may be more compact than the assistant's intermediate prose |
| **Terminal report** | Structured final status, output, summaries, usage and trace reference for the Run |
| **User-facing terminal output** | Presentation of the terminal result, useful for people but not a substitute for the structured report in programs |

**A model's prose is not automatically the final phase or terminal contract.** Harness may require structured phase completion. If the intermediate assistant text is longer or richer than the phase output, use the trace and report to inspect what was actually authored/selected, not a guess based on the terminal text alone.

For programmatic consumers, prefer the stable report/event structures rather than scraping the TUI or headless stdout format. Author contracts may evolve; the [Harness protocols reference](/docs/v0.2/reference/harness-protocols) defines machine envelopes.

## Capture a real multi-Run Session

The exact Agent Package definition, Harness configuration and Node script used for this capture are included below under [Reproduce the capture](#reproduce-the-capture), with commands to run it yourself.

This capture used a **local Agent Package** named `session-example@0.1.0`, the published [@zack/react-loop@0.1.0](https://agentpackagemanager.com/loops/29e07d82-7f2e-4f11-a89a-69d37c103f01/v0.1.0/overview), Node SDK **0.1.18** and a local CLI build identified in the capture details. Its deterministic model and explicit approval callback are adapted from the maintained [Node SDK host example](https://github.com/agentpm-dev/agentpm-examples/tree/main/app-harness-sdk-host-node). There is no model API key or external model request.

The application initialized once, registered its model, Hook and approval callback, checked readiness, ran two inputs in sequence and shut down. Both reports have the **same `session_id`** and different **`run_id`** values. Each Run visited `reason` → `act` → `reflect`, recorded one approved checkpoint and ended with **`ended`**. No Tool, Knowledge or Memory action occurred.

| Run | Input | Structured final summary |
|---|---|---|
| 1 | Check the workspace setup. | Handled input: Check the workspace setup. |
| 2 | List the next verification step. | Handled input: List the next verification step. |

These summaries are supplied by the deterministic example provider. They demonstrate lifecycle and reporting, not a language model's reasoning quality. The provider's intermediate assistant text in `act` differs from the structured output selected in `reflect`.

The combined trace contains **74 recorded events**, concatenating the complete per-Run normal/redacted trace files in execution order. Original identifiers, timestamps and sequence gaps are retained; temporary absolute paths are replaced with `<workspace>`. Recorded sequence numbers differ from physical file line numbers.

### The observed Session

| Recorded sequence | Event | What happened |
|---|---|---|
| 1 | `run_started` | Run 1 began with its own Run identity. |
| 5 | `phase_started` | Run 1 entered `reason`. |
| 15–16 | `approval_requested`, `approval_approved` | The host explicitly approved the checkpoint before `act`. |
| 32 | `phase_started` | Run 1 entered `reflect`. |
| 42 | `run_completed` | Run 1 ended. Its report records three model calls and no Tool calls. |
| 44 | `run_started` | Run 2 began in the same Session with a different Run identity. |
| 58–59 | `approval_requested`, `approval_approved` | Run 2 received a separate checkpoint decision. |
| 85–86 | `run_completed`, `session_usage_updated` | Run 2 ended and Session usage was updated. |

### Full Session event trace

**events.jsonl**

File: `events.jsonl` · SHA-256: `edab89420ac2303121562f05b0f817698599c49773e295af031981b55cc78176`

```jsonl
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-1","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":1,"run_sequence":1,"timestamp":"2026-12-18T02:15:27.677748Z","event_type":"run_started","payload":{"payload_type":"lifecycle","message":"Harness run started.","fields":{"input":"[redacted]"}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-2","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":2,"run_sequence":2,"timestamp":"2026-12-18T02:15:27.678456Z","event_type":"phase_enter_requested","phase_execution_id":"phase-exec-1","payload":{"payload_type":"phase","phase_id":"reason"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-3","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":3,"run_sequence":3,"timestamp":"2026-12-18T02:15:27.678714Z","event_type":"effective_phase_computed","phase_execution_id":"phase-exec-1","payload":{"payload_type":"lifecycle","message":"Effective phase computed.","fields":{"active_profiles":"[redacted]","capability_descriptors":[{"action_kind":"phase_completion","description":"Complete the phase with one authored outcome: act, reason-more, handoff.","identity":"reason/completion","source":"loop"}],"phase_id":"reason","profile_candidates":[],"suppressed_capabilities":[],"suppressed_profiles":[]}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-4","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":4,"run_sequence":4,"timestamp":"2026-12-18T02:15:27.678945Z","event_type":"tool_candidates_computed","phase_execution_id":"phase-exec-1","payload":{"payload_type":"lifecycle","message":"Tool candidates computed.","fields":{"phase_id":"reason","ready":[],"suppressed":[]}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-5","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":5,"run_sequence":5,"timestamp":"2026-12-18T02:15:27.679069Z","event_type":"phase_started","phase_execution_id":"phase-exec-1","payload":{"payload_type":"phase","phase_id":"reason"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-7","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":7,"run_sequence":7,"timestamp":"2026-12-18T02:15:27.679589Z","event_type":"hook_started","phase_execution_id":"phase-exec-1","payload":{"payload_type":"lifecycle","message":"Hook `before_model_request` started.","fields":{"action_descriptor_count":1,"binding_count":1,"hook":"before_model_request","model_id":"deterministic-session","model_provider":"session-model","mutable_section_count":1,"phase_id":"reason","provider_option_keys_before":[],"repair_feedback_present":false,"section_count_before":6}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-8","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":8,"run_sequence":8,"timestamp":"2026-12-18T02:15:27.680490Z","event_type":"hook_completed","phase_execution_id":"phase-exec-1","payload":{"payload_type":"lifecycle","message":"Hook `before_model_request` completed.","fields":{"action_descriptor_count":1,"binding_count":1,"context_sections_added":0,"hook":"before_model_request","model_id":"deterministic-session","model_provider":"session-model","mutable_section_count":1,"patched":false,"phase_id":"reason","provider_option_keys_after":[],"provider_option_keys_before":[],"provider_option_patch_keys":[],"repair_feedback_present":false,"section_count_after":6,"section_count_before":6}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-10","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":10,"run_sequence":10,"timestamp":"2026-12-18T02:15:27.680966Z","event_type":"model_request_started","phase_execution_id":"phase-exec-1","payload":{"payload_type":"lifecycle","message":"Model request started.","fields":{"phase_id":"reason"}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-11","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":11,"run_sequence":11,"timestamp":"2026-12-18T02:15:27.682237Z","event_type":"model_request_completed","phase_execution_id":"phase-exec-1","payload":{"payload_type":"lifecycle","message":"Model request completed.","fields":{"finish_reason":"tool_calls","proposed_actions":[{"action_kind":"phase_completion","fields":{"outcome":"act","output":"[redacted]"},"id":"finish-1","identity":"act"}],"semantic_actions":1}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-12","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":12,"run_sequence":12,"timestamp":"2026-12-18T02:15:27.682606Z","event_type":"outcome_selected","phase_execution_id":"phase-exec-1","payload":{"payload_type":"phase","phase_id":"reason","outcome":"act"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-13","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":13,"run_sequence":13,"timestamp":"2026-12-18T02:15:27.682898Z","event_type":"phase_result_ready","phase_execution_id":"phase-exec-1","payload":{"payload_type":"phase","phase_id":"reason","outcome":"act","output":"[redacted]"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-14","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":14,"run_sequence":14,"timestamp":"2026-12-18T02:15:27.683015Z","event_type":"transition_selected","payload":{"payload_type":"phase","phase_id":"reason","outcome":"act","transition_to":"act"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-15","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":15,"run_sequence":15,"timestamp":"2026-12-18T02:15:27.683121Z","event_type":"approval_requested","payload":{"payload_type":"lifecycle","message":"Approval requested for checkpoint `approve-next-action`.","fields":{"before_phase":"act"}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-16","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":16,"run_sequence":16,"timestamp":"2026-12-18T02:15:27.683510Z","event_type":"approval_approved","payload":{"payload_type":"lifecycle","message":"Approval `approve-next-action` approved."}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-17","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":17,"run_sequence":17,"timestamp":"2026-12-18T02:15:27.683625Z","event_type":"phase_enter_requested","phase_execution_id":"phase-exec-2","payload":{"payload_type":"phase","phase_id":"act"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-18","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":18,"run_sequence":18,"timestamp":"2026-12-18T02:15:27.683742Z","event_type":"effective_phase_computed","phase_execution_id":"phase-exec-2","payload":{"payload_type":"lifecycle","message":"Effective phase computed.","fields":{"active_profiles":"[redacted]","capability_descriptors":[{"action_kind":"phase_completion","description":"Complete the phase with implicit outcome `complete`.","identity":"act/completion","source":"loop"}],"phase_id":"act","profile_candidates":[],"suppressed_capabilities":[],"suppressed_profiles":[]}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-19","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":19,"run_sequence":19,"timestamp":"2026-12-18T02:15:27.683938Z","event_type":"tool_candidates_computed","phase_execution_id":"phase-exec-2","payload":{"payload_type":"lifecycle","message":"Tool candidates computed.","fields":{"phase_id":"act","ready":[],"suppressed":[]}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-20","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":20,"run_sequence":20,"timestamp":"2026-12-18T02:15:27.684060Z","event_type":"phase_started","phase_execution_id":"phase-exec-2","payload":{"payload_type":"phase","phase_id":"act"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-22","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":22,"run_sequence":22,"timestamp":"2026-12-18T02:15:27.684312Z","event_type":"hook_started","phase_execution_id":"phase-exec-2","payload":{"payload_type":"lifecycle","message":"Hook `before_model_request` started.","fields":{"action_descriptor_count":1,"binding_count":1,"hook":"before_model_request","model_id":"deterministic-session","model_provider":"session-model","mutable_section_count":1,"phase_id":"act","provider_option_keys_before":[],"repair_feedback_present":false,"section_count_before":6}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-23","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":23,"run_sequence":23,"timestamp":"2026-12-18T02:15:27.684719Z","event_type":"hook_completed","phase_execution_id":"phase-exec-2","payload":{"payload_type":"lifecycle","message":"Hook `before_model_request` completed.","fields":{"action_descriptor_count":1,"binding_count":1,"context_sections_added":0,"hook":"before_model_request","model_id":"deterministic-session","model_provider":"session-model","mutable_section_count":1,"patched":false,"phase_id":"act","provider_option_keys_after":[],"provider_option_keys_before":[],"provider_option_patch_keys":[],"repair_feedback_present":false,"section_count_after":6,"section_count_before":6}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-25","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":25,"run_sequence":25,"timestamp":"2026-12-18T02:15:27.685143Z","event_type":"model_request_started","phase_execution_id":"phase-exec-2","payload":{"payload_type":"lifecycle","message":"Model request started.","fields":{"phase_id":"act"}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-26","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":26,"run_sequence":26,"timestamp":"2026-12-18T02:15:27.685701Z","event_type":"model_request_completed","phase_execution_id":"phase-exec-2","payload":{"payload_type":"lifecycle","message":"Model request completed.","fields":{"assistant_content":"[redacted]","finish_reason":"stop","semantic_actions":0}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-27","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":27,"run_sequence":27,"timestamp":"2026-12-18T02:15:27.685835Z","event_type":"phase_result_ready","phase_execution_id":"phase-exec-2","payload":{"payload_type":"phase","phase_id":"act","outcome":"complete","output":"[redacted]"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-28","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":28,"run_sequence":28,"timestamp":"2026-12-18T02:15:27.685950Z","event_type":"transition_selected","payload":{"payload_type":"phase","phase_id":"act","outcome":"complete","transition_to":"reflect"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-29","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":29,"run_sequence":29,"timestamp":"2026-12-18T02:15:27.686063Z","event_type":"phase_enter_requested","phase_execution_id":"phase-exec-3","payload":{"payload_type":"phase","phase_id":"reflect"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-30","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":30,"run_sequence":30,"timestamp":"2026-12-18T02:15:27.686173Z","event_type":"effective_phase_computed","phase_execution_id":"phase-exec-3","payload":{"payload_type":"lifecycle","message":"Effective phase computed.","fields":{"active_profiles":"[redacted]","capability_descriptors":[{"action_kind":"phase_completion","description":"Complete the phase with one authored outcome: complete, reason-more, handoff.","identity":"reflect/completion","source":"loop"}],"phase_id":"reflect","profile_candidates":[],"suppressed_capabilities":[],"suppressed_profiles":[]}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-31","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":31,"run_sequence":31,"timestamp":"2026-12-18T02:15:27.686370Z","event_type":"tool_candidates_computed","phase_execution_id":"phase-exec-3","payload":{"payload_type":"lifecycle","message":"Tool candidates computed.","fields":{"phase_id":"reflect","ready":[],"suppressed":[]}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-32","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":32,"run_sequence":32,"timestamp":"2026-12-18T02:15:27.686490Z","event_type":"phase_started","phase_execution_id":"phase-exec-3","payload":{"payload_type":"phase","phase_id":"reflect"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-34","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":34,"run_sequence":34,"timestamp":"2026-12-18T02:15:27.686727Z","event_type":"hook_started","phase_execution_id":"phase-exec-3","payload":{"payload_type":"lifecycle","message":"Hook `before_model_request` started.","fields":{"action_descriptor_count":1,"binding_count":1,"hook":"before_model_request","model_id":"deterministic-session","model_provider":"session-model","mutable_section_count":1,"phase_id":"reflect","provider_option_keys_before":[],"repair_feedback_present":false,"section_count_before":6}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-35","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":35,"run_sequence":35,"timestamp":"2026-12-18T02:15:27.687114Z","event_type":"hook_completed","phase_execution_id":"phase-exec-3","payload":{"payload_type":"lifecycle","message":"Hook `before_model_request` completed.","fields":{"action_descriptor_count":1,"binding_count":1,"context_sections_added":0,"hook":"before_model_request","model_id":"deterministic-session","model_provider":"session-model","mutable_section_count":1,"patched":false,"phase_id":"reflect","provider_option_keys_after":[],"provider_option_keys_before":[],"provider_option_patch_keys":[],"repair_feedback_present":false,"section_count_after":6,"section_count_before":6}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-37","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":37,"run_sequence":37,"timestamp":"2026-12-18T02:15:27.687512Z","event_type":"model_request_started","phase_execution_id":"phase-exec-3","payload":{"payload_type":"lifecycle","message":"Model request started.","fields":{"phase_id":"reflect"}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-38","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":38,"run_sequence":38,"timestamp":"2026-12-18T02:15:27.688096Z","event_type":"model_request_completed","phase_execution_id":"phase-exec-3","payload":{"payload_type":"lifecycle","message":"Model request completed.","fields":{"finish_reason":"tool_calls","proposed_actions":[{"action_kind":"phase_completion","fields":{"outcome":"complete","output":"[redacted]"},"id":"finish-3","identity":"complete"}],"semantic_actions":1}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-39","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":39,"run_sequence":39,"timestamp":"2026-12-18T02:15:27.688260Z","event_type":"outcome_selected","phase_execution_id":"phase-exec-3","payload":{"payload_type":"phase","phase_id":"reflect","outcome":"complete"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-40","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":40,"run_sequence":40,"timestamp":"2026-12-18T02:15:27.688363Z","event_type":"phase_result_ready","phase_execution_id":"phase-exec-3","payload":{"payload_type":"phase","phase_id":"reflect","outcome":"complete","output":"[redacted]"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-41","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":41,"run_sequence":41,"timestamp":"2026-12-18T02:15:27.688472Z","event_type":"transition_selected","payload":{"payload_type":"phase","phase_id":"reflect","outcome":"complete","transition_to":"$end"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-42","session_id":"sess-18f237698870bde8-2","run_id":"run-18f23769889512b0-3","session_sequence":42,"run_sequence":42,"timestamp":"2026-12-18T02:15:27.688598Z","event_type":"run_completed","payload":{"payload_type":"terminal","status":"ended","output":"[redacted]"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-43","session_id":"sess-18f237698870bde8-2","session_sequence":43,"timestamp":"2026-12-18T02:15:27.688712Z","event_type":"session_usage_updated","payload":{"payload_type":"usage","run_usage":{"model_calls":3,"tokens":{"input_tokens":null,"output_tokens":null,"total_tokens":null},"accepted_semantic_actions":2,"tool_calls":0,"tool_retries":0,"knowledge_requests":0,"memory_requests":0,"embedding_requests":0,"duration_ms":10,"cost":{"amount":null,"currency":null}},"session_usage":{"started_runs":1,"completed_runs":1,"model_calls":3,"tokens":{"input_tokens":null,"output_tokens":null,"total_tokens":null},"accepted_semantic_actions":2,"tool_calls":0,"tool_retries":0,"knowledge_requests":0,"memory_requests":0,"embedding_requests":0,"duration_ms":10,"cost":{"amount":null,"currency":null}}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-44","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":44,"run_sequence":1,"timestamp":"2026-12-18T02:15:27.690771Z","event_type":"run_started","payload":{"payload_type":"lifecycle","message":"Harness run started.","fields":{"input":"[redacted]"}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-45","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":45,"run_sequence":2,"timestamp":"2026-12-18T02:15:27.690909Z","event_type":"phase_enter_requested","phase_execution_id":"phase-exec-1","payload":{"payload_type":"phase","phase_id":"reason"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-46","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":46,"run_sequence":3,"timestamp":"2026-12-18T02:15:27.691023Z","event_type":"effective_phase_computed","phase_execution_id":"phase-exec-1","payload":{"payload_type":"lifecycle","message":"Effective phase computed.","fields":{"active_profiles":"[redacted]","capability_descriptors":[{"action_kind":"phase_completion","description":"Complete the phase with one authored outcome: act, reason-more, handoff.","identity":"reason/completion","source":"loop"}],"phase_id":"reason","profile_candidates":[],"suppressed_capabilities":[],"suppressed_profiles":[]}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-47","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":47,"run_sequence":4,"timestamp":"2026-12-18T02:15:27.691226Z","event_type":"tool_candidates_computed","phase_execution_id":"phase-exec-1","payload":{"payload_type":"lifecycle","message":"Tool candidates computed.","fields":{"phase_id":"reason","ready":[],"suppressed":[]}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-48","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":48,"run_sequence":5,"timestamp":"2026-12-18T02:15:27.691349Z","event_type":"phase_started","phase_execution_id":"phase-exec-1","payload":{"payload_type":"phase","phase_id":"reason"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-50","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":50,"run_sequence":7,"timestamp":"2026-12-18T02:15:27.691558Z","event_type":"hook_started","phase_execution_id":"phase-exec-1","payload":{"payload_type":"lifecycle","message":"Hook `before_model_request` started.","fields":{"action_descriptor_count":1,"binding_count":1,"hook":"before_model_request","model_id":"deterministic-session","model_provider":"session-model","mutable_section_count":1,"phase_id":"reason","provider_option_keys_before":[],"repair_feedback_present":false,"section_count_before":6}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-51","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":51,"run_sequence":8,"timestamp":"2026-12-18T02:15:27.691948Z","event_type":"hook_completed","phase_execution_id":"phase-exec-1","payload":{"payload_type":"lifecycle","message":"Hook `before_model_request` completed.","fields":{"action_descriptor_count":1,"binding_count":1,"context_sections_added":0,"hook":"before_model_request","model_id":"deterministic-session","model_provider":"session-model","mutable_section_count":1,"patched":false,"phase_id":"reason","provider_option_keys_after":[],"provider_option_keys_before":[],"provider_option_patch_keys":[],"repair_feedback_present":false,"section_count_after":6,"section_count_before":6}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-53","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":53,"run_sequence":10,"timestamp":"2026-12-18T02:15:27.692339Z","event_type":"model_request_started","phase_execution_id":"phase-exec-1","payload":{"payload_type":"lifecycle","message":"Model request started.","fields":{"phase_id":"reason"}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-54","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":54,"run_sequence":11,"timestamp":"2026-12-18T02:15:27.692932Z","event_type":"model_request_completed","phase_execution_id":"phase-exec-1","payload":{"payload_type":"lifecycle","message":"Model request completed.","fields":{"finish_reason":"tool_calls","proposed_actions":[{"action_kind":"phase_completion","fields":{"outcome":"act","output":"[redacted]"},"id":"finish-4","identity":"act"}],"semantic_actions":1}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-55","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":55,"run_sequence":12,"timestamp":"2026-12-18T02:15:27.693103Z","event_type":"outcome_selected","phase_execution_id":"phase-exec-1","payload":{"payload_type":"phase","phase_id":"reason","outcome":"act"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-56","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":56,"run_sequence":13,"timestamp":"2026-12-18T02:15:27.693206Z","event_type":"phase_result_ready","phase_execution_id":"phase-exec-1","payload":{"payload_type":"phase","phase_id":"reason","outcome":"act","output":"[redacted]"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-57","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":57,"run_sequence":14,"timestamp":"2026-12-18T02:15:27.693317Z","event_type":"transition_selected","payload":{"payload_type":"phase","phase_id":"reason","outcome":"act","transition_to":"act"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-58","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":58,"run_sequence":15,"timestamp":"2026-12-18T02:15:27.693418Z","event_type":"approval_requested","payload":{"payload_type":"lifecycle","message":"Approval requested for checkpoint `approve-next-action`.","fields":{"before_phase":"act"}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-59","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":59,"run_sequence":16,"timestamp":"2026-12-18T02:15:27.693625Z","event_type":"approval_approved","payload":{"payload_type":"lifecycle","message":"Approval `approve-next-action` approved."}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-60","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":60,"run_sequence":17,"timestamp":"2026-12-18T02:15:27.693718Z","event_type":"phase_enter_requested","phase_execution_id":"phase-exec-2","payload":{"payload_type":"phase","phase_id":"act"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-61","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":61,"run_sequence":18,"timestamp":"2026-12-18T02:15:27.693819Z","event_type":"effective_phase_computed","phase_execution_id":"phase-exec-2","payload":{"payload_type":"lifecycle","message":"Effective phase computed.","fields":{"active_profiles":"[redacted]","capability_descriptors":[{"action_kind":"phase_completion","description":"Complete the phase with implicit outcome `complete`.","identity":"act/completion","source":"loop"}],"phase_id":"act","profile_candidates":[],"suppressed_capabilities":[],"suppressed_profiles":[]}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-62","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":62,"run_sequence":19,"timestamp":"2026-12-18T02:15:27.694004Z","event_type":"tool_candidates_computed","phase_execution_id":"phase-exec-2","payload":{"payload_type":"lifecycle","message":"Tool candidates computed.","fields":{"phase_id":"act","ready":[],"suppressed":[]}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-63","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":63,"run_sequence":20,"timestamp":"2026-12-18T02:15:27.694123Z","event_type":"phase_started","phase_execution_id":"phase-exec-2","payload":{"payload_type":"phase","phase_id":"act"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-65","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":65,"run_sequence":22,"timestamp":"2026-12-18T02:15:27.694341Z","event_type":"hook_started","phase_execution_id":"phase-exec-2","payload":{"payload_type":"lifecycle","message":"Hook `before_model_request` started.","fields":{"action_descriptor_count":1,"binding_count":1,"hook":"before_model_request","model_id":"deterministic-session","model_provider":"session-model","mutable_section_count":1,"phase_id":"act","provider_option_keys_before":[],"repair_feedback_present":false,"section_count_before":6}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-66","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":66,"run_sequence":23,"timestamp":"2026-12-18T02:15:27.694693Z","event_type":"hook_completed","phase_execution_id":"phase-exec-2","payload":{"payload_type":"lifecycle","message":"Hook `before_model_request` completed.","fields":{"action_descriptor_count":1,"binding_count":1,"context_sections_added":0,"hook":"before_model_request","model_id":"deterministic-session","model_provider":"session-model","mutable_section_count":1,"patched":false,"phase_id":"act","provider_option_keys_after":[],"provider_option_keys_before":[],"provider_option_patch_keys":[],"repair_feedback_present":false,"section_count_after":6,"section_count_before":6}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-68","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":68,"run_sequence":25,"timestamp":"2026-12-18T02:15:27.695084Z","event_type":"model_request_started","phase_execution_id":"phase-exec-2","payload":{"payload_type":"lifecycle","message":"Model request started.","fields":{"phase_id":"act"}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-69","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":69,"run_sequence":26,"timestamp":"2026-12-18T02:15:27.695627Z","event_type":"model_request_completed","phase_execution_id":"phase-exec-2","payload":{"payload_type":"lifecycle","message":"Model request completed.","fields":{"assistant_content":"[redacted]","finish_reason":"stop","semantic_actions":0}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-70","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":70,"run_sequence":27,"timestamp":"2026-12-18T02:15:27.695754Z","event_type":"phase_result_ready","phase_execution_id":"phase-exec-2","payload":{"payload_type":"phase","phase_id":"act","outcome":"complete","output":"[redacted]"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-71","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":71,"run_sequence":28,"timestamp":"2026-12-18T02:15:27.695861Z","event_type":"transition_selected","payload":{"payload_type":"phase","phase_id":"act","outcome":"complete","transition_to":"reflect"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-72","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":72,"run_sequence":29,"timestamp":"2026-12-18T02:15:27.695965Z","event_type":"phase_enter_requested","phase_execution_id":"phase-exec-3","payload":{"payload_type":"phase","phase_id":"reflect"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-73","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":73,"run_sequence":30,"timestamp":"2026-12-18T02:15:27.696066Z","event_type":"effective_phase_computed","phase_execution_id":"phase-exec-3","payload":{"payload_type":"lifecycle","message":"Effective phase computed.","fields":{"active_profiles":"[redacted]","capability_descriptors":[{"action_kind":"phase_completion","description":"Complete the phase with one authored outcome: complete, reason-more, handoff.","identity":"reflect/completion","source":"loop"}],"phase_id":"reflect","profile_candidates":[],"suppressed_capabilities":[],"suppressed_profiles":[]}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-74","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":74,"run_sequence":31,"timestamp":"2026-12-18T02:15:27.696255Z","event_type":"tool_candidates_computed","phase_execution_id":"phase-exec-3","payload":{"payload_type":"lifecycle","message":"Tool candidates computed.","fields":{"phase_id":"reflect","ready":[],"suppressed":[]}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-75","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":75,"run_sequence":32,"timestamp":"2026-12-18T02:15:27.696373Z","event_type":"phase_started","phase_execution_id":"phase-exec-3","payload":{"payload_type":"phase","phase_id":"reflect"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-77","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":77,"run_sequence":34,"timestamp":"2026-12-18T02:15:27.696589Z","event_type":"hook_started","phase_execution_id":"phase-exec-3","payload":{"payload_type":"lifecycle","message":"Hook `before_model_request` started.","fields":{"action_descriptor_count":1,"binding_count":1,"hook":"before_model_request","model_id":"deterministic-session","model_provider":"session-model","mutable_section_count":1,"phase_id":"reflect","provider_option_keys_before":[],"repair_feedback_present":false,"section_count_before":6}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-78","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":78,"run_sequence":35,"timestamp":"2026-12-18T02:15:27.696958Z","event_type":"hook_completed","phase_execution_id":"phase-exec-3","payload":{"payload_type":"lifecycle","message":"Hook `before_model_request` completed.","fields":{"action_descriptor_count":1,"binding_count":1,"context_sections_added":0,"hook":"before_model_request","model_id":"deterministic-session","model_provider":"session-model","mutable_section_count":1,"patched":false,"phase_id":"reflect","provider_option_keys_after":[],"provider_option_keys_before":[],"provider_option_patch_keys":[],"repair_feedback_present":false,"section_count_after":6,"section_count_before":6}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-80","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":80,"run_sequence":37,"timestamp":"2026-12-18T02:15:27.697352Z","event_type":"model_request_started","phase_execution_id":"phase-exec-3","payload":{"payload_type":"lifecycle","message":"Model request started.","fields":{"phase_id":"reflect"}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-81","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":81,"run_sequence":38,"timestamp":"2026-12-18T02:15:27.697956Z","event_type":"model_request_completed","phase_execution_id":"phase-exec-3","payload":{"payload_type":"lifecycle","message":"Model request completed.","fields":{"finish_reason":"tool_calls","proposed_actions":[{"action_kind":"phase_completion","fields":{"outcome":"complete","output":"[redacted]"},"id":"finish-6","identity":"complete"}],"semantic_actions":1}}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-82","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":82,"run_sequence":39,"timestamp":"2026-12-18T02:15:27.698120Z","event_type":"outcome_selected","phase_execution_id":"phase-exec-3","payload":{"payload_type":"phase","phase_id":"reflect","outcome":"complete"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-83","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":83,"run_sequence":40,"timestamp":"2026-12-18T02:15:27.698224Z","event_type":"phase_result_ready","phase_execution_id":"phase-exec-3","payload":{"payload_type":"phase","phase_id":"reflect","outcome":"complete","output":"[redacted]"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-84","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":84,"run_sequence":41,"timestamp":"2026-12-18T02:15:27.698332Z","event_type":"transition_selected","payload":{"payload_type":"phase","phase_id":"reflect","outcome":"complete","transition_to":"$end"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-85","session_id":"sess-18f237698870bde8-2","run_id":"run-18f237698965e7a0-4","session_sequence":85,"run_sequence":42,"timestamp":"2026-12-18T02:15:27.698444Z","event_type":"run_completed","payload":{"payload_type":"terminal","status":"ended","output":"[redacted]"}}
{"schema_version":1,"event_id":"evt-sess-18f237698870bde8-2-86","session_id":"sess-18f237698870bde8-2","session_sequence":86,"timestamp":"2026-12-18T02:15:27.698544Z","event_type":"session_usage_updated","payload":{"payload_type":"usage","run_usage":{"model_calls":3,"tokens":{"input_tokens":null,"output_tokens":null,"total_tokens":null},"accepted_semantic_actions":2,"tool_calls":0,"tool_retries":0,"knowledge_requests":0,"memory_requests":0,"embedding_requests":0,"duration_ms":7,"cost":{"amount":null,"currency":null}},"session_usage":{"started_runs":2,"completed_runs":2,"model_calls":6,"tokens":{"input_tokens":null,"output_tokens":null,"total_tokens":null},"accepted_semantic_actions":4,"tool_calls":0,"tool_retries":0,"knowledge_requests":0,"memory_requests":0,"embedding_requests":0,"duration_ms":17,"cost":{"amount":null,"currency":null}}}}
```

### Compare the reports

Check `session_id`, `run_id`, `phase_summaries`, `checkpoint_summaries`, `terminal_status` and `terminal_output` in each report. The reports describe each Run separately; the second does not accumulate the first Run's phase summaries.

**Run 1 report**

File: `report-1.json` · SHA-256: `bf456ec05a5fbd8bd6fc30c331bb57dfce632a14c888f6c6afb0d72c0100fcb4`

```json
{
  "action_summaries": [],
  "agent": {
    "name": "session-example",
    "version": "0.1.0"
  },
  "approval_summary": {
    "checkpoints": 1
  },
  "cancellation_summary": {},
  "checkpoint_summaries": [
    {
      "before_phase": "act",
      "checkpoint_id": "approve-next-action",
      "on_reject": "reason",
      "status": "approved"
    }
  ],
  "consumer_context": {
    "content_included": false,
    "status": "notconfigured"
  },
  "diagnostics": [],
  "duration_ms": 10,
  "ended_at": "2026-12-18T02:15:27.688583Z",
  "error_count": 0,
  "knowledge_summaries": [],
  "loop_package": {
    "name": "react-loop",
    "version": "0.1.0"
  },
  "mcp_summaries": [],
  "memory_summaries": [],
  "phase_summaries": [
    {
      "outcome": "act",
      "phase_execution_id": "phase-exec-1",
      "phase_id": "reason",
      "status": "completed"
    },
    {
      "outcome": "complete",
      "phase_execution_id": "phase-exec-2",
      "phase_id": "act",
      "status": "completed"
    },
    {
      "outcome": "complete",
      "phase_execution_id": "phase-exec-3",
      "phase_id": "reflect",
      "status": "completed"
    }
  ],
  "preflight_status": "ready",
  "repair_count": 0,
  "report_version": 1,
  "retry_count": 0,
  "run_id": "run-18f23769889512b0-3",
  "runtime": {},
  "runtime_sources": {},
  "scope_summaries": [],
  "session_id": "sess-18f237698870bde8-2",
  "started_at": "2026-12-18T02:15:27.678195Z",
  "terminal_output": {
    "next": "Inspect the recorded report.",
    "summary": "Handled input: Check the workspace setup."
  },
  "terminal_status": "ended",
  "tool_summaries": [],
  "trace_path": "<workspace>/.agentpm-state/runs/run-18f23769889512b0-3/events.jsonl",
  "usage": {
    "accepted_semantic_actions": 2,
    "cost": {
      "amount": null,
      "currency": null
    },
    "duration_ms": 10,
    "embedding_requests": 0,
    "knowledge_requests": 0,
    "memory_requests": 0,
    "model_calls": 3,
    "tokens": {
      "input_tokens": null,
      "output_tokens": null,
      "total_tokens": null
    },
    "tool_calls": 0,
    "tool_retries": 0
  }
}
```

**Run 2 report**

File: `report-2.json` · SHA-256: `91d6882d298d12407cdec12c9c17d5e3018c9ffe9f84803b0686c34df38cea63`

```json
{
  "action_summaries": [],
  "agent": {
    "name": "session-example",
    "version": "0.1.0"
  },
  "approval_summary": {
    "checkpoints": 1
  },
  "cancellation_summary": {},
  "checkpoint_summaries": [
    {
      "before_phase": "act",
      "checkpoint_id": "approve-next-action",
      "on_reject": "reason",
      "status": "approved"
    }
  ],
  "consumer_context": {
    "content_included": false,
    "status": "notconfigured"
  },
  "diagnostics": [],
  "duration_ms": 7,
  "ended_at": "2026-12-18T02:15:27.698437Z",
  "error_count": 0,
  "knowledge_summaries": [],
  "loop_package": {
    "name": "react-loop",
    "version": "0.1.0"
  },
  "mcp_summaries": [],
  "memory_summaries": [],
  "phase_summaries": [
    {
      "outcome": "act",
      "phase_execution_id": "phase-exec-1",
      "phase_id": "reason",
      "status": "completed"
    },
    {
      "outcome": "complete",
      "phase_execution_id": "phase-exec-2",
      "phase_id": "act",
      "status": "completed"
    },
    {
      "outcome": "complete",
      "phase_execution_id": "phase-exec-3",
      "phase_id": "reflect",
      "status": "completed"
    }
  ],
  "preflight_status": "ready",
  "repair_count": 0,
  "report_version": 1,
  "retry_count": 0,
  "run_id": "run-18f237698965e7a0-4",
  "runtime": {},
  "runtime_sources": {},
  "scope_summaries": [],
  "session_id": "sess-18f237698870bde8-2",
  "started_at": "2026-12-18T02:15:27.690889Z",
  "terminal_output": {
    "next": "Inspect the recorded report.",
    "summary": "Handled input: List the next verification step."
  },
  "terminal_status": "ended",
  "tool_summaries": [],
  "trace_path": "<workspace>/.agentpm-state/runs/run-18f237698965e7a0-4/events.jsonl",
  "usage": {
    "accepted_semantic_actions": 2,
    "cost": {
      "amount": null,
      "currency": null
    },
    "duration_ms": 7,
    "embedding_requests": 0,
    "knowledge_requests": 0,
    "memory_requests": 0,
    "model_calls": 3,
    "tokens": {
      "input_tokens": null,
      "output_tokens": null,
      "total_tokens": null
    },
    "tool_calls": 0,
    "tool_retries": 0
  }
}
```

### Reproduce the capture

Use a compatible CLI, **Node.js 20+** and **pnpm**. Copy the three files below into an empty directory, then run:

```bash
agentpm install
pnpm add @agentpm/sdk@0.1.18
node sdk-host.mjs
```

`agentpm install` installs the published Loop referenced by `agent.json`.

Running `node sdk-host.mjs` starts Harness and performs both Runs in one Session. The `sdk-host.mjs` script saves setup information and results under `capture/`. Open `capture/run-1.json` and `capture/run-2.json` to compare the results; each result's `report.trace_path` points to its event trace under `.agentpm-state/`.

For this demonstration, the approval callback in `sdk-host.mjs` always approves the Loop's checkpoint. In your own application, use a callback that applies your authorization policy.

**agent.json**

File: `agent.json` · SHA-256: `a49aa0a03e0cdcbc93d8110b33de1758327c9c36c887fe2dde34fbafb1bcfeee`

```json
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "agent",
  "name": "session-example",
  "version": "0.1.0",
  "description": "A deterministic SDK-hosted Session with two successive Runs.",
  "tools": [],
  "skills": [],
  "knowledge": [],
  "memory": [],
  "profiles": [],
  "loop": {
    "name": "@zack/react-loop",
    "version": "0.1.0"
  },
  "readme": "README.md"
}
```

**agentpm.sdk.harness.json**

File: `agentpm.sdk.harness.json` · SHA-256: `749ea2ff7b85050168793a2992359965e3de994fea91773c0bedf9d60acffc70`

```json
{
  "version": 1,
  "model": {
    "provider": "session-model",
    "model": "deterministic-session"
  },
  "providers": {
    "models": {
      "session-model": {
        "implementation": {
          "type": "host"
        }
      }
    }
  },
  "approvals": {
    "controller": {
      "implementation": {
        "type": "host"
      }
    }
  },
  "hooks": {
    "implementations": {
      "session-hook": {
        "implementation": {
          "type": "host"
        }
      }
    },
    "bindings": [
      {
        "hook": "before_model_request",
        "implementation": "session-hook"
      }
    ]
  },
  "runtime": {
    "limits": {
      "max_steps": 6,
      "max_model_calls_per_phase": 3
    }
  },
  "trace": {
    "level": "normal",
    "content": "redacted"
  }
}
```

**sdk-host.mjs**

File: `sdk-host.mjs` · SHA-256: `50012f556c24f92adb4881289678651ffb50aa5fae3c151fc173f9ea5b5e122e`

```javascript
import fs from "node:fs";
import { HarnessClient } from "@agentpm/sdk";

const events = [];
const callbacks = [];
let calls = 0;
const client = new HarnessClient({
  agentpmPath: process.env.AGENTPM || "agentpm",
  cwd: process.cwd(),
  configPath: "agentpm.sdk.harness.json",
});
client.onEvent((event) => events.push(event));
// Fixed responses make this example repeatable without an external model.
client.registerModelProvider(
  "session-model",
  (payload) => {
    calls += 1;
    const request = payload.request ?? payload;
    const phase =
      request.phase_id ?? request.phase?.phase_id ?? request.phase?.id;
    const usage = { input_tokens: 0, output_tokens: 0, total_tokens: 0 };
    if (phase === "act") {
      // act has no declared outcomes, so returning no actions completes it.
      return {
        assistant_content:
          "The approved action phase ran without external effects.",
        actions: [],
        usage,
        finish_reason: "stop",
      };
    }
    if (!["reason", "reflect"].includes(phase))
      throw new Error(`Unexpected phase: ${phase}`);
    // reason and reflect complete by choosing an outcome from the Loop.
    return {
      assistant_content: null,
      actions: [
        {
          id: `finish-${calls}`,
          action: {
            type: "phase_completion",
            outcome: phase === "reason" ? "act" : "complete",
            output: {
              summary: `Handled input: ${request.run_input}`,
              next: "Inspect the recorded report.",
            },
          },
        },
      ],
      usage,
      finish_reason: "tool_calls",
    };
  },
  { model: "deterministic-session", context_window_tokens: 8000 },
);
client.onBeforeModelRequest(
  () => {
    callbacks.push("before_model_request");
    return { decision: "continue" };
  },
  { registryId: "session-hook" },
);
client.onApproval(() => {
  // The host explicitly approves this example's checkpoint.
  callbacks.push("approve-next-action");
  return "approve";
});

try {
  const initialized = await client.initialize();
  const preflight = await client.preflight();
  fs.mkdirSync("capture", { recursive: true });
  fs.writeFileSync(
    "capture/initialize.json",
    JSON.stringify(initialized, null, 2) + "\n",
  );
  fs.writeFileSync(
    "capture/preflight.json",
    JSON.stringify(preflight, null, 2) + "\n",
  );
  // Await both Runs in sequence while keeping this one Session open.
  for (const [index, input] of [
    "Check the workspace setup.",
    "List the next verification step.",
  ].entries()) {
    const result = await client.run(input, {
      metadata: { source: "docs-successive-runs" },
    });
    fs.writeFileSync(
      `capture/run-${index + 1}.json`,
      JSON.stringify(result, null, 2) + "\n",
    );
    console.log(
      JSON.stringify({
        run: index + 1,
        status: result.status,
        run_id: result.run_id,
        report: result.report?.terminal_status,
      }),
    );
  }
} finally {
  const shutdown = await client.shutdown();
  fs.writeFileSync(
    "capture/shutdown.json",
    JSON.stringify(shutdown, null, 2) + "\n",
  );
  fs.writeFileSync(
    "capture/events.jsonl",
    events.map((e) => JSON.stringify(e)).join("\n") + "\n",
  );
  fs.writeFileSync(
    "capture/callbacks.json",
    JSON.stringify({ calls, callbacks }, null, 2) + "\n",
  );
}
```

**Capture details**

File: `provenance.json` · SHA-256: `52db726588b6e0405c937acf9a8a3dab84dbec4bf382cc9e79f96764318360ee`

```json
{
  "capture_kind": "Two real sequential Runs in one actual Harness Session; deterministic example provider, not a remote LLM or invented engine events.",
  "cli_version": "0.1.48 (local candidate containing selected-Agent report identity correction; not the published 0.1.48 binary)",
  "cli_source_commit": "8bcabc46b3b475e0072bd04b8526b9ffe36fb30a",
  "cli_sha256": "6e8c155df127154cb41a0e442ea6ee6b6d6993f36f7c3e702df25ebb7a00fa31",
  "sdk": {
    "package": "@agentpm/sdk",
    "version": "0.1.18",
    "source": "Released package installed from npm by pnpm"
  },
  "source_basis": {
    "sdk_host": "agentpm-examples/app-harness-sdk-host-node/src/main.ts",
    "process_model": "agentpm-examples/app-harness-provider-lab/runtime/model-provider.mjs",
    "service_io": "agentpm-examples/app-harness-provider-lab/runtime/service-io.mjs",
    "examples_commit": "d536a73426f3083c097ad3ae42daf608e49ba258"
  },
  "agent": {
    "kind": "Local authored Agent Package",
    "name": "session-example",
    "version": "0.1.0"
  },
  "loop": {
    "package": "@zack/react-loop",
    "version": "0.1.0",
    "manifest_sha256": "e44edfde6d2beb3b9c343dfdbf5d6bc0c66b1054f7e5a5563364ec706fb98156",
    "standard_origin": "legacy_inferred; actual published manifest left unchanged"
  },
  "inputs": [
    "Check the workspace setup.",
    "List the next verification step."
  ],
  "session_id": "sess-18f237698870bde8-2",
  "run_ids": [
    "run-18f23769889512b0-3",
    "run-18f237698965e7a0-4"
  ],
  "recording_transform": "Concatenate the complete Run 1 and Run 2 normal-level JSONL files in execution order; replace only temporary workspace absolute paths with <workspace>. Real identifiers, sequence gaps, timestamps and outcomes retained. Original per-Run files are also preserved.",
  "trace_policy": {
    "level": "normal",
    "content": "redacted"
  },
  "boundaries": "No model credentials, paid model requests, Tool calls, Knowledge requests, Memory writes, publication or new runtime implementation. Configured host callback explicitly approves this local example checkpoint; headless is not automatically authorized.",
  "sha256": {
    "sdk-host.mjs": "50012f556c24f92adb4881289678651ffb50aa5fae3c151fc173f9ea5b5e122e",
    "model-provider.mjs": "40e3c2448a77b54d67d2777d0584cbe1fdc94abf9024f4bb60784e316f77de62",
    "shutdown.json": "31b1519c5c72ca15d4ef6420155dba7edfdcf9c0ae8cf1a5ad9ef4fd80db63d4",
    "agentpm.sdk.harness.json": "749ea2ff7b85050168793a2992359965e3de994fea91773c0bedf9d60acffc70",
    "run-1-events.jsonl": "0e02000e32f2beb166571fabe6a89a4a8ca8a5f3b15e5730d793f3a49e71fd90",
    "report-2.json": "91d6882d298d12407cdec12c9c17d5e3018c9ffe9f84803b0686c34df38cea63",
    "agent.json": "a49aa0a03e0cdcbc93d8110b33de1758327c9c36c887fe2dde34fbafb1bcfeee",
    "README.md": "eecb629e04d507d02cb85a8814a583e7efa8e89abbf4cdf6bc58435cebbacbc3",
    "report-1.json": "bf456ec05a5fbd8bd6fc30c331bb57dfce632a14c888f6c6afb0d72c0100fcb4",
    "run-2-events.jsonl": "e0d8199684f81723373a28c7e1dac2151de7aae90fc208286d3a97161bb87ecb",
    "agent.lock": "85f71991c635816a12c2726e7b73798bee69e6a56c1bc0de9fedf9c0bcbaa748",
    "events.jsonl": "edab89420ac2303121562f05b0f817698599c49773e295af031981b55cc78176",
    "initialize.json": "d06bc838f2e201134fcf30cb5f0fe629c65a0690e1c6aaae4787acf5727bfc93",
    "approval-controller.mjs": "fc94206a1a22007bf2330b42896704fb51123a0255911817036a5ae4b0289c76",
    "agentpm.tui.harness.json": "c50e2de3acba81fa3a071c048411852ffb73dd7a68adbaf84c4fb25404629891",
    "agentpm.headless.harness.json": "71185b509362b7e7563d33525b3811eb9b8d7a7e53d1aaaf54b707806096eb86",
    "preflight.json": "46c7f422a09b41b28ec6d3739f41d07b6cc70e9abb7cc7fd498e6c346d1b31df",
    "callbacks.json": "678d03a25d9d3d68ce25315959d86b94aff65942a05ee672aea49848be947950",
    "service-io.mjs": "35446b4c7e81498e6e66e2d76747890f730155be7d7e8955bc61aad88fcaaa7c"
  },
  "captured_host_source_sha256": "ed6a1502d63a7617c7e92ff3bfaea9c2484f75513058f06c7334f9a10bada20a",
  "source_annotation": "Five explanatory comments were added to sdk-host.mjs after recording. Removing comment-only lines reproduces the captured source digest; executable statements are unchanged."
}
```

## What state continues between Runs?

A Session may keep selected services and runtime configuration alive across Runs; a new Run still has its own identity, phases and terminal result. Cross-phase output is **within a Run**, not automatically a cross-Run conversation history.

Persistent **Memory** is a separate concern: a Memory Blueprint declares possible records and lifecycle policies; configured Memory backends determine which records persist across Runs. Consumer context, host app state and runtime session state also have separate scopes. Don't assume a new prompt automatically inherits all previous assistant text or all prior Tool results.

See [Memory Blueprints](/docs/v0.2/components/memory), [Configure Harness](/docs/v0.2/run/configure-harness) and [Custom providers](/docs/v0.2/run/providers) for actual configured persistence.

## Approvals, limits and terminal states

An approval checkpoint can suspend/condition forward progress until an authorized controller responds. Interactive, headless and SDK-hosted surfaces differ in how approvals are obtained; **headless does not auto-approve**. Running without a required controller can end in an approval-required state.

Limits can cap steps, calls, repairs and other activity. An authored Loop limit and a stricter runtime limit combine rather than letting the runtime loosen the authored bound. An error, handoff, abort and successful completion are distinct outcomes even when each produces a report.

## Next

Use [Run with Harness](/docs/v0.2/run/harness) to run your own task. If you encounter missing providers, unsupported capabilities or a failed Run, see [Troubleshooting](/docs/v0.2/run/troubleshooting).
