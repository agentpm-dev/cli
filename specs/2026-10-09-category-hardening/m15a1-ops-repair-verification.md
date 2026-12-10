# M15A.1: four Tool repairs and Slack Skill publication handoff

> **Current update:** the five repairs are published and verified; both remaining Agent candidates are now ready. The earlier blocked/prepublication observations below are historical. Use the [current Ops/Research handoff and new retry-build descriptors](m15a1-remaining-agents-verification.md).

**Prepared 2026-12-09, America/Denver.** All five source payloads are final. Publish the four Tools first, then the Slack Skill after `slack-post-message@0.1.3` is public. The owner started publishing during final recordkeeping; `csv-query@0.1.5` was independently observed with exactly the prepared digest. Skip any matching version already published. No builder publication was performed.

| Package                     | Version |  Bytes | Final archive SHA-256                                              |
| --------------------------- | ------- | -----: | ------------------------------------------------------------------ |
| `@zack/csv-query`           | `0.1.5` |   4224 | `3477658d5ccd3d567c119ba6da8c6c973c5c4089612de9320f89f850d3a5667f` |
| `@zack/json-transform`      | `0.1.2` |   3521 | `f9988f1c7a7d1b7f55843b6f95a459877baca250a0fb9b6c04f65f3b8e0e6c5f` |
| `@zack/slack-post-message`  | `0.1.3` |   3657 | `e207da1ff550e5893f00f979d5828b748ebe33c09e9f06ce640c8f4d353a7e57` |
| `@zack/translate-text`      | `0.1.5` | 162646 | `3fa8fe2fb6290a30117195f95e0cb2631514e0f2e396c8e369a222f1721a5233` |
| `@zack/slack-status-update` | `0.1.1` |   3026 | `e04df21239f53a4a96e013779642b245c1ccde5659f0b306a3f2191c3a9bcc26` |

## What changed

The four Tools now declare `agentpm / 1.0.0`, use its pinned schema hint and include their README in the actual packaged file set. Translation also packages its unchanged declared MIT `LICENSE`. Versions are synchronized across each manifest and project metadata. Node dependency ranges, business code, runtime requirements and Tool schemas are unchanged.

Per the owner's repeated instruction, the Python entrypoints use `python -u -m csv_query` and `python -u -m json_transform`, with relative imports and no path bootstrapping. Their core and package-init bytes are unchanged; the `main()` AST is unchanged. They remain pure stdlib packages with no new Python dependency or native extension.

The Slack Skill pins the repaired `slack-post-message@0.1.3`, declares the supported standard and updates its README and version-bearing contract reference. Its manual, wrapper and example procedure bytes are unchanged. Three wrapper modes and both invalid-argument guards were verified without sending Slack messages.

Package READMEs were updated while handling each package, with native setup/test/build/package and exact-version install/run commands. Normal commands use the released CLI production default. The JSON Tool's README explains its existing behavior: operation errors can appear in `validation_errors` alongside `ok: true`. The root README's affected CSV/JSON/Slack test commands were synchronized. Other root links are unversioned. No Cards were added to these non-Agent packages.

Ops/Research candidates, Template payloads, consumer locks and SDK code were not repinned in this step; their updates follow actual publications. The additional MCP-bridge/Slack-workflow consumer scope remains explicitly open, rather than silently including new packages. Public docs contain no old Python entrypoint commands needing replacement; existing historical package examples remain for their later scoped documentation updates.

## Verification

