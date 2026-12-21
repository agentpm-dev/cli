export function registerModel(client) {
  // Fixed responses exercise the Loop without calling an external model.
  client.registerModelProvider(
    "bridge-model",
    (payload) => {
      const request = payload.request ?? payload;
      const phase = request.phase_id ?? request.phase?.id;
      const usage = { model_calls: 1 };
      let action;
      if (phase === "reason") {
        // Choose the Loop's act outcome to enter the phase where lookup is allowed.
        action = { type: "phase_completion", outcome: "act", output: {} };
      } else if (phase === "act") {
        // Each model request includes the Run's transcript; check whether lookup already returned.
        const found = request.transcript?.some(
          (entry) =>
            entry.kind === "action_result" &&
            entry.content?.identity === "mcp:bridge-search/lookup" &&
            entry.content?.result?.ok !== false,
        );
        if (!found)
          action = {
            type: "external_mcp_tool",
            server: "bridge-search",
            tool: "lookup",
            arguments: { query: "AgentPM MCP import", include_context: true },
          };
        // After lookup returns, leave action unset: an empty actions list completes act.
      } else if (phase === "reflect") {
        // Choose the Loop's complete outcome to finish the Run.
        action = {
          type: "phase_completion",
          outcome: "complete",
          output: {
            summary: "The imported lookup completed in the act phase.",
          },
        };
      } else throw new Error(`Unexpected phase: ${phase}`);
      return {
        assistant_content: action ? null : "The action phase completed.",
        actions: action ? [{ id: `action-${phase}`, action }] : [],
        usage,
        finish_reason: action ? "tool_calls" : "stop",
      };
    },
    { model: "deterministic-bridge", context_window_tokens: 16000 },
  );
}
