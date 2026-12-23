# M17F pre-cutover verification

December 22 local / December 23 UTC, 2026. This record covers actual released
distributions and deployed services before the explicit docs promotion. Earlier
accepted milestone evidence is carried forward by the
[acceptance/decision matrix](m17f-acceptance-matrix.md); its suites are not
implicitly claimed as newly executed here.

## Current release and source identity

| Surface               | Verified state                                                                                                                                    |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| CLI                   | Official downloaded 0.1.49; ARM macOS binary executed; all four platform archives and checksums checked; Homebrew/Scoop metadata match            |
| Node SDK              | Actual npm 0.1.19 tarball; clean ESM/CJS imports, Tool invocation, Agent definition loading and deterministic Harness hosting pass                |
| Python SDK            | Actual PyPI 0.1.19 wheel/sdist; Python >=3.11 metadata, clean 3.11 imports, Tool invocation, Agent loading and deterministic Harness hosting pass |
| Registry and web      | Owner-reported deployment; anonymous production health/pages/status and historical docs verified below                                            |
| Public docs           | `latest` still targets v0.1; v0.2 remains staged and excluded from anonymous routes/search/sitemap                                                |
| Protected staged docs | Owner browser access works; all 85 stored pages match reviewed Markdown/headings, and both structured-guide IRs match exactly                     |
| Knowledge             | Owner-published `@zack/agentpm-docs@0.1.2`; exact trusted install/frozen/retrieval verification and independent review complete                   |

Frozen/current/stored edition digest:

```text
b0992a2103aa0afb1071dc356aeef5120741bf6f69f129083550e97e1585be3e
```

The stored digest matches the current compiler and the published Knowledge source
provenance. No public docs promotion, Registry upload or new Knowledge generation
was performed during this pass. Source and published-artifact identity remain
separate from the local branch names in the workspace receipt.

Receipts in the private Registry repo:

- `operations/assets/m17f/published-distributions.json`
- `operations/assets/m17f/precutover-workspace-sources.json`
- `operations/assets/m17f/deployed-preview-check.json`
- `operations/assets/m17f/released-first-use.json`
- `operations/assets/m17f/released-integrations.json`

## Actual released first-use journeys

These runs use the unchanged complete compiled Try/Template instructions and
authored Build example, the official downloaded CLI, Python 3.11 and the exact
published dependency versions. Existing model credentials were read in memory;
only the supplied sample notes were used. There were no GitHub/Slack actions.

| Journey  | Actual result                                                                                                            | Execution evidence                                                                                      |
| -------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| Try      | `handed_off`; report identifies `@zack/devwork-copilot@0.1.12`; useful issue/refresh/regression-test summary             | Luna with reasoning disabled; two model calls, one Tool call, 6,134 ms; 6,914 input / 147 output tokens |
| Build    | `handed_off`; report identifies owned `my-note-assistant@0.1.0`; useful supplied-note outcome                            | Luna with reasoning disabled; two model calls, one Tool call, 5,551 ms; 2,848 input / 144 output tokens |
| Template | `cli-automation-worker@0.1.2` generated a project; lint/tests and actual daily-brief script pass; useful 618-byte output | Python Tool environments were provisioned by `agentpm new`; no second install was performed             |

The token counts are Harness-reported usage, not a measured total bill including
the model calls inside Tools. Exact output and Tool choice remain model-dependent.
Previous model/candidate captures are preserved, not relabeled as these runs.

The current first-use and status version floors match the released versions.
The public status page shows CLI 0.1.49 and both SDKs 0.1.19. SDK publication
dates are December 23 UTC, still December 22 in America/Denver.

## Integration, negatives and packaging

- Both published SDKs host an actual deterministic Harness Run over the installed
  `react-loop@0.1.0`, with `reason`, `act`, `reflect`, three model callbacks,
  explicit approval, reports/events and clean shutdown. Both end normally and
  report the actual local Agent identity; no external model is used.
- Both SDKs inspect actual installed `research-console@0.1.4` without executing
  it. Its absent Loop is represented correctly. Actual Harness preflight reports
  `agent_missing_loop`, independently of APDS definition validity.
- Missing model credential and missing lock fail with their expected diagnostics.
  A changed authored Tool request fails frozen replay without rewriting the lock;
  the original authored manifest is restored afterward.
- Actual `publish --dry-run` and `package --machine` prepare the Build artifact
  and portable descriptor without upload. The native publication example really
  compiles its C helper, passes strict lint, and packages as ARM macOS with the
  downloaded CLI.
- The prepared native example's APDS-declared 0.1.1 manifest is present on public
  Examples `main` and byte-matches local source. No native example publication
  was performed, and historical 0.1.0 remains unchanged.

The first additional no-Loop probe was made before a lock existed and correctly
returned `missing_lock`; it is retained as that negative, not mislabeled as a
no-Loop result. The separate installed Research graph verifies the Loop case.

## Source and deployed checks

