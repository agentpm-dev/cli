"""One-off narrow mapping refinement; does not rebuild earlier page revisions."""

import hashlib
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[5]
PAGE = ROOT / "agentpm-api/docs/v0.2/reference/harness-protocols.mdx"
text = PAGE.read_text()
original = text
(HERE / "builder-sdk-mapping-before.mdx").write_text(original)
manifest = json.loads((HERE / "builder-example-sources.json").read_text())
registry = {item["title"]: item for item in manifest}
message_map = json.loads((HERE / "sdk-consumers/sdk-message-map.json").read_text())
messages = {item["key"]: item for item in message_map["messages"]}
sdk_origin = str((HERE / "sdk-consumers/authored-node.frames.jsonl").relative_to(ROOT))
frames = [
    json.loads(line)["frame"]
    for line in (HERE / "sdk-consumers/authored-node.frames.jsonl")
    .read_text()
    .splitlines()
]


def ordered(value):
    if isinstance(value, dict):
        keys = list(value)
        if "protocol" in value and "version" in value:
            keys = ["protocol", "version"] + [
                key for key in keys if key not in ["protocol", "version"]
            ]
        return {key: ordered(value[key]) for key in keys}
    if isinstance(value, list):
        return [ordered(child) for child in value]
    return value


def box(title, value, origin=sdk_origin, metadata=None):
    value = ordered(value)
    registry[title] = {
        "title": title,
        "origin": origin,
        "values": [value],
        "language": "json",
        **(metadata or {}),
    }
    return '```json title="' + title + '"\n' + json.dumps(value, indent=2) + "\n```\n"


def wire(key, title):
    item = messages[key]
    return box(
        title,
        item["wire_frame"],
        metadata={
            "source_message_map_key": key,
            "source_record": item["source"],
            "projection": item["projection"],
            "omitted_json_pointers": item["omitted_json_pointers"],
        },
    )


def heading(text):
    return "\n#### " + text + "\n\n"


