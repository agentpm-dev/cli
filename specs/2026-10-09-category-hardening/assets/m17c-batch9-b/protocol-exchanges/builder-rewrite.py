"""Assemble the reference draft from retained contracts and already captured exchanges."""

import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[5]
PAGE = ROOT / "agentpm-api/docs/v0.2/reference/harness-protocols.mdx"
BEFORE = (HERE / "builder-before.mdx").read_text()
text = BEFORE
sources = []


def load(path):
    path = ROOT / path
    return json.loads(path.read_text())


def jsonl(path):
    return [json.loads(line) for line in (ROOT / path).read_text().splitlines()]


def example(title, values, origin, explanation="", language="json"):
    sources.append(
        {"title": title, "origin": str(origin), "values": values, "language": language}
    )
    if language == "jsonl":
        body = "\n".join(json.dumps(value, separators=(",", ":")) for value in values)
    else:
        assert len(values) == 1
        body = json.dumps(values[0], indent=2)
    return (
        "\n"
        + explanation
        + "\n\n```"
        + language
        + ' title="'
        + title
        + '"\n'
        + body
        + "\n```\n\n"
    )


def before(heading, content):
    global text
    text = text.replace(heading, content + heading, 1)


def after_section(heading, content):
    global text
    start = text.index(heading)
    level = len(heading.split(" ")[0])
    match = re.search(r"^#{1," + str(level) + r"} ", text[start + len(heading) :], re.M)
    end = start + len(heading) + match.start() if match else len(text)
    text = text[:end].rstrip() + "\n\n" + content.strip() + "\n\n" + text[end:]


sdk = "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/protocol-exchanges/sdk-consumers/"
rows = jsonl(sdk + "draft-node.frames.jsonl")
frames = [row["frame"] for row in rows]
unready = [row["frame"] for row in jsonl(sdk + "draft-unready-node.frames.jsonl")]


def request(method):
    return next(
        frame
        for frame in frames
        if frame.get("method") == method and frame["kind"] == "request"
    )


run_request = request("start_run")
run_response = next(
    frame
    for frame in frames
    if frame.get("id") == run_request["id"] and frame["kind"] == "response"
)
shutdown = request("shutdown")
shutdown_response = next(
    frame
    for frame in frames
    if frame.get("id") == shutdown["id"] and frame["kind"] == "response"
)
error = next(
    frame
    for frame in unready
    if frame["kind"] == "error" and frame["error"]["code"] == "preflight_not_ready"
)
failed_request = next(
    frame
    for frame in unready
    if frame.get("id") == error["id"] and frame["kind"] == "request"
)
approval = jsonl(sdk + "draft-node-approval-exchange.jsonl")
terminal = next(
    frame
    for frame in frames
    if frame.get("method") == "harness_event"
    and frame["payload"]["event_type"] == "run_completed"
)

