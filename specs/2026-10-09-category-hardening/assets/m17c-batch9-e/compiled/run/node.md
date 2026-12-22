# Use AgentPM with Node.js

The Node SDK provides three distinct paths: **call a Tool**, **inspect installed Agent Packages and Components**, or **host Harness**. You can also use installed content with other agent frameworks, without using Harness.

## 1. Invoke a Python Tool from Node

You'll need Node 20+, AgentPM CLI 0.1.48+ and Python 3.11+ for these examples. Install the [Node SDK from npm](https://www.npmjs.com/package/@agentpm/sdk) in a new working directory:

```bash
mkdir node-consumer
cd node-consumer
npm init -y
npm install @agentpm/sdk@0.1.18
agentpm install @zack/json-transform@0.1.2
```

Save `tool.mjs`:

**tool.mjs**

File: `tool.mjs` · SHA-256: `7f7a3e25df8c5c2feace178495b6c4134325d18d77ec2dd5131dad3771915a22`

```javascript
import { load } from "@agentpm/sdk";
const transform = await load("@zack/json-transform@0.1.2");
const output = await transform({
  input: { user: { name: "Ada", role: "admin" } },
  operations: [{ op: "pluck", path: "user.name", as: "name" }],
});
if (!output.ok) throw new Error(JSON.stringify(output.error));
console.log(JSON.stringify(output.result));
```

```bash
node tool.mjs
```

Output:

```json
{ "name": "Ada" }
```

The SDK invokes the installed Tool through the CLI and returns its JSON output. In this example, the Tool runs with Python. Install dependencies before calling the Tool; an SDK call doesn't install or repair them.

A Tool's application error is returned as ordinary JSON; check its documented result fields, as the example does with `ok`. Input-schema, interpreter and other execution failures raise an exception. The SDK uses the CLI's structured `agentpm run --machine` interface, not its human-readable terminal output.

## 2. Inspect an Agent Package and every kind

