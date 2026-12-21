import json
import hashlib
import subprocess
import difflib
from pathlib import Path

W = Path("/Users/zackhine/projects/agentpm-project")
OUT = W / "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/sdk"


def sha(b):
    return hashlib.sha256(b).hexdigest()


rows = []
mp = Path("/tmp/m17c-batch6-runtime/node_modules/@agentpm/sdk/dist/index.js.map")
m = json.loads(mp.read_text())
for s, c in zip(m["sources"], m["sourcesContent"]):
    if s.startswith("../src/"):
        src = W / "agentpm-sdk-node" / s[3:]
        b = src.read_bytes()
        rows.append(
            dict(
                file=str(src.relative_to(W)),
                published_sha256=sha(c.encode()),
                source_sha256=sha(b),
                equal=c.encode() == b,
            )
        )
        if c.encode() != b:
            (OUT / (src.name + ".diff")).write_text(
                "".join(
                    difflib.unified_diff(
                        c.splitlines(True),
                        b.decode().splitlines(True),
                        fromfile="published",
                        tofile="source",
                    )
                )
            )
site = Path("/tmp/m17c-batch6-python-sdk/lib/python3.11/site-packages/agentpm")
for p in site.rglob("*.py"):
    src = W / "agentpm-sdk-python/src/agentpm" / p.relative_to(site)
    b = src.read_bytes()
    rows.append(
        dict(
            file=str(src.relative_to(W)),
            published_sha256=sha(p.read_bytes()),
            source_sha256=sha(b),
            equal=p.read_bytes() == b,
        )
    )
    if p.read_bytes() != b:
        (OUT / (p.name + ".diff")).write_text(
            "".join(
                difflib.unified_diff(
                    p.read_text().splitlines(True),
                    b.decode().splitlines(True),
                    fromfile="published",
                    tofile="source",
                )
            )
        )
obj = dict(
    source_heads={
        r: subprocess.check_output(
            ["git", "-C", str(W / r), "rev-parse", "HEAD"], text=True
        ).strip()
        for r in ["agentpm", "agentpm-sdk-node", "agentpm-sdk-python"]
    },
    source_comparison=rows,
    cached_node_package=json.loads((mp.parent.parent / "package.json").read_text()),
    cli=dict(
        version=subprocess.check_output(["agentpm", "--version"], text=True).strip(),
        sha256=sha(Path("/opt/homebrew/bin/agentpm").read_bytes()),
    ),
    published_files={
        str(p): sha(p.read_bytes())
        for p in [*mp.parent.glob("*"), site / "py.typed"]
        if p.is_file()
    },
)
(OUT / "source-pins.json").write_text(json.dumps(obj, indent=2) + "\n")
print(json.dumps(rows, indent=2))

assert all(row["equal"] for row in rows)
