"""Audit final source against captured examples, native compiler and retained contracts."""

import hashlib
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[5]
API = ROOT / "agentpm-api"
PAGE = API / "docs/v0.2/reference/harness-protocols.mdx"
before = (HERE / "builder-before.mdx").read_text()
after = PAGE.read_text()


def normalize(value):
    return re.sub(r"\s+", " ", value).strip()


def sections(source):
    matches = list(re.finditer(r"^#{1,3} (.+)$", source, re.M))
    return [
        (
            match[1],
            source[match.end() : next_match.start() if next_match else len(source)],
        )
        for match, next_match in zip(matches, matches[1:] + [None])
    ]


before_headings = [title for title, _ in sections(before)]
after_headings = [title for title, _ in sections(after)]
assert set(before_headings) <= set(after_headings)


def rows(source):
    return [
        normalize(line)
        for line in source.splitlines()
        if line.startswith("|") and not re.fullmatch(r"[| :\-]+", line)
    ]


final_sections = dict(sections(after))
retention = []
for heading, body in sections(before):
    previous_rows = rows(body)
    current_rows = rows(final_sections[heading])
    missing = [row for row in previous_rows if row not in current_rows]
    assert not missing, (heading, missing)
    no_code = re.sub(r"```.*?```", "", body, flags=re.S)
    paragraphs = [
        normalize(p)
        for p in no_code.split("\n\n")
        if p.strip() and not p.lstrip().startswith("|")
    ]
    modified = [p for p in paragraphs if p not in normalize(after)]
    retention.append(
        {
            "heading": heading,
            "heading_retained": True,
            "table_rows_retained": len(previous_rows),
            "table_rows_retained_in_original_heading": True,
            "prose_reworded_or_relocated": modified,
            "disposition": "All field rows retained. Explanations remain, with captured examples alongside; long lookup tables use native details. Code examples are replaced/expanded by source-tracked exchanges. MCP advertised version corrected against pinned source and actual released CLI.",
        }
    )
(HERE / "builder-retention.json").write_text(
    json.dumps(
        {
            "before_sha256": hashlib.sha256(before.encode()).hexdigest(),
            "after_sha256": hashlib.sha256(after.encode()).hexdigest(),
            "original_table_rows": len(rows(before)),
            "all_original_headings_retained": True,
            "sections": retention,
        },
        indent=2,
    )
    + "\n"
)
manifest = json.loads((HERE / "builder-example-sources.json").read_text())
expected = {item["title"]: item for item in manifest}


def source_nodes(value):
    yield value
    if isinstance(value, dict):
        for child in value.values():
            yield from source_nodes(child)
    elif isinstance(value, list):
        for child in value:
            yield from source_nodes(child)
    elif isinstance(value, str) and value.startswith(("{", "[")):
        try:
            decoded = json.loads(value)
        except ValueError:
            return
        yield from source_nodes(decoded)


def projection_of(shown, raw):
    if isinstance(shown, dict):
        return isinstance(raw, dict) and all(
            key in raw and projection_of(value, raw[key])
            for key, value in shown.items()
        )
    if isinstance(shown, list):
        return (
            isinstance(raw, list)
            and len(shown) <= len(raw)
            and all(projection_of(a, b) for a, b in zip(shown, raw))
        )
    return shown == raw


source_hashes = {}


def captured_nodes(origin):
    name = origin.split(" ")[0].split("[")[0]
    path = next(
        (p for p in [ROOT / name, HERE / name, HERE.parent / name] if p.is_file()), None
    )
    assert path, origin
    source_hashes[str(path.relative_to(ROOT))] = hashlib.sha256(
        path.read_bytes()
    ).hexdigest()
    raw = (
        [json.loads(line) for line in path.read_text().splitlines()]
        if path.suffix == ".jsonl"
        else json.loads(path.read_text())
    )
    return list(source_nodes(raw))


def check_key_order(value):
    if isinstance(value, dict):
        if "protocol" in value and "version" in value:
            assert list(value)[:2] == ["protocol", "version"], value
        for child in value.values():
            check_key_order(child)
    elif isinstance(value, list):
        for child in value:
            check_key_order(child)


extracted = []
for match in re.finditer(r'```(jsonl?) title="([^"]+)"\n(.*?)\n```', after, re.S):
    language, title, body = match.groups()
    values = (
        [json.loads(line) for line in body.splitlines()]
        if language == "jsonl"
        else [json.loads(body)]
    )
    for value in values:
        check_key_order(value)
    assert values == expected[title]["values"], title
    nodes = captured_nodes(expected[title]["origin"])
    assert all(
        any(projection_of(value, node) for node in nodes) for value in values
    ), title
    for value in values:
        if isinstance(value, dict) and "protocol" in value and "id" in value:
            altered = dict(value, id="not-a-captured-correlation-id")
            assert not any(projection_of(altered, node) for node in nodes), title
    extracted.append(
        {
            "title": title,
            "source_line": after[: match.start()].count("\n") + 1,
            "sha256": hashlib.sha256(body.encode()).hexdigest(),
            "origin": expected[title]["origin"],
            "objects": len(values),
        }
    )
