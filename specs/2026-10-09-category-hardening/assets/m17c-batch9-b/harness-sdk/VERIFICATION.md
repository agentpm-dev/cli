# Harness SDK API — Batch 9 B verification

Final page: `agentpm-api/docs/v0.2/reference/sdk/harness.mdx`, SHA256 `ba80e902c5d0b8399391f0a2cc39de6954675614d40d5eaf5efc10cabb72c240`.

Only the Harness page and this evidence directory were authored by this worker. Parent owns the six-page integration, migration aliases, frontend/browser/no-JS/accessibility checks and checkpoint reports. No SDK contract, compiler, manifest, navigation, ledger, tasks, product components or CSS were changed here.

## Current result

The page has **19 paired executable examples**: 16 new pairs and the original 3. Examples have explicit setup/context; siblings link to shared examples rather than repeat lifecycle boilerplate. The constructor now distinguishes Node options-object fields from Python keyword arguments, does not have a Returns section, and has a no-spawn example. `HarnessClient.create` is explicitly Node only.

Callable signatures now use matching Node/Python declaration codeboxes; Node-only methods have a single box and prose explaining Python's absence. `signature-codebox-verification.json` proves every one of the 39 converted signature records retains its exact body, all heading text is unchanged, the Types section is byte-identical, and all 19 executable pairs remain byte-identical to the runtime-checked source. Declarations are excluded by both executable-title allowlists. The reader-facing Python requirement is 3.11; the package metadata discrepancy is retained only as internal evidence below.

## New example checks

**All 16 new Node snippets pass strict TypeScript against the exact published declarations**, in one compiler invocation. **All 32 new language-specific runtime checks pass**, using published SDK 0.1.18. Python checks execute the extracted snippets; they are not syntax-only checks.

| Context                              | Pairs | Runtime checks | Actual assertions                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------ | ----: | -------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Real released CLI 0.1.48             |     8 |             16 | `startRun` ends; idle Memory operation rejects with `memory_operation_no_active_run`; subscriptions/buffered waits and iterators observe `run_completed`; unsubscribe removes the listener; model registration is active; introspection reports model activation; active-Run cancellation returns `run_failed`; cleanup releases the child process.     |
| Deterministic SDK callback transport |     5 |             10 | Embedding returns the exact fixed 3-vector and advertises its dimensions; Knowledge unwraps the request and returns the exact document result/realization advertisement; Memory dispatches `count` with the expected result; Tool hook returns the exact reject decision and advertised hook ID; approval string is normalized to `{decision: "deny"}`. |
| SDK process-service subprocesses     |     2 |              4 | Knowledge and Memory helpers read real initialization/request JSON lines on stdin, emit `initialized` then `response` on stdout, advertise readiness, and return exact retrieval/count results. EOF terminates the helper.                                                                                                                              |
| Constructor without a CLI process    |     1 |              2 | Node/Python preserve the configuration setting and leave the child process reference absent.                                                                                                                                                                                                                                                            |

Receipts: `expanded-example-checks.json` contains the one TypeScript invocation and 32 runtime subprocess commands/results. `expanded-example-summary.json` contains classifications, per-snippet SHA256 values, exact CLI hash/version, SDK pin and the retained temporary workspace. The runtime-tested page was SHA256 `5a8ab97e9491e120c1f6cc1bc53c1b4e4f589a811c7c0374f179931e35f7e653`; the final signature-box presentation is tied to those same executable bytes by `signature-codebox-verification.json`.

The callback transport fixture is deliberately **not a Harness engine**. It asserts SDK registration, callback dispatch, extraction and normalization, not real CLI provider readiness. The Memory example requires an application's complete handler/capabilities; its test context exercises only `count` and does not claim a production backend implementation. The Memory operation example is an idle rejection, not a successful active operation. The process tests exercise actual SDK helpers in subprocesses, not a configured production provider deployment. These scopes are also stated next to relevant reader examples.

## Original examples reverified

`verify_authored.py` was rerun on the final executable source: **18 helper checks pass**. These include 3 strict TypeScript examples, 3 Python syntax checks and 12 fixture-setup/runtime actions. All three original pairs also execute in Python and Node: readiness, lifecycle and hook registration. Lifecycle execution passes against both the pinned released and local-candidate CLI binaries. Fresh guide reports end through `reason`, `act`, `reflect`, with 3 model-hook calls and 1 approval per language; the model callbacks are deterministic local code.