| Check                                          | Actual result                                                                                                               |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| API docs/reference/contracts                   | 92 tests and 234 subtests pass; no skips                                                                                    |
| CLI parser/reference guards                    | Six focused tests pass                                                                                                      |
| Web docs SSR/Markdown/guide parity and sitemap | 74 tests pass                                                                                                               |
| Anonymous compiled package pins/ranges         | 46 unique requests resolve; the stale duplicate Harness Template pin was already corrected before Knowledge freeze          |
| Production HTTP/SSR routes                     | 66 pages return 200, including all 58 historical sidebar pages                                                              |
| Production sitemap                             | Pages sitemap succeeds; 58 docs URLs; no v0.2/preview URLs before promotion                                                 |
| Protected stored edition                       | 85 page Markdown bodies and heading indexes match; both compiled guide IRs match; private guide search succeeds             |
| Preview headers and cache isolation            | `no-store`, `noindex, nofollow`, `Vary: Authorization`; all six anonymous probes still return 404 after authenticated reads |
| Version-scoped Health                          | Anonymous Agent 0.1.12 and Knowledge 0.1.2 identities correct; private/no-store response policy retained                    |
| Public latest                                  | Still v0.1 after the entire verification                                                                                    |

Initial API test collection lacked the existing CI fixture-only Registry key;
rerunning with the documented release-contract test setting passed. No production
signing key was used. These setup notes are not hidden product failures.

Additional Registry receipts:
`precutover-source-checks.json`, `deployed-before-promotion.json`,
`released-health-smoke.json`, `native-example-source-confirmed.json`.

Existing catalog evidence is intentionally versioned. References to the released
0.1.48 Template provisioning workaround are explicitly scoped to that older
version and already require 0.1.49+ for the active flow. Current released
generation proves no follow-up install is needed. Historical provider/backend
fixtures and container baselines remain historical; no live backend or newer
container execution is invented. Three Examples root README `/docs/latest`
links must be checked after promotion: Examples, Python dependencies and release
integrity. No frozen corpus or published README was edited for this receipt.

## Final v0.2 size comparison

All 85 original compiled Markdown hashes match the M17F baseline. Both complete
JSON-guide exports count; aliases, v0.1, private reports and duplicate fixtures do
not. Current compiled bytes match the published Knowledge edition.

| Measure                 | Start of M17F | Current frozen release |            Change |
| ----------------------- | ------------: | ---------------------: | ----------------: |
| Prose words             |        92,829 |                 93,238 |    +409 / +0.441% |
| Code-example lines      |         7,456 |                  7,582 |    +126 / +1.690% |
| Compiled Markdown bytes |     1,305,545 |              1,322,888 | +17,343 / +1.328% |

Registry receipt: `operations/assets/m17f/docs-size-final.json`. Style alone
removed 154 prose words; the final totals also include the approved factual and
model/example updates.

## Hosted ARM macOS runner

The post-merge Python SDK [main run](https://github.com/agentpm-dev/sdk-python/actions/runs/51198214178)
has four successful jobs (Ubuntu 3.11/3.12, Windows 3.11, Intel macOS 3.11).
`macos-latest`/3.11 ended cancelled with no runner assigned and zero steps;
the overall main run is marked failed. The cancellation actor is unconfirmed.
GitHub's status page reported Actions operational; the exact capacity/provisioning
cause is unconfirmed. This is not an observed Python/test failure.

The main merge has zero file changes from reviewed source `90048c3c`, whose
[PR CI passed](https://github.com/agentpm-dev/sdk-python/actions/runs/51172987362).
Current native ARM release smoke/SDK hosting passed locally. Neither fact is
misreported as a pass for the unexecuted main job. Contact GitHub Support with
the run/job URL for repeated allocation failures;
no workflow label, rerun or cancellation was changed by the builder.

Receipt: `operations/assets/m17f/python-hosted-runner-pending.json`.

## Promotion and remaining acceptance

The owner/Claude content and Knowledge reviews are recorded separately from
approval of the exact production promotion. No promotion is inferred from the
Registry/web deployments or this verification.

After explicit owner release approval, the named operator can use the Registry
Render shell with the existing environment:

```bash
DOCS_INGEST_ON_STARTUP=0 flask --app run.py docs promote v0.2 \
  --approved-digest b0992a2103aa0afb1071dc356aeef5120741bf6f69f129083550e97e1585be3e \
  --approved-by Zack \
  --rollback-target v0.1
```

Keep the publication result/audit and the recorded previous v0.1 digest for the
guarded rollback documented in Registry `operations/docs-platform.md`. A digest,
snapshot integrity or previous-latest mismatch must stop publication; do not
silently reconcile/promote different source. Protected preview is configuration,
not publication.

Remaining:

1. Complete or explicitly disposition the unexecuted hosted ARM job and
   record final release evidence/owner promotion approval.
2. Perform the guarded promotion, preserving the previous edition and audit.
3. Verify public latest/v0.2 canonical pages, historical v0.1, migration routes
   and fragments, search/version selector, sitemap/robots, the three Examples
   links and relevant responsive/keyboard/account-state behavior after cutover.
4. Record final owner/independent release acceptance and close the acceptance map.

Native-device/VoiceOver, authenticated OAuth and unrelated source suites are not
newly claimed from HTTP or component tests. Their accepted earlier evidence is
linked in the matrix; new public-v0.2 smoke remains after cutover. Unfamiliar-user
walkthroughs remain owner-scheduled/nonblocking, with zero sessions recorded.

## Explicit owner cutover approval

December 22 local / December 23 UTC: the owner explicitly approves cutover of
the exact verified v0.2 digest above, with v0.1 as the expected existing latest
and retained rollback target. Registry
`operations/assets/m17f/docs-promotion-approval.json` records the instruction.

The builder has no connected production Render shell or installed Render CLI.
Run the guarded command above in the Registry service’s production Render Shell
and retain its JSON result, including previous-edition/digest and audit details.
No production mutation has been attempted by the builder. Public verification
starts after execution is confirmed; final Stage 2 signoff remains open.
