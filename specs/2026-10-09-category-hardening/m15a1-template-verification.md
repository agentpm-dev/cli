# M15A.1: Template publication handoff

> **Package phase complete:** all 28 selected package work items are published/verified or deliberately reused. All seven actual public Templates pass both-CLI generation/lint/tests/trusted install/frozen checks; owner accepts their web appearance. Handoff publication commands below are historical; do not rerun them. Apps and shared milestone gates remain open. See [current closeout](m15a1-package-closeout.md).

> **Support hold resolved:** sentiment-analysis0.1.6 is published and independently verified. The support0.1.9 retry-build is ready, with both nested Agent graphs conformant and zero content failures across 18 dependencies. See the [current support handoff](m15a1-support-retry-verification.md). The earlier support build/hold below is historical.

> **Publication verified:** all six ready versions are now public, match the tested builds, and pass production checks on both CLI builds. Do not rerun their publication commands below. Support remains unpublished and held.

**Prepared 2026-12-10, America/Denver. Six Templates are now published and verified. Support is held pending a separate Tool repair. No Template or additional Tool has been published by the builder.**

| Template                            | Version | Bytes | Status                      |
| ----------------------------------- | ------- | ----: | --------------------------- |
| `@zack/cli-automation-worker`       | `0.1.1` |  4179 | Published and verified      |
| `@zack/harness-minimal-agent`       | `0.1.2` |  4710 | Published and verified      |
| `@zack/harness-provider-lab`        | `0.1.2` | 11538 | Published and verified      |
| `@zack/mcp-tool-server`             | `0.1.1` |  3153 | Published and verified      |
| `@zack/research-assistant-node`     | `0.1.2` |  5864 | Published and verified      |
| `@zack/support-assistant-workspace` | `0.1.9` |  5623 | **Hold: nested dependency** |
| `@zack/triage-worker-python`        | `0.1.4` |  9135 | Published and verified      |

## What changed

All seven root Template manifests declare `agentpm / 1.0.0` with the pinned schema and new immutable release versions. Selected published Tool/Agent/Knowledge pins and version-bearing generated code, tests and READMEs are synchronized. The support payload’s two local Agents now declare the standard while retaining their own `0.1.0` versions. Its answer-drafter uses the published translation Tool repair. No recursive Agent execution was added.

The minimal Harness README now shows the real Devwork graph, including the summarizer. It states that the illustrative 4-dimensional Knowledge corpus needs a compatible embedding provider or Knowledge runtime; a model key alone does not make the full Agent ready. The provider lab serves maintainer-guide `0.1.1` and rejects stale-version requests, retaining its existing corpus/vectors and protocol. Triage still requires model credentials even with local incident fixtures.

Both Template-owned READMEs and the examples root README are updated during this batch. Existing checked-in consumer applications retain their own pins until their separately tracked work. The CLI worker and triage scaffold tests now check rendered variable values using generated Template metadata, and work both before and after scaffolding. Cards remain limited to the three Agent Package READMEs.

## Verification completed

- Strict standalone, source-packaged and archive-packaged lint and real strict package builds pass for all seven. Final archive members exactly match the tracked package file inventory and source bytes. Incidental Python caches were moved out before building.
- Clean generation from each final saved archive passes, including every generated root and packaged local Agent declaration. Real selected dependencies install with required author signatures and Registry attestations; frozen replay preserves each lock byte-for-byte. Dependency archive counts are 2, 8, 4, 3, 7, 18 and 12 in the table order.
- All **20 existing scaffold tests** pass in both source and generated workspaces. The generated research Node app installs, builds, typechecks and tests; both Python apps uv-sync and pass their native tests on Python 3.11. The support app’s no-key path loads its Loop/topology and skips summarization.
- Five bounded runtime checks pass: real SDK Tool loading/LangChain wrappers; process Knowledge initialization/retrieval and stale-version rejection; a local MCP HTTP Tool listing; shell syntax; real document conversion followed by an explicitly fixture-only summary. No live model, GitHub or Slack call was made. MCP was started only for the explicit local test, never by generation.
- The complete local API publication validator accepts all seven exact root archives. Actual dependency archive hashes/content are checked, not manifest-only stand-ins. **Six have zero dependency-content failures; support has the separate nested dependency failure below.**
- Provider lab, support and triage retain resolved `incomplete` evidence solely for historical missing standard declarations (`APDS-ID-001`), accepted by the Registry compatibility adapter. Their root standalone/packaged scopes pass. No historical declaration was rewritten and no full resolved conformance is claimed.
- The current builder CLI and the pre-Stage-2 released Homebrew CLI both generate all seven **original published Template versions**. The released client strict-lints and trusted frozen-replays each generated workspace. All downloaded Template digests match the recorded original baselines. The two binaries share version `0.1.47` but have different builds; their full hashes are recorded.

