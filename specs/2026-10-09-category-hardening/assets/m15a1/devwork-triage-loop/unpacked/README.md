# devwork-triage-loop

`devwork-triage-loop` is an AgentPM Loop Component for maintainer review: inspect an issue, draft a follow-up comment, and decide whether to resolve, revise, or hand off. Version `0.1.1` declares Agent Package Definition Standard (APDS) `agentpm/1.0.0`; it preserves the workflow authored in `0.1.0`.

The package contains [agent.json](agent.json) and this README. It provides a portable orchestration contract, without runtime code, a model configuration, or repository credentials. Use it to demonstrate a review/revise workflow alongside maintainer Knowledge, Memory and Profile Components.

## Authored graph

Execution starts at `inspect-issue`. The graph has three phases and seven outcome transitions; declaration order is not execution order.

| Phase                | Outcome                | Destination          |
| -------------------- | ---------------------- | -------------------- |
| `inspect-issue`      | `draft-comment`        | `draft-comment`      |
| `inspect-issue`      | `handoff`              | `$handoff`           |
| `draft-comment`      | `ready-for-resolution` | `resolve-or-handoff` |
| `draft-comment`      | `needs-more-context`   | `inspect-issue`      |
| `resolve-or-handoff` | `resolve`              | `$end`               |
| `resolve-or-handoff` | `revise-comment`       | `draft-comment`      |
| `resolve-or-handoff` | `handoff`              | `$handoff`           |

`inspect-issue` examines the issue thread, repository state and maintainer context. `draft-comment` prepares a follow-up, summarizes the issue position and captures notes for later review. `resolve-or-handoff` decides whether the pass is complete, needs another draft, or belongs with another maintainer. `$end` ends the review pass normally; `$handoff` yields control. Resolving a review pass does not itself close a repository issue or post a comment.

| Phase                | Tools    | Knowledge | Direct Memory read | Direct Memory write |
| -------------------- | -------- | --------- | ------------------ | ------------------- |
| `inspect-issue`      | Allowed  | Allowed   | Allowed            | Not declared        |
| `draft-comment`      | Allowed  | Allowed   | Allowed            | Allowed             |
| `resolve-or-handoff` | Disabled | Allowed   | Allowed            | Allowed             |

Access declarations constrain capabilities supplied by the composing Agent; they do not supply Tools, Knowledge, Memory or credentials. The Loop declares no approval checkpoints. Its `max_steps: 10` bounds phase executions, including revisits. Tool failure requests handoff; phase failure requests abort.

## Installation and execution

Once the owner publishes `0.1.1`, install the exact release in a consumer workspace:

```bash
agentpm install @zack/devwork-triage-loop@0.1.1
```

Installation resolves the Component and records the selected version in `agent.lock`; it does not execute the graph. To execute it, compose it into an Agent Package with appropriate bindings, then use a compatible Runner. The Agent needs configured model/provider access and any repository credentials, Tools, Knowledge sources and Memory services required by its bindings. This package alone is not an executable Agent Package or Tool; APDS conformance does not establish local execution readiness or authority to act on a repository.

## Local validation and packaging

With an APDS-aware AgentPM CLI, run from this directory:

```bash
agentpm lint --strict --apds standalone
agentpm lint --strict --apds packaged --package-root .
agentpm package --strict --machine --output target/agentpm/build
```

These checks validate the declared standard, intrinsic graph rules (including reachability) and packaged content, then build an archive and descriptor without publishing. There is no separate Loop runtime build or inspection command.

[Source package](https://github.com/agentpm-dev/agentpm-examples/tree/main/loop-packages/devwork-triage-loop)
