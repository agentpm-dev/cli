# M10B builder handoff

**2026-11-28 local / 2026-11-29 UTC — builder checks pass.** The owner confirmed final visual
acceptance. The user confirmed Claude review passed with no findings. The user confirmed all hosted CI passed. **M10B is complete.**
This does not claim Release Band 3 deployment or release completion.

## Delivered scope and design decisions

[D12/D17 decision](m10b-design-decision.md): retain all eight stable `/security`
routes and the accepted M10A frame, specialized tabs, identity metrics and actions.
One shared release-evidence view implements the approved Agent Health layout and
Tool Health implementation notes in `assets/mocks/chatpgt-updates/`, plus handoff
§§3.3/6/7. Production typography and existing tokens remain authoritative.

Definition, Integrity & provenance, Scanning, Artifacts and Metadata are separate.
Every kind uses the Agent reference's exact three scope captions. Native details
start collapsed, with independent help and actual per-scope findings. Known
violations outrank incomplete context; passed scopes do not get empty findings.
The introduction preserves the mock's emphasis, release-only scope and readable
Retrieved line. Retrieval does not imply re-evaluation.

The selected definition authorizes visibility before optional Health/Security
reads. Responses must match its package, kind, version, version row and name.
Security retains public proofs and license inspection; its raw JSONB APDS report
never supplies a conformance claim. The shared validated projection now includes
only normative rule IDs and counts, withholding free-text diagnostics/paths that
could disclose private dependencies or host details. Health and Security use the
same projection. No stored release is rewritten or retrospectively certified.

### Final sidebar mapping — owner refinement

| Kind                                               | Health sidebar                                                                                       | Why                                                                                                |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Agent Package                                      | Unevaluated Harness/local readiness; exact-version local preflight; Verify it yourself               | Registry does not run Harness. Commands are instructions, never completed local checks.            |
| Python Tool with recorded resolution check         | Dependency metadata check; exact-version link to Overview's resolved environment; Verify it yourself | Reports metadata consistency only. Pins, counts and hashes are not duplicated.                     |
| Node Tool / Tool without recorded resolution check | Verify it yourself only                                                                              | Targets and per-artifact checks remain in the main evidence column. No empty provisioning panel.   |
| Skill                                              | Verify it yourself only                                                                              | Resources, Tools and compatibility hints stay in Overview; scope checks stay in Definition.        |
| Knowledge                                          | Verify it yourself only                                                                              | Mode/corpus declarations are not retrieval-service health or semantic quality.                     |
| Memory Blueprint                                   | Verify it yourself only                                                                              | Contract-index presence and inventory counts are not runtime enforcement.                          |
| Instruction Profile                                | Verify it yourself only                                                                              | Authored guidance is not behavioral compliance evidence.                                           |
| Loop                                               | Verify it yourself only                                                                              | APDS scopes already carry graph checks; no execution/approval claim.                               |
| Template                                           | Verify it yourself limitation and documentation                                                      | `install` rejects Templates; `new` has no strict signature/attestation flags. No invented command. |

Tool target support is also confined to Tool metadata, and empty metadata JSON
objects are omitted. Current package-dependency inspection appears only for
Agent/Skill/Template with actual dependency metadata or incomplete inspection;
empty lookups and non-dependency kinds do not inherit a generic advisory row.

The owner explicitly preferred a sparse sidebar over duplicated Overview facts
or repeated APDS rows. This supersedes the initial broader kind-context mapping.
The Python link opens/focuses the actual Overview disclosure through the existing
package-frame hash handling; ordinary Overview loads keep it collapsed.

### Supported evidence audit

| Field/check                                      | Actual authority and treatment                                                                                                                         |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| APDS conformance                                 | Existing stored report and shared consistency validator. Unsupported/inferred/unavailable does not pass.                                               |
| Signature / Registry attestation                 | Existing Stage 1 verifiers and exact subject binding. Every verified label names check **and Registry observer**. Missing/expired trust stays unknown. |
| Artifact integrity                               | Actual expected digest/target/size/format per artifact. Displaying a digest does not assert downloaded bytes were independently checked.               |
| Malware scan                                     | Existing per-artifact scanner records. Clean aggregate requires full expected coverage and no known target threat.                                     |
| Python resolution                                | Existing Registry metadata-consistency check; no new dependency scanner, installer or verifier.                                                        |
| License / publication / withdrawal               | Recorded selected-version metadata, not legal assurance or formal deprecation assessment.                                                              |
| Vulnerabilities / SBOM / deprecation checks      | No producer exists. Omitted from UI instead of permanent empty rows; API placeholders remain compatible.                                               |
| Observation / evaluation / verification / expiry | Distinct actual recorded times. Null times are omitted. Older offsetless timestamps explicitly retain unknown timezone.                                |
| Local readiness / Harness                        | Actual local CLI capability, not a Registry result. Agent guidance remains explicitly unevaluated.                                                     |

