"""Let a custom application choose how to use installed content."""

import json

from agentpm import load, load_agent, load_skill

agent = load_agent("@zack/devwork-copilot@0.1.11")
ref = next(iter(agent["resolvedSkills"]), None)
if not ref:
    raise RuntimeError("This application needs a Skill to inspect.")
skill = load_skill(f'{ref["name"]}@{ref["version"]}')
transform = load("@zack/json-transform@0.1.2")

# This application chooses the operation; it does not start the authored Loop.
result = transform(
    {
        "input": {"issue": {"title": "Search filters hide results"}},
        "operations": [{"op": "pluck", "path": "issue.title", "as": "title"}],
    }
)
if not result["ok"]:
    raise RuntimeError(str(result.get("error")))
print(
    json.dumps(
        {
            "skill": f'{ref["name"]}@{ref["version"]}',
            "instructionCharacters": len(skill["entrypointContent"]),
            "result": result["result"],
        }
    )
)
