# Loop contract

A **Loop** declares control flow for a compatible Runner: where phase execution starts, which outcomes exist and where they lead. This reference defines its fields and graph constraints. Use [Loops](/docs/v0.2/components/loops) for the visual introduction and [Author a Loop](/docs/v0.2/components/loops/author) for a complete branching example.

The [APDS Loop rules](/standards/agentpm/1.0.0#6-loops-and-authored-orchestration) govern the authored contract. Model selection, prompts, trace messages and the approval interface belong to the Runner. A Loop is a Component; it has no package dependency declarations of its own.

## Root shape and identity

A `kind: "loop"` manifest has the [shared identity fields](manifest#shared-fields) and a required `loop` object. The consuming Agent Package references its selected release through one top-level `loop` package reference; a Template uses `template.dependencies.loop`.

| `loop` field   | Required / type                    | Constraint                                                 |
| -------------- | ---------------------------------- | ---------------------------------------------------------- |
| `entry_phase`  | Required identifier                | Must name a declared phase.                                |
| `phases`       | Required nonempty array of objects | Each object defines a phase with a unique `id`.            |
| `transitions`  | Required nonempty array            | Exactly one transition for every valid phase/outcome pair. |
| `archetype`    | Optional nonempty string           | Descriptive label; does not select an execution algorithm. |
| `limits`       | Optional object                    | Optional positive integer `max_steps`.                     |
| `checkpoints`  | Optional array                     | Approval checkpoints, with unique IDs.                     |
| `error_policy` | Optional object                    | Optional Tool and phase failure rules.                     |

Phase, outcome and checkpoint IDs are stable lowercase identifiers: start with a letter, then letters, digits and hyphens. Referenced phase IDs must match exactly. Unknown fields are rejected by the schema.

## Phases and outcomes

| Phase field | Required / type         | Meaning                                                                                                                                                                                                                                  |
| ----------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`        | Required identifier     | Stable phase name.                                                                                                                                                                                                                       |
| `objective` | Required string         | Nonblank purpose for one phase execution.                                                                                                                                                                                                |
| `outcomes`  | Optional nonempty array | Each item requires an `id` and nonblank `description`; IDs must be unique within the phase. If omitted, the phase has one implicit outcome, `complete`. An explicit list replaces that default; include `complete` explicitly if needed. |
| `access`    | Optional object         | Restrictions on Tools, Knowledge and direct Memory access.                                                                                                                                                                               |

A phase outcome names a transition condition; it is not a Tool call.

```json title="A Loop value with explicit outcomes (root excerpt)"
{
  "loop": {
    "entry_phase": "review",
    "phases": [
      {
        "id": "review",
        "objective": "Review the supplied evidence.",
        "outcomes": [
          { "id": "ready", "description": "The evidence review is complete." }
        ]
      }
    ],
    "transitions": [{ "from": "review", "on": "ready", "to": "$end" }]
  }
}
```

The authored `ready` outcome selects the transition to `$end`. For an example that omits `outcomes` and uses implicit `complete`, see the [minimal Loop manifest](manifest#minimal-loop-manifest).

### Access and bindings

Agent Package bindings determine which declared Components participate globally or in a phase. Loop access then restricts the permitted activity; it does not introduce dependencies or capabilities.

```json title="Loop phase access (phase excerpt)"
{
  "id": "summarize",
  "objective": "Summarize the earlier findings.",
  "access": {
    "tools": false,
    "knowledge": false,
    "memory": { "read": true, "write": false }
  }
}
```

| Access field   | `false`                                                        | `true` / omission                                                                                     |
| -------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `tools`        | Prohibits direct, Skill-inherited and applicable MCP Tool use. | `true` permits under Loop policy, without granting unbound Tools. Omission expresses no Loop opinion. |
| `knowledge`    | Prohibits Knowledge use.                                       | `true` does not request retrieval or supply a binding. Omission expresses no Loop opinion.            |
| `memory.read`  | Prohibits direct agent Memory reads.                           | `true` does not supply a space binding or authorize an operation. Omission expresses no Loop opinion. |
| `memory.write` | Prohibits direct agent Memory writes.                          | `true` does not request a write or supply a binding. Omission expresses no Loop opinion.              |

`access.memory` is an object with at least one of `read` and `write`; it is not a boolean. Direct Memory restrictions do not automatically prohibit separately bound lifecycle operations from using their declared inputs/outputs. Those operations still require applicable bindings, triggers, Blueprint policies, authorization and runtime support. Their targets do not thereby become direct agent Memory surfaces.

## Transitions and graph validity

Every transition requires `from`, `on` and `to`. `from` identifies a declared phase; `on` identifies one of that phase's valid outcomes; `to` identifies a declared phase or a terminal.

| Terminal   | Meaning                                         |
| ---------- | ----------------------------------------------- |
| `$end`     | Normal termination.                             |
| `$abort`   | Abort termination.                              |
| `$handoff` | Yield control rather than continuing this Loop. |

Every valid phase/outcome pair needs exactly one transition. Duplicate pairs, missing pairs, unknown phases/outcomes and unknown terminal targets are invalid. Every declared phase must be reachable from `entry_phase` by outcome transitions, and at least one terminal must be reachable. Branches and cycles are valid; reachability does not guarantee that every possible execution terminates.

Array position does not define phase order. A compatible Runner follows the selected outcome transition rather than inventing a fallback when a graph is malformed.

## Step limits

`limits.max_steps` is a positive integer counting **phase executions**, including revisits through a cycle. Tool calls, model turns and Tool retries inside a phase do not add Loop steps. A checkpoint wait or rejected entry does not execute the guarded phase.

After that many phase executions, a Runner must not begin another. Runtime limits may be stricter; they cannot weaken the authored bound or fabricate a successful outcome on exhaustion. See [Harness limits](harness-config) for operational action/turn ceilings separate from this authored step count.

## Approval checkpoints

Each checkpoint requires `id`, `type: "approval"`, `before_phase` and `on_reject`. `before_phase` must exist; rejection targets a declared phase or terminal. Multiple checkpoints for a phase are applied in authored array order before phase execution.

```json title="Approval checkpoint (loop field excerpt)"
{
  "checkpoints": [
    {
      "id": "approve-review",
      "type": "approval",
      "before_phase": "review",
      "on_reject": "$handoff"
    }
  ]
}
```

Approval permits entry; rejection transfers to `on_reject`. Pending approval and missing approval support are not approval. The reference Harness can use a host callback or configured approval provider; those interfaces and timeouts are described in [Harness protocols](harness-protocols#approval) and [configuration](harness-config#approvals).

## Error policy

The policy distinguishes Tool invocation failure from phase failure. A schema-valid application result such as `{ "ok": false }` is not automatically an invocation failure; see [Tool execution](tool-execution).

| Policy                                                               | Required fields                           | Constraint                                                                               |
| -------------------------------------------------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------- |
| `tool_failure` with `action: "retry"`                                | Positive `max_retries` and `on_exhausted` | At most that many additional attempts; exhaustion is `fail_phase`, `abort` or `handoff`. |
| `tool_failure` with `action: "fail_phase"`, `"abort"` or `"handoff"` | `action`                                  | Must omit retry-only fields.                                                             |
| `phase_failure`                                                      | `action: "abort"` or `"handoff"`          | Required when Tool policy can resolve to `fail_phase`.                                   |

```json title="Tool retry and phase failure (loop field excerpt)"
{
  "error_policy": {
    "tool_failure": {
      "action": "retry",
      "max_retries": 1,
      "on_exhausted": "fail_phase"
    },
    "phase_failure": { "action": "handoff" }
  }
}
```

An omitted policy leaves recovery to the Runner; it does not author an implicit retry or outcome transition. Retry backoff and exception classification are implementation choices. Policy `handoff` and terminal `$handoff` retain the same control-transfer distinction, but their field syntaxes differ.

## Validation and runtime boundaries

| Check                                                     | Scope / failure                                                      |
| --------------------------------------------------------- | -------------------------------------------------------------------- |
| Schema fields, IDs and objective text                     | Standalone definition; malformed fields or blank objectives fail.    |
| Entry, outcome coverage, graph reachability and terminals | Standalone Loop semantics; missing/duplicate/unreachable paths fail. |
| Agent phase binding names                                 | Requires the selected Loop in the resolved graph.                    |
| Approval/model/provider support                           | Runner compatibility and local readiness, not a new manifest field.  |
| Actual phase/action/terminal report                       | Runtime observation; validation alone does not execute a Run.        |

Use [`agentpm lint`](cli/lint) to validate authored definitions and [Run with Harness](/docs/v0.2/run/harness) for execution. For the precise contract use [APDS-LOOP-001 through 007](/standards/agentpm/1.0.0#apds-loop-001).