## Support hold and proposed next step

`support-assistant-workspace` ships `agents/escalation-reviewer.agent.json`, selecting `@zack/sentiment-analysis@0.1.5`. That historical archive omits **both declared `README.md` and `LICENSE`**, producing `APDS-ID-004`. No newer published version exists. The root Template publication validator does not traverse this packaged local Agent edge, so its acceptance alone is insufficient for the requested nested-graph checks.

The proposed extra repair is `sentiment-analysis@0.1.6`: add its explicit standard/pinned schema; include README/license/runtime payload and Python resolution metadata; adopt the proven module entrypoint without path injection; synchronize the README and native tests; validate actual archive content/install/runtime and preserve `0.1.5`. After owner publication and verification, repin the nested Agent and rebuild/recheck the support Template. **The owner subsequently authorized this repair, immediately before support; the candidate is now prepared and awaiting owner CLI publication.** See [Tool handoff](m15a1-sentiment-verification.md).

The support candidate remains at `0.1.9`; do not publish its current saved build. Its exact old sentiment pin is deliberately retained pending that Tool publication and verification.

## Historical publication commands: do not rerun

Use the released CLI production default and your registered namespace signer. Keep each `package-build.json` beside its archive. These saved builds contain exactly the tested files, independently of any later local test caches. No API base-URL override is needed.

```bash
cd /Users/zackhine/projects/agentpm-project/agentpm-examples/template-packages/cli-automation-worker
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/templates/cli-automation-worker/build/package-build.json

cd /Users/zackhine/projects/agentpm-project/agentpm-examples/template-packages/harness-minimal-agent
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/templates/harness-minimal-agent/build/package-build.json

cd /Users/zackhine/projects/agentpm-project/agentpm-examples/template-packages/harness-provider-lab
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/templates/harness-provider-lab/build/package-build.json

cd /Users/zackhine/projects/agentpm-project/agentpm-examples/template-packages/mcp-tool-server
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/templates/mcp-tool-server/build/package-build.json

cd /Users/zackhine/projects/agentpm-project/agentpm-examples/template-packages/research-assistant-node
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/templates/research-assistant-node/build/package-build.json

cd /Users/zackhine/projects/agentpm-project/agentpm-examples/template-packages/triage-worker-python
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/templates/triage-worker-python/build/package-build.json

```

## Still open

The six exact public versions now match the saved archives and README hashes. Production Registry standalone/packaged scopes pass; provider lab and triage retain only the historical declaration limitation in resolved scope. Both CLI builds generate, strict-lint, test, trusted-install and frozen-replay all six. Original digests and original frozen graphs remain intact after new publication. Malware scans were queued/running with unknown results when observed; no clean result is claimed. Support publication, additional Tool publication/verification, hosted CI, independent review, owner visual acceptance of the full Template set and other-platform runtime checks remain open.

The existing consumer workspaces, broader docs/config updates and shared whole-milestone acceptance remain separate tasks. No root `agent.json` schema, SDK contract, published artifact or live feature selection was changed. The separately requested web fix makes all Overview conformance scopes reuse Health & Security status colors (Incomplete/Unsupported amber, Passed green, Failed red). Targeted formatting/lint, typecheck and 21 relevant web tests pass.

## Evidence

- [Final summary and archive hashes](assets/m15a1/templates/final-summary.json).
- [Source/version/old-digest baseline](assets/m15a1/templates/baseline.json), [preparation commands and generated workspaces](assets/m15a1/templates/preparation.json).
- [Full API validation and nested dependency failure](assets/m15a1/templates/api-validation.json).
- [Native app checks](assets/m15a1/templates/native-checks.json), [bounded runtime checks](assets/m15a1/templates/runtime-smokes.json).
- [Current-client old versions](assets/m15a1/templates/old-templates.json), [released-client old compatibility](assets/m15a1/templates/released-cli-old-compatibility.json).

### Production verification completed during handoff

[Six actual published releases](assets/m15a1/templates/postpublication-verification.json) pass on both clients. [Original frozen graphs](assets/m15a1/templates/old-frozen-after-publication.json) still replay unchanged after the new releases. Publication was performed outside the builder; triage publication is explicitly owner-reported and all six are independently observed in production.
