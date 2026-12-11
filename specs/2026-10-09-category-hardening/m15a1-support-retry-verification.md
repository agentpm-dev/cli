# M15A.1: support Template retry handoff

> **Package phase complete:** all 28 selected package work items are published/verified or deliberately reused. All seven actual public Templates pass both-CLI generation/lint/tests/trusted install/frozen checks; owner accepts their web appearance. Handoff publication commands below are historical; do not rerun them. Apps and shared milestone gates remain open. See [current closeout](m15a1-package-closeout.md).

**Prepared 2026-12-10, America/Denver. `@zack/support-assistant-workspace@0.1.9` is ready for owner CLI publication. No support Template publication was performed by the builder.**

| Template                            | Version | Bytes | Final archive SHA-256                                              |
| ----------------------------------- | ------- | ----: | ------------------------------------------------------------------ |
| `@zack/support-assistant-workspace` | `0.1.9` |  5748 | `02ded36570976934d97281fd09f458d376d1888a92ad3250041fa452776bc819` |

## Published Tool verified

The owner-published `sentiment-analysis0.1.6` matches its tested archive and README. Independent Registry standalone, packaged and resolved scopes are conformant. Actual author signature and Registry attestation are recorded; genuine required-signature/attestation clean install, three positive/negative/neutral module executions and frozen replay pass without fixture sidecars. Its real six-distribution Python resolution is preserved. Original 0.1.5 digest and old frozen graph remain unchanged. Scan was queued/result unknown at observation, not assumed clean.

## Template changes

The local `agents/escalation-reviewer.agent.json` now selects `@zack/sentiment-analysis@0.1.6`. Both package/payload READMEs name the two local roles’ exact Tool pins. The reviewer’s own version remains 0.1.0, as does answer-drafter; this is local generated source, not another Agent Registry publication. `ops-console@0.1.6` is unchanged and does not depend on sentiment-analysis, so no Ops republish is needed. Other Template dependencies, SDK interfaces, app behavior, scopes and workspace topology are preserved.

Root/publishing READMEs are synchronized during this work. The three existing checked-in consumer workspaces retain their pins until their separate update steps. No Cards apply to Templates.

## Checks completed

- Strict standalone/source-packaged/extracted-archive checks and saved package build pass. Every archive file matches source and the tracked package inventory, without incidental caches. The previous held build is preserved; this handoff uses **retry-build**.
- Clean generation succeeds on builder and released CLI builds. Strict lint passes for root plus both local Agent definitions. Exact sentiment0.1.6 is present in the workspace lock and 0.1.5 is absent.
- Three existing scaffold tests pass from source, generated workspace, uv-managed app and released-CLI output. The generated Python app uv-syncs on 3.11; its actual SDK no-key path reads workspace topology and the selected support Loop, then explicitly skips model summarization.
- All **18 actual published dependency archives** pass the real API dependency loader’s hash/content checks, including README/license and Python resolution. Full root Template publication validation accepts the exact saved bytes. Both local Agent resolved graphs independently pass with no issues/unevaluated rules; they are not inferred from root acceptance alone.
- Genuine signature/attestation-required dependency installation and frozen replay pass on both CLI builds with byte-identical locks. A real installed sentiment Tool invocation also succeeds in the generated workspace. No model, GitHub or Slack request is made; generation never runs entrypoints.
- Root Template standalone/packaged scopes are conformant. Its resolved graph remains `incomplete` solely for historical `APDS-ID-001` declarations elsewhere in its retained dependency graph. There are no dependency-content failures. This is supported Registry compatibility, not a claim of universally verified declarations.
- The original published Template 0.1.8 digest is unchanged and its generated dependency graph still trusted-frozen-replays after the new Tool publication. The released CLI already generates/lints that older Template. Target 0.1.9 remains unused at the latest check.
- Bare Harness preflight correctly reports `agent_selection_required` for this multi-root workspace; this is not an Agent Run or an APDS failure. No provider-readiness/recursive orchestration guarantee is added.

## Owner publication

Use your released CLI production default, existing credentials and namespace signer. Keep the descriptor beside the archive:

```bash
cd /Users/zackhine/projects/agentpm-project/agentpm-examples/template-packages/support-assistant-workspace
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/templates/support-assistant-workspace/retry-build/package-build.json
```

The source is also ready for the normal direct CLI publication flow. Do not publish the older held build or modify 0.1.8. No API URL override or release tag is required.

## Remaining acceptance

Owner publishes 0.1.9. Then independently check actual Registry/README/archive/signature/attestation/scan results, generate that exact public version, strict-lint all three manifests, repeat scaffold tests and genuine trusted install/frozen replay, and recheck the original digest/graph. Existing consumer updates and whole-milestone docs/config/review/CI gates remain separate. Local checks were run on Apple Silicon macOS; no new hosted CI, independent review, other-device runtime or paid provider run is claimed.

## Evidence

- [Sentiment actual publication/trust/runtime verification](assets/m15a1/sentiment-analysis/postpublication-verification.json).
- [Support retry strict builds, generation, SDK/runtime and dependency locks](assets/m15a1/templates/support-assistant-workspace/retry-preparation.json).
- [Full API archive checks and both local resolved graphs](assets/m15a1/templates/support-assistant-workspace/retry-api-validation.json).
- [Released-client checks and original Template preservation](assets/m15a1/templates/support-assistant-workspace/retry-compatibility.json).
- [Current final summary](assets/m15a1/templates/support-assistant-workspace/retry-final-summary.json).
