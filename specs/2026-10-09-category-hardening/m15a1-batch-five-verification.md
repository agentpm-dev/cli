# M15A.1: five-package preparation and owner publish handoff

> **Current status (2026-12-09 America/Denver): published and verified through the research Skill.** This document retains the preparation/failure history and original commands; its pending gates and availability observations are superseded by the [completed-package close-out](m15a1-completed-package-batch.md). Do not rerun publication commands for versions already published.

**CORRECTION (2026-12-09): research Skill publication is blocked.** The real dependency-content check rejects five historical Tool archives missing their declared README (`APDS-ID-004`). The earlier manifest-only local replay did not cover that gate. Do not use the old Skill descriptor or publish command. Five Tool repairs are now [planned](m15a1-skill-dependency-repair-plan.md), awaiting the owner to start; then update Skill pins/README and rebuild/revalidate. The other four Components retain their passing local checks. Earlier results below are preparation snapshots, not a current Skill publication approval.

Prepared on **2026-12-09 (America/Denver)**. Four Component candidates have passing local checks at **0.1.1**. The research Skill candidate is blocked, as corrected above. Nothing was published, pushed or tagged; no Tool, model or live GitHub action was executed. This is a bounded preparation slice, not completion of M15A.1.

## Changes

- **Knowledge — devwork-maintainer-guide:** explicit standard, pinned schema, version and README. Preserved all eight Knowledge payload/provenance files byte-for-byte: three sources, six chunks, six normalized 4-D vectors and one index. A disposable real Knowledge build/inspection passed; no source rebuild or re-embedding was needed.
- **Memory — devwork-maintainer-state:** explicit standard, pinned schema, version and README. Actual CLI build regenerated the three versioned contracts, contract index and build metadata. Authored schemas and the entire Memory declaration are unchanged. No live records or storage service were introduced.
- **Profile — devwork-maintainer-style:** metadata and README only; all authored identity, guidance, constraints and compatibility hints preserved.
- **Loop — devwork-triage-loop:** metadata and README only; all phases, outcomes, transitions and policies preserved. All three phases and both authored terminals are reachable. Composed-Agent validation remains with the later Devwork release.
- **Skill — research-brief-playbook:** metadata/README, exact summarizer pin `0.1.8 → 0.1.11`, and two corrected manual inputs (`start_urls` for crawl and `max_words` for summarization). Other five Tool pins, helpers and research procedure are preserved.

Every changed package README was reviewed as work proceeded. The root examples README contains unversioned links and needs no change for this batch. Existing consumer/Template pins still correctly select their old releases; they will be advanced, with their READMEs and tests, when those work items are handled. API docs contain no references to these five packages, and no global CLI/API behavior changed. No Cards apply to these non-Agent packages.

Normal examples and the owner commands below use the released CLI's production Registry default, without `AGENTPM_BASE_URL` or `--base-url`. Only internal debug-binary checks explicitly select production, since that binary defaults to the local API.

## Verification

[Final machine-readable summary](assets/m15a1/batch-five-summary.json) and each package's `final-commands.json` / `final-summary.json` describe the final source and archives, superseding earlier worker snapshots.

- **24 final CLI checks passed:** strict standalone and packaged-source/archive lint, strict machine packaging, and Knowledge/Memory source/archive inspection. The applicable real Knowledge and Memory build paths were checked earlier; both final inspections are fresh with no mismatches. No dedicated Profile/Loop build exists beyond packaging.
- Every archived file equals its final source bytes. Saved descriptor manifest/README and archive hashes match. Relative README links resolve; public source links retain the actual repository paths. Prettier and whitespace checks pass.
- **Limited offline replay:** `validate_snapshot` accepted the five root archives with selected dependency manifests, but the supplied manifest-only resolver skipped the real dependency archive-content check. Those results do not establish Skill publication readiness. Actual `_dependency_content` replay subsequently rejected all five historical Tool archives for missing README files. The independent Components have no such dependencies and retain their passing local checks.
- Research manual: three JSON inputs match the selected Tools' schemas; three Bash syntax checks, nine wrapper delegation cases and three rejected-arity cases pass against a recording CLI shim. No crawl or paid inference was performed.
- All five old `0.1.0` versions installed with required signatures and attestations. Their downloaded archives match the full attested historical digests. [Final anonymous pre-publication recheck](assets/m15a1/batch-five-prepublication-recheck.json) confirms unchanged historical digests and all five `0.1.1` targets unused at observation time.

### Research Skill limitation

