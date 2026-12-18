# M17C Batch 6 Checkpoint B verification

**Date:** 2026-12-17. **Scope:** `run/node` and `run/python` only. Builder implementation and verification are complete; owner visual/editorial acceptance passed on 2026-12-17. The owner explicitly requested that Checkpoint C remain on hold until they say they are ready. Checkpoints C/D, full independent Claude review, hosted CI and public v0.2 promotion remain open.

## Delivered pages and examples

Both SDK guides now follow the same structure and wording: invoke an installed Tool, inspect the selected Agent Package and its Components, use content in a custom application, then host Harness. They link to npm/PyPI, the actual published Agent Package and Loop, and the named SDK reference owners. Shared kind badges identify all six kinds. Internal instructions to Codex and unexecuted-output disclaimers are removed.

Executable source is owned by `agentpm-api/docs/v0.2/_fixtures/sdk-integration/`; the registered sidecars compile those exact bytes into Markdown, search and SSR. Python artifacts use the existing CodeBox highlighter, copy and download rendering. The bounded docs artifact contract now accepts Python and underscores in safe download filenames; the AgentPM manifest schema is unchanged. `inspect_package.py` deliberately avoids shadowing Python's standard-library `inspect` module.

The small custom application reads the installed Skill instructions and calls a deterministic Tool. The guide explains how to map that content into another framework while leaving orchestration, retrieval and storage with the application. No new framework or adapter is implemented.

## Actual runtime evidence

The Tool calls and public dependency installations use **released CLI 0.1.48**, npm **Node SDK 0.1.18** and PyPI **Python SDK 0.1.18**. Node is **20.20.2**; the Python consumer uses a fresh **3.11.16** environment. Python on the legacy Tool invocation path is **3.13.15**. Tests ran on macOS arm64; native Windows/Linux execution is not claimed. Windows virtual-environment activation guidance is included, but was not run on a Windows host here.

- Node → published Python `@zack/json-transform@0.1.2`: documented input returns `{"name":"Ada"}`.
- Python → the same Python Tool: returns `{"name": "Ada"}`.
- Python → published Node `@zack/http-fetch@0.1.1`: reads an inline JSON data URL and returns `{"name": "Ada"}`. No HTTP server, external network request or credential is needed for invocation.
- Both SDKs load actual installed `@zack/devwork-copilot@0.1.11`, follow its locked exact refs and return matching useful metadata for all six kinds. The Skill additionally resolves inherited `@zack/github-issues@0.1.2`. Tool credential checks are honestly handled without invoking the credentialed Tool; Knowledge's empty context-document list and optional paths are preserved. Memory loads an actual indexed record schema.
- Both custom applications return `Search filters hide results` and read the same 2,173-character installed Skill instructions. No Harness Run or model request occurs.
- Both complete SDK hosts register their deterministic model, before-model Hook and explicit approval callback before preflight. Each initialized Session completes `reason`, `act`, `reflect`, returns `ended`, records three Hook calls and one approval, saves actual SDK events/report, then shuts down. Exact local Agent/config/script files are presented together.

The host captures use the **existing corrected local CLI candidate labeled 0.1.48**, as in accepted Checkpoint A. Its source/binary hash is recorded separately from the released CLI. It contains the already-authorized Batch 2 report-identity and Template fixes; Release Band 6 owns shipping those changes. No CLI or SDK runtime change was made for B.

There are **19 recorded SDK verification cases**, plus the independent missing-Python and two Ctrl-C exercises:

- Recorded CLI argv proves both SDK Tool calls use `run --machine --sdk-request`.
- Invalid input schemas raise SDK exceptions; a Tool-domain failure returns ordinary `ok: false` JSON.
- Missing Node and Python interpreters fail for the stated runtime reason.
- Missing exact Skill versions fail instead of selecting another version.
- Removing the payload only in a disposable Tool workspace causes invocation failure; the SDK neither repairs it nor rewrites the lock.
- Ctrl-C during a deliberately delayed deterministic callback requests cancellation. Both hosts receive `run_failed` with `run cancellation requested`, save `capture/error.json` and shut down with exit 1. A cancelled request is not claimed to return a completed report. The delay is a test-only derivative; the published example source is unchanged.

A separate positive metadata check loads Devwork's exact summarization Tool with `withMeta`/`with_meta` in both SDKs and verifies matching name/version/input fields plus a callable. An explicitly fake test value satisfies the required-variable presence check only; the callable is never invoked, and this is not credential-validity or readiness evidence. The reader-facing inspection script works without that value and reports the missing variable instead.

The selected JSON Tool uses a legacy any-target archive with no third-party Python dependencies, so this is not a managed-environment provisioning demonstration. The docs require explicit CLI installation/repair and do not claim the SDK provisions dependencies. Existing native SDK suites also cover missing lock/files, version selection and missing on-disk refs.

An initial candidate, `@zack/html-to-markdown@0.1.1`, could not be installed because its old archive contains an unsupported link entry. It is not used or advertised by the guides; no package was changed or published to work around it. The older HTTP Tool emits Node's module-type warning on stderr; its successful result is unaffected and warnings are retained in evidence.

## Tests and content preservation

**API:** all docs regression tests pass: **110 tests / 405 subtests**, including isolated PostgreSQL edition/preview checks. New tests bind recorded output to the actual CLI-generated selected graph, match reports/events/callbacks across both languages, and verify source/artifact digests and complete Markdown export. The final focused recording checks pass **5 tests**.

**SDKs:** existing metadata regression suites pass **49 Node tests** and **50 Python tests**. Both SDK source checkouts remain unchanged.

**Web:** full suite passes **1,247 tests / 153 files**; final focused docs suite passes **38 tests**. Tests assert exact rendered/exported source, Python/JavaScript highlighting and all six kind badges. Typecheck and native lint pass, retaining five existing unrelated warnings. Touched Python files pass Black, isort, flake8, Pylint, mypy, Bandit and pyupgrade equivalents; touched web/source files pass native formatting.

**Browser:** 48 final page visits cover Chromium/WebKit/Firefox, 1440/768/390/320px and JavaScript on/off, with table/keyboard, horizontal overflow and real source-backed SSR/hydration checks. Eight article-level axe checks report zero violations; each retains an incomplete color-contrast result. This is not a complete contrast certification or manual assistive-technology acceptance. An earlier 48-visit pass is retained separately.

All **85 pages**, **59 historical routes / 715 fragment targets**, and **58 migration-ledger sources** remain valid. A retention matrix inventories **66 historical SDK sections** with explicit pending Reference owners rather than claiming redirects replace substantive migration. Approved Batches 1–5, v0.1, pinned recipes and previous first-run recordings are unchanged. Accepted A content is unchanged except one exact link to Python's corrected “Agent Package” inspection heading; reversing that URL reproduces its accepted Markdown hash.

Preview is refreshed through the existing docs reconciliation command; v0.2 remains staged and public latest remains v0.1. Review at:

- `http://localhost:3000/docs-preview/v0.2/run/node`
- `http://localhost:3000/docs-preview/v0.2/run/python`

Evidence: [runtime checks](assets/m17c-batch6-b/runtime-checks.json), [CLI boundary](assets/m17c-batch6-b/machine-argv.json), [cancellation](assets/m17c-batch6-b/cancellation-checks.json), [source/link audit](assets/m17c-batch6-b/source-verification.json), [retention matrix](assets/m17c-batch6-b/historical-retention-matrix.json), plus test logs and browser evidence in the same directory. Full source/captures and their provenance are in the Registry fixture directory. No paid provider request, external mutation, package publication, deployment or documentation promotion occurred.
