"""Compile SDK pages directly and verify custom table types have local links."""

import hashlib
import json
import re
from pathlib import Path

from markdown_it import MarkdownIt

from app.docs.contracts import EditionManifest
from app.docs.edition_compiler import _compile_mdx

WORKSPACE = Path("/Users/zackhine/projects/agentpm-project")
DOCS = WORKSPACE / "agentpm-api/docs/v0.2"
OUT = WORKSPACE / "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/sdk"
manifest = EditionManifest.model_validate_json(
    (DOCS / "docs.manifest.json").read_bytes()
)
ids = {page.id: page for page in manifest.pages}
results = []
for name in ["node", "python"]:
    spec = ids["reference.sdk." + name]
    _, _, scaffold, markdown, headings, _ = _compile_mdx(
        spec, DOCS, {}, ids, manifest.edition
    )
    assert not scaffold
    targets = {h["id"] for h in headings}
    custom_types = set(
        re.findall(r"^### (\w+)$", markdown.split("## Types\n", 1)[1], re.M)
    )
    section = ""
    linked_cells = 0
    table_count = 0
    tokens = MarkdownIt("commonmark").enable("table").parse(markdown)
    for i, token in enumerate(tokens):
        if token.type == "heading_open":
            section = tokens[i + 1].content
        if section not in ["Parameters", "Returns"]:
            continue
        if token.type == "table_open":
            table_count += 1
        if token.type != "inline":
            continue
        children = token.children or []
        references = set()
        hrefs = set()
        for child in children:
            if child.type == "link_open":
                href = child.attrGet("href")
                if href.startswith("#"):
                    assert href[1:] in targets, (name, href)
                    hrefs.add(href)
            if child.type == "code_inline" or (
                child.type == "text" and child.content.strip() in custom_types
            ):
                references.update(
                    set(re.findall(r"\b\w+\b", child.content)) & custom_types
                )
        if references:
            assert all("#" + value.lower() in hrefs for value in references), (
                name,
                token.content,
                references,
                hrefs,
            )
            linked_cells += 1
    assert table_count == (18 if name == "node" else 16)
    results.append(
        dict(
            page=name,
            parameter_return_tables=table_count,
            cells_with_linked_custom_types=linked_cells,
            direct_source_compilation="pass",
            local_type_coverage="pass",
            source_sha256=hashlib.sha256((DOCS / spec.source).read_bytes()).hexdigest(),
        )
    )
(OUT / "table-type-link-checks.json").write_text(json.dumps(results, indent=2) + "\n")
print(json.dumps(results, indent=2))
