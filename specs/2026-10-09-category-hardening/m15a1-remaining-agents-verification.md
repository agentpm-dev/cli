# M15A.1: Ops and Research publication handoff

> **Published and verified:** all three Agent publications and their trusted new/old install checks are complete. The preparation commands and pending release states below are historical. See the [current package close-out and owner-deferred shared GitHub/Camo checkpoint](m15a1-agent-closeout.md); do not rerun publication commands.

**Prepared 2026-12-09, America/Denver.** Both remaining Agent payloads are final and ready for owner CLI publication. The five Tool/Slack Skill repairs are now independently verified as published with matching archive/README bytes and actual trusted installs. No further Tool, Skill, Devwork, Template or consumer payload was changed in this step.

| Agent                    | Version | Bytes | Final archive SHA-256                                              | Full API publication validation                       |
| ------------------------ | ------- | ----: | ------------------------------------------------------------------ | ----------------------------------------------------- |
| `@zack/ops-console`      | `0.1.6` |  2676 | `0d98c80c0baf6e05aaa59ca07b40531068817141937ac7eedd24ccadea9cbc6f` | Accepted; legacy resolved evidence remains incomplete |
| `@zack/research-console` | `0.1.3` |  1937 | `026fb662ee42fb672f5ab8853d55574b3588fdb964f10220a3193d6f3e13c8a0` | Accepted; all scopes conformant                       |

## Changes and validation

Ops now selects `csv-query@0.1.5`, `json-transform@0.1.2` and `slack-status-update@0.1.1`, which inherits `slack-post-message@0.1.3`. Its corrected triage Skill remains `0.1.1`; the other selected dependencies, Loop, binding identities, Memory spaces/operations and MCP groupings are unchanged. Its README lists the exact graph and clarifies that the local context file supplies context rather than capabilities.

Research now selects `translate-text@0.1.5`. Its research Skill remains `0.1.1`, with the already repaired six-Tool graph. It remains a valid no-Loop composition and explicitly reports that the built-in Harness cannot run it. No Loop or runtime functionality was invented.

Both READMEs retain their original detail-generated **latest-stable Cards**, while installation commands pin these new exact Agent versions. Relative links and shell syntax pass. Root README links are unversioned and need no additional change; publishing guidance points to this handoff. Consumer/Template pins and locks remain in their own future tasks, after actual Agent publication.

Completed checks:

- Strict standalone, source-packaged and archive-packaged checks and real strict package builds pass for both Agents. Archived bytes and descriptor metadata match the current source/README exactly.
- Actual published dependency graphs clean-install with required author signatures and Registry attestations: **10 dependencies for Ops, 8 for Research**. Their generated locks remain byte-identical on frozen replay. No fixture sidecars or manually edited lock/digest state is used.
- The complete API publication validator accepts both saved Agent archives. The actual dependency loader reads and checks all selected published archive bytes, including size/hash checks and required packaged content. **Zero dependency-content failures remain.**
- Ops standalone/packaged scopes are conformant. Its resolved status is `incomplete`, with only `APDS-ID-001` unevaluated because four retained historical packages omit declarations: `conversation-continuity@0.1.0`, `incident-response-loop@0.1.0`, `incident-operator-style@0.1.0` and `incident-handoff-checklist@0.1.0`. The Registry's historical adapter accepts that supported compatibility state. Their required packaged content passes; no historical declaration or archive was changed to manufacture a fully conformant graph.
- Research is conformant at all three scopes, including strict resolved CLI lint. No-Loop validity and Harness's execution requirement remain distinct.
- Readiness-only checks on the exact local candidates report Ops' missing model/scope/context setup and Research's `agent_missing_loop`. These are expected local gates, not successful Runs. No model, Tool, GitHub or Slack action was executed.
- Original Agent digests remain unchanged. Original trusted Agent graphs still frozen-replay successfully after dependency publication. Target versions were checked unused; that observation is not a reservation.
- Two existing release-selector/verification tests, manifest/binding invariants, README/Card/link/shell checks, Prettier and `git diff --check` pass. Runtime evidence is Apple Silicon macOS. No new hosted CI, independent review, other-platform execution or paid first-run acceptance is claimed.

## Published dependency close-out

All five repairs (`csv-query0.1.5`, `json-transform0.1.2`, `slack-post-message0.1.3`, `translate-text0.1.5`, `slack-status-update0.1.1`) match their final prepared archives and source READMEs. Registry validation is conformant at all scopes, author signatures/attestations are recorded, and real CLI installs require both signatures and attestations. The actual published CSV/JSON module entrypoints run successfully with genuine verified release state, with no fixture sidecars. Their original historical digests and frozen graphs remain intact.

Recorded malware scans were queued/running with unknown results at observation. Those states are preserved as evidence; no completed-clean or safety claim is made. Owner publication is confirmed; additional web visual acceptance was not reported or invented. Future consuming Template/workspace updates remain in their own tasks.

## Publish with the owner CLI

Use the released CLI production default, existing credentials and registered namespace signer. `--sign` uses configured/default key selection and the unlock flow; add `--key-id` only if needed. Keep each descriptor beside its archive. These commands use the **new `retry-build` descriptors**, replacing the earlier blocked candidates.

```bash
cd /Users/zackhine/projects/agentpm-project/agentpm-examples/agent-packages/ops-python
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/ops-console/retry-build/package-build.json

cd /Users/zackhine/projects/agentpm-project/agentpm-examples/agent-packages/research-node
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/research-console/retry-build/package-build.json
```

The builder did not publish either Agent. If a version is already taken, inspect its digest before any further action; never overwrite an existing release. After publication, independently check production Registry evidence and READMEs, trusted exact-version Agent clean install/frozen replay, old digests and real README GitHub/Camo rendering. M15A.1 remains in progress; no first-run or runtime-readiness certification is implied.

## Evidence

- [Five published repairs, genuine trusted install/frozen and real Python module execution](assets/m15a1/ops-repair-batch/postpublication-verification.json).
- [Agent target/old-digest baseline](assets/m15a1/remaining-agents/baseline.json), [strict package builds and real dependency graphs](assets/m15a1/remaining-agents/preparation.json).
- [Full API publication validation with actual published dependency archives](assets/m15a1/remaining-agents/api-validation.json).
- [Final binding/Card/README invariants, readiness gates, historical replay and unused targets](assets/m15a1/remaining-agents/final-checks.json).

Per-Agent `retry-*` outputs, graph manifests and saved builds retain the current evidence. Earlier blocked snapshots remain historical records. The [milestone checklist](tasks.md#milestone-15a1-republish-example-packages-and-templates-under-apds) distinguishes completed dependency releases and Agent preparation from the upcoming owner publication/post-publication gates.
