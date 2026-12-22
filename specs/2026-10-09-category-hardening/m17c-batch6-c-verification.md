# M17C Batch 6 Checkpoint C verification

**Date:** 2026-12-18. **Scope:** `run/mcp` and `run/providers`. The owner authorized C on 2026-12-18. Builder implementation and verification are complete. The owner approved C visually/editorially and authorized D on 2026-12-18. Whole-batch Claude review, hosted CI and public v0.2 promotion remain open.

## Delivered content

The MCP guide separates imports, standalone serving and authored Harness exports. It includes the full local Agent/config, environment file, HTTP lookup server, deterministic model, SDK host, HTTP client and export host. It explains the exact import entry containing the allowlist and scope. Five owner-requested comments explain the model's phase choices, transcript check and implicit completion of `act`.

The provider guide now contains a complete process model with its Agent, config, SDK host and actual JSONL exchange. It distinguishes built-in services, SDK callbacks and process services, followed by Knowledge/Memory mappings and backend capability boundaries. Reader-facing labels say Knowledge/Memory reference providers; internal milestone labels are confined to existing repository paths.

Examples use shared artifacts, CodeBox highlighting, copying/downloads and kind badges. The same complete sources and observations are compiled into Markdown/search/SSR; no new rendering system, product feature, runtime behavior or AgentPM manifest schema was introduced.

## Real execution evidence

Tests use Node **20.20.2**, npm SDK **0.1.18**, and CLI **0.1.48** on macOS arm64. Both the documented MCP import and process-provider Run complete with the **released CLI** and the **existing corrected local candidate**. Captures use the latter so the selected Agent identity is correct; separate binary/source hashes identify it. Release Band 6 still owns shipping the already-authorized Batch 2 identity/Template fixes. No new runtime fix was made for C.

- **Import:** the exact Node `--env-file=bridge.env` commands run a local authenticated HTTP server and SDK host. `lookup` is allowlisted under `mcp.imports.bridge-search` and scoped to `act`. The actual Run ends after one imported Tool call and four deterministic model requests. Its full trace matches the `act` phase execution and records the actual lookup result.
- **Standalone:** released `agentpm serve --mcp --machine --port 0` starts from a clean CLI-installed `@zack/json-transform@0.1.2` workspace. Real initialize/list/call exchanges discover `zack__json_transform` and return `{"name":"Ada"}`.
- **Actual external host:** installed **Codex CLI 0.157.0** connects through its real MCP client, reports the Tool connected, lists its schema and performs the Tool call successfully. The test uses an ephemeral app-server session and per-process URL override, with **zero model turns**. No saved user MCP configuration is changed. The reader's `codex mcp add ... --url ...` syntax is verified against actual help/current official guidance; it was not used to mutate the owner's saved configuration. The focused receipt omits unrelated client/account inventory. Claude is linked to its official instructions, without claiming a tested Claude connection.
- **SDK export:** the selected Agent's `bindings.mcp` exports only its declared ready top-level JSON Tool. An independent HTTP client initializes/lists/calls the live endpoint. The endpoint stops accepting connections after SDK Session shutdown. The configured model must be registered even though this export test starts no Agent Run; the complete source includes that registration.
- **Headless export:** a separate headless execution accepts the same external HTTP Tool call and closes its endpoint when it exits. Only the disposable deterministic model callback is delayed 700ms to allow the concurrent call. Its actual result/report and the external response are preserved; no production example gains an artificial delay.
- **Process model:** the complete local process answers actual `agentpm-service` initialization and three `generate` requests. An eight-frame JSONL recording preserves real IDs and request/result pairing. The Run ends with three phases and one approved checkpoint. A transparent test-only relay records the unchanged model process's stdin/stdout; only the verification config points at that relay.

The final recorded source includes the five comments requested for `bridge-model.mjs`. Both examples report model usage using the actual `RunUsage.model_calls` field, matching the maintained process-provider contract. Exact source and recording hashes are preserved; no source reconstruction or invented result is presented as execution evidence.

