# M15A.1: sentiment-analysis publication handoff

> **Published and verified:** owner published 0.1.6. Actual archive/README/Registry results, real trusted module runs/frozen replay and old digest/graph checks pass. Do not rerun the publication command below. Support now selects this release; see its [retry handoff](m15a1-support-retry-verification.md).

**Prepared 2026-12-10, America/Denver. `@zack/sentiment-analysis@0.1.6` is ready for owner CLI publication. The builder has not published it.**

The owner-approved Tool task is immediately above support in `tasks.md`. Scope is now 28 package items: 26 complete, this Tool awaiting publication and the support Template held until it can select the verified repair.

| Version | Bytes | Archive SHA-256                                                    |
| ------- | ----: | ------------------------------------------------------------------ |
| `0.1.6` |  6506 | `5043fc93ce97ad6ca32c7cfca1a0dfa6535b6c23477a909674392da039216c1d` |

## Changes

The manifest declares APDS `agentpm / 1.0.0` with the pinned schema, and manifest/project versions are both `0.1.6`. The archive includes the unchanged MIT license, updated README and exact runtime source files. Its module entrypoint uses relative package imports without path injection or vendored dependencies.

The actual VADER scoring function, thresholds, input/output schemas, timeout, error envelope and exit behavior are preserved. The scoring implementation AST is identical despite formatting. The manifest and pyproject declare the same existing VADER requirement; the real portable `agent.lock` pins VADER3.3.2 and five transitive distributions with hashes. Developer dotenv is separate from runtime requirements. The archive contains the CLI-generated Python-resolution and portable `any` artifact sidecars; those match descriptor metadata.

The package, root and publication READMEs were updated during this work. No Card applies. Support’s nested Agent and the checked-in consumer sources/locks remain unchanged until the new release exists. The three existing affected consumer tasks (legacy Node/Python and support workspace) explicitly list the new sentiment pin for their later steps. No API documentation source references this Tool or old entrypoint, so no unrelated docs rewrite was needed.

## Checks completed

- Five focused unittest tests pass, including real positive/negative/neutral scoring, exact threshold boundaries, stdin/module JSON output and both error paths.
- Nine comparisons against the actual historical0.1.5 archive preserve stdout and exit status, including empty/missing/invalid arguments; no new input-handling behavior was introduced.
- Strict standalone, source-packaged and extracted-archive lint plus the strict saved package build pass. Every authored archive member matches source; README/license are present and incidental caches/vendor/developer environments are absent.
- All three scopes pass the actual API publication validator with the real recorded Python resolution. The full dependency loader reads and validates the actual candidate archive. The original malformed archive remains an explicit negative control for both missing README and license (`APDS-ID-004`). No root/manifest-only stub bypasses that content check.
- A local Registry fixture installs the actual candidate with the real six-distribution Python resolution. Installed CLI positive/negative/neutral cases pass, and frozen replay preserves the consumer lock. The fixture supplies an explicit selection sidecar and does **not** establish production signature/attestation trust; that remains post-publication.
- Actual production0.1.5 signature/attestation-required clean install and frozen replay pass with its original full digest and downloaded archive unchanged. Target0.1.6 was unused at the latest check; availability is not a reservation.
- Black/Prettier, TOML parsing/version-requirement checks and diff checks are part of final handoff verification. Local runtime evidence is macOS Apple Silicon/Python3.11. No hosted CI, independent review, other-platform execution or live provider call is claimed.

## Owner publication

Use your configured production Registry default and registered namespace signer. Keep this tested descriptor beside its archive:

```bash
cd /Users/zackhine/projects/agentpm-project/agentpm-examples/tools-python/sentiment-analysis
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/sentiment-analysis/build/package-build.json
```

The package source and portable lock are also ready for the normal direct CLI flow. No base-URL override, release tag or GitHub workflow is required. Do not modify or republish0.1.5.

## After publication

Verify the actual Registry APDS results, README/archive hashes, author signature, Registry attestation and recorded scan states. Then clean-install/frozen-replay/run the new version through genuine production trust and recheck the old version’s digest/installability. Only afterward repin support’s local `escalation-reviewer` to0.1.6, refresh affected README/plan references, rebuild the support Template and repeat full nested dependency checks before its publication. The current support build remains held.

## Evidence

- [Baseline, original digest and source snapshot](assets/m15a1/sentiment-analysis/baseline.json).
- [Build, strict validation and original/module comparisons](assets/m15a1/sentiment-analysis/preparation.json).
- [Full API archive validation and historical negative control](assets/m15a1/sentiment-analysis/api-validation.json).
- [Installed CLI fixture/runtime and frozen replay](assets/m15a1/sentiment-analysis/cli-smoke.json).
- [Genuine original release trust/install and unused target](assets/m15a1/sentiment-analysis/old-trust-and-target.json).
- [Final candidate summary](assets/m15a1/sentiment-analysis/final-summary.json).

[Production verification](assets/m15a1/sentiment-analysis/postpublication-verification.json) supersedes earlier pending and fixture-only states. Recorded malware scan was queued, result unknown; no clean-scan claim is made.
