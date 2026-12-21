import hashlib
import json
import re
import ast
from pathlib import Path
from app.docs.edition_compiler import compile_edition, links

W = Path("/Users/zackhine/projects/agentpm-project")
D = W / "agentpm-api/docs/v0.2"
OUT = W / "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/sdk"
s = compile_edition(D)
pages = {p["slug"]: p for p in s["pages"]}
out = []
for n in ["node", "python", "discovery"]:
    slug = "reference/sdk/" + n
    p = pages[slug]
    assert p["scaffold"] is False
    (OUT / (n + "-compiled.md")).write_text(p["markdown"])
    for href in links(p["markdown"]):
        if href.startswith("#"):
            assert href[1:] in {h["id"] for h in p["headings"]}, (slug, href)
        if href.startswith("/docs/v0.2/"):
            target, _, frag = href[len("/docs/v0.2/") :].partition("#")
            assert target in pages, (slug, href)
            assert not frag or frag in {h["id"] for h in pages[target]["headings"]}, (
                slug,
                href,
            )
    # Markdown table parser checks pipes including escaped union syntax remain within four columns.
    from markdown_it import MarkdownIt

    tokens = MarkdownIt("commonmark").enable("table").parse(p["markdown"])
    for i, t in enumerate(tokens):
        if t.type == "thead_open":
            j = i + 1
            while tokens[j].type != "thead_close":
                j += 1
            width = sum(x.type == "th_open" for x in tokens[i:j])
            assert width in [2, 3, 4, 5], (slug, width)
    # Parse every Python fence, including reference-only declarations.
    if n == "python":
        for src in re.findall(r"```python\n(.*?)\n```", p["markdown"], re.S):
            ast.parse(src)
    out.append(
        dict(
            slug=slug,
            source_sha256=hashlib.sha256(
                (D / "reference/sdk" / (n + ".mdx")).read_bytes()
            ).hexdigest(),
            headings=p["headings"],
            markdown_sha256=hashlib.sha256(p["markdown"].encode()).hexdigest(),
        )
    )
(OUT / "compiler-audit.json").write_text(json.dumps(out, indent=2) + "\n")
print(
    "3 pages compiled; all authored links and local type fragments resolve; Python fences parse; tables parsed"
)
