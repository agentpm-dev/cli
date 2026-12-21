# Harness protocols

The protocols on this page define the messages AgentPM exchanges with applications, providers and MCP clients. They let an application start a Harness Run and receive its result, or let Harness ask a provider to perform work.

The Node and Python SDKs send, receive and match Harness messages for your application. Use this reference when building an integration or provider, or inspecting what happens behind an SDK call.

A **Run** is one execution of an Agent Package. A **Session** keeps Harness open for successive Runs.

## Choose the boundary

Your application uses **machine control** to open a Session and start Runs. During a Run, Harness can ask that application for provider work or send it to a separate **process service**. **Direct Tool/Knowledge commands** return one result and exit. **MCP** has its own JSON-RPC transport; the standalone server below uses HTTP. Harness imports support HTTP or stdio.

| You are implementing                                  | Read first                                                                             | What crosses the boundary                                                |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| An application driving Harness                        | [Machine control](#harness-machine-protocol)                                           | Requests, responses, events and host callbacks on persistent JSONL pipes |
| A model, Hook, retrieval, Memory or approval provider | [Process services](#common-process-service-protocol)                                   | Role-specific requests and complete results on persistent JSONL pipes    |
| A command wrapper                                     | [Tool](#agentpm-run---machine) or [Knowledge query](#knowledge-query-machine-behavior) | One command invocation and one JSON result                               |
| An MCP client or server                               | [MCP](#agentpm-serve---mcp---machine)                                                  | MCP JSON-RPC, separately from stdout lifecycle events                    |

Examples use captured messages or test data labeled **fixture**. **Selected fields** means the example shows only part of a message; the tables describe the full structure. JSON boxes are expanded for readability. For newline-delimited JSON (JSONL), send each box as one JSON line. For MCP over HTTP, send each request as one HTTP body.

## Harness Machine Protocol

Here, the **host application** is the program controlling Harness. Requests travel in both directions on the same connection:

- **Application → Harness: control operations.** Your application asks Harness to initialize, start a Run, cancel it or close the Session.
- **Harness → application: host-service exchange.** Harness asks a registered callback for work such as model generation or an approval decision. Your application sends back the service result.

Initialize once, register the needed host services, then start one Run at a time.

Harness machine and process-service messages use `version: 1`; Tool results use `schema_version: 1`. Return request IDs unchanged and use them to match requests with responses, even when other messages arrive between the pair. See [Harness configuration](harness-config) for descriptors and [Harness SDK](sdk/harness) for client APIs. For complete integration examples, see [Run](../run/choose-integration) and [Custom providers](../run/providers).

`agentpm harness --machine` uses persistent stdin/stdout, one UTF-8 JSON object per newline. Flush each frame. Stdout carries protocol frames only; diagnostics belong on stderr. `--json` conflicts with `--machine`. There is no length-prefixed or HTTP framing on this channel.

| Envelope field | Type / requirement            | Meaning                                                                               |
| -------------- | ----------------------------- | ------------------------------------------------------------------------------------- |
| `protocol`     | required string               | `agentpm-harness-machine`                                                             |
| `version`      | required integer              | Exactly `1`; other versions fail validation.                                          |
| `kind`         | required string               | `request`, `response`, `event`, `error`                                               |
| `id`           | optional string               | Correlation ID; use a unique ID for requests requiring a response.                    |
| `method`       | string, required for requests | Control method, `host_service`, or event label. Responses omit it.                    |
| `payload`      | JSON, defaults null           | Method-specific request/result/event data. Machine responses use payload, not result. |
| `error`        | object on error frames        | Required string `code` and `message`; payload is null.                                |

### Control operations

Your application sends control requests to initialize a Session, start or cancel a Run, or close the Session.

In Node, `client.run(...)` sends this request. The SDK uses its ID to match the final response.

```json title="Application (SDK) → Harness: start_run request"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "request",
  "id": "sdk-6",
  "method": "start_run",
  "payload": {
    "input": "Check this local SDK host."
  }
}
```

Selected fields from the response to that request; the full `payload.report` is omitted here. Events and callbacks can arrive before this response. The matching ID tells the SDK which call has finished.

```json title="Harness → Application (SDK): start_run response, selected fields"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "response",
  "id": "sdk-6",
  "payload": {
    "status": "ended",
    "output": "[redacted]"
  }
}
```

If the selected Loop is missing, `start_run` can return this error instead of a Run result. The SDK raises `HarnessProtocolError` for the error response.

```json title="Application (SDK) → Harness: rejected start_run request"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "request",
  "id": "sdk-6",
  "method": "start_run",
  "payload": {
    "input": "Check this local SDK host."
  }
}
```

```json title="Harness → Application (SDK): start_run error response"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "error": {
    "code": "preflight_not_ready",
    "message": "preflight is not ready"
  },
  "id": "sdk-6",
  "kind": "error",
  "payload": null
}
```

All operations below are client → Harness `kind: request`. Unused payloads may be `{}`. Harness emits an initial `method: preflight` event with `{status, report}` before initialization. A Session supports successive Runs, with at most one active Run.

:::details[All control operations and errors]

| Method                  | Request payload                                                                                                  | Terminal response / error                                                                                                                                                                                                                                                                                               |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `initialize`            | No required fields                                                                                               | `{session:{protocol,version},preflight,mcp_exports,required_host_services}`. Sets initialized state. Required services are `{role,registry_id}` entries.                                                                                                                                                                |
| `register_host_service` | `role` and `registry_id` strings (`id` accepted as registry alias); live `capabilities` object, optional `ready` | `{registered:true,service:{role,registry_id},active,reason}`; invalid/unconfigured/insufficient advertisements return `host_registration_failed`. SDK-supplied Hooks and approval can be registered when not configured in the file.                                                                                    |
| `preflight`             | No required fields                                                                                               | `{report,mcp_exports}`; active Run returns `run_active`. Report is the Session plan, with refreshed export state, not a new Run.                                                                                                                                                                                        |
| `start_run`             | `input` string; CLI `--input` is fallback                                                                        | `{status,output,report}` after the Run finishes. Requires initialize, ready preflight and all required host services. Errors: `not_initialized`, `preflight_not_ready`, `host_service_not_registered`, `session_busy`, `run_failed`. Missing input is a command error; do not rely on a typed per-request error for it. |
| `cancel_run`            | No required fields                                                                                               | `{accepted:true,status:"cancelled"}` acknowledges cancellation; the Run's separate terminal response still completes. Cancellation interrupts host-service waits and is observed at engine boundaries.                                                                                                                  |
| `memory_operation`      | Required `package`, `operation` strings; optional `current_resolved_scope` map of strings, defaults `{}`         | Active Run only. Queued until an engine yield point; uses trusted resolved scope and returns the operation result. Only one operation control may be pending/in flight.                                                                                                                                                 |
| `shutdown`              | No required fields                                                                                               | `{shutdown:true}`; stops Session exports and closes the Session. While a Run is active, generic control handling returns `run_active`; cancel and await terminal completion first.                                                                                                                                      |

Idle `memory_operation` returns `memory_operation_no_active_run`. Active operation errors include `memory_operation_invalid_request`, `memory_operation_busy`, `memory_operation_cancelled`, `memory_operation_failed` and engine-specific control errors such as scope mismatch. Queuing does not bypass phase access, approval or operation eligibility.

Malformed JSON produces `malformed_json`; wrong protocol/version/kind or missing method produces `protocol_error`; unknown idle method produces `unknown_method`. Host stdin closure and host timeout fail outstanding service work. There is no whole-Run timeout property in this protocol; configured action/service timeouts and runtime ceilings bound execution.

:::

After the Run completes, `shutdown` closes the Session.

```json title="Application (SDK) → Harness: shutdown request"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "request",
  "id": "sdk-7",
  "method": "shutdown",
  "payload": {}
}
```

```json title="Harness → Application (SDK): shutdown response"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "id": "sdk-7",
  "kind": "response",
  "payload": {
    "shutdown": true
  }
}
```

### Host-service exchange

Use this when Harness needs a service supplied by your application while executing a Run. For example, Harness can ask your approval callback for a decision, then use its response to decide what happens next.

These requests use `method: host_service`. Their `payload` identifies the service role, registry ID, operation and input. Reply with a `response` carrying the result in `payload`, or an `error` carrying `code` and `message`, using the original request ID. Callback requests include the input needed for execution even when trace content is redacted. What a service says it supports is checked separately from the data it returns.

This approval request has its own ID. The application replies using that ID while its original Run request continues waiting.

```json title="Harness → Application (SDK): approval callback request"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "id": "host-approval-controller-3",
  "kind": "request",
  "method": "host_service",
  "payload": {
    "method": "request_approval",
    "payload": {
      "checkpoint": {
        "before_phase": "act",
        "id": "approve-next-action",
        "on_reject": "reason",
        "type": "approval"
      }
    },
    "registry_id": "controller",
    "role": "approval"
  }
}
```

```json title="Application (SDK) → Harness: approval callback response"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "response",
  "id": "host-approval-controller-3",
  "payload": {
    "decision": "approve"
  }
}
```

Host requests use implementation `request_timeout_ms` (default 120000 ms); approval can override it. Unrelated frames can interleave while waiting. A concurrent `start_run` receives `session_busy` without blocking the current host response. Cancellation does not promise remote rollback of already-issued work.

### Consumer SDK handling

Use the configured `client` from the [Node host guide](/docs/v0.2/run/node) or [Python host guide](/docs/v0.2/run/python), and import `HarnessProtocolError` from the same SDK. These examples use local test callbacks. The code runs in your application; the SDK handles the CLI connection.

Node:

```typescript title="Control a Harness Session"
try {
  await client.initialize();
  const preflight = await client.preflight();
  console.log(preflight.report?.status);
  const result = await client.run("Check this local SDK host.");
  const event = await client.waitForEvent(
    (event) => event.event_type === "run_completed",
  );
  console.log(result.status, event.event_type);
} catch (error) {
  if (!(error instanceof HarnessProtocolError)) throw error;
  console.error(error.code);
} finally {
  try {
    await client.shutdown();
  } finally {
    client.stop();
  }
}
```

Python:

```python title="Control a Harness Session"
try:
    client.initialize()
    preflight = client.preflight()
    print(preflight.get("report", {}).get("status"))
    result = client.run("Check this local SDK host.")
    event = client.wait_for_event(lambda event: event.get("event_type") == "run_completed")
    print(result["status"], event["event_type"])
except HarnessProtocolError as error:
    print(error.code)
finally:
    try:
        client.shutdown()
    finally:
        client.stop()
```

The JSON below shows the messages behind each SDK call. For request/response calls, the SDK returns the response's `payload`. Python uses the same operations and creates its own request IDs.

#### initialize: open the Session

`client.initialize()` sends this request and returns Session information. The response below shows selected fields; its full preflight and export details are omitted.

```json title="Application (SDK) → Harness: initialize request"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "request",
  "id": "sdk-1",
  "method": "initialize",
  "payload": {}
}
```

```json title="Harness → Application (SDK): initialize response, selected fields"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "response",
  "id": "sdk-1",
  "payload": {
    "session": {
      "protocol": "agentpm-harness-machine",
      "version": 1
    },
    "preflight": {
      "status": "ready"
    },
    "required_host_services": [
      {
        "registry_id": "session-model",
        "role": "model"
      },
      {
        "registry_id": "session-hook",
        "role": "hook"
      },
      {
        "registry_id": "controller",
        "role": "approval"
      }
    ]
  }
}
```

The SDK then sends any service registrations queued before initialization. This pair registers the local model callback:

```json title="Application (SDK) → Harness: register_host_service request"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "request",
  "id": "sdk-2",
  "method": "register_host_service",
  "payload": {
    "role": "model",
    "registry_id": "session-model",
    "capabilities": {
      "provider": "session-model",
      "semantic_actions": true,
      "structured_output": true,
      "multimodal_input": false,
      "usage_reporting": true,
      "model": "deterministic-session",
      "context_window_tokens": 8000
    },
    "hooks": [],
    "request_timeout_ms": 120000
  }
}
```

```json title="Harness → Application (SDK): host registration acknowledgment"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "id": "sdk-2",
  "kind": "response",
  "payload": {
    "active": true,
    "reason": null,
    "registered": true,
    "service": {
      "registry_id": "session-model",
      "role": "model"
    }
  }
}
```

#### preflight: read the nested report

`client.preflight()` sends a separate request. The SDK returns its response payload, including the nested `report`; the example shows selected report fields.

```json title="Application (SDK) → Harness: preflight request"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "request",
  "id": "sdk-5",
  "method": "preflight",
  "payload": {}
}
```

```json title="Harness → Application (SDK): preflight response, selected fields"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "response",
  "id": "sdk-5",
  "payload": {
    "report": {
      "status": "ready",
      "supported_standards": [
        {
          "id": "agentpm",
          "version": "1.0.0"
        }
      ],
      "harness_support": "supported",
      "local_readiness": "ready"
    }
  }
}
```

#### run: await the terminal result

`client.run(...)` sends `start_run`. Node resolves a Promise; Python blocks until the correlated response arrives. Both receive `status`, `output` and `report` from its payload. Only selected report fields are shown here.

```json title="Application (SDK) → Harness: SDK run request"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "request",
  "id": "sdk-6",
  "method": "start_run",
  "payload": {
    "input": "Check this local SDK host."
  }
}
```

```json title="Harness → Application (SDK): SDK Run result, selected fields"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "response",
  "id": "sdk-6",
  "payload": {
    "status": "ended",
    "output": "[redacted]",
    "report": {
      "session_id": "sess-18f30de7926c37a0-2",
      "run_id": "run-18f30de792908880-3",
      "terminal_status": "ended"
    }
  }
}
```

#### waitForEvent: receive the buffered event

`client.waitForEvent(...)` / `client.wait_for_event(...)` waits for an event the SDK has already received or one that arrives later. It sends **no outgoing request**. In this capture, the completion event arrived before the Run response:

```json title="Harness → Application (SDK): event received during SDK run"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "event",
  "method": "harness_event",
  "payload": {
    "event_id": "evt-sess-18f30de7926c37a0-2-42",
    "event_type": "run_completed",
    "payload": {
      "output": "[redacted]",
      "payload_type": "terminal",
      "status": "ended"
    },
    "run_id": "run-18f30de792908880-3",
    "run_sequence": 42,
    "schema_version": 1,
    "session_id": "sess-18f30de7926c37a0-2",
    "session_sequence": 42,
    "timestamp": "2026-12-20T19:46:04.504684Z"
  }
}
```

The SDK returns the message's full `payload` object. Its `event_type` identifies the event; its nested `payload` holds the event-specific data.

#### shutdown: acknowledge, then release the process

`client.shutdown()` waits for this acknowledgment before stdin closes. `client.stop()` then releases the CLI child process.

```json title="Application (SDK) → Harness: SDK shutdown request"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "request",
  "id": "sdk-7",
  "method": "shutdown",
  "payload": {}
}
```

```json title="Harness → Application (SDK): SDK shutdown acknowledgment"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "response",
  "id": "sdk-7",
  "payload": {
    "shutdown": true
  }
}
```

The SDK pairs each response with its request ID and raises `HarnessProtocolError` for an error response. Events and callbacks can arrive between them. Node also offers `onEvent` subscriptions; Python provides blocking event waits and iterators.

#### Approval callback in the application

Register this before initialization. This controlled local fixture approves its checkpoint; a real application's handler applies its own approval policy.

Node:

```typescript title="Handle an approval request"
client.onApproval((request) => {
  console.log("Approval request", request);
  return "approve";
});
```

Python:

```python title="Handle an approval request"
def approve(request):
    print("Approval request", request)
    return "approve"

client.on_approval(approve)
```

The SDK routes the approval payload to this handler. Returning `"approve"` produces `{decision: "approve"}` in the response. The SDK supplies the same message ID as the request, so your handler works with the approval data rather than constructing protocol messages.

The [approval exchange](#host-service-exchange) lets the pending phase start. Package and phase permissions still apply; the Run completes later with its own result.

### Events and terminal results

`method: harness_event` wraps the event in machine `payload`. Event schema version is 1. Events are observational; no event substitutes for a correlated control response. The channel streams lifecycle/action events, not model token deltas.

| Event field                                                         | Type / requirement                                        |
| ------------------------------------------------------------------- | --------------------------------------------------------- |
| `schema_version`                                                    | Required integer, `1`                                     |
| `event_id`, `session_id`                                            | Required opaque strings                                   |
| `session_sequence`                                                  | Required unsigned integer; orders events within a Session |
| `timestamp`                                                         | Required RFC3339 UTC timestamp                            |
| `event_type`                                                        | Required stable snake_case event name                     |
| `run_id`, `phase_execution_id`, `correlation_id`, `parent_event_id` | Optional strings                                          |
| `run_sequence`                                                      | Optional unsigned integer; per-Run ordering               |
| `payload`                                                           | Required tagged object, discriminated by `payload_type`   |

| `payload_type`          | Fields besides the discriminator                                                      |
| ----------------------- | ------------------------------------------------------------------------------------- |
| `empty`                 | None                                                                                  |
| `lifecycle`             | `message` string; optional `fields` JSON map                                          |
| `service`               | `service`, `status` strings; optional `fields` map                                    |
| `preflight`             | `status`; integer `fatal_count`, `warning_count`, `suppressed_count`, `pending_count` |
| `phase`                 | `phase_id` string; optional `outcome`, `transition_to` strings and JSON `output`      |
| `phase_output_fallback` | `phase_id`, `phase_execution_id`, `status`, `source` strings                          |
| `action`                | `action_kind`, `identity`, `status` strings; optional `fields` map                    |
| `content`               | `label` string and JSON `content`                                                     |
| `usage`                 | `run_usage`, `session_usage` objects                                                  |
| `terminal`              | `status`; optional JSON `output`                                                      |

This actual event was buffered while the Run was executing. Its envelope is `kind: event`; its nested `payload.event_type` is `run_completed`. The SDK returns the inner event object from its event-wait API.

```json title="Harness → Application (SDK): run_completed event"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "event",
  "method": "harness_event",
  "payload": {
    "event_id": "evt-sess-18f30d36d92cf870-2-42",
    "event_type": "run_completed",
    "payload": {
      "output": "[redacted]",
      "payload_type": "terminal",
      "status": "ended"
    },
    "run_id": "run-18f30d36d9497180-3",
    "run_sequence": 42,
    "schema_version": 1,
    "session_id": "sess-18f30d36d92cf870-2",
    "session_sequence": 42,
    "timestamp": "2026-12-20T19:33:25.480162Z"
  }
}
```

An event reports what happened. The correlated Run response completes the waiting call.

Terminal status is `ended`, `handed_off`, `aborted`, `failed`, `cancelled`, `limit_reached` or `approval_required`. Output is JSON or null; it is distinct from assistant transcript content. The terminal report includes schema version, Session/Run IDs, package identities, runtime selection/source, phase/action summaries, scopes, usage, diagnostics and persistence/MCP state. See [Understand Runs](../run/understand-runs) for reports and [Harness SDK](sdk/harness) for result types.

Usage includes model/action/Tool/retry/Knowledge/Memory/embedding counts, optional duration, token counts and cost. Unknown token/cost observations remain `null`. The configured content policy (`none`, `redacted` or `full`) also applies to machine results and events when saving trace files is disabled.

### Event names

The version-1 event vocabulary is listed below. Emission depends on work performed; clients should not require every event on every Run.

:::details[Complete version-1 event names]

| Family       | Event types                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| session      | `session_starting`, `session_started`, `session_usage_updated`, `session_stopping`, `session_stopped`                                                                                                                                                                                                                                                                                                                                                                                                                                |
| service      | `service_starting`, `service_handshaking`, `service_ready`, `service_unhealthy`, `service_restarting`, `service_failed`, `service_stopped`                                                                                                                                                                                                                                                                                                                                                                                           |
| preflight    | `preflight_completed`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| run          | `run_started`, `run_completed`, `run_failed`, `run_cancelled`, `run_limit_reached`, `run_approval_required`                                                                                                                                                                                                                                                                                                                                                                                                                          |
| consumer     | `consumer_context_loaded`, `consumer_context_unavailable`                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| phase        | `phase_enter_requested`, `phase_started`, `phase_result_ready`, `phase_output_fallback`, `phase_failed`                                                                                                                                                                                                                                                                                                                                                                                                                              |
| effective    | `effective_phase_computed`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| prompt       | `prompt_prepared`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| model        | `model_runtime_request_prepared`, `model_request_started`, `model_request_completed`, `model_request_failed`, `model_repair_requested`                                                                                                                                                                                                                                                                                                                                                                                               |
| semantic     | `semantic_action_proposed`, `semantic_action_rejected`, `semantic_action_completed`                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| outcome      | `outcome_proposed`, `outcome_selected`, `outcome_invalid`                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| transition   | `transition_selected`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| loop         | `loop_limit_reached`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| tool         | `tool_candidates_computed`, `tool_invoked`, `tool_retrying`, `tool_completed`, `tool_failed`                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| skill        | `skill_activated`, `skill_resource_requested`, `skill_resource_loaded`, `skill_resource_failed`                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| knowledge    | `knowledge_surface_ready`, `knowledge_surface_unavailable`, `knowledge_request_started`, `knowledge_retrieved`, `knowledge_failed`                                                                                                                                                                                                                                                                                                                                                                                                   |
| embedding    | `embedding_request_started`, `embedding_request_completed`, `embedding_request_failed`                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| memory       | `memory_surface_ready`, `memory_surface_unavailable`, `memory_read_started`, `memory_read_completed`, `memory_read_failed`, `memory_write_started`, `memory_write_completed`, `memory_write_failed`, `memory_write_review_started`, `memory_write_review_completed`, `memory_write_review_skipped`, `memory_write_review_failed`, `memory_trigger_evaluated`, `memory_operation_eligible`, `memory_operation_started`, `memory_operation_source`, `memory_operation_output`, `memory_operation_completed`, `memory_operation_failed` |
| hook         | `hook_started`, `hook_completed`, `hook_rejected`, `hook_failed`                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| approval     | `approval_requested`, `approval_approved`, `approval_denied`, `approval_failed`                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| mcp          | `mcp_surface_starting`, `mcp_surface_ready`, `mcp_surface_failed`, `mcp_surface_stopped`, `mcp_import_connected`, `mcp_import_failed`, `mcp_tool_invoked`, `mcp_tool_completed`, `mcp_tool_failed`                                                                                                                                                                                                                                                                                                                                   |
| cancellation | `cancellation_requested`, `cancellation_completed`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

:::

## Common Process-Service Protocol

A process service supplies provider work from a separate program. Harness starts that program and exchanges provider requests and results through its stdin/stdout.

A configured process is persistent, using newline-delimited UTF-8 JSON over stdin/stdout. Its human diagnostics go to stderr. This channel uses `agentpm-service`, version `1`; it is distinct from both machine control and MCP. The engine calls one role-specific method and expects a complete result, not token streaming.

| Envelope field        | Type / requirement                                | Meaning                                                                      |
| --------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------- |
| `protocol`, `version` | Required string/integer                           | `agentpm-service`, `1`                                                       |
| `kind`                | Required string                                   | `initialize`, `initialized`, `request`, `response`, `event`, `error`         |
| `id`                  | Optional string in type; required for correlation | Echo the request ID on its response.                                         |
| `service`             | Required string                                   | `model`, `embedding`, `hook`, `knowledge`, `memory`, `approval`              |
| `method`              | String on requests                                | `initialize` or role method                                                  |
| `payload`             | JSON, defaults null                               | Request data; also accepted as fallback response data when result is absent. |
| `result`              | JSON on success                                   | Typed role result.                                                           |
| `error`               | Object on `kind: error`                           | `code`, `message` strings; `retryable` boolean defaults false.               |

Harness first sends `kind: initialize`, `method: initialize`, payload `{role,registry_id,protocol_version:1,...roleData}`. Success is `kind: initialized` (the reader also accepts `response`). Model roleData includes model ID; Hook data includes requested Hook names; Knowledge/Memory data includes installed package realization requirements. Consumers check live readiness and role-specific capabilities. These checks are role-specific, not a universal requirement that every response echo a role field.

Here Harness starts a local model service and receives its capability advertisement. These are complete captured frames.

```json title="Harness → model provider process: initialize request"
{
  "protocol": "agentpm-service",
  "version": 1,
  "kind": "initialize",
  "id": "model-fixture-1",
  "service": "model",
  "method": "initialize",
  "payload": {
    "model": "local",
    "protocol_version": 1,
    "registry_id": "fixture",
    "role": "model"
  }
}
```

```json title="Model provider process → Harness: initialized response"
{
  "protocol": "agentpm-service",
  "version": 1,
  "kind": "initialized",
  "id": "model-fixture-1",
  "service": "model",
  "result": {
    "ready": true,
    "capabilities": {
      "semantic_actions": true,
      "structured_output": true,
      "usage_reporting": true
    }
  }
}
```

:::details[Process-service validation, timeouts and restarts]

Harness validates `protocol` and `version`, then looks for the request's ID, skipping messages with other IDs. The reply must be `initialized`, `response` or a typed `error`. A matching-ID `event` fails the request instead of reporting progress; this service protocol requires a complete reply rather than streamed results.

Startup timeout defaults to 15000 ms and request timeout to 120000 ms. Failed requests mark service unhealthy and may restart it within the cumulative restart budget (default one attempt, 250 ms backoff). Restart reinitializes the child; it does not replay the failed request. Dropping the service kills and waits for its child. No `shutdown` service method is required.

:::

### Model generation

The request describes the current phase and the work the model should perform. `effective_phase` contains the resolved capabilities and rules for that phase.

`model.generate` request payload is `{selection,request}`. Selection has `provider`, `model` strings and provider JSON `options`. The canonical request has required `runtime`, `prompt`, `run_id`, `phase_execution_id`, `phase_id`, `phase_objective`, `run_input`, `prior_phase_results`, `transcript`, `effective_phase`; nullable `model` and `repair_feedback`; `ordered_turns` defaults to `[]`. Runtime and effective phase encode the resolved authorized package context; preserve their canonical action identities instead of inventing provider tool names.

The result is `ModelTurn`: required `actions` array and optional `assistant_content` (string or null); optional/default `usage`, `finish_reason` (string/null), `provider_metadata` map. Each action is a typed semantic proposal, not arbitrary executable code. Initialization advertises boolean `semantic_actions`, `structured_output`, `multimodal_input`, `usage_reporting`, and optional positive `context_window_tokens`; identity mismatches and inadequate model capabilities fail readiness. See [semantic action proposals](#semantic-action-proposals) for action fields, the pinned [model request types](https://github.com/agentpm-dev/cli/blob/v0.1.48/crates/agentpm-cli/src/harness_runtime/model.rs) for nested runtime/prompt/turn shapes, and [Harness SDK](sdk/harness) for callbacks.

Selected fields from a `generate` request. The complete request also includes `runtime`, `prompt` and `effective_phase`, described above.

```json title="Harness → model provider process: generate request, selected fields"
{
  "protocol": "agentpm-service",
  "version": 1,
  "kind": "request",
  "id": "model-fixture-2",
  "service": "model",
  "method": "generate",
  "payload": {
    "selection": {
      "model": "local",
      "options": null,
      "provider": "fixture"
    },
    "request": {
      "phase_id": "execute",
      "run_input": "hello"
    }
  }
}
```

The local provider completes the phase with structured output. Harness decodes the action proposal, validates the completion, and follows the Loop transition.

```json title="Model provider process → Harness: generate response"
{
  "protocol": "agentpm-service",
  "version": 1,
  "kind": "response",
  "id": "model-fixture-2",
  "service": "model",
  "result": {
    "actions": [
      {
        "id": "finish",
        "action": {
          "type": "phase_completion",
          "outcome": "complete",
          "output": {
            "message": "hello"
          }
        }
      }
    ]
  }
}
```

### Semantic action proposals

Action proposals tell Harness what the model wants to do next, such as calling a Tool or completing a phase.

Each `actions` element requires a string `id` and an `action` object whose `type` selects one of the formats below. Optional `provider_call_id` and `provider_alias` are strings; optional `provider_arguments` is JSON. These link a provider's calls to Harness action identities. Missing `action` or `id`, or an unknown action type, makes the model response invalid.

:::details[All semantic action fields]

| `action.type`                 | Required fields                                                                            | Optional/default fields                                                                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `agent_pm_tool`               | `tool` string, JSON `arguments`                                                            | None                                                                                                                                      |
| `external_mcp_tool`           | `server`, `tool` strings, JSON `arguments`                                                 | None                                                                                                                                      |
| `skill_resource_read`         | `skill`, `resource` strings                                                                | None                                                                                                                                      |
| `knowledge_request`           | `package` string                                                                           | `mode` context_document/vector_query; `document`, `query` strings; integer `top_k`; numeric `score_threshold`; boolean `return_citations` |
| `memory_read`                 | `package`, `space` strings; `mode` key/filter/chronological/full_text/semantic             | `record_id`, `record_type`, `query` strings; integer `limit`; JSON map `filter` defaults `{}`                                             |
| `memory_write`                | `package`, `space`, `record_type` strings; `operation` create/upsert/update/delete/archive | `record_id` string; JSON `content`                                                                                                        |
| `phase_completion`            | Type discriminator only                                                                    | `outcome` string/null and JSON `output` are optional                                                                                      |
| `persistence_review_complete` | Type discriminator only                                                                    | None                                                                                                                                      |

:::

Use `agent_pm_tool` as the Tool action's `type`. Harness checks every proposed action against the capabilities and rules of the current phase.

The [complete captured model response](#model-generation) shows `phase_completion` with output `{"message":"hello"}` and no `assistant_content`. That action completes the phase; the Loop decides the next transition.

### Hooks

A Hook lets your application inspect an operation at a defined point in a Run. It returns `continue` (optionally with a permitted patch) or `reject`.

For the model-request Hook, the inner `input` contains the phase and model. Selected fields from the captured callback payload:

```json title="Harness → Application (SDK): Hook input payload, selected fields"
{
  "hook": "before_model_request",
  "input": {
    "phase": {
      "completion": {
        "authored_outcomes": [
          {
            "description": "The next step is clear enough to move into execution.",
            "id": "act"
          },
          {
            "description": "The loop should continue reasoning because the next action plan is not yet strong enough.",
            "id": "reason-more"
          },
          {
            "description": "The work should hand off because the current runtime lacks authority, context, or the right surface to continue.",
            "id": "handoff"
          }
        ],
        "explicit_outcomes": ["act", "reason-more", "handoff"],
        "implicit_complete": false,
        "phase_id": "reason"
      },
      "phase_id": "reason",
      "phase_objective": "Assess the current context, form the next action plan, and decide whether to proceed into execution, continue reasoning, or hand off."
    },
    "model": {
      "model": "deterministic-session",
      "options": null,
      "provider": "session-model"
    }
  }
}
```

The service method is the Hook name, not a generic `invoke`. Payload is `{hook:<name>,input:<typed input>}`. Result requires `decision: "continue"` with optional typed `patch` (defaults `{}`), or `decision: "reject"` with optional string `reason`. Unknown decisions and patch fields fail decoding. A policy rejection is distinct from an implementation failure governed by `failure_policy`.

:::details[All Hook inputs and allowed patches]

| Method                      | Input fields                                                                                                                                                                       | Allowed patch fields                                                                                |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `before_model_request`      | `run_id`, `phase_execution_id`, `phase`, `sections`; optional `model`, `repair_feedback`                                                                                           | `context_sections` array of `{title,content}` strings; `provider_options` JSON map                  |
| `before_tool_selection`     | `phase`, `candidates` array of `{canonical_id,description,source}` strings                                                                                                         | `candidate_ids` string array; may reorder/remove existing candidates only                           |
| `before_tool_call`          | `phase_id`, `tool` strings; JSON `arguments`                                                                                                                                       | JSON `arguments`                                                                                    |
| `before_knowledge_request`  | `phase_id` string, `request` Knowledge request                                                                                                                                     | `document`, `query` strings; integer `top_k`; number `score_threshold`; boolean `return_citations`  |
| `after_knowledge_retrieval` | `phase_id`, Knowledge `result`                                                                                                                                                     | string `content`; `results` array of `{chunk_id,source_id,text?}`; identity/score cannot be changed |
| `before_memory_read`        | `phase_id`, `package`, `space` strings; JSON `scope`; `retrieval_modes` string array; optional `record_id`, `record_type`, `query`, `mode` strings, JSON `filter`, integer `limit` | `query`, `mode` strings, JSON `filter`, integer `limit` within authorization                        |
| `before_memory_write`       | `phase_id`, `package`, `space`, `operation`, `record_type` strings; optional `record_id`; JSON `scope`, `content`                                                                  | JSON `content`                                                                                      |
| `before_memory_operation`   | `phase_id`, `package`, `operation` strings; JSON `scope`, `source_summary`                                                                                                         | string `model_guidance`                                                                             |

:::

Hook `phase` is `{phase_id,phase_objective,completion}`; model sections are `{number,title,content,mutable}`. Patches add bounded context/options or narrow existing capabilities; they cannot mutate immutable system/package instructions or trusted scope identity.

Selected fields identify the actual Hook callback; its full `input` is omitted here. A process-backed Hook uses the same inner Hook payload with the Hook name as its service method.

```json title="Harness → Application (SDK): Hook request, selected fields"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "request",
  "id": "host-hook-session-hook-1",
  "method": "host_service",
  "payload": {
    "role": "hook",
    "registry_id": "session-hook",
    "method": "before_model_request",
    "payload": {
      "hook": "before_model_request"
    }
  }
}
```

This local host responds to the same callback ID. Harness applies the returned patch before making the model request.

```json title="Application (SDK) → Harness: Hook response"
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "response",
  "id": "host-hook-session-hook-1",
  "payload": {
    "decision": "continue"
  }
}
```

### Approval

The SDK passes this inner request payload to the approval callback; these boxes show payloads, not complete wire frames:

```json title="Harness → Application (SDK): approval callback input payload"
{
  "checkpoint": {
    "before_phase": "act",
    "id": "approve-next-action",
    "on_reject": "reason",
    "type": "approval"
  }
}
```

Returning `"approve"` produces this inner response payload; the SDK supplies the outer correlation ID:

```json title="Application (SDK) → Harness: approval response payload"
{
  "decision": "approve"
}
```

`approval.request_approval` receives `{checkpoint}` with installed Loop checkpoint fields (`id`, `type`, `before_phase`, `on_reject` strings). Initialization accepts `request_approval` or its alias `approval` (canonical key wins); an omitted or null capability advertisement defaults to approval enabled and cancellation disabled. Explicit false approval support fails validation. Optional cancellation capability does not imply rollback. Result `decision` accepts `approve`/`approved`, `deny`/`denied`, or `pending` (also the default when absent). Unknown decision values fail decoding; failures arise from transport or decoding rather than a `failure` wire decision. The controller timeout is selected by [approval configuration](harness-config#approvals).

### Memory runtime

Memory methods use installed package and Blueprint identities, trusted resolved scopes and RFC3339 `now`. They are not SQL/database provisioning APIs. The common payload is `{request:<typed request>}` except the additional state in `store_operation_state`.

:::details[All Memory runtime methods]

| Method                  | Request fields                                                                                                                                                          | Result fields                                                                                                  |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `read`                  | `package`, `package_version`, `space`, `scope`, retrieval `mode`, `now`; optional `record_id`, `record_type`, `query`, integer `limit`; JSON-map `filter` defaults `{}` | `ok`, package/version/space/mode; `records` defaults `[]`; optional `count`, embedding/vector metrics, `error` |
| `write`                 | package/version/space, `space_model`, `record_type`, `schema_version`, `scope`, `operation`, `provenance`, `now`; optional `record_id`, JSON `content`                  | `ok`, package/version/space/operation; optional `record_id`, `record`, `error`                                 |
| `count`                 | package/version/space/scope/now; optional record_type                                                                                                                   | `ok`, package/version/space, integer `count`, optional error                                                   |
| `load_operation_state`  | package/version/operation/scope/now                                                                                                                                     | `ok`, package/version/operation; optional `state`, error                                                       |
| `store_operation_state` | `{request:{package,package_version,operation,scope,now},state:<operation-state>}`                                                                                       | `ok`, package/version/operation; optional error                                                                |
| `commit_lifecycle`      | package/version/operation/now; optional `trigger_precondition`; `expected_sources`, `output_writes`, `source_mutations` arrays; `operation_state`                       | `ok`, package/version/operation; `output_record_ids`, `source_record_ids` default `[]`; optional error         |

:::

Package/version fields are strings, `scope` is a map of strings, and write `operation` is `create`, `upsert`, `update`, `delete` or `archive`. Result errors have string `code`/`message`; mismatched identity, mode/operation or malformed records are rejected. Initialization advertises support for the requested Blueprint space models, retrieval modes and lifecycle capabilities. Atomic lifecycle commit is a capability requirement, not inferred from supporting individual writes. See [Memory contracts](memory-contracts) for stored record, operation-state and batch formats.

For example, a `read` action waits for matching package/version/space/mode and returns `records`; `count` returns a count instead. A lifecycle commit returns record IDs only after the provider has applied the requested batch. Use the method table to choose the payload before implementing the callback; individual `write` support does not establish atomic `commit_lifecycle` support.

## Knowledge runtime and embedding services

`knowledge.retrieve` takes the following request directly as payload (no `request` wrapper). For an external mapping, the provider must report support for the exact installed package, version and corpus. If it cannot, that mapping stays unavailable; Harness does not switch it to local retrieval.

| Request field        | Type / requirement                                 |
| -------------------- | -------------------------------------------------- |
| `package`, `version` | Required strings                                   |
| `mode`               | Required `context_document` or `vector_query`      |
| `document`           | Optional string; selects document for context mode |
| `query`              | Optional string; query text for vector mode        |
| `top_k`              | Optional positive integer                          |
| `score_threshold`    | Optional number                                    |
| `return_citations`   | Optional boolean                                   |

Result requires `ok` boolean and matching `package`, `version`, `mode`. Optional `document`, `query`, `content` are strings. `results` and `citations` default to empty arrays. `error`, when present, has `code`, `message`, optional/default-false `retryable`.

Retrieval results contain required integer `rank`, numeric `score`, string `chunk_id`/`source_id`; optional strings `source_title`, `source_uri`, `text` and JSON `chunk_metadata`/`source_metadata`. Citations contain required string `chunk_id`, `source_id`; optional string `title`, `uri`.

`embedding.embed` receives required strings `provider`, `model`, `text`, positive integer `dimensions`, boolean `normalized`. Result is a finite numeric vector array or object with `vector`/`values`; length must match dimensions and normalized spaces require valid normalization. The embedding service parser validates vector values, length and unit norm (tolerance 0.01); response identity metadata is not checked here. Identity matching occurs against the initialization advertisement. Initialization advertises `embedding_spaces` (also accepts `spaces`, or nested capabilities.embedding_spaces) with matching provider/model/dimensions/normalized identities. A registered embedder does not automatically match every model.

Example Knowledge request payload (fixture):

```json title="Harness → Knowledge runtime: request payload fixture"
{
  "package": "@zack/docs",
  "version": "1.2.3",
  "mode": "vector_query",
  "query": "How does Harness route Knowledge?",
  "top_k": 3,
  "score_threshold": 0.72,
  "return_citations": true
}
```

Selected fields from the matching fixture result: the query becomes ranked, identified content. Citation and metadata fields remain defined above.

```json title="Knowledge runtime → Harness: selected result payload fixture"
{
  "ok": true,
  "package": "@zack/docs",
  "version": "1.2.3",
  "mode": "vector_query",
  "results": [
    {
      "rank": 1,
      "score": 0.93125,
      "chunk_id": "chunk_001",
      "source_id": "source_guide",
      "text": "Harness routes Knowledge through KnowledgeRuntime."
    }
  ]
}
```

The `embedding.embed` provider receives text and its embedding identity (fixture). The [Knowledge CLI adapter](#knowledge-query-machine-behavior) uses a separate format.

```json title="Harness → embedding runtime: request payload fixture"
{
  "provider": "bring-your-own",
  "model": "docs-embedding-v1",
  "dimensions": 3,
  "normalized": true,
  "text": "How does Harness route Knowledge?"
}
```

The vector has the requested three dimensions and unit norm. A wrong length or invalid normalization fails the runtime parser.

```json title="Embedding runtime → Harness: result payload fixture"
{
  "vector": [1.0, 0.0, 0.0]
}
```

## agentpm run --machine

Tool machine mode emits one JSON result and exits. It is not a persistent service protocol. Input is normal JSON through `--input`, `--input-file` or stdin; the installed Tool's declared runner, input/output schemas, timeout, environment projection and process lifecycle still apply.

| Result  | Required fields                                                                                              |
| ------- | ------------------------------------------------------------------------------------------------------------ |
| Success | `schema_version:1`, `status:"success"`, `tool:{package,version}` strings, JSON `output`                      |
| Error   | `schema_version:1`, `status:"error"`, `error:{category,message}` strings; nonzero exit and stderr diagnostic |

Runner categories include `resolution`, `runtime`, `schema`, `timeout`, `output_limit`, `malformed_output`, `subprocess_failure`, `other`. Parser failures before entering command execution use the CLI's usage error path rather than this envelope. See [Run CLI](cli/run) for exact invocation and [Tool execution](tool-execution) for process constraints.

Actual stdout from `agentpm run @fixture/echo --machine --input '{"message":"hello"}'` in a local fixture workspace. The fixture Tool echoes the message; no Registry lookup or model request is involved.

```json title="CLI → caller: successful Tool stdout result"
{
  "output": {
    "message": "hello"
  },
  "schema_version": 1,
  "status": "success",
  "tool": {
    "package": "@fixture/echo",
    "version": "1.0.0"
  }
}
```

### SDK Tool requests

The SDKs use the internal `--sdk-request` transport with `--machine` and the selected invocation timeout. Stdin contains one JSON document with these fields; stdout uses the same result envelope shown above.

| Field            | Type           | Contract                                                           |
| ---------------- | -------------- | ------------------------------------------------------------------ |
| `schema_version` | integer        | Required; exactly `1`.                                             |
| `input`          | JSON           | Required; the Tool's input value.                                  |
| `environment`    | map of strings | Required; environment values prepared by the SDK.                  |
| `tool_directory` | string         | Required; absolute directory of the exact selected installed Tool. |

Unknown fields, unsupported request versions and non-absolute Tool directories are rejected. This transport conflicts with `--input` and `--input-file`; installed-target, runtime and schema checks still apply. It is SDK transport, not a separate public Tool execution command.

Invoking the same Tool with `{}` fails its required `message` input before execution. This is a machine result envelope with nonzero process exit, not a Harness machine `kind: error` frame.

```json title="CLI → caller: Tool schema-error stdout result"
{
  "error": {
    "category": "schema",
    "message": "tool input failed schema validation for @fixture/echo:\n- \"message\" is a required property at instance  vs schema /required"
  },
  "schema_version": 1,
  "status": "error"
}
```

Actual stdin from the local fixture's `--sdk-request` invocation. The SDK selects an absolute installed directory and an exact package version; the CLI returned the same successful Tool output above. The temporary path identifies this capture, not a path to copy into another workspace.

```json title="Caller (SDK) → CLI: exact Tool stdin request"
{
  "schema_version": 1,
  "input": {
    "message": "hello"
  },
  "environment": {},
  "tool_directory": "/var/folders/rk/2xd4x19d0z59ly99hyx9s5lw0000gn/T/protocol-tool-w3l_7zb6/.agentpm/tools/fixture/echo/1.0.0"
}
```

## Knowledge Query Machine Behavior

`agentpm knowledge query ... --json` is a one-shot query command, not `agentpm-service`. It validates the built vector artifact and default `agentpm-local` exact index, including embedding metadata, paths and corpus/chunks/sources/vectors hashes. Stale or unsupported metadata fails with rebuild guidance. No automatic provider embedding occurs merely because query text was supplied.

The query vector comes from `--vector-json <file|->` or an explicit `--embedding-command` plus query text. The adapter is a one-shot executable, parsed into literal arguments (not a shell pipeline), run from the package directory. Stdin is one JSON document followed by EOF:

```json title="Knowledge query CLI → embedding adapter: request payload shape"
{
  "text": "hello",
  "embedding": {
    "provider": "custom",
    "model": "two-d",
    "dimensions": 2,
    "metric": "cosine",
    "normalized": true
  }
}
```

Stdout must be one complete JSON vector array or object with `vector`/`values`; optional `provider`, `model`, `dimensions` may be top-level or nested under `embedding`. Top-level metadata wins. Numeric finite values, length and provided identity metadata are validated. Nonzero exit, malformed JSON, mismatch, output overflow and timeout fail; stderr is diagnostic, not a response.

The adapter timeout is 10000 ms; stdout limit is 1 MiB and stderr limit 64 KiB. Timeout/overflow terminates the child process group on Unix. This adapter has no service initialization, registry ID, event stream or restart contract.

JSON query results include `target`, `name`, `version`, `mode`, `query` metadata (`algorithm`, `metric`, `normalized`, `include_text`, `include_metadata`), and `results`. Rows contain zero-based corpus `row`, `score`, `chunk_id`, `source_id`, nullable `source_title`, `source_uri`, `text`, `chunk_metadata`, `source_metadata`. Top-k and threshold control selection rather than appearing as response fields. Text and metadata are opt-in with `--include-text` / `--include-metadata`. Ranking and result count follow top-k/threshold settings. See [Knowledge CLI](cli/knowledge) and [Knowledge formats](knowledge-formats).

Selected output from a local vector query using an explicit embedding adapter. Only the first returned row is shown. The response records corpus `row: 0`, not a one-based retrieval `rank`. Here `text` is null because this command did not request `--include-text`.

```json title="Knowledge query CLI → caller: selected stdout result"
{
  "target": ".",
  "name": "pilot-vector",
  "version": "0.1.0",
  "mode": "vector",
  "query": {
    "algorithm": "exact",
    "include_metadata": false,
    "include_text": false,
    "metric": "cosine",
    "normalized": true
  },
  "results": [
    {
      "chunk_id": "alpha",
      "chunk_metadata": null,
      "row": 0,
      "score": 1.0,
      "source_id": "source",
      "source_metadata": null,
      "source_title": "Fixture source",
      "source_uri": "https://example.test/source",
      "text": null
    }
  ]
}
```

## agentpm serve --mcp --machine

There are two channels: stdout emits lifecycle JSONL; HTTP serves MCP JSON-RPC. Machine stdout is not an MCP request endpoint. The server supports POST `/mcp` and POST `/`; GET `/` returns a human label. HTTP JSON responses use JSON-RPC 2.0 with the original request ID; the server advertises MCP version `2025-03-26`.

| MCP method                  | Request params                                         | Response                                                                                                           |
| --------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `initialize`                | Object                                                 | `protocolVersion`, `capabilities:{tools:{listChanged:false}}`, `serverInfo:{name:"agentpm",version:<CLI version>}` |
| `notifications/initialized` | Object or omitted                                      | HTTP 204, no response body                                                                                         |
| `tools/list`                | Object or omitted                                      | `{tools:[{name,description,inputSchema,...}]}`; names come from discovery, not assumed package basenames           |
| `tools/call`                | Required string `name`; JSON `arguments` defaults `{}` | `content:[{type:"text",text:<serialized Tool output>}]`, `isError:false`                                           |

Actual released-CLI HTTP exchange: the client asks for `2025-06-18`; the server result advertises its fixed `2025-03-26`. Both frames carry HTTP request ID `1`. The advertisement, not the client parameter, identifies this server response.

```json title="MCP client → AgentPM MCP server: HTTP initialize request"
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "initialize",
  "params": {
    "protocolVersion": "2025-06-18",
    "clientInfo": {
      "name": "docs-capture",
      "version": "1"
    },
    "capabilities": {}
  }
}
```

```json title="AgentPM MCP server → MCP client: HTTP initialize response"
{
  "id": 1,
  "jsonrpc": "2.0",
  "result": {
    "capabilities": {
      "tools": {
        "listChanged": false
      }
    },
    "protocolVersion": "2025-03-26",
    "serverInfo": {
      "name": "agentpm",
      "version": "0.1.48"
    }
  }
}
```

JSON-RPC errors include `-32600` invalid request/version, `-32601` unsupported method, `-32602` invalid params/unknown tool, and runner-derived/internal failures. JSON-RPC application errors are returned in HTTP 200 bodies; malformed HTTP JSON can fail at HTTP extraction. This implementation does not expose resources/prompts, subscriptions, token streaming or SSE responses.

The successful Tool-call result also includes `structuredContent` with the JSON Tool output, alongside its text serialization.

### MCP machine events

Each stdout frame has required `schema_version:1`, `protocol:"agentpm-mcp-machine"`, `version:1`, `event` string, RFC3339 `timestamp`, and `fields` object.

| Event                                      | Fields                                           |
| ------------------------------------------ | ------------------------------------------------ |
| `starting`                                 | `host`, `port`, `tools`                          |
| `ready`                                    | Bound `host`, `port`, `endpoint`, `tools`        |
| `tool_call_started`, `tool_call_completed` | `call_id`, `mcp_name`, `identity`                |
| `tool_call_failed`                         | Same identity fields plus `error:{code,message}` |
| `stopped`                                  | `reason:"server_stopped"`                        |
| `error`                                    | `stage`, `message` for startup/server failures   |

`tools` entries are `{mcp_name,identity,version}` strings. Wait for `ready` before using the endpoint; startup can fail after `starting`. `call_id` correlates machine call events independently of HTTP request IDs.

While HTTP handles JSON-RPC, the server process emits this complete lifecycle frame on stdout. Read its endpoint before sending HTTP requests. Its protocol and event fields differ from both HTTP JSON-RPC and Harness machine envelopes.

```json title="AgentPM CLI → launcher: MCP ready stdout event"
{
  "protocol": "agentpm-mcp-machine",
  "version": 1,
  "event": "ready",
  "fields": {
    "endpoint": "http://127.0.0.1:59867/mcp",
    "host": "127.0.0.1",
    "port": 59867,
    "tools": [
      {
        "identity": "@zack/github-issues",
        "mcp_name": "zack__github_issues",
        "version": "0.1.2"
      }
    ]
  },
  "schema_version": 1,
  "timestamp": "2026-12-20T19:39:13.214345Z"
}
```

### Harness MCP imports and exports

Imports call `initialize`, `tools/list`, `tools/call` directly over MCP HTTP JSON or stdio JSON lines. HTTP request timeout is 120000 ms; stdio uses configured startup/request timeouts and restart policy. Current import initialization sends empty params. Do not assume a full general-purpose MCP session negotiation, notification multiplexing or SSE consumer. A failed stdio call may restart/reinitialize the child for subsequent work, but does not replay the failed call.

Import scope and Tool allowlists restrict phase-visible actions. Agent-authored exports are Session-owned: TUI/machine Sessions keep them while open; headless keeps them only for one invocation. Calls overlapping a Run are separate Session activity, and final reports retain export state/activity. This lifecycle does not turn every exported call into an action in the active Run. See [MCP guide](../run/mcp).

The advertised version comes from the server's `initialize` result. A client's requested `protocolVersion` does not change this CLI version's fixed advertisement. See the [pinned server source](https://github.com/agentpm-dev/cli/blob/v0.1.48/crates/agentpm-cli/src/commands/serve.rs).

The capture discovered the server's Tool names with `tools/list`, then deliberately called `missing-tool`. This HTTP 200 response carries a JSON-RPC `-32602` application error. It did not execute a Tool or contact a remote API.

```json title="MCP client → AgentPM MCP server: HTTP tools/call request"
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "missing-tool",
    "arguments": {}
  }
}
```

```json title="AgentPM MCP server → MCP client: HTTP error response"
{
  "error": {
    "code": -32602,
    "message": "unknown MCP tool: missing-tool"
  },
  "id": 3,
  "jsonrpc": "2.0"
}
```

## Protocol Stability Rules

Check protocol versions, preserve request IDs, advertise supported capabilities and return structured errors. Read secrets from configured environment/header sources rather than including them in initialization metadata. Preserve the distinction between schema/transport success, provider readiness and successful execution. A process/host mapping never silently falls back to another backend. For compatibility, follow [version-pinned CLI sources](https://github.com/agentpm-dev/cli/tree/v0.1.48/crates/agentpm-cli/src) and validate both the enclosing protocol and the role payload.

**Tested with:** CLI **0.1.48**.
