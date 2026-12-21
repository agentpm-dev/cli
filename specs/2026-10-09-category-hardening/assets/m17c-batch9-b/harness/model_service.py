"""Local, credential-free model process for wire evidence; never calls a provider."""

import json
import os
import sys

for line in sys.stdin:
    request = json.loads(line)
    initializing = request["kind"] == "initialize"
    if initializing:
        result = {
            "ready": True,
            "capabilities": {
                "semantic_actions": True,
                "structured_output": True,
                "usage_reporting": True,
            },
        }
    else:
        result = {
            "actions": [
                {
                    "id": "finish",
                    "action": {
                        "type": "phase_completion",
                        "outcome": "complete",
                        "output": {"message": "hello"},
                    },
                }
            ]
        }
    response = {
        "protocol": "agentpm-service",
        "version": 2 if os.environ.get("FIXTURE_BAD_VERSION") else 1,
        "kind": "initialized" if initializing else "response",
        "id": request["id"],
        "service": request["service"],
        "result": result,
    }
    with open("service-wire.jsonl", "a", encoding="utf-8") as output:
        output.write(json.dumps({"request": request, "response": response}) + "\n")
    print(json.dumps(response), flush=True)
