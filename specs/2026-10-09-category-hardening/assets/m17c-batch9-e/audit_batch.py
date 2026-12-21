"""Consolidate source, migration, snippet and incoming-site-link evidence for E."""

import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

import frontmatter
from markdown_it import MarkdownIt

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[4]
API = ROOT / "agentpm-api"
sys.path.insert(0, str(API))
from app.docs.edition_compiler import (  # noqa: E402
    compile_edition,
    heading_index,
    search_sections,
)
from scripts.check_cli_reference import example_argv  # noqa: E402


def save(name, value):
    """Keep reproducible evidence separate from product content."""
    (HERE / name).write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n")


def run():
    """Validate final content without promotion or executing authored snippets."""
    snapshot = compile_edition(API / "docs/v0.2")
    assert snapshot["digest"] == compile_edition(API / "docs/v0.2")["digest"]
    pages = {page["id"]: page for page in snapshot["pages"]}
    by_slug = {page["slug"]: page for page in snapshot["pages"]}
    assert len(pages) == 85 and not any(p["scaffold"] for p in pages.values())
    references = [p for p in pages.values() if p["slug"].startswith("reference/")]
    assert len(references) == 35
    baseline = json.loads((HERE / "starting-state.json").read_text())
    changed = []
    for name, before in baseline["files"].items():
        after = hashlib.sha256((ROOT / name).read_bytes()).hexdigest()
        if before != after:
            changed.append(name)
            assert name in {
                "agentpm-api/docs/v0.2/docs.manifest.json",
                "agentpm-api/docs/v0.2/_editorial/m17c-content-migration-ledger.md",
                "agentpm-web/src/test-fixtures/m17b/edition.json",
                "agentpm-web/src/components/docs/DocsPlatform.test.tsx",
            }, name
    routes = snapshot["migrations"]["routes"]
    assert len(routes) == 59
    assert sum(len(row["fragments"]) for row in routes.values()) == 715
    links = []
    for route, row in routes.items():
        for fragment, target in [(None, row), *row["fragments"].items()]:
            page = pages[target["page_id"]]
            heading = target.get("heading_id")
            assert heading is None or heading in {h["id"] for h in page["headings"]}
            links.append(
                {
                    "source": route + ("#" + fragment if fragment else ""),
                    "target": "/docs/v0.2/"
                    + page["slug"]
                    + ("#" + heading if heading else ""),
                    "content_coverage_inferred_from_redirect": False,
                }
            )
    save("migration-links.json", links)
    archives = sorted((API / "docs/v0.1").rglob("*.mdx"))
    assert len(archives) == 58
    ledger = (API / "docs/v0.2/_editorial/m17c-content-migration-ledger.md").read_text()
    assert set(re.findall(r"^\| `(docs/v0\.1/[^`]+)`", ledger, re.M)) == {
        str(p.relative_to(API)) for p in archives
    }
    sections = []
    for path in archives:
        source = str(path.relative_to(API))
        assert path.read_bytes() == subprocess.check_output(
            ["git", "show", "HEAD:" + source], cwd=API
        )
        route = path.relative_to(API / "docs/v0.1").with_suffix("").as_posix()
        body = frontmatter.loads(path.read_text()).content
        headings = heading_index(body, source, legacy=True)
        lines = body.splitlines(keepends=True)
        for index, heading in enumerate(headings):
            end = (
                headings[index + 1]["line"] - 1
                if index + 1 < len(headings)
                else len(lines)
            )
            text = "".join(lines[heading["line"] - 1 : end])
            target = routes[route]["fragments"][heading["id"]]
            sections.append(
                {
                    "source": source,
                    "heading": heading["text"],
                    "fragment": heading["id"],
                    "text_sha256": hashlib.sha256(text.encode()).hexdigest(),
                    "source_text": text,
                    "destination": target,
                    "disposition_scope": "Consolidated checkpoint destinations; substantive batch dispositions retained in ledger and prior reports. Final whole-text factual/newcomer audit remains Release Band 6.",
                }
            )
    save("historical-sections.json", sections)
    snippets, argv = [], []
    parser = MarkdownIt("commonmark")
    for page in pages.values():
        assert search_sections(page)
        if page["slug"].startswith("reference/") and not page["blocks"]:
            assert page["mdx"] == page["markdown"], page["slug"]
        for token in parser.parse(page["markdown"]):
            if token.type != "fence":
                continue
            snippets.append(
                {
                    "page": page["slug"],
                    "info": token.info,
                    "line": token.map[0] + 1,
                    "sha256": hashlib.sha256(token.content.encode()).hexdigest(),
                    "scope": "Exact compiled snippet inventory. Signatures, excerpts, templates and recorded output are not claimed as standalone executable programs. Runtime/contract evidence remains linked by checkpoint in the E report.",
                }
            )
        argv.extend(example_argv(page["markdown"]))
    save("snippet-index.json", snippets)
    save("all-docs-argv.json", argv)
    incoming = []
    site = ROOT / "agentpm-web"
    pattern = re.compile(
        r"""["']((?:https?://(?:www\.)?agentpackagemanager\.com)?/docs(?:/[^\s"'<>`]*)?(?:\#[^\s"'<>`]*)?)["']"""
    )
    for folder in ("src/app", "src/components"):
        for path in (site / folder).rglob("*.tsx"):
            name = path.relative_to(site).as_posix()
            if any(
                piece in name
                for piece in (".test.", "/docs/", "/docs-preview/", "/api/")
            ):
                continue
            before = subprocess.check_output(
                ["git", "show", "HEAD:" + name], cwd=site, text=True
            )
            previous_links = [m[1] for m in pattern.finditer(before)]
            current_links = list(pattern.finditer(path.read_text()))
            assert len(previous_links) == len(current_links), name
            for position, match in enumerate(current_links):
                href = match[1]
                url = urlsplit(href)
                parts = url.path.strip("/").split("/", 2)
                version = parts[1] if len(parts) > 1 else "latest"
                slug = parts[2] if len(parts) > 2 else ""
                assert version in {"latest", "v0.1", "v0.2"}
                legacy = slug or "getting-started/introduction"
                old = frontmatter.load(API / "docs/v0.1" / (legacy + ".mdx"))
                fragment = unquote(url.fragment)
                shell = fragment in {"", "dt", "doc-article"}
                assert shell or fragment in {
                    h["id"] for h in heading_index(old.content, legacy, legacy=True)
                }, (name, href)
                if not slug:
                    target = pages[snapshot["manifest"]["home"]]
                    heading = None
                elif slug in by_slug and (
                    shell or fragment in {h["id"] for h in by_slug[slug]["headings"]}
                ):
                    target = by_slug[slug]
                    heading = None if shell else fragment
                else:
                    destination = routes[slug]
                    if not shell:
                        destination = destination["fragments"][fragment]
                    target = pages[destination["page_id"]]
                    heading = destination.get("heading_id")
                incoming.append(
                    {
                        "file": name,
                        "line": path.read_text()[: match.start()].count("\n") + 1,
                        "href": href,
                        "previous_href": previous_links[position],
                        "current_v0_1_valid": True,
                        "after_promotion": "/docs/v0.2/"
                        + target["slug"]
                        + ("#" + heading if heading else ""),
                        "policy": "Active product link follows published latest; archived concrete pages and normative links are untouched. Deployed cutover remains a release-band check.",
                    }
                )
    assert incoming and all("/docs/v0.2" not in row["href"] for row in incoming)
    save("incoming-website-links.json", incoming)
    save(
        "compiler-audit.json",
        {
            "edition_pages": len(pages),
            "complete_references": len(references),
            "scaffolds": 0,
            "digest": snapshot["digest"],
            "repeat_compile_equal": True,
            "archived_sources_unchanged": len(archives),
            "routes": len(routes),
            "fragments": 715,
            "historical_sections": len(sections),
            "compiled_snippets": len(snippets),
            "parser_argv": len(argv),
            "incoming_non_docs_website_links": len(incoming),
            "changed_captured_sources": changed,
            "approved_reference_mdx_unchanged": True,
            "boundaries": "Protected staged v0.2; no publication; full factual/newcomer audits, Knowledge rebuild and deployed cutover remain later gates.",
        },
    )
    print(json.dumps(json.loads((HERE / "compiler-audit.json").read_text()), indent=2))


if __name__ == "__main__":
    run()