Complete public signatures, signing-key/revocation context, signed statements,
attestations, full hashes and license records remain inspectable. Existing signed
proof bytes are preserved inside their established disclosure, not promoted into
public Health summary identity metadata. Private scan notes are excluded from
fallback artifact displays. Unsafe report URLs and duplicate signals are not
arbitrarily selected.

## Executed verification

[Summary](assets/m10b/summary.json), [source checksums](assets/m10b/source-checksums.json)
and individual logs identify this builder snapshot.

From `agentpm-web`:

- `pnpm test`: **794 tests / 104 files passed** ([log](assets/m10b/web-tests.log)).
- `pnpm typecheck`: exit 0; `pnpm lint`: exit 0, six existing warnings.
- `pnpm build`: exit 0 in the established isolated source copy with the same
  dependencies/configuration, avoiding concurrent writes to the owner's Next
  dev directory. Native font fetching was authorized; no gate was disabled.
- Repo Prettier check on every changed/new production/test JS/TS/TSX/JSON: pass.
  MDX, decision/handoff and new evidence helper sources are formatted separately.
- `git diff --check`: clean across the three changed repositories.

From `agentpm-api`:

```sh
REGISTRY_PRIVATE_KEY_B64=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= .venv/bin/python -m pytest tests/test_package_health.py tests/test_package_health_security.py tests/test_tools_helpers.py tests/test_python_resolution.py tests/test_docs_content.py -q
.venv/bin/python scripts/check_apds.py
```

**163 tests / 199 subtests**, plus **129 canonical Python APDS cases**, pass.
The key above is the public synthetic test fixture, never a production key.
`pre-commit` is unavailable locally. Equivalent scoped checks used its cached
native environments on both changed Python files: Black 23.9.1, isort Black
profile, flake8 120 columns, scoped mypy (`--follow-imports=silent
--ignore-missing-imports`), pylint with repo rcfile, bandit skipping test asserts,
pyupgrade `--py39-plus`, whitespace/EOF/conflict hooks. All exit 0; logs retained.

The API tests exercise actual aggregation/service/DTO and crypto logic over
synthetic stored rows. `src/test-fixtures/m10b/registry-health.json` was emitted by
the actual aggregator for all eight `HealthFixture` kinds using canonical valid
manifests, fixture scan rows, fixed `NOW` and a valid test UUID. The web parses
those exact JSON responses through its production schema. These stored-report
fixtures do not claim a scanner actually ran or packaged checks were executed.
Real signature/key-set verification and expiry negatives are exercised separately
by the existing API Health tests; richer UI proof records are synthetic fixtures.

### Browser evidence and replay

[Report](assets/m10b/browser/report.json): **44 scenarios passed**, all eight
kinds at 1440/768/390/320px plus mixed/legacy/partial/failed/expired/unavailable/
empty/unknown/dense/long states, selected-version replacement and the Python
Overview link. Checks include keyboard disclosures, initial collapsed state,
exact full verification-command/hash clipboard values, narrow layout/scrolling,
sparse sidebars, unsupported global check omission and opening/focusing the
Overview resolution disclosure. Screenshots are alongside the report.

These are actual production routes/layouts/components/CSS with explicit synthetic
fetch/auth/router/RSC adapters. They are not live private authorization, Next
hydration, scanner, Runner, model, install or independent local verification.
M10A's unchanged shell/readability/action/identity regressions run in the full
suite; stars/install identity is not redefined by these version-bound bodies.

To replay on this workspace with local Chrome and installed web dependencies:

1. Copy the files in `assets/m10b/preview/` to `/private/tmp/m10b-preview/`.
2. From `agentpm-web`, run `node /private/tmp/m10b-preview/server.mjs` (port 3039).
3. In another terminal from the same repo, run
   `node /private/tmp/m10b-preview/browser.mjs /private/tmp/m10b-review http://127.0.0.1:3039`.

