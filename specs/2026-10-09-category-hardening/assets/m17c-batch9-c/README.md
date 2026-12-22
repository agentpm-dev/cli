# Checkpoint C verification artifacts

Run from `agentpm-api` using its existing environment:

```bash
PYTHONPATH=. .venv/bin/python ../agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-c/verify_reference.py
PYTHONPATH=. .venv/bin/python ../agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-c/audit_reference.py
.venv/bin/python -m pytest tests/test_docs_manifest_contracts.py -q
```

`verify_reference.py` extracts the actual authored examples, invokes the released
CLI for local scaffolds/lint/build/query and validates generated Memory records.
It does not publish, contact a provider or modify production. `audit_reference.py`
checks compiler/link/Markdown/scope/archive and B-approval boundaries. The API test
is wired into the existing Registry release-contract workflow.

`manifest/author_reference.py` records catalog assembly from the immutable schema
and actual CLI scaffolds under `/tmp/agentpm-batch9-c-manifests`. It is historical
authoring evidence, not a CI/runtime dependency or instruction to overwrite future
editorial changes. Do not rerun it as a preview refresh. The final authored MDX is
the product content source. `manifest/initial-lint.json` preserves the first strict
warning result; `final-lint.json` and runtime receipts record corrected examples.

Use the web's existing fixture exporter and `check-docs-browser.mjs` for rendered
checks. The final captured source is `/tmp/agentpm-batch9-c-final-capture/pages.json`;
the full six-page matrix and final manifest follow-up are saved in `integration/`.
Format MDX with native Prettier's `--embedded-language-formatting off`: JSONL
records must remain one JSON object per line. The source test rejects accidental
multiline JSONL reformatting. Python evidence helpers use Black/Ruff; the new API
test follows the API repo's own quality hooks.

Owner C acceptance and full-batch review/hosted CI are pending. No public cutover,
commits, pushes, package publication or Checkpoint D work is represented here.
