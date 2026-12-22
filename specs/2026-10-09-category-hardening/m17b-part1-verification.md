# M17B Part 1: backend checkpoint

Implemented 2026-12-12 (America/Denver). This is the backend/content/API portion
of D24 and S2-AC-22a. The owner confirmed Claude re-review passed with no
additional findings on 2026-12-12. M17B as a whole remains open:
Part 2 owns the web renderer, visual/browser acceptance and final integration.
No public v0.2 promotion, package publication or model execution occurred.

## Delivered

The Registry now validates a Git-owned edition manifest, all **86 approved
canonical destinations in nine top-level areas**, nested groups, five journeys,
related references and a revision-pinned catalog example. There are 80 explicitly
unfinished scaffold pages and six representative completed sources/projections:
Docs home, Component choice, CLI package reference, Try, Template and the shared
Quickstart projection. Full substantive authoring remains M17C.

Pyway `V1.109__Version_Docs_Editions.sql` extends the existing content tables,
records publication events and adds PostgreSQL document-search sections. Existing
visible editions and the current alias are preserved. New-managed editions are
staged; version ordering never promotes them. Explicit operator reconcile,
promote, rollback and reviewed-current-revision operations use transactions,
expected digests and a shared advisory read/write lock. Scaffolds cannot promote.

The public API excludes staged editions before cache access. Authenticated
preview uses a dedicated credential, no shared cache, no-store and noindex.
Navigation, pages, headings, breadcrumbs, journeys, catalog and migration data
come from the captured edition. Cache identities include the resolved edition,
revision and resource. Search is version/type/heading-aware, uses the same
normalized article/generated guide text and returns safe excerpts.

The 58 old routes and their actual source-heading/component-heading fragments
have explicit versioned mappings, including `publish-a-tool/pubilsh`. Split
Quickstart headings target the relevant Build, install and SDK guide scaffolds.
These targets remain unfinished content where marked; Part 2 must implement
fragment navigation, and M17C must preserve/review mappings as it fills sections.
Concrete v0.1 stored MDX is retained. Its two dynamic guides gain an explicitly
labeled cutover-baseline snapshot, without claiming earlier visitor snapshots.

Try and Template recipes are strict v2 JSON, bound to captured exact public
release manifests: `@zack/devwork-copilot@0.1.11` and
`@zack/cli-automation-worker@0.1.1`. Their manifests were read anonymously from
those exact production endpoints. One compiler produces normalized guide IR,
commands/files, semantic snippets, headings, complete Markdown and provenance.
No authored action runs during compilation. Live pointers pin recipe digests;
prebuilt live artifacts are checked against captured sources and actual current
Registry eligibility. The v1 API guide shape is derived from the recipe during
the controlled rollout, rather than separately authored. Existing local v1
files remain readable. Ignored local v2 recipe sources and origin checks are
separate from production; boolean-string override attempts are tested.

## Verification

- Full Registry run: `REGISTRY_PRIVATE_KEY_B64=<existing non-production fixture>
  .venv/bin/python -m pytest -q tests` → **1,104 passed, 235 skipped,
  623 subtests passed**. The skips are environment-gated service/PostgreSQL tests;
  they are not represented as passing.
- Required docs PostgreSQL suite, explicitly enabled against isolated schemas:
  `AGENTPM_DOCS_TEST_DATABASE_URI=<local fixture URI> .venv/bin/python -m pytest -q
  tests/test_docs_editions_db.py` → **17 passed, 92 subtests passed** with psycopg;
  **17 passed, 92 subtests passed** with psycopg2. Includes the actual Pyway runner,
  existing-row preservation, replay, publication/rollback, read/write locking,
  staged-only pruning, failure rollback, reviewed current corrections and cached
  revision transitions. Fixtures rolled back/dropped their isolated schemas.
- Narrow equivalents of the configured Python hooks ran on all 23 touched Python
  files: Black 23.9.1, isort 5.12.0, flake8 6.1.0 with the configured extensions,
  mypy 1.5.1, pylint 3.1.0, Bandit 1.7.5 and pyupgrade 3.11.1. All passed. Tools
  were installed in a temporary environment; project runtime dependencies did
  not change. Repository whitespace/EOF/conflict checks are recorded separately
  in the summary.
- `python -m scripts.compile_docs docs/v0.2 --output /tmp/m17b-compiled` validates
  the whole edition and emits deterministic complete exports. Repeated
  compilation is held by `test_compiler_is_deterministic_and_ir_markdown_headings_export_are_complete`.
- The release-contract workflow now runs compiler/live-recipe tests and the
  PostgreSQL docs suite. Hosted CI for this changeset remains owner-run.