The browser uses an isolated profile and blocks requests other than GET/HEAD.
No production mutations or paid services are involved.

## Acceptance mapping and remaining gates

| Requirement                       | Builder evidence                                                                                                                                                    |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S2-AC-10; D12/D17; T-HEALTH-01–03 | Shared exact-version UI; conditional sidebars; supported-producer audit; status, coverage, trust/observer and absence negatives.                                    |
| S2-AC-12                          | Explicit declaration versus safe scoped conformance; unsupported/inferred qualification; separate APDS reference. Existing manifest/standard Source links retained. |
| T-HEALTH-04                       | Exact selected-response identity checks, version-replacement tests/browser case; unchanged identity/stars regressions.                                              |
| T-HEALTH-05                       | Root authorization before optional reads; wrong-subject evidence suppression; API private-graph tests; rule-only findings and scan-note exclusion.                  |
| T-DETAIL-05                       | Eight retained routes/frame/specialized tabs/actions; full web suite and preserved proof/license inspection.                                                        |

Read-only owner-local observations explain two legitimate Unknown states:

- The selected older Tool report lacked its publication-policy marker despite
  conformant scope strings. It remains unknown, now with the specific
  `validation_policy_unrecorded` explanation. Other inconsistent shapes retain
  `validation_report_inconsistent`; no validation gate was weakened.
- The local `/v1/registry/signing-keys` endpoint returned HTTP 503 with
  `registry_keyset_unavailable`. Local attestation verification is unavailable.
  This alone does not prove an invalid attestation, an expired production key set,
  or a web rendering bug. The server's existing warning provides the exact local
  bootstrap/file/origin/inventory cause. No local secret configuration was changed.

Remaining M10B gates: **none**. The user confirmed Claude review passed with no findings and all hosted CI passed. The owner
confirmed final visual acceptance after the divider and introduction refinements. Live private access and successful local strict install
were not rerun here. No schema/migration, CLI/SDK, stored-data backfill, publication,
key renewal, release or deployment is included. No later milestone was started.

## Owner visual follow-up: scan detail alignment

The scan-facts grid used an 8px horizontal gap while evidence metadata used 24px,
shifting the second column. Both now use the same gap; no evidence/status behavior
changed. Scoped Health tests pass **80/80**, formatter and file ESLint exit 0.
The [focused browser report](assets/m10b/scan-alignment/report.json) measures
Observer, Evaluated, Result and Finished at exactly the same x coordinate on
1440px desktop (540.5px) and the stacked 390px layout (29px); screenshots accompany
it. The prior full suite/type/build results above remain the baseline; this tiny
CSS-only follow-up was verified with the focused checks instead of rebuilding the
entire application. Existing Tailwind utilities are used. Replay using
`node /private/tmp/m10b-preview/scan-alignment.mjs /private/tmp/m10b-scan-review http://127.0.0.1:3039`
after starting the documented preview server with the updated helper files.

Timestamp clarification: `observed_at` is assigned from the current Registry
response-assembly time, not stored as a publication/scan event. Publication,
underlying evaluation, scan completion and successful cryptographic verification
have their separate fields. An old release may therefore have today's observation
time without a new publication or scan. The `legacy` artifact target denotes the
original single-archive stored release format, not merely an age threshold.

## Owner follow-up: neutral single-archive labels

A newly published Instruction Profile used the current single-archive publication
path, which still produces null `release_format` and no child artifact records.
The initial UI exposed the transport target `legacy`, suggesting the supported
Profile was outdated. The owner approved **Single archive** for original-format
non-Python Tools and all other kinds, and **Legacy archive** only for Python
Tools still using that format. Recorded new-format target names remain intact.
Archive headings, integrity/scan rows and accessible copy labels agree; stored
digests and scan results are unchanged. The fallback stored-digest caption is also
neutral. This does not alter APDS `legacy_inferred` or rewrite Registry data.

Scoped Health tests pass **90/90**, including all eight kinds plus Node and
unknown-runtime Tool cases; typecheck, scoped ESLint and Prettier pass. Feature-local
docs pass **5 tests / 184 subtests**. The earlier full-suite/build logs are baseline
runs; these label-only changes have the scoped follow-up logs in `assets/m10b/`.

## Owner follow-up: one release-scan disclosure

