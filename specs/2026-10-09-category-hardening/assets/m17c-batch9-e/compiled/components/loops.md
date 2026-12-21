# Loops

A **Loop** is a reusable, declarative orchestration contract. It describes the phases of a workflow, outcomes each phase may produce, transitions between phases and optional limits or access rules. A Loop **does not execute itself**: AgentPM Harness is one Runner that can interpret a compatible Loop attached to an Agent Package.

[Choose the right Component](/docs/v0.2/concepts/choose-a-component) discusses when a Loop is appropriate. Here we focus on understanding its graph and contract.

## A small authored Loop

This Loop investigates a supplied report, then either prepares a summary or hands control to someone else. Select a phase or an outcome to inspect its place in the complete declaration.

**A small branching Loop**

Authored phases and their outcome destinations.

| From | Outcome | To |
|---|---|---|
| `investigate` | `ready` | `summarize` |
| `investigate` | `escalate` | `$handoff` |
| `summarize` | `complete` | `$end` |

Complete `agent.json`:

```json
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "loop",
  "name": "handoff-loop",
  "version": "0.1.0",
  "description": "A bounded incident handoff workflow.",
  "readme": "README.md",
  "loop": {
    "archetype": "incident_handoff",
    "entry_phase": "investigate",
    "limits": {
      "max_steps": 4
    },
    "phases": [
      {
        "id": "investigate",
        "objective": "Inspect the supplied report and decide whether a summary can be prepared.",
        "access": {
          "tools": false
        },
        "outcomes": [
          {
            "id": "ready",
            "description": "Enough information is available to summarize."
          },
          {
            "id": "escalate",
            "description": "The report requires external review."
          }
        ]
      },
      {
        "id": "summarize",
        "objective": "Prepare a short summary from the supplied evidence.",
        "access": {
          "tools": false
        }
      }
    ],
    "transitions": [
      {
        "from": "investigate",
        "on": "ready",
        "to": "summarize"
      },
      {
        "from": "investigate",
        "on": "escalate",
        "to": "$handoff"
      },
      {
        "from": "summarize",
        "on": "complete",
        "to": "$end"
      }
    ]
  }
}
```

The transition labels are **outcomes**, not function calls. The `investigate` phase declares `ready` and `escalate`; `summarize` omits `outcomes`, so it has the single implicit outcome `complete`.

Explicit outcomes replace that default. A phase with an explicit list can produce `complete` only if it is included in that list. The [authoring guide](/docs/v0.2/components/loops/author) builds this same example locally.

## Graph validity and transitions

A Loop declares one entry phase. Array order is for reading; transitions determine execution. All phases must be reachable from that entry, each declared outcome must have **exactly one** transition, and at least one terminal must be reachable. Cycles and branches are allowed; reachability doesn't mean every possible Run always terminates.

An optional `archetype` is a descriptive label; it does not choose an execution algorithm.

One step means executing a phase once, including repeated visits through cycles. Model calls, Tool calls and retries within that phase are not additional Loop steps. An authored `limits.max_steps` bound cannot be weakened by a more permissive runtime configuration.

## Scope and access are different

Agent Package dependencies name what the system references; bindings describe where Components participate. A Loop phase's `access` rules can further restrict which types of activity are allowed.

A Loop package does not declare its own package dependencies. The consuming Agent Package selects one through its top-level `loop` dependency; a Template can select one through `template.dependencies.loop`.

An explicit `access.tools: false` prevents Tools in that phase, including Skill-inherited and applicable MCP Tool capabilities. `access.knowledge: false` prohibits Knowledge use. `access.memory.read: false` prohibits direct Memory reads, and `access.memory.write: false` prohibits direct Memory writes. These Memory restrictions do not automatically block separately authorized lifecycle operations.

**Setting an access flag to `true` does not make a Component available.** The phase still needs applicable bindings and runtime support. Likewise, a binding does not override an explicit Loop restriction on the same action. [Composition](/docs/v0.2/concepts/composition) and [Skills](/docs/v0.2/components/skills) cover the relationships.

## Checkpoints, errors and Runner boundaries

Approval checkpoints can guard phase entry and define a rejection destination. A pending approval is not approval; an unsupported required capability is a readiness/compatibility issue.

Authored Tool failure policies can specify retry limits, failure handling or terminal handoff/abort. An omitted policy leaves recovery to the Runner; it does not imply an authored retry. Provider selection, prompt construction, approval UI and traces are runtime concerns, not a Loop package's own commands.

An Agent Package may be APDS-valid **without any Loop**. Whether Harness can execute that particular package is a separate readiness question.

## Inspect and author

The Registry Loop view exposes authored phases, outcome transitions, access and limits for a selected release. It does not display a live Run simply because the Loop is published.

Continue to [Author a Loop](/docs/v0.2/components/loops/author) for a complete branching manifest, or [Understand your first Run](/docs/v0.2/start/understand-your-first-run) for a real observed Harness trace. For normative rules see [APDS Loop rules](/standards/agentpm/1.0.0#6-loops-and-authored-orchestration).
