# M17C Batch 6 Checkpoint D verification

**Date:** 2026-12-18. **Scope:** Deployment, Troubleshooting and final Run & Integrate integration. All four owner checkpoint approvals and full independent Claude review passed with no findings. The owner confirms all hosted CI passed, explicitly including the native Linux container example, on 2026-12-18. **Batch 6 acceptance is complete.** CLI PR #146 and Registry PR #155 are merged, owner-confirmed on 2026-12-18; both local checkouts are restored to `feature/category-hardening` and synchronized with origin. No public documentation promotion or remote push/merge was performed by Codex.

## Delivered content and source

Deployment owns a complete Dockerfile, Docker ignore allowlist, Node app, npm dependency manifest/lock, authored Agent Package declaration, CLI-generated portable `agent.lock`, README and observed app output. These are exported and downloadable on the page, rather than delegated to the old private-repository Docker outline. The exact public JSON Tool requires no model, account or credential. The app asserts its result and fails on an unexpected result.

The Dockerfile pins the Linux amd64 Trixie Node base by digest, verifies the released CLI 0.1.48 archive SHA-256 before extracting it, installs Python, and provisions the graph with `agentpm install --frozen` as the runtime user. The context allowlist excludes credentials, host environments and installed state. Build-time network access, runtime secrets, interpreter selection, wheel compatibility and external service ownership are explained without claiming Linux ARM/musl support.

Troubleshooting starts with symptoms, names actual preflight/report fields, distinguishes lock repair from intentional updates and covers Tool/runtime/SDK/Harness/approval/MCP/provider failures. It points to **Feedback in the footer** and **support@agentpackagemanager.com**, requesting concise sanitized diagnostics. Builder instructions and obsolete `readiness` field advice are removed.

The existing shared docs code block now supports Dockerfile highlighting. A browser-discovered WebKit filename issue is fixed with the Dockerfile MIME type: downloads retain `dockerfile` rather than acquiring `.txt`. Text, copying and downloaded hashes remain identical; other artifact MIME types retain their prior behavior. No AgentPM manifest schema, SDK contract, CLI runtime or new rendering subsystem changed.

## Actual runtime evidence and native container acceptance

The released native macOS CLI **0.1.48**, npm SDK **0.1.18**, Node **20.20.2** and actual installed `@zack/json-transform@0.1.2` produce the recorded Ada output. `agentpm lint` and the final exact frozen replay succeed. The example's real manifest and lock select the same release and artifact digest. See Registry `docs/v0.2/_fixtures/container-app/` and its provenance/diagnostics files.

The exact Linux image build was attempted under Docker Desktop on this **arm64 macOS** host. The base, apt packages, npm SDK and CLI archive download successfully; checksum verification and `agentpm --version` succeed. Registry access during frozen install fails. A separate disposable debug build records the underlying TLS **`DecryptError`**. This matches the boundary warned about by the historical guide; it is **not evidence that a native Linux build fails**, and not a successful container test. No host emulation settings were changed, TLS checks bypassed, installed state fabricated or alternative CLI substituted.

The new Registry `.github/workflows/docs-container.yml` runs on native Ubuntu 24.04 x86-64. It builds the **same documented fixture**, executes the real app with networking disabled and checks the entire JSON result, records CLI/Node/Python/glibc versions, and asserts invalid input fails specifically at schema validation. Workflow YAML and all four shell steps parse locally. **The first hosted attempt failed at Docker COPY because Git tracked uppercase `README.md` and omitted the ignored `agent.lock`. After correcting both tracked inputs, the owner confirmed the native Linux job passed on 2026-12-18, closing this requirement.**

This Tool has no third-party Python dependencies, so there is no wheel compatibility claim for it. Separately, all six real managed-Python native CLI checks pass on macOS, including a real Pydantic native wheel, hash/missing-wheel/unrecorded-dependency failures, stale/missing environment repair, frozen replay and Template provisioning. Both SDKs also pass their real native managed-Python tests. These do not establish Linux or Windows wheel support for some other Tool.

## Diagnostic coverage

[Diagnostic evidence register](assets/m17c-batch6-d/diagnostic-evidence-register.json) has 23 entries, distinguishing actual CLI/SDK Runs, native engine/process fixtures and mocked SDK version boundaries:

- Actual released CLI: valid Tool/lint, manifest/lock mismatch, unsupported APDS, missing exact Tool version, missing interpreter, no Loop, no model. Interpreter input is schema-valid so the intended preparation boundary is exercised.
- Native CLI fixtures: ambiguous active bound versions, missing provider credential, approval-required terminal result and Knowledge/Memory activation failure without fallback.
- Real pinned dependency engine and SDKs: managed environment missing/stale, replay/repair and wheel failures.
- Accepted C captures: MCP authorization/env/allowlist/phase/unavailable-server failures and missing/wrong-protocol process providers, with no imported Tool invocation or fallback.
- Full Node/Python SDK suites: old/prerelease/invalid mocked CLI version advertisements rejected before invocation. These are explicitly process fixtures, not claims of installing an obsolete release.

No paid model/embedding request or live external Knowledge/Memory backend was used. Existing local PostgreSQL serves isolated docs tests only.

## Verification

