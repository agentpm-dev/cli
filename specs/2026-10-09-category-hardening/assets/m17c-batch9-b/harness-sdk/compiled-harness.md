# Harness SDK API

The Node `@agentpm/sdk` and Python `agentpm` SDKs control a local `agentpm harness --machine` process. `Harness` is an alias of [`HarnessClient`](#harnessclient) in both packages. Node methods return Promises where shown; Python methods and callbacks are synchronous, using background threads for transport and host requests. Python has no async client or context manager in this version.

The signatures below are declarations, not standalone programs. Short examples assume the stated local fixture or an already-created `client`; the [Node guide](/docs/v0.2/run/node) and [Python guide](/docs/v0.2/run/python) contain complete hosts. Configuration and wire payloads belong to [Harness configuration](/docs/v0.2/reference/harness-config) and [Harness protocols](/docs/v0.2/reference/harness-protocols). Both SDKs require an installed CLI. Node requires Node 20 or later. Python requires 3.11 or later.

## Client lifecycle

### HarnessClient constructor

Import [HarnessClient](#harnessclient) or `Harness` from `@agentpm/sdk` in Node, or from `agentpm` in Python. Node accepts one `options` object; the table lists its fields. Python accepts the same settings as keyword-only arguments. Creating a client does not start the CLI.

Node:

```typescript title="HarnessClient constructor"
new HarnessClient(options?: HarnessClientOptions)
HarnessClient.create(options?: HarnessClientOptions): HarnessClient
```

Python:

```python title="HarnessClient constructor"
HarnessClient(
    *, agentpm_path: str | None = None, args: list[str] | None = None,
    agent: str | None = None, config_path: str | None = None,
    state_dir: str | None = None, scopes: dict[str, str] | None = None,
    cwd: str | None = None, env: dict[str, str] | None = None,
    request_timeout_seconds: float = 120.0,
) -> None
```

#### Parameters

| Node options field / Python argument | Type                 | Default and behavior                                                                                                                                                                   |
| ------------------------------------ | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `agentpmPath` / `agentpm_path`       | string               | Explicit executable, then parent `AGENTPM`, then `agentpm` on PATH. Python also falls back for an empty string.                                                                        |
| `args`                               | string array         | Omitted/`None`: build `harness [agent] [--config path] [--state-dir path] [--scope key=value]… --machine`. Supplying an array replaces all generated arguments, including `--machine`. |
| `agent`                              | string               | Omitted: CLI workspace/default Agent discovery. Otherwise a local Agent name or installed package reference; not a manifest path.                                                      |
| `configPath` / `config_path`         | string               | Omitted: CLI configuration discovery. Forwarded as `--config`.                                                                                                                         |
| `stateDir` / `state_dir`             | string               | Omitted: CLI state-directory resolution. Forwarded as `--state-dir`.                                                                                                                   |
| `scopes`                             | string-to-string map | Empty. Each entry becomes `--scope key=value`; scope names/requirements come from the configuration and selected Memory.                                                               |
| `cwd`                                | string               | Parent working directory. Controls CLI workspace discovery and relative paths.                                                                                                         |
| `env`                                | string-to-string map | Empty overrides merged over the parent environment; does not replace the entire environment. Executable selection reads the parent `AGENTPM`, before these overrides.                  |
| — / `request_timeout_seconds`        | float                | `120.0`; bounds each Python response wait, including a blocking Run. Node has no corresponding general request timeout option.                                                         |

Configuration changes require a new client/process. There is no SDK configuration setter. A configuration file alone does not register host callbacks; register implementations under the registry IDs selected by that file.

#### Example

Node passes configuration as an object field; Python passes it as a keyword argument. Both constructors only create a client—the file is read when the CLI starts.

Node:

```typescript title="Create a configured client"
import { HarnessClient } from "@agentpm/sdk";
const client = new HarnessClient({ configPath: "agentpm.harness.json" });
```

Python:

```python title="Create a configured client"
from agentpm import HarnessClient

client = HarnessClient(config_path="agentpm.harness.json")
```

### HarnessClient.create

**Node only.** This factory is equivalent to `new HarnessClient(options)`. In Python, use the [constructor](#harnessclient-constructor) directly; there is no `create` factory.

Node:

```typescript title="HarnessClient.create signature"
HarnessClient.create(options?: HarnessClientOptions): HarnessClient
```

#### Parameters

`options` defaults to `{}`; see the [constructor parameters](#harnessclient-constructor).

#### Returns

New [`HarnessClient`](#harnessclient).

### start

Spawn the CLI once without initializing a Session. Takes no parameters.

Node:

```typescript title="start signature"
start(): void
```

Python:

```python title="start signature"
start() -> None
```

#### Errors

Operating-system spawn errors; an existing transport failure is rethrown.

#### Example

The [Run example](#run) starts implicitly through initialization; call `start()` only when you need to spawn the process before initialization.

### initialize

Send `initialize`, then flush queued host registrations. Each explicit call sends a request; this is not a local getter. Takes no parameters.

Node:

```typescript title="initialize signature"
initialize(): Promise<HarnessSessionInfo>
```

Python:

```python title="initialize signature"
initialize() -> dict[str, Any]
```

#### Returns

| Node                                                                | Python                                    |
| ------------------------------------------------------------------- | ----------------------------------------- |
| `Promise<…>` resolving to [HarnessSessionInfo](#harnesssessioninfo) | `dict[str, Any]` with the same CLI fields |

| Field                     | Type                                                      | Meaning                                                                                      |
| ------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `session?`                | JSON                                                      | Session identity; the current CLI sends `{protocol: "agentpm-harness-machine", version: 1}`. |
| `preflight?`              | [HarnessPreflightResult](#harnesspreflightresult)         | Initialize-time readiness snapshot; not refreshed after registration.                        |
| `required_host_services?` | [HostServiceRegistration](#hostserviceregistration) array | Host roles and registry IDs required by the Session.                                         |

`?` marks fields optional in the Node declarations; Python preserves the CLI dictionary.

#### Errors

Python rejects a non-object response with `RuntimeError`. Machine and transport errors follow the [shared error contract](#harnessprotocolerror-constructor).

#### Example

See the [preflight example](#preflight), including queued host registration and cleanup.

### preflight

Initialize if necessary, then request readiness; Node waits for queued registrations. Takes no parameters.

Node:

```typescript title="preflight signature"
preflight(): Promise<HarnessPreflightResult>
```

Python:

```python title="preflight signature"
preflight() -> dict[str, Any]
```

#### Returns

| Node                                                                        | Python                                    |
| --------------------------------------------------------------------------- | ----------------------------------------- |
| `Promise<…>` resolving to [HarnessPreflightResult](#harnesspreflightresult) | `dict[str, Any]` with the same CLI fields |

| Field                                                | Type                                                        | Meaning                                                                     |
| ---------------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------- |
| `report?`                                            | [HarnessPreflightReport](#harnesspreflightreport)           | Current preflight envelope; preserve this nesting.                          |
| `report.status?`                                     | string                                                      | Readiness status.                                                           |
| `report.supported_standards?`                        | [HarnessSupportedStandard](#harnesssupportedstandard) array | Exact advertised APDS identities. Each entry has string `id` and `version`. |
| `report.apds?`                                       | JSON                                                        | APDS assessment.                                                            |
| `report.harness_support?`, `report.local_readiness?` | string                                                      | Runtime support and local readiness assessments.                            |
| `report.diagnostics?`                                | JSON array                                                  | Readiness diagnostics.                                                      |

Preserve the envelope nesting. The complete linked types include compatibility and extension fields. Readiness failures remain inspectable data; attempting a Run can raise `preflight_not_ready`.

#### Errors

Python rejects a non-object response with `RuntimeError`. Machine and transport errors follow the [shared error contract](#harnessprotocolerror-constructor).

#### Example

Tested in the local `ready` fixture without external provider calls:

Node:

```typescript title="Inspect readiness"
import { HarnessClient } from "@agentpm/sdk";
const client = new HarnessClient();
try {
  await client.initialize();
  const preflight = await client.preflight();
  console.log(preflight.report?.status);
  console.log(await client.supportedStandards());
} finally {
  try {
    await client.shutdown();
  } finally {
    client.stop();
  }
}
```

Python:

```python title="Inspect readiness"
from agentpm import HarnessClient

client = HarnessClient()
try:
    client.initialize()
    preflight = client.preflight()
    print(preflight.get("report", {}).get("status"))
    print(client.supported_standards())
finally:
    try:
        client.shutdown()
    finally:
        client.stop()
```

### supportedStandards / supported_standards

Calls preflight and reads `report.supported_standards`, or the top-level field for older response shapes. Takes no parameters.

Node:

```typescript title="supportedStandards / supported_standards signature"
supportedStandards(): Promise<HarnessSupportedStandard[] | undefined>
```

Python:

```python title="supportedStandards / supported_standards signature"
supported_standards() -> list[HarnessSupportedStandard] | None
```

#### Returns

| Node                                                                                     | Python                                                                   |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| [Promise&lt;HarnessSupportedStandard[] \&#124; undefined&gt;](#harnesssupportedstandard) | [list[HarnessSupportedStandard] \&#124; None](#harnesssupportedstandard) |

| Field / variant       | Type                            | Meaning                                                                                                                                |
| --------------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `id`, `version`       | string                          | Required fields of each [HarnessSupportedStandard](#harnesssupportedstandard); exact APDS identities, distinct from transport version. |
| Missing advertisement | Node `undefined`; Python `None` | CLI did not advertise support.                                                                                                         |
| Empty list            | Array / list                    | No advertised support.                                                                                                                 |

#### Errors

Malformed report/list raises [`HarnessProtocolError`](#harnessprotocolerror) with code `invalid_standard_advertisement`. Machine and transport errors follow the [shared error contract](#harnessprotocolerror-constructor).

#### Example

Included in the [preflight example](#preflight).

## Runs

One client controls one CLI Session and its sequential Runs. These methods initialize if necessary; Node also waits for queued registrations. Python registration is synchronous.

### run

Send `start_run` and await the completed response; Python blocks until it arrives.

Node:

```typescript title="run signature"
run(input: string, payload: Record<string, HarnessJsonValue> = {}): Promise<HarnessRunResult>
```

Python:

```python title="run signature"
run(input: str, **payload: JsonValue) -> dict[str, Any]
```

#### Parameters

| Parameter     | Required/default           | Meaning                                                                                                                                  |
| ------------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `input`       | Required string            | Run input; Node writes this after spreading `payload`, so it wins over a payload `input` property.                                       |
| Run `payload` | Empty object / no keywords | Additional machine `start_run` fields; SDK does not define a separate validated options class. Python passes these as keyword arguments. |

#### Returns

| Node                                                            | Python                                |
| --------------------------------------------------------------- | ------------------------------------- |
| `Promise<…>` resolving to [HarnessRunResult](#harnessrunresult) | `dict[str, Any]` with the same fields |

| Field     | Type   | Meaning                                                                           |
| --------- | ------ | --------------------------------------------------------------------------------- |
| `status`  | string | Required terminal status; inspect it to determine the Run outcome.                |
| `output?` | JSON   | Optional Run output.                                                              |
| `report?` | JSON   | Optional execution report; its CLI-defined fields describe the outcome and usage. |

#### Errors

Python rejects a non-object response with `RuntimeError`. Machine and transport errors follow the [shared error contract](#harnessprotocolerror-constructor).

#### Example

The following lifecycle fragment was executed with the guides' deterministic `session-model`, `session-hook`, approval controller and local `sdk-host-example` Agent Package / `react-loop` fixture. It assumes `client` already has those callbacks registered. Fresh execution passed against the tested released CLI and local CLI candidate, with unchanged published SDKs.

Node:

```typescript title="Run a configured local host"
try {
  await client.initialize();
  const readiness = await client.preflight();
  if (
    !["ready", "ready_with_warnings"].includes(readiness.report?.status ?? "")
  )
    throw new Error("Inspect preflight diagnostics");
  const result = await client.run("Check this local SDK host.");
  console.log(result.status);
} finally {
  try {
    await client.shutdown();
  } finally {
    client.stop();
  }
}
```

Python:

```python title="Run a configured local host"
try:
    client.initialize()
    readiness = client.preflight()
    if readiness.get("report", {}).get("status") not in {"ready", "ready_with_warnings"}:
        raise RuntimeError("Inspect preflight diagnostics")
    result = client.run("Check this local SDK host.")
    print(result["status"])
finally:
    try:
        client.shutdown()
    finally:
        client.stop()
```

### startRun / start_run

Alias of [run](#run); same completion/blocking behavior.

Node:

```typescript title="startRun / start_run signature"
startRun(input: string, payload: Record<string, HarnessJsonValue> = {}): Promise<HarnessRunResult>
```

Python:

```python title="startRun / start_run signature"
start_run(input: str, **payload: JsonValue) -> dict[str, Any]
```

#### Parameters

Same `input` and additional payload as [run](#run).

#### Returns

Same [Run result](#run).

#### Errors

Machine and transport errors follow the [shared error contract](#harnessprotocolerror-constructor).

#### Example

With the deterministic host callbacks from the [Run example](#run) already registered, this starts a Run in the same Session. The caller owns cleanup.

Node:

```typescript title="Start another Run"
const result = await client.startRun("Check the local fixture.");
console.log(result.status);
```

Python:

```python title="Start another Run"
result = client.start_run("Check the local fixture.")
print(result["status"])
```

### invokeMemoryOperation / invoke_memory_operation

Send `memory_operation` within the active Run.

Node:

```typescript title="invokeMemoryOperation / invoke_memory_operation signature"
invokeMemoryOperation(payload: HarnessJsonValue): Promise<HarnessJsonValue>
```

Python:

```python title="invokeMemoryOperation / invoke_memory_operation signature"
invoke_memory_operation(payload: JsonValue) -> JsonValue
```

#### Parameters

| Parameter | Type | Required/default | Meaning                                                     |
| --------- | ---- | ---------------- | ----------------------------------------------------------- |
| `payload` | JSON | Required         | Machine operation request; no SDK-local builder or default. |

#### Returns

| Node                                                 | Python                  |
| ---------------------------------------------------- | ----------------------- |
| [Promise&lt;HarnessJsonValue&gt;](#harnessjsonvalue) | [JsonValue](#jsonvalue) |

Fields follow the [Memory operation protocol](/docs/v0.2/reference/harness-protocols); no named SDK result type.

#### Errors

Without an active Run, the CLI can raise `memory_operation_no_active_run`. Machine and transport errors follow the [shared error contract](#harnessprotocolerror-constructor).

#### Example

This negative example uses an initialized, idle client: no operation executes. An active Run instead requires an installed eligible operation and its trusted resolved scope. Import `HarnessProtocolError` from the SDK.

Node:

```typescript title="Handle an idle Memory operation"
try {
  await client.invokeMemoryOperation({
    package: "fixture-memory",
    operation: "consolidate_notes",
    current_resolved_scope: { user: "fixture-user" },
  });
} catch (error) {
  if (!(error instanceof HarnessProtocolError)) throw error;
  console.log(error.code);
}
```

Python:

```python title="Handle an idle Memory operation"
try:
    client.invoke_memory_operation({
        "package": "fixture-memory", "operation": "consolidate_notes",
        "current_resolved_scope": {"user": "fixture-user"},
    })
except HarnessProtocolError as error:
    print(error.code)
```

## Events

### onEvent

Subscribe to future events; does not start the process or replay buffered events. Node listeners run synchronously through `EventEmitter`; do not throw from a listener.

Node:

```typescript title="onEvent signature"
onEvent(listener: (event: HarnessEvent) => void): () => void
```

Python has no equivalent callback subscription method.

#### Parameters

| Parameter  | Type                            | Meaning            |
| ---------- | ------------------------------- | ------------------ |
| `listener` | `(event: HarnessEvent) => void` | Required callback. |

#### Returns

`() => void`: call this function to remove that listener. No Python equivalent.

#### Example

Use a client with the deterministic model and approval callbacks from the [Run example](#run). Node subscribes to future events; Python uses its buffered event wait after the blocking Run. Both print `run_completed`.

Node:

```typescript title="Observe Run events"
const unsubscribe = client.onEvent((event) => {
  if (event.event_type === "run_completed") console.log(event.event_type);
});
try {
  await client.run("Observe this local Run.");
  await client.waitForEvent((event) => event.event_type === "run_completed");
} finally {
  unsubscribe();
}
```

Python:

```python title="Observe Run events"
client.run("Observe this local Run.")
event = client.wait_for_event(lambda event: event.get("event_type") == "run_completed")
print(event["event_type"])
```

### onStderr

Subscribe to future CLI stderr chunks; chunks are not line-framed. Python pipes stderr but has no public drain/listener API.

Node:

```typescript title="onStderr signature"
onStderr(listener: (chunk: string) => void): () => void
```

Python has no equivalent stderr subscription method.

#### Parameters

| Parameter  | Type                      | Meaning            |
| ---------- | ------------------------- | ------------------ |
| `listener` | `(chunk: string) => void` | Required callback. |

#### Returns

`() => void`: call this function to remove that listener. No Python equivalent.

#### Example

Use the unsubscribe pattern from [onEvent](#onevent), with a string-chunk listener passed to `onStderr`; Python has no corresponding callback method.

### waitForEvent / wait_for_event

Starts the process, searches buffered events, then waits for a match; matching does not consume/remove the event.

Node:

```typescript title="waitForEvent / wait_for_event signature"
waitForEvent(predicate: (event: HarnessEvent) => boolean, timeoutMs = 5000): Promise<HarnessEvent>
```

Python:

```python title="waitForEvent / wait_for_event signature"
wait_for_event(predicate: Callable[[dict[str, Any]], bool], timeout_seconds: float = 5.0) -> dict[str, Any]
```

#### Parameters

| Parameter                       | Required/default          | Meaning                                                                             |
| ------------------------------- | ------------------------- | ----------------------------------------------------------------------------------- |
| `predicate`                     | Required function         | Node `(event: HarnessEvent) => boolean`; Python `Callable[[dict[str, Any]], bool]`. |
| `timeoutMs` / `timeout_seconds` | `5000` ms / `5.0` seconds | Event-wait deadline, independent of Run completion.                                 |

#### Returns

| Node                                                    | Python           |
| ------------------------------------------------------- | ---------------- |
| `Promise<…>` resolving to [HarnessEvent](#harnessevent) | `dict[str, Any]` |

| Field             | Type   | Meaning                                                                                        |
| ----------------- | ------ | ---------------------------------------------------------------------------------------------- |
| `event_type?`     | string | Notification name; typical terminal notifications include `run_completed` and `run_failed`.    |
| `payload?`        | JSON   | Optional event payload.                                                                        |
| Additional fields | JSON   | Event-specific data defined by the [machine protocol](/docs/v0.2/reference/harness-protocols). |

Use the Run response/report for the outcome; the event type is extensible.

#### Errors

Event deadline: Node `Error("Timed out waiting for Harness event")`; Python `TimeoutError` with that message. Python polls buffered events until its deadline. Machine and transport errors follow the [shared error contract](#harnessprotocolerror-constructor).

#### Example

See [Observe Run events](#onevent) for the buffered wait and the Node subscription difference.

### eventsIterator / events

Starts the process; each iterator replays buffered events from the beginning, then waits for future events until process closure. Takes no parameters.

Node:

```typescript title="eventsIterator / events signature"
eventsIterator(): AsyncIterable<HarnessEvent>
```

Python:

```python title="eventsIterator / events signature"
events() -> Iterator[dict[str, Any]]
```

#### Returns

| Node                                               | Python                              |
| -------------------------------------------------- | ----------------------------------- |
| [AsyncIterable&lt;HarnessEvent&gt;](#harnessevent) | Blocking `Iterator[dict[str, Any]]` |

Yields the [event fields](#waitforevent-wait_for_event). Run completion does not close iteration: shut down the Session or break explicitly. Consume Python events on another thread while `run` blocks. Neither API exposes buffer clearing.

#### Example

After a completed deterministic Run, while its Session is still open, each new iterator starts with buffered events. Stop at the terminal notification; the caller then shuts down the Session.

Node:

```typescript title="Read buffered events"
for await (const event of client.eventsIterator()) {
  if (event.event_type === "run_completed") {
    console.log(event.event_type);
    break;
  }
}
```

Python:

```python title="Read buffered events"
for event in client.events():
    if event.get("event_type") == "run_completed":
        print(event["event_type"])
        break
```

## Providers

Registration methods return the same client (`this` / [`HarnessClient`](#harnessclient)), enabling chaining. Before initialization they queue local callbacks; `initialize` registers them. After initialization Node queues an async flush, awaited by preflight/Run/Memory-operation methods; Python flushes during the registration call. A returned client is not a readiness confirmation.

### registerHostService / register_host_service

Register a generic host callback. The declaration block also lists the registration query signatures. Python methods omit `self` below.

Node:

```typescript title="Host service declarations"
registerHostService(
  role: HarnessServiceRole, registryId: string, handler: HostServiceHandler,
  options?: { hooks?: HarnessHookId[]; capabilities?: HarnessJsonValue;
              requestTimeoutMs?: number }
): this
hostServiceRegistration(role: HarnessServiceRole, registryId: string): HostServiceRegistrationResult | undefined
hostServiceRegistrations(): HostServiceRegistrationResult[]
```

Python:

```python title="Host service declarations"
register_host_service(
    role: HarnessServiceRole, registry_id: str, handler: HostServiceHandler,
    *, hooks: list[HarnessHookId] | None = None,
    capabilities: JsonValue = None, request_timeout_ms: int | None = None,
) -> HarnessClient
host_service_registration(
    role: HarnessServiceRole, registry_id: str,
) -> HostServiceRegistrationResult | None
host_service_registrations() -> list[HostServiceRegistrationResult]
```

#### Parameters

| Parameter                                 | Required/default                               | Contract                                                                                                                                                        |
| ----------------------------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `role`                                    | Required                                       | `model`, `embedding`, `hook`, `knowledge`, `memory`, or `approval`.                                                                                             |
| `registryId` / `registry_id`              | Required string                                | Match the configured host implementation ID. Registration identity is `(role, registry ID)`.                                                                    |
| `handler`                                 | Required                                       | Node `(request: HostServiceRequest) => HarnessJsonValue \| Promise<HarnessJsonValue>`; Python [Callable[[HostServiceRequest], JsonValue]](#hostservicerequest). |
| `hooks`                                   | Empty array on wire                            | Hook IDs implemented by a hook service.                                                                                                                         |
| `capabilities`                            | Empty object on wire                           | Role-specific capability advertisement. Registration success alone does not mean it matches the selected configuration.                                         |
| `requestTimeoutMs` / `request_timeout_ms` | `120000` ms on wire and for callback execution | Callback budget, distinct from Python request-response timeout.                                                                                                 |

[`HostServiceRequest`](#hostservicerequest) carries `role`, `registryId` (Python frozen dataclass attribute `registry_id`), `method`, and `payload`. The generic handler receives the whole request.

#### Returns

| Node                                 | Python                               |
| ------------------------------------ | ------------------------------------ |
| Same client ([this](#harnessclient)) | Same [HarnessClient](#harnessclient) |

#### Errors

Before initialization registration is local; afterwards Python flushes immediately and Node queues a flush. Callback exceptions/timeouts become `host_service_callback_failed`. Machine and transport errors follow the [shared error contract](#harnessprotocolerror-constructor).

#### Example

The typed [model](#registermodelprovider-register_model_provider), [embedding](#registerembeddingprovider-register_embedding_provider), [Knowledge](#registerknowledgeruntime-register_knowledge_runtime), and [Memory](#registermemoryruntime-register_memory_runtime) examples select this generic service registration path with role-specific adapters.

### hostServiceRegistration / host_service_registration

Inspect a cached registration acknowledgment without contacting the CLI.

Node:

```typescript title="hostServiceRegistration / host_service_registration signature"
hostServiceRegistration(role: HarnessServiceRole, registryId: string): HostServiceRegistrationResult | undefined
```

Python:

```python title="hostServiceRegistration / host_service_registration signature"
host_service_registration(role: HarnessServiceRole, registry_id: str) -> HostServiceRegistrationResult | None
```

#### Parameters

| Parameter                    | Type                                      | Meaning                           |
| ---------------------------- | ----------------------------------------- | --------------------------------- |
| `role`                       | [HarnessServiceRole](#harnessservicerole) | Required registered service role. |
| `registryId` / `registry_id` | string                                    | Required registry ID.             |

#### Returns

| Node                                                                           | Python                                    |
| ------------------------------------------------------------------------------ | ----------------------------------------- |
| [HostServiceRegistrationResult](#hostserviceregistrationresult) or `undefined` | `HostServiceRegistrationResult` or `None` |

| Field        | Type                                                | Meaning                                                               |
| ------------ | --------------------------------------------------- | --------------------------------------------------------------------- |
| `registered` | boolean                                             | Required registration acknowledgment.                                 |
| `service`    | [HostServiceRegistration](#hostserviceregistration) | Required identity: `role: HarnessServiceRole`, `registry_id: string`. |
| `active`     | boolean                                             | Required activation status for the selected configuration.            |
| `reason?`    | string or null                                      | Optional explanation, including inactive registration reasons.        |

Query methods read cached acknowledgments; an unknown or pending registration returns `undefined` / `None`. Node preserves extra result fields. Inspect `active` and `reason` after preflight. Re-registering an identical key replaces its callback and invalidates its cached acknowledgment.

There is **no public unregister method** in either SDK. Removing an event listener is unrelated to host registration. To remove services, finish/shut down the Session and create a new client with the intended registrations.

#### Example

After the configured deterministic model host has initialized, inspect cached acknowledgments. Querying does not perform registration or refresh preflight.

Node:

```typescript title="Inspect host registrations"
const registration = client.hostServiceRegistration("model", "session-model");
console.log(registration?.active);
for (const service of client.hostServiceRegistrations()) {
  console.log(service.service.role, service.active);
}
```

Python:

```python title="Inspect host registrations"
registration = client.host_service_registration("model", "session-model")
print(registration["active"] if registration is not None else None)
for service in client.host_service_registrations():
    print(service["service"]["role"], service["active"])
```

### hostServiceRegistrations / host_service_registrations

List cached acknowledgments; takes no parameters and does not contact the CLI.

Node:

```typescript title="hostServiceRegistrations / host_service_registrations signature"
hostServiceRegistrations(): HostServiceRegistrationResult[]
```

Python:

```python title="hostServiceRegistrations / host_service_registrations signature"
host_service_registrations() -> list[HostServiceRegistrationResult]
```

#### Returns

| Node                                                              | Python                                                                |
| ----------------------------------------------------------------- | --------------------------------------------------------------------- |
| [HostServiceRegistrationResult[]](#hostserviceregistrationresult) | [list[HostServiceRegistrationResult]](#hostserviceregistrationresult) |

Each entry has the [registration fields](#hostserviceregistration-host_service_registration).

#### Example

See [Inspect host registrations](#hostserviceregistration-host_service_registration).

### registerModelProvider / register_model_provider

Register a host callback for model generation with its capability advertisement.

Node:

```typescript title="registerModelProvider / register_model_provider signature"
registerModelProvider(registryId: string, handler: ModelProviderHandler, capabilities: ModelProviderCapabilityOverrides = {}): this
```

Python:

```python title="registerModelProvider / register_model_provider signature"
register_model_provider(registry_id: str, handler: ModelProviderHandler, capabilities: ModelProviderCapabilities | None = None) -> HarnessClient
```

#### Parameters

| Parameter                    | Required/default                                       | Meaning                                                                                                                                                                                                                                                                                                                                          |
| ---------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `registryId` / `registry_id` | Required string                                        | Configured host implementation ID.                                                                                                                                                                                                                                                                                                               |
| `handler`                    | Required [ModelProviderHandler](#modelproviderhandler) | `ModelProviderHandler(payload)` receives the model payload (which can contain nested `request`), returns JSON; Node may return a Promise. Only `generate` is dispatched. Semantic actions/output follow the model protocol.                                                                                                                      |
| `capabilities`               | Node `{}`; Python `None`                               | Default `provider` = registry ID; `semantic_actions`, `structured_output`, `usage_reporting` = `true`; `multimodal_input` = `false`. Optional `model`, `models`, `context_window_tokens`; overrides win. Node [ModelProviderCapabilityOverrides](#modelprovidercapabilityoverrides) makes all fields optional and allows extra JSON-valued keys. |

#### Returns

| Node                                 | Python                               |
| ------------------------------------ | ------------------------------------ |
| Same client ([this](#harnessclient)) | Same [HarnessClient](#harnessclient) |

Python numbers use `int`/`float` as declared by each TypedDict; Node numbers use `number`. Python callbacks return values directly; Node callbacks may return Promises. The model helper normalizes returned usage into counters, nested `tokens`, `duration_ms` and `cost`; missing counters become zero and unknown token/cost values become null. The embedding/Knowledge/Memory helpers do not manufacture missing domain results. Unsupported callback methods become `host_service_callback_failed` responses.

#### Errors

Unsupported callback methods become `host_service_callback_failed`. Machine and transport errors follow the [shared error contract](#harnessprotocolerror-constructor).

#### Example

`modelHandler` / `model_handler` is the deterministic callback from the [host guides](/docs/v0.2/run/node), not a paid model client. The fixture configuration selects `session-model`. Register before initialization; the acknowledgment is available afterwards.

Node:

```typescript title="Register a model host"
client.registerModelProvider("session-model", modelHandler, {
  model: "deterministic-session",
  context_window_tokens: 8000,
});
await client.initialize();
console.log(client.hostServiceRegistration("model", "session-model")?.active);
```

Python:

```python title="Register a model host"
client.register_model_provider("session-model", model_handler, {
    "model": "deterministic-session", "context_window_tokens": 8000,
})
client.initialize()
registration = client.host_service_registration("model", "session-model")
print(registration["active"] if registration is not None else None)
```

### registerEmbeddingProvider / register_embedding_provider

Register a host callback for embedding requests with its supported embedding spaces.

Node:

```typescript title="registerEmbeddingProvider / register_embedding_provider signature"
registerEmbeddingProvider(registryId: string, handler: EmbeddingProviderHandler, capabilities: EmbeddingProviderCapabilities): this
```

Python:

```python title="registerEmbeddingProvider / register_embedding_provider signature"
register_embedding_provider(registry_id: str, handler: EmbeddingProviderHandler, capabilities: EmbeddingProviderCapabilities) -> HarnessClient
```

#### Parameters

| Parameter                    | Required/default                                                         | Meaning                                                                                                                                                                                                                  |
| ---------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `registryId` / `registry_id` | Required string                                                          | Configured host implementation ID.                                                                                                                                                                                       |
| `handler`                    | Required [EmbeddingProviderHandler](#embeddingproviderhandler)           | `EmbeddingProviderHandler(request)` receives `{provider, model, dimensions, normalized, text}`; returns a number array or object with `vector`/`values` and optional provider/model/dimensions/normalized. Only `embed`. |
| `capabilities`               | Required [EmbeddingProviderCapabilities](#embeddingprovidercapabilities) | `EmbeddingProviderCapabilities.embedding_spaces`: required list of `{provider: string, model: string, dimensions: number, normalized: boolean}`. Dimensions and normalization must match the selected embedding space.   |

#### Returns

| Node                                 | Python                               |
| ------------------------------------ | ------------------------------------ |
| Same client ([this](#harnessclient)) | Same [HarnessClient](#harnessclient) |

#### Errors

Unsupported callback methods become `host_service_callback_failed`. Machine and transport errors follow the [shared error contract](#harnessprotocolerror-constructor).

#### Example

This fixed three-dimensional embedding is a test double, not a semantic embedding model. The application configuration must select host implementation `fixture-embedding` and the exact advertised embedding-space tuple. This snippet is checked with a deterministic registration/callback transport fixture.

Node:

```typescript title="Register an embedding host"
client.registerEmbeddingProvider("fixture-embedding", () => [1, 0, 0], {
  embedding_spaces: [
    {
      provider: "fixture",
      model: "unit-vector",
      dimensions: 3,
      normalized: true,
    },
  ],
});
```

Python:

```python title="Register an embedding host"
client.register_embedding_provider("fixture-embedding", lambda _request: [1.0, 0.0, 0.0], {
    "embedding_spaces": [{
        "provider": "fixture", "model": "unit-vector", "dimensions": 3, "normalized": True,
    }],
})
```

### registerKnowledgeRuntime / register_knowledge_runtime

Register a host Knowledge retrieval callback with its capability advertisement.

Node:

```typescript title="registerKnowledgeRuntime / register_knowledge_runtime signature"
registerKnowledgeRuntime(registryId: string, handler: KnowledgeRuntimeHandler, capabilities: KnowledgeProviderCapabilities): this
```

Python:

```python title="registerKnowledgeRuntime / register_knowledge_runtime signature"
register_knowledge_runtime(registry_id: str, handler: KnowledgeRuntimeHandler, capabilities: KnowledgeProviderCapabilities) -> HarnessClient
```

#### Parameters

| Parameter                    | Required/default                                                         | Meaning                                                                                                                                                   |
| ---------------------------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `registryId` / `registry_id` | Required string                                                          | Configured host implementation ID.                                                                                                                        |
| `handler`                    | Required [KnowledgeRuntimeHandler](#knowledgeruntimehandler)             | `KnowledgeRuntimeHandler(request)` receives the inner `payload.request` if present, otherwise payload; returns `KnowledgeRuntimeResult`. Only `retrieve`. |
| `capabilities`               | Required [KnowledgeProviderCapabilities](#knowledgeprovidercapabilities) | Required string arrays `modes`, `features`; optional `packages: KnowledgePackageRealization[]`, each `{package, version, ready, corpus?}`.                |

#### Returns

| Node                                 | Python                               |
| ------------------------------------ | ------------------------------------ |
| Same client ([this](#harnessclient)) | Same [HarnessClient](#harnessclient) |

**Callback returns:** [`KnowledgeRuntimeResult`](#knowledgeruntimeresult) in both languages; Node also accepts `Promise<KnowledgeRuntimeResult>`.

| Field                             | Type                                                        | Meaning                                                               |
| --------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------- |
| `ok`                              | boolean                                                     | Required domain success flag; `false` uses the `error` field.         |
| `package`, `version`              | string                                                      | Required exact Knowledge package identity.                            |
| `mode`                            | [KnowledgeRequestMode](#knowledgerequestmode)               | Required `context_document` or `vector_query`.                        |
| `document?`, `query?`, `content?` | string                                                      | Optional selected document, query and retrieved content.              |
| `results?`                        | [KnowledgeRetrievalResult](#knowledgeretrievalresult) array | Optional ranked retrieval results.                                    |
| `citations?`                      | [KnowledgeCitation](#knowledgecitation) array               | Optional source citations.                                            |
| `error?`                          | [KnowledgeRuntimeFailure](#knowledgeruntimefailure)         | Optional domain failure; distinct from throwing a callback exception. |

Supporting request and result definitions:

| Type                                                  | Required fields                                                    | Optional fields                                                                                      |
| ----------------------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| [KnowledgeRuntimeRequest](#knowledgeruntimerequest)   | `package: string`, `version: string`, `mode: KnowledgeRequestMode` | `document`, `query`: string; `top_k`: number; `score_threshold`: number; `return_citations`: boolean |
| [KnowledgeRetrievalResult](#knowledgeretrievalresult) | `rank`, `score`: number; `chunk_id`, `source_id`: string           | `source_title`, `source_uri`, `text`: string; `chunk_metadata`, `source_metadata`: JSON              |
| [KnowledgeCitation](#knowledgecitation)               | `chunk_id`, `source_id`: string                                    | `title`, `uri`: string                                                                               |
| [KnowledgeRuntimeFailure](#knowledgeruntimefailure)   | `code`, `message`: string                                          | `retryable: boolean`                                                                                 |

Python uses the matching TypedDicts linked in the [export index](#types). Field presence and mode-specific validation are enforced by the runtime; TypedDict/TypeScript declarations alone do not validate JSON.

#### Errors

Unsupported callback methods become `host_service_callback_failed`. Machine and transport errors follow the [shared error contract](#harnessprotocolerror-constructor).

#### Example

A deterministic context-document callback for the fixture package. Production callbacks must retrieve the requested installed content; this fixture returns one fixed document. Select `fixture-kb` in the Knowledge runtime mapping. The transport check asserts the extracted request and returned content.

Node:

```typescript title="Register a Knowledge host"
client.registerKnowledgeRuntime(
  "fixture-kb",
  (request) => ({
    ok: true,
    package: request.package,
    version: request.version,
    mode: request.mode,
    document: request.document,
    content: "Local fixture context.",
  }),
  {
    modes: ["context_document"],
    features: [],
    packages: [{ package: "@fixture/docs", version: "1.0.0", ready: true }],
  },
);
```

Python:

```python title="Register a Knowledge host"
client.register_knowledge_runtime("fixture-kb", lambda request: {
    "ok": True, "package": request["package"], "version": request["version"],
    "mode": request["mode"], "document": request.get("document"),
    "content": "Local fixture context.",
}, {
    "modes": ["context_document"], "features": [],
    "packages": [{"package": "@fixture/docs", "version": "1.0.0", "ready": True}],
})
```

### registerMemoryRuntime / register_memory_runtime

Register a host Memory runtime callback with its capability advertisement.

Node:

```typescript title="registerMemoryRuntime / register_memory_runtime signature"
registerMemoryRuntime(registryId: string, handler: MemoryRuntimeHandler, capabilities: MemoryProviderCapabilities): this
```

Python:

```python title="registerMemoryRuntime / register_memory_runtime signature"
register_memory_runtime(registry_id: str, handler: MemoryRuntimeHandler, capabilities: MemoryProviderCapabilities) -> HarnessClient
```

#### Parameters

| Parameter                    | Required/default                                                   | Meaning                                                                                                                                                                        |
| ---------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `registryId` / `registry_id` | Required string                                                    | Configured host implementation ID.                                                                                                                                             |
| `handler`                    | Required [MemoryRuntimeHandler](#memoryruntimehandler)             | `MemoryRuntimeHandler(method, payload)` receives one of `read`, `write`, `count`, `load_operation_state`, `store_operation_state`, `commit_lifecycle`; returns JSON.           |
| `capabilities`               | Required [MemoryProviderCapabilities](#memoryprovidercapabilities) | Required JSON `descriptor`; optional `packages: MemoryPackageRealization[]`, each `{package, ready, version?}`. See [Memory contracts](/docs/v0.2/reference/memory-contracts). |

#### Returns

| Node                                 | Python                               |
| ------------------------------------ | ------------------------------------ |
| Same client ([this](#harnessclient)) | Same [HarnessClient](#harnessclient) |

#### Errors

Unsupported callback methods become `host_service_callback_failed`. Machine and transport errors follow the [shared error contract](#harnessprotocolerror-constructor).

#### Example

Given the application’s complete `MemoryRuntimeHandler` and `MemoryProviderCapabilities` as `memoryHandler` / `memory_handler` and `memoryCapabilities` / `memory_capabilities`, register the configured runtime ID. This does not create storage. The deterministic transport check exercises a `count` request; it does not certify a production Memory backend.

Node:

```typescript title="Register a Memory host"
client.registerMemoryRuntime(
  "fixture-memory",
  memoryHandler,
  memoryCapabilities,
);
await client.initialize();
console.log(
  client.hostServiceRegistration("memory", "fixture-memory")?.registered,
);
```

Python:

```python title="Register a Memory host"
client.register_memory_runtime("fixture-memory", memory_handler, memory_capabilities)
client.initialize()
registration = client.host_service_registration("memory", "fixture-memory")
print(registration["registered"] if registration is not None else None)
```

### registerHostProvider / register_host_provider

`registerHostProvider` / `register_host_provider` expose the same four roles with a **generic** [`HostServiceHandler`](#hostservicehandler), retaining the whole request and method. Each overload pairs a literal role with its capability type. Only model capabilities receive defaults; pass a full advertisement for the other roles. Use `registerHostService` / `register_host_service` for hook/approval roles or custom callback timeouts.

Node:

```typescript title="Provider overload declarations"
registerHostProvider(role: 'model', registryId: string, handler: HostServiceHandler,
  capabilities?: ModelProviderCapabilityOverrides): this;
registerHostProvider(role: 'embedding', registryId: string, handler: HostServiceHandler,
  capabilities?: EmbeddingProviderCapabilities): this;
registerHostProvider(role: 'knowledge', registryId: string, handler: HostServiceHandler,
  capabilities?: KnowledgeProviderCapabilities): this;
registerHostProvider(role: 'memory', registryId: string, handler: HostServiceHandler,
  capabilities?: MemoryProviderCapabilities): this;
```

Python:

```python title="Provider overload declarations"
@overload
def register_host_provider(self, role: Literal["model"], registry_id: str,
    handler: HostServiceHandler, capabilities: ModelProviderCapabilities | None = None
) -> HarnessClient: ...
@overload
def register_host_provider(self, role: Literal["embedding"], registry_id: str,
    handler: HostServiceHandler, capabilities: EmbeddingProviderCapabilities | None = None
) -> HarnessClient: ...
@overload
def register_host_provider(self, role: Literal["knowledge"], registry_id: str,
    handler: HostServiceHandler, capabilities: KnowledgeProviderCapabilities | None = None
) -> HarnessClient: ...
@overload
def register_host_provider(self, role: Literal["memory"], registry_id: str,
    handler: HostServiceHandler, capabilities: MemoryProviderCapabilities | None = None
) -> HarnessClient: ...
```

#### Parameters

| Parameter                    | Type / default                                          | Meaning                                                                                                                                                                                                                                                                                                                                                  |
| ---------------------------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `role`                       | Required `model`, `embedding`, `knowledge`, or `memory` | Selects one of four overloads.                                                                                                                                                                                                                                                                                                                           |
| `registryId` / `registry_id` | Required string                                         | Configured host implementation ID.                                                                                                                                                                                                                                                                                                                       |
| `handler`                    | Required [HostServiceHandler](#hostservicehandler)      | Receives the whole request and method.                                                                                                                                                                                                                                                                                                                   |
| `capabilities`               | Optional role-specific type                             | Model: [ModelProviderCapabilityOverrides](#modelprovidercapabilityoverrides) (Python [ModelProviderCapabilities](#modelprovidercapabilities)); other roles: [EmbeddingProviderCapabilities](#embeddingprovidercapabilities), [KnowledgeProviderCapabilities](#knowledgeprovidercapabilities), [MemoryProviderCapabilities](#memoryprovidercapabilities). |

#### Returns

| Node                                 | Python                               |
| ------------------------------------ | ------------------------------------ |
| Same client ([this](#harnessclient)) | Same [HarnessClient](#harnessclient) |

#### Errors

Machine and transport errors follow the [shared error contract](#harnessprotocolerror-constructor).

#### Example

See the role-specific examples above for capability advertisements; this generic wrapper instead passes a whole [HostServiceRequest](#hostservicerequest) to the callback.

## Hooks

### registerHook / register_hook

Register a single hook. `hook` and `handler` are required; callbacks receive inner `payload.input` when present, otherwise payload.

Node:

```typescript title="registerHook / register_hook signature"
registerHook(hook: HarnessHookId, handler: GenericHookHandler, options: {registryId?: string; requestTimeoutMs?: number} = {}): this
```

Python:

```python title="registerHook / register_hook signature"
register_hook(hook: HarnessHookId, handler: HookHandler, *, registry_id: str = "sdk-hooks", request_timeout_ms: int | None = None) -> HarnessClient
```

#### Parameters

| Parameter                                         | Required/default                                                                        | Meaning                                                        |
| ------------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `hook`                                            | Required [HarnessHookId](#harnesshookid)                                                | Hook ID to register.                                           |
| `handler`                                         | Required [GenericHookHandler](#generichookhandler) / Python [HookHandler](#hookhandler) | Receives extracted hook input.                                 |
| `options.registryId` / `registry_id`              | `sdk-hooks`                                                                             | Occupied IDs gain `-1`, `-2`, …; bind the actual allocated ID. |
| `options.requestTimeoutMs` / `request_timeout_ms` | `120000` ms                                                                             | Callback budget.                                               |

#### Returns

| Node                                 | Python                               |
| ------------------------------------ | ------------------------------------ |
| Same client ([this](#harnessclient)) | Same [HarnessClient](#harnessclient) |

**Callback returns:** [`HookDecision`](#hookdecision), `void`, or a Promise of either in Node; a named decision TypedDict or `None` in Python.

| Variant / field                               | Type                                   | Meaning                                                      |
| --------------------------------------------- | -------------------------------------- | ------------------------------------------------------------ |
| [HookContinueDecision](#hookcontinuedecision) | `{decision: "continue", patch?: …}`    | Continue, optionally applying the hook-specific patch above. |
| [HookRejectDecision](#hookrejectdecision)     | `{decision: "reject", reason: string}` | Reject with a required reason.                               |
| Omitted decision                              | Node `void`; Python `None`             | Continue without a patch.                                    |

Each typed hook exports matching `Input`, `Patch`, `Decision`, and [`HookHandler`](#hookhandler) types; see the [full definitions](#types). Node's generic callback is [`HookHandler<TInput, TPatch>`](#hookhandler). Patches are subject to runtime constraints; they cannot grant access denied by the Loop/configuration. See [Loop contract](/docs/v0.2/reference/loop-contract).

#### Errors

Callback exceptions/timeouts produce `host_service_callback_failed`; timeout does not forcibly stop a Python callback thread. Machine and transport errors follow the [shared error contract](#harnessprotocolerror-constructor).

#### Example

See [Register a hook](#onbeforemodelrequest-on_before_model_request) and [Reject a Tool call](#onbeforetoolcall-on_before_tool_call) for typed wrappers of this registration method.

### onBeforeModelRequest / on_before_model_request

Register `before_model_request` using [registerHook](#registerhook-register_hook).

Node:

```typescript title="onBeforeModelRequest / on_before_model_request signature"
onBeforeModelRequest(handler: BeforeModelRequestHookHandler, options: {registryId?: string; requestTimeoutMs?: number} = {}): this
```

Python:

```python title="onBeforeModelRequest / on_before_model_request signature"
on_before_model_request(handler: BeforeModelRequestHookHandler, *, registry_id: str = "sdk-hooks", request_timeout_ms: int | None = None) -> HarnessClient
```

#### Parameters

Required `handler`: [`BeforeModelRequestHookHandler`](#beforemodelrequesthookhandler). Optional registry ID and callback timeout follow [registerHook](#registerhook-register_hook).

| Input / patch  | Contract                                                                                                                                                                                                                       |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Typed callback | [BeforeModelRequestInput](#beforemodelrequestinput): `run_id`, `phase_execution_id`, `phase`, `sections`, optional `model`, `repair_feedback`. Patch: `context_sections` (title/content pairs), `provider_options` (JSON map). |

#### Returns

| Node                                 | Python                               |
| ------------------------------------ | ------------------------------------ |
| Same client ([this](#harnessclient)) | Same [HarnessClient](#harnessclient) |

Callback decisions follow the [shared hook variants](#registerhook-register_hook).

#### Example

Tested with the configured `session-hook` binding:

Node:

```typescript title="Register a hook"
client.onBeforeModelRequest(() => ({ decision: "continue" }), {
  registryId: "session-hook",
});
```

Python:

```python title="Register a hook"
client.on_before_model_request(
    lambda _request: {"decision": "continue"}, registry_id="session-hook"
)
```

### onBeforeToolSelection / on_before_tool_selection

Register `before_tool_selection` using [registerHook](#registerhook-register_hook).

Node:

```typescript title="onBeforeToolSelection / on_before_tool_selection signature"
onBeforeToolSelection(handler: BeforeToolSelectionHookHandler, options: {registryId?: string; requestTimeoutMs?: number} = {}): this
```

Python:

```python title="onBeforeToolSelection / on_before_tool_selection signature"
on_before_tool_selection(handler: BeforeToolSelectionHookHandler, *, registry_id: str = "sdk-hooks", request_timeout_ms: int | None = None) -> HarnessClient
```

#### Parameters

Required `handler`: [`BeforeToolSelectionHookHandler`](#beforetoolselectionhookhandler). Optional registry ID and callback timeout follow [registerHook](#registerhook-register_hook).

| Input / patch  | Contract                                                                                                                                                  |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Typed callback | [BeforeToolSelectionInput](#beforetoolselectioninput): `phase`, `candidates` (`canonical_id`, `description`, `source`). Patch: `candidate_ids: string[]`. |

#### Returns

| Node                                 | Python                               |
| ------------------------------------ | ------------------------------------ |
| Same client ([this](#harnessclient)) | Same [HarnessClient](#harnessclient) |

Callback decisions follow the [shared hook variants](#registerhook-register_hook).

### onBeforeToolCall / on_before_tool_call

Register `before_tool_call` using [registerHook](#registerhook-register_hook).

Node:

```typescript title="onBeforeToolCall / on_before_tool_call signature"
onBeforeToolCall(handler: BeforeToolCallHookHandler, options: {registryId?: string; requestTimeoutMs?: number} = {}): this
```

Python:

```python title="onBeforeToolCall / on_before_tool_call signature"
on_before_tool_call(handler: BeforeToolCallHookHandler, *, registry_id: str = "sdk-hooks", request_timeout_ms: int | None = None) -> HarnessClient
```

#### Parameters

Required `handler`: [`BeforeToolCallHookHandler`](#beforetoolcallhookhandler). Optional registry ID and callback timeout follow [registerHook](#registerhook-register_hook).

| Input / patch  | Contract                                                                                               |
| -------------- | ------------------------------------------------------------------------------------------------------ |
| Typed callback | [BeforeToolCallInput](#beforetoolcallinput): `phase_id`, `tool`, `arguments`. Patch: JSON `arguments`. |

#### Returns

| Node                                 | Python                               |
| ------------------------------------ | ------------------------------------ |
| Same client ([this](#harnessclient)) | Same [HarnessClient](#harnessclient) |

Callback decisions follow the [shared hook variants](#registerhook-register_hook).

#### Example

A deny-all Tool policy for a controlled fixture; the callback deliberately returns no patch. The transport check invokes this exact callback and asserts its reject decision. Register before initialization; the SDK advertises the hook.

Node:

```typescript title="Reject a Tool call"
client.onBeforeToolCall(
  () => ({
    decision: "reject",
    reason: "Tool execution is disabled in this fixture.",
  }),
  { registryId: "fixture-tool-policy" },
);
```

Python:

```python title="Reject a Tool call"
client.on_before_tool_call(lambda _request: {
    "decision": "reject", "reason": "Tool execution is disabled in this fixture.",
}, registry_id="fixture-tool-policy")
```

### onBeforeKnowledgeRequest / on_before_knowledge_request

Register `before_knowledge_request` using [registerHook](#registerhook-register_hook).

Node:

```typescript title="onBeforeKnowledgeRequest / on_before_knowledge_request signature"
onBeforeKnowledgeRequest(handler: BeforeKnowledgeRequestHookHandler, options: {registryId?: string; requestTimeoutMs?: number} = {}): this
```

Python:

```python title="onBeforeKnowledgeRequest / on_before_knowledge_request signature"
on_before_knowledge_request(handler: BeforeKnowledgeRequestHookHandler, *, registry_id: str = "sdk-hooks", request_timeout_ms: int | None = None) -> HarnessClient
```

#### Parameters

Required `handler`: [`BeforeKnowledgeRequestHookHandler`](#beforeknowledgerequesthookhandler). Optional registry ID and callback timeout follow [registerHook](#registerhook-register_hook).

| Input / patch  | Contract                                                                                                                                                                 |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Typed callback | [BeforeKnowledgeRequestInput](#beforeknowledgerequestinput): `phase_id`, `request`. Patch: optional `document`, `query`, `top_k`, `score_threshold`, `return_citations`. |

#### Returns

| Node                                 | Python                               |
| ------------------------------------ | ------------------------------------ |
| Same client ([this](#harnessclient)) | Same [HarnessClient](#harnessclient) |

Callback decisions follow the [shared hook variants](#registerhook-register_hook).

### onAfterKnowledgeRetrieval / on_after_knowledge_retrieval

Register `after_knowledge_retrieval` using [registerHook](#registerhook-register_hook).

Node:

```typescript title="onAfterKnowledgeRetrieval / on_after_knowledge_retrieval signature"
onAfterKnowledgeRetrieval(handler: AfterKnowledgeRetrievalHookHandler, options: {registryId?: string; requestTimeoutMs?: number} = {}): this
```

Python:

```python title="onAfterKnowledgeRetrieval / on_after_knowledge_retrieval signature"
on_after_knowledge_retrieval(handler: AfterKnowledgeRetrievalHookHandler, *, registry_id: str = "sdk-hooks", request_timeout_ms: int | None = None) -> HarnessClient
```

#### Parameters

Required `handler`: [`AfterKnowledgeRetrievalHookHandler`](#afterknowledgeretrievalhookhandler). Optional registry ID and callback timeout follow [registerHook](#registerhook-register_hook).

| Input / patch  | Contract                                                                                                                                                             |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Typed callback | [AfterKnowledgeRetrievalInput](#afterknowledgeretrievalinput): `phase_id`, `result`. Patch: `content`, `results` (required `chunk_id`/`source_id`, optional `text`). |

#### Returns

| Node                                 | Python                               |
| ------------------------------------ | ------------------------------------ |
| Same client ([this](#harnessclient)) | Same [HarnessClient](#harnessclient) |

Callback decisions follow the [shared hook variants](#registerhook-register_hook).

### onBeforeMemoryRead / on_before_memory_read

Register `before_memory_read` using [registerHook](#registerhook-register_hook).

Node:

```typescript title="onBeforeMemoryRead / on_before_memory_read signature"
onBeforeMemoryRead(handler: BeforeMemoryReadHookHandler, options: {registryId?: string; requestTimeoutMs?: number} = {}): this
```

Python:

```python title="onBeforeMemoryRead / on_before_memory_read signature"
on_before_memory_read(handler: BeforeMemoryReadHookHandler, *, registry_id: str = "sdk-hooks", request_timeout_ms: int | None = None) -> HarnessClient
```

#### Parameters

Required `handler`: [`BeforeMemoryReadHookHandler`](#beforememoryreadhookhandler). Optional registry ID and callback timeout follow [registerHook](#registerhook-register_hook).

| Input / patch  | Contract                                                                                                                                                                                                                                      |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Typed callback | [BeforeMemoryReadInput](#beforememoryreadinput): `phase_id`, `package`, `space`, `scope`, `retrieval_modes`; optional `record_id`, `record_type`, `query`, `filter`, `limit`, `mode`. Patch: `query`, JSON `filter`, numeric `limit`, `mode`. |

#### Returns

| Node                                 | Python                               |
| ------------------------------------ | ------------------------------------ |
| Same client ([this](#harnessclient)) | Same [HarnessClient](#harnessclient) |

Callback decisions follow the [shared hook variants](#registerhook-register_hook).

### onBeforeMemoryWrite / on_before_memory_write

Register `before_memory_write` using [registerHook](#registerhook-register_hook).

Node:

```typescript title="onBeforeMemoryWrite / on_before_memory_write signature"
onBeforeMemoryWrite(handler: BeforeMemoryWriteHookHandler, options: {registryId?: string; requestTimeoutMs?: number} = {}): this
```

Python:

```python title="onBeforeMemoryWrite / on_before_memory_write signature"
on_before_memory_write(handler: BeforeMemoryWriteHookHandler, *, registry_id: str = "sdk-hooks", request_timeout_ms: int | None = None) -> HarnessClient
```

#### Parameters

Required `handler`: [`BeforeMemoryWriteHookHandler`](#beforememorywritehookhandler). Optional registry ID and callback timeout follow [registerHook](#registerhook-register_hook).

| Input / patch  | Contract                                                                                                                                                                             |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Typed callback | [BeforeMemoryWriteInput](#beforememorywriteinput): `phase_id`, `package`, `space`, `operation`, `record_type`, `scope`, JSON `content`; optional `record_id`. Patch: JSON `content`. |

#### Returns

| Node                                 | Python                               |
| ------------------------------------ | ------------------------------------ |
| Same client ([this](#harnessclient)) | Same [HarnessClient](#harnessclient) |

Callback decisions follow the [shared hook variants](#registerhook-register_hook).

### onBeforeMemoryOperation / on_before_memory_operation

Register `before_memory_operation` using [registerHook](#registerhook-register_hook).

Node:

```typescript title="onBeforeMemoryOperation / on_before_memory_operation signature"
onBeforeMemoryOperation(handler: BeforeMemoryOperationHookHandler, options: {registryId?: string; requestTimeoutMs?: number} = {}): this
```

Python:

```python title="onBeforeMemoryOperation / on_before_memory_operation signature"
on_before_memory_operation(handler: BeforeMemoryOperationHookHandler, *, registry_id: str = "sdk-hooks", request_timeout_ms: int | None = None) -> HarnessClient
```

#### Parameters

Required `handler`: [`BeforeMemoryOperationHookHandler`](#beforememoryoperationhookhandler). Optional registry ID and callback timeout follow [registerHook](#registerhook-register_hook).

| Input / patch  | Contract                                                                                                                                                             |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Typed callback | [BeforeMemoryOperationInput](#beforememoryoperationinput): `phase_id`, `package`, `operation`, string-map `scope`, `source_summary`. Patch: string `model_guidance`. |

#### Returns

| Node                                 | Python                               |
| ------------------------------------ | ------------------------------------ |
| Same client ([this](#harnessclient)) | Same [HarnessClient](#harnessclient) |

Callback decisions follow the [shared hook variants](#registerhook-register_hook).

[`HookPhaseSnapshot`](#hookphasesnapshot) has `phase_id`, `phase_objective`, JSON `completion`; [`BeforeModelRequestPhase`](#beforemodelrequestphase) aliases it. Model sections have `number`, `title`, `content`, `mutable`; model metadata has `provider`, `model`, optional JSON `options`. A Memory operation source summary has an `operation` summary, `referenced_spaces: string[]`, and `sources` with `space`, optional `record_type`, numeric `active_count`. The operation summary includes exact package/version, operation/type, description, trigger/inputs/targets, binding scope, and optional output/source-handling/provenance fields; [linked definitions](#types) preserve the complete shape.

## Approvals and cleanup

### onApproval / on_approval

Register `approval:controller`; only `request_approval` is dispatched.

Node:

```typescript title="onApproval / on_approval signature"
onApproval(handler: ApprovalHandler, capabilities: Partial<ApprovalCapabilities> = {}): this
```

Python:

```python title="onApproval / on_approval signature"
on_approval(handler: ApprovalHandler, capabilities: ApprovalCapabilities | None = None) -> HarnessClient
```

#### Parameters

| Parameter      | Required/default                             | Meaning                                                                                          |
| -------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `handler`      | Required [ApprovalHandler](#approvalhandler) | Receives JSON approval request.                                                                  |
| `capabilities` | `{approval: true, cancellation: false}`      | Node partial overrides; Python optional fields in [ApprovalCapabilities](#approvalcapabilities). |

#### Returns

| Node                                 | Python                               |
| ------------------------------------ | ------------------------------------ |
| Same client ([this](#harnessclient)) | Same [HarnessClient](#harnessclient) |

**Approval callback returns:** the variants in [`ApprovalHandler`](#approvalhandler) for Node; `str | dict[str, Any]` for Python. Node also accepts a Promise.

| Variant / field | Type   | Meaning                                                                                                                                                      |
| --------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Decision string | string | Wrapped as `{decision: string}`. Node's synchronous literals are `approve`, `approved`, `deny`, `denied`, `pending`; its asynchronous form accepts a string. |
| `decision`      | string | Field in an object decision; runtime validates its meaning.                                                                                                  |

The callback receives JSON. [`ApprovalCapabilities`](#approvalcapabilities) defaults to `{approval: true, cancellation: false}`; Node takes partial overrides, Python's TypedDict makes its fields optional. Automatic approval is appropriate only in a controlled fixture; apply the application's policy in a real controller.

#### Errors

Unsupported callback methods and callback failures become `host_service_callback_failed`. Machine and transport errors follow the [shared error contract](#harnessprotocolerror-constructor).

#### Example

This fixture policy denies every approval request. A real controller should examine the checkpoint and apply application policy. The transport test asserts that the string is sent as `{decision: "deny"}`.

Node:

```typescript title="Register an approval policy"
client.onApproval(() => "deny");
```

Python:

```python title="Register an approval policy"
client.on_approval(lambda _request: "deny")
```

### cancelRun / cancel_run

Send `cancel_run` to the current Session without initializing or terminating the process. Takes no parameters.

Node:

```typescript title="cancelRun / cancel_run signature"
cancelRun(): Promise<HarnessJsonValue>
```

Python:

```python title="cancelRun / cancel_run signature"
cancel_run() -> JsonValue
```

#### Returns

| Node                                                 | Python                  |
| ---------------------------------------------------- | ----------------------- |
| [Promise&lt;HarnessJsonValue&gt;](#harnessjsonvalue) | [JsonValue](#jsonvalue) |

Cancellation acknowledgment, not the completed Run result.

A Node caller can keep the Run Promise pending while awaiting cancellation. A Python caller must request cancellation from another thread or suitable signal handler while `run` blocks. Await/join the Run outcome after requesting cancellation. Do not substitute a Python response timeout for cancellation, and do not call `shutdown` before collecting the result you need. A `finally` block should attempt `shutdown` and call `stop` even if shutdown fails, as in the readiness sample.

#### Errors

Machine and transport errors follow the [shared error contract](#harnessprotocolerror-constructor).

#### Example

The deterministic model callback signals `modelStarted` (a Promise) / `model_started` (a `threading.Event`) when entered, then pauses briefly so cancellation can be exercised without a provider request. Import Python `ThreadPoolExecutor` and `HarnessProtocolError`. The Run fails with code `run_failed`; cancellation itself does not close the Session.

Node:

```typescript title="Cancel an active Run"
const pending = client.startRun("Wait for cancellation.").then(
  (result) => result.status,
  (error: HarnessProtocolError) => error.code,
);
await modelStarted;
await client.cancelRun();
console.log(await pending);
```

Python:

```python title="Cancel an active Run"
with ThreadPoolExecutor(max_workers=1) as pool:
    pending = pool.submit(client.start_run, "Wait for cancellation.")
    if not model_started.wait(5):
        raise TimeoutError("Model callback did not start")
    client.cancel_run()
    try:
        print(pending.result()["status"])
    except HarnessProtocolError as error:
        print(error.code)
```

### shutdown

Ask the CLI to shut down, then close stdin. Takes no parameters.

Node:

```typescript title="shutdown signature"
shutdown(): Promise<HarnessJsonValue>
```

Python:

```python title="shutdown signature"
shutdown() -> JsonValue
```

#### Returns

| Node                                                 | Python                  |
| ---------------------------------------------------- | ----------------------- |
| [Promise&lt;HarnessJsonValue&gt;](#harnessjsonvalue) | [JsonValue](#jsonvalue) |

Without a child, returns `{shutdown: true}`.

#### Errors

Machine and transport errors follow the [shared error contract](#harnessprotocolerror-constructor).

#### Example

The [preflight](#preflight) and [Run](#run) examples attempt shutdown in `finally`, then stop even if shutdown fails.

### stop

Terminate the child (SIGTERM / `Popen.terminate`) and release its reference. Takes no parameters; does not wait for exit or acknowledge shutdown. Create a fresh client for a new Session.

Node:

```typescript title="stop signature"
stop(): void
```

Python:

```python title="stop signature"
stop() -> None
```

#### Example

For an already-created client, attempt graceful shutdown and always release the child process. The same cleanup belongs in the application’s outer `finally` block.

Node:

```typescript title="Close a Session"
try {
  await client.shutdown();
} finally {
  client.stop();
}
```

Python:

```python title="Close a Session"
try:
    client.shutdown()
finally:
    client.stop()
```

## Process helpers

These helpers serve a **separate process-service** protocol over newline-delimited JSON. They do not create a Harness client or register a callback with an existing Session. Configure a process implementation in the Harness file.

### serveKnowledgeRuntimeProcess / serve_knowledge_runtime_process

Serve Knowledge retrieval requests over the process-service protocol until input EOF.

The declaration blocks include both process helpers; Python omits `self` because these are module functions.

Node:

```typescript title="Process helper declarations"
serveKnowledgeRuntimeProcess(
  registryId: string, handler: KnowledgeRuntimeHandler,
  capabilities: KnowledgeProviderCapabilities,
  options?: KnowledgeRuntimeProcessOptions
): Promise<void>
serveMemoryRuntimeProcess(
  registryId: string, handler: MemoryRuntimeHandler,
  capabilities: MemoryProviderCapabilities,
  options?: KnowledgeRuntimeProcessOptions
): Promise<void>
```

Python:

```python title="Process helper declarations"
serve_knowledge_runtime_process(
    registry_id: str, handler: KnowledgeRuntimeHandler,
    capabilities: KnowledgeProviderCapabilities, *,
    input_stream: TextIO | None = None, output_stream: TextIO | None = None,
    ready: bool = True,
) -> None
serve_memory_runtime_process(
    registry_id: str, handler: MemoryRuntimeHandler,
    capabilities: MemoryProviderCapabilities, *,
    input_stream: TextIO | None = None, output_stream: TextIO | None = None,
    ready: bool = True,
) -> None
```

#### Parameters

| Parameter                          | Required/default              | Meaning                                                                                                    |
| ---------------------------------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `registryId` / `registry_id`       | Required string               | Advertised in initialization response.                                                                     |
| `handler`                          | Required typed callback       | Knowledge takes extracted request; Memory takes `(method, payload)`. Same return shapes as host callbacks. |
| `capabilities`                     | Required role-specific object | Included with `registry_id` and `ready` in initialization result.                                          |
| `options.input` / `input_stream`   | stdin                         | Node readable stream / Python `TextIO`.                                                                    |
| `options.output` / `output_stream` | stdout                        | Node writable stream / Python `TextIO`; reserve stdout for protocol frames.                                |
| `options.ready` / `ready`          | `true` / `True`               | Initialization readiness advertisement.                                                                    |

#### Returns

| Node                         | Python                              |
| ---------------------------- | ----------------------------------- |
| `Promise<void>` on input EOF | Blocks until input EOF, then `None` |

Replies to process initialization and `retrieve` requests with the [Knowledge callback result](#registerknowledgeruntime-register_knowledge_runtime).

#### Errors

[`KnowledgeRuntimeProcessOptions`](#knowledgeruntimeprocessoptions) is the Node options type for **both** helpers: `{input?: NodeJS.ReadableStream, output?: NodeJS.WritableStream, ready?: boolean}`. Helpers run until input EOF; Node resolves `Promise<void>`, Python blocks then returns `None`. Both answer `initialize` and role-specific requests (`retrieve` or the six Memory methods). Unsupported protocol/version/service/kind/method, invalid JSON, or callback exceptions yield `knowledge_runtime_error` / `memory_runtime_error` frames with `retryable: false`, then the input loop continues; stream I/O failures may propagate. Helpers have no callback timeout option. See [Harness protocols](/docs/v0.2/reference/harness-protocols) for exact envelopes and framing.

#### Example

In a process implementation configured by Harness, import this helper from the SDK and supply an existing `knowledgeHandler` / `knowledge_handler` and `knowledgeCapabilities` / `knowledge_capabilities`. The helper owns stdin/stdout until EOF. Diagnostics must use stderr.

Node:

```typescript title="Serve a Knowledge process"
await serveKnowledgeRuntimeProcess(
  "fixture-kb",
  knowledgeHandler,
  knowledgeCapabilities,
);
```

Python:

```python title="Serve a Knowledge process"
serve_knowledge_runtime_process("fixture-kb", knowledge_handler, knowledge_capabilities)
```

### serveMemoryRuntimeProcess / serve_memory_runtime_process

Serve Memory runtime requests over the process-service protocol until input EOF.

Node:

```typescript title="serveMemoryRuntimeProcess / serve_memory_runtime_process signature"
serveMemoryRuntimeProcess(registryId: string, handler: MemoryRuntimeHandler, capabilities: MemoryProviderCapabilities, options: KnowledgeRuntimeProcessOptions = {}): Promise<void>
```

Python:

```python title="serveMemoryRuntimeProcess / serve_memory_runtime_process signature"
serve_memory_runtime_process(registry_id: str, handler: MemoryRuntimeHandler, capabilities: MemoryProviderCapabilities, *, input_stream: TextIO | None = None, output_stream: TextIO | None = None, ready: bool = True) -> None
```

#### Parameters

Same registry ID, input/output streams and readiness options as [the Knowledge process helper](#serveknowledgeruntimeprocess-serve_knowledge_runtime_process); required [`handler: MemoryRuntimeHandler`](#memoryruntimehandler) and [`capabilities: MemoryProviderCapabilities`](#memoryprovidercapabilities) use the [Memory callback contract](#registermemoryruntime-register_memory_runtime).

#### Returns

| Node                         | Python                              |
| ---------------------------- | ----------------------------------- |
| `Promise<void>` on input EOF | Blocks until input EOF, then `None` |

Answers initialization and all six Memory methods.

#### Errors

Same [process error handling](#serveknowledgeruntimeprocess-serve_knowledge_runtime_process), using `memory_runtime_error` and `retryable: false`.

#### Example

In a configured process implementation, supply the application’s existing Memory handler and capability advertisement. This helper owns stdin/stdout until EOF; it does not provision a database.

Node:

```typescript title="Serve a Memory process"
await serveMemoryRuntimeProcess(
  "fixture-memory",
  memoryHandler,
  memoryCapabilities,
);
```

Python:

```python title="Serve a Memory process"
serve_memory_runtime_process("fixture-memory", memory_handler, memory_capabilities)
```

## Shared errors

### HarnessProtocolError constructor

Represents a CLI error frame; Python subclasses `RuntimeError`.

Node:

```typescript title="HarnessProtocolError constructor signature"
new HarnessProtocolError(error: HarnessMachineError)
```

Python:

```python title="HarnessProtocolError constructor signature"
HarnessProtocolError(code: str, message: str) -> None
```

#### Parameters

| Parameter                | Type                                        | Meaning                                     |
| ------------------------ | ------------------------------------------- | ------------------------------------------- |
| Node `error`             | [HarnessMachineError](#harnessmachineerror) | Required `{code: string, message: string}`. |
| Python `code`, `message` | string                                      | Both required.                              |

#### Returns

| Field                                | Type   | Meaning             |
| ------------------------------------ | ------ | ------------------- |
| `code`                               | string | Machine error code. |
| Node `message` / Python `str(error)` | string | Error description.  |

| Failure                         | Node                                                                                                       | Python                                                                                                        |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| CLI error frame                 | [HarnessProtocolError](#harnessprotocolerror), `.code` and `.message`; constructor takes `{code, message}` | `HarnessProtocolError(RuntimeError)`, `.code` and `str(error)`; constructor takes `(code: str, message: str)` |
| Event wait deadline             | `Error("Timed out waiting for Harness event")`                                                             | `TimeoutError` with that message                                                                              |
| Request wait deadline           | No general SDK deadline                                                                                    | `queue.Empty` after `request_timeout_seconds`; does not itself cancel the Run                                 |
| Invalid JSON / protocol/version | Transport fails; pending requests reject with parsing error or `Error`                                     | Transport fails; pending requests raise parsing error or `RuntimeError`                                       |
| Process exit during request     | Pending requests reject with exit code/signal error                                                        | Pending requests raise `RuntimeError` with exit code                                                          |
| Host callback throws/times out  | Error response `host_service_callback_failed`                                                              | Error response `host_service_callback_failed`; timeout does not forcibly terminate callback thread            |

Transport failures terminate the child and reject pending work. Create a fresh client after failure; neither client resets Session/registration state for reliable reuse after stopping. Node event-wait deadlines are independent of Run completion; Python's wait polls buffered events until its deadline. Python pipes CLI stderr but does not provide a public drain/listener API.

## Runnable Templates

Templates package a host application; they add no methods to [`HarnessClient`](#harnessclient). Use the [SDK host guide](/docs/v0.2/run/node), [Python host guide](/docs/v0.2/run/python), and [examples catalog](/docs/v0.2/examples) for complete runnable systems and their installation requirements. Package inspection/loading is documented separately in the [Node SDK](/docs/v0.2/reference/sdk/node), [Python SDK](/docs/v0.2/reference/sdk/python), and [discovery contract](/docs/v0.2/reference/sdk/discovery).

## Types

**Tested with:** Node and Python SDKs 0.1.18; CLI 0.1.48. Definition links pin the verified source revisions.

Named types in parameter and return tables link here. Definitions below preserve the published Node declarations; pinned Python links identify matching root exports or module-level definitions. `?` marks optional TypeScript fields; Python uses `NotRequired` / `total=False`. Types alone do not validate JSON. The method-specific field tables above explain return semantics.

### AfterKnowledgeRetrievalDecision

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L342). Python: [`AfterKnowledgeRetrievalDecision`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L361) (`agentpm`).

```typescript title="AfterKnowledgeRetrievalDecision declaration"
export type AfterKnowledgeRetrievalDecision =
  HookDecision<AfterKnowledgeRetrievalPatch>;
```

### AfterKnowledgeRetrievalHookHandler

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L344). Python: [`AfterKnowledgeRetrievalHookHandler`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L362) (`agentpm`).

```typescript title="AfterKnowledgeRetrievalHookHandler declaration"
export type AfterKnowledgeRetrievalHookHandler = HookHandler<
  AfterKnowledgeRetrievalInput,
  AfterKnowledgeRetrievalPatch
>;
```

### AfterKnowledgeRetrievalInput

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L326). Python: [`AfterKnowledgeRetrievalInput`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L340) (`agentpm`).

```typescript title="AfterKnowledgeRetrievalInput declaration"
export type AfterKnowledgeRetrievalInput = {
  phase_id: string;
  result: KnowledgeRuntimeResult;
};
```

### AfterKnowledgeRetrievalPatch

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L337). Python: [`AfterKnowledgeRetrievalPatch`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L351) (`agentpm`).

```typescript title="AfterKnowledgeRetrievalPatch declaration"
export type AfterKnowledgeRetrievalPatch = {
  content?: string;
  results?: AfterKnowledgeRetrievalResultPatch[];
};
```

### AfterKnowledgeRetrievalResultPatch

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L331). Python: [`AfterKnowledgeRetrievalResultPatch`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L345) (`agentpm`).

```typescript title="AfterKnowledgeRetrievalResultPatch declaration"
export type AfterKnowledgeRetrievalResultPatch = {
  chunk_id: string;
  source_id: string;
  text?: string;
};
```

### AgentpmServiceEnvelope

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L577). Python: No named Python type; JSON dictionaries / method annotations.

```typescript title="AgentpmServiceEnvelope declaration"
export type AgentpmServiceEnvelope = {
  protocol: typeof SERVICE_PROTOCOL;
  version: typeof SERVICE_VERSION;
  kind: AgentpmServiceFrameKind;
  id?: string;
  service: HarnessServiceRole | string;
  method?: string;
  payload?: HarnessJsonValue;
  result?: HarnessJsonValue;
  error?: AgentpmServiceError;
};
```

### AgentpmServiceError

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L571). Python: No named Python type; JSON dictionaries / method annotations.

```typescript title="AgentpmServiceError declaration"
export type AgentpmServiceError = {
  code: string;
  message: string;
  retryable?: boolean;
};
```

### AgentpmServiceFrameKind

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L563). Python: [`AgentpmServiceFrameKind`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L35) (`agentpm.harness`).

```typescript title="AgentpmServiceFrameKind declaration"
export type AgentpmServiceFrameKind =
  | "initialize"
  | "initialized"
  | "request"
  | "response"
  | "event"
  | "error";
```

### ApprovalCapabilities

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L188). Python: [`ApprovalCapabilities`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L190) (`agentpm`).

```typescript title="ApprovalCapabilities declaration"
export type ApprovalCapabilities = {
  approval: true;
  cancellation?: boolean;
};
```

### ApprovalHandler

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L448). Python: [`ApprovalHandler`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L45) (`agentpm.harness`).

```typescript title="ApprovalHandler declaration"
export type ApprovalHandler = (request: HarnessJsonValue) =>
  | {
      decision: string;
    }
  | "approve"
  | "approved"
  | "deny"
  | "denied"
  | "pending"
  | Promise<string | { decision: string }>;
```

### BeforeKnowledgeRequestDecision

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L319). Python: [`BeforeKnowledgeRequestDecision`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L334) (`agentpm`).

```typescript title="BeforeKnowledgeRequestDecision declaration"
export type BeforeKnowledgeRequestDecision =
  HookDecision<BeforeKnowledgeRequestPatch>;
```

### BeforeKnowledgeRequestHookHandler

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L321). Python: [`BeforeKnowledgeRequestHookHandler`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L335) (`agentpm`).

```typescript title="BeforeKnowledgeRequestHookHandler declaration"
export type BeforeKnowledgeRequestHookHandler = HookHandler<
  BeforeKnowledgeRequestInput,
  BeforeKnowledgeRequestPatch
>;
```

### BeforeKnowledgeRequestInput

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L306). Python: [`BeforeKnowledgeRequestInput`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L316) (`agentpm`).

```typescript title="BeforeKnowledgeRequestInput declaration"
export type BeforeKnowledgeRequestInput = {
  phase_id: string;
  request: KnowledgeRuntimeRequest;
};
```

### BeforeKnowledgeRequestPatch

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L311). Python: [`BeforeKnowledgeRequestPatch`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L321) (`agentpm`).

```typescript title="BeforeKnowledgeRequestPatch declaration"
export type BeforeKnowledgeRequestPatch = {
  document?: string;
  query?: string;
  top_k?: number;
  score_threshold?: number;
  return_citations?: boolean;
};
```

### BeforeMemoryOperationDecision

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L437). Python: [`BeforeMemoryOperationDecision`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L467) (`agentpm`).

```typescript title="BeforeMemoryOperationDecision declaration"
export type BeforeMemoryOperationDecision =
  HookDecision<BeforeMemoryOperationPatch>;
```

### BeforeMemoryOperationHookHandler

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L439). Python: [`BeforeMemoryOperationHookHandler`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L468) (`agentpm`).

```typescript title="BeforeMemoryOperationHookHandler declaration"
export type BeforeMemoryOperationHookHandler = HookHandler<
  BeforeMemoryOperationInput,
  BeforeMemoryOperationPatch
>;
```

### BeforeMemoryOperationInput

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L396). Python: [`BeforeMemoryOperationInput`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L450) (`agentpm`).

```typescript title="BeforeMemoryOperationInput declaration"
export type BeforeMemoryOperationInput = {
  phase_id: string;
  package: string;
  operation: string;
  scope: Record<string, string>;
  source_summary: BeforeMemoryOperationSourceSummary;
};
```

### BeforeMemoryOperationPatch

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L433). Python: [`BeforeMemoryOperationPatch`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L458) (`agentpm`).

```typescript title="BeforeMemoryOperationPatch declaration"
export type BeforeMemoryOperationPatch = {
  model_guidance?: string;
};
```

### BeforeMemoryOperationSource

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L427). Python: [`BeforeMemoryOperationSource`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L421) (`agentpm`).

```typescript title="BeforeMemoryOperationSource declaration"
export type BeforeMemoryOperationSource = {
  space: string;
  record_type?: string;
  active_count: number;
};
```

### BeforeMemoryOperationSourceSummary

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L404). Python: [`BeforeMemoryOperationSourceSummary`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L444) (`agentpm`).

```typescript title="BeforeMemoryOperationSourceSummary declaration"
export type BeforeMemoryOperationSourceSummary = {
  operation: BeforeMemoryOperationSummary;
  referenced_spaces: string[];
  sources: BeforeMemoryOperationSource[];
};
```

### BeforeMemoryOperationSummary

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L410). Python: [`BeforeMemoryOperationSummary`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L427) (`agentpm`).

```typescript title="BeforeMemoryOperationSummary declaration"
export type BeforeMemoryOperationSummary = {
  package: string;
  package_version: string;
  operation: string;
  operation_type: "transform" | "consolidate" | "delete" | string;
  description: string;
  trigger: HarnessJsonValue;
  inputs: HarnessJsonValue;
  output?: HarnessJsonValue;
  targets: HarnessJsonValue;
  source_handling?:
    | "retain"
    | "retain_until_expiration"
    | "delete_after_success"
    | string;
  output_mode?: "create" | "replace_input" | string;
  preserve_provenance?: boolean;
  cascade_derived_records?: boolean;
  binding_scope: string;
};
```

### BeforeMemoryReadDecision

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L370). Python: [`BeforeMemoryReadDecision`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L393) (`agentpm`).

```typescript title="BeforeMemoryReadDecision declaration"
export type BeforeMemoryReadDecision = HookDecision<BeforeMemoryReadPatch>;
```

### BeforeMemoryReadHookHandler

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L372). Python: [`BeforeMemoryReadHookHandler`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L394) (`agentpm`).

```typescript title="BeforeMemoryReadHookHandler declaration"
export type BeforeMemoryReadHookHandler = HookHandler<
  BeforeMemoryReadInput,
  BeforeMemoryReadPatch
>;
```

### BeforeMemoryReadInput

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L349). Python: [`BeforeMemoryReadInput`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L367) (`agentpm`).

```typescript title="BeforeMemoryReadInput declaration"
export type BeforeMemoryReadInput = {
  phase_id: string;
  package: string;
  space: string;
  scope: HarnessJsonValue;
  record_id?: string;
  record_type?: string;
  query?: string;
  filter?: HarnessJsonValue;
  limit?: number;
  mode?: string;
  retrieval_modes: string[];
};
```

### BeforeMemoryReadPatch

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L363). Python: [`BeforeMemoryReadPatch`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L381) (`agentpm`).

```typescript title="BeforeMemoryReadPatch declaration"
export type BeforeMemoryReadPatch = {
  query?: string;
  filter?: HarnessJsonValue;
  limit?: number;
  mode?: string;
};
```

### BeforeMemoryWriteDecision

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L389). Python: [`BeforeMemoryWriteDecision`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L417) (`agentpm`).

```typescript title="BeforeMemoryWriteDecision declaration"
export type BeforeMemoryWriteDecision = HookDecision<BeforeMemoryWritePatch>;
```

### BeforeMemoryWriteHookHandler

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L391). Python: [`BeforeMemoryWriteHookHandler`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L418) (`agentpm`).

```typescript title="BeforeMemoryWriteHookHandler declaration"
export type BeforeMemoryWriteHookHandler = HookHandler<
  BeforeMemoryWriteInput,
  BeforeMemoryWritePatch
>;
```

### BeforeMemoryWriteInput

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L374). Python: [`BeforeMemoryWriteInput`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L397) (`agentpm`).

```typescript title="BeforeMemoryWriteInput declaration"
export type BeforeMemoryWriteInput = {
  phase_id: string;
  package: string;
  space: string;
  operation: string;
  record_type: string;
  record_id?: string;
  scope: HarnessJsonValue;
  content: HarnessJsonValue;
};
```

### BeforeMemoryWritePatch

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L385). Python: [`BeforeMemoryWritePatch`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L408) (`agentpm`).

```typescript title="BeforeMemoryWritePatch declaration"
export type BeforeMemoryWritePatch = {
  content?: HarnessJsonValue;
};
```

### BeforeModelRequestContextSection

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L253). Python: [`BeforeModelRequestContextSection`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L250) (`agentpm.harness`).

```typescript title="BeforeModelRequestContextSection declaration"
export type BeforeModelRequestContextSection = {
  title: string;
  content: string;
};
```

### BeforeModelRequestDecision

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L263). Python: [`BeforeModelRequestDecision`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L265) (`agentpm`).

```typescript title="BeforeModelRequestDecision declaration"
export type BeforeModelRequestDecision = HookDecision<BeforeModelRequestPatch>;
```

### BeforeModelRequestHookHandler

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L265). Python: [`BeforeModelRequestHookHandler`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L266) (`agentpm`).

```typescript title="BeforeModelRequestHookHandler declaration"
export type BeforeModelRequestHookHandler = HookHandler<
  BeforeModelRequestInput,
  BeforeModelRequestPatch
>;
```

### BeforeModelRequestInput

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L244). Python: [`BeforeModelRequestInput`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L241) (`agentpm`).

```typescript title="BeforeModelRequestInput declaration"
export type BeforeModelRequestInput = {
  run_id: string;
  phase_execution_id: string;
  phase: BeforeModelRequestPhase;
  model?: BeforeModelRequestModel;
  sections: BeforeModelRequestSection[];
  repair_feedback?: string;
};
```

### BeforeModelRequestModel

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L231). Python: [`BeforeModelRequestModel`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L228) (`agentpm.harness`).

```typescript title="BeforeModelRequestModel declaration"
export type BeforeModelRequestModel = {
  provider: string;
  model: string;
  options?: HarnessJsonValue;
};
```

### BeforeModelRequestPatch

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L258). Python: [`BeforeModelRequestPatch`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L255) (`agentpm`).

```typescript title="BeforeModelRequestPatch declaration"
export type BeforeModelRequestPatch = {
  context_sections?: BeforeModelRequestContextSection[];
  provider_options?: Record<string, HarnessJsonValue>;
};
```

### BeforeModelRequestPhase

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L229). Python: No named Python type; JSON dictionaries / method annotations.

```typescript title="BeforeModelRequestPhase declaration"
export type BeforeModelRequestPhase = HookPhaseSnapshot;
```

### BeforeModelRequestSection

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L237). Python: [`BeforeModelRequestSection`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L234) (`agentpm.harness`).

```typescript title="BeforeModelRequestSection declaration"
export type BeforeModelRequestSection = {
  number: number;
  title: string;
  content: string;
  mutable: boolean;
};
```

### BeforeToolCallDecision

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L302). Python: [`BeforeToolCallDecision`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L312) (`agentpm`).

```typescript title="BeforeToolCallDecision declaration"
export type BeforeToolCallDecision = HookDecision<BeforeToolCallPatch>;
```

### BeforeToolCallHookHandler

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L304). Python: [`BeforeToolCallHookHandler`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L313) (`agentpm`).

```typescript title="BeforeToolCallHookHandler declaration"
export type BeforeToolCallHookHandler = HookHandler<
  BeforeToolCallInput,
  BeforeToolCallPatch
>;
```

### BeforeToolCallInput

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L292). Python: [`BeforeToolCallInput`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L297) (`agentpm`).

```typescript title="BeforeToolCallInput declaration"
export type BeforeToolCallInput = {
  phase_id: string;
  tool: string;
  arguments: HarnessJsonValue;
};
```

### BeforeToolCallPatch

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L298). Python: [`BeforeToolCallPatch`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L303) (`agentpm`).

```typescript title="BeforeToolCallPatch declaration"
export type BeforeToolCallPatch = {
  arguments?: HarnessJsonValue;
};
```

### BeforeToolSelectionCandidate

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L270). Python: [`BeforeToolSelectionCandidate`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L271) (`agentpm.harness`).

```typescript title="BeforeToolSelectionCandidate declaration"
export type BeforeToolSelectionCandidate = {
  canonical_id: string;
  description: string;
  source: string;
};
```

### BeforeToolSelectionDecision

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L285). Python: [`BeforeToolSelectionDecision`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L291) (`agentpm`).

```typescript title="BeforeToolSelectionDecision declaration"
export type BeforeToolSelectionDecision =
  HookDecision<BeforeToolSelectionPatch>;
```

### BeforeToolSelectionHookHandler

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L287). Python: [`BeforeToolSelectionHookHandler`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L292) (`agentpm`).

```typescript title="BeforeToolSelectionHookHandler declaration"
export type BeforeToolSelectionHookHandler = HookHandler<
  BeforeToolSelectionInput,
  BeforeToolSelectionPatch
>;
```

### BeforeToolSelectionInput

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L276). Python: [`BeforeToolSelectionInput`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L277) (`agentpm`).

```typescript title="BeforeToolSelectionInput declaration"
export type BeforeToolSelectionInput = {
  phase: HookPhaseSnapshot;
  candidates: BeforeToolSelectionCandidate[];
};
```

### BeforeToolSelectionPatch

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L281). Python: [`BeforeToolSelectionPatch`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L282) (`agentpm`).

```typescript title="BeforeToolSelectionPatch declaration"
export type BeforeToolSelectionPatch = {
  candidate_ids?: string[];
};
```

### EmbeddingProviderCapabilities

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L147). Python: [`EmbeddingProviderCapabilities`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L162) (`agentpm`).

```typescript title="EmbeddingProviderCapabilities declaration"
export type EmbeddingProviderCapabilities = {
  embedding_spaces: EmbeddingSpaceCapability[];
};
```

### EmbeddingProviderHandler

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L483). Python: [`EmbeddingProviderHandler`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L67) (`agentpm`).

```typescript title="EmbeddingProviderHandler declaration"
export type EmbeddingProviderHandler = (
  request: EmbeddingProviderRequest,
) => EmbeddingProviderResult | Promise<EmbeddingProviderResult>;
```

### EmbeddingProviderRequest

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L463). Python: [`EmbeddingProviderRequest`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L49) (`agentpm`).

```typescript title="EmbeddingProviderRequest declaration"
export type EmbeddingProviderRequest = {
  provider: string;
  model: string;
  dimensions: number;
  normalized: boolean;
  text: string;
};
```

### EmbeddingProviderResult

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L471). Python: [`EmbeddingProviderResult`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L66) (`agentpm`).

```typescript title="EmbeddingProviderResult declaration"
export type EmbeddingProviderResult =
  | number[]
  | {
      vector?: number[];
      values?: number[];
      provider?: string;
      model?: string;
      dimensions?: number;
      normalized?: boolean;
      [key: string]: HarnessJsonValue | undefined;
    };
```

### EmbeddingSpaceCapability

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L140). Python: [`EmbeddingSpaceCapability`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L155) (`agentpm`).

```typescript title="EmbeddingSpaceCapability declaration"
export type EmbeddingSpaceCapability = {
  provider: string;
  model: string;
  dimensions: number;
  normalized: boolean;
};
```

### GenericHookDecision

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L444). Python: No named Python type; JSON dictionaries / method annotations.

```typescript title="GenericHookDecision declaration"
export type GenericHookDecision = HookDecision;
```

### GenericHookHandler

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L446). Python: No named Python type; JSON dictionaries / method annotations.

```typescript title="GenericHookHandler declaration"
export type GenericHookHandler<TInput = HarnessJsonValue> = HookHandler<TInput>;
```

### HarnessClient

Client object returned by the constructor and registration helpers; Node `this` refers to the same client. See the [constructor and options](#harnessclient-constructor) and the capability groups for its public methods. `Harness` is an alias of this class in both packages.

### HarnessClientOptions

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L97). Python: No named Python type; JSON dictionaries / method annotations.

```typescript title="HarnessClientOptions declaration"
export type HarnessClientOptions = {
  agentpmPath?: string;
  args?: string[];
  /**
   * Agent selector passed to `agentpm harness`.
   *
   * This may be a local Agent name from the workspace lock, such as `consumer-1`, or an
   * installed Agent package ref, such as `@scope/name@1.2.3`. Omit it to use
   * Harness workspace discovery/default Agent selection.
   */
  agent?: string;
  configPath?: string;
  stateDir?: string;
  scopes?: Record<string, string>;
  cwd?: string;
  env?: Record<string, string>;
};
```

### HarnessEvent

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L45). Python: No named Python type; JSON dictionaries / method annotations.

```typescript title="HarnessEvent declaration"
export type HarnessEvent = {
  event_type?: string;
  payload?: HarnessJsonValue;
  [key: string]: HarnessJsonValue | undefined;
};
```

### HarnessFrameKind

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L11). Python: No named Python type; JSON dictionaries / method annotations.

```typescript title="HarnessFrameKind declaration"
export type HarnessFrameKind = "request" | "response" | "event" | "error";
```

### HarnessHookId

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L12). Python: [`HarnessHookId`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L24) (`agentpm.harness`).

```typescript title="HarnessHookId declaration"
export type HarnessHookId =
  | "before_model_request"
  | "before_tool_selection"
  | "before_tool_call"
  | "before_knowledge_request"
  | "after_knowledge_retrieval"
  | "before_memory_read"
  | "before_memory_write"
  | "before_memory_operation";
```

### HarnessJsonPrimitive

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L5). Python: No separate primitive alias; see `agentpm.harness.JsonValue`.

```typescript title="HarnessJsonPrimitive declaration"
export type HarnessJsonPrimitive = string | number | boolean | null;
```

### HarnessJsonValue

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L6). Python: [`JsonValue`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L14) (`agentpm.harness`).

```typescript title="HarnessJsonValue declaration"
export type HarnessJsonValue =
  | HarnessJsonPrimitive
  | { [key: string]: HarnessJsonValue }
  | HarnessJsonValue[];
```

### HarnessMachineError

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L40). Python: No named Python type; JSON dictionaries / method annotations.

```typescript title="HarnessMachineError declaration"
export type HarnessMachineError = {
  code: string;
  message: string;
};
```

### HarnessMachineFrame

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L30). Python: No named Python type; JSON dictionaries / method annotations.

```typescript title="HarnessMachineFrame declaration"
export type HarnessMachineFrame = {
  protocol: "agentpm-harness-machine";
  version: 1;
  kind: HarnessFrameKind;
  id?: string;
  method?: string;
  payload?: HarnessJsonValue;
  error?: HarnessMachineError;
};
```

### HarnessPreflightReport

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L54). Python: No named Python type; JSON dictionaries / method annotations.

```typescript title="HarnessPreflightReport declaration"
export type HarnessPreflightReport = {
  status?: string;
  supported_standards?: HarnessSupportedStandard[];
  apds?: HarnessJsonValue;
  harness_support?: string;
  local_readiness?: string;
  diagnostics?: HarnessJsonValue[];
};
```

### HarnessPreflightResult

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L63). Python: No named Python type; JSON dictionaries / method annotations.

```typescript title="HarnessPreflightResult declaration"
export type HarnessPreflightResult = {
  status?: string;
  supported_standards?: HarnessSupportedStandard[];
  /** Current CLI preflight response envelope; retained without flattening. */
  report?: HarnessPreflightReport;
  [key: string]: HarnessJsonValue | undefined;
};
```

### HarnessProtocolError

Error class with string `code` and message; Python subclasses `RuntimeError`. See its [constructor and error contract](#harnessprotocolerror-constructor).

### HarnessRunResult

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L71). Python: No named Python type; JSON dictionaries / method annotations.

```typescript title="HarnessRunResult declaration"
export type HarnessRunResult = {
  status: string;
  output?: HarnessJsonValue;
  report?: HarnessJsonValue;
};
```

### HarnessServiceRole

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L22). Python: [`HarnessServiceRole`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L34) (`agentpm.harness`).

```typescript title="HarnessServiceRole declaration"
export type HarnessServiceRole =
  | "model"
  | "embedding"
  | "hook"
  | "knowledge"
  | "memory"
  | "approval";
```

### HarnessSessionInfo

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L77). Python: No named Python type; JSON dictionaries / method annotations.

```typescript title="HarnessSessionInfo declaration"
export type HarnessSessionInfo = {
  session?: HarnessJsonValue;
  preflight?: HarnessPreflightResult;
  required_host_services?: HostServiceRegistration[];
  [key: string]: unknown;
};
```

### HarnessSupportedStandard

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L52). Python: [`HarnessSupportedStandard`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L17) (`agentpm`).

```typescript title="HarnessSupportedStandard declaration"
export type HarnessSupportedStandard = { id: string; version: string };
```

### HookCapabilities

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L193). Python: [`HookCapabilities`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L195) (`agentpm.harness`).

```typescript title="HookCapabilities declaration"
export type HookCapabilities = {
  hooks: HarnessHookId[];
};
```

### HookContinueDecision

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L204). Python: [`HookContinueDecision`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L208) (`agentpm.harness`).

```typescript title="HookContinueDecision declaration"
export type HookContinueDecision<
  TPatch extends object = Record<string, HarnessJsonValue>,
> = {
  decision: "continue";
  patch?: TPatch;
};
```

### HookDecision

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L214). Python: [`HookDecision`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L218) (`agentpm`).

```typescript title="HookDecision declaration"
export type HookDecision<
  TPatch extends object = Record<string, HarnessJsonValue>,
> = HookContinueDecision<TPatch> | HookRejectDecision;
```

### HookHandler

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L218). Python: [`HookHandler`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L219) (`agentpm.harness`).

```typescript title="HookHandler declaration"
export type HookHandler<
  TInput = HarnessJsonValue,
  TPatch extends object = Record<string, HarnessJsonValue>,
> = (
  input: TInput,
) => HookDecision<TPatch> | void | Promise<HookDecision<TPatch> | void>;
```

### HookPhaseSnapshot

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L223). Python: [`HookPhaseSnapshot`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L222) (`agentpm.harness`).

```typescript title="HookPhaseSnapshot declaration"
export type HookPhaseSnapshot = {
  phase_id: string;
  phase_objective: string;
  completion: HarnessJsonValue;
};
```

### HookRejectDecision

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L209). Python: [`HookRejectDecision`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L213) (`agentpm.harness`).

```typescript title="HookRejectDecision declaration"
export type HookRejectDecision = {
  decision: "reject";
  reason: string;
};
```

### HostProviderCapabilities

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L197). Python: [`HostProviderCapabilities`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L199) (`agentpm`).

```typescript title="HostProviderCapabilities declaration"
export type HostProviderCapabilities =
  | ModelProviderCapabilityOverrides
  | EmbeddingProviderCapabilities
  | KnowledgeProviderCapabilities
  | MemoryProviderCapabilities
  | Record<string, HarnessJsonValue>;
```

### HostServiceHandler

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L122). Python: [`HostServiceHandler`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L44) (`agentpm.harness`).

```typescript title="HostServiceHandler declaration"
export type HostServiceHandler = (
  request: HostServiceRequest,
) => HarnessJsonValue | Promise<HarnessJsonValue>;
```

### HostServiceRegistration

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L84). Python: [`HostServiceRegistration`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L132) (`agentpm`).

```typescript title="HostServiceRegistration declaration"
export type HostServiceRegistration = {
  role: HarnessServiceRole;
  registry_id: string;
};
```

### HostServiceRegistrationResult

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L89). Python: [`HostServiceRegistrationResult`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L137) (`agentpm`).

```typescript title="HostServiceRegistrationResult declaration"
export type HostServiceRegistrationResult = {
  registered: boolean;
  service: HostServiceRegistration;
  active: boolean;
  reason?: string | null;
  [key: string]: unknown;
};
```

### HostServiceRequest

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L115). Python: [`HostServiceRequest`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L672) (`agentpm`).

```typescript title="HostServiceRequest declaration"
export type HostServiceRequest = {
  role: HarnessServiceRole;
  registryId: string;
  method: string;
  payload: HarnessJsonValue;
};
```

### JsonValue

Python's JSON alias, available from `agentpm.harness`. Unlike Node's recursive `HarnessJsonValue`, nested Python containers permit `Any`.

```python title="JsonValue declaration"
JsonValue = str | int | float | bool | None | dict[str, Any] | list[Any]
```

### KnowledgeCitation

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L518). Python: [`KnowledgeCitation`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L100) (`agentpm`).

```typescript title="KnowledgeCitation declaration"
export type KnowledgeCitation = {
  chunk_id: string;
  source_id: string;
  title?: string;
  uri?: string;
};
```

### KnowledgePackageRealization

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L151). Python: [`KnowledgePackageRealization`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L166) (`agentpm`).

```typescript title="KnowledgePackageRealization declaration"
export type KnowledgePackageRealization = {
  package: string;
  version: string;
  corpus?: string;
  ready: boolean;
};
```

### KnowledgeProviderCapabilities

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L158). Python: [`KnowledgeProviderCapabilities`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L173) (`agentpm`).

```typescript title="KnowledgeProviderCapabilities declaration"
export type KnowledgeProviderCapabilities = {
  modes: string[];
  features: string[];
  packages?: KnowledgePackageRealization[];
};
```

### KnowledgeRequestMode

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L487). Python: [`KnowledgeRequestMode`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L68) (`agentpm`).

```typescript title="KnowledgeRequestMode declaration"
export type KnowledgeRequestMode = "context_document" | "vector_query";
```

### KnowledgeRetrievalResult

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L506). Python: [`KnowledgeRetrievalResult`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L88) (`agentpm`).

```typescript title="KnowledgeRetrievalResult declaration"
export type KnowledgeRetrievalResult = {
  rank: number;
  score: number;
  chunk_id: string;
  source_id: string;
  source_title?: string;
  source_uri?: string;
  text?: string;
  chunk_metadata?: HarnessJsonValue;
  source_metadata?: HarnessJsonValue;
};
```

### KnowledgeRuntimeFailure

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L500). Python: [`KnowledgeRuntimeFailure`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L82) (`agentpm`).

```typescript title="KnowledgeRuntimeFailure declaration"
export type KnowledgeRuntimeFailure = {
  code: string;
  message: string;
  retryable?: boolean;
};
```

### KnowledgeRuntimeHandler

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L538). Python: [`KnowledgeRuntimeHandler`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L120) (`agentpm`).

```typescript title="KnowledgeRuntimeHandler declaration"
export type KnowledgeRuntimeHandler = (
  request: KnowledgeRuntimeRequest,
) => KnowledgeRuntimeResult | Promise<KnowledgeRuntimeResult>;
```

### KnowledgeRuntimeProcessOptions

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L589). Python: No named Python type; JSON dictionaries / method annotations.

```typescript title="KnowledgeRuntimeProcessOptions declaration"
export type KnowledgeRuntimeProcessOptions = {
  input?: NodeJS.ReadableStream;
  output?: NodeJS.WritableStream;
  ready?: boolean;
};
```

Python also defines `EmbeddingProviderVectorResult` and named `Before…ContinueDecision` / `After…ContinueDecision` TypedDict branches at module scope. Root exports use the corresponding `EmbeddingProviderResult` and `…Decision` unions. Node `GenericHookDecision` aliases `HookDecision`; `GenericHookHandler<TInput>` aliases `HookHandler<TInput>`. Python uses `HookHandler` for generic registration.

### KnowledgeRuntimeRequest

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L489). Python: [`KnowledgeRuntimeRequest`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L71) (`agentpm`).

```typescript title="KnowledgeRuntimeRequest declaration"
export type KnowledgeRuntimeRequest = {
  package: string;
  version: string;
  mode: KnowledgeRequestMode;
  document?: string;
  query?: string;
  top_k?: number;
  score_threshold?: number;
  return_citations?: boolean;
};
```

### KnowledgeRuntimeResult

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L525). Python: [`KnowledgeRuntimeResult`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L107) (`agentpm`).

```typescript title="KnowledgeRuntimeResult declaration"
export type KnowledgeRuntimeResult = {
  ok: boolean;
  package: string;
  version: string;
  mode: KnowledgeRequestMode;
  document?: string;
  query?: string;
  content?: string;
  results?: KnowledgeRetrievalResult[];
  citations?: KnowledgeCitation[];
  error?: KnowledgeRuntimeFailure;
};
```

### MemoryPackageRealization

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L164). Python: [`MemoryPackageRealization`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L179) (`agentpm`).

```typescript title="MemoryPackageRealization declaration"
export type MemoryPackageRealization = {
  package: string;
  version?: string;
  ready: boolean;
};
```

### MemoryProviderCapabilities

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L170). Python: [`MemoryProviderCapabilities`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L185) (`agentpm`).

```typescript title="MemoryProviderCapabilities declaration"
export type MemoryProviderCapabilities = {
  descriptor: HarnessJsonValue;
  packages?: MemoryPackageRealization[];
};
```

### MemoryRuntimeHandler

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L183). Python: [`MemoryRuntimeHandler`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L129) (`agentpm`).

```typescript title="MemoryRuntimeHandler declaration"
export type MemoryRuntimeHandler = (
  method: MemoryRuntimeMethod,
  payload: HarnessJsonValue,
) => HarnessJsonValue | Promise<HarnessJsonValue>;
```

### MemoryRuntimeMethod

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L175). Python: [`MemoryRuntimeMethod`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L121) (`agentpm`).

```typescript title="MemoryRuntimeMethod declaration"
export type MemoryRuntimeMethod =
  | "read"
  | "write"
  | "count"
  | "load_operation_state"
  | "store_operation_state"
  | "commit_lifecycle";
```

### ModelProviderCapabilities

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L126). Python: [`ModelProviderCapabilities`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L144) (`agentpm`).

```typescript title="ModelProviderCapabilities declaration"
export type ModelProviderCapabilities = {
  provider?: string;
  model?: string;
  models?: string[];
  semantic_actions: boolean;
  structured_output: boolean;
  multimodal_input: boolean;
  context_window_tokens?: number;
  usage_reporting: boolean;
};
```

### ModelProviderCapabilityOverrides

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L137). Python: No named Python type; JSON dictionaries / method annotations.

```typescript title="ModelProviderCapabilityOverrides declaration"
export type ModelProviderCapabilityOverrides =
  Partial<ModelProviderCapabilities> &
    Record<string, HarnessJsonValue | undefined>;
```

### ModelProviderHandler

[Node source](https://github.com/agentpm-dev/sdk-node/blob/4bcdb13ecaef09659b76de29760ea2a2c4fa3b77/src/harness.ts#L459). Python: [`ModelProviderHandler`](https://github.com/agentpm-dev/sdk-python/blob/b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437/src/agentpm/harness.py#L46) (`agentpm.harness`).

```typescript title="ModelProviderHandler declaration"
export type ModelProviderHandler = (
  payload: HarnessJsonValue,
) => HarnessJsonValue | Promise<HarnessJsonValue>;
```
