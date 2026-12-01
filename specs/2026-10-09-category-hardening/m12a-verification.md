# M12A builder verification — 2026-11-29

Scope: Milestone 12A only, D08 and S2-AC-13 contribution. Zack confirmed visual
acceptance and independent Claude review passed with no findings on 2026-11-29;
all hosted CI passed (user-confirmed 2026-11-29). M12A is complete. Production
activation and external Card/crawler checks remain Release Band 4.

## Delivered behavior and scope

The approved `assets/mocks/chatpgt-updates/01-landing-approved.html`, its embedded
comments and adjacent handoff govern the implementation. The [D08 decision](m12a-d08-homepage-decision.md)
records the inventory, section map and data/claim choices before implementation.
The existing M8B.1 Header/Footer/HeroBand/Panel/CodeBox/kind tokens are reused.
No second shell, font family, identity generator or Card renderer is introduced.

- The hero leads with the approved headline and concrete reuse problem, CLI
  installation, plain discovery/docs links and the full M11B shared Card. Weak
  stats/license charts, release notifications and placeholder Tool commands are
  removed from this route. The selected curated version remains independent of
  discovery and newer releases. Missing selection produces real browse actions.
- The thesis shows a selected-release excerpt and a bounded one-node-per-present
  Component-family composition illustration. It is a declaration view, not a
  resolved installed graph. No Loop/absent kind is manufactured. Unsupported or
  incomplete interpretation gets a textual fallback. The same Agent mosaic seed
  rules and existing package marks are reused. Reveal runs once at viewport entry;
  reduced-motion/no-observer/no-script visitors receive complete static content.
- The four-role explanation and three actionable paths satisfy M12A's binding
  requirements. Try uses exact installation and local Harness **preflight**, not
  a Run-readiness promise based on a declared Loop. Build uses default `agentpm
init`. The Template command uses a real eligible Template and explicit `.`
  destination, or offers browsing when no Template is in the discovery sample.
- Repeated per-kind showcases are retired from the homepage in favor of one
  cross-kind grid. Existing modules remain available; Explore and namespace
  behavior are unchanged. Following the owner decisions below, M12B retains final
  authenticated/accessibility acceptance and review. Its completed
  implementation items are credited in the carry-forward audit below; the milestone
  remains open.

The owner-directed refinements are included: hero sentence ends “share, install
and run”; no extra curated/readiness caption under the Card or composition
caption; wider desktop hero gap; all five lifecycle rows stack on narrow screens;
role links align at the bottom of desktop columns; excerpt omits root `name`,
separates metadata from dependencies, preserves authored selectors in name/version
objects, aligns Component values, increases line spacing and colors properties,
kind value and punctuation according to the approved direction. These are display
changes to an explicitly labeled excerpt, never rewritten published manifests.

## Discovery contract and ranking

`GET /stats/landing-packages` is a new bounded anonymous projection using the full
search index and live namespace/version/publication/withdrawal checks. It does not
reuse a truncated per-kind top-N shortlist for the recency fallback. It performs
one SQL query, returns at most nine existing search-serialized package items, and
ignores caller authorization. No new migration or dependency is required.

The current numeric `trending_score` is recent installs, not a composite. Ordering
preserves the existing Stage 1 tuple: score/recent installs, stars, all-time
installs, publication recency and deterministic UUID. There are no kind quotas,
Agent boosts, new weights, per-card metric/window or composite-score claim.
Six eligible packages with positive recent installs is the explicit homepage
activity floor. Below it, ordering is globally newest eligible releases and the
label becomes **Recently published**. Private activity cannot satisfy the floor.
Unavailable/malformed data yields an unavailable state, not an empty catalog.

The response is no-store so stale discovery cannot bypass live privacy checks.
Deploy the API before the web; an absent endpoint fails to the browse recovery
state. Existing `/stats/trending`, search ranking, filters/cursors, namespace pins,
editorial production configuration and public-image limits are unchanged. Catalog
crawl/limit tuning remains M14B/Release Band 4, not this milestone.

