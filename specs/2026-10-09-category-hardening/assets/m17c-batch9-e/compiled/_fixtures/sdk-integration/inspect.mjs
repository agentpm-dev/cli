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
