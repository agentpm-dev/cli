# M17C Batch 8 — Checkpoint B verification

Date: 2026-12-19. Owner visual/editorial acceptance passed for both A and B.
Independent full-batch Claude review passed with no findings, owner-confirmed
on 2026-12-19. All hosted CI passed, owner-confirmed on 2026-12-19.

## Delivered content

- Namespaces and access: source-checked roles, signer controls, visibility,
  private metadata and entitlement boundaries. Reserved-handle prose was removed
  at owner request; precise constraints remain assigned to Reference. The Explore
  section uses the product page name, with historical fragment mappings updated.
- Personal Access Tokens: actual profile creation, one-time reveal, copy and
  revocation; device/paste login and effective identity. Credential precedence is
  explicit command token, environment token, then saved login where supported.
  Legacy `tools:publish` is qualified as Tool-only compatibility.
- Telemetry and privacy: browser, Registry, CLI and feedback surfaces remain
  distinct. CLI opt-out, OS paths, bounded properties, per-Run behavior and
  already-queued delivery suppression are checked against implementation.
- Owner-requested Home addition: Python SDK API mirrors the Node SDK API entry
  through the existing manifest-driven reference list, including Markdown export.

## Verification evidence

[Machine-readable summary](assets/m17c-batch8-b/verification-summary.json),
[source register](assets/m17c-batch8-b/source-register.json) and
[contract details](assets/m17c-batch8-b/verified-contract-details.json) retain
the checked implementation and boundaries. Test logs and screenshots are in
[the evidence directory](assets/m17c-batch8-b/).

| Surface        | Completed checks                                                                                                                              |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Registry       | 415 distinct tests, 735 subtests across access/authentication, analytics, billing, publication, identity, discovery/sitemap and docs suites   |
| Web            | 105 targeted tests, including actual PAT components with mocked service boundaries; typecheck and modified-test ESLint                        |
| CLI            | 26 selected tests: 12 telemetry unit/runtime, 6 telemetry integration, 8 messaging/authentication; formatting and workspace/all-target Clippy |
| Python quality | Configured hook equivalents passed for the new test module                                                                                    |
| Browser        | Seven security pages, three engines, four widths, JavaScript enabled/disabled: 24 combinations and 168 visits                                 |

New tests cover temporary-database PAT issuance/revocation and device flow,
28 entitlement combinations, profile scope/reveal/copy/revoke, actual CLI
credential precedence/stdin/no-write/device mode and queued-event opt-out.
Browser shell-toggle checks read authored options rather than assuming every
example sets a model credential.

After the Home link addition, the docs compiler suite passed again (27 tests,
111 subtests), and docs SSR/platform tests passed again (42 tests). The native
fixture export and local staged reconciliation completed successfully.

## Retention and scope

The compiler audit verifies all four approved A sources and 58 historical
sources remain unchanged, 59 historical routes and 715 fragments resolve,
and 52 predecessor sections have explicit dispositions. Current edition revision
is `m17c-batch8-security-004`; public latest remains v0.1 and v0.2 stays protected
and staged. The Home entry does not author the Python Reference content, which
remains assigned to Batch 9.

No real account/token/billing changes, analytics delivery, feedback submission,
external model execution, production publication or promotion were performed.
UI service mocks do not establish live Clerk authentication acceptance. OS paths
are implementation-checked; native Windows/Linux shell execution is not claimed.

Owner checkpoint approval and independent Claude review with no findings are
recorded. All hosted CI passed, owner-confirmed on 2026-12-19. The owner will
merge the paired PRs; local branch restoration waits for merge confirmation.
Batch 9 and M17D/E/F remain outside this checkpoint.

## Merge and local restoration

The owner confirmed both PRs merged on 2026-12-19. CLI `1ddec25` and Registry
`698be58` were fast-forwarded onto local `feature/category-hardening`; web
`dd3a264` was already synchronized on that branch. All worktrees were clean
before restoration. Only local closeout notes were changed afterward; no commit,
push or edition promotion was performed.

## Post-merge Windows test follow-up

The owner reported that the key-generation/list/export regression stalled beyond
60 seconds during a native Windows CI rerun. Pinned `rpassword` 7.4.0 opens
`CONIN$`/`CONOUT$` directly; piping stdin does not prevent it from waiting on an
attached console. The test now detaches its Windows child using
`DETACHED_PROCESS`, so the existing visible-stdin fallback receives the fixture
passphrases. A 30-second deadline kills/reaps a stalled child and includes its
captured output in the failure. No product or cryptographic settings changed.
On 2026-12-19, the owner reported that this amendment appears to have fixed the
Windows hang. This records the reported Windows outcome; it does not imply a
separate all-jobs CI result.

Local verification after the amendment: all nine `ci_publishing` integration
tests pass, including the real key-generation/list/export round trip; workspace
all-target Clippy and native formatting checks pass. The first sandboxed suite
run passed the amended test but blocked two loopback-server tests; the authorized
rerun passed all nine. The owner subsequently reported the Windows hang appears
resolved after the amendment.

Microsoft documents the test’s console-detachment flag in
[Process Creation Flags](https://learn.microsoft.com/en-us/windows/win32/procthread/process-creation-flags#flags).
