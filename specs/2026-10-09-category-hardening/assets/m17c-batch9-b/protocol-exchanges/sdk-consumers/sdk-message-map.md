# Captured SDK message map

All blocks below are actual wire frames. Captured IDs and selected values are unchanged; large response payloads are explicitly marked as selected fields. SDK-delivered values are described separately and retain the indicated payload nesting. Complete source and omitted-field pointers are in `sdk-message-map.json`.

## initialize.request

**Application SDK → Harness CLI — request** (complete frame).

```json
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "request",
  "id": "sdk-1",
  "method": "initialize",
  "payload": {}
}
```

Source: `authored-node-sdk-to-cli.jsonl:1`; capture sequence 1.

## initialize.response

**Harness CLI → Application SDK — response** (selected fields).

```json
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

SDK delivery: **SDK return object — selected outer-payload fields; not a wire envelope** from `/payload`.

Source: `authored-node-cli-to-sdk.jsonl:2`; capture sequence 3.

## preflight.request

**Application SDK → Harness CLI — request** (complete frame).

```json
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "request",
  "id": "sdk-5",
  "method": "preflight",
  "payload": {}
}
```

Source: `authored-node-sdk-to-cli.jsonl:5`; capture sequence 10.

## preflight.response

**Harness CLI → Application SDK — response** (selected fields).

```json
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

SDK delivery: **SDK return object — selected outer-payload fields, including nested report** from `/payload`.

Source: `authored-node-cli-to-sdk.jsonl:6`; capture sequence 11.

## start_run.request

**Application SDK → Harness CLI — request** (complete frame).

```json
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

Source: `authored-node-sdk-to-cli.jsonl:6`; capture sequence 12.

## start_run.response

**Harness CLI → Application SDK — response** (selected fields).

```json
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

SDK delivery: **SDK Run result — selected outer-payload fields; not a wire envelope** from `/payload`.

Source: `authored-node-cli-to-sdk.jsonl:57`; capture sequence 70.

## run_completed.event

**Harness CLI → Application SDK — event** (complete frame).

```json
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

SDK delivery: **SDK event value — the complete outer payload; its nested payload remains tagged event data** from `/payload`.

Source: `authored-node-cli-to-sdk.jsonl:55`; capture sequence 68.

## shutdown.request

**Application SDK → Harness CLI — request** (complete frame).

```json
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "request",
  "id": "sdk-7",
  "method": "shutdown",
  "payload": {}
}
```

Source: `authored-node-sdk-to-cli.jsonl:14`; capture sequence 71.

## shutdown.response

**Harness CLI → Application SDK — response** (complete frame).

```json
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

SDK delivery: **SDK return object — outer payload** from `/payload`.

Source: `authored-node-cli-to-sdk.jsonl:58`; capture sequence 72.

## approval.request

**Harness CLI → Application SDK — request** (complete frame).

```json
{
  "protocol": "agentpm-harness-machine",
  "version": 1,
  "kind": "request",
  "id": "host-approval-controller-3",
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

SDK delivery: **SDK callback input — inner approval payload only; the SDK retains the outer correlation ID** from `/payload/payload`.

Source: `authored-node-cli-to-sdk.jsonl:24`; capture sequence 32.

## approval.response

**Application SDK → Harness CLI — response** (complete frame).

```json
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

Source: `authored-node-sdk-to-cli.jsonl:9`; capture sequence 33.
