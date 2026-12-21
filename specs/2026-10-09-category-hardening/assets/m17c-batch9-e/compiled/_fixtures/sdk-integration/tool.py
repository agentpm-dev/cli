import json

from agentpm import load

transform = load("@zack/json-transform@0.1.2")
output = transform(
    {
        "input": {"user": {"name": "Ada", "role": "admin"}},
        "operations": [{"op": "pluck", "path": "user.name", "as": "name"}],
    }
)
if not output["ok"]:
    raise RuntimeError(str(output.get("error")))
print(json.dumps(output["result"]))
