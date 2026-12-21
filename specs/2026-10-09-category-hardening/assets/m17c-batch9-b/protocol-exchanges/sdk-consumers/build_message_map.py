"""Project real Node SDK exchange captures into auditable reader-sized messages."""

import hashlib
import json
from pathlib import Path

out = Path(__file__).resolve().parent
capture = out / "authored-node.frames.jsonl"
records = [json.loads(line) for line in capture.read_text().splitlines()]
directional = {
    direction: (out / ("authored-node-" + direction + ".jsonl"))
    .read_text()
    .splitlines()
    for direction in ["sdk-to-cli", "cli-to-sdk"]
}


def get(frame_id, direction, kind):
    return next(
        r
        for r in records
        if r["frame"].get("id") == frame_id
        and r["direction"] == direction
        and r["frame"]["kind"] == kind
    )


def ordered(frame):
    return {
        key: frame[key]
        for key in ["protocol", "version", "kind", "id", "method", "payload", "error"]
        if key in frame
    }


def subset(projected, original, pointer=""):
    if isinstance(projected, dict):
        assert isinstance(original, dict), pointer
        for key, value in projected.items():
            assert key in original, (pointer, key)
            subset(value, original[key], pointer + "/" + key)
    else:
        assert projected == original, (pointer, projected, original)


def omitted(projected, original, pointer=""):
    result = []
    if isinstance(projected, dict) and isinstance(original, dict):
        for key, value in original.items():
            if key not in projected:
                result.append(pointer + "/" + key)
            else:
                result.extend(omitted(projected[key], value, pointer + "/" + key))
    return result


entries = []


def add(key, sdk_call, record, payload=None, delivery=None, callback=False):
    original = record["frame"]
    frame = ordered(original)
    if payload is not None:
        frame["payload"] = payload
    subset(frame, original)
    assert list(frame)[:2] == ["protocol", "version"]
    direction = record["direction"]
    raw_file = "authored-node-" + direction + ".jsonl"
    line = next(
        i for i, value in enumerate(directional[direction], 1) if value == record["raw"]
    )
    assert json.loads(directional[direction][line - 1]) == original
    sender, recipient = (
        ("Application SDK", "Harness CLI")
        if direction == "sdk-to-cli"
        else ("Harness CLI", "Application SDK")
    )
    missing = omitted(frame, original)
    item = {
        "key": key,
        "sdk_call": sdk_call,
        "sender": sender,
        "recipient": recipient,
        "kind": frame["kind"],
        "caption": sender + " → " + recipient + " — " + frame["kind"],
        "projection": "selected fields" if missing else "complete frame",
        "omitted_json_pointers": missing,
        "source": {
            "capture_file": capture.name,
            "capture_record_line": record["sequence"],
            "capture_sequence": record["sequence"],
            "raw_file": raw_file,
            "raw_line": line,
            "raw_line_sha256": hashlib.sha256(record["raw"].encode()).hexdigest(),
        },
        "wire_frame": frame,
    }
    if delivery:
        value = original["payload"]["payload"] if callback else frame["payload"]
        item["sdk_delivery"] = {
            "label": delivery,
            "source_json_pointer": "/payload/payload" if callback else "/payload",
            "value_kind": (
                "callback input"
                if callback
                else "structured event" if frame["kind"] == "event" else "return object"
            ),
            "projection": (
                "selected fields" if missing and not callback else "complete value"
            ),
            "value": value,
        }
    entries.append(item)


