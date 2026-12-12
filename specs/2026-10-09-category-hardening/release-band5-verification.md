# Release Band 5: deployment readiness

Release audit for M15A–M16B, including M15A.1. The owner confirms fresh CI passed
and CLI, Registry and web were released. Independent production reads, actual
released-CLI journeys and historical checks below passed. **Release Band 5 is
complete.** [Owner release confirmation](assets/release-band5/production/owner-release-confirmation.json).
No production package publication, tag push or deployment was performed by the
builder. The pre-deployment evidence below is retained separately from the new
post-deployment checks. Deployment SHAs were not independently fetched.

## Prepared candidate

- CLI **0.1.48** replaces 0.1.47 in the CLI crate and Cargo-generated lock entry.
  The optimized binary reports 0.1.48, retains AgentPM™ help and defaults to
  `https://api.agentpackagemanager.com` with the base-URL override unset.
- The web status page shows **v0.1.48**, with the planned release date
  **2026-12-11**. Release the CLI before deploying that web candidate. Adjust the
  date if the release happens on a different day.
- Existing guide/README requirements of **CLI 0.1.47+** remain compatibility floors;
  they are not a claim that 0.1.47 is the latest release. No command, schema, SDK,
  dependency, lock protocol or published example behavior changed in this audit.
- The Registry candidate already contains the three independent curation files,
  selector routes and Guides. Its migration directory has no delta from the
  recorded Release Band 4 API candidate. No API code/config was changed here.

[Source pins](assets/release-band5/source-pins.json) identify the candidate heads
and release metadata. The isolated web build matches 602 current tracked inputs;
the owner's dev server and `.next` were not rebuilt or restarted.

## Pre-deployment verification

| Area                                       | Evidence / disposition                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Full native regressions                    | Rust: 1,366 passed, six ignored; API: 1,078 passed and 530 subtests, 218 dedicated-environment skips; web: 1,157 passed across 143 files. Commands, exit statuses and logs in [summary](assets/release-band5/summary.json).                                                                                                                                                                                                                                  |
| Release binary and web build               | Optimized CLI build/version/production-default help and isolated production Next build passed. Web typecheck/lint passed; five existing lint warnings remain. CLI formatting, Clippy and release bootstrap/mirror gate results are recorded in the summary. Platform release jobs still run in the existing tag workflow.                                                                                                                                    |
| Curation against actual published packages | Anonymous Card and full selected-version detail reads confirm Devwork0.1.11 and CLI Automation Worker0.1.1 exist. Actual full manifests pass standalone APDS evaluation; the Template recipe resolves to `bash scripts/run-daily-brief.sh`, and the Agent context path is `maintainer-context.md`. [Selection report](assets/release-band5/selection-preflight.json). No full-manifest validation is inferred from the deliberately bounded Card projection. |
| Production/local isolation                 | Candidate ProdConfig selects the tracked files even with workstation files present. Override flags are false; the full API suite holds swaps/guard negatives. Equal initial featured/first-run Agent choices remain independently configured.                                                                                                                                                                                                                |
| Guides and discoverability                 | All three current MDX pages compile and have Guides metadata; docs-content tests cover metadata and relative links. [Source report](assets/release-band5/guides-preflight.json). Expanded Try/Build/Template render at 1440/390/320px without page overflow or axe violations; Build credential buttons and status version checked. [Browser supplement](assets/release-band5/guides-browser.json).                                                          |
| Accessibility regression responsibility    | Re-ran the existing rendered, synthetic account/error-state, interaction, expanded, enlarged-text, text-spacing and three-engine keyboard/navigation procedures. Reports distinguish actual routes from intercepted account fixtures, intentional exceptions and checks axe cannot complete. See summary; these are not new VoiceOver/native-device acceptance or WCAG certification.                                                                        |
| Earlier real executions/publication        | [M15B Try](m15b-verification.md) and [M16A Build/Template](m16a-verification.md) retain real runs, missing-key behavior, frozen installs, generated/customized output and staged publication/receipt evidence. They are reviewed carry-forward evidence, not newly executed paid Runs. Fresh deployed journeys remain open.                                                                                                                                  |
| Republished examples/history               | [M15A.1 package closeout](m15a1-package-closeout.md), [consumers](m15a1-app-verification.md) and [shared closeout](m15a1-shared-closeout.md) record 28 package work items, ten consumers, actual archive/README validation and 26 original plus two intermediate digest matches. Prior scan states and historical incomplete declarations stay honest. No repeat publication is needed to close a preparation task. Post-deployment sampling remains open.   |
| Comprehension / Developer brief            | [M16B](m16b-verification.md) is review/CI accepted. The standalone brief includes existing Card reuse, Explore entry proposals, Harness/TUI continuity assessment and supporting-package inventory. Actual participant sessions remain zero and owner-scheduled/nonblocking. This release does not implement Developer.                                                                                                                                      |

