# Memory lifecycle operations

A Memory Blueprint can declare **operations** that derive, transform or delete records. These participate separately from the Agent's direct Memory read/write surface. An operation needs an applicable binding, eligible trigger, runtime authorization and a supporting backend.

Read [Memory Blueprints](/docs/v0.2/components/memory) for spaces, scopes and record contracts.

## What operations do

| Operation | Example | Contract |
|---|---|---|
| `consolidate` | Combine research findings into a status summary | One or more input space/record-type pairings; one output pairing |
| `transform` | Refresh the current status text | Exactly one input pairing; one output pairing |
| `delete` | Remove activity records | Declared target spaces; optional derived-record cascade |

The declaration is policy, not an arbitrary command or Tool entrypoint. A supporting runtime supplies processing and storage. The reference Harness uses model processing for consolidate/transform and validates output against the destination contract before committing it; this can incur model usage.

## Add an operation to the Blueprint

Starting with the complete `launch-memory` example on [Memory Blueprints](/docs/v0.2/components/memory#author-and-build-a-blueprint), add this `operations` property **inside `memory`**, alongside `spaces`:

```json
{
  "operations": {
    "refresh_status": {
      "type": "transform",
      "description": "Rewrite the current project status concisely, preserving its facts.",
      "trigger": { "type": "interval", "every": "P14D" },
      "inputs": [{ "space": "status", "record_type": "entry" }],
      "output": { "space": "status", "record_type": "entry" },
      "output_mode": "replace_input",
      "source_handling": "retain",
      "preserve_provenance": true
    }
  }
}
```

This is a property excerpt, not a complete manifest. Then rebuild and check the package:

```bash
agentpm lint --strict
agentpm memory build
agentpm memory inspect . --json
agentpm publish --dry-run
```

Inspection should list `refresh_status` with an interval trigger of `P14D` (**14 days**) and a fresh build. These commands validate its contract; **they do not create a status record or execute the operation**. Execution requires an installed/bound Blueprint, resolved project scope, existing input record and a ready Harness runtime/model. The interval determines when it becomes eligible; it does not start a background scheduler. The timing rules are explained below.

## Triggers mean eligible, not scheduled

| Trigger | Eligibility |
|---|---|
| `external` | Explicit invocation; binding alone does not run it |
| `interval` | Relevant scoped state establishes a baseline; first eligibility is baseline + `every`, then successful completion + `every` |
| `record_count` | Initial observation at/above `threshold`, or a later crossing from below it |
| `capacity` | Initial observation at/above the monitored space's `capacity.max_records`, or a later crossing from below it |

The **reference Harness** checks participating operations at these points during an active Run:

- **Interval:** when a phase begins, and after a successful Memory write affecting the operation's input, output or target spaces.
- **Record count:** after a successful Memory write affecting a referenced space or the monitored space.
- **Capacity:** after those writes, and before a create/upsert without a record ID encounters a full space, so an eligible operation can attempt to free capacity.
- **External:** only through explicit invocation, such as a machine/SDK host control request. Phase entry and writes do not invoke external operations automatically.

Phase entry checks intervals, not every trigger type. Memory reads alone do not cause these automatic checks, and there is no continuously running timer. The operation must participate in the current binding scope and have the required authorization and backend support.

After a count or capacity operation succeeds, it will not run again just because the count stays high. Harness must first observe the count below the limit, then at or above it again. A failed operation may be retried after a cooldown without that drop in count.

An interval starts counting time only once relevant records exist. Entering another phase does not restart that clock.

For example, `{"type": "interval", "every": "P14D"}` means a minimum elapsed interval, **not a guaranteed job every 14 days**. Count/capacity triggers name a declared `space`; capacity also requires a positive declared maximum. See [APDS trigger semantics](/standards/agentpm/1.0.0#apds-mem-008).

## Bindings and authority

Space bindings and operation bindings make different actions available:

| What you bind | What becomes available |
|---|---|
| A Memory space | The Agent can request direct reads or writes to that space, subject to Loop policy and runtime authorization. |
| A lifecycle operation | Harness can perform the operation's declared work when its trigger is eligible and execution is authorized. |

**You can bind an operation without directly binding the spaces it uses.** The operation can access its declared inputs, outputs or targets under its own authorization. This does not give the Agent direct access to those spaces.

Where you bind the operation determines when it can participate:

- **Global binding:** applies in every phase.
- **Phase binding:** applies only while that phase is active. It adds to any global operation bindings. A trigger becoming eligible does not make the operation available in other phases.

Loop `access.memory.read` and `access.memory.write` control the Agent's direct space access. They do not automatically block a separately bound lifecycle operation. The operation still needs its own eligible trigger, authorization, governance compliance and backend support.

See [APDS operation participation](/standards/agentpm/1.0.0#apds-mem-009) and [direct-access boundaries](/standards/agentpm/1.0.0#apds-mem-011).

## Successful output and source handling

Consolidate/transform must establish valid output before success-dependent source handling:

- `retain` keeps input records.
- `retain_until_expiration` keeps them under their declared retention; the input spaces need retention metadata.
- `delete_after_success` removes them only after successful output.

Transform defaults to `output_mode: "create"`. `replace_input`, as above, requires the same input/output space and record type and `source_handling: "retain"`; it updates the existing logical record. Append-only direct access does not erase this explicit lifecycle authority.

`preserve_provenance: true` retains the source relationship. Delete's `cascade_derived_records` controls whether derived records enter its intended deletion scope. Provenance does not grant authority over unrelated spaces. See [APDS source-handling rules](/standards/agentpm/1.0.0#apds-mem-010).

## Observe the reference Harness

The execution points above apply while Harness is running. It is **not a background scheduler** running while Harness is closed. Count/interval state persists in its local store, so restarting a session does not create a fresh trigger edge or interval baseline.

Operation start/completion/failure events appear in the Run trace. The local implementation stages model output, revalidates contracts and source state, and commits the output/source/state changes atomically. Failed processing leaves source handling unapplied; inspect the failure rather than assuming the operation ran successfully. Count/capacity failures currently use a 30-second retry backoff.

A custom process/host backend must provide the required capabilities, including durable trigger state and atomic lifecycle work where needed. A backend may support direct reads yet lack lifecycle support; the operation should be unavailable without disabling otherwise supported direct access. Missing scopes, unavailable backends and operations outside the current binding scope produce explicit diagnostics.

For setup and interfaces, see [Harness configuration](/docs/v0.2/run/configure-harness) and [Memory contracts](/docs/v0.2/reference/memory-contracts). The Registry Lifecycle tab reports authored policy, not successful execution or a live schedule.
