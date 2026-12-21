"""Add the final captured examples to the current draft, preserving parent edits."""

import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[5]
PAGE = ROOT / "agentpm-api/docs/v0.2/reference/harness-protocols.mdx"
text = PAGE.read_text()
intro = text.split("## Choose the boundary")[0]
registry = json.loads((HERE / "builder-example-sources.json").read_text())


def block(title, values, origin, prose, language="json"):
    registry.append(
        {"title": title, "origin": str(origin), "values": values, "language": language}
    )
    body = (
        "\n".join(json.dumps(v, separators=(",", ":")) for v in values)
        if language == "jsonl"
        else json.dumps(values[0], indent=2)
    )
    return prose + "\n\n```" + language + ' title="' + title + '"\n' + body + "\n```\n"


def append(heading, content):
    global text
    start = text.index(heading)
    level = len(heading.split(" ")[0])
    match = re.search(r"^#{1," + str(level) + r"} ", text[start + len(heading) :], re.M)
    end = start + len(heading) + match.start() if match else len(text)
    text = text[:end].rstrip() + "\n\n" + content.strip() + "\n\n" + text[end:]


text = text.replace(
    "**MCP** uses a separate HTTP or stdio channel.",
    "**MCP** has its own JSON-RPC transport; the standalone server below uses HTTP. Harness imports support HTTP or stdio.",
)
# Replace the old illustrative embedding envelope with directly identified contract fixtures.
start = text.index("## Knowledge runtime and embedding services")
end = text.index("## agentpm run --machine", start)
part = text[start:end]
part = re.sub(r"```jsonl\n.*?\n```\n", "", part, count=1, flags=re.S)
text = text[:start] + part + text[end:]
# Remove the duplicate bare ModelTurn: its complete captured response is immediately above.
start = text.index("### Semantic action proposals")
end = text.index("### Hooks", start)
part = text[start:end]
part = re.sub(
    r"Compact service result, including an omitted optional assistant_content:\n\n```json\n.*?\n```",
    'The [complete captured model response](#model-generation) shows `phase_completion` with output `{"message":"hello"}` and no `assistant_content`. That action completes the phase; the Loop decides the next transition.',
    part,
    flags=re.S,
)
text = text[:start] + part + text[end:]
tools = json.loads((HERE / "builder-tool-receipts.json").read_text())
start = text.index("## agentpm run --machine")
end = text.index("### SDK Tool requests", start)
part = text[start:end]
replacement = block(
    "Tool machine success",
    [tools[0]["stdout"]],
    "builder-tool-receipts.json[0]",
    'Actual stdout from `agentpm run @fixture/echo --machine --input \'{"message":"hello"}\'` in a local fixture workspace. The fixture Tool echoes the message; no Registry lookup or model request is involved.',
)
part = re.sub(r"```json\n.*?\n```", lambda _: replacement, part, count=1, flags=re.S)
text = text[:start] + part + text[end:]
append(
    "## agentpm run --machine",
    block(
        "Tool schema failure",
        [tools[1]["stdout"]],
        "builder-tool-receipts.json[1]",
        "Invoking the same Tool with `{}` fails its required `message` input before execution. This is a machine result envelope with nonzero process exit, not a Harness machine `kind: error` frame.",
    ),
)
append(
    "### SDK Tool requests",
    block(
        "Exact Tool SDK request document",
        [json.loads(tools[2]["stdin"])],
        "builder-tool-receipts.json[2]",
        "Actual stdin from the local fixture's `--sdk-request` invocation. The SDK selects an absolute installed directory and an exact package version; the CLI returned the same successful Tool output above. The temporary path identifies this capture, not a path to copy into another workspace.",
    ),
)
query_path = (
    ROOT
    / "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-a-pilot/release-runtime-receipts.json"
)
query = next(
    row
    for row in json.loads(query_path.read_text())["cases"]
    if row["label"] == "query-adapter"
)
result = json.loads(query["stdout"])
projection = {k: result[k] for k in ["target", "name", "version", "mode", "query"]}
projection["results"] = [result["results"][0]]
append(
    "## Knowledge Query Machine Behavior",
    block(
        "Knowledge query: selected actual result",
        [projection],
        str(query_path.relative_to(ROOT)) + " cases.query-adapter",
        "Selected output from a released-CLI local vector query using an explicit embedding adapter. The first returned row is shown; another lower-scoring row is omitted. The response records corpus `row: 0`, not a one-based retrieval `rank`. Here `text` is null because this command did not request `--include-text`.",
    ),
)
mcp = json.loads((HERE / "mcp-capture.json").read_text())
exchanges = mcp["http_exchanges"]
assert exchanges
init = exchanges[0]
assert init["response"]["result"]["protocolVersion"] == "2025-03-26"
start = text.index("## agentpm serve --mcp --machine")
end = text.index("### MCP machine events", start)
part = text[start:end]
part = re.sub(
    r"```jsonl\n.*?\n```",
    lambda _: block(
        "MCP initialize: requested and advertised versions",
        [init["request"], init["response"]],
        "mcp-capture.json http_exchanges[0]",
        "Actual released-CLI HTTP exchange: the client asks for `2025-06-18`; the server result advertises its fixed `2025-03-26`. Both frames carry HTTP request ID `1`. The advertisement, not the client parameter, identifies this server response.",
        "jsonl",
    ),
    part,
    count=1,
    flags=re.S,
)
part += "\nThe successful Tool-call result also includes `structuredContent` with the JSON Tool output, alongside its text serialization.\n\n"
text = text[:start] + part + text[end:]
unknown = next(
    row
    for row in exchanges
    if row.get("response") and row["response"].get("error", {}).get("code") == -32602
)
append(
    "## agentpm serve --mcp --machine",
    block(
        "MCP unknown Tool error",
        [unknown["request"], unknown["response"]],
        "mcp-capture.json http_exchanges",
        "The capture discovered the server's Tool names with `tools/list`, then deliberately called `missing-tool`. This HTTP 200 response carries a JSON-RPC `-32602` application error. It did not execute a Tool or contact a remote API.",
        "jsonl",
    ),
)
ready = next(
    event for event in mcp["machine_stdout_events"] if event["event"] == "ready"
)
append(
    "### MCP machine events",
    block(
        "MCP ready event on stdout",
        [ready],
        "mcp-capture.json machine_stdout_events",
        "While HTTP handles JSON-RPC, the server process emits this complete lifecycle frame on stdout. Read its endpoint before sending HTTP requests. Its protocol and event fields differ from both HTTP JSON-RPC and Harness machine envelopes.",
    ),
)
assert text.split("## Choose the boundary")[0] == intro
PAGE.write_text(text)
(HERE / "builder-example-sources.json").write_text(
    json.dumps(registry, indent=2) + "\n"
)
print("Added actual Tool/query/MCP exchanges; preserved parent opening verbatim.")
