# Choose an integration approach

You've installed an AgentPM artifact. **What do you want to do with it?** The answer determines whether you need the AgentPM CLI, a Node/Python SDK, Harness or MCP.

AgentPM distinguishes **package management** (installing and resolving a versioned artifact) from **execution** (calling a Tool or running an Agent). An **Agent Package** describes a complete authored agent system; **Components** are reusable pieces, including Tools, Skills, Knowledge, Memory Blueprints, Instruction Profiles and Loops. A **Template** creates a new project.

## Start with the goal

| I want to… | Use | Begin here |
|---|---|---|
| Call one installed Tool directly | `agentpm run` | [CLI Tool execution](#call-one-tool-without-harness) |
| Call Tools from my Node or Python app | `@agentpm/sdk` or `agentpm` | [Node](/docs/v0.2/run/node) / [Python](/docs/v0.2/run/python) |
| Read an Agent Package and its Components in my own framework | SDK metadata loaders | [Node](/docs/v0.2/run/node#2-inspect-an-agent-package-and-every-kind) / [Python](/docs/v0.2/run/python#2-inspect-an-agent-package-and-every-kind) |
| Run an authored Agent with a Loop | Harness TUI or headless | [Run with Harness](/docs/v0.2/run/harness) |
| Control Harness from an application | SDK `HarnessClient` | [Node](/docs/v0.2/run/node#3-host-harness-from-node) / [Python](/docs/v0.2/run/python#3-host-harness-from-python) |
| Add an existing MCP server's Tools to an AgentPM Agent | Harness MCP import | [MCP imports](/docs/v0.2/run/mcp#1-use-an-existing-mcp-server-inside-harness) |
| Expose installed AgentPM Tools to an MCP client | `agentpm serve --mcp` | [MCP serving](/docs/v0.2/run/mcp#2-serve-installed-agentpm-tools-to-another-host) |
| Supply my own model, embedding, Knowledge or Memory service | Process provider or SDK host | [Custom providers](/docs/v0.2/run/providers) |
| Run my application in a container | CLI + SDK + interpreter + lock | [Deploy](/docs/v0.2/run/deploy) |

**You do not need Harness just to use a Tool or inspect packaged Component metadata.** Conversely, installing or loading an Agent Package does not automatically start an Agent Run.

## Call one Tool without Harness

A useful first operation is the published [@zack/json-transform@0.1.2](https://agentpackagemanager.com/tools/849fa5c9-b1c2-40f2-9152-27d5f503d3a4/v0.1.2/overview) Python Tool. It performs deterministic JSON transformations without a model API key.

Install the CLI (see [Install the CLI](/docs/v0.2/reference/cli/install-cli)) and a compatible Python 3.11+ interpreter. In a clean working directory:

```bash
mkdir agentpm-tool-example
cd agentpm-tool-example
agentpm --version
agentpm install @zack/json-transform@0.1.2
```

Create `input.json`:

```json
{
  "input": { "user": { "name": "Ada", "role": "admin" } },
  "operations": [
    { "op": "pluck", "path": "user.name", "as": "name" }
  ]
}
```

Then run:

```bash
agentpm run @zack/json-transform@0.1.2 --input-file input.json
```

With CLI **0.1.48**, the published Tool exited with code **0** and returned:

```json
{
  "ok": true,
  "result": { "name": "Ada" },
  "applied_operations": ["pluck"],
  "validation_errors": []
}
```

`ok: true` and the empty `validation_errors` confirm that this transformation succeeded. The Tool needs no model API key.

## Call the same Tool from application code

Once the command works, you can call the same installed Tool from your own application. AgentPM's Node.js and Python SDKs provide libraries for making that call with the same JSON input and output contract.

Continue to the [Node.js guide](/docs/v0.2/run/node) or [Python guide](/docs/v0.2/run/python) for setup and a runnable example.

## Run an Agent Package's Loop

To have Harness coordinate work through an Agent Package's authored Loop, continue to [Run with Harness](/docs/v0.2/run/harness). Harness needs its own model/provider configuration and readiness checks. You can use its interactive TUI, run a single headless task, or let an application manage the Session through an SDK.

## What to explore next

For a working Agent Package example, follow [Try an Agent Package](/docs/v0.2/start/try-an-agent-package). For the distinction between manifests, versions and installation, use [Install and update](/docs/v0.2/workflows/install-and-update). The remaining Run & Integrate pages build on these choices without requiring every reader to learn every execution mode.