- CLI workspace: **1,371 passed, seven ignored** across 22 test/doc-test groups. All **six** ignored native Python environment/wheel checks were separately run and passed with the verified pinned uv binary; the remaining ignored test is not claimed run.
- Node SDK: **119 passed / two skipped**, plus its separately enabled real native integration **one passed**. Python SDK: **105 passed / three skipped**, plus its separately enabled real native integration **one passed**. Optional unconfigured integrations are not inferred.
- Registry docs: **116 passed / 405 subtests**, including isolated PostgreSQL edition, preview, cache and navigation/search/export behavior. API Black/isort/flake8/Pylint/mypy/Bandit/pyupgrade equivalents pass for touched Python files.
- Web: **1,251 passed / 153 files**; focused docs/SSR source, highlighting and copy checks **42 passed**. Typecheck and native lint pass, retaining five pre-existing warnings. The production build passes from an isolated exact source copy so live preview output remains available. Native formatting and diff whitespace checks pass.
- Browser: **240 visits**: all ten pages, Chromium/WebKit/Firefox, 1440/768/390/320px, JavaScript on/off. Overflow, keyboard navigation, sticky/mobile controls, source downloads/hash equality and interactive trace checks pass. Twenty-four scoped article axe checks, four diagram checks and four trace checks report zero violations; incomplete color-contrast results remain recorded. This is not manual AT or comprehensive contrast acceptance. After the final one-line clarification naming both `AGENTPM_NODE` and `AGENTPM_PYTHON`, compiler/export/SSR checks pass again and the two D pages pass a fresh **48-visit** browser matrix (eight scoped article checks with zero violations).

Raw receipts, desktop/mobile screenshots and [browser results](assets/m17c-batch6-d/browser-results.json) are in [D assets](assets/m17c-batch6-d/). The failed container build/debug receipts are deliberately retained alongside passing tests.

## Preservation and historical retention

The source compiler validates **85 pages**, ten authored Run pages, **59 historical routes / 715 fragments**, the diagram and source artifacts. `run.understand-runs` remains `concept`. The staged revision remains `m17c-batch6-run-integrate-001`; public latest remains v0.1. All accepted A/B/C Markdown hashes match their frozen receipts (including the already accepted B link correction), and Batches 1–5, v0.1, pinned recipes and earlier first-run recordings are unchanged.

[Predecessor register](assets/m17c-batch6-d/predecessor-register.json) reconciles all **58** historical MDX rows; [legacy link matrix](assets/m17c-batch6-d/legacy-link-matrix.json) distinguishes valid routes from content completeness. [Retention matrix](assets/m17c-batch6-d/historical-retention-matrix.json) includes actual text/hashes and exact destination ownership for **152 sections across 12 Run-related sources**, notably CLI run/harness/serve/export, config/protocol/provider/Docker references, SDKs and old Quickstart excerpts.

Detailed reference signatures, flags, state schemas and protocol fields remain explicitly deferred to their reserved Reference pages. The obsolete v0.1 claim that `run` does not validate manifest input schemas is rejected against current behavior. Other prior/later-batch sources retain their ledger status; a redirect is never asserted to complete their factual migration. The final all-58 factual-retention acceptance still belongs to the planned later audit.

## Owner review

Preview is refreshed at:

- `http://localhost:3000/docs-preview/v0.2/run/deploy`
- `http://localhost:3000/docs-preview/v0.2/run/troubleshooting`

**Acceptance:** All Batch 6 checkpoint approvals, independent review and hosted CI, including native Linux container verification, passed. Owner PR merges and local branch restoration are complete. Reference/Security/Examples content and public v0.2 publication remain later work.

**Editorial follow-up:** The frozen-lock diagnostic now introduces its own hypothetical manifest/lock mismatch instead of referring to an undefined “this example.” The protected preview, compiler/link/preservation audit and source-backed web fixture were refreshed; focused docs rendering tests pass.

**Native CI build-context correction:** The owner reported a Linux `COPY` failure for `readme.md`. Git had retained uppercase `README.md` on the case-insensitive macOS worktree, and `*.lock` excluded the real portable lock. An explicit case-only Git rename and a narrowly scoped ignore exception include both intended files. A fresh Git-index export now contains every Docker COPY input with exact case, matches every deployment artifact hash, and compiles all 85 docs pages. Both deployment tests pass. Reader-visible source bytes are unchanged; no emulation, TLS or runtime workaround was introduced. The owner confirmed the native Linux CI rerun and all other CI passed on 2026-12-18.

**Final CI acceptance (owner-confirmed 2026-12-18):** The native Ubuntu x86-64 job successfully builds the documented image, checks the complete app result offline and rejects invalid input at schema validation. This confirmation closes the remaining technical gate. No raw CI logs, run ID or new runtime version measurements are invented; the evidence here is the owner's explicit CI confirmation plus the checked-in workflow assertions. The owner subsequently confirmed both PR merges; local branch restoration is complete.

**Merge/local restoration (2026-12-18):** The owner confirmed CLI PR #146 and Registry PR #155 merged on 2026-12-18. Both local checkouts are restored to `feature/category-hardening` and fast-forwarded to origin: CLI `f9b23e904a86`, Registry `b2d4e0b29929`. The two uncommitted Registry acceptance records were preserved and restored without conflicts. No remote push or new merge was performed by Codex.