Progress, result, coverage and scan times now live inside **Recorded malware scan**
with its source/evidence metadata. The previous always-visible second facts grid
was the same scan, not a second check. Individual per-artifact scan rows remain
in Artifacts. A disclosure interaction test confirms the verdict remains visible
while facts are hidden, and source/facts open and close together. Scoped Health
suite: **91 passed**; typecheck, scoped ESLint/formatter and docs (5 tests / 184
subtests) pass. This is a presentation-only follow-up to the retained full-suite
and build baseline; no evidence producer/status/coverage semantics changed.

## Owner follow-up: scan spacing after disclosure grouping

The metadata and scan-facts grids now share the same 8px vertical rhythm. Coverage
occupies a full desktop row so Started/Finished remain a date pair, aligned with
the left/right evidence columns. Mobile stays stacked. Existing 91 Health tests,
typecheck, scoped ESLint and formatting pass; no status or source data changes.

Unlike the earlier synthetic browser matrix, the [focused spacing check](assets/m10b/scan-spacing/report.json)
reads the actual local public Profile route at 1440/390px with GET/HEAD only. It
measures the metadata-to-facts gap at 8px, Started aligned with Progress and
Finished aligned with Observer, plus no page overflow. Screenshots accompany the
report. This verifies local rendering, not private access, a new scan or a Runner.
The isolated Chrome check can be replayed against the local app using
`node /private/tmp/m10b-preview/scan-spacing.mjs /private/tmp/m10b-spacing-review http://127.0.0.1:3000`.
The previous full-suite/build runs remain the baseline for these small layout
follow-ups; they were not rerun solely for this spacing adjustment.

## Owner screenshot clarification: collapsed scan divider

The screenshot referred to the divider between Scanning and Artifacts, rather
than spacing inside the expanded record. Removed the direct scan row's redundant
12px bottom padding; the shared 28px section gap remains. The [live local check](assets/m10b/scan-divider/report.json)
measures 28px from the closed scan summary to the Artifacts divider at both
1440/390px. Screenshots, formatter and scoped ESLint logs are retained. No new
behavior/data change or broad regression rerun is claimed for this CSS adjustment.

## Final owner polish: divider ownership and introduction weight

Replaced individual evidence-row bottom borders with explicit sibling-group
separators. The artifact list has no closing border and its last entry has no
extra trailing padding; Metadata owns the one section boundary below it. Internal
row dividers are lighter and appear only between peers. Scanning and sidebar
verification guidance do not add a second line after a boxed panel. This replaces
the earlier local scan-padding workaround with one consistent rule.

At the owner's request, the introduction now emphasizes **only the selected
version**. Other phrases remain regular weight. The replay assertion was updated
to reflect this explicit owner change rather than requiring the original mock's
multi-phrase emphasis.

Scoped Health tests: **91 passed**; typecheck, scoped ESLint and Prettier pass.
The [live local browser report](assets/m10b/divider-system/report.json) covers
closed/expanded artifact rows at 1440/390px: no trailing artifact/list/row borders,
one Metadata top boundary, no horizontal overflow, introductory paragraph weight
400, version weight 600 and no other inline emphasis. Screenshots and replay helper
are retained. Existing full-suite/build logs remain the disclosed baseline; no
new status, data, scan or verification claim is introduced by these visual changes.

## Final accepted-visual builder snapshot

After the owner confirmed visual acceptance, the full current web suite was
rerun: **794 tests / 104 files pass**. Current typecheck, full lint (six existing
warnings), changed-source Prettier check and the native isolated production build
all exit 0. Main logs, summary and source checksums have been refreshed. These
results supersede the historical baseline qualifications in the visual follow-up
notes above; no final production/test input is left covered only by an older run.
The user confirmed Claude review passed with no findings. The user confirmed all hosted CI passed. M10B is complete.

## Independent review accepted

The user confirmed Claude review passed with no findings after final visual
acceptance and the fresh 794-test/type/lint/format/build snapshot. No implementation
or test changes were required. The user subsequently confirmed all hosted CI passed, closing the final M10B gate. No release/deployment is authorized or claimed.

## Completion

The user confirmed all CI passed after final visual acceptance and independent
Claude review with no findings. Builder verification, owner acceptance, review
and hosted CI are satisfied; **M10B is complete**. CI status is operator-reported,
not independently fetched. No code or tests changed for this status update.
Release Band 3 release/deployment work remains separate and was not started.