The first sandboxed Rust run could not bind local mock servers; its unrestricted
rerun passed. The first web build could not fetch Google Fonts through sandbox
DNS; its network-enabled isolated rebuild passed. Both diagnostics are retained.
The initial Chrome keyboard run timed out opening Feedback; the full unchanged
rerun passed, as did Firefox/WebKit. Retain that timeout as intermittent automation
evidence; a passing rerun does not prove its cause or establish a product fix.
Thirty further real Chrome keyboard open/title-focus/Escape/focus-return checks
passed at 1440/390/320px after explicit component hydration;
[repeat evidence](assets/release-band5/feedback-repeat.json) retains that boundary.
The guide supplement's initial selector
mistook existing toggle buttons for tabs; the corrected button/pressed-state check
passes. No application change was needed for these diagnostic attempts.

## Owner rollout and deployed checks

1. Run hosted CI on the CLI version/lock and web status changes. Release
   **v0.1.48** through the existing CLI workflow, including its tag/version,
   Registry bootstrap, mirrored resolver and platform gates. Verify an installed
   release reports the version. SDK releases are not required by this audit.
2. Deploy the Registry with the tracked `config/featured-agent.json`,
   `config/first-run-agent.json` and `config/first-run-template.json`. Retain the
   production configuration class; local override files do not select production.
3. Let the existing startup ingestor load the three Guides before web. Ensure
   `DOCS_INGEST_ON_STARTUP` is enabled, `DOCS_DIR` points to the shipped docs, and
   the latest alias resolves to their version. Confirm the existing
   `[docs] Ingest complete` log and anonymous API reads below. Cached docs reads
   can retain the prior response for their existing 300-second TTL.
4. Deploy web, then verify landing hero and category explainer select
   **@zack/devwork-copilot@0.1.11**; Try independently selects that same exact
   Agent; Template selects **@zack/cli-automation-worker@0.1.1**. Check homepage
   commands, copied text, Guides navigation and `/status` on the deployed candidate.
5. Follow deployed Try and Template instructions with the released CLI in fresh
   workspaces, including prerequisite failure, preflight/output inspection and
   the Template's customization step. Follow Build through lint/test and staged
   publication/receipt inspection. Record actual outputs, not merely HTTP 200s.
   Keep the selected example's declared limits and optional GitHub authorization
   distinct from the default supplied-note flow.
6. Sample current and recorded historical versions for unchanged artifact digests,
   installability and honest declaration/evidence states after rollout. Existing
   latest/pinned GitHub Card appearance is owner-accepted; production guide and
   selection checks are not inferred from that acceptance.

Read-only API checks after Registry deployment:

```sh
curl -fsS https://api.agentpackagemanager.com/stats/featured-agent
curl -fsS https://api.agentpackagemanager.com/stats/first-run-agent
curl -fsS https://api.agentpackagemanager.com/stats/first-run-template
curl -fsS https://api.agentpackagemanager.com/docs/versions/latest/sidebar
curl -fsS https://api.agentpackagemanager.com/docs/versions/latest/pages/getting-started/try-an-agent
curl -fsS https://api.agentpackagemanager.com/docs/versions/latest/pages/getting-started/build-an-agent
curl -fsS https://api.agentpackagemanager.com/docs/versions/latest/pages/getting-started/start-from-a-template
```

Compare UUIDs/versions with the selection report; all three Guide slugs should
appear under Guides and their MDX/meta should reflect the deployed content.
Selection endpoints returning an empty placement do not count as success merely
because they return 200. Check the Template run command and Agent context path.

If rollback is needed, coordinate matching API/web versions and persisted docs.
An application-code rollback alone does not remove newly ingested pages; the
ingestor upserts content. Use the existing content deployment/restore process and
check the sidebar/pages again. No schema rollback or historical package rewrite
is introduced by this release.

## Post-deployment acceptance

