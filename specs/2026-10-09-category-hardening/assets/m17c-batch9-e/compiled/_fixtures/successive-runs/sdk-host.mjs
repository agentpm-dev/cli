import fs from "node:fs";
import { HarnessClient } from "@agentpm/sdk";

const events = [];
const callbacks = [];
let calls = 0;
const client = new HarnessClient({
  agentpmPath: process.env.AGENTPM || "agentpm",
  cwd: process.cwd(),
  configPath: "agentpm.sdk.harness.json",
});
client.onEvent((event) => events.push(event));
// Fixed responses make this example repeatable without an external model.
client.registerModelProvider(
  "session-model",
  (payload) => {
    calls += 1;
    const request = payload.request ?? payload;
    const phase =
      request.phase_id ?? request.phase?.phase_id ?? request.phase?.id;
    const usage = { input_tokens: 0, output_tokens: 0, total_tokens: 0 };
    if (phase === "act") {
      // act has no declared outcomes, so returning no actions completes it.
      return {
        assistant_content:
          "The approved action phase ran without external effects.",
        actions: [],
        usage,
        finish_reason: "stop",
      };
    }
    if (!["reason", "reflect"].includes(phase))
      throw new Error(`Unexpected phase: ${phase}`);
    // reason and reflect complete by choosing an outcome from the Loop.
    return {
      assistant_content: null,
      actions: [
        {
          id: `finish-${calls}`,
          action: {
            type: "phase_completion",
            outcome: phase === "reason" ? "act" : "complete",
            output: {
              summary: `Handled input: ${request.run_input}`,
              next: "Inspect the recorded report.",
            },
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
  // The host explicitly approves this example's checkpoint.
  callbacks.push("approve-next-action");
  return "approve";
});

try {
  const initialized = await client.initialize();
  const preflight = await client.preflight();
  fs.mkdirSync("capture", { recursive: true });
  fs.writeFileSync(
    "capture/initialize.json",
    JSON.stringify(initialized, null, 2) + "\n",
  );
  fs.writeFileSync(
    "capture/preflight.json",
    JSON.stringify(preflight, null, 2) + "\n",
  );
  // Await both Runs in sequence while keeping this one Session open.
  for (const [index, input] of [
    "Check the workspace setup.",
    "List the next verification step.",
  ].entries()) {
    const result = await client.run(input, {
      metadata: { source: "docs-successive-runs" },
    });
    fs.writeFileSync(
      `capture/run-${index + 1}.json`,
      JSON.stringify(result, null, 2) + "\n",
    );
    console.log(
      JSON.stringify({
        run: index + 1,
        status: result.status,
        run_id: result.run_id,
        report: result.report?.terminal_status,
      }),
    );
  }
} finally {
  const shutdown = await client.shutdown();
  fs.writeFileSync(
    "capture/shutdown.json",
    JSON.stringify(shutdown, null, 2) + "\n",
  );
  fs.writeFileSync(
    "capture/events.jsonl",
    events.map((e) => JSON.stringify(e)).join("\n") + "\n",
  );
  fs.writeFileSync(
    "capture/callbacks.json",
    JSON.stringify({ calls, callbacks }, null, 2) + "\n",
  );
}
