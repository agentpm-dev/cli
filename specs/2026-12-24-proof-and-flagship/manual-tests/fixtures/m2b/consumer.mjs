// Readable Node consumer of the local SDK; invoked once per manual check.
import assert from "node:assert/strict";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [root, scenario, output] = process.argv.slice(2);
const session = JSON.parse(readFileSync(join(root, "session.json"), "utf8"));
// Load the actual local ESM build, not the published npm package or a mocked module.
const sdkFile = join(session.node_sdk, "dist/index.js");
const { HarnessClient, load, loadAgent, loadSkill } = await import(
  pathToFileURL(sdkFile).href
);
const work = join(root, "cases/node", scenario);
const cli = ["candidate", "unavailable"].includes(scenario)
  ? session.candidate_cli
  : session.cli;
const options = {
  agentDirOverride: join(work, ".agentpm/agents"),
  toolDirOverride: join(work, ".agentpm/tools"),
  skillDirOverride: join(work, ".agentpm/skills"),
  loopDirOverride: join(work, ".agentpm/loops"),
  lockfileOverride: join(work, "agent.lock"),
};
console.log("Local Node SDK:", sdkFile);
console.log("Scenario:", scenario, "\nWorkspace:", work);

async function metadata() {
  // Loaders inspect definitions; they do not evaluate phase bindings or execute Tools.
  const agent = await loadAgent("@fixture/consumer@1.0.0", options);
  const skill = await loadSkill("@fixture/instructions@1.0.0", options);
  return {
    direct: agent.resolvedTools.map((p) => p.packageKey),
    inherited: skill.resolvedTools.map((p) => p.packageKey),
    bindings: agent.manifest.bindings,
  };
}

const result = {
  classification: "internal-product",
  language: "node",
  scenario,
  sdk_file: sdkFile,
  model_calls: 0,
};
if (scenario === "inspect") {
  Object.assign(result, { status: "inspected" }, await metadata());
} else if (scenario === "lookup") {
  Object.assign(result, { status: "lookup-checked" }, await metadata());
  const other = join(root, "cases/node/lookup-ambiguous");
  try {
    await loadSkill("@fixture/instructions@1.0.0", {
      skillDirOverride: join(other, ".agentpm/skills"),
      toolDirOverride: join(other, ".agentpm/tools"),
      lockfileOverride: join(other, "agent.lock"),
    });
  } catch (error) {
    result.ambiguous_lookup_error = error.message;
  }
  assert.ok(
    result.ambiguous_lookup_error,
    "Bare lookup guessed without a unique owner edge",
  );
} else if (scenario === "callable") {
  // The returned callable invokes the actual CLI and Python Tool process.
  process.env.AGENTPM = cli;
  const values = [];
  for (const major of [1, 2]) {
    const invoke = await load(`@fixture/marker@${major}.0.0`, {
      toolDirOverride: options.toolDirOverride,
      env: { AGENTPM_PYTHON: session.python, AGENTPM_TELEMETRY: "0" },
    });
    values.push(await invoke({ phase: "external-consumer" }));
  }
  Object.assign(result, { status: "called", outputs: values });
} else {
  Object.assign(result, await metadata());
  const client = new HarnessClient({
    agentpmPath: cli,
    cwd: work,
    agent: "@fixture/consumer@1.0.0",
    env: { AGENTPM_TELEMETRY: "0", AGENTPM_PYTHON: session.python },
  });
  const turns = new Map();
  const catalogs = [];
  client.registerModelProvider("sdk-model", (payload) => {
    // This callback asks for actual Tools, never fabricating their return values.
    const request = payload.request;
    const phase = request.phase_id;
    const tools = request.effective_phase.active_tools;
    catalogs.push({ phase, tools });
    const turn = turns.get(phase) ?? 0;
    assert.ok(turn < 2, "Unexpected model loop");
    turns.set(phase, turn + 1);
    return {
      actions:
        turn === 0
          ? tools.map((tool, i) => ({
              id: `tool-${i}`,
              action: {
                type: "agent_pm_tool",
                tool: tool.identity,
                arguments: { phase },
              },
            }))
          : [
              {
                id: "done",
                action: { type: "phase_completion", output: { phase } },
              },
            ],
    };
  });
  try {
    const initialized = await client.initialize();
    result.preflight = initialized.preflight;
    try {
      const run = await client.run("Check exact Tool versions.");
      assert.ok(
        ["phases", "candidate"].includes(scenario),
        "Invalid definition unexpectedly ran",
      );
      Object.assign(result, { status: "executed", run });
    } catch (error) {
      if (!["ambiguous", "unavailable", "reader"].includes(scenario))
        throw error;
      assert.equal(error.code, "preflight_not_ready");
      Object.assign(result, { status: "blocked", error_code: error.code });
    }
    await client.shutdown();
  } finally {
    client.stop();
  }
  Object.assign(result, { model_calls: catalogs.length, catalogs });
}
const witnessFile = join(work, "tool-invocations.jsonl");
result.witnesses = existsSync(witnessFile)
  ? readFileSync(witnessFile, "utf8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line))
  : [];
writeFileSync(output, JSON.stringify(result, null, 2) + "\n", { flag: "wx" });
const { preflight, run, catalogs: _catalogs, ...brief } = result;
if (preflight) brief.diagnostics = preflight.diagnostics;
if (run)
  Object.assign(brief, {
    run_status: run.status,
    trace_path: run.report.trace_path,
  });
brief.full_result = output;
console.log(JSON.stringify(brief, null, 2));