## Failure and provider-contract checks

Seven actual negative cases are recorded: wrong MCP authorization, missing header environment variable, excluded Tool, wrong phase, unavailable server, wrong process protocol and missing process executable. Each MCP case has a failed Run and **zero MCP invocations**. Process startup failures raise typed errors without a completed result or built-in fallback. Configuration preflight can still report ready before the first process request; the guide tells readers to inspect `capture/error.json` and the execution error rather than treating that preflight as a successful provider call.

Reference provider conformance runs without live backends or credentials:

- Knowledge: **11 Node + 13 Python** tests cover Pinecone/pgvector normalization, exact package/version/corpus metadata, citations and typed failures.
- Memory: **7 Node + 5 Python** tests cover capabilities, scope-aware storage/operation state, lifecycle commit scenarios and rollback behavior in the reference test store. The cross-backend scenario uses in-memory test stores with different advertised descriptors; it does not verify a live PostgreSQL or Redis driver.
- Native SDK service suites: **31 Node + 31 Python** tests pass, including actual CLI standard/identity/version fixtures and Knowledge/Memory process envelope tests. One optional configured-workspace integration test remains skipped in each SDK; the C-specific real runtime scenarios above run separately.
- Native CLI: **12 MCP + 42 process-provider + 82 Harness + 9 standalone serve tests** pass. These cover package/version/corpus attestation, mapped runtime failure without local fallback, scope/permission and Memory lifecycle ownership as well as the MCP/provider protocol boundaries.

The docs show explicit `knowledge.packages` and `memory.packages` mappings, with capability and identity requirements. PostgreSQL advertises transactional `atomic_batches: true`; Redis advertises `false`. Neither Memory provider advertises semantic reads. A storage backend name is not treated as proof of every Blueprint capability.

**Not performed:** paid model/embedding calls, live Pinecone/PostgreSQL/Redis provider checks, native Windows/Linux execution, a Claude client connection, package publication, deployment or documentation promotion. Existing local PostgreSQL is used only by isolated docs regression schemas.

## Compiler, UI and preservation

- Full docs regression: **114 tests / 405 subtests pass**, including isolated PostgreSQL edition/preview behavior. The final recording/source checks pass **4 tests**.
- Full web suite: **1,249 tests / 153 files pass**. Final source-backed docs/SSR checks pass **40 tests**, preserving exact displayed/exported source and syntax highlighting.
- Typecheck/native lint pass, retaining five existing unrelated warnings. Applicable API Black/isort/flake8/Pylint/mypy/Bandit/pyupgrade equivalents pass. Touched web/source files use native formatting.
- Browser: **48 page visits**, Chromium/WebKit/Firefox, 1440/768/390/320px, JS on/off, table/keyboard/overflow and source-backed SSR/hydration checks. Eight scoped article axe checks have zero violations and retain incomplete color-contrast results. No complete contrast certification or manual AT acceptance is inferred. Final copy-only refinements received fresh compiler/export/SSR checks after the browser pass.
- All **85 pages**, **59 historical routes / 715 fragments** and **58 predecessor ledger rows** remain valid. A **42-section retention inventory** names remaining reference ownership rather than claiming a working redirect is a substantive migration.
- Accepted A/B content hashes remain intact, accounting only for the already-recorded B link repair. Batches 1–5, v0.1, pinned recipes and earlier recordings are unchanged. D is authorized separately after owner C approval.

Preview is refreshed at:

- `http://localhost:3000/docs-preview/v0.2/run/mcp`
- `http://localhost:3000/docs-preview/v0.2/run/providers`

Public latest remains v0.1 and v0.2 remains staged. Evidence lives in [C assets](assets/m17c-batch6-c/source-verification.json): runtime/error receipts, native test logs, exact source/link/retention matrices, screenshots and [browser results](assets/m17c-batch6-c/browser-results.json). Full source, actual captures and provenance live in Registry `docs/v0.2/_fixtures/mcp-integration/` and `process-provider/`.
