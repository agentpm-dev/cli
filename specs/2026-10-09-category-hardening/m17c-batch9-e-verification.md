# M17C Batch 9 — Checkpoint E

Date: 2026-12-21. Builder integration is complete. A pilot and A/B/C/D owner
approvals are recorded; final E/full-batch owner acceptance passed on 2026-12-21.
Independent Claude review passed with no findings, owner-reported on 2026-12-21.
All hosted CI passed, owner-confirmed on 2026-12-21 after the CLI merge-conflict
resolution. CLI #149 and Registry #158 are merged, owner-confirmed on 2026-12-21.
All three locals are restored and synchronized with `feature/category-hardening`.
Public latest remains v0.1 and v0.2 stays staged. Restoration performed no
publication, promotion, commit or push.

## Changes

- Reconciled the 58-source migration register against the completed destinations.
  The original notes remain in `assets/m17c-batch9-e/ledger-before-e.md` and the
  before/after source-disposition register. All 691 historical headings retain
  source text, hashes and named current destinations. All 59 routes and 715
  fragment aliases validate. This does not substitute for Release Band 6's
  independent full-text factual-retention/newcomer audit.
- All 85 pages, including 35 references, are complete. Complete compiler exports,
  source/recipe metadata, an 851-fence inventory and 194 extracted CLI invocations
  are retained. The actual CLI parser accepts all 194; parser success does not
  claim that placeholders, signatures or excerpts are independently runnable.
  Runtime and language examples retain their separate A–D receipts.
- Restored the CLI reference row in Home's **When you need precision** list,
  alongside Manifest, Node SDK API and Python SDK API. The initial Batch 9
  Registry commit `a153456` removed it while reorganizing the sidebar. A rendered
  Home test now holds all four destinations in order.
- Audited 30 active incoming links from non-doc website surfaces. Fourteen links
  were corrected: header/footer/hero general Docs actions now use `/docs/latest`;
  eleven package-guidance links now follow `latest` rather than pinning v0.1.
  The shared navigation component preserves their existing styling and disables
  prefetching. The inventory validates current v0.1 targets and actual staged
  canonical/legacy-fragment behavior, including canonical routes taking priority.
  Normative links and historical docs source bytes are unchanged.
- Added an explicit incoming-link audit to E and a deployed cutover recheck to
  Release Band 6. Added a visible M17E pointer to its relocated release-band
  Knowledge checklist, retaining milestone IDs and the original work.
- Corrected two stale Batch 3 assertions found by the full Registry suite. One
  expected the now-complete references to be scaffolds. The other compared raw
  formatting of the seven historical schemas. It now compares all seven parsed
  shapes, explicitly accounts for the owner-approved default annotation and
  retains JSON Schema and exact legacy-anchor checks.
- Added `scripts/check_docs_package_pins.py` to the existing Registry contract
  workflow. It extracts real publisher pins from compiled MDX/JSON-guide text,
  checks public exact manifest identity, rejects yanked/missing releases and uses
  the Registry's existing semver selection for ranges. The actual CI entrypoint
  verifies all 44 pins/ranges. Nineteen unit cases cover all eight kinds,
  missing/duplicate identities, exact/ranged versions, incompatible newer
  versions, yanks, unavailable releases, identity mismatches and transport/service
  failures. No failure is counted as successful verification.

## Verification

