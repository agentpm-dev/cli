# Ready-to-insert SDK consumer examples

Copy the reader text below into the corresponding protocol sections. Exact executable titles are `Control a Harness Session` and `Handle an approval request`. The verifier extracts those titles from the final `harness-protocols.mdx`; this draft is not a second documentation source.

## Lifecycle consumer fragment

Use a configured `client` from the [Node host guide](/docs/v0.2/run/node) or [Python host guide](/docs/v0.2/run/python); import `HarnessProtocolError` from the same SDK. The fixture uses deterministic local callbacks without a model API request. These snippets run in the application process; the SDK owns its CLI subprocess's protocol pipes.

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

| SDK call                          | Machine request                                            | Consumer receives                                                                                                                                 |
| --------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `initialize`                      | `initialize`, then queued `register_host_service` requests | Session information; registration acknowledgments are cached by the SDK.                                                                          |
| `preflight`                       | `preflight`                                                | The response payload, including nested `report`.                                                                                                  |
| `run`                             | `start_run`                                                | A completed Run result with `status`, `output`, and `report`. Node resolves a Promise; Python blocks.                                             |
| `waitForEvent` / `wait_for_event` | No request; searches buffered events and waits if needed   | The structured event in a `kind: event`, `method: harness_event` frame's outer `payload`. Its own nested `payload` remains the tagged event data. |
| `shutdown`                        | `shutdown`                                                 | Acknowledgment before stdin is closed; `stop` releases the child process.                                                                         |

The SDK creates each outer request ID and matches its response by ID, even when events or host requests interleave. A correlated error frame becomes `HarnessProtocolError` with its machine `code`. The event wait here can match the terminal notification already buffered during `run`; it does not replace the correlated Run result. Node additionally supports future-event subscriptions through `onEvent`; Python uses its blocking wait/iterator APIs.

## Approval consumer fragment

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

The CLI sends `method: host_service` with inner `role: approval`, `registry_id: controller`, and `method: request_approval`. The SDK routes the inner approval payload to this handler, wraps the returned string as `{decision: "approve"}`, and sends a response carrying the **same outer ID** as the CLI request. The handler does not receive or reconstruct that correlation ID. The callback sees the inner payload; the SDK preserves the outer ID.