- **12 existing unit tests pass:** CSV 3, JSON 6, Slack 3. Both Node builds pass. Translation has no existing unit-test script; its bundled entrypoint was checked against local OpenAI transport fixtures for success and provider rejection. No test command was invented for it.
- All five pass strict standalone, packaged-source and packaged-archive validation and real strict packaging. Every source member matches its archived bytes; generated Python `agentpm-artifact.json` metadata is verified separately. The translation archive contains its actual declared license.
- Full API `validate_snapshot` accepts all four Tool archives and the actual Slack Skill archive. The real `dependency_loader` reads, hashes and checks the candidate Slack archive for the Skill. Each Tool also passes that dependency-loader boundary. All applicable scopes are conformant without issues/unevaluated rules. This is local candidate evidence; the Slack dependency was not claimed already published or cryptographically authenticated by production.
- The four latest historical Tool archives still reject through the same loader for the expected missing README/license. This includes the newer existing JSON and Slack versions, so a new repair release is justified rather than merely selecting an already-correct newer archive.
- An isolated CLI consumer installs and runs all four actual candidate archives, checks CSV/JSON output, Slack response normalization and translation output, and frozen-replays with an unchanged CLI-generated lock. Error checks preserve CSV `INPUT_INVALID`, JSON's collected operation errors, Slack `INPUT_INVALID` and translation `UNEXPECTED` with exit 1. Every Slack/OpenAI transport request goes to loopback with dummy credentials.
- **Fixture boundary:** the shipping CLI pins the production Registry root. The unsigned local install fixture uses explicit Python selection sidecars from actual descriptor metadata for Runner tests. No lock, archive, trust root or production policy was edited. This proves candidate module/runtime behavior; actual trusted new-version installation remains a post-publication gate.
- Six native Python comparisons execute original and new module entrypoints with success, application/validation and unexpected-error inputs, with equal output and exit status. Source invariants preserve both Tool schemas/environment contracts, unchanged Node implementations and dependency ranges, and unchanged Skill behavior.
- Historical clean installs require author signatures and Registry attestations; frozen replay leaves their locks unchanged. Final read-only observations preserve all five old attested digests and record target availability/publication state. CSV's newly public digest matches the final prepared artifact.
- README relative links and shell syntax, Black and Prettier checks, and `git diff --check` pass. Runtime evidence covers Apple Silicon macOS with Python 3.11 and Node 20. Hosted CI, independent review, other-platform execution, real Slack actions and paid translation are not claimed.

## Owner CLI publication

Use existing Registry credentials, namespace authorization and the registered signing key. `--sign` uses configured/default key selection and the unlock flow; add `--key-id` only if needed. Keep each saved descriptor beside its archive. Already-published matching versions must be skipped, never overwritten.

```bash
# CSV0.1.5 was already observed published with the matching final digest.
# Run this only if it has not already been published in your release session.
cd /Users/zackhine/projects/agentpm-project/agentpm-examples/tools-python/csv-query
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/csv-query/build/package-build.json

cd /Users/zackhine/projects/agentpm-project/agentpm-examples/tools-python/json-transform
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/json-transform/build/package-build.json

cd /Users/zackhine/projects/agentpm-project/agentpm-examples/tools-node/slack-post-message
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/slack-post-message/build/package-build.json

cd /Users/zackhine/projects/agentpm-project/agentpm-examples/tools-node/translate-text
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/translate-text/build/package-build.json

# Publish the Skill only after slack-post-message0.1.3 succeeds above.
cd /Users/zackhine/projects/agentpm-project/agentpm-examples/skill-packages/slack-status-update
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/slack-status-update/build/package-build.json
```

The production Registry must validate the Skill against the actual newly published Slack Tool bytes. Local candidate-loader acceptance does not replace that gate. Any failed or conflicting publication should be inspected before changing targets or retrying a different payload.

## Open after publication

Record each receipt and independently check Registry APDS, artifact/signature/attestation/scan and published README states. Perform genuine trusted exact-version clean installs/frozen replay and compare old digests/installability afterward. Do not convert queued/unknown scan states into clean claims.

Then update Ops' CSV/JSON/Slack Skill pins and Research's translation pin, their README lists and descriptors, and repeat complete composition validation before handing those two Agents back for publication. Devwork's earlier ready artifact is unchanged. Whole-milestone and first-run acceptance remain open.

## Evidence

- [Final summary](assets/m15a1/ops-repair-batch/final-summary.json), [original source and trusted historical baseline](assets/m15a1/ops-repair-batch/baseline.json), and [native tests/builds/strict packaging](assets/m15a1/ops-repair-batch/preparation.json).
- [Complete API candidate/dependency archive validation and negative controls](assets/m15a1/ops-repair-batch/api-validation.json).
- [Actual CLI fixture execution, error behavior and frozen replay](assets/m15a1/ops-repair-batch/cli-smoke.json), with explicit trust limits.
- [Original/new Python behavior, Skill wrapper and source/README audit](assets/m15a1/ops-repair-batch/native-and-source-audit.json).
- [Final version availability, historical digests and CSV publication observation](assets/m15a1/ops-repair-batch/prepublication-recheck.json).

[Milestone tasks](tasks.md#milestone-15a1-republish-example-packages-and-templates-under-apds) distinguish completed preparation from owner publication/post-publication checks. Source payloads are final; subsequent recordkeeping does not alter those package bytes.
