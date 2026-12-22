"""Audit the Checkpoint B compilation and approved-content boundary offline."""

import hashlib
import json
import posixpath
import re
import subprocess
from pathlib import Path
from urllib.parse import unquote, urlsplit

import frontmatter

from app.docs.edition_compiler import compile_edition, heading_index, links

WORKSPACE = Path(__file__).resolve().parents[5]
OUTPUT = WORKSPACE / "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b"
ROOT = WORKSPACE / "agentpm-api/docs/v0.2"
SLUGS = {
    "reference/sdk/node",
    "reference/sdk/python",
    "reference/sdk/harness",
    "reference/sdk/discovery",
    "reference/harness-config",
    "reference/harness-protocols",
}

snapshot = compile_edition(ROOT)
assert snapshot["digest"] == compile_edition(ROOT)["digest"]
pages = {p["slug"]: p for p in snapshot["pages"]}
byid = {p["id"]: p for p in snapshot["pages"]}
assert len(pages) == 85
assert all(not pages[slug]["scaffold"] for slug in SLUGS)
baseline = json.loads((OUTPUT / "starting-source-hashes.json").read_text())
allowed = {"agentpm-api/docs/v0.2/" + s + ".mdx" for s in SLUGS} | {
    "agentpm-api/docs/v0.2/docs.manifest.json",
    "agentpm-api/docs/v0.2/migrations/from-v0.1.json",
    "agentpm-api/docs/v0.2/_editorial/m17c-content-migration-ledger.md",
}
changed = []
for name, expected in baseline["files"].items():
    actual = hashlib.sha256((WORKSPACE / name).read_bytes()).hexdigest()
    if expected != actual:
        assert name in allowed, name
        changed.append(name)
approved_path = OUTPUT / "integration/owner-approved-five-pages.json"
if approved_path.exists():
    for name, expected in json.loads(approved_path.read_text())["files"].items():
        assert (
            hashlib.sha256((WORKSPACE / name).read_bytes()).hexdigest() == expected
        ), (
            "Owner-approved source changed during protocols refinement",
            name,
        )
link_rows = []
for slug in sorted(SLUGS):
    page = pages[slug]
    assert "unfinished scaffold" not in page["markdown"]
    (OUTPUT / (slug.replace("/", "-") + ".md")).write_text(page["markdown"])
    for href in links(page["markdown"]):
        target = urlsplit(unquote(href))
        if (
            target.scheme
            or target.netloc
            or (
                target.path.startswith("/")
                and not target.path.startswith("/docs/v0.2/")
            )
        ):
            continue
        path = (
            target.path.removeprefix("/docs/v0.2/")
            if target.path.startswith("/")
            else (
                posixpath.normpath(posixpath.join(posixpath.dirname(slug), target.path))
                if target.path
                else slug
            )
        )
        path = path.removesuffix(".mdx").rstrip("/")
        assert path in pages, (slug, href)
        assert not target.fragment or target.fragment in {
            h["id"] for h in pages[path]["headings"]
        }, (slug, href)
        link_rows.append(dict(source=slug, href=href, valid=True))
    fenced = False
    columns = None
    for line in page["markdown"].splitlines():
        if re.match(r"^`{3,}", line):
            fenced = not fenced
        if fenced:
            continue
        if not line.startswith("|"):
            columns = None
            continue
        count = len(re.findall(r"(?<!\\)\|", line))
        if columns is None:
            columns = count
        assert count == columns, (slug, "unequal table row cells", line)
newmap = snapshot["migrations"]
oldmap = json.loads(
    subprocess.check_output(
        [
            "git",
            "-C",
            str(WORKSPACE / "agentpm-api"),
            "show",
            "HEAD:docs/v0.2/migrations/from-v0.1.json",
        ]
    )
)
assert newmap["routes"].keys() == oldmap["routes"].keys()
for route, row in oldmap["routes"].items():
    assert row["fragments"].keys() == newmap["routes"][route]["fragments"].keys()
assert len(newmap["routes"]) == 59
assert sum(len(v["fragments"]) for v in newmap["routes"].values()) == 715
assert len(list((WORKSPACE / "agentpm-api/docs/v0.1").rglob("*.mdx"))) == 58
sections = []
for path in sorted((WORKSPACE / "agentpm-api/docs/v0.1").rglob("*.mdx")):
    oldslug = (
        path.relative_to(WORKSPACE / "agentpm-api/docs/v0.1").with_suffix("").as_posix()
    )
    route = newmap["routes"].get(oldslug)
    if not route or byid[route["page_id"]]["slug"] not in SLUGS:
        continue
    body = frontmatter.loads(path.read_text()).content
    hs = heading_index(body, str(path), legacy=True)
    lines = body.splitlines(keepends=True)
    for index, h in enumerate(hs):
        text = "".join(
            lines[
                h["line"]
                - 1 : hs[index + 1]["line"] - 1 if index + 1 < len(hs) else len(lines)
            ]
        )
        dest = route["fragments"][h["id"]]
        sections.append(
            dict(
                source=str(path.relative_to(WORKSPACE)),
                heading=h["text"],
                source_text=text,
                sha256=hashlib.sha256(text.encode()).hexdigest(),
                destination="/docs/v0.2/"
                + byid[dest["page_id"]]["slug"]
                + "#"
                + dest["heading_id"],
            )
        )
report = dict(
    revision=snapshot["manifest"]["revision"],
    digest=snapshot["digest"],
    b_pages=sorted(SLUGS),
    edition_pages=85,
    reference_scaffolds_remaining=sum(
        p["scaffold"] for p in pages.values() if p["slug"].startswith("reference/")
    ),
    approved_a_and_non_b_content_unchanged=True,
    owner_approved_five_pages_unchanged=approved_path.exists(),
    archived_sources_unchanged=58,
    historical_routes=59,
    historical_fragments=715,
    source_links=len(link_rows),
    legacy_primary_sections=len(sections),
    changed_docs_sources=changed,
    public_state="v0.1 public/latest; v0.2 staged; no promotion",
)
for name, data in [
    ("compiler-audit", report),
    ("links", link_rows),
    ("historical-b-sections", sections),
]:
    (OUTPUT / (name + ".json")).write_text(json.dumps(data, indent=2) + "\n")
print(json.dumps(report, indent=2))
