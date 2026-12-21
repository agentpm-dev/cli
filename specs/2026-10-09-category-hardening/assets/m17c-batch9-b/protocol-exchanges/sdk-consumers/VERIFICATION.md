# SDK consumers — protocol exchange evidence

Scope: this `sdk-consumers/` directory only. No approved reader page or `harness-protocols.mdx` was edited by this worker. `sdk-examples.md` is copy-ready input for the protocol author; the canonical authored page remains the final source for verification.

## Current status

The two paired examples were extracted from canonical `harness-protocols.mdx` and pass strict TypeScript plus actual Node/Python runtime checks. Draft/baseline evidence remains separately labeled; canonical receipts use the `authored-*` prefix.

The executable titles are exactly `Control a Harness Session` and `Handle an approval request`. `verify_consumers.py` selects only those titles, excluding declarations and wire examples. It executes the approval fragment before the lifecycle fragment in the application context documented beside the snippets.

## Canonical checks completed

Both Node fragments compile against the exact published SDK declarations with strict TypeScript. Both language consumers execute the extracted approval and lifecycle fragments in a real CLI Session; each ends and observes `run_completed`. Two additional Sessions execute the authored typed-error handling branch with only the disposable Loop manifest missing. These four actual CLI runs pass, with no model API requests. `authored-checks.json` / `authored-unready-checks.json` record two compiler invocations (two Node fragments checked each time) and four runtime subprocess executions.

Positive traces have **14 correlated control requests and 14 correlated host callbacks** across the two languages. Negative traces have **14 correlated control requests**, including the two actual `preflight_not_ready` error responses and cleanup acknowledgments; they have no host callbacks. Per-language raw frame streams and selected approval exchanges are retained under `authored-*`; full error details are under `authored-unready-*`.

`verification-summary.json` and `authored-summary.json` record exact CLI binary/version, the runtime-stage page hash and all four per-fence hashes. `authored-current-fence-check.json` confirms that the latest page still contains those exact executed fence bytes. Later prose-only changes do not require runtime repetition: run `verify_consumers.py --check-fences`. The helper reads canonical source and compares all four hashes without starting SDK or CLI subprocesses.

## Earlier checks completed

- Both published SDK distributions are exactly 0.1.18, reused from the existing temporary installs. Their source/distribution pins are retained in the sibling `harness-sdk/source-pins.json`.
- Unchanged deterministic host-guide baseline: 2 actual released-CLI Sessions, one per language. Each has 7 correlated control requests and 7 host callbacks: 3 model, 3 Hook, 1 approval. Both end through `reason`, `act`, `reflect`. These captures establish the actual envelopes independently of the new consumer text.
- Copy-ready draft: both Node fragments pass strict TypeScript against the published declarations; Python and Node execute the two extracted fragments together in 2 fresh actual released-CLI Sessions. Both return `ended` and observe `run_completed`.
- Copy-ready draft's typed-error branch: 2 additional actual CLI Sessions remove only the disposable fixture's Loop manifest. `start_run` returns a correlated `preflight_not_ready` error; the actual published SDK raises `HarnessProtocolError`, the authored catch/except reports its code, and `shutdown` still has a correlated response. These cases have no host-service requests.
- Black/Ruff pass for the two helpers; Prettier passes for the copy-ready Markdown. See `quality.json` for commands/results.

## Capture and correlation

`relay.py` transparently forwards SDK stdin/stdout to a real CLI subprocess. It never supplies a response. For each line it stores direction, sequence, parsed frame and the original UTF-8 line. Per-direction `.jsonl` files preserve actual raw wire text. No model provider/network/registry request is used: all model and Hook callbacks are deterministic fixture code, and the Agent Package/Loop inputs are reconstructed locally from saved verified files.

`*-summary.json` matches every SDK control request to the opposite-direction terminal response/error by **outer ID**, and every CLI `host_service` request to the SDK callback reply by the CLI-created outer ID. Intervening events do not change correlation. The approval callback receives the inner checkpoint request; the SDK normalizes `"approve"` into `{decision: "approve"}` and retains the outer correlation ID without exposing it to that handler.

A real event frame has `kind: event`, `method: harness_event`, and the structured event in its outer `payload`. The SDK event APIs expose that structured event itself; its nested `payload` remains tagged event data. The verifier checks `run_completed` event Session/Run IDs against the correlated Run result report, plus terminal status `ended` and nested `payload_type: terminal`. It does not claim a flattened event body or model-token stream.

The guide/draft positive traces contain 3 model callback executions, 0 Tool calls, and one approved checkpoint. Unknown usage/cost fields remain unknown; no billing claim is inferred from those fields. The fixture makes no paid provider request.

## Reproduce

Run the canonical consumers:

```sh
python3 agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/protocol-exchanges/sdk-consumers/verify_consumers.py
python3 agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/protocol-exchanges/sdk-consumers/verify_consumers.py --unready
```

For the verified copy-ready draft, add `--page agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/protocol-exchanges/sdk-consumers/sdk-examples.md`. `--guide-baseline` captures the unchanged existing SDK host guides. `--node-package`, `--python`, `--cli`, `--lifecycle-title` and `--callback-title` allow explicit equivalent inputs. All fixtures and outputs are disposable/local; the helper leaves its temporary workspace for inspection.

`guide-baseline-*`, `draft-*` and `draft-unready-*` retain separate earlier evidence scopes. Canonical verification is explicitly recorded in `authored-*` and `authored-unready-*`. `source-pins.json` records owned helper/draft and reused fixture hashes; each summary records the actual page/input hash, CLI version/hash and raw correlation records. Parent owns protocol prose, final compilation, frontend/browser acceptance and any permission requests. Cross-thread coordination uses only the parent channel following the reported TUI coordination stall.

## Final handoff

Final protocol prose SHA256: `d35d157153594ba024e74bff9e8fb31f4ea7ebebed7ec23d5d10f9db487e7182`. The final `--check-fences` pass confirms all four consumer fences are byte-identical to the canonical runtime-checked source (`1494e653…`). No runtime was repeated and no reader source was edited. Strict TypeScript, four actual positive/typed-error CLI runs and raw correlation receipts remain the execution evidence; current prose linkage is in `authored-current-fence-check.json`. This worker's handoff is frozen. Parent owns final JSON/browser/compiler acceptance.

## SDK message projection registry

`sdk-message-map.json` and `sdk-message-map.md` provide 11 actual captured Node messages: initialize request/response (`sdk-1`), preflight request/response (`sdk-5`), start_run request/result (`sdk-6`), the run_completed event, shutdown request/response (`sdk-7`), and the approval request/reply. Every caption identifies sender, recipient and request/response/event. Every displayed wire frame starts with `protocol`, `version`; every retained name/value is unchanged from the captured packet. Large response payloads are explicitly selected-field projections, with omitted JSON Pointers recorded. SDK-return/event/callback objects are separately labeled under `sdk_delivery`, never represented as wire envelopes.

`build_message_map.py` reproduces both files directly from `authored-node.frames.jsonl`; its audit recursively compares all selected fields to the actual source, validates raw directional file/line origins, and checks root key order. `sdk-message-map-audit.json` records the passing assertions and registry hash. Source references include capture sequence, raw file/line and raw-line SHA256. IDs remain captured opaque sample values, not invented identifiers or a promise about SDK numbering. No SDK fence, reader source or runtime execution was changed for this artifact.