mapping = "The following exchanges show what each SDK call sends and receives in one recorded local Session. Python uses the same operations with its own generated request IDs. Each SDK return value comes from a response's `payload`; it is not the outer wire envelope.\n"
mapping += heading("initialize: open the Session")
mapping += "`client.initialize()` sends this request and returns Session information. The response below shows selected fields; its full preflight and export details are omitted.\n\n"
mapping += (
    wire("initialize.request", "Application (SDK) → Harness: initialize request") + "\n"
)
mapping += (
    wire(
        "initialize.response",
        "Harness → Application (SDK): initialize response, selected fields",
    )
    + "\n"
)
register = next(
    frame
    for frame in frames
    if frame.get("method") == "register_host_service" and frame["kind"] == "request"
)
ack = next(
    frame
    for frame in frames
    if frame.get("id") == register["id"] and frame["kind"] == "response"
)
mapping += "Initialization then flushes queued `register_host_service` requests. The SDK caches their acknowledgments. This captured pair registers the local model callback:\n\n"
mapping += (
    box("Application (SDK) → Harness: register_host_service request", register) + "\n"
)
mapping += (
    box("Harness → Application (SDK): host registration acknowledgment", ack) + "\n"
)
mapping += heading("preflight: read the nested report")
mapping += "`client.preflight()` sends a separate request. The SDK returns its response payload, including the nested `report`; the example shows selected report fields.\n\n"
mapping += (
    wire("preflight.request", "Application (SDK) → Harness: preflight request") + "\n"
)
mapping += (
    wire(
        "preflight.response",
        "Harness → Application (SDK): preflight response, selected fields",
    )
    + "\n"
)
mapping += heading("run: await the terminal result")
mapping += "`client.run(...)` sends `start_run`. Node resolves a Promise; Python blocks until the correlated response arrives. Both receive `status`, `output` and `report` from its payload. Only selected report fields are shown here.\n\n"
mapping += (
    wire("start_run.request", "Application (SDK) → Harness: SDK run request") + "\n"
)
mapping += (
    wire(
        "start_run.response",
        "Harness → Application (SDK): SDK Run result, selected fields",
    )
    + "\n"
)
mapping += heading("waitForEvent: receive the buffered event")
mapping += "`client.waitForEvent(...)` / `client.wait_for_event(...)` sends **no outgoing request**. It searches buffered events and waits if necessary. In this capture, the terminal event arrived before the Run response:\n\n"
mapping += (
    wire(
        "run_completed.event",
        "Harness → Application (SDK): event received during SDK run",
    )
    + "\n"
)
mapping += "The SDK returns the outer frame's complete `payload` as the event value. Its own nested `payload` remains tagged event data; it is not flattened or replaced by the Run result.\n\n"
mapping += heading("shutdown: acknowledge, then release the process")
mapping += "`client.shutdown()` waits for this acknowledgment before stdin closes. `client.stop()` then releases the CLI child process.\n\n"
mapping += (
    wire("shutdown.request", "Application (SDK) → Harness: SDK shutdown request") + "\n"
)
mapping += wire(
    "shutdown.response", "Harness → Application (SDK): SDK shutdown acknowledgment"
)
pattern = r"^\| SDK call\s*\|[^\n]*\n(?:^\|[^\n]*\n)+"
text, count = re.subn(pattern, lambda _: mapping, text, count=1, flags=re.M)
assert count == 1
# The broader shape pass exposes actual inner callback values without changing their wire envelopes.
approval = messages["approval.request"]["wire_frame"]["payload"]["payload"]
answer = messages["approval.response"]["wire_frame"]["payload"]
addition = "The SDK passes this inner request payload to the approval callback; these boxes show payloads, not complete wire frames:\n\n"
addition += (
    box("Harness → Application (SDK): approval callback input payload", approval) + "\n"
)
addition += 'Returning `"approve"` produces this inner response payload; the SDK supplies the outer correlation ID:\n\n'
addition += box("Application (SDK) → Harness: approval response payload", answer)
marker = "### Approval\n\n"
assert marker in text
text = text.replace(marker, marker + addition + "\n", 1)
hook = next(
    frame
    for frame in frames
    if frame.get("method") == "host_service" and frame["payload"]["role"] == "hook"
)
inner = hook["payload"]["payload"]
selected = {
    "hook": inner["hook"],
    "input": {"phase": inner["input"]["phase"], "model": inner["input"]["model"]},
}
hook_addition = "For the model-request Hook, the inner `input` contains the phase and model. Selected fields from the captured callback payload:\n\n"
hook_addition += (
    box("Harness → Application (SDK): Hook input payload, selected fields", selected)
    + "\n"
)
text = text.replace("### Hooks\n\n", "### Hooks\n\n" + hook_addition, 1)
text = text.replace(
    "This checked-in contract fixture shows the inner `knowledge.retrieve` payload. It is fixture data, not a claim that this package or a remote backend was queried. The file's `request` container is removed because this method sends the request directly.",
    "A fixture example of the Knowledge provider request payload. It illustrates the contract; it does not claim this package or a remote backend was queried.",
)
# Give every existing message box a consistent sender, receiver, role and projection label.
titles = {
    "Start a Run: application to Harness": "Application (SDK) → Harness: start_run request",
    "Run result: selected response fields": "Harness → Application (SDK): start_run response, selected fields",
    "A Run rejected before execution: request": "Application (SDK) → Harness: rejected start_run request",
    "A Run rejected before execution: error response": "Harness → Application (SDK): start_run error response",
    "Close the Session: request": "Application (SDK) → Harness: shutdown request",
    "Close the Session: response": "Harness → Application (SDK): shutdown response",
    "Approval callback and its response: request": "Harness → Application (SDK): approval callback request",
    "Approval callback and its response: response": "Application (SDK) → Harness: approval callback response",
    "A completed Run event": "Harness → Application (SDK): run_completed event",
    "Initialize a process model: request": "Harness → model provider process: initialize request",
    "Initialize a process model: response": "Model provider process → Harness: initialized response",
    "Generate: selected request fields": "Harness → model provider process: generate request, selected fields",
    "Generate: complete model response": "Model provider process → Harness: generate response",
    "Hook callback: selected request fields": "Harness → Application (SDK): Hook request, selected fields",
    "Hook callback: complete response": "Application (SDK) → Harness: Hook response",
    "Knowledge retrieve payload fixture": "Harness → Knowledge runtime: request payload fixture",
    "Knowledge retrieval: fixture result fields": "Knowledge runtime → Harness: selected result payload fixture",
    "Embedding request payload fixture": "Harness → embedding runtime: request payload fixture",
    "Embedding result fixture": "Embedding runtime → Harness: result payload fixture",
    "Tool machine success": "CLI → caller: successful Tool stdout result",
    "Tool schema failure": "CLI → caller: Tool schema-error stdout result",
    "Exact Tool SDK request document": "Caller (SDK) → CLI: exact Tool stdin request",
    "Knowledge query: selected actual result": "Knowledge query CLI → caller: selected stdout result",
    "MCP initialize: requested and advertised versions: request": "MCP client → AgentPM MCP server: HTTP initialize request",
    "MCP initialize: requested and advertised versions: response": "AgentPM MCP server → MCP client: HTTP initialize response",
    "MCP ready event on stdout": "AgentPM CLI → launcher: MCP ready stdout event",
    "MCP unknown Tool error: request": "MCP client → AgentPM MCP server: HTTP tools/call request",
    "MCP unknown Tool error: error response": "AgentPM MCP server → MCP client: HTTP error response",
}
for old, new in titles.items():
    needle = 'title="' + old + '"'
    assert needle in text, old
    text = text.replace(needle, 'title="' + new + '"', 1)
    registry[new] = {**registry[old], "title": new}
