import json

from agentpm import load

fetch = load("@zack/http-fetch@0.1.1")
output = fetch(
    {
        "url": "data:application/json,%7B%22name%22%3A%22Ada%22%7D",
        "response_type": "json",
    }
)
if not output["ok"]:
    raise RuntimeError(str(output.get("error")))
print(json.dumps(output["body_json"]))
