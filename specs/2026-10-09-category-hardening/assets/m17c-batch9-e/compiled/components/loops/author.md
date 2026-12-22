# Author a Loop

You'll define a simple incident handoff workflow with a branch: investigate a report, then either prepare a summary or hand it off for external review. Unlike [Build an Agent Package](/docs/v0.2/start/build-an-agent-package), this guide focuses on the **reusable Loop definition**, not on configuring a model or executing a full Agent Package.

## 1. Scaffold

```bash
mkdir handoff-loop
cd handoff-loop
agentpm init --kind loop --name handoff-loop --description "Bounded incident handoff workflow"
```

The CLI creates `agent.json` and `README.md`. Keep the generated README.

## 2. Declare phases, outcomes and transitions

Replace the contents of `agent.json` with the complete declaration below. The diagram, transition table and JSON all come from that one file. Selecting a phase or an outcome highlights its matching declaration.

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

The second phase omits `outcomes` and therefore has the implicit `complete` outcome. The first phase declares two outcomes; it has no automatic `complete` outcome.

Phase IDs, outcome IDs and checkpoint IDs use lowercase kebab-case, starting with a letter, up to 64 characters. Examples include `investigate` and `needs-more-evidence`.

## 3. Validate the definition

This example was tested with **CLI 0.1.48** and **APDS 1.0.0**. With the generated README still present, run:

```bash
agentpm lint --strict
agentpm publish --dry-run
```

Lint should report APDS standalone conformance. Dry-run should build a local archive containing the declaration and README without publishing it. Neither command executes a phase or calls a model.

In a disposable copy, removing the `escalate` transition fails validation because every outcome needs one destination. Duplicating a transition or naming a missing phase also fails. Restore the valid declaration before packaging.

## 4. Extend the graph deliberately

Branches and cycles are allowed, provided all phases and at least one terminal are reachable from the entry. A reachable terminal does not guarantee that every Run will reach it. `limits.max_steps` caps phase executions, including revisits; Tool calls within a phase do not count as extra Loop steps.

Terminal destinations have different meanings:

| Destination | Meaning |
|---|---|
| `$end` | Finish normally |
| `$abort` | Stop with an abort |
| `$handoff` | Yield control to another actor or system |

Optional approval checkpoints guard phase entry. For example, add this property **inside `loop`** to require approval before `summarize`:

```json
{
  "checkpoints": [
    {
      "id": "approve-summary",
      "type": "approval",
      "before_phase": "summarize",
      "on_reject": "$handoff"
    }
  ]
}
```

This is a property excerpt, not a complete manifest. A supporting Runner must obtain approval before entering the phase; rejection follows `on_reject`. Pending approval does not mean approved. See [APDS checkpoint rules](/standards/agentpm/1.0.0#apds-loop-005).

For a Loop that permits Tool use, an optional `error_policy` can allow retries or choose how to stop. This property excerpt permits **two additional attempts** after a Tool failure; if they fail, it applies the phase-failure policy and aborts:

```json
{
  "error_policy": {
    "tool_failure": {
      "action": "retry",
      "max_retries": 2,
      "on_exhausted": "fail_phase"
    },
    "phase_failure": { "action": "abort" }
  }
}
```

The teaching example prohibits Tools, so this policy would have no Tool calls to handle unless you also change its access rules and bind Tools in a consuming Agent Package. See [APDS failure policies](/standards/agentpm/1.0.0#apds-loop-006).

Use phase access settings to control Tool, Knowledge and direct Memory use. For example, `access.tools: false` prevents a summary phase from calling Tools again when earlier phases already gathered the evidence.

Setting a flag to `true` permits that action under the Loop's policy; applicable bindings, authorization and runtime support are still required. Omitting the setting adds no Loop restriction.

For a real integration, compose the Loop into an Agent Package, add applicable Component dependencies and bindings, configure Harness and select an available model/provider. That work belongs to [Build an Agent Package](/docs/v0.2/start/build-an-agent-package) and [Configure Harness](/docs/v0.2/run/configure-harness).

## 5. Interpret, don't execute the declaration

`agentpm lint` validates the authored definition; it doesn't run the workflow. The Loop alone is not a full Agent Package and cannot drive a model without a compatible Runner. A Runner can implement outcomes and phase transitions, enforce access rules and emit traces.

[Understand your first Run](/docs/v0.2/start/understand-your-first-run) shows *observed* phases and terminal behavior in a separately verified example; the graph above is a new authored teaching example and is **not** claimed to be that recorded Run.

See [Loops](/docs/v0.2/components/loops) and [APDS Loop rules](/standards/agentpm/1.0.0#6-loops-and-authored-orchestration).