Exact test names are in [test-inventory.json](assets/m17b-part1/test-inventory.json).
Actual fixture API responses and status codes are in
[api-examples.json](assets/m17b-part1/api-examples.json). The public staged read
returns 404 while authenticated preview shows all 86 destinations; public latest
continues resolving v0.1. See the [dry-run](assets/m17b-part1/reconcile-dry-run.json),
[source index](assets/m17b-part1/source-index.json) and
[summary](assets/m17b-part1/summary.json).

## Contracts handed to Part 2

Use `agentpm-api/operations/docs-platform.md` for concrete routes, response fields,
operator procedures and rollout details. `config/README.md` explains independent
live/edition recipe ownership and local overrides. `scripts/compile_docs.py` and
`scripts/compile_guide_recipes.py` are the offline build entry points. The compiler
accepts Markdown plus the enumerated `DocsBlock` sidecars, not arbitrary JSX or
module instructions hidden from text export; fenced source-code imports remain
plain source examples. The backend schemas in `app/docs/contracts.py` and
`app/docs/learning_blocks.py` define the supported source types.

The high-level structural reference remains
`M17A_v0.2_docs_high_level_mock.html`, alongside the approved
`M17A_v0.2_information_architecture_DRAFT_2026-12-12.md` §§9–15,
`M17A_documentation_content_audit_2026-12-12.md` and
`M17A_release_band6_review_brief_2026-12-12.md`. Existing website typography,
colors, shared shell/components and accessibility conventions take precedence
where mock styling differs, as explicitly recorded in Part 2's tasks.

## Risks and acceptance still open

- The migration and startup ingest have been exercised in isolated databases;
  a real deployment/full cloud-app startup smoke is not claimed. Startup now
  preserves published source instead of silently applying corrections; operators
  must use the reviewed revision procedure.
- The old web still reads live first-run fields. Part 2 must consume frozen guide
  IR on concrete historical docs routes; storing the baseline does not by itself
  make the old React renderer historically pinned.
- Protected web preview, SSR/no-JS/TOC consumption, browser fragments/history/focus,
  mobile/keyboard/screen-reader and web SEO/caching checks remain Part 2.
- Full content, snippet/real CLI/model execution and editorial acceptance remain
  M17C/F. Source/compiled/schema validation is not execution evidence. No CLI
  install counters or real provider requests were generated in this work.
- Part 1 Claude re-review passed, as confirmed by the owner on 2026-12-12.
  Part 2/final milestone review, owner visual acceptance, hosted CI and later
  explicit public cutover remain open. S2-AC-22a is only partially satisfied until Part 2
  and the milestone's final review gates pass.


## Startup logging follow-up

Owner observed thousands of `markdown_it.rules_block` DEBUG messages during local
startup. The existing local/dev root DEBUG level made every Markdown parser rule
trace visible. The library logger is now limited to WARNING; application DEBUG,
parser warnings/errors and docs ingestion summaries remain available.

A local validation-only comparison of the same v0.1/v0.2 source inputs produced
134,843 log lines and took 15.210 seconds before the change; with parser traces
suppressed it took 0.256 seconds. This excludes database/full Flask startup and
is one local observation, not a deployment latency guarantee. See
[startup-logging.json](assets/m17b-part1/startup-logging.json). The logging change
does not change captured content, validation or publication behavior.


## Preview-token review follow-up

Added four focused HTTP guard tests in `DocsPreviewAuthTests`, covering every
preview endpoint without requiring PostgreSQL. Wrong/absent/empty/non-Bearer
credentials, matching short credentials and missing/non-string configuration all
return 404 before the docs service is constructed. Exactly 32-character matching
credentials are accepted through `hmac.compare_digest`; forcing that comparator
to return false denies access even when strings match. These are direct guard
checks, not timing measurements.

Both reported mutations now fail the tests. The mutations were compiled and
patched in memory; production source files were never edited or restored. See
[preview-auth-mutations.json](assets/m17b-part1/preview-auth-mutations.json).
The focused file passed 21 tests and 87 subtests; the full Registry suite passed
1,104 tests and 623 subtests, with 235 environment-gated skips. Configured Python
hook equivalents and diff whitespace checks passed for this test-only follow-up.


### Review command scope clarification

The 17-case `test_docs_editions_db.py` subset does not include the four guard
checks, which live in `test_docs_platform.py::DocsPreviewAuthTests`. The combined
PostgreSQL command below was executed successfully: **38 passed, 179 subtests**.
The CI PostgreSQL step and operator instructions now use this combined selection
so the authorization checks are included in that review path as well.

```sh
AGENTPM_DOCS_TEST_DATABASE_URI=<isolated local PostgreSQL URI> \
  python -m pytest -q tests/test_docs_editions_db.py tests/test_docs_platform.py
```

Both reported mutations were rechecked in memory against `DocsPreviewAuthTests`:
removing the length floor causes six assertion/subtest failures; using ordinary
equality causes eleven. Production source was not modified during mutation
verification. Existing guard coverage and the full-suite 1,104/623 result remain
valid; there was no additional production behavior change for this clarification.
