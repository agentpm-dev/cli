"""Host one deterministic Harness Run with explicit callbacks and cleanup."""

import json
import signal
import sys
import threading
from pathlib import Path

from agentpm import HarnessClient

client = HarnessClient(config_path="agentpm.sdk.harness.json")
events = []
callbacks = []


def model(payload):
    """Follow react-loop's outcomes without an external model request."""
    request = payload.get("request", payload)
    phase = request.get("phase_id")
    if phase is None:
        nested = request.get("phase", {})
        phase = nested.get("phase_id") or nested.get("id")
    usage = {"input_tokens": 0, "output_tokens": 0, "total_tokens": 0}
    if phase == "act":
        return {
            "assistant_content": "The approved action phase completed.",
            "actions": [],
            "usage": usage,
            "finish_reason": "stop",
        }
    if phase not in {"reason", "reflect"}:
        raise RuntimeError(f"Unexpected phase: {phase}")
    return {
        "assistant_content": None,
        "actions": [
            {
                "id": f"finish-{phase}",
                "action": {
                    "type": "phase_completion",
                    "outcome": "act" if phase == "reason" else "complete",
                    "output": {"summary": "The local SDK host completed its task."},
                },
            }
        ],
        "usage": usage,
        "finish_reason": "tool_calls",
    }


def before_model(_payload):
    """Allow the model request and record that the Hook was called."""
    callbacks.append("before_model_request")
    return {"decision": "continue"}


def approve(_request):
    """Approve this example; a real host should apply its own policy."""
    callbacks.append("approve-next-action")
    return "approve"


def cancel(_signum, _frame):
    """Request cancellation; the main thread still saves and shuts down."""
    client.cancel_run()


def collect_events():
    """Consume events while the main thread waits for the Run result."""
    events.extend(client.events())


client.register_model_provider(
    "session-model",
    model,
    {
        "model": "deterministic-session",
        "context_window_tokens": 8000,
    },
)
client.on_before_model_request(before_model, registry_id="session-hook")
client.on_approval(approve)
signal.signal(signal.SIGINT, cancel)
capture = Path("capture")
capture.mkdir(exist_ok=True)
collector = threading.Thread(target=collect_events, daemon=True)
try:
    client.initialize()
    collector.start()
    preflight = client.preflight()
    (capture / "preflight.json").write_text(json.dumps(preflight, indent=2))
    if preflight.get("report", {}).get("status") not in {
        "ready",
        "ready_with_warnings",
    }:
        raise RuntimeError("Preflight is not ready; inspect capture/preflight.json")
    result = client.run("Check this local SDK host.")
    (capture / "result.json").write_text(json.dumps(result, indent=2))
    print(
        json.dumps(
            {
                "status": result["status"],
                "terminal": result["report"]["terminal_status"],
                "phases": [
                    phase["phase_id"] for phase in result["report"]["phase_summaries"]
                ],
            }
        )
    )
except RuntimeError as error:
    (capture / "error.json").write_text(
        json.dumps(
            {
                "code": getattr(error, "code", None),
                "message": str(error),
            },
            indent=2,
        )
    )
    print(error, file=sys.stderr)
    raise SystemExit(1) from error
finally:
    client.shutdown()
    if collector.is_alive():
        collector.join(timeout=5)
    (capture / "events.jsonl").write_text(
        "".join(json.dumps(event) + "\n" for event in events)
    )
    (capture / "callbacks.json").write_text(json.dumps(callbacks, indent=2))
