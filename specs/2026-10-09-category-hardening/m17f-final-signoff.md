# M17F / Release Band 6 final signoff package

**M17F, Release Band 6 and Stage 2 are complete.**
Owner final approval was received December 22 local / December 23 UTC, 2026: “My approval is passed.”
The owner confirms independent review and CI for the last performance/link fixes
passed, authorized and executed public docs promotion, and explicitly deferred
the Python hosted-runner investigation until after this closeout.

## Released result

| Surface            | Verified result                                                                                                         |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| CLI                | Official 0.1.49; downloadable archives/checksums and clean released first-use checks pass                               |
| Node / Python SDKs | Published 0.1.19; real Tool calls, Agent definition loading and Harness hosts pass                                      |
| Registry / Web     | Owner-deployed cutover fixes; current public behavior verified                                                          |
| Documentation      | v0.2 is deliberately promoted to latest; 85 canonical pages and exact frozen export/guide identity verified             |
| Historical docs    | v0.1 preserved; sitemap retains 58 URLs; representative historical version navigation and concrete page checks pass     |
| Knowledge          | Published `@zack/agentpm-docs@0.1.2`; exact trusted installation, frozen replay and retrieval verified; 0.1.1 preserved |
| Status page        | Released CLI/SDK versions and actual UTC publication dates observed live                                                |

The approved, published and Knowledge-source edition digest is:

```text
b0992a2103aa0afb1071dc356aeef5120741bf6f69f129083550e97e1585be3e
```

No public source or published package changed during the final interaction and
evidence pass. The final v0.2 size is 93,238 prose words, a **409-word / 0.441%**
increase over the 85-page starting baseline. Code lines increased by 126 and
compiled Markdown bytes by 17,343. Style alone removed 154 prose words.

## Final verification and review

- Actual released Try/Build/Template journeys produce useful results. Reports
  identify the selected Agent Packages; fresh Template Python Tools execute
  without a second install. Exact dependency pins and negative cases are linked
  in [pre-cutover verification](m17f-precutover-verification.md).
- Registry performance correction: **173 tests / 607 subtests**, all configured
  Python hooks passed. Web: **1,296 tests**, typecheck, scoped lint and production
  build passed. Owner reports independent review and hosted CI passed.
- Final interaction source checks: **29 tests**, including all 85 current SSR
  pages, no-JS legacy destinations, navigation/modal behavior, the shared shell's
  account-state composition and direct canonical-entry validation.
- Fresh loopback-only Chrome/WebKit/Firefox checks: **12 desktop/320px and
  JS/no-JS combinations, 72 page visits**. External requests were blocked.
- Bounded live Chrome interactions: keyboard TOC and visible anchors, browser
  Back/Forward, persistent expanded sidebar groups, mobile sticky navigation,
  dialog heading focus/focus trap/Escape, title-to-top, reflow, search results,
  version switching v0.2 → v0.1 → v0.2, and an old route/fragment reaching its
  correct current section. The two sessions used **eight paced document
  requests total**, with prefetch and mutations blocked.
- Incoming-link reconciliation covers **30 source instances / 20 unique hrefs**
  against canonical published page IDs and headings. Frozen-public-API parity,
  fresh SSR and representative live routes supply the remaining evidence;
  this is not a claim of 30 individual production clicks.
- The prior 13 sequential HTTP checks verified direct landing journeys,
  historical v0.1, all three Examples README destinations, latest/search,
  canonicals and robots/sitemap. All 85 v0.2 and 58 v0.1 sitemap URLs are present;
  latest/preview URLs are excluded. Slowest response was 1.020 seconds on the
  earlier allocation; it is not a post-resize benchmark.
- Fresh CLI/Registry release schema, signing and shared-vector parity passes.
  Prior Stage 1 and Stage 2 release acceptance is carried forward explicitly,
  not misrepresented as a new whole-product regression or new penetration test.

The catalog browser harness now waits for its show-all navigation and visible
cards before asserting; the live harness waits for actual hydration before
using the version control. Initial incomplete/failed harness runs remain in the
receipts. The catalog wait is a test-only correction, not another product change
or deployment requirement.

The [30-criterion / 24-decision matrix](m17f-acceptance-matrix.md) connects current
checks with prior accepted evidence. Private Registry
`operations/assets/m17f/final-interaction-verification.json` links final results;
`final-followup-owner-acceptance.json` records the owner's review/CI statement.

## Preserved limits and nonblocking follow-ups

- Real-device/VoiceOver and actual authentication acceptance are carried from
  prior owner checks. Browser-emulated mobile, DOM focus tests and stubbed
  account states do not claim a fresh native-device, screen-reader or OAuth Run.
- The owner completed a Render DB resize to **0.5 CPU / 1 GB** and subsequently
  reports ordinary docs/site browsing staying around **3% CPU**. Earlier 28%/80%
  observations apply to the old 0.1 CPU/256 MB allocation. These are owner
  observations, not a load-tested capacity envelope or independent DB telemetry.
- The Python main ARM job cancelled with zero steps. Four other jobs and the
  identical reviewed-source PR CI passed; local published SDK ARM checks pass.
  The owner explicitly defers this infrastructure investigation. No cancelled
  job is marked passed and no platform coverage is silently removed.
- There are **zero unfamiliar-user sessions**. Comprehension/customer evidence
  remains owner-scheduled/nonblocking; no market-validation claim is made.
- Knowledge evaluation retains two broad-query limitations (17/19 direct
  source/term checks); focused follow-ups and exact consumer parity passed.
- Earlier Card monitoring, emulation and concurrency limitations keep their
  named existing dispositions. All six release bands retain their acceptance
  records. No unresolved confirmed implementation blocker was found in this pass.

The [follow-on handoff](stage2-follow-on-handoff.md) keeps the runner investigation,
reverse dependency discovery, future Developer/Responses/continuity/package
planning and Stage 5 learning separate from delivered Stage 2 implementation.

## Final owner acceptance recorded

The owner approved this complete closeout package with “My approval is passed.”
on December 22 local / December 23 UTC, 2026. Private Registry
`operations/assets/m17f/final-owner-stage2-approval.json` records the exact scope,
time, edition digest and retained nonblocking follow-ups.

The M17F exit gate in [tasks.md](tasks.md#milestone-17f-final-documentation-release-integration-verification-and-stage-2-signoff)
is satisfied. **M17F, Release Band 6 and Stage 2 are complete.** Approval adds no
new test results, deployment or publication. The named evidence limits and
[follow-on work](stage2-follow-on-handoff.md) remain explicit; deferred observations
and the cancelled hosted job are not reclassified as successful executions.
