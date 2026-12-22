# Checkpoint D verification artifacts

The five reference MDX pages are the content authority. `starting-source-hashes.json`
holds D entry state, including approved A/B/C sources. `audit_reference.py` checks
compiler/link/Markdown parity and scope/retention. Run from the API environment:

```bash
PYTHONPATH=. .venv/bin/python ../agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-d/audit_reference.py
```

API fixtures under `tests/fixtures/docs-infrastructure/` contain public selected
evidence, not secrets or fictional positive checks. The source-contract module
validates model fields/statuses, kind extensions, actual release/statement binding
and public signature bytes, plus authored excerpts and supported discovery names.
It runs in the existing release-contract CI job.

`public-*-receipt.json` records anonymous GETs. Saved JSON may be a sanitized
projection; raw-response hashes describe the observed response, while
`saved_json_sha256` describes the retained file. Root trust/current validity is
separate from showing metadata. SDK/authoring receipts use actual CLI commands in
temporary workspaces, not fabricated install directories. No publication or paid
provider call was made. Python/Node SDK 0.1.18 and CLI 0.1.48 are the published
baseline. Helper scripts document local reproduction prerequisites/paths.

`python-before-readability.mdx` is historical authoring evidence, not a second
canonical page. Do not rerun authoring scripts to refresh preview. Use the existing
fixture exporter and docs reconciliation command; v0.2 stays staged.

Native MDX formatting disables embedded-language formatting to preserve source
examples. Python test files use the API quality hooks; evidence helpers use
Black/Ruff. Owner D approval, full-batch review/CI and E remain separate gates.
