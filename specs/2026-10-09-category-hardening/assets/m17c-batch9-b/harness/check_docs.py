"""Compile owned MDX and resolve their links without modifying migration aliases."""

import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
API = HERE.parents[4].parent / "agentpm-api"
sys.path.insert(0, str(API))
from app.docs.edition_compiler import _compile_mdx, _validate_links  # noqa: E402
from app.docs.contracts import EditionManifest  # noqa: E402

root = API / "docs/v0.2"
manifest = EditionManifest.model_validate_json(
    (root / "docs.manifest.json").read_bytes()
)
ids = {p.id: p for p in manifest.pages}
pages = []
owned = {"reference.harness-config", "reference.harness-protocols"}
for spec in manifest.pages:
    if spec.source_format != "mdx":
        continue
    title, _, scaffold, markdown, headings, _ = _compile_mdx(
        spec, root, {}, ids, manifest.edition
    )
    pages.append(
        {
            "id": spec.id,
            "slug": spec.slug,
            "title": title,
            "scaffold": scaffold,
            "markdown": markdown if spec.id in owned else "",
            "headings": headings,
        }
    )
_validate_links(pages, manifest.edition)
result = [
    {k: page[k] for k in ["id", "slug", "title", "scaffold", "headings"]}
    for page in pages
    if page["id"] in owned
]
assert len(result) == 2 and all(not row["scaffold"] for row in result)
(HERE / "compiler.json").write_text(json.dumps(result, indent=2) + "\n")
print("Two owned MDX pages compiled; all owned links and fragments resolve.")
