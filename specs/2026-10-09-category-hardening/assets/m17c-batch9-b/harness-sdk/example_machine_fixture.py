"""Deterministic SDK callback transport fixture, not a Harness engine."""

import json
import os
import sys
from pathlib import Path

PROTOCOL = "agentpm-harness-machine"
role = sys.argv[1]
registrations = []
requests = {
    "embedding": (
        "embed",
        {
            "provider": "fixture",
            "model": "unit-vector",
            "dimensions": 3,
            "normalized": True,
            "text": "local",
        },
    ),
    "knowledge": (
        "retrieve",
        {
            "request": {
                "package": "@fixture/docs",
                "version": "1.0.0",
                "mode": "context_document",
                "document": "context.md",
            }
        },
    ),
    "memory": (
        "count",
        {
            "request": {
                "package": "@fixture/memory",
                "package_version": "1.0.0",
                "space": "notes",
                "scope": {"user": "fixture-user"},
                "now": "2026-12-20T00:00:00Z",
            }
        },
    ),
    "hook": (
        "before_tool_call",
        {
            "input": {
                "phase_id": "act",
                "tool": "@fixture/blocked@1.0.0",
                "arguments": {},
            }
        },
    ),
    "approval": (
        "request_approval",
        {
            "checkpoint": {
                "id": "review",
                "type": "approval",
                "before_phase": "act",
                "on_reject": "$abort",
            }
        },
    ),
}


def write(kind, request_id=None, payload=None):
    frame = dict(protocol=PROTOCOL, version=1, kind=kind, payload=payload)
    if request_id is not None:
        frame["id"] = request_id
    print(json.dumps(frame), flush=True)


for line in sys.stdin:
    frame = json.loads(line)
    if frame["kind"] == "response" and frame.get("id") == "callback":
        write(
            "event",
            payload={
                "event_type": "fixture_callback_done",
                "payload": frame["payload"],
            },
        )
        continue
    if frame["kind"] == "error":
        raise RuntimeError(frame["error"])
    method = frame.get("method")
    if method == "initialize":
        write(
            "response",
            frame["id"],
            {
                "session": {"protocol": PROTOCOL, "version": 1},
                "preflight": {"status": "ready"},
            },
        )
    elif method == "register_host_service":
        registration = frame["payload"]
        assert registration["role"] == role
        registrations.append(registration)
        if capture := os.getenv("HARNESS_EXAMPLE_CAPTURE"):
            Path(capture).write_text(json.dumps(registrations, indent=2) + "\n")
        write(
            "response",
            frame["id"],
            {
                "registered": True,
                "active": True,
                "service": {"role": role, "registry_id": registration["registry_id"]},
            },
        )
        service_method, payload = requests[role]
        print(
            json.dumps(
                dict(
                    protocol=PROTOCOL,
                    version=1,
                    kind="request",
                    id="callback",
                    method="host_service",
                    payload=dict(
                        role=role,
                        registry_id=registration["registry_id"],
                        method=service_method,
                        payload=payload,
                    ),
                )
            ),
            flush=True,
        )
    elif method == "shutdown":
        write("response", frame["id"], {"shutdown": True})
        break
    else:
        raise AssertionError(method)
