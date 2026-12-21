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