Strict CLI resolved lint of the exact six downloaded Tool manifests exits **1**: the five unchanged releases `web-page-extract@0.1.2`, `robots-aware-crawl@0.1.1`, `document-convert@0.1.0`, `table-extract@0.1.0` and `markdown-chunk@0.1.1` lack `standard` declarations (`APDS-ID-001`). There are no other resolved issues. Summarizer `0.1.11` is explicitly declared.

The API's existing historical-compatibility policy preserves those immutable manifests and records **incomplete** resolved evidence, with no issues and `APDS-ID-001` unevaluated. The actual offline publication policy accepts that result. Root standalone and packaged validation pass. The earlier Skill publishability conclusion is withdrawn because dependency archive content was not covered. Five new Tool republications are now owner-approved as planning tasks only; wait for owner start. Full resolved-graph conformance and runtime readiness are not claimed.

### Knowledge inspection limit

The existing archive layout includes seven files but omits the three original `knowledge/source-docs/*.md` files. Their repository/corpus paths describe the authored originals; installed consumers have packaged chunk text and metadata. README states this accurately. The illustrative vectors and declared index do not configure a retrieval service or establish retrieval quality. No packager/schema change was made.

## Final saved artifacts

Keep each descriptor beside its archive. These are the final integration hashes, including the owner's instruction to remove redundant Registry URL overrides. The Memory package command also refreshed generated build metadata using the real CLI.

| Candidate                              | Bytes | Archive SHA-256                                                    |
| -------------------------------------- | ----: | ------------------------------------------------------------------ |
| `@zack/devwork-maintainer-guide@0.1.1` |  4203 | `2b44da130675ae34cbf49032c1145e4d2631989cfdff6dd7ad078d4ae1daeef0` |
| `@zack/devwork-maintainer-state@0.1.1` |  4786 | `7af88210bc00439d35316056c74e9090a4b3455a94c4eebe2791d835573d5c99` |
| `@zack/devwork-maintainer-style@0.1.1` |  3094 | `7446f3adc3ec54301e2624982c4f3df725b07d847844faeba02cf816ce23a031` |
| `@zack/devwork-triage-loop@0.1.1`      |  2545 | `95e6b0cd1bbdc3ed3315d171dee1bddaf3452b83c2b1a9ea6d7c654e92653b5b` |
| `@zack/research-brief-playbook@0.1.1`  |  4190 | `4c4cbf48380f2c65be10a7249965ee074edf03cc64c3088af694fc6622a08915` |

## Owner CLI publication

Use the released CLI, your existing Registry login/namespace authorization, and the registered author signing key. `--sign` uses the CLI's configured/default key selection and unlock flow; select `--key-id` if needed. No key ID or passphrase was guessed. The commands are prepared but **not executed**. They reuse the verified saved builds rather than regenerating them.

```bash
cd /Users/zackhine/projects/agentpm-project/agentpm-examples/knowledge-packages/devwork-maintainer-guide
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/devwork-maintainer-guide/build/package-build.json

cd /Users/zackhine/projects/agentpm-project/agentpm-examples/memory-packages/devwork-maintainer-state
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/devwork-maintainer-state/build/package-build.json

cd /Users/zackhine/projects/agentpm-project/agentpm-examples/profile-packages/devwork-maintainer-style
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/devwork-maintainer-style/build/package-build.json

cd /Users/zackhine/projects/agentpm-project/agentpm-examples/loop-packages/devwork-triage-loop
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/devwork-triage-loop/build/package-build.json

# Research Skill: blocked; old publish command withdrawn.
```

Version availability is not a reservation; if another publication takes `0.1.1`, stop and revise the plan. Do not overwrite an existing version.

## Gates deliberately left open

1. Owner publication of each `0.1.1`, with actual receipts and independent production Registry APDS/artifact/signature/attestation/scan states. The Skill is blocked until its new dependencies and rebuilt archive pass the complete publication path; record the actual results without assuming a pass.
2. Trusted clean install and frozen replay of each new exact version, including all six selected Skill Tools and unchanged lock replay.
3. After publication, compare each old `0.1.0` digest and installability again, and inspect actual published READMEs/links.
4. Later, update the selected Agent/Template/workspace consumers and their README gates. Agent Cards apply only to the three later Agent Package READMEs.

Independent review and hosted CI for this new batch have not been reported. Whole-milestone completion, first-run/model behavior, cross-platform execution and live retrieval/persistence/lifecycle enforcement are not claimed.
