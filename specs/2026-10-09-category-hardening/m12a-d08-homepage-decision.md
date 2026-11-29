# M12A D08 — homepage hero adoption

Builder scope/decision recorded before implementation, 2026-11-29.
S2-AC-13; owner visual acceptance and independent Claude review passed with no
findings are user-confirmed on 2026-11-29. All hosted CI passed (user-confirmed 2026-11-29); M12A is complete.

The approved `assets/mocks/chatpgt-updates/01-landing-approved.html`, embedded
comments and adjacent design handoff govern hierarchy and copy. Reuse the signed
D21 shell, full-width HeroBand, CodeBox, Panel, kind tones and generated identities.
No second header, footer, canvas or image-card implementation is introduced.

## Before → after

- Old hero: release notifications, building-block copy, placeholder package/Tool
  commands and weak adoption/license charts. Replace with the approved aspirational
  headline, concrete reuse problem, explicit AgentPM / Agent Package Manager anchor,
  CLI-install primary action, plain discovery/docs links and the full M11B Card.
- Old Template-first scaffold showcase and six repeated kind-specific sections:
  replace the repeated inventory with one cross-kind nine-package discovery grid;
  preserve a subordinate real Template path. Catalog depth remains Explore.
- Old featured section at the bottom: move the same pinned curated selection into
  the hero. Reuse its exact manifest/identity in the thesis excerpt and once-only
  composition reveal. No newer release or Trending substitute is chosen.
- Add the thesis concept panel and minimal four-role / three-path explanations
  required by M12A bindings. M12B initially retained final full-page hierarchy, richer six-kind
  navigation and broader authenticated/responsive acceptance. Do not check it off.

## Data and claims

The existing numeric `trending_score` is seven-day installs, not a composite.
Reuse Stage 1's deterministic ranking tuple (recent installs, stars, total installs,
publication time, UUID) across kinds without changing Explore or inventing weights.
Do not describe that numeric score as composite, or show a per-card metric/window.
A homepage-only anonymous feed will use the full eligible search index, with live
publication/namespace checks. A minimum of six recently installed packages makes
two full desktop Trending rows meaningful; below that, select the globally most recently
published eligible packages and label it Recently published. Do not choose recent
items only from a truncated Trending shortlist. This floor is a display policy,
not a ranking boost or a statement about distinct users.

The thesis excerpt shows actual selected fields/first dependencies and is labeled
as an excerpt, not a complete copyable manifest or resolved installation graph.
Absent kinds disappear; unsupported/incomplete interpretation gets a textual
fallback. Generated family marks and Agent seed rules stay unchanged. Reveal fires
once on viewport entry, joins trace inward, Agent resolves last; reduced-motion,
no-observer and SSR visitors get a complete static illustration.

A declared Loop alone cannot establish runnability. The Try path may offer exact
installation and explicit local Harness preflight, with the selected detail page
providing Runner setup/execution. No local readiness or independently verified
conformance is inferred from a public Card. Build uses `agentpm init`; Template
commands use a real selected Template and an explicit destination, or link to
browsing when no suitable package is present.

No billing, SDK/CLI/schema, production config, framework-logo compatibility wall,
Explore filtering/ranking, or crawler-limit redesign is included.

## Implemented refinements and evidence

The owner simplified the hero ending to “share, install and run” and removed the
extra captions below the featured Card and composition. Correct semantics remain
in the underlying data, role descriptions and explicit preflight action. Desktop
hero spacing is widened to 64/80px; role links align at their columns' bottoms.
On narrow screens the lifecycle always uses a label line and description line.
The JSON excerpt omits root name, separates metadata/dependencies, uses equivalent
name/version dependency spelling without resolving ranges, aligns values and
adds modest line spacing; kind colors, gray properties and light punctuation
follow the approved direction. Global typography is unchanged.

One optional `bare` CodeBox presentation supports the mock's unboxed starter
commands while preserving real copying and existing default/header/tab behavior.
The full M11B Card and PNG designs are not forked or trimmed.

[Verification](m12a-verification.md) maps actual SQL/serialized contracts, linted
fixture manifests, broad tests and local before/after browser captures. A new
anonymous `/stats/landing-packages` projection is necessary for the **global**
recency fallback; merging per-kind Trending shortlists cannot supply the globally
newest packages. It reuses search serialization and Stage 1 ordering without
changing the existing Trending/search endpoints. No schema/migration change.
The query performs bounded output over indexed discovery data plus live eligibility;
production crawl-scale tuning remains M14B.

The owner approved lowering the activity floor from the initial nine to six packages (2026-11-29), yielding two desktop rows. Trending remains capped at nine active packages and does not fill spare slots with inactive releases.
No numeric composite/quality score has been introduced. M12B must retain that
honesty while reviewing the final page; it should consume these foundations, not
rebuild them. Owner visual acceptance and independent Claude review passed with
no findings are user-confirmed on 2026-11-29. All hosted CI passed (user-confirmed 2026-11-29); M12A is complete. Release Band 4 owns production activation and external checks.

The owner also requested the mock's concise Try/Template copy and small path
labels. The Components link uses existing multi-kind URL state so all six child
kinds and their parent are checked; no filter implementation is forked. Queryless
Explore results remain M13A rather than being enabled as a side effect of M12A.

The owner requested a stable-height hero CLI block when switching OS tabs. Reserve
two lines plus scrollbar space, keeping the Card vertically stationary; actual
before/after geometry and render/copy regression evidence are retained.

## Owner scope decisions — 2026-11-29

The owner approved retaining the compact six-kind Components link without a
separate individual-kind navigation/meaning section, and confirmed the existing
Trending ranking is acceptable. Stars affect ties after recent installs; they do
not contribute to a new weighted score. Homepage discovery is one cross-kind API
request backed by one SQL query, separate from editorial hero selection.

Populated discovery journeys transfer to M13A: homepage browse links must select
the same Agent Packages, Components or Templates group state as the approved
Explore mock's top-level blocks and default to Trending within that group, with
an honest low-activity fallback. Keep exact selected-release/setup actions exact.
Final M12B work is accessibility, signed-in acceptance and review; no additional
homepage redesign is required by these decisions.