# Recorded handling checks, not JSON-parsing claims: correlated Run output/event and callback dispatch.
sdk = HERE / "sdk-consumers"
frames = [
    json.loads(line)["frame"]
    for line in (sdk / "draft-node.frames.jsonl").read_text().splitlines()
]
start = next(
    f for f in frames if f.get("method") == "start_run" and f["kind"] == "request"
)
result = next(
    f for f in frames if f.get("id") == start["id"] and f["kind"] == "response"
)
event = next(
    f
    for f in frames
    if f.get("method") == "harness_event"
    and f["payload"]["event_type"] == "run_completed"
)
assert result["payload"]["status"] == event["payload"]["payload"]["status"] == "ended"
assert result["payload"]["report"]["run_id"] == event["payload"]["run_id"]
approval = [
    json.loads(line)
    for line in (sdk / "draft-node-approval-exchange.jsonl").read_text().splitlines()
]
assert approval[0]["id"] == approval[1]["id"] and approval[1]["payload"] == {
    "decision": "approve"
}
tools = json.loads((HERE / "builder-tool-receipts.json").read_text())
assert (
    tools[0]["stdout"]["output"] == tools[2]["stdout"]["output"] == {"message": "hello"}
)
assert tools[1]["stdout"]["error"]["category"] == "schema" and tools[1]["exit"] != 0
mcp = json.loads((HERE / "mcp-capture.json").read_text())
initialize = mcp["http_exchanges"][0]
assert initialize["request"]["params"]["protocolVersion"] == "2025-06-18"
assert initialize["response"]["result"]["protocolVersion"] == "2025-03-26"
assert any(
    row["http_status"] == 204 and row["response"] is None
    for row in mcp["http_exchanges"]
)
assert {
    row.get("response", {}).get("error", {}).get("code")
    for row in mcp["http_exchanges"]
    if row.get("response")
} >= {-32601, -32602}
# Compile the owned page and resolve its authored links against all current headings.
sys.path.insert(0, str(API))
from app.docs.edition_compiler import (  # noqa: E402
    _compile_mdx,
    _validate_links,
    heading_index,
)
from app.docs.contracts import EditionManifest  # noqa: E402

root = API / "docs/v0.2"
m = EditionManifest.model_validate_json((root / "docs.manifest.json").read_bytes())
ids = {p.id: p for p in m.pages}
pages = []
for spec in m.pages:
    if spec.source_format != "mdx":
        continue
    title, _, scaffold, markdown, headings, _ = _compile_mdx(
        spec, root, {}, ids, m.edition
    )
    pages.append(
        {
            "id": spec.id,
            "slug": spec.slug,
            "title": title,
            "scaffold": scaffold,
            "markdown": markdown if spec.id == "reference.harness-protocols" else "",
            "headings": headings,
        }
    )
_validate_links(pages, m.edition)

old_ids = {
    row["id"] for row in heading_index(before, "reference/harness-protocols.mdx")
}
new_ids = {row["id"] for row in heading_index(after, "reference/harness-protocols.mdx")}
assert old_ids <= new_ids
owned = next(p for p in pages if p["id"] == "reference.harness-protocols")
(HERE / "builder-compiler.json").write_text(
    json.dumps(
        {k: owned[k] for k in ["id", "slug", "title", "scaffold", "headings"]}, indent=2
    )
    + "\n"
)
summary = {
    "page_sha256": hashlib.sha256(after.encode()).hexdigest(),
    "source_extracted_json_examples": len(extracted),
    "source_extracted_json_objects": sum(row["objects"] for row in extracted),
    "all_original_table_rows_retained": len(rows(before)),
    "all_original_heading_ids_retained": len(before_headings),
    "recorded_run_callback_tool_mcp_assertions": "passed",
    "native_mdx_compile_and_links": "passed",
    "native_243": "unchanged baseline; not rerun",
}
(HERE / "builder-source-hashes.json").write_text(
    json.dumps(source_hashes, indent=2) + "\n"
)
(HERE / "builder-source-extraction.json").write_text(
    json.dumps(extracted, indent=2) + "\n"
)
(HERE / "builder-summary.json").write_text(json.dumps(summary, indent=2) + "\n")
print(json.dumps(summary, indent=2))
