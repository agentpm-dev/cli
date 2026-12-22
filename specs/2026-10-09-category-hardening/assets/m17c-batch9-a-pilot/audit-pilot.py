import json
import re
import subprocess
from pathlib import Path

from app.docs.edition_compiler import compile_edition, links
from markdown_it import MarkdownIt

workspace = Path(__file__).resolve().parents[5]
out = (
    workspace / "agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-a-pilot"
)
metadata = json.loads((out / "parser-and-help.json").read_text())
commands = {tuple(c["path"]): c for c in metadata["commands"]}
scoped = [
    (f"reference/cli/{name}", ("agentpm", name))
    for name in ["whoami", "knowledge", "package"]
]
snapshot = compile_edition(Path("docs/v0.2"))
assert snapshot["digest"] == compile_edition(Path("docs/v0.2"))["digest"]
pages = {p["slug"]: p for p in snapshot["pages"]}
proof = []
for slug, base in scoped:
    page = pages[slug]
    assert not page["scaffold"]
    tokens = MarkdownIt("commonmark").enable("table").parse(page["markdown"])
    current, section, rows = base, None, {}
    for i, token in enumerate(tokens):
        if token.type == "heading_open":
            title = tokens[i + 1].content
            if token.tag == "h2" and title.startswith("agentpm "):
                current = tuple(title.split())
            section = title
        if token.type == "table_open" and section in ["Options", "Arguments"]:
            end = next(
                j for j in range(i + 1, len(tokens)) if tokens[j].type == "table_close"
            )
            cells = [
                tokens[j + 1].content
                for j in range(i + 1, end)
                if tokens[j].type == "td_open"
            ]
            for j in range(0, len(cells), 4 if section == "Options" else 3):
                rows.setdefault(current, set()).add(cells[j].strip("`"))
    for path, row in commands.items():
        if path[: len(base)] != base or "help" in path[1:] or row["hidden"]:
            continue
        actual = set()
        for arg in row["arguments"]:
            if arg["hidden"] or arg["global"] or arg["id"] in ["help", "version"]:
                continue
            actual.add(
                "--" + arg["long"]
                if arg["long"]
                else (arg["value_names"] or [arg["id"]])[0]
            )
        assert actual == rows.get(path, set()), (path, actual, rows.get(path, set()))
        proof.append(
            dict(
                path=path,
                parser_entries=sorted(actual),
                authored_table_entries=sorted(rows.get(path, set())),
                match=True,
            )
        )
    (out / (slug.replace("/", "-") + ".md")).write_text(page["markdown"])
index = pages["reference/cli"]
assert (
    "--base-url URL" in index["markdown"]
    and "`-h`, `--help`" in index["markdown"]
    and "`-V`, `--version`" in index["markdown"]
)
nav = {g["id"]: g for g in snapshot["manifest"]["navigation"]}
assert nav["group.reference.cli"]["children"][0] == "reference.cli"
assert "reference.cli" not in nav["group.reference"]["children"]
expected_sidebar = ["reference.cli"] + [
    "reference.cli." + name
    for name in re.findall(
        r"/docs/v0.2/reference/cli/([a-z-]+)",
        index["markdown"].split("## Global options")[0],
    )
]
assert nav["group.reference.cli"]["children"] == expected_sidebar
public_top = {
    c["path"][1]
    for c in metadata["commands"]
    if len(c["path"]) == 2 and c["path"][1] != "help" and not c["hidden"]
}
assert len(public_top) == 16
assert all(
    "/docs/v0.2/reference/cli/" + name in index["markdown"] for name in public_top
)
for slug in ["reference/cli", *[s for s, _ in scoped]]:
    for href in links(pages[slug]["markdown"]):
        if not href.startswith("/docs/v0.2/"):
            continue
        target, _, fragment = href[len("/docs/v0.2/") :].partition("#")
        assert target in pages, href
        assert not fragment or fragment in {
            h["id"] for h in pages[target]["headings"]
        }, href
routes = snapshot["migrations"]["routes"]
assert len(routes) == 59 and sum(len(r["fragments"]) for r in routes.values()) == 715
by_id = {p["id"]: p for p in snapshot["pages"]}
for route in routes.values():
    for destination in route["fragments"].values():
        assert destination["heading_id"] in {
            h["id"] for h in by_id[destination["page_id"]]["headings"]
        }
archives = list(Path("docs/v0.1").rglob("*.mdx"))
assert len(archives) == 58
for source in archives:
    assert source.read_bytes() == subprocess.check_output(
        ["git", "show", "HEAD:" + str(source)]
    )
for slug, page in pages.items():
    if (
        slug not in {s for s, _ in scoped} | {"reference/cli"}
        and page["source_format"] == "mdx"
    ):
        source = Path("docs/v0.2") / next(
            e["source"] for e in snapshot["manifest"]["pages"] if e["slug"] == slug
        )
        assert source.read_bytes() == subprocess.check_output(
            ["git", "show", "HEAD:" + str(source)]
        ), source
(out / "reference-cli.md").write_text(index["markdown"])
(out / "table-coverage.json").write_text(json.dumps(proof, indent=2) + "\n")
report = dict(
    revision=snapshot["manifest"]["revision"],
    digest=snapshot["digest"],
    pages=len(pages),
    pilot_pages=4,
    recursive_metadata_paths=len(metadata["commands"]),
    public_help_invocations=27,
    top_level_commands=16,
    argument_tables_match=proof,
    archived_pages_unchanged=58,
    historical_routes=59,
    historical_fragments=715,
    nonpilot_sources_unchanged=True,
    owner_pilot_acceptance="pending",
    ci_drift_gate="not implemented; follows owner pilot pattern review",
)
(out / "compiler-audit.json").write_text(json.dumps(report, indent=2) + "\n")
print(json.dumps(report, indent=2))
