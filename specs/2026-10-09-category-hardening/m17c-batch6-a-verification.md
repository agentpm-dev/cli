# M17C Batch 6: Harness fundamentals (Checkpoint A)

Builder verification: **2026-12-17**. CLI PR #146 (`8bcabc46b3b475e0072bd04b8526b9ffe36fb30a`) and Registry PR #155 (`4593f83d4c6965ab0cad37c359b8d256b8cbbb55`) are checked out on `docs/m17c-batch6-run-integrate`, with uncommitted integration and preserved Batch 5 closeout notes. Web stays on `feature/category-hardening`. **Owner visual/editorial approval for A passed on 2026-12-17. B integration may proceed; C/D, independent review and hosted CI remain pending.**

## Review

- [Choose an integration approach](http://localhost:3000/docs-preview/v0.2/run/choose-integration)
- [Run with Harness](http://localhost:3000/docs-preview/v0.2/run/harness)
- [Understand Runs](http://localhost:3000/docs-preview/v0.2/run/understand-runs)
- [Configure Harness](http://localhost:3000/docs-preview/v0.2/run/configure-harness)

Local preview is refreshed through the existing staged reconciliation command. Public latest remains v0.1. The staged edition is `m17c-batch6-run-integrate-001`: 85 pages, 42 remaining scaffolds. All ten existing Run & Integrate page IDs, types and navigation are preserved; this checkpoint verifies only four.

## What readers get

The integration page progresses from a choices table to a real direct Tool invocation, then calling that same Tool from application code and using Harness for an authored Loop. SDK setup/APIs remain with the later Node/Python guides. Owner feedback adds a plain, exact-version package link without inline-code decoration and shows the actual successful Tool output.

Harness setup now links the actual Harness Minimal Agent **Template**, rather than confusing it with the generated example app. The Template scaffolds a workspace using published Devwork 0.1.11. Model, Memory context, Knowledge retrieval and optional Ollama setup are readable bullets. The supplied `scopes.user` and `scopes.repository` identify the example maintainer/repository for Memory; readers can leave them unchanged for the first Run. Owner feedback explicitly tells readers to leave Knowledge retrieval unconfigured for the first Run, expect its limited-support notice and follow the exact Custom providers Knowledge section when enabling retrieval later. The generated app README is separately identified as configuration source.

Configuration explains the optional version-1 file and defaults, explicit model selection, credentials, preflight, configured services, scopes, trace policy and state directory. Host-only services must be registered by the SDK application before its preflight. The exhaustive schema/precedence/protocol reference remains separately owned. No AgentPM runtime or agent.json schema changes were made.

## Actual execution

**Public Tool:** Released CLI **0.1.48** installed exact `@zack/json-transform@0.1.2` in a fresh consumer and ran the page's `pluck` input with model credentials removed. Exit was **0**; output was `{"ok":true,"result":{"name":"Ada"},"applied_operations":["pluck"],"validation_errors":[]}`. A separate unauthenticated public resolver read confirmed declared APDS 1.0.0 and digest `d0fa4259e030a80f55a2a560c8eef7feb9c35fa51669996c6d67cb5560e3447b`. Public Explore and the exact detail title verified UUID `849fa5c9-b1c2-40f2-9152-27d5f503d3a4` before adding the link. The Tool made no model request.

**Actual two-Run Session:** Released Node SDK **0.1.18** hosts a local APDS-declared Agent Package using genuinely installed `@zack/react-loop@0.1.0`. The deterministic model, Hook and approval callback derive from the maintained SDK-host example; process helpers derive from Provider Lab. One initialize, registered services, preflight, Run A, Run B and shutdown produced two distinct Run IDs in the same Session. Each visited reason → act → reflect, recorded one explicit approved checkpoint and ended with `ended`. Six deterministic model-provider calls total; no Tool, Knowledge or Memory action and no external model/API charge. The provider's outputs are labeled deterministic, not presented as LLM reasoning.

The capture uses the **local CLI candidate labeled 0.1.48**, containing the already-authorized Batch 2 selected-Agent report correction. This is **not the published 0.1.48 binary**. Exact CLI source/binary hash, SDK version, Loop manifest hash, inputs, real IDs and file hashes are in `docs/v0.2/_fixtures/successive-runs/provenance.json`. Release Band 6 still owns shipping the existing fixes before public docs cutover; no new runtime change was introduced here.

Both original normal/redacted Run traces and reports are preserved. The interactive reader combines their **74 actual recorded events**, retaining sequence gaps, timestamps and identities; only temporary absolute workspace paths are sanitized. The source-owned table selects actual recorded sequences. The shared Batch 2 reader provides keyboard selection, exact line highlighting, announcements, copying, downloads and no-JS anchors. Complete trace, reports, executable host source/config and conceptual diagram text are present in compiled Markdown. The diagram distinguishes the general lifecycle from observed evidence.

**Other surfaces:** Actual TUI on a PTY paused at the checkpoint, accepted explicit `A`, reached `ended` and closed with Ctrl+C/exit 0. Actual headless without an approval controller returned `approval_required`/exit 1. A deliberately configured local example controller returned `ended`/exit 0. Direct CLI preflight against host-only config failed; registered SDK preflight was ready. These are different supported boundaries, not fabricated success from a report file.

Generating the maintained minimal Template with the already-corrected local CLI prepared its managed Python environment. With credentials removed, preflight correctly failed for the missing model key, reported Tool credential diagnostics and limited Knowledge support. It was not called successful execution. A comparison receipt preserves the published CLI's known Template environment gap; that existing fix is already a release requirement.

Owner follow-up: recorded source artifacts now accept the bounded `javascript` language in the docs compiler and web contract. `sdk-host.mjs` uses the existing JavaScript highlighter, with a test preserving the exact displayed/copied source and JavaScript Markdown fence. No artifact bytes or execution behavior changed. The unnecessary README reproduction step was removed after a fresh three-file workspace completed `agentpm install`, pinned SDK installation and both Runs without one. Targeted follow-up checks pass: 33 API tests / 91 subtests, 36 web docs tests, and Python quality equivalents for the compiler/test changes.

## Checks and retained scope

| Area                        | Actual result                                                                                                                                                                                                                                                                                            |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CLI                         | Local build succeeds; **82 Harness command tests + 11 configuration tests pass**, including Session reuse/reset and approval/config boundaries.                                                                                                                                                          |
| API focused docs            | Full docs regression: **107 passed, 405 subtests**, including the focused **57 passed, 307 subtests** and PostgreSQL checks below; cross-artifact tests assert same Session, distinct Runs, complete per-Run traces, approvals, report/data hashes and compiler export parity.                           |
| PostgreSQL edition controls | **20 passed, 92 subtests**, including staged isolation/reconciliation.                                                                                                                                                                                                                                   |
| Web                         | **1,244 passed / 153 files**; typecheck/native lint pass (five existing warnings). Final source refresh also passes **35 docs tests**, including all 85 SSR routes and legacy handoffs.                                                                                                                  |
| Browser                     | **96 visits** across the four A pages: Chromium/WebKit/Firefox, 1440/768/390/320px, JS on/off. A second **48 visits** checks revised integration flow and three-node lifecycle diagram/reader. Final copy-only edits are additionally compiled/SSR-tested.                                               |
| Accessibility               | Trace and diagram audits have zero violations. Trace audits retain one incomplete result at each narrow width; no complete contrast certification or manual AT approval is inferred. Keyboard focus, announcements, exact event copy/download, horizontal single-line JSONL and native no-JS links pass. |
| Quality                     | Both changed API Python tests pass Black/isort/flake8/Pylint/mypy/Bandit/pyupgrade equivalents. Touched TS/JS, fixture JSON and executable source pass applicable Prettier/ESLint checks; diffs are whitespace-clean.                                                                                    |

The new recording test checks cross-file identities and digests rather than a narrative golden. A stale Batch 2 test requiring placeholder SDK prose was updated to assert the real historical Node/Python route destinations. Browser trace checks now derive sequence/line expectations from source annotations, retaining old trace coverage and supporting the new recording without hardcoded Tool-event assumptions.

Whole-edition compile checks all links and **59 historical routes / 715 fragment targets**. All **58 ledger source rows** remain. A's retention matrix tracks **36 sections across CLI Harness, Harness config and protocols**; exhaustive reference/security work remains explicitly pending. Approved Batches 1–5, historical v0.1, recipes and the first-run recording are unchanged.

Preview preparation repaired 22 obsolete fragment destinations, draft SDK/MCP anchors and a wrong Release integrity link, and removed one unregistered provider diagram marker. Those minimal C/D preview repairs are not claims of later checkpoint implementation or completed factual retention; their full source/coverage audit remains pending.

Evidence: [source/versions](assets/m17c-batch6-a/source-verification.json), [retention](assets/m17c-batch6-a/historical-retention-matrix.json), [Tool execution](assets/m17c-batch6-a/cli-install-run.json), [Harness surfaces](assets/m17c-batch6-a/harness-surfaces.json), [TUI](assets/m17c-batch6-a/tui-verification.json), [browser](assets/m17c-batch6-a/browser-results.json), [final reader/diagram checks](assets/m17c-batch6-a/final-browser-results.json), plus full logs and screenshots in the same directory. Recording sources and observed artifacts live in the Registry fixture directory above.

## Remaining gates

Owner A visual/editorial acceptance passed on 2026-12-17. B integration is starting; B/C/D acceptance, full independent Claude review, hosted CI and final production-build/release checks remain open. Public v0.2 promotion, Knowledge freeze, package publication and external paid/side-effecting integrations were not performed. No broader M17C completion is claimed.
