# M15A.1: ten consumer workspaces

**Subsequent shared closeout:** The six scoped docs and extra-example scope decision are complete; the owner confirms featured config and Card privacy/cache verification. The owner subsequently confirms final milestone review and all hosted CI passed; M15A.1 is complete. See [Shared closeout](m15a1-shared-closeout.md). The app verification and runtime limits below remain unchanged.

All ten owner-selected consumers now use the verified published releases. No app needs a Registry publication. Authored manifests and workspace requests were updated in place; every `agent.lock` and installed package record was produced by actual `agentpm` commands, never fabricated or edited directly.

The [current summary](assets/m15a1/apps/summary.json), [install evidence](assets/m15a1/apps/install-verification.json) and [final verification](assets/m15a1/apps/final-verification.json) record exact commands, selected graphs and lock hashes. The before snapshot is preserved in `assets/m15a1/apps/source-before.json`. The package-phase closeout remains a historical snapshot rather than being rewritten to imply apps were tested earlier.

## Verified consumers

Every row passed real signature/attestation-required installation and final frozen replay with a byte-identical lock. Strict standalone lint passed for every existing root/local Agent manifest. Devwork intentionally still has no local `agent.json`. Existing local identities, versions and generated-from descriptions were preserved.

| Consumer                                | Installed packages | Native and bounded runtime verification                                                                                                         |
| --------------------------------------- | -----------------: | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `agent-app-devwork-python`              |                  8 | uv setup, 5 tests, SDK loads Devwork0.1.11 and its summarizer; expected missing-key Tool response                                               |
| `agent-app-node` (legacy)               |                  5 | Independent pnpm setup, build, strict typecheck, SDK loads all five Tools, real local sentiment execution and summarizer missing-key response   |
| `agent-app-python` (legacy)             |                  5 | uv setup, existing orchestration imports, SDK loads all five Tools, real local sentiment execution and summarizer missing-key response          |
| `agent-app-ops-python`                  |                 12 | uv setup, 5 tests, LangChain imports and SDK loads Ops0.1.6, five Tools, three Skills and selected Loop/Memory/Profile metadata                 |
| `agent-app-research-node`               |                  8 | pnpm setup, build/typecheck, 1 test, SDK verifies its actual research Skill0.1.1 and all six inherited Tool versions                            |
| `agent-app-support-assistant-workspace` |                 18 | uv setup, 3 tests, strict root plus two nested manifests, SDK topology/Loop/Knowledge/Memory/Profile inspection with provider execution skipped |
| `app-cli-automation-worker`             |                  2 | 3 tests, shell syntax and actual CLI conversion/summarization pipeline using one loopback model-response fixture                                |
| `app-harness-minimal-agent`             |                  8 | 3 tests; preflight honestly reports missing model configuration and unsupported/unbound illustrative Knowledge runtime                          |
| `app-harness-provider-lab`              |                  4 | 2 tests, idempotent binding setup, configured process-provider preflight, actual Knowledge protocol initializes/retrieves0.1.1 and rejects0.1.0 |
| `app-mcp-tool-server`                   |                  3 | 3 tests, actual local HTTP MCP startup and exact three-Tool discovery; no `tools/call` or provider request                                      |

The 25 existing native tests passed. Initial failing probes are retained in [native history](assets/m15a1/apps/native-tests.json); [corrective rechecks](assets/m15a1/apps/native-rechecks.json), final verification and [runtime checks](assets/m15a1/apps/runtime-checks.json) supersede them. The support no-key smoke was repeated against the final corrected workspace requests; its current log is `agent-app-support-assistant-workspace/runtime-current-sdk-no-key.stdout`.

## Reproduction

Use the released CLI's production Registry default. From each app directory with a local manifest/workspace:

```bash
agentpm lint --strict
agentpm install --require-signature --require-attestation
agentpm install --frozen --require-signature --require-attestation
```

Devwork has no local manifest, so both install commands retain the explicit `@zack/devwork-copilot@0.1.11` argument. Support's two `agents/*.agent.json` definitions are also linted separately. App READMEs give their native uv/pnpm setup, test/build and run commands. Keep `AGENTPM_PYTHON` consistent between Tool installation and invocation.

Builder verification used CLI0.1.47, uv-managed Python3.11, uv app environments and pnpm for Node. CLI probes explicitly used the production Registry because this is a debug build; that override is not added to example instructions. Model/GitHub/Slack keys were empty for non-provider checks. The shell pipeline used a separate temporary workspace populated from authored source and the real lock, then installed through actual `agentpm install --frozen`; installed state was not copied or invented.

## Compatibility decisions

- Legacy Python retains its ReAct/AgentExecutor workflow with LangChain and its OpenAI adapter bounded below1.0. Legacy Node retains LangChain0.2, its compatible OpenAI0.2 adapter and an explicit core dependency; callback signatures and prompt types match those APIs. Neither is promoted over the three maintained apps.
- Legacy Node previously declared eight Tools but its actual code used five. Three unused declarations (`html-to-markdown`, `http-fetch`, `pdf-to-text`) were removed. The historical HTML archive failed safe extraction and has no newer public release. This aligns declarations with the existing five-Tool workflow without bypassing extraction checks or adding unapproved package repairs. [Decision record](assets/m15a1/apps/legacy-compatibility-decisions.json).
- Research's SDK smoke previously installed an unrelated Agent in another consumer. It now checks this app's actual Skill and inherited Tools.
- Valid no-Loop roots remain valid. Harness preflight returns `agent_missing_loop` for the research, shell-worker and MCP apps. Minimal Harness preflight's missing provider/Knowledge readiness is documented, not reported as a successful Run. Provider-lab preflight readiness is not a claim that live execution was tested.
- Unselected legacy dependency declarations remain honest historical limitations; standalone lint, trusted installation and frozen replay are not universal resolved-conformance claims.

## Scope and limits

README instructions were updated alongside their apps and the root overview now reflects completion. No Template/package source was changed by this app batch. All28 selected published README hashes and manifest versions still match package-phase evidence. A further [source audit](assets/m15a1/apps/published-source-audit.json) compares158 source files with27 available saved published archives, with no differences; generated artifact/Python sidecars are listed separately, rather than mistaken for source files. One selected archive was not present in that saved-archive set; its existing publication verification and current README/version checks remain the evidence for it.

No live model, GitHub, Slack, external research workflow or paid provider was invoked. Full credential-dependent runs remain subject to each README's setup. Caches, `.agentpm`, `.venv`, local credentials and provider state remain outside tracked app source.

This closes the ten consumer task groups, not M15A.1. Six scoped API docs and their checks, featured configuration/activation, broader Card privacy/cache checks and whole-milestone independent review/CI remain open. Additional MCP-bridge/Slack consumers remain outside this batch pending an explicit scope decision.