# The unchanged adapter shape remains a labeled shape fixture, not a newly claimed capture.
untitled = list(re.finditer(r"```json\n(.*?)\n```", text, re.S))
assert len(untitled) == 1
match = untitled[0]
adapter_value = json.loads(match[1])
shape_file = HERE / "builder-retained-adapter-shape.json"
shape_file.write_text(
    json.dumps(
        {
            "source": "builder-sdk-mapping-before.mdx",
            "source_sha256": hashlib.sha256(original.encode()).hexdigest(),
            "value": adapter_value,
            "kind": "unchanged contract shape; original native adapter execution baseline",
        },
        indent=2,
    )
    + "\n"
)
new_adapter = box(
    "Knowledge query CLI → embedding adapter: request payload shape",
    adapter_value,
    "builder-retained-adapter-shape.json",
)
text = text[: match.start()] + new_adapter.rstrip() + text[match.end() :]


# Order envelope keys recursively; never add sender/receiver fields to actual wire objects.
def reorder(match):
    title, body = match.groups()
    value = ordered(json.loads(body))
    return '```json title="' + title + '"\n' + json.dumps(value, indent=2) + "\n```"


text = re.sub(r'```json title="([^"]+)"\n(.*?)\n```', reorder, text, flags=re.S)
# Executable SDK fragments and parent-owned orientation/direction text are byte-preserved.
sdk_pattern = r'```(typescript|python) title="([^"]+)"\n(.*?)\n```'
assert re.findall(sdk_pattern, original, re.S) == re.findall(sdk_pattern, text, re.S)
assert (
    original.split("### Consumer SDK handling")[0].split("### Control operations")[0]
    == text.split("### Consumer SDK handling")[0].split("### Control operations")[0]
)
assert text.count(":::details[") == original.count(":::details[") == 5
PAGE.write_text(text)
current_titles = re.findall(r'```json title="([^"]+)"', text)
assert len(current_titles) == len(set(current_titles))
(HERE / "builder-example-sources.json").write_text(
    json.dumps([registry[title] for title in current_titles], indent=2) + "\n"
)
(HERE / "builder-sdk-mapping-change.json").write_text(
    json.dumps(
        {
            "removed_table": "Only the new five-row SDK mapping table; original lookup rows retained",
            "new_mapping_facts": [
                "initialize flushes queued registrations; acknowledgment cache",
                "preflight returns payload with nested report",
                "run returns status/output/report; Node Promise and Python blocking",
                "event wait sends no request; buffered outer payload with nested tagged data",
                "shutdown acknowledgment before stdin closes; stop releases child",
            ],
            "sdk_executable_fences_byte_identical": True,
            "disclosures": 5,
            "message_boxes": len(current_titles),
        },
        indent=2,
    )
    + "\n"
)
print(
    "SDK mapping draft written:",
    len(current_titles),
    "direction-labeled JSON boxes; four SDK fences unchanged; five disclosures unchanged.",
)