Install [@zack/devwork-copilot@0.1.11](https://agentpackagemanager.com/agents/3199cd1c-dfe1-4f08-92a9-fdebef838c86/v0.1.11/overview) in the same workspace:

```bash
agentpm install @zack/devwork-copilot@0.1.11
```

`loadAgent` reads the installed definition and its exact dependency refs from `agent.lock`. Each Component has its own loading surface:

| Component               | Loader          | What you can use                                                          |
| ----------------------- | --------------- | ------------------------------------------------------------------------- |
| **Tool**                | `load`          | The callable and, with metadata enabled, its input/output schemas.        |
| **Skill**               | `loadSkill`     | Instructions, references, scripts and inherited Tool refs.                |
| **Knowledge**           | `loadKnowledge` | Mode, document paths and corpus/vector paths when declared.               |
| **Memory Blueprint**    | `loadMemory`    | Spaces and resolved record contracts; read one with `loadMemoryContract`. |
| **Instruction Profile** | `loadProfile`   | Identity, objectives and communication guidance.                          |
| **Loop**                | `loadLoop`      | Entry phase, phases and transitions.                                      |

Save `inspect.mjs`. It uses each ref's selected version rather than asking for the latest release:

**inspect.mjs**

File: `inspect.mjs` · SHA-256: `97c3a1f0cf10c775c45767df30535c9777043a4d09fb63e802f7d5180cb29263`

```javascript
import fs from "node:fs";
import path from "node:path";
import {
  load,
  loadAgent,
  loadSkill,
  loadKnowledge,
  loadMemory,
  loadMemoryContract,
  loadProfile,
  loadLoop,
} from "@agentpm/sdk";

const agent = await loadAgent("@zack/devwork-copilot@0.1.11");
const spec = (ref) => `${ref.name}@${ref.version}`;
const output = {};

output.tools = [];
for (const ref of agent.resolvedTools) {
  if (!ref.manifestPath) throw new Error(`Not installed: ${spec(ref)}`);
  const manifest = JSON.parse(fs.readFileSync(ref.manifestPath, "utf8"));
  const item = {
    ref: spec(ref),
    inputs: Object.keys(manifest.inputs.properties),
  };
  try {
    const tool = await load(spec(ref), { withMeta: true });
    item.callable = typeof tool.func === "function";
  } catch (error) {
    // A Tool's required credentials are checked even when requesting metadata.
    item.loadError = error.message;
  }
  output.tools.push(item);
}

output.skills = [];
for (const ref of agent.resolvedSkills) {
  const skill = await loadSkill(spec(ref));
  output.skills.push({
    ref: spec(ref),
    instructions:
      skill.entrypointContent
        .split("\n")
        .find((line) => line.startsWith("# ")) ?? null,
    references: skill.references,
    inheritedTools: skill.resolvedTools.map(spec),
  });
}

output.knowledge = [];
for (const ref of agent.resolvedKnowledge) {
  const data = await loadKnowledge(spec(ref));
  output.knowledge.push({
    ref: spec(ref),
    mode: data.knowledge.mode,
    chunks: data.chunksPath ? path.relative(data.root, data.chunksPath) : null,
    contextDocuments: data.documentPaths.length,
  });
}

output.memory = [];
for (const ref of agent.resolvedMemory) {
  const data = await loadMemory(spec(ref));
  const first = data.contracts[0];
  const schema = first
    ? loadMemoryContract(data, {
        space: first.space,
        recordType: first.recordType,
      })
    : null;
  output.memory.push({
    ref: spec(ref),
    spaces: Object.keys(data.memory.spaces),
    contracts: data.contracts.length,
    schemaType: schema?.type ?? null,
  });
}

output.profiles = [];
for (const ref of agent.resolvedProfiles) {
  const data = await loadProfile(spec(ref));
  output.profiles.push({ ref: spec(ref), role: data.profile.identity?.role });
}

const ref = agent.resolvedLoop;
const loop = ref ? await loadLoop(spec(ref)) : null;
output.loop = loop
  ? {
      ref: spec(ref),
      entryPhase: loop.loop.entry_phase,
      phases: loop.loop.phases.map((phase) => phase.id),
    }
  : null;
console.log(JSON.stringify(output, null, 2));
```

```bash
node inspect.mjs
```

This Agent Package resolves to:

| Component               | Selected release                       | Useful content                                                   |
| ----------------------- | -------------------------------------- | ---------------------------------------------------------------- |
| **Tool**                | `@zack/summarize-text@0.1.11`          | `text` and `max_words` inputs.                                   |
| **Skill**               | `@zack/issue-triage-playbook@0.1.1`    | Instructions and the inherited `@zack/github-issues@0.1.2` Tool. |
| **Knowledge**           | `@zack/devwork-maintainer-guide@0.1.1` | Vector corpus and an empty context-document list.                |
| **Memory Blueprint**    | `@zack/devwork-maintainer-state@0.1.1` | Three spaces and three resolved contracts.                       |
| **Instruction Profile** | `@zack/devwork-maintainer-style@0.1.1` | Repository maintainer role and communication guidance.           |
| **Loop**                | `@zack/devwork-triage-loop@0.1.1`      | The `inspect-issue` entry phase and two later phases.            |

**Inspection output without Tool credentials**

File: `inspection-output.json` · SHA-256: `ccef156dad92b98d2cf8099f22d9979ae656b54999aded730527c5fed1ccb7af`

```json
{
  "tools": [
    {
      "ref": "@zack/summarize-text@0.1.11",
      "inputs": [
        "text",
        "max_words"
      ],
      "loadError": "Missing environment variable: OPENAI_API_KEY. OPENAI_API_KEY is required and has no default value."
    }
  ],
  "skills": [
    {
      "ref": "@zack/issue-triage-playbook@0.1.1",
      "instructions": "# Issue Triage Playbook",
      "references": [
        "references/tool-contract.md",
        "references/triage-decision-cues.md",
        "references/examples.md"
      ],
      "inheritedTools": [
        "@zack/github-issues@0.1.2"
      ]
    }
  ],
  "knowledge": [
    {
      "ref": "@zack/devwork-maintainer-guide@0.1.1",
      "mode": "vector",
      "chunks": "knowledge/chunks.jsonl",
      "contextDocuments": 0
    }
  ],
  "memory": [
    {
      "ref": "@zack/devwork-maintainer-state@0.1.1",
      "spaces": [
        "maintainer_profile",
        "active_work_threads",
        "follow_up_notes"
      ],
      "contracts": 3,
      "schemaType": "object"
    }
  ],
  "profiles": [
    {
      "ref": "@zack/devwork-maintainer-style@0.1.1",
      "role": "Repository maintainer copilot"
    }
  ],
  "loop": {
    "ref": "@zack/devwork-triage-loop@0.1.1",
    "entryPhase": "inspect-issue",
    "phases": [
      "inspect-issue",
      "draft-comment",
      "resolve-or-handoff"
    ]
  }
}
```

The script reads the Tool's manifest even when its required `OPENAI_API_KEY` is absent. In that case `load` reports the missing credential; nothing invokes the summarization Tool. If you have already set the key, the script reports a callable instead, without making a model request.

An empty ref array means that kind isn't present in the selected graph; a missing Loop is `null`. The script handles both. Missing installed files or an unavailable requested version are errors: install the declared dependencies before inspecting them. Loaders don't download replacements.

### Use the content in your own application

Save `application.mjs` in this workspace. It reads the installed Skill's instructions and invokes the deterministic JSON Tool from the first example:

**application.mjs**

File: `application.mjs` · SHA-256: `6f7af06c0bf8de523a8772fbad777583149c6ed60f5d6b3e84c4dce2ae60e150`

```javascript
import { load, loadAgent, loadSkill } from "@agentpm/sdk";

const agent = await loadAgent("@zack/devwork-copilot@0.1.11");
const ref = agent.resolvedSkills[0];
if (!ref) throw new Error("This application needs a Skill to inspect.");
const skill = await loadSkill(`${ref.name}@${ref.version}`);
const transform = await load("@zack/json-transform@0.1.2");

// This application chooses the operation; it does not start the authored Loop.
const result = await transform({
  input: { issue: { title: "Search filters hide results" } },
  operations: [{ op: "pluck", path: "issue.title", as: "title" }],
});
if (!result.ok) throw new Error(JSON.stringify(result.error));
console.log(
  JSON.stringify({
    skill: `${ref.name}@${ref.version}`,
    instructionCharacters: skill.entrypointContent.length,
    result: result.result,
  }),
);
```

```bash
node application.mjs
```

The result contains `title: "Search filters hide results"`, alongside the Skill identity and instruction length. A framework can place `entrypointContent` in its instruction context and expose the Tool callable through its own interface.

Your application chooses how to use that content. Loading a Loop doesn't execute its phases, loading Knowledge doesn't perform retrieval, and loading a Memory Blueprint doesn't create storage. Use Harness when you want AgentPM's reference Runner to interpret the supported execution contracts.

## 3. Host Harness from Node

`HarnessClient` lets your application control Harness through structured JSON messages: register services, check readiness, start or cancel a Run, and receive events and reports.

The maintained [Node SDK-hosted Harness example](https://github.com/agentpm-dev/agentpm-examples/tree/main/app-harness-sdk-host-node) provides the pattern below. Its local Agent Package uses published [@zack/react-loop@0.1.0](https://agentpackagemanager.com/loops/29e07d82-7f2e-4f11-a89a-69d37c103f01/v0.1.0/overview).

Create a separate `sdk-host` directory. Run `npm init -y` and `npm install @agentpm/sdk@0.1.18` there. Save these three files inside it. This deterministic model needs no API key and makes no external model request.

**agent.json**

File: `agent.json` · SHA-256: `52d1836258f03cce494f993370e060c7f609c69bf7bcaea1b90498a783867f0e`

```json
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "agent",
  "name": "sdk-host-example",
  "version": "0.1.0",
  "description": "A deterministic application-hosted Agent Package.",
  "tools": [],
  "skills": [],
  "knowledge": [],
  "memory": [],
  "profiles": [],
  "loop": {
    "name": "@zack/react-loop",
    "version": "0.1.0"
  }
}
```

**agentpm.sdk.harness.json**

File: `agentpm.sdk.harness.json` · SHA-256: `749ea2ff7b85050168793a2992359965e3de994fea91773c0bedf9d60acffc70`

```json
{
  "version": 1,
  "model": {
    "provider": "session-model",
    "model": "deterministic-session"
  },
  "providers": {
    "models": {
      "session-model": {
        "implementation": {
          "type": "host"
        }
      }
    }
  },
  "approvals": {
    "controller": {
      "implementation": {
        "type": "host"
      }
    }
  },
  "hooks": {
    "implementations": {
      "session-hook": {
        "implementation": {
          "type": "host"
        }
      }
    },
    "bindings": [
      {
        "hook": "before_model_request",
        "implementation": "session-hook"
      }
    ]
  },
  "runtime": {
    "limits": {
      "max_steps": 6,
      "max_model_calls_per_phase": 3
    }
  },
  "trace": {
    "level": "normal",
    "content": "redacted"
  }
}
```

**host.mjs**

File: `host.mjs` · SHA-256: `85bcf5004c12dfdd269ee68fbce37be297b776d288b61ae956a14381d428ad5b`

```javascript
import fs from "node:fs";
import { HarnessClient } from "@agentpm/sdk";

const client = new HarnessClient({ configPath: "agentpm.sdk.harness.json" });
const events = [];
const callbacks = [];
client.onEvent((event) => events.push(event));

// This fixed model follows react-loop's authored outcomes without a model API.
client.registerModelProvider(
  "session-model",
  (payload) => {
    const request = payload.request ?? payload;
    const phase =
      request.phase_id ?? request.phase?.phase_id ?? request.phase?.id;
    const usage = { input_tokens: 0, output_tokens: 0, total_tokens: 0 };
    if (phase === "act")
      return {
        assistant_content: "The approved action phase completed.",
        actions: [],
        usage,
        finish_reason: "stop",
      };
    if (!["reason", "reflect"].includes(phase))
      throw new Error(`Unexpected phase: ${phase}`);
    return {
      assistant_content: null,
      actions: [
        {
          id: `finish-${phase}`,
          action: {
            type: "phase_completion",
            outcome: phase === "reason" ? "act" : "complete",
            output: { summary: "The local SDK host completed its task." },
          },
        },
      ],
      usage,
      finish_reason: "tool_calls",
    };
  },
  { model: "deterministic-session", context_window_tokens: 8000 },
);

client.onBeforeModelRequest(
  () => {
    callbacks.push("before_model_request");
    return { decision: "continue" };
  },
  { registryId: "session-hook" },
);
client.onApproval(() => {
  // Approve this controlled example; a real host should apply its own policy.
  callbacks.push("approve-next-action");
  return "approve";
});

process.once("SIGINT", () => {
  void client.cancelRun().catch((error) => console.error(error.message));
});

fs.mkdirSync("capture", { recursive: true });
try {
  await client.initialize();
  const preflight = await client.preflight();
  fs.writeFileSync(
    "capture/preflight.json",
    JSON.stringify(preflight, null, 2),
  );
  if (!["ready", "ready_with_warnings"].includes(preflight.report?.status))
    throw new Error("Preflight is not ready; inspect capture/preflight.json");
  const result = await client.run("Check this local SDK host.");
  fs.writeFileSync("capture/result.json", JSON.stringify(result, null, 2));
  console.log(
    JSON.stringify({
      status: result.status,
      terminal: result.report?.terminal_status,
      phases: result.report?.phase_summaries.map((phase) => phase.phase_id),
    }),
  );
} catch (error) {
  fs.writeFileSync(
    "capture/error.json",
    JSON.stringify(
      {
        code: error.code ?? null,
        message: error.message,
      },
      null,
      2,
    ),
  );
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await client.shutdown();
  fs.writeFileSync(
    "capture/events.jsonl",
    events.map((event) => JSON.stringify(event)).join("\n") + "\n",
  );
  fs.writeFileSync(
    "capture/callbacks.json",
    JSON.stringify(callbacks, null, 2),
  );
}
```

Install the local Agent Package's Loop, then run the host:

```bash
agentpm lint
agentpm install
node host.mjs
```

Output:

```json
{
  "status": "ended",
  "terminal": "ended",
  "phases": ["reason", "act", "reflect"]
}
```

The host registers its model, before-model Hook and approval callback before preflight. It explicitly approves this example's checkpoint, then runs the three phases and shuts down the Session in `finally`.

Inspect `capture/result.json` for the report and terminal status, `capture/events.jsonl` for events, and `capture/callbacks.json` for the Hook and approval calls. The report's `trace_path` identifies the CLI's per-Run trace.

Ctrl-C requests cancellation through `cancelRun`; the host still saves its events and shuts down. An interrupted Run can raise an error instead of returning a report; inspect `capture/error.json` in that case.

A real application's approval policy should decide whether each requested action is authorized.

For the relationship between these events, phases and reports, continue to [Understand Runs](/docs/v0.2/run/understand-runs).

## Next

Compare [Python integration](/docs/v0.2/run/python), configure [Harness services](/docs/v0.2/run/configure-harness), or look up the [Node SDK reference](/docs/v0.2/reference/sdk/node) for detailed APIs.
