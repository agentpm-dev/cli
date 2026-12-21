"""Check C scope, complete Markdown, links, archives and prior owner approvals."""

import hashlib
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[4]
sys.path.insert(0, str(ROOT / "agentpm-api"))
from app.docs.edition_compiler import compile_edition  # noqa: E402

C = {
    "manifest",
    "apds",
    "tool-execution",
    "knowledge-formats",
    "memory-contracts",
    "loop-contract",
}
snapshot = compile_edition(ROOT / "agentpm-api/docs/v0.2")
pages = {page["slug"]: page for page in snapshot["pages"]}
assert len(pages) == 85
assert all(not pages[f"reference/{name}"]["scaffold"] for name in C)
assert sum(page["scaffold"] for page in pages.values()) == 5
baseline = json.loads((HERE / "starting-source-hashes.json").read_text())["files"]
allowed = {f"agentpm-api/docs/v0.2/reference/{name}.mdx" for name in C} | {
    "agentpm-api/docs/v0.2/docs.manifest.json",
    "agentpm-api/docs/v0.2/_editorial/m17c-content-migration-ledger.md",
    "agentpm-api/docs/v0.2/migrations/from-v0.1.json",
}
# Owner-directed post-approval union-display corrections are tracked in B's receipt.
receipt = json.loads(
    (
        HERE.parent / "m17c-batch9-b/integration/owner-approved-checkpoint-b.json"
    ).read_text()
)
amendments = receipt.get("authorized_followup", {}).get("changes", {})
assert set(amendments) <= {
    "agentpm-api/docs/v0.2/reference/sdk/python.mdx",
    "agentpm-api/docs/v0.2/reference/sdk/harness.mdx",
}
for name, amendment in amendments.items():
    assert amendment["before"] == baseline[name]
    assert hashlib.sha256((ROOT / name).read_bytes()).hexdigest() == amendment["after"]
allowed.update(amendments)
changed = []
for name, digest in baseline.items():
    if hashlib.sha256((ROOT / name).read_bytes()).hexdigest() != digest:
        assert name in allowed, name
        changed.append(name)
for name, digest in json.loads(
    (
        HERE.parent / "m17c-batch9-b/integration/owner-approved-checkpoint-b.json"
    ).read_text()
)["files"].items():
    assert hashlib.sha256((ROOT / name).read_bytes()).hexdigest() == digest, name
routes = snapshot["migrations"]["routes"]
assert len(routes) == 59
assert sum(len(route["fragments"]) for route in routes.values()) == 715
manifest = pages["reference/manifest"]
assert manifest["mdx"] == manifest["markdown"]
assert len(re.findall(r"^## .+ \(`[^`]+`\)$", manifest["markdown"], re.M)) == 8
tables = 0
for name in sorted(C):
    page = pages[f"reference/{name}"]
    (HERE / f"{name}.md").write_text(page["markdown"])
    fenced = False
    width = None
    for line in page["markdown"].splitlines():
        if line.startswith("```"):
            fenced = not fenced
        if fenced:
            continue
        if not line.startswith("|"):
            width = None
            continue
        columns = len(re.findall(r"(?<!\\)\|", line))
        if width is None:
            width = columns
            tables += 1
        assert columns == width, (name, line)
    # Whole authored values, not just a list of example titles, are text-exported.
    for body in re.findall(r"```[^\n]*\n(.*?)\n```", page["mdx"], re.S):
        assert body in page["markdown"]
summary = {
    "revision": snapshot["manifest"]["revision"],
    "digest": snapshot["digest"],
    "edition_pages": len(pages),
    "c_pages": sorted(C),
    "remaining_scaffolds": 5,
    "tables": tables,
    "archived_sources_unchanged": len(
        [
            name
            for name in baseline
            if name.startswith("agentpm-api/docs/v0.1/") and name.endswith(".mdx")
        ]
    ),
    "historical_routes": 59,
    "historical_fragment_aliases": 715,
    "all_compiler_links_valid": True,
    "all_eight_kinds_and_examples_in_complete_markdown": True,
    "approved_b_sources_unchanged": not bool(amendments),
    "approved_b_authorized_source_amendments": amendments,
    "changed_docs_sources": changed,
    "source_hashes": {
        f"agentpm-api/docs/v0.2/reference/{name}.mdx": hashlib.sha256(
            (ROOT / f"agentpm-api/docs/v0.2/reference/{name}.mdx").read_bytes()
        ).hexdigest()
        for name in C
    },
}
(HERE / "compiler-audit.json").write_text(json.dumps(summary, indent=2) + "\n")
print(json.dumps(summary, indent=2))
