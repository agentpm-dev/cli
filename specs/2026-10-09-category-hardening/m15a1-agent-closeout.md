# M15A.1: package close-out through research-console

**2026-12-09, America/Denver.** All **20 non-Template package entries** through `@zack/research-console` are complete. This includes eighteen newly published identities, two verified existing releases reused unchanged, and twenty observed new-version publications including the two Node follow-up patches. Zack confirms that all of these packages are published and look correct on the website.

Zack also accepts the Agent Cards in **local Markdown preview**. He explicitly plans to push the examples repository next, then inspect actual GitHub rendering before starting Templates. Accordingly, package publication/install subtasks are closed, and the real **GitHub/Camo check remains one shared post-push checkpoint**, with one row for each Agent README. No GitHub push or other external write was performed by the builder.

## Three published Agents

| Agent                    | Published version | Verified archive SHA-256                                           | Registry evidence                                                                        |
| ------------------------ | ----------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| `@zack/devwork-copilot`  | `0.1.11`          | `cbe7f0d3bab5641605f54aa5f79768c276e9f2ab2e6468a0ac8710020114a082` | All scopes conformant                                                                    |
| `@zack/ops-console`      | `0.1.6`           | `0d98c80c0baf6e05aaa59ca07b40531068817141937ac7eedd24ccadea9cbc6f` | Standalone/packaged conformant; resolved incomplete for retained historical declarations |
| `@zack/research-console` | `0.1.3`           | `026fb662ee42fb672f5ab8853d55574b3588fdb964f10220a3193d6f3e13c8a0` | All scopes conformant                                                                    |

The actual published archives match the final saved builds. Every Agent archive member matches the source file, and every published README matches its source text and SHA-256. Recorded author signatures and Registry attestations are present. Separate disposable consumers clean-install each exact published Agent with **both `--require-signature` and `--require-attestation`**, then frozen-replay with byte-identical CLI-generated locks. No synthetic selection state or hand-edited lock/digest/trust metadata is used.

Those real installed graphs verify Devwork's exact Loop `0.1.1`, summarizer `0.1.11` and inherited GitHub Tool; Ops' repaired CSV/JSON/Slack Skill/Slack Tool chain; and Research's new translation Tool plus research Skill and its six inherited Tools. Published-root readiness diagnostics preserve Research's no-Loop refusal and the other Agents' missing local model/provider/context setup. No Tool, model, GitHub or Slack action was executed for this close-out.

Ops retains four immutable legacy Components without explicit declarations. Its resolved report remains honestly incomplete for `APDS-ID-001`, accepted by the Registry's historical compatibility policy. This does not represent missing packaged content or a universal conformance pass. All earlier defective dependency archives remain historical; the corrected exact selections are verified separately.

The three original Agent digests still match their pre-change attestations. Their original trusted installed graphs frozen-replay successfully after all new publications. No old manifest, archive, signature or declaration was rewritten. All five Tool/Slack Skill repairs were already independently closed with matching published bytes, genuine trusted installs/frozen replay, old-version preservation and real CSV/JSON module execution; those checks remain current evidence.

At observation, Devwork's recorded malware scan was complete/clean; Ops was queued/unknown and Research running/unknown. The other observed scan states remain in their evidence files. No unknown/pending scan was promoted to clean, and a clean scan is not a safety guarantee.

## README Card acceptance and post-push checkpoint

All three published READMEs contain the exact **latest-stable** snippets originally read from their public detail-page controls. Direct anonymous Card projections select the newly published versions; PNG URLs return valid images, and their detail destinations return HTTP 200. Direct image response cache headers and sizes are recorded. No claim is made about GitHub's cache before that proxy is actually exercised.

After Zack pushes the examples changes, verify these actual rendered files:

- [Devwork README](https://github.com/agentpm-dev/agentpm-examples/blob/main/agent-packages/devwork-python/README.md).
- [Ops README](https://github.com/agentpm-dev/agentpm-examples/blob/main/agent-packages/ops-python/README.md).
- [Research README](https://github.com/agentpm-dev/agentpm-examples/blob/main/agent-packages/research-node/README.md).

Confirm the rendered image resolves through GitHub/Camo, reaches the correct detail destination and fits narrow/common README widths. Record the proxy's actual cache behavior; do not assume an immediate image refresh. Retain the existing shared Card privacy check for inaccessible/private subjects. Report any rendering failure as a Card defect. These checks are explicitly pending, not replaced by local preview or direct PNG availability.

## Checklist disposition

All package-specific preparation, publication, Registry/README evidence, actual trusted new/old install/frozen and owner web acceptance subtasks through Research are checked off. The per-Agent Card clauses point to the single shared post-push gate, following the owner's requested sequence. Shared Card inclusion/scope/generated-snippet tasks are complete.

Seven selected Templates and ten selected consumer workspaces remain unstarted, alongside the already recorded additional consumer scope decisions and shared documentation/config synchronization. The Template compatibility and overall milestone review/CI gates remain open. This close-out does not start Template work, alter featured/starter configuration, push source, or declare all of M15A.1 complete.

## Evidence

- [Close-out summary and pending shared gate](assets/m15a1/agent-closeout/final-summary.json).
- [Actual Agent publication/files/trusted install/frozen/old digest verification](assets/m15a1/agent-closeout/publication-install-verification.json).
- [Direct latest Cards/detail checks and owner web/local Markdown acceptance](assets/m15a1/agent-closeout/card-and-owner-acceptance.json).
- [Five published Tool/Slack Skill repairs](assets/m15a1/ops-repair-batch/postpublication-verification.json).
- [Earlier Component/Skill/Tool close-out](m15a1-completed-package-batch.md), [Agent retry implementation](m15a1-remaining-agents-verification.md), and [current checklist](tasks.md#milestone-15a1-republish-example-packages-and-templates-under-apds).

Only tracking/publishing guidance changes accompany this read-only close-out; all published package payloads remain unchanged. Runtime verification is on Apple Silicon macOS. Hosted CI, independent review, other-platform runtime checks and paid first-run outcomes are not newly claimed.