| Check                          | Result and boundary                                                                                                                                                                                                                     |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Registry complete suite        | 1,475 passed, 952 subtests; 4 skips. This precedes the new pin-check module.                                                                                                                                                            |
| Final targeted Registry checks | 48 passed, 10 subtests; includes all 19 new pin checks, corrected Batch 3 cases, CLI-reference negatives and the separately enabled actual-CLI APDS check.                                                                              |
| Skipped Registry cases         | Three setgid-inheritance cases are unsupported on this macOS filesystem. The fourth was the optional actual-CLI APDS check, subsequently enabled and passed separately.                                                                 |
| CLI workspace                  | 1,379 passed across 22 test targets; 7 ignored cases remain explicitly excluded. Native opt-in environment receipts from D are preserved separately.                                                                                    |
| Node SDK                       | 113 passed, 8 skipped. No SDK source changes.                                                                                                                                                                                           |
| Python SDK                     | 114 passed, 8 skipped. No SDK source changes.                                                                                                                                                                                           |
| Web complete suite             | 1,287 passed, 156 files. Final source-backed docs rendering follow-up: 55 passed.                                                                                                                                                       |
| Quality/build                  | Rust formatting/Clippy, API Black/isort/flake8/Pylint/mypy/Bandit/pyupgrade, helper Black/Ruff, web formatting/typecheck/lint and isolated production build pass. Five preexisting unrelated web lint warnings remain.                  |
| Actual drift gates             | Both paired CI entrypoints pass. Disposable authored-option drift, stale parser snapshot and invalid argv each fail their actual entrypoint with the expected diagnostic. No working source was reverted or mutated for these checks.   |
| Published pins                 | All 44 compiled-doc real pin/range references pass anonymous exact-release checks; the final CI checker also verifies exact manifests and non-yanked/range selection. No installs or provider calls.                                    |
| Browser integration            | All 35 references plus Home: 432 visits, Chromium/WebKit/Firefox, 1440/390 pixels, JS on/off. Final Home/navigation follow-up: 24 visits with the same engine/viewport/JS combinations.                                                 |
| Source/exports                 | Repeated compiler digest matches; approved reference MDX, 58 historical sources and normative bytes remain unchanged. Complete text exports/search/SSR and both JSON guides are exercised by the compiler/platform/DB/rendering suites. |

Browser checks cover keyboard controls, manifest selection/deep links, disclosures,
table focus/horizontal access, language selection/copy and no-JS content. Existing
component-level axe checks run where supported. These are not a new manual
VoiceOver or physical-device acceptance result. Prior A–D 320/768-pixel receipts
are retained for their exact revisions; the E matrix above is explicitly two
viewports.

The production build uses a separate temporary checkout so it does not disturb
the active preview. Build lint required replacing updated internal anchors with
the shared navigation component; import ordering was corrected before the final
successful build. Earlier failing logs are not reported as passing verification.

## Review surfaces and evidence

- [Home preview](http://localhost:3000/docs-preview/v0.2)
- [CLI index preview](http://localhost:3000/docs-preview/v0.2/reference/cli)
- [Incoming website links](assets/m17c-batch9-e/incoming-website-links.json)
- [Source dispositions](assets/m17c-batch9-e/source-dispositions.json)
- [Historical source sections](assets/m17c-batch9-e/historical-sections.json)
- [Compiler audit](assets/m17c-batch9-e/compiler-audit.json)
- [CI negative receipts](assets/m17c-batch9-e/drift-gate-receipts.json)
- [CI public-pin receipts](assets/m17c-batch9-e/ci-public-pin-receipts.json)
- [Summary and logs](assets/m17c-batch9-e/verification-summary.json)

The incoming-link inventory names the exact source file/line, prior/current href
and intended post-promotion destination. It accounts for landing/About/Explore,
header/footer/status and package guidance. No active documentation href was found
in pricing/auth/profile pages beyond the shared shell. A deployed/dynamic check
remains in Release Band 6; local static/source checks do not claim it passed.

## Remaining gates and risks

Final owner E/full Batch 9 approval passed on 2026-12-21; see the
[source-pinned approval](assets/m17c-batch9-e/owner-approved-final-batch9.json).
Independent Claude review passed with no findings, owner-reported on 2026-12-21;
see the [review receipt](assets/m17c-batch9-e/claude-review-passed.json).
All hosted CI passed, owner-confirmed on 2026-12-21; see the
[CI receipt](assets/m17c-batch9-e/hosted-ci-passed.json).
Owner confirmed CLI #149 and Registry #158 merged on 2026-12-21.
CLI, Registry and web locals are restored and synchronized with
`feature/category-hardening`; see the
[restoration receipt](assets/m17c-batch9-e/merged-and-restored.json).
M17D READMEs, Release Band 6 full-corpus audits and Knowledge
regeneration, corrected CLI release and M17F promotion remain separate work.

The pin gate deliberately requires public Registry availability: HTTP/network
failure blocks CI rather than silently treating pins as verified. Native
execution here is Apple Silicon macOS; Windows/Linux hosted results, optional
SDK/Rust cases, paid-provider runs and manual assistive-technology checks are not
invented. No installed-package/runtime behavior, SDK contract or APDS schema was
changed.