The [published GitHub release](assets/release-band5/published-cli-release.json)
contains v0.1.48 and assets for all four supported targets. The downloaded macOS
ARM64 archive matches both its checksum file and GitHub's recorded SHA-256:
`8d62efa1660ec725245fb96380ea3494d2861175addac1dfc770b126175c0b59`.
That actual published binary reports 0.1.48 and uses the production API by default.
It was used for the new CLI checks, rather than the earlier locally built binary.

| Deployed check                            | Result / evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Exact selections and docs ingestion       | Seven anonymous API reads verify all three selected slots, nonempty Agent/Template recipes, context path/run command, the Guides sidebar and all three Guides. Each deployed MDX body matches current checked-in content. [API/browser report](assets/release-band5/production/report.json).                                                                                                                                                                                                                                |
| Production landing/category/status/Guides | Eighteen actual Chrome page views at 1440/390/320px pass, including expanded guide content, complete hero command clipboard content, correct package/detail links, all three entry links and status 0.1.48, with no page overflow. These are browser viewports, not new native-device acceptance.                                                                                                                                                                                                                           |
| Entry navigation                          | Actual anonymous Explore search → selected Agent detail → Try Guide and homepage → Build/Template Guide clicks pass. [Entry flows](assets/release-band5/production/entry-flows.json).                                                                                                                                                                                                                                                                                                                                       |
| Try                                       | Fresh signature/attestation-required install, missing-key preflight failure, configured preflight, a real headless Run and exact-package frozen replay pass. One Harness model call ends `handed_off`; the output identifies the disappearing search results, refresh workaround and next regression test. No Tool invocation is required for this supplied-note task.                                                                                                                                                      |
| Build                                     | Actual deployed guide fences produce a fresh definition and composed package. Init/lint and the expected no-Loop failure pass; strict composed lint, real install, missing-key/configured preflight, real headless Run, frozen replay and local packaging pass. Its handoff has the problem, workaround and next action. [CLI journeys](assets/release-band5/production/cli-journeys.json).                                                                                                                                 |
| Build publication                         | The actual published-CLI-produced archive passes real Registry reserve/finalize, stored-version inspection, APDS evidence and Agent receipt-URL checks in a disposable PostgreSQL schema. [Staged receipt](assets/release-band5/production/staged-build-publication.json), [test log](assets/release-band5/production/staged-build.log). This is staged publication, not a production package or publicly reachable new receipt.                                                                                            |
| Template                                  | The deployed exact recipe scaffolds a fresh workspace using the released CLI. Strict lint, scaffold tests, missing-key failure, frozen replay and the actual shell workflow pass. Editing the generated notes then running again produces a changed useful brief. [Initial output](assets/release-band5/production/template-initial-output.md), [customized output](assets/release-band5/production/template-customized-output.md).                                                                                         |
| Current and historical packages           | All 28 current releases retain their recorded digests, explicit declarations and per-scope conformance states. All 26 original plus two intermediate Node digests match their recorded baselines. Old Devwork0.1.10 and document-convert0.1.0 pass fresh signature/attestation-required install/frozen checks; old CLI Automation Worker0.1.0 passes `new` with its required variables and frozen replay. Recorded lock/origin digests match the originals. [History report](assets/release-band5/production/history.json). |

The history API reads check stored expectations; they do not independently hash
all 56 archives again. Actual historical byte/digest checks are bounded to the
three CLI samples, in addition to the earlier full M15A.1 archive evidence. No
historical declaration is promoted to verified conformance and known incomplete
resolved evidence stays incomplete. A Blueprint/definition and an actual Run
remain separate claims.

Audit-command diagnostics are retained honestly. The initial Try smoke used a
workspace-style `install --frozen` without a root agent.json; the correct explicit
package replay passes. [Initial probe](assets/release-band5/production/cli-initial-probe.json).
The history helper needed to normalize bare lockfile SHA-256 strings, use `new`
for Templates and supply the older Template's required workflow_label variable.
The corrected artifact-kind-specific checks pass; none required a product fix.
The first Try run had already succeeded before the helper correction, so the
record includes that additional model-backed Run rather than hiding it. Provider
cost was not independently measured. No GitHub/Slack action was performed.

## Current boundary

Owner-reported fresh CI/releases and independent deployed checks close the release
band. No product code changed during post-deployment acceptance. Actual unfamiliar
participant sessions remain zero, with the separate walkthrough owner-scheduled
and explicitly nonblocking. M17 work and AgentPM Developer implementation have not
started.
