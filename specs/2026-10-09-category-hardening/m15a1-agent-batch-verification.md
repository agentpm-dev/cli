# M15A.1: three-Agent preparation and publication handoff

> **Published and verified:** all three Agent publications and their trusted new/old install checks are complete. The preparation commands and pending release states below are historical. See the [current package close-out and owner-deferred shared GitHub/Camo checkpoint](m15a1-agent-closeout.md); do not rerun publication commands.

> **Current update:** the five repairs are published and verified; both remaining Agent candidates are now ready. The earlier blocked/prepublication observations below are historical. Use the [current Ops/Research handoff and new retry-build descriptors](m15a1-remaining-agents-verification.md).

**2026-12-09, America/Denver.** `@zack/devwork-copilot@0.1.11` is ready for owner CLI publication. Ops `0.1.6` and Research `0.1.3` have prepared source/READMEs but **must not be published yet**: complete dependency-content validation rejects four selected historical Tool archives. The owner requested the additional Tool tasks immediately after Devwork; those repairs remain unstarted, with the required Slack Skill pin update tracked before Ops.

## Prepared source and checks

All three preserve descriptions, examples, binding identities, scopes and workflows. Devwork preserves its existing standard and updates the summarizer, Knowledge, Memory, Profile and Loop to the already published versions in the plan. Ops adds the explicit declaration/pinned schema and selects triage Skill `0.1.1`; its other selected pins remain unchanged pending repairs. Research adds the declaration/pinned schema and selects research Skill `0.1.1`, preserving its valid no-Loop composition.

Each README includes the **latest-stable Markdown Card snippet read from its actual production detail page share control**, with the generated alt text and destination. The install/run examples use exact package versions. Public latest PNGs return valid images. Real GitHub/Camo rendering remains a post-publication/push gate, not a local-preview claim.

The READMEs document composition, setup, consumer context, runtime prerequisites and the boundaries between installation, definition conformance and execution. Devwork's supplied-text example includes model configuration, scope/context setup, direct summarizer execution and report expectations, with provider-cost/live-GitHub distinctions. Research explicitly explains Harness's no-Loop refusal. Root README and publishing guidance were synchronized as part of this work; checked-in consumer/Template code, pins and locks remain for their own later tasks.

Completed verification:

- Strict standalone, packaged-source and packaged-archive checks, plus real `agentpm package --strict --machine`, pass for all three roots. Every archived member matches source. No runtime implementation or schema was changed.
- Their actual dependency graphs clean-install with required author signatures and Registry attestations: **7 Devwork, 10 Ops and 8 Research dependencies**. Frozen replay leaves each generated lock byte-identical. Release digests and selected archive digests are verified separately for new-format releases.
- Devwork's complete strict resolved graph and the API publication validator pass, including the exact published Loop, phase references, direct/inherited Tools and actual archive bytes for all seven dependencies. The validator uses the real `dependency_loader`, size/SHA-256 checks and `_dependency_content`.
- Raw strict resolved lint for Ops/Research reports historical missing declarations; that is preserved as evidence. The API's historical adapter can report incomplete evidence for those declarations, but it does **not** waive missing packaged README/license files. Both candidates fail full publication validation for the concrete content defects below.
- Readiness-only Harness checks use the exact local candidate with genuine installed dependencies. Devwork reports the deliberately absent model key and unavailable compatible 4-D EmbeddingProvider; Ops reports model/scope/context requirements. Research reports `agent_missing_loop`. No Tool, model, GitHub or Slack action was executed. APDS validity is not runtime readiness.
- The three original Agent versions still clean-install with required signatures/attestations and frozen replay. Their downloaded archive hashes and independently re-read attested digests are unchanged.
- Two existing release-selector/verification tests pass. README shell blocks pass `bash -n`; relative links resolve; manifest invariants and exact detail-generated Card snippets pass. Prettier and `git diff --check` pass. Runtime checks cover Apple Silicon macOS; no new hosted CI, independent review or paid first-run acceptance is claimed.

## Publish Devwork only

Saved archive: **3,505 bytes**, SHA-256 `cbe7f0d3bab5641605f54aa5f79768c276e9f2ab2e6468a0ac8710020114a082`.

Use the released CLI production default, existing credentials and the registered author signer. `--sign` uses the configured/default key and unlock flow; select `--key-id` if needed. Keep the descriptor and archive together.

```bash
cd /Users/zackhine/projects/agentpm-project/agentpm-examples/agent-packages/devwork-python
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/devwork-copilot/build/package-build.json
```

Target availability was checked, not reserved. If publication says the version already exists, compare its digest before taking any further action. No builder publication was performed. Independent production results, new exact-version Agent clean install/frozen replay, new README visibility and GitHub/Camo remain open after owner publication. Existing feature/starter configuration was not activated or changed.

## Held candidates and newly planned dependency work

| Candidate        | Selected dependency                                        | Verified content defect     | Required sequence                                                                            |
| ---------------- | ---------------------------------------------------------- | --------------------------- | -------------------------------------------------------------------------------------------- |
| Ops `0.1.6`      | `csv-query@0.1.4`                                          | Declared `README.md` absent | Repair Tool, publish/verify, update Ops pin                                                  |
| Ops `0.1.6`      | `json-transform@0.1.0`                                     | Declared `README.md` absent | Inspect current source/latest release, prepare needed repair, publish/verify, update Ops pin |
| Ops `0.1.6`      | `slack-post-message@0.1.1` via `slack-status-update@0.1.0` | Declared `README.md` absent | Repair Tool, publish/verify; new Slack Skill pin release; then update Ops                    |
| Research `0.1.3` | `translate-text@0.1.4`                                     | Declared `LICENSE` absent   | Repair Tool, publish/verify, update Research pin                                             |

Proposed unused-version targets to recheck **before implementation** are csv-query `0.1.5`, json-transform `0.1.2`, slack-post-message `0.1.3`, translate-text `0.1.5` and slack-status-update `0.1.1`. They are proposals, not publication reservations or claims that existing newer releases were already ruled out. Inspect current published artifacts before choosing a release merely for tidiness. Original archives and historical declarations remain immutable. None of these five source packages was changed in this batch.

After repairs, Ops/Research need exact pin/README updates, rebuilt descriptors, complete API validation with actual new published dependency bytes and another handoff. Their current saved archives are diagnostic candidates, not approved publication inputs.

The reference inventory also finds additional MCP-bridge Template/workspace and Slack workflow consumers outside the previously selected set. Their scope/version decisions must be recorded before edits; they are not silently included in this three-Agent batch. Already selected consumers retain their per-package synchronization gates.

## Evidence

- [Baseline versions, old digests and actual Card snippets](assets/m15a1/agent-batch/baseline.json).
- [Strict/package checks, actual dependency installs/frozen replay and saved digests](assets/m15a1/agent-batch/preparation.json).
- [Full API publication validation and all four dependency failures](assets/m15a1/agent-batch/api-validation.json).
- [Original Agent installs, unchanged digests, candidate readiness diagnostics and public PNG checks](assets/m15a1/agent-batch/final-checks.json).
- [Manifest/README/Card/link/shell invariants](assets/m15a1/agent-batch/source-and-readme-checks.json).

Per-Agent commands, stdout/stderr, Card provenance, graph manifests and build descriptors are in `assets/m15a1/devwork-copilot/`, `ops-console/` and `research-console/`. [Tasks](tasks.md#milestone-15a1-republish-example-packages-and-templates-under-apds) distinguish prepared work, the Devwork publish step, blocked candidates and unstarted repairs. M15A.1 remains in progress.