## Automated and browser evidence

Commands/results are retained under [assets/m12a](assets/m12a).

- `pnpm test`: **865 tests, 114 files passed**; native `pnpm typecheck`, `pnpm
lint` and `pnpm build` pass. Five existing unused-symbol warnings remain. The
  build uses an isolated copy, preserving the user's running local `.next`.
- Full Registry pytest: **1061 passed**, **205 skipped**, **436 subtests passed**.
  Local skips retain configured PostgreSQL/external-service gates; this is not a
  claim that the skipped hosted integrations ran. All configured Python hooks
  pass on the three touched Python files (cached native executables substitute
  for the unavailable pre-commit launcher, as permitted by repo guidance).
- Nine real-SQL/API tests hold global cross-kind ordering (including nine Tools
  outranking a newer high-star Agent), independent star/total tie-breaks, stable
  UUID ties, present-but-thin recency across the full catalog, private/draft/yanked/
  missing/timestampless/stale-version suppression and anonymous/no-store failure
  behavior. The release-contract workflow explicitly includes this suite.
- All eight fixture manifests derive from the installed CLI's scaffolds and pass
  actual bundled APDS standalone lint after fixture identity changes. The API
  generates an eight-kind serialized golden response, asserted by its SQL test;
  the web parses the identical fixture. This verifies the real payload rather
  than a separately invented TS shape. No fixture was published.
- React/reader checks cover editorial selection versus a different discovery
  sample, empty/unavailable data, unsupported standards, exact CLI/copy bytes,
  valid Template destination, absent-kind suppression, non-normalized authored
  ranges, metadata/dependency separation, once-only reveal and reduced motion.
- The real local Next/Registry browser journey covers **320/390/768/1440** pixels
  with normal and reduced motion plus a no-script case: **nine states**, **40
  exact clipboard comparisons**, no document overflow, an 80px desktop hero gap,
  equal desktop role-link baselines and five consistently stacked mobile rows.
  Animation settles fully visible without replay on scrolling back. Reduced
  motion/no-script content stays composed. Browser requests are restricted to
  GET/HEAD; analytics/Clerk writes are blocked. This does not assert signed-in
  acceptance, analytics delivery, production behavior or paid Runner execution.
- Before captures retain the prior headline, stats-first hero and repeated
  per-kind sections. After captures show the implemented hierarchy. See the
  [browser report](assets/m12a/after/report.json), [desktop](assets/m12a/after/no-preference-1440.png),
  [mobile](assets/m12a/after/no-preference-390.png) and
  [thesis](assets/m12a/after/thesis-no-preference-1440.png).

## Builder comprehension walkthrough

The first viewport names AgentPM as the Agent Package Manager, explains the reuse
problem and shows one real versioned Agent Package with its own pinned install
command. The thesis connects authored Components to that same identity, followed
by separate Standard/Registry/Manager/Runner roles. Try, Build and Template lead
to concrete commands or real browsing/setup routes; no named framework-support
wall or fictional Developer Agent is presented. This is a builder walkthrough,
not an independent new-developer study. Zack subsequently approved the current
homepage visually on 2026-11-29.

## Acceptance remaining

Scoped M12A implementation and local checks pass. The owner transferred populated
Explore CTA integration and acceptance to M13A on 2026-11-29; M12A provides the
correct filter URLs and exact featured-detail/setup paths. This handoff does not
claim no-query discovery already works. S2-AC-13's final homepage
acceptance also depends on M12B. Owner visual acceptance and independent Claude
review passed with no findings are user-confirmed on 2026-11-29. Zack also
confirmed all hosted CI passed on 2026-11-29, completing M12A. The six-active-package floor is documented policy for review;
it is not a claim that a specific amount of popularity means quality. Search-index
freshness still governs discovery metrics/candidates, while live eligibility
suppresses withdrawn/private subjects. Capacity at production catalog/crawl volume
is not certified by the local checks and remains M14B's assigned work.

