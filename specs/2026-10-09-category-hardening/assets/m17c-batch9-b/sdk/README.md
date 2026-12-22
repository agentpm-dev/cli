# SDK reference evidence

Scope: `reference/sdk/node.mdx`, `python.mdx`, `discovery.mdx`, published Node/Python SDKs 0.1.18 and released CLI 0.1.48 on macOS arm64. No SDK/CLI product source, manifest schema, navigation, migration, ledger or task changes. The parent owns compatibility-section editorial changes and final integration/browser checks.

## Reproduce

The scripts use this workspace and the existing Batch 6 published caches. Run from the workspace root. `install-cached-fixtures.py` requires permission to bind a loopback HTTP server. It creates a new disposable workspace and records its path in `workspace.json`.

```bash
python3 agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/sdk/capture-source-pins.py
python3 agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/sdk/install-cached-fixtures.py
python3 agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/sdk/run-authored-examples.py
python3 agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/sdk/check-typescript.py
python3 agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/sdk/check-python-types.py
python3 agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/sdk/check-discovery.py
python3 agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/sdk/check-transport.py
```

From `agentpm-api`, compile and audit the final MDX:

```bash
PYTHONPATH=. .venv/bin/python ../agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/sdk/audit-compiled-docs.py
```

`run-authored-examples.py` extracts executable fences directly from the current three MDX sources; declaration/type fences are reference syntax, not runnable programs. For Node runtime execution only, it removes TypeScript's non-null assertion from the Memory example; the exact original TypeScript is separately checked with strict `tsc`. Python examples run using the cached installed 0.1.18 distribution and pass strict mypy against that interpreter. The type checker also verifies every Node reference declaration together and the published `load` overloads, including an expected rejection of a dynamic boolean `withMeta`.

## Final results

- All 10 published-source comparisons match byte-for-byte: 3 npm source-map inputs and 7 installed Python files. Source pins, distribution/export metadata and CLI hash are in `source-pins.json`.
- `runtime.json`: 27 final process records, including all **19 authored executable examples** (9 Node, 8 Python, 2 shared discovery examples), ESM/CommonJS agreement, public Python export/signature inventory, Node adapter import rejection and both languages' grouped loader negatives.
- `discovery-checks.json`: both language processes pass exact/range/latest/whitespace/npm-partial behavior, explicit override before environment, fallback to another base for an exact version, prerelease differences, v2/v3/v4 locks, unsupported lock, nullable missing dependency, omitted runtime metadata, schema failure and invalid timeout checks.
- `transport-checks.json`: both language processes pass real CLI environment precedence/defaults and 100 ms timeout handling. Python raises `TimeoutError`; Node rejects with `Error` containing the timeout category. These use a locally authored deterministic echo Tool installed by the real CLI.
- `typescript-check.json`: strict TypeScript passes with `skipLibCheck=false`, exact executable snippets, reference declarations and literal/boolean overload controls.
- `python-types-check.json`: strict mypy passes all **9** authored Python examples.
- `compiler-audit.json` and the three `*-compiled.md` exports: all three final sources compile without scaffolds; authored page/type links resolve; Python fences parse and Markdown tables parse.
- All three MDX files pass Prettier; all retained Python scripts pass Black and Ruff. Full SDK suites and parent API/DB/browser/owner checks are separate and are not claimed here.

## Setup corrections and expected failures

Early scratch runs found missing manifests in the old installed workspaces. A fresh CLI installation from the cached archives corrected that setup. The cached archives include target descriptors; their exact existing local selection receipts were copied from the original prepared installation after the local fixture install (`reused-selection-receipts.json`). This reproduces the already prepared local target state, not production release/provenance validation. An early negative-metadata probe accidentally also omitted the version and therefore hit version consistency first; the retained probe keeps the version and tests the intended metadata error. These were fixture setup corrections, not SDK fixes.

The local fixture registry serves unchanged cached archive bytes, using archive SHA-256 as legacy fixture integrity rather than claiming their production logical release integrity or verified provenance. It also serves one clearly synthetic echo Tool. No real account credentials, external model calls, Registry production writes, publications or runtime product changes occur. Range/prerelease lookup directories are synthetic fixtures, not claimed published releases. Original caches and prior evidence remain untouched.

Final `runtime.json` was regenerated after those corrections. Its one nonzero process exit is intentional: frozen installation without a consumer manifest must fail. Expected missing-env/version/CLI/contract/schema/timeout/unsupported-lock/adapter failures inside the grouped checks are asserted and caught; each enclosing test process passes. CLI stderr in discovery/transport receipts is expected negative-path evidence, not a failed suite.

## Retention corrections and limits

The owner requested complete omission of LangChain adapter sections from both SDK API references, deferring that documentation to a future adapters stage. Both sections have been removed without replacement compatibility notes. Historical export/import receipts remain evidence of the tested published package; they do not require adapter content to be restored. No additional adapter work is planned.

Python package metadata says `>=3.10`, while the published eager imports use `typing.Required`/`NotRequired`. Python **3.11.16** was executed; no Python 3.10 runtime was available and no observed 3.10 failure is claimed. Native Windows/Linux, full SDK suites, browser behavior, final parent integration and owner acceptance remain outside these receipts. The runner needs the named local SDK caches/toolchains; it does not download missing prerequisites.

## Type-link refinement

`check-table-type-links.py` compiles the two SDK pages directly and parses their Parameters/Returns tables. All 34 tables and 40 cells containing custom types pass local-link coverage after the plain-link and one-field-per-row refinements. Declaration fences and full type definitions are unchanged. The temporary parent-owned migration target issue was resolved; the full edition audit passes after alphabetical type sorting. Version/compatibility prose and Discovery refinements are also parent-owned.
