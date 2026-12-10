# M15A.1: completed packages through the research Skill

**Closed 2026-12-09, America/Denver.** The first **12 package items** are complete. Zack confirms that all releases through the research Skill are published and visible on the website. That visual acceptance is owner-reported; the Registry, archive and install checks below were performed independently by the builder.

| Package                          | Completed version | Disposition                                   |
| -------------------------------- | ----------------- | --------------------------------------------- |
| `@zack/summarize-text`           | `0.1.11`          | Verified existing release; no new publication |
| `@zack/issue-triage-playbook`    | `0.1.1`           | Verified existing release; no new publication |
| `@zack/devwork-maintainer-guide` | `0.1.1`           | Owner-published, verified                     |
| `@zack/devwork-maintainer-state` | `0.1.1`           | Owner-published, verified                     |
| `@zack/devwork-maintainer-style` | `0.1.1`           | Owner-published, verified                     |
| `@zack/devwork-triage-loop`      | `0.1.1`           | Owner-published, verified                     |
| `@zack/web-page-extract`         | `0.1.4`           | Owner-published, verified                     |
| `@zack/robots-aware-crawl`       | `0.1.3`           | Owner-published, verified                     |
| `@zack/document-convert`         | `0.1.1`           | Owner-published, verified                     |
| `@zack/table-extract`            | `0.1.1`           | Owner-published, verified                     |
| `@zack/markdown-chunk`           | `0.1.2`           | Owner-published, verified                     |
| `@zack/research-brief-playbook`  | `0.1.1`           | Owner-published, verified                     |

Ten identities received new releases. The two intermediate Node releases (`web-page-extract@0.1.3` and `robots-aware-crawl@0.1.2`) bring the observed owner publication count to **12 new versions**. Neither those versions nor earlier releases were overwritten. Builder publications remain zero.

## Verification completed

- All ten new selected releases have independent Registry **standalone, resolved and packaged conformance**, explicit `agentpm / 1.0.0` declarations, recorded author signatures and Registry attestations. Actual CLI installs require both `--require-signature` and `--require-attestation`; no fixture sidecars or manually edited locks substitute for production trust.
- Clean installs and frozen replay pass for the four new Components and their four original `0.1.0` versions. Every downloaded archive matches its full expected SHA-256. New published archive members match the current package source bytes, including generated Memory contracts. Installed Knowledge and Memory inspections pass without rebuilding or inventing retrieval/live-memory evidence.
- The published research Skill clean-installs with all six exact inherited Tools, and frozen replay leaves the lock byte-identical. All nine Skill archive files match source. The five repaired Tools also passed their own real production-trusted graph install/frozen replay. The three published Python module entrypoints execute through actual verified CLI release state with bounded local inputs; no synthetic selection state was needed for these post-publication checks.
- All ten published READMEs match source content and SHA-256. Existing package/root/relative-link audits remain applicable; root README links are unversioned and require no edit. The Skill README now lists the five repaired versions and retained summarizer, without migration-specific coupling. No Card is added to any of these non-Agent packages.
- Original Tool digests, the two Node intermediate digests and the old Skill digest remain unchanged. A clean trusted old-Skill/original-six-Tool install passed after the Tool publications; its frozen replay passed again after publication of the new Skill. Historical missing declarations and absent README defects remain historical facts, not retrospectively verified content.

The earlier checks also cover 21 existing Tool unit tests, both Node builds, strict standalone/source-packaged/archive-packaged lint and strict package builds, three Skill manual payload schemas, nine wrapper delegations and three invalid-argument rejections. The corrected Skill retry passes strict resolved validation and the API's complete publication validator, using `dependency_loader` / `_dependency_content` with **six actual verified published archives**. A manifest-only resolver stub is insufficient; the earlier failed approach is retained as historical evidence.

The failed Skill reservation was recovered by the operator expiring the matching pending, unpublished upload, then retrying normal CLI publication. The builder supplied the scoped recovery SQL and verified the resulting public release; the builder did not mutate the production database. The final Skill archive SHA-256 is `9565c6bcf9920bb249d404040d5271a415528dc36f266e821879c8dc718c005a`.

## Evidence

- [Current machine-readable close-out](assets/m15a1/completed-through-research-skill.json): package versions, full digests, Registry version IDs, README hashes, recorded scan states and owner acceptance.
- [Four Components, new and historical install checks](assets/m15a1/completed-components-install-checks.json) and [Registry publication observations](assets/m15a1/completed-components-publication.json).
- [Published Skill clean install/frozen replay and file equality](assets/m15a1/research-brief-playbook/retry-final-published-skill-check.json), [owner publication observation](assets/m15a1/research-brief-playbook/retry-owner-publication.json), and [current retry summary](assets/m15a1/research-brief-playbook/retry-summary.json).
- [Actual published six-Tool trusted graph](assets/m15a1/research-brief-playbook/retry-published-install.json), [real Python execution](assets/m15a1/research-brief-playbook/retry-published-python-execution.json), and [full API publication validation](assets/m15a1/research-brief-playbook/retry-api-full-publication-validation.json).
- [Historical Skill installation](assets/m15a1/research-brief-playbook/retry-historical-install.json), [old/intermediate digest and README recheck](assets/m15a1/research-brief-playbook/retry-final-recheck.json), and [unchanged first two releases](m15a1-existing-releases-verification.md).

Earlier preparation handoffs and JSON retain their original observations and point here for current state. In particular, the original Memory saved candidate differs from the owner's subsequently generated published build; the downloaded published files match the current checked-out source, and the published digest is recorded independently. The superseded Skill descriptor must not be reused.

## Limits and remaining milestone scope

Recorded scans were complete/clean for the four Components and Node Tools; the three Python scans were running/unknown and the new Skill queued/unknown at observation. Those states are recorded honestly, without claiming completed clean scans or a safety guarantee. Recording the supported evidence state satisfies this package gate; no requirement for universal clean scans was introduced.

Runtime checks cover Apple Silicon macOS. Other platforms, hosted CI and independent review of this batch are not newly claimed. No live external crawl, paid model invocation, retrieval service, Memory persistence or lifecycle enforcement was exercised.

**M15A.1 remains in progress:** three Agent Packages, seven Templates and ten selected consumer workspaces are open. Their pin/README/code/lock/tests and publication checks remain in their individual tasks. The exact Loop-in-Devwork resolved-graph check belongs under the pending Devwork Agent. Cards apply only to the three pending Agent READMEs, including real GitHub/Camo acceptance. No Agent source work has started, and M15B's configurable starter selection and first-run acceptance remain separate.
