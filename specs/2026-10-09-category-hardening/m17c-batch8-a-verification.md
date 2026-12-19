# M17C Batch 8, Checkpoint A verification

Builder checks completed 19 December 2026. Owner visual/editorial approval passed
on 19 December 2026; Checkpoint B was authorized. CLI PR #148 and Registry PR #157 are
checked out on `docs/m17c-batch8-security`; web stays on its existing feature
branch. The prior Batch 7 closeout notes are preserved, with backup stashes.
No commit, push, publication, production policy change or edition promotion.

Preview: <http://localhost:3000/docs-preview/v0.2/security>. The four A pages are
Security & Trust, Package Health, Signing and verification, and Malware scanning.
v0.2 remains staged and protected; public latest remains v0.1.

## Exact public evidence and consumer result

The anonymous public Health API and actual public website were checked for
`@zack/devwork-copilot@0.1.11`, package
`3199cd1c-dfe1-4f08-92a9-fdebef838c86`. The dated snapshot shows passing recorded
standalone/packaged/resolved APDS checks, one Registry-verified author signature,
verified Registry attestation and complete clean scan coverage of one archive.
The scan finished on 10 December; the observation is from 19 December. Its
displayed archive digest is declared evidence, not a fresh archive download.

Released CLI **0.1.48** successfully ran the exact documented command in a new
temporary workspace:

```bash
agentpm install @zack/devwork-copilot@0.1.11 --require-signature --require-attestation
```

The generated v4 lock records the root's same expected digest and exact selected
dependencies. No model or Agent execution occurred. This normal consumer install
may record ordinary Registry installation accounting; it does not publish or
change the package, signing policy or namespace. No claim of an anonymous CLI
session is inferred from the separate anonymous public metadata/UI observations.

`@zack/json-transform@0.1.2` was also read through Health. It is a new-format
Python release with one `any` artifact, verified logical release binding and
complete scan coverage. The guide does not misrepresent it as a live multi-target
release. Existing real-database two/four-target fixtures establish multi-artifact
signing, independent scan progress/result and whole-release withdrawal behavior.

## Reproducible incomplete evidence

The new Registry regression publishes an unsigned Instruction Profile through
actual packaged APDS validation and legacy finalization into an isolated local
PostgreSQL schema and in-memory artifact store. Signing is optional. It observes:

| Signal               | Actual fixture result                                     |
| -------------------- | --------------------------------------------------------- |
| Publication          | Accepted                                                  |
| APDS conformance     | Passed                                                    |
| Author signature     | Not evaluated, `signature_absent`                         |
| Registry attestation | Verified against the isolated authenticated key inventory |
| Malware scan         | Incomplete, queued; no real scanner was executed          |

The public verification material emitted by that publication is replayed through
released CLI 0.1.48 and a loopback-only install fixture. With
`--require-signature`, the CLI returns
`at least one valid trusted author signature is required`. No artifact download,
install finalization, lockfile or installed package directory occurs. The fixture
server uses an explicitly fake token; no real credentials or production requests.

The user-facing example clearly identifies itself as isolated. It does not offer
the fixture as a publicly installable package or invent a clean scan. Reproduce
using the existing disposable local test database:

```bash
AGENTPM_M13A_TEST_DATABASE_URL=postgresql+psycopg://postgres:postgres@127.0.0.1:5433/agentpm_m13a \
REGISTRY_PRIVATE_KEY_B64=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= \
AGENTPM_DOCS_SECURITY_RECEIPTS=/absolute/path/to/cli/specs/2026-10-09-category-hardening/assets/m17c-batch8-a \
.venv/bin/python -m pytest -q tests/test_security_docs.py
```

That command runs from Registry; its all-zero environment key is test-only. Then
run the receipt replay from CLI:

```bash
python3 specs/2026-10-09-category-hardening/assets/m17c-batch8-a/replay_unsigned_install.py /absolute/path/to/agentpm
```

## Signing, scans and practical boundaries

The new CLI regression exercises actual encrypted key generation, local listing
and public export using the established isolated fixture environment. The
exported public identity matches the generated key; no real user key is touched.
Existing CLI fixtures verify headless encrypted-key signing for new-format and
single-archive releases, actionable failure and no unsigned fallback. Registry
tests verify optional/off/required modes, registration/authorization, inactive or
unregistered keys, invalid statements, required attestation, transactional
publication and retained historical signatures after ordinary revocation.