No CLI/SDK/schema changes, paid model calls, external publication, production
configuration updates or deployment were performed.

## Owner-approved activity-floor refinement

On 2026-11-29 the owner lowered the Trending threshold from nine active packages
to **six**, sufficient for two desktop rows. The maximum remains nine. In Trending
mode, inactive packages do not fill spare slots; below six the grid retains its
global publication-recency fallback. A real-SQL boundary test checks five versus
six with additional inactive releases, while the existing nine-Tool ranking and
private-activity tests remain in place. This is a homepage display-policy change;
Explore ranking and curated selection remain unchanged.

The follow-up also adopts the mock's shorter Try/Template paragraphs and the
small `install + run`, `from scratch` and `whole workspace` labels; Build copy is
unchanged. The reusable-parts link now uses Explore's repeated `kind` parameters
rather than repeated legacy `type`, so the existing Components parent and all six
children derive the intended checked state. A regression uses the actual landing
link with the real filter rail; local browser click evidence is retained in
`assets/m12a/final-refinements`. This does not enable no-query filtering/results;
that existing Explore integration remains assigned to M13A.

The hero CLI block now reserves room for two command lines and a horizontal
scrollbar. A before/after browser check reproduced the original 15px block-height
increase and 7.5px Card shift; afterward both OS tabs measure **135px** and the
Card top remains **323.375px**. Both Windows lines fit vertically and copy bytes
are preserved. Eleven relevant render/copy tests pass after this isolated visual
fix; the final production build includes it. See `hero-height-before/hero-height.json`
and `final-refinements/hero-height.json`.

## M12B carry-forward audit

At the owner's request, M12B's checklist now credits nine completed items from
this implementation: composition explanation, four roles, no fictional framework
logo row, accurate discovery cards, the Template path, three onboarding paths,
shared design primitives, responsive/code-overflow checks and standard/Runner copy
accuracy. The older separate featured-Agent-row wording is reconciled to the
owner-approved hero selection plus cross-kind discovery grid.

The initial audit left six combined or incomplete items open. The owner's
subsequent decisions on 2026-11-29 resolve three through explicit scope changes:
keep the existing compact Components link (no individual-kind navigation section),
retain the existing global ranking with star/all-time tie-breakers and the tested
six-package fallback, and move populated landing-to-Explore group journeys to
M13A. The approved Explore mock's Agent Packages, Components and Templates blocks
must share filter/URL state with those browse links and default to scoped Trending
or a truthful low-activity fallback. Exact release/setup links remain exact.
M13A now has an explicit implementation and end-to-end test task for the handoff.

M12B therefore has twelve resolved checklist items, including the explicit
retirement and handoff, and three open: remaining focus-visibility/contrast checks,
authenticated homepage acceptance, and final M12B review/acceptance. Existing
captures and anonymous/fallback tests are credited without claiming the missing
checks ran. Independent Claude review of the delivered M12A page passed with no
findings (user-confirmed 2026-11-29). This is a documentation/scope reconciliation,
not additional M12B implementation or a milestone-completion claim.

The owner also requested the shared footer's tagline match the approved landing
mock: “The package manager for AI agents.” This copy-only follow-up is outside
the M12B checklist credit; it does not change footer layout or destinations.
Scoped Prettier and ESLint checks pass; all six existing Shell tests pass after
the copy change. The full-suite/build results and browser captures above precede
this tagline-only follow-up and were not rerun for it.

Zack confirmed every homepage field and link is accessible using Tab on
2026-11-29. This is operator-reported M12B keyboard-reachability acceptance;
visible-focus and contrast verification remain open, alongside signed-in
acceptance and final M12B review. No additional browser audit is claimed.
