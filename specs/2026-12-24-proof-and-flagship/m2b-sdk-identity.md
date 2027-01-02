# M2B — Exact dependency inspection and SDK execution

Builder implementation and local verification are complete. Claude review passed, as reported by Zack. All CI passed and Zack gave acceptance, as reported by Zack. The requested manual SDK suite is prepared; owner execution/results remain pending, and acceptance does not imply those checks ran. M2C is not started.

Node and Python SDKs retain their existing methods and return shapes. Agent loading returns authored definitions and direct resolved dependencies; Skill loading exposes that Skill's selected Tool dependencies. Loading does not evaluate phase bindings, run Skill scripts or execute Tools. Authored candidate binding strings are preserved unchanged.

Dependency lookup now requires one compatible locked selection, checks authored dependencies against selected root edges, and diagnoses stale, missing, incompatible or ambiguous selections. Installed lookup verifies kind/name/version and rejects distinct same-identity layout sources within one discovery base. Explicit base precedence, unambiguous legacy behavior, exact build identities and historical unresolved reserved metadata are preserved.

The CLI-owned shared fixture reuses M2A's direct marker v1 plus Skill-inherited v2 scenario. Both SDKs match CLI definition inspection and execute the intended implementations through ordinary callables and SDK-hosted Harness. Tests cover separate phases, explicit coexistence, unpinned/partial ambiguity, unavailable selectors and candidate rejection by the default reader. No SDK phase evaluator or new Manager command is added.

Local verification: **247 Node tests passed, one existing opt-in test skipped; 275 Python tests passed, one existing opt-in test skipped**. Both native-dependency tests ran with verified uv 0.13.5. Formatting, lint, types, Node ESM/CJS/declarations, Python wheel/sdist and metadata checks passed. Four compatibility probes cover previous released SDK source with the corrected CLI, and current SDKs with the installed CLI on a supported single-version graph. The probes do not claim old readers support new selectors or that published SDK artifacts were freshly installed.

Detailed proof, commands, exact revisions/hashes, twenty execution captures, compatibility and M8/Health handoffs are private in `agentpm-dev/intelligence/records/2026-12-24-proof-and-flagship/m2b/`. Its source-aware evidence checker refuses stale execution receipts; finalize after all edits and rerun its read-only check before handoff.

Published APDS 1.0, the candidate schema and existing SDK signatures are unchanged. New selector support remains candidate-only under M6/D18. No package version bump, publication, new Health signal is included. Public product wording is unchanged; review cleanup includes one equivalent README code-quote normalization. Proposed documentation changes are in the existing private editorial handoff for owner/Planner review.

After Claude review, CI and implementation acceptance, Zack explicitly requested the [manual SDK suite](manual-tests/M2B_MANUAL_TESTS.md). It is prepared with readable Node and Python programs using local SDK builds; the separate builder rehearsal verifies its commands without implying owner execution or acceptance of manual results. Preserve the January 4 finish-current-work-then-billing priority; later milestones and release authorization remain separate.

Python review follow-up: existing tracked dev tools are enforced with `--locked` in CI; all four newer-Ruff regex warnings and the pre-existing formatting-only differences are fixed. Filesystem-error and lock-state regressions are added. Exact tool versions and attribution are retained privately; no broad checker refactor was introduced.
