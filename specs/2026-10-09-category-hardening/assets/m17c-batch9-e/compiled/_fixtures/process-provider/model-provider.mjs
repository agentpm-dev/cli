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
