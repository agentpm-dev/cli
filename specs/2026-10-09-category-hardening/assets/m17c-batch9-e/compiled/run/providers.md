# Bring your own runtime providers

A custom runtime provider connects Harness to your own model, retrieval backend, Memory store or approval service. Harness also includes built-in implementations; custom providers let you supply another implementation where you need one. The Agent Package still declares the system; the provider supplies an implementation of a supported runtime service.

## Choose the simplest route

| You need                                             | Start with                                                                                                                              |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| A supported built-in model                           | [Configure Harness](/docs/v0.2/run/configure-harness)                                                                                   |
| A local Memory store                                 | [Memory Blueprints](/docs/v0.2/components/memory#what-the-reference-harness-supports) and the built-in runtime's supported capabilities |
| Services supplied by your Node or Python application | [Node SDK host](/docs/v0.2/run/node#3-host-harness-from-node) or [Python SDK host](/docs/v0.2/run/python#3-host-harness-from-python)    |
| A service running in its own process                 | The complete example below                                                                                                              |
| An existing retrieval or storage backend             | The Knowledge and Memory reference providers later on this page                                                                         |

SDK hosts register callbacks in the application. Process providers receive JSONL messages over stdin and return JSONL responses over stdout. Both can supply supported runtime services; you don't need to write a provider to call an installed Tool.

## The process-provider boundary

This small example adapts the [maintained process-provider pattern](https://github.com/agentpm-dev/agentpm-examples/tree/main/app-harness-provider-lab). A separate Node process supplies fixed model responses, while the host application explicitly approves the Loop's checkpoint. It needs no model API key and makes no external model request.

Use Node 20+ and AgentPM CLI 0.1.48+. Create a new directory and install the [Node SDK](https://www.npmjs.com/package/@agentpm/sdk):

```bash
mkdir process-provider-example
cd process-provider-example
npm init -y
npm install @agentpm/sdk@0.1.18
```

Save these four files. The local Agent Package uses published [@zack/react-loop@0.1.0](https://agentpackagemanager.com/loops/29e07d82-7f2e-4f11-a89a-69d37c103f01/v0.1.0/overview).

**agent.json**

File: `agent.json` · SHA-256: `85eac1a2996f0e7cea275e3082b268c89666d56b0aee29eb749e14b897d02bab`

```json
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "agent",
  "name": "process-provider-example",
  "version": "0.1.0",
  "description": "A local process model provider with application-supplied approval.",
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

The Harness config selects the model process and keeps approval with the host application:

**agentpm.harness.json**

File: `agentpm.harness.json` · SHA-256: `70d9676ff115f16bb07c8c887e4e8476d9364c29c32e58fe4eefdae0cf79cce0`

```json
{
  "version": 1,
  "model": {
    "provider": "local-model",
    "model": "deterministic-local"
  },
  "providers": {
    "models": {
      "local-model": {
        "implementation": {
          "type": "process",
          "command": "node",
          "args": ["model-provider.mjs"],
          "cwd": "."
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
  "runtime": {
    "limits": {
      "max_steps": 6,
      "max_model_calls_per_phase": 3
    }
  },
  "trace": {
    "level": "normal",
    "content": "full"
  }
}
```

`model-provider.mjs` validates the service envelope, answers initialization with its supported capabilities, and handles `generate` requests. Each response keeps the request's ID. It chooses the Loop's declared outcomes for `reason` and `reflect`; `act` completes without another action.

**model-provider.mjs**

File: `model-provider.mjs` · SHA-256: `a7542424a5f792de1ec9fe6d5f59beeb75554807ae1147dac1287815beefefd9`

```javascript
import readline from "node:readline";

const protocol = "agentpm-service";
const service = "model";
const input = readline.createInterface({ input: process.stdin });
for await (const line of input) {
  if (!line.trim()) continue;
  let frame;
  try {
    frame = JSON.parse(line);
    if (
      frame.protocol !== protocol ||
      frame.version !== 1 ||
      frame.service !== service
    )
      throw new Error("Unsupported service envelope");
    if (frame.kind === "initialize") {
      send({
        kind: "initialized",
        id: frame.id,
        result: {
          registry_id: "local-model",
          model: "deterministic-local",
          ready: true,
          capabilities: {
            semantic_actions: true,
            structured_output: true,
            multimodal_input: false,
            context_window_tokens: 8000,
            usage_reporting: true,
          },
        },
      });
    } else if (frame.kind === "request" && frame.method === "generate") {
      const request = frame.payload.request;
      const phase = request.phase_id;
      if (!["reason", "act", "reflect"].includes(phase))
        throw new Error(`Unexpected phase: ${phase}`);
      const action =
        phase === "act"
          ? null
          : {
              type: "phase_completion",
              outcome: phase === "reason" ? "act" : "complete",
              output: {
                summary: "The local process provider completed its task.",
              },
            };
      send({
        kind: "response",
        id: frame.id,
        result: {
          assistant_content: action
            ? null
            : "The approved action phase completed.",
          actions: action ? [{ id: `finish-${phase}`, action }] : [],
          usage: { model_calls: 1 },
          finish_reason: action ? "tool_calls" : "stop",
        },
      });
    } else throw new Error(`Unsupported method: ${frame.method}`);
  } catch (error) {
    send({
      kind: "error",
      id: frame?.id,
      error: {
        code: "model_provider_error",
        message: error.message,
        retryable: false,
      },
    });
  }
}

function send(frame) {
  process.stdout.write(
    JSON.stringify({ protocol, version: 1, service, ...frame }) + "\n",
  );
}
```

The host initializes Harness, checks readiness and runs one task. Its approval callback approves this controlled example; replace that callback with your application's authorization policy when needed.

**host.mjs**

File: `host.mjs` · SHA-256: `4ec9575a52156b594a3383ce2ceb26ce7981176d83aa68ef499a9aa37504b384`

```javascript
import fs from "node:fs";
import { HarnessClient } from "@agentpm/sdk";

const client = new HarnessClient({ configPath: "agentpm.harness.json" });
const events = [];
client.onEvent((event) => events.push(event));
// The model runs in its configured process; this host only supplies approval.
client.onApproval(() => "approve");
fs.mkdirSync("capture", { recursive: true });
try {
  await client.initialize();
  const preflight = await client.preflight();
  fs.writeFileSync(
    "capture/preflight.json",
    JSON.stringify(preflight, null, 2),
  );
  if (!["ready", "ready_with_warnings"].includes(preflight.report?.status))
    throw new Error("Inspect capture/preflight.json before running.");
  const result = await client.run("Check this local process provider.");
  fs.writeFileSync("capture/result.json", JSON.stringify(result, null, 2));
  console.log(JSON.stringify({ status: result.status, output: result.output }));
  if (result.status !== "ended") process.exitCode = 1;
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
}
```

## Start with a bounded provider test

Install the Agent Package's declared Loop, then run the host:

```bash
agentpm lint
agentpm install
node host.mjs
```

Output:

```json
{
  "status": "ended",
  "output": { "summary": "The local process provider completed its task." }
}
```

Inspect `capture/preflight.json`, `capture/result.json` and `capture/events.jsonl`. The result contains the actual Run report and its `trace_path`; the event file records what happened. The host shuts down the Session in `finally`. If process startup or protocol validation fails when the Run begins, inspect `capture/error.json` and the terminal message. A configuration preflight can be ready before that first provider request occurs.

### What crosses the process boundary

This exchange was recorded from the real Harness/provider connection for the example above. Harness initializes the process once, then makes one model request for each of the three phases:

**service-wire.jsonl**

File: `service-wire.jsonl` · SHA-256: `e029f50b7b722fcb3d8f8e9bc1fc82a695717b4ecf7c29002b661b79eb82b8db`

```jsonl
{"direction":"host-to-provider","frame":{"protocol":"agentpm-service","version":1,"kind":"initialize","id":"model-local-model-1","service":"model","method":"initialize","payload":{"model":"deterministic-local","protocol_version":1,"registry_id":"local-model","role":"model"}}}
{"direction":"provider-to-host","frame":{"protocol":"agentpm-service","version":1,"service":"model","kind":"initialized","id":"model-local-model-1","result":{"registry_id":"local-model","model":"deterministic-local","ready":true,"capabilities":{"semantic_actions":true,"structured_output":true,"multimodal_input":false,"context_window_tokens":8000,"usage_reporting":true}}}}
{"direction":"host-to-provider","frame":{"protocol":"agentpm-service","version":1,"kind":"request","id":"model-local-model-2","service":"model","method":"generate","payload":{"request":{"effective_phase":{"active_knowledge":[],"active_mcp_tools":[],"active_memory":[],"active_memory_operations":[],"active_profiles":[],"active_skills":[],"active_tools":[],"authored_profile_candidates":[],"capability_catalog":[{"action_kind":"phase_completion","description":"Complete the phase with one authored outcome: act, reason-more, handoff.","identity":"reason/completion","source":"loop"}],"knowledge_allowed":true,"memory_read_allowed":true,"memory_write_allowed":true,"phase_id":"reason","suppressed_capabilities":[],"tools_allowed":false},"model":{"model":"deterministic-local","options":null,"provider":"local-model"},"ordered_turns":[{"content":"Check this local process provider.","kind":"user_input"}],"phase_execution_id":"phase-exec-1","phase_id":"reason","phase_objective":"Assess the current context, form the next action plan, and decide whether to proceed into execution, continue reasoning, or hand off.","prior_phase_results":[],"prompt":{"action_aliases":[{"action_kind":"phase_completion","alias":"phase_complete","identity":"reason/completion"}],"completion":{"authored_outcomes":[{"description":"The next step is clear enough to move into execution.","id":"act"},{"description":"The loop should continue reasoning because the next action plan is not yet strong enough.","id":"reason-more"},{"description":"The work should hand off because the current runtime lacks authority, context, or the right surface to continue.","id":"handoff"}],"explicit_outcomes":["act","reason-more","handoff"],"implicit_complete":false,"phase_id":"reason"},"diagnostics":[],"sections":[{"content":"Harness authority: propose semantic actions only; Harness validates and executes them.\nExecution model: This is one phase of one Run. Harness owns transitions, executes proposed semantic actions, and returns authoritative results for executed actions. The Run input is the operator goal; the phase objective is this phase's current responsibility. Advance the Run by satisfying this phase rather than doing work assigned to later phases.\nPhase boundary: this phase's working transcript is local. Later phases receive only the selected outcome, phase output, and compact cross-phase action ledger.\nCurrent phase: reason\nThis phase must complete with exactly one authored outcome. Choose the outcome whose authored description matches this phase result:\n- `act`: The next step is clear enough to move into execution.\n- `reason-more`: The loop should continue reasoning because the next action plan is not yet strong enough.\n- `handoff`: The work should hand off because the current runtime lacks authority, context, or the right surface to continue.","number":1,"title":"HARNESS CONTROL"},{"content":"Phase objective:\n  Assess the current context, form the next action plan, and decide whether to proceed into execution, continue reasoning, or hand off.","number":2,"title":"AUTHORED PHASE + BEHAVIOR"},{"content":"Run input:\nCheck this local process provider.\n\nConsumer Context snapshot:\n  state: NotConfigured","number":3,"title":"CONSUMER / RUN CONTEXT"},{"content":"No prior PhaseResults.","number":4,"title":"CROSS-PHASE STATE"},{"content":"- phase_complete [phase_completion] reason/completion — Complete the phase with one authored outcome: act, reason-more, handoff.","number":5,"title":"EFFECTIVE CAPABILITY CATALOG"},{"content":"- UserInput: \"Check this local process provider.\"","number":6,"title":"CURRENT PHASE-LOCAL TRANSCRIPT"}]},"repair_feedback":null,"run_id":"run-18f26affbdf66ed0-3","run_input":"Check this local process provider.","runtime":{"agent":{"kind":"agent","name":"process-provider-example","root":"<workspace>","version":"0.1.0"},"capability_candidates":[{"identity":"local-model/deterministic-local","kind":"model_provider","scope":"session","source":"harness_config","state":"pending"},{"identity":"local-model","kind":"model_provider","scope":"session","source":"harness_config","state":"pending"},{"identity":"approval_controller","kind":"approval_controller","scope":"session","source":"harness_config","state":"pending"}],"consumer_context":{"state":"NotConfigured"},"hook_registrations":[],"knowledge":[],"loop_package":{"kind":"Loop","name":"@zack/react-loop","root":"<workspace>/.agentpm/loops/zack/react-loop/0.1.0","version":"0.1.0"},"model":{"model":"deterministic-local","options":null,"provider":"local-model"},"package_graph":[{"kind":"Loop","name":"@zack/react-loop","root":"<workspace>/.agentpm/loops/zack/react-loop/0.1.0","version":"0.1.0"}],"profile_bindings":{"global":[],"phases":{}},"profiles":[],"runtime_config_sources":{"state_dir":"ConfigFile"},"runtime_scopes":{},"services":[{"identity":"local-model/deterministic-local","kind":"model_provider","state":"Pending"},{"identity":"local-model","kind":"model_provider","state":"Pending"}],"session_id":"sess-18f26affbb27e968-2","skills":[],"state_dir":"<workspace>/.agentpm-state","tools":[],"workspace_root":"<workspace>"},"transcript":[{"content":"Check this local process provider.","kind":"user_input"}]},"selection":{"model":"deterministic-local","options":null,"provider":"local-model"}}}}
{"direction":"provider-to-host","frame":{"protocol":"agentpm-service","version":1,"service":"model","kind":"response","id":"model-local-model-2","result":{"assistant_content":null,"actions":[{"id":"finish-reason","action":{"type":"phase_completion","outcome":"act","output":{"summary":"The local process provider completed its task."}}}],"usage":{"model_calls":1},"finish_reason":"tool_calls"}}}
{"direction":"host-to-provider","frame":{"protocol":"agentpm-service","version":1,"kind":"request","id":"model-local-model-3","service":"model","method":"generate","payload":{"request":{"effective_phase":{"active_knowledge":[],"active_mcp_tools":[],"active_memory":[],"active_memory_operations":[],"active_profiles":[],"active_skills":[],"active_tools":[],"authored_profile_candidates":[],"capability_catalog":[{"action_kind":"phase_completion","description":"Complete the phase with implicit outcome `complete`.","identity":"act/completion","source":"loop"}],"knowledge_allowed":true,"memory_read_allowed":true,"memory_write_allowed":true,"phase_id":"act","suppressed_capabilities":[],"tools_allowed":true},"model":{"model":"deterministic-local","options":null,"provider":"local-model"},"ordered_turns":[{"content":"Check this local process provider.","kind":"user_input"}],"phase_execution_id":"phase-exec-2","phase_id":"act","phase_objective":"Execute the current plan, gather the new observations, and update working state so the next reflection pass has concrete results to inspect.","prior_phase_results":[{"loop_step_number":1,"metadata":{},"outcome":"act","output":{"summary":"The local process provider completed its task."},"phase_execution_id":"phase-exec-1","phase_id":"reason","usage":{"accepted_semantic_actions":1,"cost":{"amount":null,"currency":null},"duration_ms":null,"embedding_requests":0,"knowledge_requests":0,"memory_requests":0,"model_calls":1,"tokens":{"input_tokens":null,"output_tokens":null,"total_tokens":null},"tool_calls":0,"tool_retries":0}}],"prompt":{"action_aliases":[{"action_kind":"phase_completion","alias":"phase_complete","identity":"act/completion"}],"completion":{"explicit_outcomes":[],"implicit_complete":true,"phase_id":"act"},"diagnostics":["cross-phase budget: 1 output entries rendered; 0 output entries omitted by budget; 0 output entries stubbed by cap; 0 ledger entries rendered; 0 ledger entries omitted by budget; 0 ledger entries omitted by floor; 0 ledger-floor tokens reserved"],"sections":[{"content":"Harness authority: propose semantic actions only; Harness validates and executes them.\nExecution model: This is one phase of one Run. Harness owns transitions, executes proposed semantic actions, and returns authoritative results for executed actions. The Run input is the operator goal; the phase objective is this phase's current responsibility. Advance the Run by satisfying this phase rather than doing work assigned to later phases.\nPhase boundary: this phase's working transcript is local. Later phases receive only the selected outcome, phase output, and compact cross-phase action ledger.\nCurrent phase: act\nThis phase has implicit outcome `complete`; final assistant text with no action may complete the phase. If you propose actions, Harness returns authoritative results before completion.","number":1,"title":"HARNESS CONTROL"},{"content":"Phase objective:\n  Execute the current plan, gather the new observations, and update working state so the next reflection pass has concrete results to inspect.","number":2,"title":"AUTHORED PHASE + BEHAVIOR"},{"content":"Run input:\nCheck this local process provider.\n\nConsumer Context snapshot:\n  state: NotConfigured","number":3,"title":"CONSUMER / RUN CONTEXT"},{"content":"[cross-phase detail budget: 1200 tokens; ledger floor: 160 tokens per detailed phase; output entry cap: 320 tokens]\n[cross-phase state: compact handoff from earlier phases, not their transcripts. Prior outputs carry conclusions forward; ledger entries show execution history without result payloads or loaded resources.]\n- step 1 phase `reason` outcome `act`\n  output: {\"summary\":\"The local process provider completed its task.\"}","number":4,"title":"CROSS-PHASE STATE"},{"content":"- phase_complete [phase_completion] act/completion — Complete the phase with implicit outcome `complete`.","number":5,"title":"EFFECTIVE CAPABILITY CATALOG"},{"content":"- UserInput: \"Check this local process provider.\"","number":6,"title":"CURRENT PHASE-LOCAL TRANSCRIPT"}]},"repair_feedback":null,"run_id":"run-18f26affbdf66ed0-3","run_input":"Check this local process provider.","runtime":{"agent":{"kind":"agent","name":"process-provider-example","root":"<workspace>","version":"0.1.0"},"capability_candidates":[{"identity":"local-model/deterministic-local","kind":"model_provider","scope":"session","source":"harness_config","state":"pending"},{"identity":"local-model","kind":"model_provider","scope":"session","source":"harness_config","state":"pending"},{"identity":"approval_controller","kind":"approval_controller","scope":"session","source":"harness_config","state":"pending"}],"consumer_context":{"state":"NotConfigured"},"hook_registrations":[],"knowledge":[],"loop_package":{"kind":"Loop","name":"@zack/react-loop","root":"<workspace>/.agentpm/loops/zack/react-loop/0.1.0","version":"0.1.0"},"model":{"model":"deterministic-local","options":null,"provider":"local-model"},"package_graph":[{"kind":"Loop","name":"@zack/react-loop","root":"<workspace>/.agentpm/loops/zack/react-loop/0.1.0","version":"0.1.0"}],"profile_bindings":{"global":[],"phases":{}},"profiles":[],"runtime_config_sources":{"state_dir":"ConfigFile"},"runtime_scopes":{},"services":[{"identity":"local-model/deterministic-local","kind":"model_provider","state":"Pending"},{"identity":"local-model","kind":"model_provider","state":"Pending"}],"session_id":"sess-18f26affbb27e968-2","skills":[],"state_dir":"<workspace>/.agentpm-state","tools":[],"workspace_root":"<workspace>"},"transcript":[{"content":"Check this local process provider.","kind":"user_input"}]},"selection":{"model":"deterministic-local","options":null,"provider":"local-model"}}}}
{"direction":"provider-to-host","frame":{"protocol":"agentpm-service","version":1,"service":"model","kind":"response","id":"model-local-model-3","result":{"assistant_content":"The approved action phase completed.","actions":[],"usage":{"model_calls":1},"finish_reason":"stop"}}}
{"direction":"host-to-provider","frame":{"protocol":"agentpm-service","version":1,"kind":"request","id":"model-local-model-4","service":"model","method":"generate","payload":{"request":{"effective_phase":{"active_knowledge":[],"active_mcp_tools":[],"active_memory":[],"active_memory_operations":[],"active_profiles":[],"active_skills":[],"active_tools":[],"authored_profile_candidates":[],"capability_catalog":[{"action_kind":"phase_completion","description":"Complete the phase with one authored outcome: complete, reason-more, handoff.","identity":"reflect/completion","source":"loop"}],"knowledge_allowed":true,"memory_read_allowed":true,"memory_write_allowed":true,"phase_id":"reflect","suppressed_capabilities":[],"tools_allowed":true},"model":{"model":"deterministic-local","options":null,"provider":"local-model"},"ordered_turns":[{"content":"Check this local process provider.","kind":"user_input"}],"phase_execution_id":"phase-exec-3","phase_id":"reflect","phase_objective":"Evaluate the latest action result, decide whether the work is complete, needs another reasoning pass, or should hand off.","prior_phase_results":[{"loop_step_number":1,"metadata":{},"outcome":"act","output":{"summary":"The local process provider completed its task."},"phase_execution_id":"phase-exec-1","phase_id":"reason","usage":{"accepted_semantic_actions":1,"cost":{"amount":null,"currency":null},"duration_ms":null,"embedding_requests":0,"knowledge_requests":0,"memory_requests":0,"model_calls":1,"tokens":{"input_tokens":null,"output_tokens":null,"total_tokens":null},"tool_calls":0,"tool_retries":0}},{"loop_step_number":2,"metadata":{},"outcome":"complete","output":"The approved action phase completed.","phase_execution_id":"phase-exec-2","phase_id":"act","usage":{"accepted_semantic_actions":1,"cost":{"amount":null,"currency":null},"duration_ms":null,"embedding_requests":0,"knowledge_requests":0,"memory_requests":0,"model_calls":2,"tokens":{"input_tokens":null,"output_tokens":null,"total_tokens":null},"tool_calls":0,"tool_retries":0}}],"prompt":{"action_aliases":[{"action_kind":"phase_completion","alias":"phase_complete","identity":"reflect/completion"}],"completion":{"authored_outcomes":[{"description":"The loop has enough result quality and evidence to finish cleanly.","id":"complete"},{"description":"The loop should return to reasoning because another plan/action pass is needed.","id":"reason-more"},{"description":"The work should hand off because reflection surfaced a boundary another owner should resolve.","id":"handoff"}],"explicit_outcomes":["complete","reason-more","handoff"],"implicit_complete":false,"phase_id":"reflect"},"diagnostics":["cross-phase budget: 2 output entries rendered; 0 output entries omitted by budget; 0 output entries stubbed by cap; 0 ledger entries rendered; 0 ledger entries omitted by budget; 0 ledger entries omitted by floor; 0 ledger-floor tokens reserved"],"sections":[{"content":"Harness authority: propose semantic actions only; Harness validates and executes them.\nExecution model: This is one phase of one Run. Harness owns transitions, executes proposed semantic actions, and returns authoritative results for executed actions. The Run input is the operator goal; the phase objective is this phase's current responsibility. Advance the Run by satisfying this phase rather than doing work assigned to later phases.\nPhase boundary: this phase's working transcript is local. Later phases receive only the selected outcome, phase output, and compact cross-phase action ledger.\nCurrent phase: reflect\nThis phase must complete with exactly one authored outcome. Choose the outcome whose authored description matches this phase result:\n- `complete`: The loop has enough result quality and evidence to finish cleanly.\n- `reason-more`: The loop should return to reasoning because another plan/action pass is needed.\n- `handoff`: The work should hand off because reflection surfaced a boundary another owner should resolve.","number":1,"title":"HARNESS CONTROL"},{"content":"Phase objective:\n  Evaluate the latest action result, decide whether the work is complete, needs another reasoning pass, or should hand off.","number":2,"title":"AUTHORED PHASE + BEHAVIOR"},{"content":"Run input:\nCheck this local process provider.\n\nConsumer Context snapshot:\n  state: NotConfigured","number":3,"title":"CONSUMER / RUN CONTEXT"},{"content":"[cross-phase detail budget: 1200 tokens; ledger floor: 160 tokens per detailed phase; output entry cap: 320 tokens]\n[cross-phase state: compact handoff from earlier phases, not their transcripts. Prior outputs carry conclusions forward; ledger entries show execution history without result payloads or loaded resources.]\n- step 1 phase `reason` outcome `act`\n  output: {\"summary\":\"The local process provider completed its task.\"}\n- step 2 phase `act` outcome `complete`\n  output: \"The approved action phase completed.\"","number":4,"title":"CROSS-PHASE STATE"},{"content":"- phase_complete [phase_completion] reflect/completion — Complete the phase with one authored outcome: complete, reason-more, handoff.","number":5,"title":"EFFECTIVE CAPABILITY CATALOG"},{"content":"- UserInput: \"Check this local process provider.\"","number":6,"title":"CURRENT PHASE-LOCAL TRANSCRIPT"}]},"repair_feedback":null,"run_id":"run-18f26affbdf66ed0-3","run_input":"Check this local process provider.","runtime":{"agent":{"kind":"agent","name":"process-provider-example","root":"<workspace>","version":"0.1.0"},"capability_candidates":[{"identity":"local-model/deterministic-local","kind":"model_provider","scope":"session","source":"harness_config","state":"pending"},{"identity":"local-model","kind":"model_provider","scope":"session","source":"harness_config","state":"pending"},{"identity":"approval_controller","kind":"approval_controller","scope":"session","source":"harness_config","state":"pending"}],"consumer_context":{"state":"NotConfigured"},"hook_registrations":[],"knowledge":[],"loop_package":{"kind":"Loop","name":"@zack/react-loop","root":"<workspace>/.agentpm/loops/zack/react-loop/0.1.0","version":"0.1.0"},"model":{"model":"deterministic-local","options":null,"provider":"local-model"},"package_graph":[{"kind":"Loop","name":"@zack/react-loop","root":"<workspace>/.agentpm/loops/zack/react-loop/0.1.0","version":"0.1.0"}],"profile_bindings":{"global":[],"phases":{}},"profiles":[],"runtime_config_sources":{"state_dir":"ConfigFile"},"runtime_scopes":{},"services":[{"identity":"local-model/deterministic-local","kind":"model_provider","state":"Pending"},{"identity":"local-model","kind":"model_provider","state":"Pending"}],"session_id":"sess-18f26affbb27e968-2","skills":[],"state_dir":"<workspace>/.agentpm-state","tools":[],"workspace_root":"<workspace>"},"transcript":[{"content":"Check this local process provider.","kind":"user_input"}]},"selection":{"model":"deterministic-local","options":null,"provider":"local-model"}}}}
{"direction":"provider-to-host","frame":{"protocol":"agentpm-service","version":1,"service":"model","kind":"response","id":"model-local-model-4","result":{"assistant_content":null,"actions":[{"id":"finish-reflect","action":{"type":"phase_completion","outcome":"complete","output":{"summary":"The local process provider completed its task."}}}],"usage":{"model_calls":1},"finish_reason":"tool_calls"}}}
```

Keep diagnostics on stderr; stdout belongs to the protocol. A provider that rejects initialization or returns an incompatible result should produce a visible readiness or execution error. Harness must not quietly switch to another backend.

For complete envelopes, service schemas, capability fields and error contracts, see [Harness protocols](/docs/v0.2/reference/harness-protocols). The example above demonstrates the model service; it does not implement an embedding, retrieval or storage service.

## Knowledge: connect an existing retrieval backend

A **Knowledge** package provides prepared content and retrieval metadata. A Knowledge runtime connects that package to a retrieval service.

The [Knowledge reference providers](https://github.com/agentpm-dev/agentpm-examples/tree/main/knowledge-packages/m13-reference-providers) include Pinecone and PostgreSQL/pgvector implementations in Node and Python. Their setup follows this order:

1. Prepare the corpus and populate the backend outside Harness.
2. Configure the provider process, projecting the required environment variable names.
3. Map the installed package to that runtime with `knowledge.packages`.
4. At initialization, report the exact package name, version and corpus hash the runtime serves.

A package mapping looks like this **configuration excerpt**; it assumes the named runtime is configured separately:

```json
{
  "knowledge": {
    "packages": {
      "@zack/devwork-maintainer-guide": { "runtime": "maintainer-knowledge" }
    }
  }
}
```

The selected Devwork guide version `0.1.1` has corpus hash `sha256:164e1bccccf6809bc1a1ef2051ce88970e51a6d58b6cd0050bdf8c5e0710d440`. A runtime must attest the selected version and corpus; using the same package name is insufficient. Its embedding implementation must also match that corpus.

The maintained providers turn backend results into normalized chunks and citations. They require backend credentials and a compatible embedding service for real retrieval. Harness doesn't create the remote index, upload the corpus or repair stale embeddings.

See the [Knowledge provider setup](https://github.com/agentpm-dev/agentpm-examples/blob/main/knowledge-packages/m13-reference-providers/README.md) for complete process configs, environment variables and data-loading commands.

## Memory: bring your own durable storage

A **Memory Blueprint** declares spaces, record contracts and lifecycle operations. A Memory runtime implements storage and the operations it advertises. Harness interprets the Blueprint's triggers, checks participation and authorization, then dispatches eligible work.

The [Memory reference providers](https://github.com/agentpm-dev/agentpm-examples/tree/main/memory-packages/m16-reference-providers) include PostgreSQL and Redis implementations in Node and Python. Configure `memory.runtimes`, then map an installed Blueprint through `memory.packages`:

```json
{
  "memory": {
    "packages": {
      "@zack/devwork-maintainer-state": { "runtime": "maintainer-memory" }
    }
  }
}
```

This is a **configuration excerpt**, not a complete backend setup or a claim that every Blueprint capability is available. Initialization must identify the package/version and advertise supported space models, retrieval modes and lifecycle features.

| Reference backend   | Lifecycle commits                                                                                       | Semantic reads  |
| ------------------- | ------------------------------------------------------------------------------------------------------- | --------------- |
| PostgreSQL/pgvector | Advertises `atomic_batches: true` for transactional commits                                             | Not implemented |
| Redis               | Advertises `atomic_batches: false`; multi-command operations do not have PostgreSQL's rollback behavior | Not implemented |

Both providers support the non-semantic read modes they advertise. A Blueprint requiring semantic reads needs a compatible implementation; storage technology alone doesn't supply that capability. A mapped custom runtime that fails must not silently become local Memory.

See the [Memory provider setup](https://github.com/agentpm-dev/agentpm-examples/blob/main/memory-packages/m16-reference-providers/README.md) for dependencies, backend preparation, scope configuration and full process examples.

## Secrets and operational scope

Keep credentials in environment variables or an authorized secret store. A process descriptor's `env` list projects variable names into that process; it doesn't supply their values. Keep real keys out of `agent.json`, Harness config and captured examples.

The complete example on this page runs locally with deterministic responses. The database reference providers have separate setup and credential requirements; their mocked contract tests are not evidence that a particular live backend is ready.

## Next

For services supplied directly by an application, compare the [Node](/docs/v0.2/run/node) and [Python](/docs/v0.2/run/python) hosts. Use [Harness configuration](/docs/v0.2/reference/harness-config) and [Harness protocols](/docs/v0.2/reference/harness-protocols) for exact contracts.
