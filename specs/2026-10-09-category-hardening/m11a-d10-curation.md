# D10 — owner-controlled featured Agent selection

Decision recorded 2026-11-29, before implementation. Acceptance: S2-AC-15.

Use `agentpm-api/config/featured-agent.json`, containing one `landing_hero`
selection (`package_id` and exact SemVer `version`), or null. Zack reviews and
changes this data through the normal repository/deploy workflow. No permanent
production package is selected by this milestone.

| Source                   | Benefits                                                                             | Costs / decision                                                                                                                     |
| ------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Checked-in Registry data | Reviewable history, rollback, no migration or new write authorization; JSX unchanged | Requires an API deploy to change selection. Chosen for this single placement.                                                        |
| Registry editorial table | Updates without deploying                                                            | Adds migration, restricted write workflow and audit obligations for one value. Defer until there is a demonstrated operational need. |
| Namespace pins           | Existing publisher controls                                                          | Wrong ownership and latest-release semantics; never use for global editorial selection.                                              |
| Trending                 | Existing measured discovery                                                          | Ranking changes automatically; explicitly rejected as a selection source.                                                            |

The Registry resolves this reference anonymously, even for authenticated callers.
Live public namespace and published, unyanked exact-release checks take precedence
over a potentially stale search index. An index entry is required, but its latest
version, description and ranking do not select the release. Metrics are actual
package-level counters, not claims about the pinned version's adoption.

The additive public read has no response cache; web reads use no-store. Empty,
invalid, missing, private, deleted, unindexed and withdrawn selections all expose
the same empty payload. There is no fallback to latest, pins, Trending or another
package. Configuration errors are logged without reference contents.

M11A wires this source into the existing landing Agent section, labeled Featured
(curated), and removes its Trending-based selection/placeholder commands. M11B
owns the full reusable card; M12A moves/adapts it into the approved hero layout.
The approved `01-landing-approved.html` and handoff govern that destination.
No Explore featured placement, new CMS, generated artwork or final hero redesign
is introduced here. The other measured Trending sections remain unchanged.

Owner-requested local preview refinement: `config/featured-agent.local.json` is
ignored by Git and overrides the tracked file only in the API's `LocalConfig`.
`Config`, `DevConfig` and `ProdConfig` keep this disabled, independent of debug or
testing flags. No environment variable or request parameter enables it. Missing
local data uses the tracked file; explicit null or invalid local data yields the
empty state. This does not change the production curation/deployment workflow.