orientation = """## Choose the boundary

A host application uses **machine control** to open a Session and start Runs. During a Run, Harness can call back into that host or send work to a configured **process service**. Direct Tool/Knowledge commands return one result and exit. **MCP** uses a separate HTTP or stdio channel.

| You are implementing | Read first | What crosses the boundary |
|---|---|---|
| An application driving Harness | [Machine control](#harness-machine-protocol) | Requests, responses, events and host callbacks on persistent JSONL pipes |
| A model, Hook, retrieval, Memory or approval provider | [Process services](#common-process-service-protocol) | Role-specific requests and complete results on persistent JSONL pipes |
| A command wrapper | [Tool](#agentpm-run---machine) or [Knowledge query](#knowledge-query-machine-behavior) | One command invocation and one JSON result |
| An MCP client or server | [MCP](#agentpm-serve---mcp---machine) | MCP JSON-RPC, separately from stdout lifecycle events |

The exchanges below come from credential-free local CLI/SDK captures or explicitly labeled contract fixtures. **Selected fields** means a projection of a captured message, not a complete replacement frame. Full field tables remain beside each exchange; expandable tables retain the longer lookup lists.

"""
before("## Harness Machine Protocol", orientation)
before(
    "`agentpm harness --machine`",
    "The application owns the control requests; Harness owns execution and sends both results and events back on the same connection. Initialize once, register the needed host services, then start one Run at a time.\n\n`agentpm harness --machine`",
)
control = example(
    "Start a Run: application to Harness",
    [run_request],
    sdk + "draft-node.frames.jsonl",
    "In the captured Node host, `client.run(...)` sends this request. Keep its ID until the terminal response arrives.",
)
control += example(
    "Run result: selected response fields",
    [
        {k: run_response[k] for k in ["protocol", "version", "kind", "id"]}
        | {"payload": {k: run_response["payload"][k] for k in ["status", "output"]}}
    ],
    sdk + "draft-node.frames.jsonl",
    "Selected fields from the response to that request; the full `payload.report` is omitted here. Events and callbacks can arrive before this response. The matching ID tells the SDK which call has finished.",
)
control += example(
    "A Run rejected before execution",
    [failed_request, error],
    sdk + "draft-unready-node.frames.jsonl",
    "A second local fixture removes its Loop manifest. The same `start_run` operation gets an error instead of a Run result. The SDK turns this correlated frame into `HarnessProtocolError`.",
    "jsonl",
)
before("All operations below are client", control)
# Replace the old illustrative close and approval frames with actual captures.
text = (
    re.sub(
        r"```jsonl\n.*?\n```",
        lambda m: example(
            "Close the Session",
            [shutdown, shutdown_response],
            sdk + "draft-node.frames.jsonl",
            "After the Run result, shutdown is a separate correlated exchange.",
            "jsonl",
        ).strip(),
        text,
        count=1,
        flags=re.S,
    )
    if False
    else text
)
old_close = re.search(
    r"Compact validated control exchange.*?```jsonl\n.*?\n```", text, re.S
)
text = (
    text[: old_close.start()]
    + example(
        "Close the Session",
        [shutdown, shutdown_response],
        sdk + "draft-node.frames.jsonl",
        "After the Run result, close the Session with its own request ID (one frame per line).",
        "jsonl",
    ).strip()
    + text[old_close.end() :]
)
start = text.index("### Host-service exchange")
a = re.search(r"```jsonl\n.*?\n```", text[start:], re.S)
a_start = start + a.start()
a_end = start + a.end()
text = (
    text[:a_start]
    + example(
        "Approval callback and its response",
        approval,
        sdk + "draft-node-approval-exchange.jsonl",
        "Actual CLI → SDK request, followed by SDK → CLI response. Here the outer ID belongs to the approval callback, not to the application's outstanding Run request.",
        "jsonl",
    ).strip()
    + text[a_end:]
)
consumer = (HERE / "sdk-consumers/sdk-examples.md").read_text()
lifecycle = consumer.split("## Lifecycle consumer fragment\n")[1].split(
    "## Approval consumer fragment\n"
)[0]
callback = consumer.split("## Approval consumer fragment\n")[1]
after_section(
    "### Host-service exchange",
    "### Consumer SDK handling\n\n"
    + lifecycle
    + "\n#### Approval callback in the application\n\n"
    + callback,
)
event = example(
    "A completed Run event",
    [terminal],
    sdk + "draft-node.frames.jsonl",
    "This actual event was buffered while the Run was executing. Its envelope is `kind: event`; its nested `payload.event_type` is `run_completed`. The SDK returns the inner event object from its event-wait API.",
)
before(
    "Terminal status is ",
    event
    + "An event reports what happened. The correlated Run response completes the waiting call.\n\nTerminal status is ",
)
# Actual local process-service initialization/generation evidence retained from earlier verification.
old = load(
    "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/harness/runtime-receipts.json"
)["released"]["process_cases"][0]["wire"]
init = next(row for row in old if row["request"]["method"] == "initialize")
generate = next(row for row in old if row["request"]["method"] == "generate")
start = text.index("## Common Process-Service Protocol")
m = re.search(r"```jsonl\n.*?\n```", text[start:], re.S)
text = (
    text[: start + m.start()]
    + example(
        "Initialize a process model",
        [init["request"], init["response"]],
        "harness/runtime-receipts.json released.process_cases[0].wire",
        "Here Harness starts a local model service and receives its capability advertisement. These are complete captured frames.",
        "jsonl",
    ).strip()
    + text[start + m.end() :]
)
model_request = generate["request"]
project = {
    k: model_request[k]
    for k in ["protocol", "version", "kind", "id", "service", "method"]
}
project["payload"] = {
    "selection": model_request["payload"]["selection"],
    "request": {
        k: model_request["payload"]["request"][k] for k in ["phase_id", "run_input"]
    },
}
after_section(
    "### Model generation",
    example(
        "Generate: selected request fields",
        [project],
        "harness/runtime-receipts.json released.process_cases[0].wire",
        "Selected fields from an actual `generate` request. The complete request also carries the resolved runtime, prompt and authorized EffectivePhase listed above.",
    )
    + example(
        "Generate: complete model response",
        [generate["response"]],
        "harness/runtime-receipts.json released.process_cases[0].wire",
        "The local provider completes the phase with structured output. Harness decodes the action proposal, validates the completion, and follows the Loop transition.",
    ),
)
hook = next(
    frame
    for frame in frames
    if frame.get("method") == "host_service" and frame["payload"]["role"] == "hook"
)
hook_response = next(
    frame
    for frame in frames
    if frame.get("id") == hook["id"] and frame["kind"] == "response"
)
after_section(
    "### Hooks",
    example(
        "Hook callback: selected request fields",
        [
            {k: hook[k] for k in ["protocol", "version", "kind", "id", "method"]}
            | {
                "payload": {
                    k: hook["payload"][k] for k in ["role", "registry_id", "method"]
                }
                | {"payload": {"hook": hook["payload"]["payload"]["hook"]}}
            }
        ],
        sdk + "draft-node.frames.jsonl",
        "Selected fields identify the actual Hook callback; its full `input` is omitted here. A process-backed Hook uses the same inner Hook payload with the Hook name as its service method.",
    )
    + example(
        "Hook callback: complete response",
        [hook_response],
        sdk + "draft-node.frames.jsonl",
        "This local host responds to the same callback ID. Harness applies the returned patch before making the model request.",
    ),
)
after_section(
    "### Approval",
    "The [captured approval exchange](#host-service-exchange) and [application callback](#consumer-sdk-handling) show the two sides of this operation. Approving a checkpoint allows the pending phase to start; it does not complete the Run or grant new package permissions.",
)
after_section(
    "### Memory runtime",
    "For example, a `read` action waits for matching package/version/space/mode and returns `records`; `count` returns a count instead. A lifecycle commit returns record IDs only after the provider has applied the requested batch. Use the method table to choose the payload before implementing the callback; individual `write` support does not establish atomic `commit_lifecycle` support.",
)
fixture_dir = "agentpm/crates/agentpm-cli/fixtures/harness/knowledge/"
embed_request = load(fixture_dir + "embedding_provider_request.json")
embed_result = load(fixture_dir + "embedding_provider_result.json")
knowledge_request = load(fixture_dir + "knowledge_runtime_request.json")["request"]
knowledge_result = load(fixture_dir + "knowledge_runtime_result.json")
after_section(
    "## Knowledge runtime and embedding services",
    example(
        "Knowledge retrieve payload fixture",
        [knowledge_request],
        fixture_dir + "knowledge_runtime_request.json",
        "This checked-in contract fixture shows the inner `knowledge.retrieve` payload. It is fixture data, not a claim that this package or a remote backend was queried. The file's `request` container is removed because this method sends the request directly.",
    )
    + example(
        "Knowledge retrieval: fixture result fields",
        [
            {k: knowledge_result[k] for k in ["ok", "package", "version", "mode"]}
            | {
                "results": [
                    {
                        k: knowledge_result["results"][0][k]
                        for k in ["rank", "score", "chunk_id", "source_id", "text"]
                    }
                ]
            }
        ],
        fixture_dir + "knowledge_runtime_result.json",
        "Selected fields from the matching fixture result: the query becomes ranked, identified content. Citation and metadata fields remain defined above.",
    )
    + example(
        "Embedding request payload fixture",
        [embed_request],
        fixture_dir + "embedding_provider_request.json",
        "The separate `embedding.embed` contract receives text plus a complete embedding identity. This is a checked-in fixture, not the one-shot Knowledge CLI adapter.",
    )
    + example(
        "Embedding result fixture",
        [embed_result],
        fixture_dir + "embedding_provider_result.json",
        "The vector has the requested three dimensions and unit norm. A wrong length or invalid normalization fails the runtime parser.",
    ),
)
# MCP version is a source-backed correction. Parent is capturing fresh HTTP evidence.
text = text.replace(
    "the supported MCP version is `2025-06-18`",
    "the server advertises MCP version `2025-03-26`",
).replace('"protocolVersion":"2025-06-18"', '"protocolVersion":"2025-03-26"')
after_section(
    "## agentpm serve --mcp --machine",
    "The advertised version comes from the server's `initialize` result. A client's requested `protocolVersion` does not change this CLI version's fixed advertisement. See the [pinned server source](https://github.com/agentpm-dev/cli/blob/v0.1.48/crates/agentpm-cli/src/commands/serve.rs).",
)
# Keep large lookup data available but put the concrete exchange ahead of it.
for heading, title in [
    ("### Control operations", "All control operations and errors"),
    ("### Event names", "Complete version-1 event names"),
    ("### Semantic action proposals", "All semantic action fields"),
    ("### Hooks", "All Hook inputs and allowed patches"),
    ("### Memory runtime", "All Memory runtime methods"),
]:
    start = text.index(heading)
    match = re.search(r"^#{1,3} ", text[start + len(heading) :], re.M)
    end = start + len(heading) + match.start() if match else len(text)
    part = text[start:end]
    part = re.sub(
        r"(?m)(^\|[^\n]*\n(?:^\|[^\n]*\n)+)",
        lambda m: ":::details[" + title + "]\n\n" + m[0] + "\n:::\n",
        part,
    )
    text = text[:start] + part + text[end:]
PAGE.write_text(text)
(HERE / "builder-example-sources.json").write_text(json.dumps(sources, indent=2) + "\n")
print(
    "First draft written:",
    len(sources),
    "source-backed JSON exchanges, four SDK code fences; all original heading names retained.",
)
