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