Rust provenance tests verify missing/invalid evidence, namespace-required signing,
exact identity/digest/manifest/inventory binding, authenticated origin/root/key
history and expiry, verified cache behavior and historical statement formats.
One existing opt-in historical proof-replay test is ignored because its separate
exported backfill artifact is not supplied; the active tests still cover original
v1/v2 author and Registry verification. No cryptographic algorithm is changed.

Scan and benign archive fixtures cover complete clean versus partial/missing,
queued/running/failed, suspicious/infected precedence, infected logical-release
yank, timeout, per-target coverage, invalid archive structure and safe paths.
No malware is uploaded and no GuardDuty service is invoked. Private-graph
withholding, old policy markers, timestamps, unknown trust context and expired
evidence are checked by the existing Health suite.

The released CLI help and existing rejection fixture confirm `install` rejects
Templates; `new` lacks both strict flags. The guide makes this exception explicit.
APDS validity, current metadata resolution, downloaded bytes and Harness readiness
remain distinct. The overview connects approval settings to their actual limit:
permission to act does not isolate Tool code from the host environment.

## Source, browser and text preservation

Owner-requested kind badges reuse the existing shared renderer. Runtime agent
references are lowercase; published Agent Package references retain their label.
All eight trust-boundary links target relevant authored sections. The existing
old-link compatibility disclosure is unchanged, as requested.

Compilation is deterministic. All 58 archived v0.1 source files retain their
committed bytes, the ledger retains exactly those 58 rows, and all 59 historical
routes/715 fragments resolve to actual headings. The 25 substantive source
sections relevant to A have exact text/hashes and practical-versus-Reference
dispositions. Full old API schemas, reason codes, statement versions, keyset/JCS
details and precise archive/scanner limits remain explicitly assigned to Batch 9.
A valid redirect is not a claim that those Reference articles are complete.

All four A pages have equivalent compiler-owned Markdown exports. Existing SSR
tests render all 85 staged routes with the Registry's exact heading index. The
browser audit covers Chromium, WebKit and Firefox at 1440/768/390/320 pixels,
JavaScript on/off: **24 combinations, 96 page visits**, with table/keyboard,
overflow and Chromium automated accessibility checks. It uses actual product SSR
and shared components on an isolated server, not simulated Clerk authorization.
Anonymous live Health page inspection is separately captured at 1440 and 390 px.
No owner assistive-technology or real-device acceptance is inferred.

## Checks and receipts

- Registry trust suites: **240 passed**.
- Registry docs/publication/signer suites: **164 tests / 632 subtests passed**;
  existing SQLAlchemy legacy-query warnings remain.
- Rust selected suites: **23 executed checks passed**, one existing opt-in
  historical proof-replay case ignored. This is not a full workspace test claim.
- Web SSR/compiler: **42 passed**; typecheck passes.
- Configured Python Black/isort/Flake8/Pylint/mypy/Bandit/pyupgrade equivalents,
  Rust formatting and workspace Clippy pass. No CLI behavior or schema changes.
- Final one-word editorial correction has its own narrow SSR/compiler repeat;
  the earlier complete browser matrix is scoped to the same layout and behavior.

Evidence in [assets/m17c-batch8-a](assets/m17c-batch8-a/):

- [Compiler/source audit](assets/m17c-batch8-a/compiler-audit.json),
  [historical retention](assets/m17c-batch8-a/historical-retention.json),
  [section links](assets/m17c-batch8-a/links.json),
  [source revisions](assets/m17c-batch8-a/source-revisions.json).
- [Public Agent Health](assets/m17c-batch8-a/devwork-copilot-health.json),
  [public Python Health](assets/m17c-batch8-a/json-transform-health.json),
  [public UI](assets/m17c-batch8-a/public-ui.json),
  [strict install](assets/m17c-batch8-a/strict-install.json),
  [generated lock](assets/m17c-batch8-a/strict-agent.lock).
- [Actual unsigned publication](assets/m17c-batch8-a/unsigned-publication.json),
  [released CLI rejection](assets/m17c-batch8-a/unsigned-strict-install.json).
- [Browser results](assets/m17c-batch8-a/browser-results.json), desktop/mobile
  screenshots, test logs and [Python quality](assets/m17c-batch8-a/python-quality.json).

Owner Checkpoint A acceptance remains open. Namespaces, PATs and Telemetry remain
unchanged B drafts; B and full-batch owner/Claude/hosted CI gates are not claimed.
Reference Batch 9 and M17D/E/F remain separate. Public docs are not promoted.

## Owner Checkpoint A acceptance — 2026-12-19

The owner approved Checkpoint A and authorized B after the recorded key-handling, authentication, publication immutability, link and terminology refinements. Full-batch Claude review and hosted CI remain pending.