Together the two helpers strictly check **19 Node executable examples** and execute **all 19 Python examples**. The 18 original-helper checks include setup and type checks and are not added to the 32 new runtime checks as though they were homogeneous tests. Receipts remain in `authored-checks.json`, `authored-source.json`, per-language reports/callbacks/events and `expanded-example-*` files.

## Prior SDK baseline

The unchanged published SDK baseline remains **62 native tests passed, 2 optional external-workspace tests skipped**: 31 pass/1 skip per language, split into 50 deterministic machine/stream fixture tests and 12 actual CLI preflight/selected-version tests. `test-results.json` and the two native logs retain the commands/results. These native suites are historical receipts; they were not rerun for the new documentation examples because the SDKs did not change. The new snippets have their own fresh checks above.

The earlier 2 real released-CLI SIGINT cancellation runs remain separately recorded in `real-cli-cancellation.json`. New cancellation examples independently exercise SDK cancellation from a concurrent control path and assert `run_failed`. The earlier Registry 30 tests / 111 subtests are historical; current six-page Registry/web/browser checks belong to the parent report.

## Compile and quality

The full current edition compiler passes: **85 pages / 11 remaining scaffolds outside this page**, digest `3c9fc46d9caca1efc6091551905c18d435cbb81b406c5ce4074499f53307e03b`. It validates links. Refreshed `compiled-harness.md` exactly equals the final authored body and retains every signature, type and both languages of every example.

Black and Ruff pass for `verify_authored.py`, `verify_examples.py`, and `example_machine_fixture.py`. Prettier and `git diff --check` pass for the final MDX. `expanded-example-quality.json` records the exact commands/results. The CLI repository's pre-commit hooks target Rust/Cargo only; no Rust/Cargo source was changed.

## Reproduce

From the workspace root:

```sh
python3 agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/harness-sdk/verify_examples.py
python3 agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/harness-sdk/verify_authored.py
```

Both helpers extract the canonical final MDX, create fresh temporary workspaces and reuse the existing exact SDK packages without installing or downloading anything. `verify_examples.py` accepts `--node-package`, `--python`, and `--cli`; `verify_authored.py` additionally exposes released/candidate CLI and TypeScript executable options. TypeScript tooling/type definitions come from the existing Node SDK checkout. The original deterministic guide callback supplies explicitly documented application context. Saved Loop and lock inputs reconstruct the local Agent Package fixture; process helpers receive synthetic service frames over stdin. Source helper hashes and the fixture/guide source hashes are pinned in `source-pins.json`.

## Source and scope

`source-pins.json` records exact published SDK paths, source commits, file hashes, helper hashes and both CLI hashes/version strings. Published Python Harness/root exports match source bytes; the Node published source map contains exactly the pinned Harness source. Declaration snapshots and `type-inventory.json` preserve the 95 Node type aliases; the page has 98 local Types entries including runtime class identities and Python `JsonValue`. Parent's AST check verifies the formatted aliases' source equivalence.

Python 3.11 is executed. Python 3.10 is not executed. Distribution metadata says >=3.10 while Harness imports `typing.Required` and `NotRequired`, available from 3.11; this mismatch is evidence only and no SDK source was modified. Released CLI and candidate are distinguished by hash despite printing the same version. The historical synthetic-Agent failure is not reproduced by these pinned binaries.

No external model requests, charges, production mutation, publication, source contract changes or v0.2 promotion occurred. Parent owns final browser/UI behavior, six-page acceptance, hosted CI and owner approval.

## Description-first presentation follow-up

Every one of the 37 callable sections now starts with its short purpose, before signature codeboxes. The Node-only factory note leads its section; role-specific registrations and Memory/Knowledge process helpers have concise source-backed purpose sentences. Constructor order and contents are unchanged.

`purpose-first-verification.json` proves the transition from SHA256 `558b7d521e610082b7f47c15fc27cd091cfdb1c53a30f0cca0753ff222f810da` to the final page hash above: all 205 fenced blocks, heading IDs, subsection contents and the Types section are preserved byte-for-byte. That includes all signature declarations and all 19 runtime-checked example pairs. No runtime execution was repeated for paragraph reordering. Full edition compilation/link validation and refreshed Markdown/source parity pass; the current digest is recorded above and in `verification-summary.json`.
