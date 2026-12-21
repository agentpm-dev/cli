"""Verify the full A source/compiler/retention boundary without promoting docs."""
import hashlib
import json
import re
import subprocess
from pathlib import Path

import frontmatter
from app.docs.edition_compiler import compile_edition, heading_index, links

from scripts.check_cli_reference import (
    CONTRACT,
    EXAMPLES,
    PROVENANCE,
    verify_documents,
    verify_examples,
    verify_pin,
)

workspace = Path("/Users/zackhine/projects/agentpm-project")
cli = workspace / "agentpm"
root = Path("docs/v0.2")
out = cli / "specs/2026-10-09-category-hardening/assets/m17c-batch9-a"
out.mkdir(parents=True, exist_ok=True)
s = compile_edition(root)
assert s["digest"] == compile_edition(root)["digest"]
pages = {p["slug"]: p for p in s["pages"]}
byid = {p["id"]: p for p in s["pages"]}
a_pages = {
    slug: p
    for slug, p in pages.items()
    if slug == "reference/cli" or slug.startswith("reference/cli/")
}
assert len(a_pages) == 18 and all(not p["scaffold"] for p in a_pages.values())
contract = json.loads(CONTRACT.read_text())
assert verify_documents(contract, pages) == []
assert verify_examples(pages, json.loads(EXAMPLES.read_text())) == []
assert verify_pin(CONTRACT, PROVENANCE, cli) == []
assert (
    CONTRACT.read_bytes()
    == (cli / "crates/agentpm-cli/tests/fixtures/cli-reference.json").read_bytes()
)
assert (
    EXAMPLES.read_bytes()
    == (
        cli / "crates/agentpm-cli/tests/fixtures/cli-reference-examples.json"
    ).read_bytes()
)
rows = []
exit_tables = 0
for slug, p in a_pages.items():
    (out / (slug.replace("/", "-") + ".md")).write_text(p["markdown"])
    if slug not in ["reference/cli", "reference/cli/install-cli"]:
        section = (
            p["markdown"]
            .split("## Errors and exit status\n", 1)[1]
            .split("\n## ", 1)[0]
        )
        assert re.search(r"\| Exit status\s*\| Meaning\s*\|", section), slug
        assert re.findall(r"^\| ([012])\s*\|", section, re.M) == ["0", "1", "2"], slug
        exit_tables += 1
    for href in links(p["markdown"]):
        if not href.startswith("/docs/v0.2/"):
            continue
        target, _, fragment = href[len("/docs/v0.2/") :].partition("#")
        assert target in pages, (slug, href)
        assert not fragment or fragment in {
            h["id"] for h in pages[target]["headings"]
        }, (slug, href)
        rows.append(
            dict(
                source=slug,
                href=href,
                valid=True,
                awaiting_later_reference=pages[target]["scaffold"],
            )
        )
    if slug == "reference/cli/install":
        example = json.loads(re.search(r"```json\n(.*?)\n```", p["markdown"], re.S)[1])
        actual = json.loads((out / "installed-profile-lock.json").read_text())["lock"]
        assert (
            actual == example
        ), "Documented nonempty v4 lock differs from actual CLI output"
oldmap = json.loads(
    subprocess.check_output(["git", "show", "HEAD:docs/v0.2/migrations/from-v0.1.json"])
)
newmap = json.loads((root / "migrations/from-v0.1.json").read_text())
assert oldmap["routes"].keys() == newmap["routes"].keys()
changes = []
for route, row in newmap["routes"].items():
    assert row["fragments"].keys() == oldmap["routes"][route]["fragments"].keys()
    for alias, target in row["fragments"].items():
        assert target["heading_id"] in {
            h["id"] for h in byid[target["page_id"]]["headings"]
        }
        previous = oldmap["routes"][route]["fragments"][alias]
        if previous != target:
            changes.append(
                dict(route=route, alias=alias, previous=previous, target=target)
            )
assert (
    len(newmap["routes"]) == 59
    and sum(len(v["fragments"]) for v in newmap["routes"].values()) == 715
)
archives = sorted(Path("docs/v0.1").rglob("*.mdx"))
ledger = (root / "_editorial/m17c-content-migration-ledger.md").read_text()
assert len(archives) == 58
assert set(re.findall(r"^\| `(docs/v0\.1/[^`]+)`", ledger, re.M)) == {
    str(p) for p in archives
}
for path in archives:
    assert path.read_bytes() == subprocess.check_output(
        ["git", "show", "HEAD:" + str(path)]
    )
for entry in s["manifest"]["pages"]:
    if entry["slug"] not in a_pages and entry["source_format"] == "mdx":
        path = root / entry["source"]
        assert path.read_bytes() == subprocess.check_output(
            ["git", "show", "HEAD:" + str(path)]
        ), path
sections = []
for path in archives:
    oldroute = path.relative_to("docs/v0.1").with_suffix("").as_posix()
    route = newmap["routes"].get(oldroute)
    if not route or not route["page_id"].startswith("reference.cli"):
        continue
    body = frontmatter.loads(path.read_text()).content
    hs = heading_index(body, str(path), legacy=True)
    text = body.splitlines(keepends=True)
    for i, h in enumerate(hs):
        excerpt = "".join(
            text[
                h["line"] - 1 : hs[i + 1]["line"] - 1 if i + 1 < len(hs) else len(text)
            ]
        )
        dest = route["fragments"][h["id"]]
        sections.append(
            dict(
                source=str(path),
                heading=h["text"],
                fragment=h["id"],
                source_text=excerpt,
                source_sha256=hashlib.sha256(excerpt.encode()).hexdigest(),
                destination="/docs/v0.2/"
                + byid[dest["page_id"]]["slug"]
                + "#"
                + dest["heading_id"],
                disposition="Current command syntax, behavior and output are retained in the A reference. Old placeholder package names are replaced by verified exact references or labeled input placeholders. Repeated workflows link to their canonical guides. Exhaustive runtime/config/protocol, knowledge/memory/loop format, dependency/release/Health details remain explicitly assigned to B/C/D; see retention-dispositions.md. Historical v0.1 bytes are unchanged.",
            )
        )
report = dict(
    revision=s["manifest"]["revision"],
    digest=s["digest"],
    edition_pages=len(pages),
    a_pages=18,
    command_exit_tables=exit_tables,
    non_a_mdx_unchanged=True,
    archived_sources_unchanged=58,
    ledger_sources=58,
    historical_routes=59,
    historical_fragments=715,
    reconciled_fragment_targets=len(changes),
    legacy_cli_sections=len(sections),
    source_links=len(rows),
    cli_snapshot_exact_copy=True,
    cli_examples_exact_copy=True,
    example_argv=len(json.loads(EXAMPLES.read_text())),
    minimal_lock_matches_actual_cli_output=True,
    reference_scaffolds_remaining=sum(
        p["scaffold"] for p in pages.values() if p["slug"].startswith("reference/")
    ),
    public_state="v0.1 public/latest; v0.2 staged; no promotion",
)
for name, data in [
    ("compiler-audit", report),
    ("links", rows),
    ("alias-reconciliation", changes),
    ("historical-cli-sections", sections),
]:
    (out / (name + ".json")).write_text(json.dumps(data, indent=2) + "\n")
print(json.dumps(report, indent=2))