add("initialize.request", "client.initialize()", get("sdk-1", "sdk-to-cli", "request"))
r = get("sdk-1", "cli-to-sdk", "response")
p = r["frame"]["payload"]
add(
    "initialize.response",
    "client.initialize()",
    r,
    {
        "session": p["session"],
        "preflight": {"status": p["preflight"]["status"]},
        "required_host_services": p["required_host_services"],
    },
    "SDK return object — selected outer-payload fields; not a wire envelope",
)
add("preflight.request", "client.preflight()", get("sdk-5", "sdk-to-cli", "request"))
r = get("sdk-5", "cli-to-sdk", "response")
p = r["frame"]["payload"]["report"]
add(
    "preflight.response",
    "client.preflight()",
    r,
    {
        "report": {
            k: p[k]
            for k in [
                "status",
                "supported_standards",
                "harness_support",
                "local_readiness",
            ]
        }
    },
    "SDK return object — selected outer-payload fields, including nested report",
)
add(
    "start_run.request",
    "client.run() / client.startRun()",
    get("sdk-6", "sdk-to-cli", "request"),
)
r = get("sdk-6", "cli-to-sdk", "response")
p = r["frame"]["payload"]
add(
    "start_run.response",
    "client.run() / client.startRun()",
    r,
    {
        "status": p["status"],
        "output": p["output"],
        "report": {
            k: p["report"][k] for k in ["session_id", "run_id", "terminal_status"]
        },
    },
    "SDK Run result — selected outer-payload fields; not a wire envelope",
)
r = next(
    r
    for r in records
    if r["direction"] == "cli-to-sdk"
    and r["frame"]["kind"] == "event"
    and r["frame"].get("payload", {}).get("event_type") == "run_completed"
)
add(
    "run_completed.event",
    "client.waitForEvent() / client.wait_for_event(); no wire request",
    r,
    delivery="SDK event value — the complete outer payload; its nested payload remains tagged event data",
)
add("shutdown.request", "client.shutdown()", get("sdk-7", "sdk-to-cli", "request"))
add(
    "shutdown.response",
    "client.shutdown()",
    get("sdk-7", "cli-to-sdk", "response"),
    delivery="SDK return object — outer payload",
)
r = next(
    r
    for r in records
    if r["direction"] == "cli-to-sdk"
    and r["frame"]["kind"] == "request"
    and r["frame"].get("method") == "host_service"
    and r["frame"]["payload"]["role"] == "approval"
)
add(
    "approval.request",
    "client.onApproval() / client.on_approval() handler invocation",
    r,
    delivery="SDK callback input — inner approval payload only; the SDK retains the outer correlation ID",
    callback=True,
)
add(
    "approval.response",
    "SDK reply after the approval handler returns",
    get(r["frame"]["id"], "sdk-to-cli", "response"),
)
artifact = {
    "schema_version": 1,
    "scope": "Builder projection registry: actual Node capture; IDs and values unchanged; ordering only puts protocol/version first",
    "origin": {
        "capture_file": capture.name,
        "capture_sha256": hashlib.sha256(capture.read_bytes()).hexdigest(),
        "runtime_receipt": "authored-summary.json",
        "fixture": "Deterministic local callbacks, published SDK0.1.18 and released CLI0.1.48; no invented messages or values",
    },
    "reader_note": "Wire frames include protocol/version/kind; sdk_delivery.value is separately labeled and is not a wire frame. Selected-field projections omit fields without changing retained names or values. IDs are captured opaque values, not caller-generated constants to depend on.",
    "messages": entries,
}
(out / "sdk-message-map.json").write_text(
    json.dumps(artifact, indent=2, ensure_ascii=False) + "\n"
)
md = "# Captured SDK message map\n\nAll blocks below are actual wire frames. Captured IDs and selected values are unchanged; large response payloads are explicitly marked as selected fields. SDK-delivered values are described separately and retain the indicated payload nesting. Complete source and omitted-field pointers are in `sdk-message-map.json`.\n\n"
for entry in entries:
    md += (
        "## "
        + entry["key"]
        + "\n\n**"
        + entry["caption"]
        + "** ("
        + entry["projection"]
        + ").\n\n```json\n"
        + json.dumps(entry["wire_frame"], indent=2, ensure_ascii=False)
        + "\n```\n\n"
    )
    if "sdk_delivery" in entry:
        d = entry["sdk_delivery"]
        md += (
            "SDK delivery: **"
            + d["label"]
            + "** from `"
            + d["source_json_pointer"]
            + "`.\n\n"
        )
    md += (
        "Source: `"
        + entry["source"]["raw_file"]
        + ":"
        + str(entry["source"]["raw_line"])
        + "`; capture sequence "
        + str(entry["source"]["capture_sequence"])
        + ".\n\n"
    )
(out / "sdk-message-map.md").write_text(md)
(out / "sdk-message-map-audit.json").write_text(
    json.dumps(
        {
            "messages": len(entries),
            "all_selected_values_match_raw_source": True,
            "protocol_version_first_two_keys": True,
            "every_message_has_sender_recipient_kind": True,
            "sdk_values_distinct_from_wire_frames": True,
            "registry_sha256": hashlib.sha256(
                (out / "sdk-message-map.json").read_bytes()
            ).hexdigest(),
        },
        indent=2,
    )
    + "\n"
)
print(
    "Ready: sdk-message-map.json / sdk-message-map.md;",
    len(entries),
    "source-matched messages; all directions/kinds explicit",
)
