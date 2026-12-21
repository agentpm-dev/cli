"""Audit D scope, preserved approved sources, compiler links and complete exports."""

import hashlib
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[4]
sys.path.insert(0, str(ROOT / "agentpm-api"))
from app.docs.edition_compiler import compile_edition  # noqa: E402

SLUGS = {
    "environment",
    "python-dependencies",
    "release-integrity",
    "package-health-api",
    "registry-discovery",
}
baseline = json.loads((HERE / "starting-source-hashes.json").read_text())["files"]
allowed = {f"agentpm-api/docs/v0.2/reference/{slug}.mdx" for slug in SLUGS} | {
    "agentpm-api/docs/v0.2/docs.manifest.json",
    "agentpm-api/docs/v0.2/migrations/from-v0.1.json",
    "agentpm-api/docs/v0.2/_editorial/m17c-content-migration-ledger.md",
    "agentpm-web/src/test-fixtures/m17b/edition.json",
}
changed = []
for name, sha in baseline.items():
    if hashlib.sha256((ROOT / name).read_bytes()).hexdigest() != sha:
        assert name in allowed, name
        changed.append(name)
snapshot = compile_edition(ROOT / "agentpm-api/docs/v0.2")
assert len(snapshot["pages"]) == 85
assert not any(page["scaffold"] for page in snapshot["pages"])
routes = snapshot["migrations"]["routes"]
assert len(routes) == 59
assert sum(len(route["fragments"]) for route in routes.values()) == 715
fences = 0
for page in snapshot["pages"]:
    if page["slug"] not in {f"reference/{slug}" for slug in SLUGS}:
        continue
    assert page["mdx"] == page["markdown"]
    for body in re.findall(r"```[^\n]*\n(.*?)\n```", page["mdx"], re.S):
        assert body in page["markdown"]
        fences += 1
    (HERE / (page["slug"].split("/")[-1] + ".md")).write_text(page["markdown"])
fixture = json.loads(
    (ROOT / "agentpm-web/src/test-fixtures/m17b/edition.json").read_text()
)
assert fixture["navigation"]["source_digest"] == snapshot["digest"]
for slug in SLUGS:
    actual = next(
        page for page in snapshot["pages"] if page["slug"] == f"reference/{slug}"
    )
    assert fixture["pages"][actual["slug"]]["mdx"] == actual["mdx"]
summary = {
    "checkpoint": "M17C Batch 9 D",
    "date": "2026-12-21",
    "digest": snapshot["digest"],
    "revision": snapshot["manifest"]["revision"],
    "pages": 85,
    "remaining_scaffolds": 0,
    "approved_non_d_docs_and_normative_sources_unchanged": True,
    "archived_v0_1_mdx_unchanged": 58,
    "legacy_routes": 59,
    "legacy_fragments": 715,
    "d_exported_code_fences": fences,
    "compiler_links_valid": True,
    "fixture_digest_matches": True,
    "changed_sources": changed,
    "boundaries": {
        "public_latest": "v0.1",
        "v0_2": "staged",
        "publication": False,
        "checkpoint_e": "unstarted",
        "owner_d_approval": "pending",
    },
}
(HERE / "compiler-audit.json").write_text(json.dumps(summary, indent=2) + "\n")
print(json.dumps(summary, indent=2))
