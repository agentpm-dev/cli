"""Local process model: request the visible Tools, then complete each phase."""

import json
from pathlib import Path
import sys


def response(request, turns, hidden=False):
    phase = request["phase_id"]
    number = turns.get(phase, 0)
    turns[phase] = number + 1
    if hidden:
        # Deliberately request v2 while only v1 is visible. Harness must reject it.
        actions = [
            {
                "type": "agent_pm_tool",
                "tool": "@fixture/marker@2.0.0",
                "arguments": {"phase": phase},
            }
        ]
    elif number == 0:
        # These are the Runner's actual scoped targets, not a new name resolver.
        tools = request["effective_phase"]["active_tools"]
        if not tools:
            raise RuntimeError("Expected at least one visible fixture Tool")
        actions = [
            {
                "type": "agent_pm_tool",
                "tool": tool.get("identity") or tool["name"],
                "arguments": {"phase": phase},
            }
            for tool in tools
        ]
    else:
        transcript = json.dumps(request["transcript"])
        markers = [m for m in ["MARKER-V1", "MARKER-V2"] if m in transcript]
        actions = [
            {
                "type": "phase_completion",
                "outcome": "complete",
                "output": {"phase": phase, "observed_markers": markers},
            }
        ]
    return {
        "assistant_content": f"Local deterministic fixture: {phase} turn {number + 1}.",
        "actions": [
            {"id": f"{phase}-{number}-{i}", "action": action}
            for i, action in enumerate(actions)
        ],
        "finish_reason": "tool_calls",
    }


def main():
    capture, hidden = Path(sys.argv[1]), sys.argv[2] == "hidden"
    turns = {}
    for line in sys.stdin:
        frame = json.loads(line)
        if (
            frame["protocol"] != "agentpm-service"
            or frame["version"] != 1
            or frame["service"] != "model"
        ):
            raise RuntimeError("Unexpected process-service frame")
        if frame["kind"] == "initialize":
            kind = "initialized"
            result = {
                "registry_id": frame["payload"]["registry_id"],
                "model": frame["payload"]["model"],
                "ready": True,
                "capabilities": {
                    "semantic_actions": True,
                    "structured_output": True,
                    "multimodal_input": False,
                    "usage_reporting": False,
                    "context_window_tokens": 16000,
                },
            }
        else:
            if frame["kind"] != "request" or frame["method"] != "generate":
                raise RuntimeError("Unexpected model operation")
            request = frame["payload"]["request"]
            # Only synthetic inputs are used; raw requests remain in this ignored run.
            with capture.open("a", encoding="utf-8") as stream:
                stream.write(json.dumps(request) + "\n")
            kind, result = "response", response(request, turns, hidden)
        print(
            json.dumps(
                {
                    "protocol": "agentpm-service",
                    "version": 1,
                    "kind": kind,
                    "id": frame["id"],
                    "service": "model",
                    "result": result,
                }
            ),
            flush=True,
        )


if __name__ == "__main__":
    main()
