# M11A — owner-confirmed curation direction

**2026-11-29.** This records the owner's planning clarification, not an implemented
feature or a completed D10 decision.

- Zack chooses the featured Agent Package and its exact version explicitly.
- Trending score, newness, stars, installs, ranking and automatic rotation do not
  select it or replace it with another package.
- The initial placement is the landing/hero Featured Agent Package from the
  approved `assets/mocks/chatpgt-updates/01-landing-approved.html` and handoff.
- Explore retains its approved populated cross-kind Trending/search row design.
  M11A does not add an Explore featured section/gallery or build unused placements.
- If the configured release is unavailable or ineligible, use an honest
  empty/fallback presentation. Do not silently pick another Agent or version.
- Namespace publisher pins remain publisher-local and do not control the hero.
- Actual identity, description, composition and metrics come from the selected
  Registry release. The selection's stability does not justify invented metrics.

The earlier proposed starting point is a version-controlled curation file with
Registry-side validation. Its selection changes require deploying the config.
A small Registry-backed editorial record remains the alternative if changing
selection without deployment is preferred. Compare those edit mechanisms and
record D10 during implementation; neither is selected by this planning note.

No production code, featured package choice, new admin UI, Trending behavior or
later milestone is implemented by this update. The permanent showcase example
need not be chosen yet. M11B supplies the card work, and M12 adopts the final hero.
