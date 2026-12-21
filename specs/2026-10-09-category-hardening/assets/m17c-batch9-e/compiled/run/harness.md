# Run with Harness

**Harness** is AgentPM's built-in **Runner**: the program that interprets a supported Agent Package and executes its authored Loop. Installing an Agent Package prepares its definition and dependencies; **running it** is a separate operation.

Use Harness when you want AgentPM to manage Loop phases, model calls, available Tools, Knowledge/Memory access, approvals, events and terminal results. For independent Tool invocation, use [Choose an integration approach](/docs/v0.2/run/choose-integration) instead.

## Choose how to run

| Surface | When to use it | What happens |
|---|---|---|
| **Interactive TUI** | Developer works in a terminal | One Session can accept successive prompts/Runs; shows readiness, activity and approvals |
| **Headless** | Script, task or CI | Starts a Session, performs **one** Run, reports a terminal result and shuts down |
| **Machine / SDK host** | Your application controls the lifecycle | Program initializes Session, handles provider/approval calls, receives events, starts/cancels Runs and shuts down |

The TUI needs an interactive terminal. Headless does not automatically approve checkpoints.

## Create a workspace for an Agent Package

The [Harness Minimal Agent Template](https://agentpackagemanager.com/templates/b062f6a6-1188-4ecd-9fac-722e27d7fcf5/v0.1.2/overview) scaffolds a workspace that uses the [@zack/devwork-copilot@0.1.11](https://agentpackagemanager.com/agents/3199cd1c-dfe1-4f08-92a9-fdebef838c86/v0.1.11/overview) Agent Package. It supplies the application files and Harness configuration you can adapt for your environment.

Create the workspace with:

```bash
agentpm new @zack/harness-minimal-agent@0.1.2 my-harness-agent
cd my-harness-agent
agentpm --version
```

Before running this workspace:

- **Model:** The default configuration uses OpenAI. Set `OPENAI_API_KEY`, or configure another supported provider.
- **Memory context:** The Template already sets `scopes.user` and `scopes.repository` in `agentpm.harness.json` to identify the example maintainer and repository. Leave these unchanged for your first Run; use your own identifiers when adapting the workspace.
- **Knowledge retrieval:** Leave this unconfigured for your first Run. A limited Knowledge-support notice is expected; continue checking the other preflight diagnostics. To enable retrieval later, see [Custom providers → Knowledge](/docs/v0.2/run/providers#knowledge-connect-an-existing-retrieval-backend).
- **Ollama alternative:** If you choose the optional local Ollama configuration, start the required local model first.

Use the preflight step below to check readiness. For configuration details, see [Configure Harness](/docs/v0.2/run/configure-harness) and the [generated example workspace README](https://github.com/agentpm-dev/agentpm-examples/tree/main/app-harness-minimal-agent).

For a model-free example of two successive Runs, see the [recorded SDK-hosted Session](/docs/v0.2/run/understand-runs#capture-a-real-multi-run-session).

## 1. Check readiness before any execution

From a configured workspace:

```bash
agentpm harness --json
```

This is a **preflight**, not a Run. Inspect readiness and diagnostics for the selected Agent Package, Loop, model, scope, Tools, Knowledge and Memory. Missing provider, incompatible corpus or unsupported runtime features are actionable readiness failures, not proof that the package definition is invalid.

If your workspace contains multiple Agent Packages, select which one to run in your command. For exact selectors and flags, use [Harness CLI reference](/docs/v0.2/reference/cli/harness).

## 2. Run interactively

```bash
agentpm harness
```

The TUI can prompt for supported missing settings and show a Session's Runs, actions and approvals. A Run is created when you submit input, not when you first install an Agent Package. Harness does not begin a second concurrent Run in the same Session while one is active.

Try a limited prompt appropriate to the installed Agent Package, then inspect its terminal state and any required approvals. Don't assume the model will make the same Tool decisions every time.

## 3. Run one headless task

```bash
agentpm harness --headless \
  --input "Review this workspace and list what it can do."
```

Adapt the example prompt to your Agent Package. The terminal shows the returned output; diagnostics go to stderr.

By default, Harness saves the structured report to `.agentpm-state/runs/<run-id>/report.json`, where `<run-id>` identifies that Run. When tracing is enabled, `events.jsonl` is in the same directory. Open the report and check `terminal_status` to see how the Run ended.

## 4. Let an application host Harness

The Node and Python SDKs provide a `HarnessClient` that exchanges structured JSON messages with Harness. Your application can use it to supply a model or approval handler, start and cancel Runs, and receive events and results. This is useful in a web application, queue worker or custom runtime.

For SDK-hosted examples, see [Node SDK-hosted Harness](/docs/v0.2/run/node#3-host-harness-from-node) or [Python SDK-hosted Harness](/docs/v0.2/run/python#3-host-harness-from-python).

## Learn to interpret the Run

A Session, Run, Loop phase, Tool action and final result are different things. Continue to [Understand Runs](/docs/v0.2/run/understand-runs) for their relationships, authoritative reports, handoff and actual recorded evidence. [Troubleshooting](/docs/v0.2/run/troubleshooting) begins with the same preflight command.
