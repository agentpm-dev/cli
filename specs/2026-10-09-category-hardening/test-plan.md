# Test Plan

**Stage 2: Category-Enabling Hardening — Make the Agent Package Real**
**Scope:** APDS contract and independent conformance, cross-repository lifecycle, objective Health, category UI, CLI/onboarding, release migrations, documentation.
**Sources:** [`spec.md`](spec.md) acceptance criteria **S2-AC-01–24**; [`tasks.md`](tasks.md) milestones **M1A–M17F**, including **M1A.1**, **M8B.1**, **M12C**, **M14C** and **M15A.1** (the former M17A–C documentation block now has six reviewable milestones) and numbered release bands **1–6**.

> **Verification is not complete by running a happy-path demo or viewing mockups.** Each milestone needs automated checks and focused manual validation. Run commands in the named **repository root** after dependencies are installed. The exact new conformance fixture runner/CLI switches are left to Codex's implementation and **must be recorded here once created**. Do not claim a test ran or passed if only source was inspected. Production mutation and external model calls require explicit staging/test credentials, never production secrets.

## Required verification

### General rules

- Each milestone must cite changed files/PRs, AC and D identifiers, test commands with exit status, screenshots where appropriate, and blocked/skipped verification with a reason and follow-up. Claude should be able to reproduce the evidence.
- **Functional differences matter:** verify schema structure *and* semantics, version provenance, publishing enforcement, exact locked graph, Runner compatibility/readiness, Health evidence truthfulness, and nonquery Registry curation.
- Use hermetic/local unit fixtures for most tests. Use a staging Registry with throwaway namespaces/packages for publish/install and explicit provider config or test model for Harness. Do not mutate production, sign with live private keys unnecessarily, or rely on real accounts in unit tests.
- For schema changes, independently validate both Rust and Python using **identical version-pinned validator fixtures**. Map cases A–P to the correct validation level or separate Runner test; neither validator must execute Loops or Memory operations. Test against older published versions and old clients; don't only test new scaffolds.
- **Human-first APDS gate:** Independently review the versioned `README.md` and `semantics.md` for clear, concise, navigable explanations and short normative rules. Confirm newcomers can locate guarantees and implementation freedoms without AgentPM source code or an AI explanation; technical completeness alone is insufficient.
- For UI, compare current live design tokens and behavior, not AI-generated mockup palette/copy/metrics. Use semantic/accessibility checks, responsive screenshots and actual API fixtures.
- Every status/badge must have a test that proves where its data came from (or verifies unknown/legacy fallback). No “all checks passing” or “works with any runner” default assumptions.
- Run a **full regression pass at the release band boundary** and again after M17F. If Stage 1 code changes during the window, re-run affected integration suites.

### Verification crosswalk — numbered release bands and A/B/C milestones

**Release Band 5 completion:** [Verification](release-band5-verification.md)
records CLI 0.1.48/status metadata, full native/build/browser preflight, owner-confirmed
fresh CI and CLI/Registry/web releases, plus independent deployed selections/Guides,
actual published-CLI Try/Build/Template runs, staged publication and historical
checks. All 28 current and all 28 recorded historical digests match; three actual
old-version install/generation and frozen samples pass. **Release Band 5 is complete.**
The separate owner-scheduled newcomer walkthrough remains unperformed and nonblocking.

**Release Band 3 completion (2026-11-29 UTC):** [Consolidated acceptance](release-band3-verification.md) maps the six integration checklist items to existing accepted milestone evidence. The user confirmed final CI passed for all repositories intended for delivery, satisfying step 2 as an operator-reported gate. No new full-suite run or repeated visual review is claimed by this documentation closeout. The user confirmed API and web deployment and verification; the deferred M8B.1 production after-captures were independently completed (12 anonymous views at 1440/768/390). **Release Band 3 is complete.**

**M1A local evidence (2026-11-13):** See the [contract inventory](m1a-contract-inventory.md), [complete schema index](m1a-schema-index.md), and [executed commands/edge probes](m1a-verification.md). The audit exercises the current contract, including local versus scoped names, all eight kinds, dependency/binding forms and Phase 6/7 interpretations. It introduces no normative APDS fixture expectations. The user confirmed independent Claude review passed on **2026-11-13**, after both execution-semantics additions; **M1A is complete**.

The table below lets Codex and Claude find the relevant **named tests** without guessing which broad area a milestone represents. The test IDs are requirements for coverage, not assertions that corresponding test files already exist. Implementers add exact test paths/commands to the evidence record as the code lands.

| Milestone | Main test evidence required | Critical negative/edge condition |
|---|---|---|
| M1A — contract inventory | Schema/Phase 6–7 cross-repo contract audit | Incorrect assumptions about local `name` versus scoped reference |
| M1A.1 — tolerance release | T-APDS-20 | Old CLI accepts `standard`; misspelled key still rejected; no field loss on rewrite |
| M1B — immutable schema | T-APDS-01–05, 16–18,21; schema/hash drift + README readability | Agent w/o Tools valid; mutable `$id` rejected as normative identity; freeze gate observed |
| M1C — semantics | T-APDS-06–14,21; A–P rule-to-fixture/Runner map | Skill inheritance, Loop denial, Memory targets; portable meaning without Harness-only rules or dense prose |
| M2A — fixtures | T-APDS-03–14 + A–P level/role mapping | Incomplete graph is not automatically nonconformant; no runtime execution demanded of validators |
| M2B — Rust validator | T-APDS-01–16, 18–19 in Rust CI | Unknown standard does not fall back; deterministic paths/IDs; schema-source override cannot forge conformance |
| M2C — Python validator | T-APDS-01–16 in Python CI, parity report | Independent validation, not client trust or CLI shellout |
| M3A — init | T-CLI-01–03,06 | Default Agent but explicit Tool works; valid escaped JSON |
| M3B — lint | T-CLI-04–06 | Missing/unsupported standard fails strict authored lint |
| M4A — publish gate | T-PUB-01–03,06–08 | Raw API forged release cannot publish |
| M4B — rollout | T-PUB-04–05,09–10 | Old release immutable, old client/inflight behavior; measured finalize capacity before activation |
| M5A — lock/APDS | T-LOCK-01,05,07–08 | Standard origin survives ordinary regeneration; forward guard |
| M5B — frozen/empty | T-LOCK-02–06 | Direct Skill/Agent closure, semver, tamper, empty dependencies |
| M6A — Harness capability | T-RUN-01–04,07 | Valid no-Loop not APDS-invalid; missing model noninteractive |
| M6B — exact versions/SDK | T-RUN-01,05–09 | Multi-version bindings; direct/inherited/Memory/Profile/Loop semantics; prompt A/B decision |
| M7A — universal Health | T-HEALTH-01,03 | Missing signature/scan does not become verified |
| M7B — kind-specific Health | T-HEALTH-02–05 | N/A per kind; private graph data hidden |
| M8A — APDS web reference | T-DETAIL-04,06 | Source and standard separate; no remote arbitrary fetch |
| M8B — shared visual primitives | T-DETAIL-01–03, T-WEB-07 | [Builder evidence](m8b-verification.md): fixed kind nodes/`+N`, singleton Loop, parent-grouped inheritance, Loop reachability/nonlinear flow and responsive cards; Claude review and all hosted CI user-confirmed passed; M8B complete. Live manual checks belong to M8B.1/M9/M10 after adoption. |
| M8B.1 — global layout/shell | T-WEB-12 | Signed D21 list predates build; one shell only; Stage 1 search/SEO intact |
| M9A — composition | T-DETAIL-01–02,05 | [Builder evidence](m9a-verification.md): exact direct/inherited graph, empty/legacy/private fallbacks, two docks and focused anchors, version/density browser matrix and first-paint regression. User confirmed Claude review passed with no other findings on 2026-11-26; user confirmed all hosted CI passed on 2026-11-26. M9A is complete. |
| M9B — phase/actions | T-DETAIL-02–04, T-PUB-09 (web guidance) | [Builder verification](m9b-verification.md): existing nonlinear architecture/source/evidence regressions; exact actions, shared compatibility guidance, copyable authored prompts and one setup per list; 500 web tests, docs/build and 13 real CLI/SDK checks pass. Isolated component browser checks pass; Claude review passed with no findings and owner visual acceptance are user-confirmed on 2026-11-27; all hosted CI passed, as user-confirmed on 2026-11-27. M9B is complete. |
| M10A — specialized details | T-DETAIL-05, T-HEALTH-05, T-PUB-09 (web guidance) | All eight kinds’ relevant tabs compared with approved `chatpgt-updates` HTML, embedded implementation notes/decisions and handoff; D17 per-kind primary-inspection mapping grounded in handoff §3.2/Tool HTML comments; explicit Agent Bindings compact-inspector visual/interaction checks alongside specialized-content preservation. [Tool-only checkpoint](m10a-tool-verification.md): 546 web tests/build/docs, 161 targeted API tests (196 subtests), Python static hooks and isolated browser checks pass; owner requested visual feedback per kind. Tool visually accepted; [Skill checkpoint](m10a-skill-verification.md) adds authored instructions/resources, exact authorized dependency matching, preserved Manual/Readme and browser anchors; current suite 567 passed across 86 files, type/lint/build/docs and browser checks pass. [Knowledge checkpoint](m10a-knowledge-verification.md) adds mode-specific content/retrieval/provenance, exact-version actions and preserved README; 584 web tests in 88 files, type/lint/build/docs and browser checks passed, followed by 9 Overview tests/scoped lint after preserving the missing-provenance state. The owner-approved semantic revision adds default-collapsed technical metadata, complete expandable document lists, declaration-driven optional index stages, truthful file availability and icon/check/reset hash copying; 590 tests across 89 files, type/lint/build/docs and 18 browser scenarios pass; updated results are in the Knowledge checkpoint. Knowledge visually accepted. [Memory checkpoint](m10a-memory-verification.md) adds semantic spaces/lifecycle, full contract/governance/build inspection and exact selected-version reads; 615 web tests in 93 files, type/lint/native isolated build/docs, the 20 baseline browser scenarios and the four-width governance/trigger/disclosure refinement checks pass. Memory and Instruction Profile are visually accepted. Profile refinements pass 630 tests/type/lint/native isolated build/docs and 14 browser scenarios. [Loop checkpoint](m10a-loop-verification.md) adds compact workflow summaries, detailed phase contracts, policy inspection and exact selected-version reads; Loop is visually accepted. [Template checkpoint](m10a-template-verification.md) adds shared shell, approved identity, scaffold/variable/dependency inspection, and first-command/full-disclosure navigation; Template is visually accepted. [Final M10A handoff](m10a-verification.md) adds the compact Agent Bindings inspector and cross-kind audit: 683 web tests / 101 files, type/lint/build/formatter, 161 API tests / 199 subtests, docs/static hooks, 11 Bindings browser scenarios and long-command copy/scroll checks for all eight kinds at four widths pass. User confirmed independent Claude review passed with no further findings after the kind-action regression tests were added. Final Bindings visual acceptance is approved. The user confirmed all hosted CI passed. **M10A is complete.** Full Health redesign remains M10B. |
| M10B — Health UI | T-HEALTH-01–05, T-DETAIL-05 | [Builder verification](m10b-verification.md): safe scope findings, exact release/auth identity, observer/trust/coverage negatives, all eight kinds, sparse applicable sidebars and responsive copy/disclosure checks. Owner visual acceptance, Claude review (no findings) and all hosted CI are user-confirmed. **M10B is complete.** |
| M11A — data-driven curation | T-WEB-02–03 | Owner-selected landing/hero Agent and exact version change without JSX; no Trending/newness/automatic replacement or private leak; no Explore featured section |
| M11B — Card/embed inquiry | T-WEB-07/08/11, I9, [verification](m11b-verification.md) and [D16](m11b-d16-card-decision.md) | Shared face, real selected data, latest/pin, privacy before warm cache/ETag, all-kind PNG/OG, bounded rendering and actual clipboard checks; live GitHub/Camo remains Release Band 4 |
| M12A — homepage hero | T-WEB-01/02/03/07/08/10; [verification](m12a-verification.md) | Exact editorial version; thin-data global recency; nine Tools without balancing; live private/yank suppression; same shared Card; finite motion/reduced-motion/no-script fallback; actual copy/geometry checks |
| M12B — responsive homepage | T-WEB-01/07/10; [M12B verification](m12b-verification.md), [M12A carry-forward evidence](m12a-verification.md#m12b-carry-forward-audit) | 870 web tests; native focus coverage and scoped contrast matrix at four widths; simulated session/fallback integration and owner-confirmed real signed-in check. M13A retains populated group journeys. M12B Claude review passed with no findings and all hosted CI passed (user-confirmed 2026-11-29); M12B is complete. |
| M12C — global scroll/history | T-WEB-13/14; S2-AC-23, D22 | New page versus anchor versus entry-specific restore; direct tab content alignment including active-tab reactivation; no first-paint/corrective jump; repeated identical journeys, real Pixel/Android and iOS Safari swipe-back, attempt/failure counts and browser-cache evidence. |
| M13A — Explore | T-WEB-03–05; landing-to-group journeys transferred from M12A/B; [builder verification](m13a-verification.md) | Actual landing browse links enter Agent Packages, six-kind Components or Templates blocks with scoped Trending/fallback and populated no-query results. Verify URL/reload/history, group counts/heading/sort, visibility and empty/error behavior; preserve query relevance/cursors. M13A Claude review and owner visual acceptance are approved; all hosted CI passed after the psycopg driver fix (user-confirmed). M13A is complete. |
| M13B — namespace | T-WEB-06; S2-AC-14, D11/D22; [builder verification](m13b-verification.md) | Shared Explore controls/rows, any-kind pins, role/private guards, real publisher SQL and scoped HTTP parity, activity exact versions, responsive/dock/history evidence. Independent Claude review passed with no findings and owner visual inspection is approved (user-confirmed 2026-12-01). Signed-in pinning/moving/removing smoke is approved by Zack (2026-12-01). All hosted CI passed after the dependency fix (user-confirmed 2026-12-01). M13B is complete; local counter/index drift remains recorded and deployed/native checks remain Release Band 4. |
| M14A — category explainer | T-WEB-08–09 | No interoperability or “industry standard” overclaims |
| M14B — pricing/SEO | T-WEB-08–10 | No SEO canonical/robots or billing plan regression |
| M14C — site-wide accessibility | T-WEB-15/16; S2-AC-24, D23 | Route/state inventory, rendered contrast and shared-token fixes; full keyboard/focus, semantic/form and screen-reader journeys; zoom/reflow/touch/reduced motion; explicit third-party/session exceptions and M12C regressions. |
| M15A — CLI help | T-ONB-01 + T-CLI-01–06 | Exact category words; Tool `run` vs Agent Harness |
| M15A.1 — examples republish | T-ONB-09 | [Verification](m15a1-shared-closeout.md): scoped packages, Templates, consumers and docs verified; prior versions preserved. Owner confirms independent review and all hosted CI passed. **M15A.1 is complete.** |
| M15B — starter | T-ONB-02,05 | [Builder verification](m15b-verification.md): independent exact config, natural supplied-note live run, genuine trusted install/frozen/missing-key checks, TUI startup and selector/copy/reflow negatives. Claude review/newcomer walkthrough, owner visual acceptance and hosted CI passed (owner-reported). M15B is complete. |
| M16A — journeys | T-ONB-02–04,06 | [Verification](m16a-verification.md), [D15 and exact journey/UI map](m16a-journey-map.md): independent Template curation, real Template/Build runs, staged Registry validation, privacy/recipe negatives, copy/reflow/navigation and desktop alignment. Claude review passed with no more findings (owner-reported). Owner visual acceptance passed. The separate walkthrough is owner-scheduled and nonblocking for milestone/release, with no unperformed result claimed. All hosted CI passed (owner-reported). **M16A is complete.** Production rechecks remain Release Band 5. |
| M16B — comprehension/handoff | T-ONB-07–08; [verification](m16b-verification.md), [standalone brief](agentpm-developer-handoff.md), [walkthrough](m16b-comprehension-walkthrough.md) | T-ONB-07 builder cross-check complete; Claude review passed (owner-reported). All CI passed (owner-reported); **M16B is complete.** T-ONB-08 script ready, zero sessions and actual comprehension unverified; owner-scheduled/nonblocking. Explore entry proposals and Harness/TUI continuity prerequisite are future planning only. |
| M17A — v0.2 IA/architecture gate | T-DOCS-01,05 (plan/review only); S2-AC-22a, D24 | [Starting-gates evidence](m17a-starting-gates.md): Stage 1 and prior Stage 2 bands verified before the documentation redesign. Owner-selected map, source ownership, JSON-first recipe/export, staging and migration contracts; independent Claude architecture review pending, not built code |
| M17B — docs platform | T-DOCS-05–07; S2-AC-22a | Git manifest/SSR, unpublished v0.2, promotion isolation, safe pruning/redirects/anchors, JSON-guide compiler, TOC, search, accessible primitives |
| M17C — content and journeys | T-DOCS-02–04,08,10; T-APDS-21; S2-AC-22b | Correct category, complete Try/Build/Template, accessible diagrams and exact command/SDK/snippet proof; no duplicated reference |
| M17D — owned OSS READMEs | T-DOCS-03,09; S2-AC-22c | [Verification](m17d-verification.md): owner/Claude approval, all hosted CI and final Examples source reconciliation passed on 2026-12-21; **M17D complete**. SDK release integration/publication and deployed cutover remain Release Band 6/M17F. |
| M17E — `agentpm-docs` corpus | T-DOCS-07,11; S2-AC-22d | Approved public multi-source snapshot, recipe text/provenance, license, embeddings, retrieval and historic immutable version |
| M17F — full release/approval | T-DOCS-01–12 + relevant T suites; S2-AC-22e and D01–D24 | Actual supported CLI/SDK Try/Build/Template runs, deployed v0.2 explicit promotion, old links/readiness/accessibility/SEO/Stage 1 regression and Claude/owner signoff |

**M1B completion evidence (2026-11-14):** [Verification record](m1b-verification.md), [structural diff](m1b-structural-diff.json) and the [reviewed entrypoint](../../standards/agentpm/1.0.0/README.md) cover the structural/authority portion of T-APDS-01–05,16–18,21. Rust and Python consume the same structural fixtures. User confirmed Claude's full review, including newcomer/readability review, passed with no remaining findings; **M1B is complete**. Full semantic parity, complete corpus, hosted CI and public contract-tag publication are not claimed by this completion record.

**M1C completion evidence (2026-11-14):** [Chapter/verification record](m1c-verification.md) and [inclusion/reconciliation log](m1c-reconciliation.md) map T-APDS-06–14/21 to all eleven semantic chapters, stable subject/scope [rule index](../../standards/agentpm/1.0.0/conformance/rule-index.md), and [A–T interpretation cases](../../standards/agentpm/1.0.0/conformance/semantic-cases.md). Run `../agentpm-api/.venv/bin/python -m unittest discover -s scripts -p 'test_apds_*.py' -v` from the CLI root for structural and semantic-document checks, including all labelled examples and Git-visible bundle files. Existing focused Rust tests, stateful trigger regressions and the actual CLI example probe are recorded. User confirmed independent Claude contract/readability review complete with no remaining findings on **2026-11-14**; **M1C is complete**. Executable M2A corpus, cross-language semantic engines, hosted CI and publication are not claimed.

**M2A completion evidence (2026-11-14):** [Verification record](m2a-verification.md) maps T-APDS-03–14 to the [shared index](../../standards/agentpm/1.0.0/conformance/fixture-index.json), [Runner observations](../../standards/agentpm/1.0.0/conformance/runner-observations.json) and [public quickstart](../../standards/agentpm/1.0.0/conformance/README.md). From the CLI root, run `../agentpm-api/.venv/bin/python standards/agentpm/1.0.0/conformance/run.py` for 129 corpus/schema cases; `../agentpm-api/.venv/bin/python -m unittest discover -s scripts -p 'test_apds_*.py' -v` for 19 infrastructure/document checks; and `../agentpm-api/.venv/bin/python scripts/check_apds_cli_fixtures.py --cli target/debug/agentpm` for 41 actual lint positives and the real Knowledge-reader positive/truncated pair. The public bundle supports any Python environment with its pinned requirements, not a dependency on the Registry repository. Actual Rust/Python semantic-validator results remain M2B/M2C. User confirmed independent Claude review complete with no remaining findings on **2026-11-14**; **M2A is complete**. Hosted CI remains unverified.

**M2B completion evidence (2026-11-14):** [Verification record](m2b-verification.md) maps T-APDS-01–16/18/19 to actual Rust validation. From the CLI root, run `AGENTPM_APDS_RESULTS=target/apds-rust-results.json cargo test -p agentpm-cli --test apds_validation -- --nocapture`, then the portable `conformance/run.py --results target/apds-rust-results.json` using a Python environment with the pinned requirements. All 129 cases match; 14 targeted Rust integration tests and 20 Python infrastructure checks pass. [Developer commands and capability matrix](../../scripts/README.md) and feature-local lint docs explain scope and the actual-CLI probe. The prior M2A acceptance-probe claim is superseded by the recorded discovery/input corrections. Normal authoring defaults remain M3B; Python parity remains M2C. User confirmed Claude review passed with no findings and all CLI hosted CI jobs passed on **2026-11-14**; **M2B is complete**.

**M2C completion evidence (2026-11-15):** [Verification, parity and discrepancy record](m2c-verification.md) maps T-APDS-01–16/19 to independent Python validation of all 129 cases, matching actual Rust results, 39 additional native schema/requirement edges and whole-snapshot/source drift guards. From the Registry root, run `.venv/bin/python -B scripts/check_apds.py --cli-root ../agentpm --out target/apds-python-results.json --rust-results ../agentpm/target/apds-rust-results.json` after generating the Rust export at the pinned source commit; the feature-local `app/apds/README.md` supplies the complete setup and one-case inspection commands. Full local Registry regression passed (830 tests plus 331 subtests, 131 existing environment/opt-in skips). User confirmed Claude code review passed with no findings on 2026-11-15. User also confirmed Python CI passed on 2026-11-15. User supplied Claude’s completed nine-case direct Rust/Python comparison, with agreement on all compared conformance fields. The native `evaluated_rules` difference is documented and excluded from parity. [D06](d06-lockfile-compatibility.md) settles the pre-freeze compatibility policy; **the reviewed candidate is frozen and M2C is complete**. Public tag publication and M5A implementation remain separate. Publish/install and Runner integration are not claimed.

**M3A completion evidence (2026-11-15):** [Verification record](m3a-verification.md) maps T-CLI-01–03/06 to the actual CLI authoring suite and nine scaffold snapshots outside the standard bundle. Plain init equals explicit Agent, all eight kinds and both Knowledge modes lint, exported Skill manifests declare the standard, and invalid/duplicate inputs and existing-file conflicts fail before writes. Full local workspace regression passed (1,276 tests; 6 ignored), plus docs and APDS integrity/acceptance checks. [Developer commands](../../scripts/README.md#check-generated-package-scaffolds) explain running the suite. User confirmed independent Claude review passed with no remaining findings on **2026-11-15**. User confirmed all hosted CI passed on **2026-11-15**. The [manual runbook](manual-tests/CLI_M3A_MANUAL_TESTS.md) covers T-CLI-01–03/06 in disposable local workspaces; all 64 captured command expectations passed during builder replay. User confirmed all manual tests passed on **2026-11-15**, completing operator acceptance; **M3A is complete**. Coordinated publication/release remains separate.

### Suggested commands grounded in current repository structure

These are baseline commands, not proof that all projects currently expose the same runner. Codex should reconcile exact CI/build paths and add specific newly authored tests when implementing.

| Repository/root | Existing practical checks | Notes |
|---|---|---|
| `agentpm-dev/cli` root | `cargo fmt --all -- --check` · `cargo test --workspace` · `cargo clippy --workspace --all-targets -- -D warnings` | Workspace in `Cargo.toml` contains `crates/agentpm-cli`, `crates/agentpm-sdk`; if project CI uses feature flags/platform-specific profiles, record them too. |
| `agentpm-dev/registry` root | `python -m pytest tests` **if project test environment includes pytest**; otherwise invoke the runner established by Registry CI and record that command | Current repo contains `tests/test_publish_helpers.py`, `test_install_helpers.py`, `test_tar_validation.py`, `test_search_helpers.py`, etc.; add APDS parity/publish/Health cases accordingly. Confirm migrations via the actual Registry migration runner. |
| `agentpm-dev/website` root | `pnpm typecheck` · `pnpm lint` · `pnpm test` · `pnpm build` | Verified scripts in `website/package.json`; add Vitest/React Testing Library coverage and browser/manual snapshots. |
| Node/Python SDK repositories | Repo-native build/typecheck/test from current CI | Do not invent generic `npm test`/`pytest` when different CI is configured; record exact SDK consumer tests for Harness capability/version changes. |
| Standard contract bundle | A new deterministic fixture verification command chosen in M2 (run against CLI Rust and Registry Python independently) | **Codex must specify exact scripts/targets** in final implementation notes and make them CI-gated, not a prose-only checklist. |

**Baseline CLI manual shell commands** (replace package identities with actual staging, pinned published fixtures; never copy fake IDs from mockups):

```sh
agentpm --help
agentpm init --help
agentpm lint --help
agentpm install --help
agentpm run --help
agentpm harness --help
agentpm new --help

# Isolated empty directory; new default must be kind: agent
mkdir -p /tmp/agentpm-s2-default-init && cd /tmp/agentpm-s2-default-init
agentpm init
agentpm lint

# Repeat in separate clean directories for each explicit --kind value
# --kind agent|tool|skill|knowledge|memory|profile|loop|template
```

The `agentpm init` invocation and `agentpm lint` without flags are based on existing help, but Codex must inspect current behavior and adapt to actual optional prompts/flags. For locked, publish and Harness commands, use exact tested CLI interface from Stage 1+2, not an invented dry-run flag.

---

## Automated checks

### A. APDS contract and schema test matrix (M1A–M2C; S2-AC-01,03,04)

| ID | Test | Expected outcome |
|---|---|---|
| **T-APDS-01** | Validate authoritative bundle contains immutable versioned `README.md`, evolved existing schema, normative semantics, conformance README/index/fixtures | Correct v1.0.0 paths and links; no schema duplication/drift |
| **T-APDS-02** | Inspect schema `$id`, manifest `standard`, editor `$schema`, pinned asset location, source hash; no moving `main` URL as authoritative contract | Immutable version identity; offline validation works; **scaffolds emit the pinned versioned `$schema`**, not the `main` branch URL, while `standard` remains the only selector |
| **T-APDS-03** | Valid minimal Agent manifest with common fields, `kind:agent`, supported `standard`, **no `tools`, `loop`, `profiles`, `bindings`** | Intrinsically APDS-valid; no Harness claim |
| **T-APDS-04** | Valid scaffold/fixtures for all eight kinds using actual current schema field shapes | Pass; local manifest `name` distinct from namespaced dependency reference |
| **T-APDS-19** | Kind-specific APDS violation on each of the eight kinds (missing kind-required field, invalid kind-specific shape) | Diagnostic names the offending field and JSON path plus the stable rule ID; **never** a bare `/oneOf` verdict with the manifest echoed; built on Stage 1 M8's renderer, not a Stage 2 fork |
| **T-APDS-05** | Missing/blank/whitespace-only description, wrong selector id/version, invalid kind, unknown top-level key, malformed refs | Correct stable rule/structural diagnostic and nonzero lint status. Whitespace-only `description` is an **error**, not a warning, is enforced by the pinned schema in both Rust and Python with identical trimming, and is **not** additionally reported by the legacy CLI-side warning |
| **T-APDS-06** | Valid resolved Agent with global + phase Tool/Skill/Profile/Knowledge/Memory bindings (cases A, K, L) | Validate scope references and additive authored applicability; actual exposure tested in T-RUN |
| **T-APDS-07** | Bound global Skill → declared Tool, phase Skill → Tool, and direct + inherited same resolved Tool (cases B, C, J) | Valid resolved identities/scopes; no required duplicate binding or extra permission; Runner exposure tested separately |
| **T-APDS-08** | Authored Loop `tools:false`/`knowledge:false`/`memory.read:false`/`memory.write:false` with valid global/phase bindings | Loop restrictions have clear declarative meaning; blocked exposure verified in T-RUN, not by executing a validator fixture |
| **T-APDS-09** | Unknown binding phase, invalid Loop entry/transition/outcome, duplicate phase IDs, omitted outcomes with `on: "complete"` (cases D, O); supported checkpoint/limit/error-policy declarations | Validity and default outcome ID `complete` checked at applicable level; prompt/outcome generation and recovery remain Runner decisions |
| **T-APDS-10** | Profile `compatibility.requires.tool_use`/`recommends`, `required`/`preferred` behavioral constraints, and global/phase Profile bindings (cases E, K) | Structurally valid authored expectations and additive scope; hints/constraints never grant Tools; no prompt-order requirement or invented runtime-support violation |
| **T-APDS-11** | Memory `document`/`collection`/`sequence`, record schemas, retrieval/retention/capacity/governance, lifecycle operations, unbound-but-declared targets, `external`/`interval`/`record_count`/`capacity` (cases F, G, L, M) | Valid/invalid references and authored scope/trigger contracts; executing eligible operations or persisting records is a separate Runner test |
| **T-APDS-12** | Knowledge `context`/`vector` files, embedding/index identity, provenance and retrieval defaults; Template `files_root`/variables/dependencies/entrypoints/execution surfaces; Profile and Tool shapes | Schema, relationships and available packaged-file checks; no specific retrieval provider, `agentpm new` requirement or automatic entrypoint execution |
| **T-APDS-13** | Standalone Agent lacks referenced dependencies; Knowledge or Memory declaration examined without and then with required packaged files (case N) | Report completed scope truthfully; unavailable graph/content is unevaluated, while an actually supplied complete invalid package is a definite violation |
| **T-APDS-14** | New manifest unsupported standard and AgentPM historical missing-standard adapter, tested as separate suites | Unsupported does not fall back to a different APDS version; `legacy_inferred` is AgentPM compatibility state, never normative proof or retrospective declaration |
| **T-APDS-15** | Run the validator-applicable portion of the shared A–P fixture corpus through Rust and Python independently | Same expected semantic outcomes, levels and rule IDs where supported (human messages may differ); Runner-only cases are not validator parity failures |
| **T-APDS-16** | Mutate original unversioned schema or fixture file after bundling; verify CI synchronization/immutable contract guard | Divergence detected, immutable published contract not silently altered |
| **T-APDS-20** | **Tolerance release (M1A.1):** lint `standard` on all eight kinds; reject misspelled keys and missing kind-required fields; run `agentpm install <pkg>` twice and `knowledge build` twice with `standard` plus one extra opaque key (Knowledge uses a local schema override for that extra key); run `agentpm new` from a Template whose scaffolded Agents carry `standard`, with a misspelled-key rejection counterpart; verify strict dry-run publish archives, export and Memory build | Field preservation and byte-stable repeated rewrites; bundled root stays closed; generated Agents pass blocking validation; export and fresh generated roots do not emit `standard`; Memory build leaves manifest bytes unchanged. `knowledge build` writes by default; there is no `--write` flag. [Executed M1A.1 evidence](m1a1-verification.md). User confirmed Claude review passed with no findings on **2026-11-13**; M1A.1 complete |
| **T-APDS-18** | Place a permissive `schemas/agentpm.manifest.schema.json` in the working directory, and separately pass `--schema` (file and `http(s)` forms) to `lint` and `publish`; attempt to validate a manifest the pinned contract rejects | Override cannot yield `conformant`; result labeled non-authoritative; `publish` preflight cannot imply conformance from an overridden schema; no network fetch during routine validation |
| **T-APDS-17** | **Freeze-gate evidence:** confirm Stage 1 M2/M11A schema additions were merged before v1.0.0 froze, then validate a Template declaring `agentpm-harness` and a Tool declaring `runtime.dependencies` against the frozen contract | Both are **conformant** under v1.0.0; no need for a v1.0.1/v1.1.0 to accept legitimate Stage 1 manifests |
| **T-APDS-21** | **Human-first editorial review (M1B/M1C):** have Codex shorten and organize the APDS `README.md` and eleven-chapter `semantics.md`, then have Claude follow the documents as an unfamiliar technical implementer | Clear entry point, scannable rule IDs, understandable guarantees and freedoms, useful examples and fixture links; no unnecessary schema repetition, boilerplate or AgentPM-only engineering narrative. Record exact passages improved and remaining ambiguities; do not impose a word limit or omit real rules |

**Fixture inventory required:** map all sixteen cases A–P to standalone, resolved-composition, packaged-content validation and/or Runner interpretation. Include the published stateful trigger cases Q–T as Runner observations: start-armed/initially-above-threshold, no refire on unchanged count, rearm after a drop, and interval dormancy/baseline/completion reset; do not turn them into invalid-manifest assertions. Include positive/negative fixtures for each **validator-testable normative rule**; do not manufacture invalid manifests for advisory or execution-only semantics. Keep the AgentPM legacy adapter fixtures separate from the normative APDS corpus. Generated/no-dependency Agent and multi-version graphs remain essential.

**Implementer quickstart check (M2A, extended in M2B/M2C):** From a clean checkout, follow only `conformance/README.md` to install the documented prerequisites and run one case and the full available suite from the named working directory, without hosted services or credentials. Verify that the documented output and exit status match, including a passing test for an intentionally invalid fixture whose expected violation is detected. Confirm that an independent implementation can locate the inputs and expected results through the fixture index. M2A corpus checks must not imply semantic-validator or Runner coverage; repeat this check with the Rust and Python validator commands as M2B/M2C add them.

**Design/contract review check:** Claude compares `semantics.md` and fixtures against Phase 6/7 authored intent: additive scopes, Skill Tool inheritance, Memory operation versus direct access, Loop `complete`/policy, Profile behavioral constraints versus advisory capability hints. Current Harness behavior is evidence, **not automatic normative authority**. A JSON Schema pass or a technically exhaustive but unreadable document is insufficient.

### B. CLI authoring/init/lint (M3A–M3B; S2-AC-02,03,18)

- **T-CLI-01:** `agentpm init` default generates `kind:"agent"` with valid meaningful default name/description/version/standard and a **pinned versioned `$schema`** (not the moving `main` URL), with no residual "Missing $schema" warning; CLI scaffolds optional tools/loop/profiles correctly. `agentpm lint` passes. A Harness run with no Loop gives an accurate not-runnable explanation rather than a schema failure.
- **T-CLI-02:** Explicit `--kind` for all eight kinds, plus `agentpm export`'s generated Skill scaffold; each generated `agent.json` declares `standard` and passes its intrinsic lint; Tool kind retains Stage 1 scaffold corrections, correct runtime/entrypoint shape and safe behavior.
- **T-CLI-03:** User description with quotes, Unicode, backslash, escape/newline; JSON writer produces valid JSON or user-friendly validation without accidentally emitting invalid syntax. Invalid local names fail deliberately.
- **T-CLI-04:** Missing/unsupported `standard` in new authored manifest fails; optional legacy migration mode (if selected in D04) is opt-in, clearly marked, does not become default bypass.
- **T-CLI-05:** Lint diagnostics show stable rule identity and useful paths for invalid phase, Skill, Memory, Template or Tool; nonzero exits and machine-mode structures remain compatible.
- **T-CLI-06:** `init` doesn't overwrite existing project unexpectedly; Tool/Template/SDK/new/run/publish unaffected absent explicitly agreed changes.

**M3B local evidence (2026-11-16):** [Verification and D04 decision](m3b-verification.md) map T-CLI-04–06 and T-CLI-01–03 regressions to actual strict lint/build/inspect/publish paths, saved-build mutation rejection, legacy read-only diagnostics, historical installed inspection, human/JSON/NDJSON snapshots and an actual TTY check. Final `cargo test --workspace --no-fail-fast`: **1,287 passed, 0 failed, 6 ignored**, including deliberately updated Stage 1 completion-output goldens; expanded targeted authoring suite: **9 passed**. The same pinned evaluator is used; no standard bundle, Registry runtime, lock or SDK contract changed. User confirmed full Claude review passed on 2026-11-16. User confirmed all hosted CI passed for the reviewed implementation on 2026-11-16. The [local-project manual runbook](manual-tests/CLI_M3B_MANUAL_TESTS.md) has 17 visible inputs and a passing 55-command builder replay. User confirmed all manual tests passed on 2026-11-17; **M3B is complete**.

### C. Registry independent finalize, rollout, and security (M4A–M4B; S2-AC-04,05)

- **T-PUB-01:** Valid APDS 1.0.0 new Agent Package and every other kind can publish via normal CLI; Registry independently reads staged bytes and validates before finalize.
- **T-PUB-02:** Custom/raw client bypasses CLI and sends invalid JSON/unsupported selector/wrong metadata with syntactically valid init request; Registry rejects before release visible.
- **T-PUB-03:** Metadata declares one name/kind/version/standard, embedded tar `agent.json` declares another; Registry rejects with precise classification and rollback/cleanup.
- **T-PUB-04:** Valid new version of old legacy package **must** include supported standard; old historical version remains installable unchanged with same digest and signature.
- **T-PUB-05:** In-flight publish session created before strict gate but finalized after cutoff follows **documented server policy**; cannot change cutoff by client timestamp; no unintended inaccessible artifact.
- **T-PUB-06:** Multi-artifact Tool release from Stage 1: validate authoritative embedded manifest for each relevant target/release record while preserving target metadata, scan, signer and atomic finalize semantics.
- **T-PUB-07:** Authorization/visibility/namespace-signing policy, malware and stored-byte verification continue to protect finalize; APDS conformance does **not** grant publish permissions.
- **T-PUB-08:** Resolver/private/transitive dependency context limited or unavailable yields truthful incomplete or explicit failure according to documented policy; not “fully verified” without graph evaluation.
- **T-PUB-09:** In M4B, preserve existing CLI published-url success output and give old incompatible publishers explicit upgrade guidance naming the **concrete minimum CLI version** (the M1A.1 tolerance release), with matching feature-local MDX migration/update instructions. In M9B/M10A, verify shared package-detail upgrade guidance matches that documented floor across all eight kinds and selected legacy/new versions; publishing requirements must not imply historical installs stopped working or establish Runner readiness. Package-page presentation is not an M4B acceptance prerequisite.
- **T-PUB-10 (M4B activation gate):** Compare enforcement off/on for the most dependency-heavy realistic Agent Package and Template, representative large compressed/expanded payloads, repeated publications of the same dependency set, and planned concurrent finalize load. Record the actual inventories/sizes, root/dependency GET counts and downloaded bytes, cumulative extraction work, peak temporary disk/RSS, elapsed finalize time, cleanup after success/failure, and configured worker/proxy timeouts. Establish a measured operating envelope and headroom, or record and verify mitigation before activation. Dependency inspections are sequential within a request, but accumulate latency/work and overlap the retained root snapshot/extraction; concurrent requests multiply resource demand. The 256-node/16-MiB metadata bounds and per-artifact byte caps do not establish an aggregate request-byte budget. Request-local cache hits require the same kind/identity/selector; different selectors may re-download the same selected version, and repeated publications have no cross-request cache. Exercise both finalize paths; the single-archive root-read count is not the multi-target baseline. M4A functional tests are not capacity evidence. **Operator-approved execution adjustment (2026-11-19):** use an isolated local Linux Docker stack constrained to 0.5 CPU / 512 MB RAM instead of provisioning another Render service. Run the real application, migrations, authentication, signatures and HTTP publication paths against disposable PostgreSQL/Redis and Moto S3; test hooks measure storage/extraction and bypass rate pacing solely for load generation. Preserve the measurement requirements above. Explicitly review architecture/CPU, disk/network/S3-emulator and Render proxy differences; local success is not exact Render equivalence or approval of the advertised maximum. Confirm production worker/timeouts and obtain the separate activation approval before controlled small production smoke checks. See the [single-command runbook](manual-tests/REGISTRY_CAPACITY.md).

**M4A completion evidence (2026-11-18):** [Actual archive, PostgreSQL/Pyway, HTTP and regression results](m4a-verification.md#s2-ac-05-and-test-plan-mapping) map T-PUB-01–03/06–08 and S2-AC-05. Local suite: 1,050 passed, 7 unrelated opt-in skips, 347 subtests passed. All eight kinds are service-tested; the operator also confirmed all real-local API/CLI manual tests passed on 2026-11-18. User confirmed full independent Claude review passed with no remaining findings on 2026-11-17; user confirmed all hosted CI passed on 2026-11-17. The [real-local M4A runbook](manual-tests/REGISTRY_M4A_MANUAL_TESTS.md) covers raw API and ordinary CLI publication; its saved acceptance summary records 36 passing cases. **M4A is complete.** T-PUB-04/05/09–10 rollout/capacity gates, real production inventory and enforcement activation remain M4B.

**M4B builder evidence (2026-11-18):** [Rollout/history compatibility matrix and commands](m4b-verification.md) cover T-PUB-04/05/09 using both actual finalize services, real disposable PostgreSQL, verified tar bytes and the actual Flask audit command. Full Registry suite: **1,071 passed, 7 unrelated opt-in skips, 347 subtests passed**. The real local database was inventoried read-only; Claude’s migration/security design approval is granted on the local evidence. The user confirmed full Claude review complete with no new findings on 2026-11-18. User confirmed all PR CI passed on 2026-11-18; the CLI build and all four Resolver Contract native targets were independently verified. The user subsequently confirmed all three preparation PRs and CLI main/post-merge CI passed on 2026-11-18. On 2026-11-19 the user confirmed production inspection/backfill verification: 138 `legacy_inferred` versions, zero remaining backfills/missing versions/immutable-reference changes, enforcement false. T-PUB-10 measured capacity and the separate Release Band 1 activation approval/controlled rollout remain outstanding; no enforcement activation is claimed.

**M4B status:** Implementation, independent review and PR CI are complete. Actual production execution of the prepared inspection/capacity/activation procedures belongs to Release Band 1, as agreed; its unchecked gates remain required before enforcement and band closure.

**T-PUB-10 local measurement (2026-11-19):** the operator-approved single-command Docker run completed 100 finalize attempts with the expected results, both protocols/settings, real-example and synthetic graphs, larger compressed/expanded payloads, repeat publications, two concurrent clients, rejection cleanup and controlled worker timeout. Peak cgroup memory was 306.04 MiB under the 512 MiB ceiling, with no OOM/unplanned restart or sequential temp-file residue. [Full evidence and explicit local-to-production limits](release-band-1-readiness.md#local-capacity-measurement-completed--2026-11-19). Ten evidence/safety regressions and harness static checks pass. Claude independently approved this measured envelope on 2026-11-19, requiring safe orphan reclamation before activation. The follow-up representative run covers actual SIGKILL during root/dependency extraction (102 expected outcomes, 333.90 MiB peak, zero residual temp bytes), including named snapshot recovery and a live Redis probe with normal Gunicorn hooks. Production configuration confirmation, cleanup review/CI/deploy and separate activation approval remain required; no activation is claimed.

**Release Band 1 execution:** Follow the [ordered production rollout](tasks.md#ordered-production-rollout). Review and hosted CI precede deployment; deploy the Registry audit command and matching MDX with `APDS_PUBLISH_ENFORCED=false` before running production inventory/archive inspection and any reviewed metadata backfill in Render. Keep enforcement off until production findings and the approved T-PUB-10 local Docker measurements and their production limitations are reviewed. Then pause/drain publishing, activate all workers consistently, and capture controlled production T-PUB-04/05/09 and bypass/atomicity smoke evidence. Production inspection is a pre-activation gate, not a prerequisite to deploying the code that provides it. Local/hosted functional passes alone do not close the release band.

**Release Band 1 final acceptance:** independent review, hosted CI, releases, production history preservation, reviewed local capacity envelope, activation and operator-run production smoke are complete. The operator requested a quick final API scope: actual missing-standard reserve/upload/finalize returns 422 with `APDS-ID-001 /standard` and the concrete CLI floor, followed by rejected-version resolution failure. The saved `quick-api-results.json` was independently checked locally. Both protocols published valid versions and clean verified installs passed. Completed retries, release-protocol negative cases and cutoff/staged-session policy retain reviewed local/PostgreSQL/CI coverage rather than additional production execution. [Final closure and evidence limits](release-band-1-readiness.md#release-band-1-closed-final-quick-production-api-pass) records the explicit scope adjustment; Release Band 1 is closed and enforcement remains enabled.

### D. Resolve/install/lock integrity and `--frozen` (M5A–M5B; S2-AC-06,07)

- **T-LOCK-01:** Stage 1 lock v4 retained if feasible; APDS `{id,version}` plus declaration provenance roundtrip without dropping data or older/future unknown-version protections.
- **T-LOCK-02:** Clean install explicit Agent root with transitive Skill→Tool, Knowledge, Memory, Profile, Loop; frozen clean reinstallation reconstructs identical kind/name/version/digest closure.
- **T-LOCK-03:** Direct Skill install and frozen replay preserve **Skill**, not accidentally Tool; direct Tool and Template paths unchanged.
- **T-LOCK-04:** Authored dependency semver/range no longer satisfied by frozen pin → fail before state mutation; hidden transitive closure or missing lock entry → fail explicitly.
- **T-LOCK-05:** Registry artifact checksum mismatch and tampered local cache fail securely; never accidentally accept a different digest as matching.
- **T-LOCK-06:** Agent with **no dependencies** resolves/installs successfully; repeated normal/frozen install is stable/no-op as appropriate.
- **T-LOCK-07:** Unsupported APDS standard, bad release/provenance conflict and legacy inferred selected release produce honest results and preserve old installability.
- **T-LOCK-08:** Stage 1 portable Tool target selection and release/artifact identity remain correct on supported architectures (run target-specific test suites only where runners exist).

**M5A completion evidence (2026-11-20):** [Evidence and commands](m5a-verification.md) map T-LOCK-01/05/07/08 to extended-v4 roundtrips, real install/regeneration and clean frozen metadata replay, embedded identity/selector conflicts, cache tamper/recovery, existing release/provenance/target tests, and actual published SDK 0.1.17 plus released CLI 0.1.46 compatibility probes. User confirmed Claude review passed with no remaining findings on 2026-11-20. The [manual runbook](manual-tests/CLI_M5A_MANUAL_TESTS.md) and four isolated helper/CLI replays are prepared. User requested manual testing **before** pushing and running hosted CI, and supplied its passing **38-result** real-local audit on 2026-11-20. User subsequently confirmed all hosted CI passed on 2026-11-20; **M5A is complete**. Reader-first release and SDK CI ref cleanup remain Release Band 2 gates. Broader closure/range/empty-Agent acceptance remains M5B.

**M5B completion evidence (2026-11-20):** [Verification and exact commands](m5b-verification.md) map S2-AC-07 / T-LOCK-02–06 to real CLI loopback tests for complete multi-kind replay, direct Agent/Skill and local Skill, multi-Agent/version coexistence, transitive constraints, exact root edges, absent pins, bad kinds/digests, cache repair and unavailable Registry, legacy v1 Tool and v2/v3 locks, and repeated dependency-free Agent/workspace installs. Frozen failures preserve installed and source/lock bytes. Existing M5A/provenance/native regressions remain required. The user-requested Node smoke timeout adjustment is test-only and passes 24 repeated runs across eight concurrent processes. Final Rust workspace: **1,332 passed, 0 failed, 6 opt-in ignores**; all **10 native Python environment tests** also pass, as do formatting, Clippy, five docs tests with 166 subtests and contract drift checks. Focused actual CLI empty-Agent smoke passed; user confirmed independent Claude review passed with no findings on 2026-11-20. User confirmed all hosted CI passed on 2026-11-20. The [M5B runbook](manual-tests/CLI_M5B_MANUAL_TESTS.md) is prepared with 51 command expectations and five passing builder checks, including actual shell-block replay against isolated HTTP fixtures and independent publisher validation of CLI-built/signed new archives. All 28 shell blocks parse. The user subsequently supplied the passing **51-result** real-local manual audit. All saved command exits, intended negative messages, byte/request proofs and current project locks/payloads were independently checked from files, without new API/DB calls. **M5B is complete**; reader-first rollout and M6 Runner acceptance remain separate.

### E. Harness and SDK compatibility/preflight (M6A–M6B; S2-AC-08,09)

**M6A builder evidence (2026-11-21):** [Verification and D20 interface decision](m6a-verification.md) covers T-RUN-01–04,07: 17 actual CLI integration tests, interactive/bootstrap and older-report tests, TUI rendering, full execution regressions, 1,353 passing workspace tests and all 10 native environment regressions. APDS/SDK drift guards, Clippy, formatting and docs checks pass. A real CLI-generated minimal Agent smoke confirms `conformant / not_runnable / not_evaluated` without source/lock mutation or Registry/model requests. User confirmed independent Claude review passed with no remaining findings on 2026-11-21, following both diagnostic corrections. User confirmed all hosted CI passed on 2026-11-21. The [manual runbook](manual-tests/CLI_M6A_MANUAL_TESTS.md) is prepared with 26 command expectations and four TUI checks; four builder checks pass, including actual shell-block and PTY replay. User supplied the passing 26-result audit and four TUI observations on 2026-11-21; all saved results and source hashes were independently rechecked, with the earlier builder recovery disclosed in verification. **M6A is complete.** M6B still owns exact runtime binding and cross-SDK parity; no full S2-AC-08 or Release Band 2 completion is claimed.

**M6B builder evidence (2026-11-21):** [Verification](m6b-verification.md) maps T-RUN-01,05–09 and S2-AC-08/09 to exact selected-graph snapshots across six Component kinds, real version-marked Tool execution through both SDKs, unchanged response envelopes/protocol, absence/empty advertisement distinctions, and the A–T Runner-observable interpretation subset. Rust workspace 1,359 passed; native environment tests 10 passed; Node 119 passed and Python 120 passed, each with two existing optional skips. All twelve new SDK cases execute locally, including actual CLI comparisons. [D13](m6b-description-decision.md) retains current prompts after the reproducible deterministic comparison; model-quality/token/cost limitations are explicit. User confirmed Claude review passed with no remaining findings on 2026-11-21, including the D13/D20 choices and direct candidate-suppression guard assertions. User confirmed all hosted CI passed on 2026-11-21 after the Windows corrections and macOS rerun. User supplied the passing 30-result manual audit and both TUI observations on 2026-11-21; all saved evidence and pinned hashes were independently rechecked, completing M6B. Release Band 2 remains separate. No release or full APDS execution certification is claimed.

- **T-RUN-01:** Standard compatibility advertised consistently by CLI, TUI, headless/machine preflight and Node/Python SDK wrappers; Harness protocol and APDS version dimensions separate.
- **T-RUN-02:** Valid minimal Agent lacking Loop reported **APDS valid but not Harness-runnable**; not falsely classified as APDS-invalid.
- **T-RUN-03:** Unsupported APDS declared version fails supported-Runner preflight with precise diagnostic, not a lower-level unknown shape error.
- **T-RUN-04:** Noninteractive/headless missing provider/model returns not ready with an actionable message; no TTY prompt assumed. Interactive bootstrap retains normal prompt behavior.
- **T-RUN-05:** Multi-Agent workspace with the same Component identity at multiple locked versions uses the **intended exact dependency version** for each Agent/phase; direct/Skill-inherited Tools and Memory operations checked.
- **T-RUN-06:** Phase access rejects bound Tool/Knowledge/Memory where Loop forbids it; approval gating remains enforced; Profile hints never create capabilities. Preserve the reviewed M1C/Phase 7B lifecycle boundary: Memory read/write flags restrict direct Agent access but do not themselves prohibit eligible, separately bound and authorized lifecycle operations on declared targets. Verify that operation authority does not expose those targets directly, and that unbound/out-of-phase/ineligible operations remain restricted. These are Runner checks, not invalid-manifest assertions.
- **T-RUN-07:** Historical valid Runner outcomes, `$end`/`$abort`/`$handoff`, implicit completion, checkpoint, retry, memory operations, TUI/headless trace/events remain intact.
- **T-RUN-08:** D13 top-level Agent description prompt A/B: capture deterministic/runnable comparison cases with/without description, model/token/cost/quality notes, selected recommendation and regression for retained behavior. **Evidence and decision**, not necessarily code change.
- **T-RUN-09:** Run the execution/capability-observable subset of APDS cases A–P and the stateful trigger cases Q–T with a supported Harness configuration: inherited/global/phase Tools and Loop denial, repeated Tool paths, additive Profile applicability without a mandated prompt order, direct Memory access versus operation-mediated unbound targets, phase-limited operation eligibility, uninvoked `external` trigger, and implicit Loop outcome `complete`. Check only features the Runner claims to support; unsupported capability is a compatibility result, **not** proof that the artifact is invalid.

### F. Health model and detail pages (M7A–M10B; S2-AC-10,11,12)

**Post-release disclosure regression (2026-11-29 UTC):** [Fix verification](disclosure-overflow-fix.md) reproduces Template commands and both Tool raw schemas widening the page before correction, then checks expanded layouts at 320/390/768/1440, full internal scrolling, preserved text and 40 exact command copies. The focused 23-test suite, typecheck, lint and formatting pass. Web delivery/redeployment and a production recheck remain pending for this patch; completed earlier milestone CI does not claim coverage of the new change.

**M10B builder mapping (2026-11-28 local / 2026-11-29 UTC):** [Verification](m10b-verification.md) maps T-HEALTH-01–05/T-DETAIL-05 to shared production Health routes/components, exact response-identity tests, safe rule-only findings, per-target coverage and qualified cryptographic statuses. Actual API aggregation JSON is parsed by the web; synthetic browser adapters are explicitly separate from live private/Runner acceptance. Python Health links to the exact Overview disclosure, Tool-only target support is omitted for other kinds, and unsupported global checks/empty times are absent. The owner confirmed final visual acceptance, Claude review passed with no findings and all hosted CI passed. **M10B is complete.**


**M7A builder mapping (2026-11-22):** [source matrix](m7a-health-evidence-inventory.md) and [executed checks](m7a-verification.md) cover T-HEALTH-01/03 at the source/design boundary. New Registry source probes exercise selected-version material, incomplete/inferred/absent evidence, scan coverage/progress, access denial and identity metrics; existing Rust provenance tests supply actual cryptographic negative cases. Existing eight-kind Security tests remain green. Future Health aggregation/rendering, safe private-dependency projection and T-HEALTH-02/04/05 are not claimed by this audit. User confirmed independent Claude review passed with no open findings on 2026-11-22; user confirmed hosted CI passed on 2026-11-22, completing M7A.

**M7B builder mapping (2026-11-22):** [implementation and executed evidence](m7b-verification.md) cover T-HEALTH-01–05 at the Registry/data boundary: eight kinds with recent/legacy releases, actual statement/key-set crypto, observer requirements, expiry/cache degradation and renewal, real signed-publication/SQL/HTTP checks, safe private dependency projection, full digests, scan times/coverage and selected-version dates. Final local Registry suite: 1,200 passed plus 350 subtests; 11 existing environment-dependent skips are disclosed. Browser rendering and screenshots remain M10B work. User confirmed independent Claude review passed with no findings on 2026-11-22; user confirmed hosted CI passed on 2026-11-22. The renewed key set is deployed and independently verified from the public endpoint; the user supplied a successful strict signature/attestation install result, completing the renewal task and M7B. This config-only deployment does not deploy M7B code.

- **T-HEALTH-01:** Universal evidence derives from actual release APDS/signature/attestation/scan/digest/license/date data; missing/legacy/incomplete/unsupported/unknown statuses reflect authority. Stars/downloads remain **identity-level**.
- **T-HEALTH-02:** Tool architecture/OS/runtime signal and each of seven other kinds' relevant compatibility/contract signals render or correctly `not applicable`; no universal Tool-platform warning for Profiles/Loops/Templates.
- **T-HEALTH-03:** Signature present but unverified, scan unknown, attestation absent, advisory compatibility, outdated release, inferred APDS → never a green “safe / fully verified” or universal score.
  For M7B/M10B, also test observer attribution: Registry-reported checks carry their observer/check/trust context; missing context cannot yield verified status. Every public verified label and accessible name identifies the observer and check, including compact badges; tooltip/drill-down-only attribution fails. Local verification instructions do not imply an observed local result, and no bare “Verified” badge is permitted.
  M7B must also exercise an expired root-signed key set with a controlled clock before/at/after expiry and a previously cached verified result. Current attestation status becomes unknown/not evaluated with an expired-trust reason; it must not remain fresh verified, imply invalid package bytes or change unrelated signals. A renewed authenticated set permits a new observer-attributed verification after the check runs. Reuse existing verifier expiry tests; preserve strict CLI fail-closed behavior. Production key-set renewal before the recorded `2026-12-07T22:31:48Z` expiry is a separate operator task, not something these fixtures perform or certify.
- **T-HEALTH-04:** Switch versions on same package; signals and `agent.json`/standard links change with selected version, while stars/publisher identity remain identity-level.
- **T-HEALTH-05:** Public vs private evidence: anonymous view cannot leak private Component/dependency/maintainer data through Health, composition graph or featured cards.
- **T-DETAIL-01:** Valid Agent with multi-kind direct and Skill-inherited/transitive deps shows correct exact names/versions/link targets and clear relationships in Overview.
- **T-DETAIL-02:** Agent without Loop/deps displays a truthful useful Overview and disables/explains Harness action; no empty graph crash or fictitious phase.
- **T-DETAIL-03:** Nonlinear Loop (branch, cycle, `$handoff`/`$abort`) renders accurately or meaningful fallback; display of Loop tools and approvals reflects actual bindings/access.
- **T-DETAIL-04:** Distinct “View agent.json” opens selected version's raw manifest and “View APDS specification” opens immutable supported version route; unavailable/legacy link behavior honest.
- **T-DETAIL-05:** All kinds preserve their dedicated previous inspection fields/tabs, plus appropriate Health/APDS details; no flattened generic card regression.
- **T-DETAIL-06:** Versioned APDS route links pinned schema/semantics/fixtures and cannot fetch attacker-controlled arbitrary URI from package manifest.

**M8A builder evidence (2026-11-25):** [Verification and exact commands](m8a-verification.md). Reference-route tests cover frozen-byte hashes/build rejection on drift, all chapter/rule anchors, pinned resource links, keyboard focus/disclosure controls, unknown-version noindex/404 behavior and absence of fetches. Shared shell/Security tests exercise all eight kinds and selected-version changes, keeping legacy inference, declarations and scoped Registry-recorded evaluation separate. Raw-manifest route tests cover intact selected records, exact-version-only requests, authorization failures, malformed/upstream responses and private/no-store/noindex headers. The review correction additionally pairs Security/Health decisions for 22 stored-evidence cases and prevents the web from falling back to raw `apds_validation` when the safe projection is absent/rejected. These satisfy the scoped T-DETAIL-04/06 builder checks. User confirmed independent Claude review complete with no new findings and all hosted CI passed on 2026-11-25. The user supplied the passing [local browser/API audit](manual-tests/WEB_M8A_MANUAL_TESTS.md) on 2026-11-25 (11 fixtures, 60 local GETs, seven browser observations and qualified private-access evidence). Saved input/implementation pins, responses and observations were independently rechecked. **M8A is complete**; coordinated production deployment remains with Release Band 3.

### G. Website IA, featured, search and content accuracy (M8A–M14B; S2-AC-13–17)

- **T-WEB-01:** Homepage primary heading/value line, hero example and top CTAs communicate Agent Package/AgentPM and lead to real links; Component and Template paths present but secondary.
- **T-WEB-02:** M11A landing/hero selection is owner-chosen and pinned to an exact Agent Package version; it **changes without editing React presentation code**. Changing Trending, metrics, publication dates or publishing a newer version must not change the configured selection. Missing/removed/private selections produce an honest empty/fallback state without substituting another package. Namespace publisher pins remain separate; no Explore featured placement is added in M11A.
- **T-WEB-03:** Featured and Trending distinct sources; text-query search relevance unchanged, no arbitrary Agent Package rank boost, no dependency inherited installs/stars in Trending.
- **T-WEB-04:** No-query `/explore` shows the approved populated cross-kind Trending rows with an honest low-activity fallback and clear category pathways, not a featured-Agent-first gallery; filtered query preserves Stage 1 query URL, facets, sort, result counts, cursor back/forward and private/public authorization.
- **T-WEB-05:** Kind facets and cards convey Agent Packages vs six Components vs Templates/Namespaces; show real per-kind metadata with sane unavailable fallbacks.
- **T-WEB-06:** Namespace public/private, publisher pins **of any kind**, scoped search/filter/sort/cursor, recent-activity links, signing copy and grouped counts remain accurate.
- **T-WEB-07:** Agent Package Card variants share actual identity/description/version/composition/provenance data; mobile truncation/accessibility/OG dimensions acceptable, no false “production ready”.
- **T-WEB-08:** APDS reference, category explainer, pricing and existing detail routes: canonical/index/robots/sitemap/OG/social previews and noindex Explore-query boundaries match Stage 1 behavior; no duplicate indexable parameter URLs.
- **T-WEB-09:** Pricing correctly reflects public packages/Components free, private namespace plans, Team sharing. Checkout/login unchanged and public Explore accessible.

**M14A builder evidence (2026-12-01):** [D18 and S2-AC-17 mapping](m14a-verification.md)
records the educational route, SSR definitions/reading order, selected public
release example and missing/sparse cases, contextual links, exact human kind
labels, canonical/index/social/sitemap contracts and unchanged public/billing
access. Full web suite: **1,007 tests / 129 files**; typecheck, lint, production
build and native formatter pass (five existing lint warnings). The changed MDX
compiles and documentation links resolve to real source pages. Twelve local
production-browser cases cover Chromium/Firefox/WebKit at 320/390/768/1440:
layout/prose floor, matching Landing hero gap, direct and clicked anchors, and
homepage thesis arrival/Back. This is anonymous browser-engine evidence, not
native gesture, authenticated billing or newcomer comprehension acceptance.
Claude review passed with no findings and owner visual inspection passed
(user-confirmed 2026-12-01). The user also confirmed the reader comprehension/copy
item complete. All hosted CI passed (user-confirmed 2026-12-01); **M14A is complete**.
M14B owns the remaining pricing/SEO portions of S2-AC-17.

**M14B builder evidence (2026-12-07):** [D18 / S2-AC-17 mapping](m14b-verification.md)
records the final local production build, 1,045 web tests, focused docs checks, actual
all-kind SSR metadata/image responses and the synthetic catalog probe. Negative cases
cover private/missing/wrong-kind subjects, unknown variants, variant-specific ETags,
conditional eligibility, docs/sidebar/blog feed outages and upstream versus renderer
failure diagnostics. Account-provider submissions are mocked in native tests; the real
browser check deliberately blocks writes and does not claim live Clerk form acceptance.
Zack approved visual inspection and reported auth works (2026-12-07). The formal live
form/focus-visibility smoke is deferred to the explicit Release Band 4 checklist item
at his request. Claude review passed with no findings and all hosted CI passed
(user-confirmed 2026-12-07). **M14B is complete**; deployed release checks remain open.

- **T-WEB-10:** Visual regression reference from actual current site: brand tokens/elevation/floating cards/icons preserved except where the signed D21 list deliberately adopts or adapts a mockup treatment; mockups never the source for copy or any displayed value; color contrast, keyboard, narrow viewport and text overflow checked.
- **T-WEB-12:** Global layout and shell (M8B.1). Assert exactly **one** implementation of each global element — header (anonymous and authenticated variants), page canvas, section card, kind tokens, grid primitives, footer — with no competing second implementation anywhere in the codebase. Verify global search in the header does not regress Stage 1 search behavior, query URLs, facets or cursor state. Verify SSR metadata, canonical links and robots behavior from Stage 1 M7 still hold on every migrated route. Confirm the shipped per-kind tone assignment and the generated per-package identity gradient are preserved unchanged (and centralized rather than re-chosen); confirm identity surfaces (Card, Explore results, detail identity, composition nodes) render generated avatars with kind carried by tone/label alongside, while category surfaces (facet rail, kind filters) may use compact glyphs and no glyph stands in for a specific package's identity; confirm the signed **D21** adopt/adapt/reject list exists and predates implementation, and produce a **token-by-token diff annotated against that list** — every adopted treatment named on it, nothing adopted that is not — alongside before/after screenshots of the live production site at desktop, tablet and narrow widths. Check header nav collapse, facet rail behavior, card reflow, keyboard focus order, visible focus states, ARIA labels on icon-only controls, and reduced-motion handling. Confirm the recorded route adoption order matches what actually shipped, and that any route still on the old shell is explicitly named with a migration owner.

**M8B.1 builder evidence (2026-11-26):** [Approved D21](m8b1-d21-adoption.md) predates implementation; Zack explicitly retained the hero grid/washes. [Verification and token diff](m8b1-verification.md) map the shared shell, targeted readability audit, route adoption and local evidence. Local checks include 448 web tests, typecheck/lint/build, 5 docs tests with 173 subtests, and actual Chrome keyboard/navigation/search/landmark checks at 1440/768/390/320. The APDS SSR comparison retains all text, 83 IDs, 111 links, canonical and robots. Production before/local after and qualified SSR primitive captures are retained; independent Claude review passed with no remaining findings, as confirmed by Zack on 2026-11-26; Zack also confirmed all hosted CI passed on 2026-11-26. M8B.1 is complete; the deployed after capture remains a Release Band 3 action. No production deployment or real signed-in session is claimed. Owner amendments now include the full active footer with centered horizontal narrow groups/one SDKs link, integrated search with Explore’s dedicated field, terminal chrome, viewport-wide detail/landing bands and restored two-row mobile navigation/type/spacing/white brand. Final local evidence is under `assets/m8b1/owner-corrections/`. Review regressions additionally check APDS native pre-hydration hash offsets, normal hydrated hard loads and in-page rule links at 1440/1024/1023/768/390/320, plus empty selected-category browsing and explicit default header-search telemetry.

- **T-WEB-11:** README embedded Card investigation D16 yields realistic snippet/prototype/decision, tests pinned-vs-latest/private/auth/cache/OG if implemented; if deferred, verify explicit future task and no broken embed UI shown now.
- **T-WEB-13 — intent and history restoration:** Use actual navigation through landing → catalog → detail and back, namespace → detail, detail tabs/versions, docs/APDS anchors and account routes. Assert top for a new unfragmented page, correct revealed/cleared target for explicit fragments, and saved reading position/UI state per history entry (including repeated identical URLs and URLs containing an old fragment). Directly selecting a detail tab, including its current tab, or an in-content same-package tab link aligns its content start below all sticky bars; changing the package version through either header selector retains tab/query and starts at the page top (owner clarification, 2026-12-08); browser Back/Forward restores that tab entry's reading position. Direct catalog Next/Previous aligns the new results start below the global header; Back restores the old reading position. Preserve pending result/summary geometry to avoid a late shift. Exercise keyboard and pointer activation, query/filter/pagination changes, reload, cross-tab refocus, empty/error and delayed-content cases without changing Stage 1 query/cursor/auth semantics.
- **T-WEB-14 — arrival stability and native gestures:** Instrument intent, native/persisted history state, scroll changes and relevant layout shifts. Assert correct position from first destination paint through settling with filmstrip/video, not only a final coordinate. Test cold/warm browser cache, delayed fonts/images/data, long/short pages and user scrolling during load. Cover Chromium, Firefox and WebKit at narrow/tablet/desktop widths; explicitly run real Pixel/Android and iOS Safari swipe-back/forward with normal and restored-page paths, recording actual device/OS/browser versions. **Intermittency acceptance:** reproduce the owner’s same-page-pair/start-position sequence repeatedly before and after the fix (at least 30 automated cycles per available browser and 10 native gesture cycles per real device). Record per-cycle expected/actual position, timing and failures/attempts; separate identical cycles from cache/timing/history variants and fresh/reused sessions. Predeclare additional run lengths from the baseline failure rate, retain failures, and require zero unexpected application-controlled restoration failures in the declared acceptance runs. One passing navigation or a retry-until-green result cannot close this test; missing native runs stay unverified. Keep browser-owned preview limitations distinct; no mobile-emulation or synthetic popstate claim substitutes for native gesture acceptance.

M12C execution evidence and exclusions are recorded in [verification](m12c-verification.md). Run the [native-device checklist](manual-tests/m12c-navigation.md) for Pixel/iOS acceptance; browser viewport and scripted Back evidence do not close that gate.

- **T-WEB-15 — site-wide rendered contrast:** Inventory every route family and relevant default/hover/focus/selected/loading/empty/error/disabled state. Check actual text, placeholders, code and non-text controls/statuses against rendered gradients/alpha/backgrounds, using applicable WCAG 2.2 A/AA thresholds and legitimate exceptions. Retain stable capture geometry, measurements and representative screenshots; reproduce actual defects before/after shared primitive/token fixes. A homepage pass or token-only audit does not cover the whole site.
- **T-WEB-16 — site-wide usable interaction:** Test full keyboard traversal/operation, visible unobscured focus, nested scroll access, dialogs/Escape/focus return, disclosures/tabs, accessible names/labels/errors/status, headings/landmarks/tables/images, zoom/reflow/touch targets and reduced motion. Include manual screen-reader journeys with named tools, real versus simulated signed-in states and third-party boundaries. Automated scans supplement manual coverage; document unexecuted cases and dispositions, preserve billing/auth/publication behavior, and rerun M12C navigation regressions after fixes.

M14C execution and applicable-criteria matrix are recorded in [verification](m14c-verification.md)
and [D23](m14c-d23-accessibility.md), with before/after reports under `assets/m14c`.
The owner accepted the follow-up VoiceOver checks (profile dialogs, cross-tab
metadata and complete publication phrases) and visual presentation. The
[operator checklist](manual-tests/m14c-accessibility.md) retains the reproduction
procedure; exact browser/version and individual journey details were not supplied. Owner acceptance covers the first Feedback/copy/At a Glance
fixes and representative Chrome narrow/high-zoom views; exact native zoom levels
were not reported. Three-engine keyboard/Back checks,
axe/AX snapshots and simulated text enlargement are explicitly bounded evidence;
they do not substitute for those manual checks or the deployed Release Band 4 gates.

M14C is complete: owner VoiceOver/visual acceptance, Claude re-review with no
findings and all hosted CI are user-confirmed. Existing Release Band 4 deployed
checks and the rerun responsibility below remain open.

**Ongoing regression policy:** T-WEB-15/16 browser checks are operator-run, not
hosted CI gates. The builder reruns the declared matrix for each release band
shipping web changes and affected checks after styling/interaction edits (full
matrix for shared tokens/primitives). Zack owns acceptance and explicit exceptions.
Inspect report contents, capture errors and inventory coverage; the main scan can
exit successfully with findings. Follow the [maintenance procedure](manual-tests/m14c-accessibility.md#continuing-regression-responsibility).

- **M14B catalog-crawl capacity / Release Band 4 follow-up:** Use local/staging synthetic public packages and one client identity to exercise different IDs under paced and burst load, covering cold/warm/conditional images and competing public-read routes. Measure the current 30/second, 1800/minute shared budget, render concurrency, recovery and retry behavior. Separate upstream 429s from PNG 503s; warm image cache hits still require eligibility reads. Retain reproducible commands, rates, timing/cache evidence and a keep/tune decision based on capacity. Release Band 4 reviews that evidence and assigns Zack the first-week production-log check; no production load test or crawler exemption by User-Agent is implied.

### H. CLI help, onboarding, starter package and documentation v0.2 (M15A–M17F; S2-AC-18–22e)

- **T-ONB-01:** `agentpm --help` literally contains **Agent Package Manager** and **Agent Package Management**; command help accurately distinguishes `init`, `new`, `lint`, `install`, `publish`, `run` Tool and `harness` Agent Package; sample commands work.

  **M15A builder evidence (2026-12-08):** [Verification](m15a-verification.md) records nine noninteractive snapshots and real PTY comparisons (including `package`), parser checks for every displayed example, execution/strict lint of the five local scaffold examples, all-kind dynamic defaults, and hidden schema flags retaining preflight rejection without writes. Latest workspace/Clippy/docs checks pass: 1,366 Rust tests, six existing ignored. Registry placeholders are syntax-tested; no live starter or paid execution claim. The owner forwarded Claude's no-findings review of the earlier implementation; the accidental reset was recovered. The owner confirmed final re-review and all hosted CI passed on 2026-12-08; **M15A is complete** (owner-reported CI, not a separately fetched run/SHA).

- **T-ONB-02:** Complete Try journey anonymous browse → selected public Agent → install → configure real provider/model → Harness run with expected outcome; document time/cost/credentials and compare on supported clean environment.
- **T-ONB-03:** Build journey init Agent → compose minimal execution-ready dependencies/Loop → lint → publish (staging) → published Registry URL → inspect; don't promise default init is immediately runnable.
- **T-ONB-04:** Template journey browse → `agentpm new` → customize → supported execution surface → first successful run; Template is never mislabeled Agent Package.
- **T-ONB-05:** Starter Agent Package isn't flagship AgentPM Developer, needs limited credentials/calls/cost, use real published version or staged equivalent with representative fixtures; verify deterministic-enough expected behavior.
- **T-ONB-06:** AgentPM Developer CTAs visible only when real destination exists, otherwise safe manual/Template guidance; no nonexistent link/dead button.
- **T-ONB-07:** Future AgentPM Developer-stage handoff includes own idea → assisted build → lint/test/run → optional publish → share with Card, along with nonmandatory Developer and meaningful reuse goals; implementation explicitly deferred.
- **T-ONB-08:** Conduct lightweight unfamiliar-developer task walk-through: can explain artifact vs Component, APDS vs Harness vs Registry, identify readiness, install/run or create/share; record observations, fixes and remaining positioning questions. This tests comprehension, **not market demand**.

  M16B disposition: [script](m16b-comprehension-walkthrough.md) and
  [participation record](m16b-observations.md) are prepared. Actual sessions are
  owner-scheduled and nonblocking for milestone/release by explicit direction;
  no empirical pass is claimed. Prior technical/owner/reviewer checks remain
  separately attributed. Future TUI continuity acceptance belongs to its own
  approved scope if the Developer requires Harness expansion.
- **T-ONB-09:** Example/Template republication: for every Template whose `files_root` ships manifests, `agentpm new` from a clean directory produces a workspace that passes strict `agentpm lint`, resolves and installs with exact pinned Component versions, and gives an honest not-runnable explanation when the scaffolded Agent has no Loop. Every prior published version of every touched package is byte-identical (digest recorded before and after) and still installable, with no retroactive APDS-verified marking. Republished versions pass independent Registry validation, not just local lint. An older CLI still scaffolds/lints an older Template version. The deliberately **not** republished set is recorded with rationale.

**M15A.1 planning inventory (2026-12-08):** [Package scope and evidence](m15a1-package-inventory.md) identifies 22 package work items (20 planned releases and two verified existing releases, including the owner-approved dependency packaging repairs), seven consuming Templates and ten checked-in consumer workspaces, with per-package execution tracked in tasks.md. The owner requested transitive consumer updates and independently configurable starter selection in M15B. Disposable-copy feasibility probes pass standalone/packaged validation for all 17 package roots; five consumer editor-hint warnings have an explicitly tested planned fix. These are inventory probes, not new-version install, publication, old-artifact immutability, GitHub/Camo or first-run acceptance.

**M15A.1 five-package preparation (2026-12-09):** [Verification/handoff](m15a1-batch-five-verification.md) records passing strict standalone and packaged source/archive checks for five `0.1.1` candidates, fresh Knowledge/Memory inspections, preserved authored payloads, trusted old-version installs and exact attested archive digests. The research Skill's exact six-Tool graph was checked: five retained historical manifests lack `standard` (`APDS-ID-001`), so full resolved conformance is not claimed. Its three manual inputs and nine wrapper delegation/three arity cases pass without live Tool/provider execution. Offline replay through the actual API publication validator accepts all five final archives; the Skill resolved status is incomplete solely for historical dependency declarations. Owner publication, independent Registry validation, new-version clean install/frozen replay and post-publication immutability remain open. No Card applies to these five non-Agent packages.

**M15A.1 publication correction (2026-12-09):** Actual Skill publication fails because five selected historical Tool archives omit their declared README (`APDS-ID-004`). A local replay through `_dependency_content` confirms all five; the summarizer passes. The earlier root/manifest-only replay bypassed this gate and is not evidence of Skill publication readiness. The Skill handoff is withdrawn. The owner approved five new Tool task groups before the Skill, with implementation explicitly waiting for owner start. Complete dependency-loader/archive validation and updated Skill README/pins/build are required before retry; see [repair plan](m15a1-skill-dependency-repair-plan.md).

**M15A.1 Tool batch preparation (2026-12-09):** [Five-Tool verification](m15a1-tool-batch-verification.md) records 21 passing existing tests, strict standalone/source/archive checks, source/contract invariants and matching saved artifact hashes. Actual API `dependency_loader` replay verifies all five final archive hashes/content and retains five malformed historical archives as rejecting negative controls. CLI loopback runtime/frozen checks pass with explicit fixture-only Python selection sidecars; genuine production trust/new-format install remains post-publication. Owner-approved Node follow-ups are web-page-extract `0.1.4` and robots-aware-crawl `0.1.3`; initial `0.1.3` / `0.1.2` were owner-published during preparation and remain immutable. Python module entrypoints match summarize-text. No actual research Skill or consumer source was changed. Publication, Registry checks, trusted clean/frozen installs, hosted CI/review and cross-platform checks are not claimed complete.

**M15A.1 Python README filter check (2026-12-09):** a GET-only route rejects a baseline POST with 405 but an inline backtick-formatted Python command with HTML 403. Fenced examples, including the exact `< input.json` invocation, pass. After removing redundant inline command prose, all three actual complete README bodies pass, with recorded content hashes. Final Python archives were rebuilt; full dependency-content and CLI fixture checks pass. No publication endpoint, credential or production mutation handler was used by this diagnostic; actual owner retry remains open.

**M15A.1 completed-package close-out (2026-12-09 America/Denver):** [Current verification](m15a1-completed-package-batch.md) supersedes the pending/blocked states in the historical preparation notes above. Twelve package items through research-brief-playbook are complete: two existing releases reused, ten identities published by the owner in twelve new versions including the Node intermediates. All ten current releases have conformant Registry validation at all three scopes and matching published README hashes. Real production-trusted clean install/frozen replay passes for the new Components and research Skill/six-Tool graph, without fixture sidecars; three published Python module entrypoints execute through genuine verified release state. Historical Component clean installs and old Skill/original-Tool frozen replay pass after new publication, with unchanged locks/digests. Owner reports publication/website acceptance for the batch. Scan states are recorded as observed, including pending/unknown. No new claim of hosted CI, cross-platform or model/retrieval/persistence acceptance is made. Agents, Templates, consumer updates and Agent README/Camo gates remain open; no Agent source work started.

**M15A.1 three-Agent preparation (2026-12-09 America/Denver):** [Verification/handoff](m15a1-agent-batch-verification.md) records passing strict root/source/archive checks and actual trusted dependency install/frozen graphs (7/10/8), source/README/Card invariants, original Agent trusted installs/frozen/digest preservation, public latest PNGs and readiness-only diagnostics. Devwork0.1.11 passes complete API publication validation with seven real dependency archives and is ready for owner publication. Ops0.1.6 and Research0.1.3 remain blocked by four concrete historical archive defects (three absent READMEs and one absent LICENSE), independently reproduced through the full dependency loader. Four Tool repair tasks plus the necessary Slack Skill pin step are now placed after Devwork, unstarted. Owner publication, production validation/new-Agent installs, actual README GitHub/Camo checks, hosted CI/review and paid first-run acceptance remain open.

**M15A.1 Ops dependency repair preparation (2026-12-09 America/Denver):** [Handoff and verification](m15a1-ops-repair-verification.md) records five final payloads: csv-query0.1.5, json-transform0.1.2, slack-post-message0.1.3, translate-text0.1.5 and slack-status-update0.1.1. Twelve existing tests, two Node builds, six original/module Python comparisons, strict root/source/archive builds, real API candidate/dependency-loader validation and four old malformed-archive negative controls pass. Four installed CLI Tool smoke paths, preserved error surfaces and unchanged frozen replay pass with loopback-only Slack/OpenAI fixtures; Python selection sidecars remain explicitly fixture-only, not production trust. Skill wrapper/link/source audits pass. Owner publication started during recordkeeping; the observed public CSV digest matches final bytes. Skill publication follows its exact Slack Tool dependency. Actual production validation/trusted installs/README/scan receipts and Ops/Research repinning remain open. No real Slack messages or paid provider calls were made.

**M15A.1 remaining-Agent retry (2026-12-09 America/Denver):** [Current verification](m15a1-remaining-agents-verification.md) closes all five published repairs with matching archive/README hashes, conformant Registry results, genuine trusted clean installs/frozen replay, real CSV/JSON module execution without fixture sidecars, and preserved historical graphs/digests. Ops0.1.6 and Research0.1.3 now have final exact repaired pins and saved retry-build archives. Strict root/source/archive checks, 10/8 real published dependency installs/frozen replay, complete API dependency-loader/content/hash validation (zero content failures), preserved bindings/Card/README checks, readiness-only diagnostics and original-Agent frozen/digest checks pass. Ops resolved evidence remains incomplete solely for four retained historical declarations, accepted by the Registry adapter; Research all scopes are conformant. Two existing release-verification tests and format/diff checks pass. No Agent publication, new-Agent production receipt/trust or GitHub/Camo acceptance, live model/actions, hosted CI/review or whole-milestone completion is claimed.

**M15A.1 package close-out through Research (2026-12-09 America/Denver):** [Close-out](m15a1-agent-closeout.md) records twenty completed non-Template package entries. All three actual published Agent archives/readmes match final source/build hashes; independent Registry evidence and required-signature/attestation clean installs/frozen replay pass with exact selected graphs. Original Agent digests and original frozen graphs remain intact. Actual published-root readiness diagnostics preserve local setup/no-Loop limits without executing Tools/models. Owner confirms website appearance and local Markdown Card previews. Direct anonymous latest Card projections select the new versions and PNG/detail URLs pass. **Real GitHub/Camo acceptance remains one explicit shared post-push checkpoint before Templates, per owner request**; local preview and public PNG availability do not satisfy that gate. Package-owned publication tasks are closed; seven Templates, ten selected consumers and shared milestone acceptance remain open. No new source push, CI/review, cross-platform or paid first-run claim is made.






- **T-DOCS-01:** **Before M17A:** all Stage 1 milestones confirmed complete; otherwise broad docs/README rewrite is blocked. Stage 1 functional docs and early APDS normative files unaffected.
- **T-DOCS-02:** Introduction/Quickstart and CLI/Registry/SDK/Harness/Component/Template/Health documents agree on terminology and working paths; generic Tool-first Quickstart replaced with the single canonical Agent Package-first Try guide; historical Quickstart links and fragments redirect correctly. Post-consolidation coverage includes warm-cache pruning of the former canonical Quickstart, both old routes with query/fragment preservation, concrete v0.1 isolation, three Home journey cards, and shared guide label/title treatment driven by declared page type. Current evidence: [Batch 2 consolidation](m17c-batch2-consolidation-verification.md).
- **T-DOCS-03:** AgentPM-owned README, docs code fences, homepage code boxes, versioned normative APDS links and starter example match actual commands/versions; no author-controlled published README modifications. Confirm explanatory docs link to the concise canonical APDS contract rather than duplicating or subtly rewriting its rules.
- **T-DOCS-04:** Docs/README links, SEO, navigation, screenshots, generated code examples and SDK snippets pass smoke test; no stale pre-Stage 1 lock/publish/provenance guidance. The regenerated `agentpm-docs` Knowledge package must be published as a new version after the final docs rewrite, with copied sources/chunks matching that source revision, matching vectors/provenance/build metadata, clean-consumer retrieval evidence for corrected standard-selection and Tool-scaffold guidance, and the previous release's bytes/digest preserved. M17E owns corpus regeneration/republication; M17F owns final verification.

---

#### Release Band 6 documentation verification contracts — D24 §§14–15

**Owner sequencing clarification (2026-12-22):** require passed owner and Claude
documentation/audit reviews before T-DOCS-11 source freeze, corpus generation,
Knowledge testing or publication. Local CLI/SDK candidate and documentation
verification may precede those reviews. Actual distributed versions, Knowledge
consumer evidence and deployed cutover remain later acceptance checks.

These test IDs are *planned acceptance checks*, not claims that a test fixture or CI command already exists. Codex chooses the exact scripts, records paths/commands/versions and produces evidence in M17B–F. Verify the owner-selected project artifacts by **exact filenames**:
`M17A_documentation_content_audit_2026-12-12.md`, `M17A_v0.2_information_architecture_DRAFT_2026-12-12.md` (canonical page map §§9–11, platform §14, JSON guide compiler §15), `M17A_v0.2_docs_high_level_mock.html` (high-level structural/UI reference for M17B/C, not verified copy), and `M17A_release_band6_review_brief_2026-12-12.md`.

- **T-DOCS-05 (M17A/B; S2-AC-22a):** Verify complete edition manifest schema, stable page IDs, one canonical slug/source/type per page, valid nested navigation/journeys/catalog/related links, failure on duplicates/cycles/missing sources. Owner-reviewed 58-route/gap disposition is **planning evidence**; no assertion that the final compiler or source files exist during M17A.
- **T-DOCS-06 (M17B/F; S2-AC-22a,e):** Test staged edition isolation and no public leaks through versions/pages/search/sitemap/canonicals/caches; atomic explicit publish/promote/rollback and `latest` coherence; idempotent per-version reconcile dry-run, transaction rollback, protected v0.1 content, explicit `latest` old-route mapping, historical fragment aliases and v0.1 cutover recipe baseline; `&`, duplicate/Unicode headings, D22 scroll/history and D23 keyboard/mobile. Enumerate actual legacy anchors during M17B against the final authored content, not by inventing M17A evidence.
- **T-DOCS-07 (M17B/E; S2-AC-22a,d):** Strict versioned Try/Template JSON schema and stable step IDs, typed actions/safe commands, exact immutable release/manifest digest binding, live homepage-selection independence, Template surface/variable/entrypoint checks, fail-closed unavailable selection, one deterministic recipe→IR→SSR/Markdown/heading/source-index compilation, full text of optional/credential/expected-output instructions, no JSX scraping or parallel hand-authored exports, no secrets in output; Build MDX interactive text accessible.
- **T-DOCS-08 (M17C/F; S2-AC-22b,e):** One canonical Agent Package/Agent/Component/Template/APDS/Manager/Registry/Runner vocabulary; short complete canonical Try with CLI, credentials, preflight and Run, Try → Understand progression and distinct Build/Template, choosing the right Component, separate Tool `run` and Agent Harness, SDK definition loading versus actual execution, `package` versus `publish --dry-run` versus `publish`, correct valid no-Loop behavior and substantial reference retention.
- **T-DOCS-09 (M17D/F; S2-AC-22c,e):** Four public root READMEs (CLI, SDK Node/Python, examples), maintained owned nested examples and private Registry/website maintainer setup with correct visible repository ownership, exact commands/pins, tasteful presentation, grounded contributor/issue/security paths, professional OSS orientation; never rewrite hosted author-owned Registry README or normative APDS files. Archive fixtures are not required to be modernized indiscriminately.
- **T-DOCS-10 (M17C/F; S2-AC-22b,e):** Codex chooses a machine-readable snippet/linked-package register as useful; each executable command, Node/Python example, `agent.json`, Template and negative example receives scope, tested version, prerequisites, expected result or clear `illustrative`/`invalid` label. Verify CLI parser options against actual release, run deterministic smoke/fixtures, verify published package identity and exact pin (including correction of stale `@zack/support-agent@0.1.0`), bounded actual Harness/provider tests only where needed. No invented success/quality claim.
- **T-DOCS-11 (M17E/F; S2-AC-22d,e):** Freeze and test the *approved* public corpus: complete v0.2 canonical text plus compiled guide Markdown; pinned text export of `/agent-package-management`; immutable APDS 1.0.0 normative README/schema/semantics/rule index and curated explanatory cases; five conditional owned README examples only with actual license/redistribution and tested pin evidence. Verify source-role precedence per subject, public-only access, full source IDs, immutable Git/release refs, hashes/transform/compiler provenance and explicit exclusions/conflict handling. Rebuild/publish fresh Knowledge bytes only in M17E; retrieve cited answers about `loadAgent` vs Harness, Knowledge vs Memory, and `package` vs publish; preserve old published artifact bytes.
- **T-DOCS-12 (M17F; S2-AC-22e):** Full documentation/README/Knowledge/released CLI+SDK+Registry+website matrix, staged promotion with owner authorization, post-deploy `latest`/concrete links/anchors/search/SEO/mobile/a11y and Stage 1/2 regression; independent Claude findings resolved and actual test evidence supplied. No public v0.2 promotion, Stage 2 signoff or claimed validation from a planning file alone.

**Evidence crosswalk:** S2-AC-22a → 05–07; 22b → 08/10; 22c → 09; 22d → 07/11; 22e → 06–12 plus existing T-DOCS-01–04 and affected earlier T suites. M17A is design/review, M17B is platform, M17C is content/snippets, M17D is READMEs, M17E is corpus, M17F is integration/promotion. Keep D01–D23 and all earlier acceptance evidence unchanged.

### I. Reproducible reference fixture scenarios and expected-result matrices

**I1. Authored manifest versus resolved graph.** Construct a minimal `kind: agent` manifest with only common required fields and the declared supported standard. Structural validation passes, resolved graph validation is either unnecessary (no refs) or correctly tagged as not evaluated; Harness run without Loop rejects *Runner compatibility*, not APDS. Add one malformed identical manifest with a blank description and verify both validators reject with matching diagnostic family.

**I2. Versioned Skill inheritance.** Construct a resolved Agent depending on a Skill which depends on Tool T. Bind Skill globally; allow tools in phase P and deny in phase Q. Expect T exposed as a candidate in P but not Q, with no explicit Agent Tool binding. Construct another Agent with Skill only in P; T must not appear in Q. Populate a workspace with T@1 and T@2; require runtime to take pinned exact resolved version.

**I3. Memory operation participation.** Construct a Blueprint with Space X and operation O targeting X, but bind O in phase `review` without direct X binding in that phase. Graph validation must accept valid Blueprint targets, and operation eligibility follows its trigger. For `external` trigger, no uninvoked automatic execution. For `record_count`/`capacity`, verify one successful firing per armed threshold edge and rearming below it; for `interval`, verify initial state-dependent baseline, completion-based reset, and no reset merely from phase re-entry. Validate authored trigger grammar and participation scope separately from actual scheduling.

**I4. Loop graph semantics.** Positive: valid branch/cycle with explicit terminal outcomes and correct phase access. Negative: missing entry, duplicated phase, transition with nonexistent outcome/target, bound phase key not in resolved Loop. Do not require UI to show branches as false sequential columns; compare raw graph to derived display/accessibility fallback.

**I5. Publish split trust boundaries.** Use a staged Registry test release with APDS-valid manifest and a separate failing signature, then reverse (valid signature on APDS-invalid manifest). Each must fail its own gate with distinct error. Repeat with a custom client whose init metadata differs from embedded tar name/version/standard. No partial discoverable release in any failure.

**I6. Legacy migration.** Pin a previously published release with no `standard`; record bytes/digest/signature and installed graph before rollout, then compare after. The newer version of the same identity must contain explicit `standard` and pass independent Registry validation. Old release remains installable as inferred, with no `APDS verified` badge merely due to inference.

**I7. Lock and build portability.** Freeze a graph including Agent, Skill→Tool, Knowledge and Memory, then recreate under clean `.agentpm`; verify logical identities/versions/digests match. Retry with corrupted archive, changed requirement/range or missing lock entry and ensure safe fail. If Stage 1 target-specific artifact semantics are present, verify logical `agent.lock` remains independent of local machine target.

**I8. Health and visibility.** Prepare representative selected releases for eight kinds, including version with no scan, version with present-but-unverified signature, legacy APDS, Tool with only one supported architecture, and Profile with no platform relevance. Assert status, applicability, source and no fictional green badge. Include hidden/private dependencies in a public Agent: the anonymous composition/Health/featured surfaces must not leak inaccessible metadata.

**I9. Curation separation.** For M11A's single configured landing/hero reference, replay public, deleted, private, unlisted, unpublished, yanked, unindexed and malformed states against a separate eligible candidate. Verify only the configured exact public release can appear, unavailable entries produce empty output without replacement, and changing metrics/new releases or namespace pins cannot select a different item. Trending ranking and query relevance retain Stage 1 behavior. Anonymous output must not reveal inaccessible titles or introduce selected private OG metadata. Ordered multi-item placements are outside M11A.

**I10. Developer comprehension.** Walk one experienced agent developer through a page without prior explanation. Record whether they distinguish Agent Package from Tool, APDS from Harness, published release from local readiness, and Template from an installed Agent. Record outcome and blockers; don't interpret this single walkthrough as market validation.

## Manual checks

### Release-band walkthroughs

| Band | Manual scenario | Evidence to collect |
|---|---|---|
| **1: APDS + publish** | Install the tolerance release and confirm an old-style workspace plus a `standard`-bearing manifest both work; create one new artifact of each kind; lint; read the APDS README/semantics as a newcomer; inspect versioned schema/rules and A–P fixture map; publish a new release; try forged publish; inspect unchanged legacy release | CLI transcripts (redacted), schema fixture and Runner-test mapping, readability findings/revisions, staging API status, version diff, rollout/rollback notes |
| **2: install + Harness** | Fresh install existing Agent with Skill-inherited Tool, Memory operations and Loop; inspect lock; frozen reinstall in empty dir; TUI run then headless/SDK preflight; try no Loop and missing model | Lock snapshots with safe metadata, run traces/exit statuses, machine capability payload and result, no secrets |
| **3: Health + detail** | View Agent Overview composition, Loop phases, standard/raw `agent.json`, Health; select old/legacy version; inspect Tool, Knowledge, Memory, Profile, Loop, Skill and Template pages | Desktop/mobile screenshots, API evidence source map, negative-state screenshots |
| **4: category UI** | Walk every route and confirm one consistent shell (header/search/canvas/section cards/kind tokens/footer); anonymous home → featured Agent → Explore search and no-query discovery → namespace pinned items → standard/category/pricing; change featured configuration and repeat | Before/after screenshots, URL/canonical captures, role/visibility matrix, featured config change evidence |
| **5: onboarding** | Republish an affected Template and scaffold from it; follow Try, Build and Template pathways from first visit; install/run simple starter; publish own example to staging; capture final package link; attempt Developer CTA when not available | Step-by-step command/result transcript, 3 user-journey recordings or notes, failed-precondition explanations |
| **6: final docs** | Confirm Stage 1 complete; follow docs from fresh workstation; verify CLI/SDK/examples and normative reference; conduct comprehension/reviewer pass | Gate verification, docs change map, working code snippet check, Claude sign-off and known follow-ups |

### High-risk manual negative cases

1. **Legacy immutability:** Retrieve an old published version and compare bytes/checksum before and after rollout; confirm no retroactive `standard` injection or “verified” badge.
2. **Unsupported standard selector:** New authoring, publishing, installation and Runner preflight should report distinct explicit failures; do not invent a “fallback current version.”
3. **Partial graph:** Author valid standalone Agent with missing/private Component graph; inspect lint, Registry conformance, Health and Runner readiness separately. Decide whether missing context means incomplete or a definite failure according to published rules.
4. **Nonlinear Loop:** Inspect graph and actual allowed phase capabilities; no misleading three-step linear-only diagram and no accidental memory/tool permission bypass.
5. **Stage 1 publishing:** Replay multi-artifact Tool and author signature/attestation release; ensure new standard gate does not break target artifact verification.
6. **Privacy and curation:** Curate a private/deleted package then browse anonymous homepage, Explore, namespace, social image; private metadata cannot leak.
7. **Browser/web accessibility:** Narrow viewport, keyboard focus, long descriptions, reduced-motion where supported, screen reader labels on icons/code copy/diagrams and canonical link behavior.
8. **Environment readiness:** Harness headless with missing model, missing runtime backend or approvals; no optimistic ready state; no hidden external API costs in first-run examples.
9. **D13 prompt A/B:** Repeat selected tasks and archive redacted prompt/trace comparisons; if indeterminate, document no change rather than pretending improved quality.
10. **D16 README embed:** Validate feasibility of static/dynamic URL and pinned/latest/private/caching choices if prototype exists; otherwise archive decision and concrete follow-up scope.

---

## Expected evidence

### Per-milestone evidence template

```text
Milestone:
Changed repositories / PRs:
AC IDs validated:
D IDs resolved (selected approach, alternatives, rationale):
Stage 1 contracts inspected and status:
Commands executed, exit codes, CI links:
New fixture cases / tests (names, expected statuses):
Manual scenarios and observed outcomes:
Screenshots (UI) / console snippets (CLI/API) / traces (Harness):
Schema / API / lock / manifest migration and rollback notes:
Privacy/security/compatibility negative case verified:
Known gaps, skipped checks and owners:
Claude review: approved / changes requested / blocked:
```

### Artifact requirements

- **APDS:** fixed-version contract bundle and checksum; `README.md`/`semantics.md` newcomer readability review and revisions; concise stable-rule index; schema diff; A–P fixture-role/level map; validator-applicable fixture results for **both independent implementations**; separate Runner-observation evidence; explicit standalone/resolved/packaged-content versus Runner boundaries.
- **Publishing:** old client/new client matrix; malicious/custom client negative tests; server cutoff/pending-session and rollback evidence; legacy immutable release digest sample; registry audit/error classifications.
- **Install/Harness:** lock v4 roundtrip and frozen graph sample; exact version resolution proof; machine capabilities payload; TUI/headless/SDK parity; non-TTY no-model and no-Loop results; description-context experiment.
- **Health:** field-to-source map, per-kind applicability matrix and status screenshots including unknown/legacy/failed and advisory conditions; no universal score.
- **Web:** a single-shell audit (one header/canvas/section-card/kind-token/grid/footer implementation) plus the route adoption order; the signed D21 adopt/adapt/reject list with its sign-off date, and a token-by-token diff annotated against it; annotated screenshots against **existing** current production design and both mockup families; real feature config and fallback; mobile keyboard/ARIA checks; SEO metadata URLs; search regression suite.
- **Onboarding:** one actual runnable low-cost Agent Package with pinned version; successful Try/Build/Template steps; comprehension observations; future AgentPM Developer handoff.
- **Docs:** explicit proof Stage 1 fully complete before rewrite, verified CLI/sdk snippets and final Claude feedback.

### Reviewer sign-off criteria

Claude Code should **request changes** if any of the following holds: the APDS documents are too dense for a technically capable newcomer to find applicable guarantees, despite technically correct content; portable semantics are confused with Harness/AgentPM implementation details; validator fixtures are made to execute Runner behavior; APDS semantics contradict agreed authored intent without product approval; Rust/Python tests only pass by sharing the same unverified client conclusion; Registry accepts an invalid new release via raw API; frozen lock replay/empty deps fails; APDS-valid no-Loop Agent is labeled nonconformant; Health inflates trust; a featured private package leaks; main page changes the brand unilaterally; a milestone lacks decision evidence; final docs began before Stage 1 finished.

---

## Out of scope

- General customer interviews, market/category hypothesis validation, conversion lift experiments or proof of category leadership; capture product comprehension and pass the broader research questions to Stage 5/user-learning work.
- Universal Agent quality scoring, evaluation framework or comparative benchmark across model providers, AI/semantic search, social functionality and reverse-dependency Registry indexing.
- Production load/performance chaos tests beyond changed endpoints and Stage 1-established acceptance thresholds; adopt existing CI/performance constraints when relevant.
- Proving APDS executes on arbitrary external frameworks/Runners or compatibility with non-AgentPM standards beyond explicitly supported APDS versions. Do not advertise unsupported third-party runtime integrations.
- Executing real customer data, arbitrary malicious packages or private Registry releases without authorization. Use fixtures/sandbox packages and approved staging environments.
- Implementing full AgentPM Developer guided creation/publishing wizard in Stage 2; only future-stage handoff and valid integration hooks.
- Full embeddable README Card implementation if D16 investigation justifiably defers it; the **investigation and decision** remain required.
- Mass-rewriting author-controlled READMEs, changing pricing/billing behavior, or broad API/CLI breaking changes absent explicit product approval.


### M11A builder verification — 2026-11-29

[D10](m11a-d10-curation.md) and [verification record](m11a-verification.md) map
S2-AC-15, T-WEB-02/03 and the single-placement I9 replay. Registry tests execute
the production SQL against synthetic SQLite tables and exercise the actual Flask
route. The same generated DTO is pinned in API and web fixtures. Web tests cover
the server read, a different Trending leader, the selected-version link/command,
empty/malformed states and unchanged existing discovery. No real showcase package
has been selected. Six existing PostgreSQL-only search/sitemap checks require
`AGENTPM_SEARCH_TEST_DATABASE_URI` and were skipped locally; all new M11A tests run.
Claude review passed with no remaining findings (user-confirmed 2026-11-29). All hosted CI passed (user-confirmed 2026-11-29). Owner acceptance is not separately recorded; production activation remains in Release Band 4.

**M15A.1 GitHub README acceptance:** owner subsequently confirms all three Cards look good on GitHub. The shared post-push rendered-README visual checkpoint and its three per-Agent rows are complete. [Acceptance record](assets/m15a1/agent-closeout/github-readme-owner-acceptance.json) distinguishes owner-reported rendering from builder measurements; exact Camo cache timings and additional privacy/viewport observations were not supplied. Templates, consumers and other shared milestone checks remain open.

**M15A.1 Template preparation (2026-12-10 America/Denver):** [Handoff](m15a1-template-verification.md) records all seven strict source/archive builds, generated root/nested lint, 20 source and generated scaffold tests, native Node/Python checks, five bounded runtime smokes, real signed/attested installs and unchanged frozen locks. Current and released clients generate all seven original versions with baseline digests preserved; the released client strict-lints/frozen-replays all seven. Actual API dependency-content checking holds support on sentiment-analysis0.1.5’s missing declared README/license, despite acceptance of the root Template archive. Six candidates are ready for owner publication. No additional Tool repair, Template publication, new-public-version acceptance, hosted CI/review or live provider action is claimed.

**M15A.1 six-Template production verification (2026-12-10 America/Denver):** The six ready versions appeared during handoff. Their production archive/README hashes, declared standards, signatures/attestations and independent Registry results match the tested candidates. Both CLI builds generate, strict-lint, test, trusted-install and frozen-replay all six exact public versions; original digests and old frozen graphs remain intact after publication. Provider lab/triage resolved incompleteness remains limited to historical declarations. Scans were queued/running, results unknown. Support remains unpublished and held on its nested sentiment Tool content defect. See [production evidence](assets/m15a1/templates/postpublication-verification.json).

**M15A.1 sentiment Tool repair preparation (2026-12-10 America/Denver):** Owner-approved0.1.6 is ready for owner publication. Five native tests, nine actual historical/module comparisons, preserved scoring/schema/license, strict root/source/archive checks and actual API publication/dependency-content validation pass. The old missing README/license archive remains a rejecting negative control. Real installed CLI cases and unchanged frozen replay pass with an explicitly loopback-only selection sidecar and the real portable six-distribution resolution; production trust for the new release remains post-publication. Genuine old-release trusted clean/frozen checks preserve its digest. Support and checked-in consumers remain unmodified until new Tool publication/verification. See [handoff](m15a1-sentiment-verification.md).

**M15A.1 support retry after sentiment publication (2026-12-10 America/Denver):** [Handoff](m15a1-support-retry-verification.md) records the real sentiment0.1.6 archive/README/all-scopes and genuine signed/attested install/runtime/frozen verification, with old digest/graph preserved. Support0.1.9 now selects it in the local reviewer. Builder/released-client clean generation, strict root/two-local-Agent lint, scaffold tests, uv SDK no-key path and real sentiment execution pass. All18 trusted published dependency archives pass actual content/hash validation; both nested resolved graphs are conformant. Root resolved status retains only historical missing declarations. Original0.1.8 digest/graph preserved. Owner Template publication/production acceptance and separate consumer/shared gates remain open.

**M15A.1 package-phase closeout (2026-12-10 America/Denver):** [Audit](m15a1-package-closeout.md) closes all 28 package items. Fresh production archive/README/declared-standard/signature/attestation/APDS receipts pass;26 recorded original and two Node-intermediate digests match their before baselines. All eight kinds have declared published examples. Actual support0.1.9 generation, three strict manifest checks, scaffold tests and trusted install/frozen pass on both CLI builds; its published SDK no-key path, genuine sentiment execution and old 0.1.8 frozen replay also pass. Owner confirms all publication/web appearances.24 unselected roots and two reused releases are explicitly recorded with unchanged source-manifest digests. Two existing release-selector/verification tests pass. Ten app/workspace updates, scoped docs/config updates, broader Card privacy/cache checks and whole-milestone review/CI remain open. No app source was changed.

**M15A.1 ten-consumer update (2026-12-10):** [App verification](m15a1-app-verification.md) closes all ten explicitly selected workspaces without any Registry publication. Real signature/attestation-required installs and final byte-identical frozen replay pass; all existing local manifests strict-lint, while Devwork remains intentionally manifest-free. Twenty-five existing tests, Node builds/typechecks, corrected legacy compatibility, real SDK load/no-key/installed sentiment checks, local MCP discovery and a real CLI shell pipeline against a loopback model-response fixture pass. Provider-lab retrieval selects Knowledge0.1.1 and rejects0.1.0; no live model/SaaS request is claimed. Valid no-Loop and unconfigured minimal Harness states retain their honest diagnostics. All28 published README/version checks and158 source-file comparisons against27 available saved archives pass; generated archive sidecars are recorded separately. Initial failed probes are retained as history and superseded by explicit passing rechecks. Six scoped docs, featured activation, broader Card privacy/cache checks and whole-milestone review/CI remain open.

**M15A.1 shared closeout:** [Verification](m15a1-shared-closeout.md) records updates to exactly six scoped MDX pages, five passing metadata/link/content tests, six successful MDX compilations, formatting/content checks and three fresh real-CLI trusted installs with byte-identical frozen replay and no-model SDK smoke. Quickstart also strict-lints. Python smoke now uses Devwork0.1.11; Node smoke uses Research Skill0.1.1 and verifies its six Tools. Additional MCP-bridge/Slack examples are explicitly excluded with original manifest hashes and clean tracked sources preserved. The owner confirms featured config and remaining Card privacy/cache checks are complete; these acceptances do not fabricate fresh production/cache observations. Implementation and builder verification are complete; final whole-milestone Claude review and hosted CI remain pending. Production featured rechecks remain Release Band5.

**M15A.1 README-language followup:** Audited82 example READMEs. Removed13 internal planning-prose occurrences and three internal report pointers from11 unpublished app/publishing READMEs; the final source rescan has no planning-prose matches. Independently fetched49 current public latest README bodies with zero matches and no unavailable responses. Exact package identities containing historical reference numbers were preserved. Published files and historical versions were not changed, and historical README versions were not exhaustively scanned. Full list/evidence is in [shared closeout](m15a1-shared-closeout.md#readme-planning-language-audit).

**M15A.1 final acceptance:** The owner confirms independent review and all hosted CI passed for the completed milestone. All scoped implementation and acceptance items are complete. This is owner-reported acceptance; no CI run/SHA was independently fetched. Release Band5 production rechecks and later milestones remain separately tracked. [Acceptance record](assets/m15a1/shared-owner-acceptance.json).

**M15B builder evidence:** [Verification](m15b-verification.md) and [D14](m15b-d14-starter-decision.md) record independent exact starter curation, live public candidate reads, three successful natural supplied-note Runs, separately labeled real Tool capability checks, fresh trusted install/frozen/missing-key checks, real PTY startup, selector/negative tests and Chrome copy/reflow/selection/unavailable checks. The guide is grouped under Guides at its existing URL, with a labeled illustrative result and optional TUI/GitHub paths. All1135 web tests,1069 API tests/489 subtests,20 CLI help/authoring tests, type/lint/static checks and isolated production build pass;218 environment-specific API tests are skipped. Claude review/newcomer walkthrough, owner visual acceptance and hosted CI passed (owner-reported). M15B is complete.

**M15B review and visual acceptance:** The owner forwarded Claude’s no-findings review, including a newcomer trace of the Try flow and a mutation-confirmed context-path guard, and approved visual acceptance. Review reports1135 web tests,1069 API tests and clean typecheck. The0.1.36 publication-tolerance floor and0.1.47+ starter requirement are distinct claims, recorded without changing either. The owner subsequently confirmed all hosted CI passed. M15B is complete; no CI run/SHA was independently fetched. Production rechecks remain Release Band 5. [Review](assets/m15b/claude-review.json), [owner acceptance](assets/m15b/owner-acceptance.json).


### M17B Part 1 builder verification — 2026-12-12

T-DOCS-05–07 backend coverage is recorded in
[m17b-part1-verification.md](m17b-part1-verification.md) and
[assets/m17b-part1/summary.json](assets/m17b-part1/summary.json), with actual test
names and API/source snapshots. The Registry suite passed 1,104 tests (235
explicit skips); the required docs PostgreSQL suite passed 17 tests on each of
psycopg and psycopg2, including the actual Pyway upgrade. Configured Python hook
equivalents passed. T-DOCS-05–07 web/SSR/TOC/browser/no-JS/SEO consumption and full
S2-AC-22a acceptance remain Part 2. The owner confirmed Claude Part 1 re-review
passed with no additional findings on 2026-12-12; hosted CI remains pending.


### M17B Part 2 builder verification — 2026-12-13

[T-DOCS-05–07 implementation and test crosswalk](m17b-part2-verification.md)
records 86 staged destinations, nine root groups and 80 clearly unfinished
scaffolds. All 1,196 web tests, 1,106 Registry tests and docs PostgreSQL checks
(50 tests / 401 subtests, each supported driver) pass. Typecheck, lint, production
build, changed-file formatting and applicable narrow Python checks pass; broad
import-following mypy still reports errors in unmodified imported modules/stubs,
so it is explicitly not a passing whole-repo check.

The source-backed browser audit covers 24 engine/viewport/JS combinations and
144 page visits with real shared interaction components; it is not an authenticated
Clerk/Next end-to-end navigation claim. Local running-service checks prove public
v0.1/latest remains intact and staged routes/search/metadata stay excluded. The
owner confirmed authorized preview access. Full details and screenshots are in
[Part 2 evidence](assets/m17b-part2/summary.json). The owner subsequently confirmed
visual acceptance and Claude Part 2 review passed with no remaining findings.
The owner also confirmed assistive-technology checks and all hosted CI passed.
M17B is complete; M17C content authoring and the later explicit publication gate
remain unchanged.


**M17B Part 2 owner visual acceptance (2026-12-13):** The owner explicitly confirms
visual inspection passes. The Examples page remains a representative catalog with
illustrative content until M17C supplies complete maintained example coverage.
This does not imply completed catalog content, separate assistive-technology
signoff, Claude review or hosted CI acceptance.


**M17B Part 2 independent review (2026-12-13):** The owner confirms Claude review
passed with no remaining findings. The missing trailing-heading-index fixture is
added and mutation-confirmed. No new hosted CI or public promotion is claimed.


**M17B Part 2 assistive-technology acceptance (2026-12-13):** The owner confirms
checks passed. Visual acceptance and Claude review are also approved. Hosted CI
is the only remaining M17B acceptance item; later content/publication gates
remain separate.


**M17B final acceptance (2026-12-13):** The owner confirms all hosted CI passed.
Both parts of M17B are complete, with Claude review, visual and assistive-technology
acceptance recorded. This supersedes pending states at earlier checkpoints;
no CI run/SHA was independently fetched and local test counts are not inferred
from the CI report. M17C authoring and later explicit publication remain open.


### M17C Batch 1 builder integration — 2026-12-13

Registry #150 and CLI #141 are integrated locally for the owner-reviewed six-page
concept batch and minimal Docs Home change. [Verification](m17c-batch1-verification.md)
records exact PR heads, compiled/export diffs, source identity/pins, all 58 ledger
sources, all 38 legacy aliases and preserved concrete v0.1 history. Actual checks:
1,201 web tests; 1,106 Registry tests; 51 PostgreSQL docs tests/401 subtests;
typecheck/lint/build; 168 source-backed browser visits. Focused SSR checks were
repeated for final copy/badge/column refinements; the final small header-padding
change received targeted lint/typecheck. The browser's Next/Clerk boundary and
WebKit native-key limitation are explicitly documented. No full runnable-snippet
register, new provider run, CI acceptance, public promotion or full M17C completion
is claimed. The owner subsequently confirmed visual acceptance passed; separate
editorial acceptance remains pending.


**M17C Batch 1 owner visual acceptance (2026-12-13):** Visual approval is
owner-confirmed. Editorial acceptance and later milestone technical/CI/publication
gates remain separately tracked.


**M17C Batch 1 review/editorial acceptance (2026-12-13):** The owner confirms
review completed with no findings and approves the editorial pass. Visual
acceptance was already recorded. CI for this changeset remains unconfirmed; final
M17C review and all later content/publication work remain separately tracked.


**M17C Batch 1 final acceptance (2026-12-13):** The owner confirms all CI passed
and Registry #150 / CLI #141 were merged into `feature/category-hardening`. Merge
commits were independently observed by fetching and both local feature checkouts
were fast-forwarded. Review, visual/editorial acceptance and builder evidence are
complete for Batch 1. No CI run details or new test counts are inferred. Batch 2
awaits the owner's PR instructions; full M17C and publication remain open.


### M17C Batch 2 owner acceptance and Template runtime correction — 2026-12-14

The owner approves visual/editorial content except the Template setup issue and authorizes its CLI correction. New now reuses install consumer/runtime validation and Python provisioning. Always-run regressions cover missing metadata, unavailable explicit Python and no-dependency scaffolds without Python/uv. The existing Unix native Python CI jobs also execute real locked-wheel tests for local/published Templates, direct/Agent-transitive Tools, bad-hash failure, no premature dependency finalization and cleanup. Successful new projects immediately run the installed Tool without an intervening install. The complete selected published Template was rerun from a clean workspace through lint/tests/Bash workflow/output with no second install. [Evidence](assets/m17c-batch2/template-after-new-fix.json). Independent review/hosted CI and Release Band 6 CLI shipping/minimum-version reconciliation remain open.


### Linked trace reader follow-up — 2026-12-14

Owner-requested enhancement after the earlier visual/editorial approval: native sequence links, exact inline event excerpts and full-trace highlights preserve focus and announce selection. Sequence gaps map to physical file lines correctly; stale annotations fail before rendering. Ordinary MDX retains the table and compiled Markdown retains every event byte. Both code panes remain single-line per JSONL event and scroll horizontally. Website: 1,229 tests, typecheck/lint, formatter and isolated production build pass; source-backed browser matrix: 24 visits across three engines/four widths/JS on-off. Scoped axe has zero violations, with incomplete mobile contrast checks retained for clipped overflow text. The earlier approval is not interpreted as a manual screen-reader pass for this addition.


**Batch 2 final owner/review acceptance (2026-12-14):** The owner approves the final experience, including the linked trace reader, and reports Claude review passed with no findings. Earlier acceptance exceptions are superseded. Specific manual AT procedures are not inferred from that general approval. Hosted CI remains pending; no public promotion, remote merge or full M17C closure is implied.

### M17C Batch 3 builder verification — 2026-12-16

[Checkpoint C / complete Component-section evidence](m17c-batch3-c-verification.md)
records all eleven Component pages, source-linked Loop inspection, raw MDX and
Markdown parity, actual CLI/APDS and scripted engine checks, 115 historical section
dispositions, 18 exact APDS links, 55 internal docs links and all 715 legacy
fragments. Full local API/web suites, dedicated PostgreSQL docs integration,
format/static checks, isolated build and desktop/mobile/no-JS browser matrices
pass. A/B/C owner visual/editorial acceptance is recorded (2026-12-16). Full Claude review
passed with no findings, and all hosted CI passed (owner-reported 2026-12-16).
Batch 3 acceptance is complete. The owner confirmed both PRs merged on 2026-12-16;
local CLI/Registry checkouts were returned to the updated `feature/category-hardening`
branches, preserving uncommitted acceptance records. Web was already current. CI run IDs/SHAs were not independently fetched. This does not close
later reference work, M17E/F or public v0.2 promotion.


### M17C Batch 4 builder verification — 2026-12-16

[Template verification](m17c-batch4-verification.md) records three authored pages,
source-owned semantic flow with wrapped-title alignment, real local Template
creation/generation/Tool execution, selected published starter comparisons,
13 negative/ownership/install cases and preserved historical artifacts. Full API
and web suites, dedicated PostgreSQL docs integration, native Python provisioning,
compiler/SSR/Markdown/source-link checks, browser matrix, format/static checks and
isolated production build pass. Thirty-seven historical sections, twenty internal
links and all 715 fragment destinations are accounted for. Owner visual/editorial
acceptance passed on 2026-12-16. Full Claude review passed with no findings
(owner-reported 2026-12-16); all hosted CI passed, also owner-confirmed on
2026-12-16. Batch 4 acceptance is complete. The owner confirmed both PRs merged; CLI, Registry and web local checkouts
are on `feature/category-hardening` and synchronized with origin. No CI run
IDs/SHAs were independently fetched. Public latest
remains v0.1; v0.2 stays staged, and remaining reference/release work is not closed.


### M17C Batch 5 Checkpoint A builder verification — 2026-12-17

Discover packages and Install and update are integrated into protected staged v0.2.
Released CLI 0.1.48 installs the actual Devwork 0.1.11 eight-package graph and a
separate authored consumer, with exact/range selection, unchanged frozen locks,
explicit range replacement, and refresh repairing altered extracted content.
The direct frozen command repeats its package spec; a bare command without a
local manifest is correctly rejected. Registry selection and PostgreSQL docs/Explore
tests, compiler/export/SSR parity, native formatting/static checks and responsive
no-JavaScript/browser accessibility receipts are recorded in
[m17c-batch5-a-verification.md](m17c-batch5-a-verification.md). Owner checkpoint
review is pending; B/C, independent review and hosted CI are not inferred.
Public latest remains v0.1, and v0.2 is not promoted.

**Checkpoint A owner acceptance (2026-12-17):** Visual and editorial approval passed
for both pages, including all copy/terminology follow-ups. The owner authorized
Checkpoint B; whole-batch independent review, hosted CI and Checkpoint C remain open.


### M17C Batch 5 Checkpoint B builder verification — 2026-12-17

Kind-neutral publishing, immutable successors and sharing are builder-verified.
Released CLI 0.1.48 strict-lints, dry-runs and saves bundles for all eight kinds,
including both Tool runtimes, on isolated source copies. Actual upload/finalize
paths and immutable/idempotent outcomes are exercised only in local fixtures
and disposable PostgreSQL with in-memory storage. The real production Devwork
0.1.11 exact/latest share controls supplied the documented snippet and PNG.
Complete Markdown/SSR/image fallback, 72 responsive/no-JS browser page visits,
eight scoped axe checks, source/retention/link audits and relevant format/static
checks pass. See [Checkpoint B verification](m17c-batch5-b-verification.md).
Owner B acceptance, Checkpoint C, full-batch independent review, hosted CI and
public promotion remain open; no public package was published.

**Checkpoint B owner acceptance (2026-12-17):** Visual/editorial approval passed,
including the final publication, namespace and enforced-immutability copy. The
owner authorized C; independent review, hosted CI and public promotion stay open.

### M17C Batch 5 complete builder integration — 2026-12-17

Owner visual/editorial acceptance for A/B/C is complete; C was approved on
2026-12-17. Checkpoint C builder verification is complete. Full independent
Claude review passed with no findings, owner-confirmed on 2026-12-17. All hosted
CI passed, also owner-confirmed on 2026-12-17; Batch 5 acceptance is complete.
The owner confirmed CLI PR #145 and Registry PR #154 merged. Local CLI/Registry
checkouts are back on synchronized `feature/category-hardening`, preserving
uncommitted acceptance records. See `m17c-batch5-verification.md` and
`assets/m17c-batch5-c/` for the exact source hashes and receipts.

Full local runs: Registry 1,392 passed / 755 subtests / 4 skipped (PostgreSQL
opt-ins enabled); Rust workspace 1,371 passed / 7 ignored; web 1,244 passed.
Typecheck, production build and native lint pass with existing warnings.
Final billing-copy/fixture refresh passes 35 focused docs tests and 48 C-page
browser visits, following 168 visits across all seven guides. Eight C article
axe audits have no violations but retain color-contrast incomplete results;
this is not a manual AT or complete contrast certification. Python quality,
Prettier and formatting checks pass.

Twelve maintained Examples contracts pass. Owner-authorized native example
0.1.1 source correction declares APDS 1.0.0/pinned schema and updates READMEs;
actual local native compile, strict lint, saved package and wrapper execution
pass. No public publication or new four-platform hosted matrix was run.
Private login/whoami/env-token/install/frozen/expired-entitlement/dry-run uses
eight synthetic released-CLI cases; actual policy is separately covered by
backend tests. No real trial, private namespace or billing action occurred.

All seven existing guide IDs, two semantic sidecars, 58 historical source rows,
59 routes and 715 fragments are checked; all 309 compiled links are inventoried
and internal targets validated. Combined retention covers nine sources / 132
sections with explicit pending Reference/Security owners. Approved A/B hashes,
Batches 1–4, v0.1 and recipes/recordings are preserved. Public latest stays v0.1;
no complete M17C or docs promotion claim is made.


### M17C Batch 6 Checkpoint A builder verification — 2026-12-17

See `m17c-batch6-a-verification.md` and `assets/m17c-batch6-a/` for source
hashes, exact commands/outputs and limitations. Four A pages are implemented;
owner A visual/editorial approval passed on 2026-12-17. B may proceed; C/D,
independent Claude review, hosted CI and final release acceptance remain open.

Released CLI 0.1.48 ran exact public json-transform 0.1.2 with the documented
input: exit 0, ok true, Ada result, pluck applied and no validation errors.
Actual Node SDK 0.1.18 hosted two sequential Runs in one real Session with
separate IDs/reports, three phases and one explicit approved checkpoint each.
The local CLI candidate includes the existing Batch 2 report identity fix;
its exact source/binary hash is recorded and Release Band 6 owns release.
No invented event, paid provider request, Tool/Memory side effect or publication.
All 74 normal/redacted trace events, source, config and reports are preserved
and exported in Markdown; keyboard/no-JS event selection uses the shared reader.
Actual TUI and headless approval/readiness boundaries were also exercised.

Tests: 82 Harness-command + 11 config; full docs 107 passed / 405 subtests
(including 20 PostgreSQL edition tests / 92 subtests); web 1,244 passed plus
35 final focused docs checks. Typecheck/native lint and Python quality hooks
pass. Browser receipts cover 96 A-page visits and 48 revised diagram/reader
visits; zero scoped axe violations, with narrow-view trace incomplete results
explicitly retained. Later copy-only refinements receive final compile/SSR
checks. No manual AT approval is inferred.

All 85 pages compile; ten Run page IDs/types/navigation, 59 routes / 715
historical fragments and 58 ledger sources remain. A retention maps 36 sections
with explicit pending CLI/config/protocol reference owners. Earlier accepted
content, recipes, recordings and public latest v0.1 remain unchanged.

### M17C Batch 6 Checkpoint B builder verification — 2026-12-17

See `m17c-batch6-b-verification.md` and `assets/m17c-batch6-b/` for exact
source/capture hashes, CLI/SDK versions, commands, outputs and limitations.
Owner visual/editorial approval of the Node and Python pages passed on
2026-12-17. The owner explicitly requested that Checkpoint C remain on hold
until they say they are ready. C/D, whole-batch Claude review, hosted CI and
public promotion remain open.

Released SDKs 0.1.18 and CLI 0.1.48 execute real Node-to-Python,
Python-to-Python and credential-free Python-to-Node Tool calls. Both SDKs
inspect all six kinds in actual Devwork 0.1.11's selected graph and run the
custom application. Complete deterministic hosts record events, reports,
Hooks and approvals, then shut down. Missing interpreters/artifacts/versions,
schema errors, ordinary Tool-domain errors, the CLI machine boundary and
Ctrl-C cancellation are exercised. Host captures use the existing corrected
local CLI candidate; Release Band 6 still owns its publication.

All docs tests: 110 passed / 405 subtests. Native metadata SDK suites:
49 Node and 50 Python passed. Web: 1,247 passed / 153 files; final focused
docs: 38 passed. Typecheck/native lint and applicable Python quality checks
pass. Browser: 48 final visits across three engines/four widths/JS on-off;
eight scoped article axe checks have zero violations and retain incomplete
color-contrast results. No manual AT or native Windows/Linux run is inferred.

The compiler still validates 85 pages, 59 historical routes, 715 fragments
and 58 ledger rows. A 66-section SDK retention inventory preserves exact
Reference ownership as pending. Earlier approved content is unchanged except
one A cross-link following Python's corrected Agent Package heading;
reversing that URL reproduces A's accepted Markdown hash. Public latest
remains v0.1, and v0.2 remains staged. No runtime/schema change, paid request,
external mutation or package publication occurred.


### M17C Batch 6 Checkpoint C builder verification — 2026-12-18

See `m17c-batch6-c-verification.md` and `assets/m17c-batch6-c/` for actual
source hashes, commands, observations, versions and limits. MCP and provider
guides received owner visual/editorial approval on 2026-12-18, with D authorized. Whole-batch independent
review, hosted CI and public promotion remain open.

A real phase-scoped authenticated MCP import completes one Tool call.
Standalone serve and Codex CLI 0.157.0 initialize/list/call the installed
JSON Tool successfully with no model turn. Actual external SDK/headless
export calls return Ada and the endpoints stop with their owners. A complete
process model records initialization and three requests/responses. Seven
negative cases reject wrong authorization, missing env, allowlist/phase/server
problems and process startup/protocol failures without fallback. Both core
examples also complete with released CLI 0.1.48; captures separately identify
the already-corrected local candidate queued for Release Band 6.

Reference Knowledge/Memory suites pass 36 mocked/unit conformance tests;
no live backend is inferred. Native CLI: 145 pass. Native SDK service suites:
31 pass and one optional configured-workspace skip each. Docs: 114 pass /
405 subtests; final focused capture checks: 4 pass. Web: 1,249 pass, including
40 final focused docs checks. Typecheck/native lint and API quality checks pass.
Browser: 48 three-engine/four-width/JS-on-off visits, with zero scoped axe
violations and incomplete contrast results retained. No manual AT approval
or native Windows/Linux run is inferred.

All 85 pages, 59 historical routes/715 fragments and 58 ledger rows remain;
42 historical sections retain explicit reference owners. Approved A/B and
previous batches are unchanged. The final recorded model sources include the requested comments and verified
service usage fields. Public latest remains v0.1; v0.2 is staged.
No paid request, package publication or runtime/schema change occurred.


### M17C Batch 6 Checkpoint D builder integration — 2026-12-18

Owner C visual/editorial acceptance is passed and D authorized. See
`m17c-batch6-d-verification.md` and `assets/m17c-batch6-d/` for complete deployment
inputs, actual diagnostics, source hashes and 152-section historical retention.
All ten Run pages pass the 240-visit browser matrix with JS on/off; Dockerfile
syntax/copy/download bytes are preserved, including WebKit's extension handling.
Scoped article/diagram/trace axe checks have zero violations with contrast
incompletes retained. No manual AT approval is inferred.

Local tests pass: CLI workspace 1,371 plus six separately enabled real Python
wheel/environment checks; Node SDK 119 and Python SDK 105, each plus its real
native integration; Registry docs 116 / 405 subtests; web 1,251 including 42
focused docs checks. Native format/quality/typecheck/lint and production build
pass. Native SDK optional skips and incomplete contrast remain explicit.

The exact Docker build verifies CLI checksum/version but fails frozen Registry
access with TLS DecryptError under this arm64 host's amd64 emulation. Actual
native macOS app/frozen replay passes. The added native Linux CI job built and executed the exact image successfully,
owner-confirmed on 2026-12-18; the earlier emulation failure is not a native failure.
Owner D visual/editorial approval passed on 2026-12-18; all four owner checkpoint approvals are complete. Full Batch 6 independent Claude review passed with no findings, owner-confirmed on 2026-12-18. All hosted CI passed, explicitly including native Linux container verification, owner-confirmed on 2026-12-18. Batch 6 acceptance, owner PR merges and local branch restoration to synchronized `feature/category-hardening` are complete (2026-12-18).
Public v0.1 and staged v0.2 state, accepted A–C and previous recipes/content remain.

### M17C Batch 7 Checkpoint A source/catalog verification — 2026-12-18

See `m17c-batch7-a-verification.md` and `assets/m17c-batch7-a/` for the
46-entry source/README/release register, candidate dispositions, exact commands,
actual installed outputs, source corrections and published-package decisions.
All eleven exact published Templates generate with their required variables.
The already-known released CLI 0.1.48 Python setup defect is reproduced in six;
the existing corrected local CLI candidate passes all six no-key checks.
That correction remains a Release Band 6 requirement, not a new release claim.

Thirteen Tool source paths and fourteen application/provider source projects
were tested/built in isolation. Twelve installed Tool releases have asserted
outputs, using local HTTP/model fixtures for network and credentialed actions.
Seventeen non-Tool releases load through published Python SDK 0.1.18.
Actual source/generated deterministic SDK hosts and MCP import Runs succeed;
source Harness-managed exports and standalone MCP serve return local Tool
results. The source CLI worker writes its brief through a loopback model
fixture. Existing approved paid first-run evidence is reused only after exact
manifest/receipt-hash matching. No new paid service, real message/mutation,
database provider setup or package publication occurred.

Final Registry docs regression: **119 passed / 422 subtests**, zero failures
or skips. Configured Python quality checks pass. Changed example Node tests
and builds, strict Tool lint, five real consumer installs/frozen replays and
the unpublished Tool dry-run pass. Public latest remains v0.1 and local staged
v0.2 preview is refreshed. No frontend/browser or whole-batch CI/review pass
is claimed; B and C are not started.

Seven published source definitions need explicit standards before current
authoring lint can pass; two published Templates have an env-file mismatch.
They remain untouched pending owner decisions, separately from the optional
MCP Template dependency refresh. README acceptance and final A owner approval
remain open. Per owner direction, no additional source PR was created; the
reviewable correction branch and its already-accessible exact source commit
are recorded, and further commits/pushes are owner-managed.

### M17C Batch 7 authorized package preparation — 2026-12-18

The owner authorized seven Component patches and two Template fixes, stopping
before publication. See `m17c-batch7-a-release-preparation.md` and
`assets/m17c-batch7-a-release-preparation/` for the exact versions, source
hashes, commands, archive inspections and publication order.

All nine candidates pass strict CLI lint, publication dry-run, local packaging
and independent Registry packaged APDS evaluation. All seven Components pass
resolved evaluation with complete dependency-free graphs. The Component bodies
are unchanged apart from standard/schema/version metadata. Rebuilt Memory
contracts preserve their record rules and update versioned IDs and build hashes.

Both generated Template payloads pass tests/builds (Node host three tests,
embedding host five), including real env-file loading and terminal overrides.
The Node host completes a deterministic Run; the embedding process returns the
expected 1,536-dimensional vector/metadata through a loopback-only fixture.
No model key, paid embedding or external backend was used. Formatting passes.

Both Template candidates request the new React Loop 0.1.1. Exact generation
currently rejects that unpublished version, as expected. Payload verification
uses an isolated copy with only the Loop request changed to the existing
0.1.0, whose authored body is identical. Installed state and locks are produced
by the real CLI. This does not claim exact new-version resolution; that check
remains open after owner publication of the Components, before confirmation of
the Templates. No publication, source push/commit/PR or dependent-package/app
update was performed. All nine owner-publication and confirmation gates remain
unchecked; Checkpoint B has not started.


### M17C Batch 7 publication confirmation and dependent preparation

The owner published the first nine patches. Exact anonymous public manifest and
README checks, seven fresh signed/attested installs and frozen replays, seven
released-SDK loads, two exact Template generations, eight Template tests and both
builds pass. Both generated Templates resolve declared React Loop 0.1.1. The
Node host completes its deterministic Run. See
`m17c-batch7-a-release-confirmation.md`; the first-group exact-generation gate
is closed. No new builder publication/commit/push/PR occurred.

The owner then authorized the remaining dependent releases. Full inspection
found missing standards in incident-response-loop and incident-operator-style;
the owner explicitly approved their two patches before edits. This second group
now contains eight candidates: those Components, Ops Console and five Templates.
All eight pass strict standalone and packaged CLI lint, dry-run, archive/source
checks and independent packaged APDS evaluation. Ops Console's complete
candidate graph is conformant using the new actual source candidates and actual
installed published dependencies; this does not claim unpublished versions are
available through the Registry.

Five generated Template payloads pass fifteen tests. Python SDK-hosted Harness
completes a deterministic Run; MCP import and actual managed export pass. The
provider lab completes with six deterministic model callbacks, one loopback
embedding request, two local/reference Knowledge requests and one Memory write
against the updated Memory version. No paid provider/backend, GitHub/Slack action
or real customer data is used. Support/Triage payload verification temporarily
selects the old published Ops Console only in isolated copies; final exact
resolution waits for new Ops Console publication. The existing corrected CLI
candidate is explicitly used for their known Python setup issue, remaining a
Release Band 6 release requirement.

Formatting passes. The Ops catalog's earlier no-Loop wording was incorrect and
is corrected; docs platform regressions pass 26 tests / 104 subtests, and local
staged preview is refreshed with latest still v0.1. First-group source content,
unpublished consumer apps and root README remain unchanged. See
`m17c-batch7-a-dependent-preparation.md` and its receipts. All eight second-group
publication/confirmation boxes remain open. Catalog Git pins await owner source
commit/push; no B/C, hosted CI or independent review completion is claimed.

### M17C Batch 7 app refresh and triage publication closeout — 2026-12-18

The earlier dependent-preparation section is a historical pre-publication snapshot.
All eight second-group exact releases are now owner-published and independently
confirmed, alongside the first nine. The separately approved triage-worker-python
0.1.6 correction is also published and confirmed; eighteen patches total.

All seven maintained source apps have current pins and affected source/README
references, preserving generation provenance. Actual CLI installs write every
lock; strict signed/attested frozen replay passes. Clean authored-source copies
pass 26 tests and applicable builds/scoped runtime checks. No paid provider or
real messaging action is claimed. The Ops adapter now omits Tools missing required
environment while preserving other validation failures.

Triage 0.1.6 passes strict standalone/packaged lint, dry-run, exact archive match,
local CLI generation, eight tests and real SDK/LangChain JSON Tool invocation
without Slack/GitHub credentials. The owner-published exact release then passes
anonymous manifest/README/source comparison, fresh public Template generation,
exact payload comparison, signed/attested frozen replay, eight tests and the same
real local Tool call. Generation uses the existing corrected CLI candidate; this
is not a claim that the known setup correction is released.

See `m17c-batch7-a-app-refresh.md` and its four command-receipt files. All completed
app/preparation/publication checks are marked. Owner source commit/push, affected
catalog source-pin reconciliation and final A approval remain open. No B/C work,
new hosted CI or independent review acceptance is claimed.

### M17C Batch 7 Checkpoint A source delivery and owner acceptance — 2026-12-18

The owner pushed Examples `90ad39a6e481cc86ba66e6bd921abcc72fbb35f0` and approved the current
batch work. All 46 catalog source revisions now use that exact commit. All 57
source/Template README links were fetched anonymously and byte-matched against
committed source. Unchanged subtrees retain matching earlier receipts; changed
Components/Templates/apps use the new release and app-refresh evidence.
Seven former illustrative Component entries are now fixture-verified for their
actual validation/inspection scope; current totals are 45 fixture-verified and
one reused live-executed first run. Ops 0.1.7 and seven Template pins, including
triage 0.1.6, match verified releases. Obsolete source-standard and .env.local
warnings are removed. CLI setup qualifications remain.

See `m17c-batch7-a-source-reconciliation.md` and its source/entry/summary receipts.
Owner README/content approval and A source-pin gates are closed. B/C remain
unstarted. The public latest edition remains v0.1; no promotion is authorized.

### M17C Batch 7 Checkpoint B builder presentation/filter verification — 2026-12-18

See `m17c-batch7-b-verification.md` and `assets/m17c-batch7-b/`. The catalog drops
its right TOC, shows concise source-authored summaries and badges, and aligns
paired desktop card rows/actions with a single-column mobile layout. Full
requirements/outcomes/refs/goals/evidence/provenance stay in native disclosures
and server HTML; compiler heading IDs are preserved, including filtered cards.

Ordered authored goals, counts, overlap/reset/empty state, GET URLs, ordinary
history and no-JS behavior are tested. Filtered canonical anchors reveal through
CSS without JS; hydration covers accessible focus, intercepted History API links,
malformed hashes and cancelled/modified/new-context focus guards without changing
shared navigation. Rich and historical payloads both render. Negative schema
cases cover duplicate/unknown goals/entries, dangling related pages, unsupported
status, missing/blank evidence and incomplete Template/source pairing.

Web: 1,261 tests / 154 files, typecheck, zero lint errors (five existing unrelated
warnings), and isolated native production build pass. Registry: 119 Docs tests /
422 subtests; final platform 26 / 104 pass. Browser: 24 combinations across three
engines, four widths and JS/no-JS, with full goal/history/anchor/keyboard and
alignment/no-overflow checks; Chromium axe reports no catalog violations.
Actual source-backed SSR captures have an explicitly isolated routing boundary;
live authenticated owner visual/editorial acceptance is still pending. Local
preview is reconciled with public latest v0.1 and v0.2 staged. No C work, new
hosted CI, Claude approval, commit/push/PR, publication or promotion is claimed.

**Checkpoint B owner link correction:** Removed Contribute an example, which
incorrectly pointed to GitHub Issues without contribution instructions. The
repository link stays; M17D owns contribution guidance. Preview revision
`m17c-batch7-examples-005` is reconciled. Final copy-only targeted checks pass
62 tests; compiler/fixture digest, full 46-entry Markdown metadata, canonical
IDs and absence of the misleading link are explicitly verified.

### M17C Batch 7 Checkpoint C builder integration — 2026-12-18

See `m17c-batch7-c-verification.md` and `assets/m17c-batch7-c/`. All 58 archived
source rows, 59 routes/715 meaningful fragments and 19 substantive Examples
sections have actual destinations/scoped dispositions. Three retained canonical
URLs correctly return documents with legacy maps; 56 other routes redirect.
The Package Health URL precedence is explicit, with detailed old contract topics
still assigned to Reference. Valid links do not assert complete later content.

Real PostgreSQL-backed tests compare full catalog/navigation/Markdown projection,
all 46 search anchors, all 59 route responses/715 target IDs, and unchanged
representations for all 58 archived/latest pages across staging. Compiler/schema
negative cases include title/identity/version/source/guide/evidence/Template-pair
failures. Public staged reads stay blocked; public latest remains v0.1.

Forty exact selected public manifests/READMEs match current source; sixteen older
manifests match earlier snapshots. Exact A CLI-created install/SDK/Template/runtime
receipts are reused where unchanged. No new paid provider request/publication or
false old-archive byte-download claim. Eleven app/Template pairs and both exact
no-model SDK smokes remain separate from full model-backed execution claims.

Final checks: 1,261 web tests; typecheck/lint/build; 122 Registry Docs tests /
592 subtests; all configured Python quality equivalents. Twenty-four browser
combinations cover three engines, four widths and JS/no-JS, including three
historical SDK aliases per combination, goal/history/focus/keyboard/overflow and
alignment. The requested top links stack on mobile without a dot and stay inline
on desktop. Browser fixture hydration is synchronized before synthetic DOM
injection; product behavior is unchanged. Authenticated real-device/full Next
routing is not inferred from the isolated source-backed browser boundary.

A/B owner approvals are passed. C/full-batch owner signoff, independent Claude
review and hosted CI remain open. Forty-one explicit Security/Reference scaffold
pages, M17D/E and final M17F source retention/promotion remain later work; no
public v0.2 promotion, commit, push or new PR is performed.

**Batch 7 owner acceptance (2026-12-18):** C and the full batch are approved.
The subsequent requested definition-inspection sentence removal is incorporated;
entry scopes/evidence are unchanged. Claude review and hosted CI remain pending.

**Batch 7 independent review (2026-12-18):** The owner confirms Claude passed
with no findings. A/B/C/full-batch owner approvals are already passed; hosted CI
remains the only Batch 7 acceptance gate before merge. No new test execution,
merge or public edition promotion is claimed from the review report.

**Batch 7 CI acceptance (2026-12-18):** All hosted CI passed, owner-confirmed.
All owner approvals and Claude review (no findings) already passed. Owner merges
CLI/Registry/Examples first, then confirms before local branch restoration. No
merge or promotion is inferred. The following owner-requested plain-package-link
markup amendment has separate local validation; hosted confirmation preceded it.

**Batch 7 merge/local restoration (2026-12-18):** The owner confirmed CLI #147,
Registry #156 and Examples #46 merged. All three local checkouts are restored to
feature/category-hardening and fast-forwarded to origin (8aadddc4c6b8,
33de594efa19, d5e2da8dc602 respectively); review-branch ancestry and zero
commit divergence were checked. Worktrees were clean before switching. These
closeout notes are local edits; no new tests, merge commit, push or promotion.


### M17C Batch 8 — Security & Trust verification gates

Use the paired Registry draft and tasks checkpoints as the scope. Evidence for a concrete claim must identify exact code revision, CLI version/build, package/version or fixture, actual command/action, expected/observed result and source/observer/time/scope where relevant. Capture sanitized receipts at `m17c-batch8-a-verification.md`, `m17c-batch8-b-verification.md` and a final closeout with links to fixtures/assets. Do not duplicate old accepted evidence unless scope/revisions match; no production mutation or credentialed external service test.

| Gate | Cases and required observations |
| --- | --- |
| A / Health | Exact public selected version + UI/API evidence; positive path and genuinely achievable incomplete path. Valid optional unsigned example or equivalent verified missing state, explicit fixture/live label, actual consumer strict policy consequence. No fabricated proof. Verify missing/failed/unknown/NA distinction, scope, observer and actual timestamps, no overall safety score, legacy policy, private graph withholding, Template strict flag exception, Python target/dependency scope. |
| A / signing | Isolated generation/export/registration, modes, active vs inactive/unregistered signer, signed publish actual result, no unsigned fallback, strict positive plus missing/invalid/root/expired/mismatch rejection, recorded signer revocation history, new-format complete release vs historical single archive. Preserve receipts without secret material. |
| A / scan | Fixture clean complete vs partial/queued/running/failed/missing, suspicious/infected precedence, infected yank, independent targets vs aggregate, benign invalid archives and limits, no dependency vulnerability promise or test malware upload; discovery/installation/withdrawal boundaries. |
| B / access | User/org role matrix and signer operations, owner safeguard, public anonymous and private authorized vs unauthorized metadata/search/install, noindex/canonical/shared-link controls, entitlement state matrix (trial/active/manual/past_due/canceled/paused), local files not remotely revoked. |
| B / PAT | Profile create/reveal and revoke behavior in test, scopes (all eight kinds and older Tool-only), no-scope install, flag/env/cache and whoami, device/paste/no-write where documented, token expiry/revocation only if implemented; no real token exposed. |
| B / privacy | Browser/Registry/CLI payloads and exclusions, DNT/GPC, first-use/Run events per mode and outcome, no SDK duplicate, anonymous transport, env/config opt-out precedence and state/enqueue/send suppression, fail closed on invalid config, no actual feedback or telemetry sent. Distinguish provider/local trace/operational logs. |
| Final | Native Registry docs compiler/DB/link tests, unchanged public/latest v0.1; 59 routes and 715 fragments, 58 source rows, preserved Reference destination; agent-readable Markdown/browser parity and accessible responsive review; applicable native CLI/Web verification. All gates currently unchecked; owner A/B/final, Claude and hosted CI mandatory before merge. |

### M17C Batch 8 Checkpoint A builder verification — 2026-12-19

[Verification](m17c-batch8-a-verification.md) records the four package-trust pages,
exact public release and isolated incomplete publication, strict positive/negative
CLI consequences, existing crypto/policy/scan tests and native checks. Public
Devwork Copilot 0.1.11 and JSON Transform 0.1.2 Health are dated observations;
no fixture is described as a public release or actual GuardDuty execution.
The optional unsigned fixture has verified attestation and queued/incomplete scan,
not a fabricated clean result. The released CLI rejects it before download.

Registry trust: 240 tests; docs/publication/signer integration: 164 tests / 632
subtests. Web SSR/compiler: 42 tests. Selected Rust: 23 executed, one explicitly
optional historical proof-replay case ignored. Browser: 24 engine/width/JS
combinations and 96 page visits. Checkpoint B drafts are unchanged; full-batch
owner/Claude/CI gates and Reference Batch 9 remain open. A owner review pending.
Public v0.1 and all 58 archive files remain unchanged; v0.2 stays protected/staged.

**Batch 8 A owner acceptance (2026-12-19):** The owner confirms visual/editorial approval after the recorded copy refinements and authorizes B. This does not imply B, full-batch Claude/CI acceptance or public promotion.

### M17C Batch 8 Checkpoint B builder verification — 2026-12-19

[Verification](m17c-batch8-b-verification.md) records 415 Registry tests / 735
subtests, 105 targeted web tests and 26 selected Rust checks. New regressions
exercise actual temporary-database PAT creation/revocation and one-time device
issuance, denied/expired device flows and 28 entitlement combinations; actual
profile scope/reveal/copy/revoke controls; real CLI credential precedence,
stdin/no-write/device flow; and suppression of an event queued before opt-out.
Existing suites retain role/visibility/publish-scope, private metadata/SEO,
post-commit operational events, browser DNT/GPC, feedback and all Run-mode privacy.
No real accounts, billing, analytics, feedback or external model requests.

All seven security pages pass 24 browser combinations / 168 visits. Shell-toggle
checks now read authored options, checking selected/copied commands and no-JS
fallback for the telemetry and credential examples. All 58 archive files and
59 routes/715 fragments remain; approved A content hashes are unchanged. B and
full-batch owner/Claude/hosted CI gates are open; public v0.1 remains latest.

**Batch 8 B owner acceptance (2026-12-19):** Visual/editorial approval passed, owner-confirmed. Both checkpoints are approved; independent full-batch Claude review and hosted CI remain open. The owner additionally requested a matching Python SDK API link beside Node SDK API in Home’s technical-reference section.

**Batch 8 independent review (2026-12-19):** Owner confirms Claude full-batch review passed with no findings. A/B owner approvals are recorded. Hosted CI remains open; no additional test execution, merge or publication is inferred.

**Batch 8 hosted CI acceptance (2026-12-19):** The owner confirms all CI passed. Owner A/B approvals and independent Claude review without findings are passed. The owner will merge CLI #148 and Registry #157; local checkout restoration waits for merge confirmation. No additional local test execution or public promotion is inferred.


### M17C Batch 9 Reference — planned verification (not executed)

| Gate | Evidence required |
| --- | --- |
| A pilot | Actual built CLI revision/version, recursively captured help, parsed invocations and actual isolated whoami/Knowledge/package positive and failure receipts. Index navigation, source/Markdown option table coverage, scoped owner pilot approval. |
| A CLI drift | Generated deterministic parser snapshot CI and Registry snapshot-doc contract check in relevant CI. Intentional missing/extra/renamed flag, wrong subcommand path, stale parser snapshot, missing positional and valid nested/global/hidden exception cases. Exact source-pin and paired sync check. Neither check compares two independent authored lists; no private Registry access from public CLI CI. |
| A full | All 16 commands and index/installation; current release/candidate qualifiers; help vs runtime behavior, defaults/constraints/exits/structured output incl frozen/install and package/publish, parser-check samples; valid and negative local fixtures; no real publishes. Owner A. |
| B SDK/Harness | Actual released SDK import/export/type/syntax checks in both languages, exact signatures/capability/return/error scope and discovery overrides, deterministic provider/Harness lifecycle and cancellation/hook/approval events, config and wire format checks. Toggle both languages SSR/no-JS/Markdown/keyboard/copy/deep link/viewports. Owner B. |
| C manifest/contracts | Canonical schema and rule coverage all eight kinds, minimal valid examples plus invalid cases, conditional fields, selector/default/shared content/anchors/search/no-JS/full text export and copy/keyboard/responsive/accessible controls; valid data formats and negative Tool/Knowledge/Memory/Loop checks, APDS vs runtime distinction. Owner C visual acceptance. |
| D infrastructure | Supported env precedence, Python targets/distributions/lock/frozen/legacy behavior, release/signature/keyset and health fields, statuses/reasons/bounds/access/sec no-store, discovery facets/sorts/pins/version/private boundaries verified from actual fixtures and nonmutating exact public reads, no fabricated security evidence. Owner D. |
| E | Actual compiler/DB/platform tests, all 58 source rows / 59 routes / 715 fragments, no Reference scaffolds, staged Markdown+search+SSR/no-JS/browser and public v0.1 unchanged; native applicable CI; owner final, independent Claude review and hosted CI. |

Record exact source versions, inputs/source pins, commands/action, expected and observed contract, successful and negative receipt, and fixture/illustrative vs executed status in per-checkpoint reports. Never assert parser metadata proves runtime behavior or present unreleased behavior as shipped. Full acceptance pending.

### Batch 9 A pilot builder checks — 2026-12-19

[Verification](m17c-batch9-a-pilot-verification.md) records real parser/help/table coverage and 39 isolated runtime cases on each of the released and candidate CLI binaries. Registry docs 54 tests / 582 subtests; web docs 42; selected Rust 62; native formatting, Clippy, typecheck and modified-test lint pass. Four pilot pages pass 24 browser combinations / 96 visits; final index/sidebar order additionally passes four desktop/mobile JS/no-JS cases. All historical sources/routes/fragments remain. Owner pilot approval and actual A CI drift implementation remain pending; no later checkpoint or hosted acceptance inferred.

### Batch 9 A full builder verification — 2026-12-19

[Full A report](m17c-batch9-a-verification.md) records the completed 18-page CLI reference, paired parser/compiled-table/example CI checks, source pin and actual positive/negative entrypoint receipts. All 63 documented argv parse with the CLI. Registry 63 tests / 592 subtests pass, including local PostgreSQL; final new checker tests also pass independently. Web full suite: 1,265 tests / 155 files; final docs SSR/Markdown/navigation/disclosure checks: 43. Required native formatting, Clippy, Python quality, typecheck and modified-source lint pass. Browser matrix: 432 visits, structural follow-up 72, native disclosure keyboard and direct-fragment behavior in six engine/JS combinations. Eight real scope-example CLI calls and five format/scaffold calls supplement the earlier runtime evidence. Historical source/route/alias integrity and concrete B/C/D retention responsibilities are recorded. Owner full A acceptance passed on 2026-12-19; later checkpoint/full-batch review/hosted CI gates remain open. B remains unstarted pending explicit owner authorization.

Owner-requested signer-control follow-up: final web suite **1,268 tests / 155 files** passes, including UUID/fingerprint copy, repeat announcements, clipboard failure/retry and button reset. Typecheck, modified-source ESLint/Prettier and nine isolated real-browser/viewport checks pass; Chrome axe has no WCAG A/AA findings. Synthetic account data and intercepted clipboard only, with account mutations denied. Namespace reference now links to the exact profile controls. [Evidence](m17c-batch9-a-verification.md#owner-follow-up-namespace-signer-controls). Full A owner acceptance passed on 2026-12-19; B remains unstarted pending explicit authorization.

### Batch 9 B builder verification — 2026-12-20

[Verification](m17c-batch9-b-verification.md) and its [summary](assets/m17c-batch9-b/verification-summary.json) record the six completed SDK/Harness reference pages. Published SDK exports, signatures, overloads, 95 exact Harness type aliases, environment/discovery errors and typed callbacks are source-verified. The 19 Harness example pairs include actual released-CLI lifecycle/events/cancellation, explicitly identified callback-transport fixtures and real process-helper frames; declaration fences remain reference syntax. Nineteen root-context configuration examples pass schema checks; each released/candidate CLI passes 19 positive and 26 negative configuration cases. All 181 original configuration table lines are unchanged.

Registry docs/temporary PostgreSQL: **72 tests / 592 subtests**. Web full suite: **1,277 tests / 155 files**; final SSR/Markdown/navigation checks: **52**. Full SDK suites: Node **113 passed / 8 skipped**, Python **114 / 8**. The separately retained runtime baseline is **243 native tests**; published Harness SDK verification is **62 passed / 2 optional skips**. New Harness examples pass 16 strict TypeScript checks and 32 execution checks with exact source hashes; the original three example pairs are also reverified. Build, typecheck, modified-source lint and native formatting pass; no skipped case is counted as passed.

Browser coverage: all six pages, Chrome/WebKit/Firefox, 1440/768/390/320 pixels and JavaScript on/off (**24 combinations / 144 visits**). Final description-first entries and configuration excerpts additionally pass **18 combinations / 36 visits**; moving the unchanged scopes block into its own section passes four further desktop/mobile/no-JS checks. Language selection, exact copying, keyboard focus, syntax, local type links, nested accessible TOC labels, bounded tables, no-JS fallback and Chromium switcher axe checks pass. A real three-pixel WebKit/320 overflow led to restricting compact-type no-wrap to table cells; prose links can wrap, with unit and computed-style checks retaining both requirements.

The compiler is deterministic, all six B pages are complete, 58 archived sources and 59 routes/715 fragment keys are preserved, A/non-B sources are unchanged and eleven C/D scaffolds remain. Public latest is v0.1 and v0.2 stays staged. Owner B visual/editorial approval, C/D/E, independent full-batch review and hosted CI remain open; native Windows/Linux, real VoiceOver and paid-model runs are not claimed.

**Owner partial acceptance (2026-12-20):** Node SDK API, Python SDK API, Harness SDK API, SDK package discovery and Harness configuration are approved. The owner requests a clearer Harness protocols page with retained contract detail, concrete messages/exchanges beside the tables and verified consumer SDK handling. The five approved sources are pinned in `integration/owner-approved-five-pages.json`; protocols refinement and full B acceptance remain open. Baseline checks above do not stand in for verification of the new protocol examples.

**Protocols refinement verification (2026-12-20):** The revised reference passes final source/heading/Markdown compilation, **52 docs checks**, **72 Registry tests / 592 subtests**, **1,277 web tests** and **24 browser combinations / 24 protocol-page visits**. All 121 original field/header rows and 20 original headings remain; 43 titled JSON examples are matched to captures/contract fixtures. Two Node/Python consumer pairs pass strict TypeScript and four actual CLI cases (success and typed readiness failure in both languages), with 14 positive control and 14 host callback correlations. Six disclosures are keyboard-tested, including table focus/horizontal access after expansion, selected-language copying and no-JS content. Actual MCP HTTP output corrects the advertised version to 2025-03-26; client-requested 2025-06-18 is not mistaken for the server's response. Latest emphasis/partial-message wording leaves all executable fences unchanged and passes source/compiler checks. The other five approved pages remain byte-identical. Protocols/full B owner acceptance and full-batch Claude/CI remain open.

**Release Band 6 full-documentation editorial verification (owner request, 2026-12-20):** Cover every final v0.2 page and compiled guide Markdown, including newcomer purpose/context/terms, unnecessary or premature teaching content, and concrete structured examples with sender/recipient, message role, action/result mapping and complete-versus-selected-field labels. Preserve technical facts and useful catalogs; compare examples with actual sources, keep protocol/version first where present, and verify SSR/no-JS/text parity. Present source-linked recommendations for owner decisions before broad edits and M17E Knowledge source freeze. The authorized protocols pass is recorded separately; this planning addition does not claim the full-doc audits are completed.

**Checkpoint B owner acceptance (2026-12-20):** Owner explicitly approved all six B pages, including final Harness protocols refinements. [Source-pinned acceptance](assets/m17c-batch9-b/integration/owner-approved-checkpoint-b.json). This closes owner B visual/editorial acceptance only; C remains unstarted until separately authorized, and independent full-batch Claude review and hosted CI remain pending.

### Batch 9 C builder verification — 2026-12-20

[Verification](m17c-batch9-c-verification.md) records all-eight schema-backed
manifest examples, released-CLI standalone/packaged evaluation and positive/negative
Knowledge/Memory/Loop fixtures. Review the scope/source/export audit, retained
Tool schemas, actual vector bytes/query and generated Memory envelope. The manifest
explorer uses complete authored MDX, native no-JS content, a sticky chooser and
linked definitions/TOC targets that open the owning kind/disclosure and clear all
sticky surfaces. Shared identity stays visible; environment is grouped under Tool
behavior, with schema validity elsewhere qualified. Tables have distinct accessible
names and the descriptions contain no schema-projection filler. The final browser
follow-up checks every kind's exact copied manifest and fragment placement in three
engines; Chromium additionally runs axe. Other B sources remain byte-identical,
58 archived MDX pages and 59 routes/715 fragment aliases remain, and D is unstarted.
C owner approval and full-batch Claude/hosted CI remain pending; automation is not
manual assistive-technology or owner visual/editorial acceptance.

**Checkpoint C owner acceptance (2026-12-20):** Owner approved all six references
and the manifest explorer. [Source-pinned acceptance](assets/m17c-batch9-c/integration/owner-approved-checkpoint-c.json).
D remains unstarted pending separate owner authorization. Independent full-batch
Claude review and hosted CI remain pending; this records approval only, with no
additional test execution or public promotion.

### Batch 9 D builder verification — 2026-12-21

[Verification](m17c-batch9-d-verification.md) records all five package-infrastructure references, real published release/Health examples, exact source-backed field/status catalogs and actual CLI/SDK checks. API baseline **424 / 672 subtests**, web baseline **1,287**, native scoped checks, typecheck/lint/build and source/export audits pass. Final Python disclosure refinements pass **24 API source checks**, **63 docs/SSR/CodeBox checks** and **24 browser combinations / 24 visits**, including all nine disclosure controls, expanded table access and nested shell selection with JS on/off. Keep baseline and follow-up scopes distinct. Owner D acceptance, full-batch independent review, hosted CI and E remain pending. Public latest v0.1 and staged v0.2 are unchanged.

**Checkpoint D owner acceptance (2026-12-21):** Owner approved all five references and current refinements. [Source-pinned acceptance](assets/m17c-batch9-d/integration/owner-approved-checkpoint-d.json). E remains unstarted until separately authorized. Independent full-batch Claude review and hosted CI remain pending. This records acceptance only; no additional tests or public promotion are claimed.

### Batch 9 E builder integration — 2026-12-21

[Verification](m17c-batch9-e-verification.md) and [summary](assets/m17c-batch9-e/verification-summary.json) record 85 complete pages/35 references, 58 unchanged historical sources/691 source headings and all 59 routes/715 fragments. All 194 compiled-doc CLI invocations parse; both actual CI drift entrypoints pass and reject three temporary negative deviations. All 44 real publisher pins/ranges pass the new CI-blocking exact-manifest check; 19 new unit cases hold missing/yanked/range/identity/error behavior. Registry full baseline **1,475 / 952 subtests** (4 skips) plus final **48 / 10** targeted checks; web **1,287**, Rust **1,379** (7 ignored), Node SDK **113 / 8 skipped**, Python SDK **114 / 8 skipped**, native quality and isolated build pass. The optional actual-CLI APDS check also passes separately; three filesystem-specific cases remain unexecuted. Browser: **432 visits** across all references/Home plus **24** final Home follow-up visits, three engines, desktop/mobile, JS on/off. Source-linked inventory validates 30 incoming non-doc website links with 14 corrections; Home CLI row restored. Owner E/final approval, independent Claude review, hosted CI and merge remain open. Public latest v0.1 and staged v0.2 are preserved. Full release-band factual/editorial audits and deployed cutover remain separate.

**Final Batch 9 owner acceptance (2026-12-21):** Owner explicitly approved E and the final batch. [Source-pinned receipt](assets/m17c-batch9-e/owner-approved-final-batch9.json). Independent Claude review, hosted CI and owner merge remain pending; no release, public promotion or branch restoration is inferred.

**Batch 9 independent review (2026-12-21):** Owner confirms Claude review passed with no findings. [Review receipt](assets/m17c-batch9-e/claude-review-passed.json). Final owner approval is already recorded. Hosted CI and owner merge remain pending; this status update does not claim additional test execution or public promotion.

**Batch 9 hosted CI acceptance (2026-12-21):** Owner confirms all CI passed after CLI conflict resolution. [CI receipt](assets/m17c-batch9-e/hosted-ci-passed.json). Final owner approval and independent Claude review are passed. Await owner confirmation of PR merges before restoring/synchronizing local `feature/category-hardening` branches. No independent run/SHA lookup, new test execution, merge, branch switch or public promotion is claimed by this status update.

**Batch 9 merge/restoration closeout (2026-12-21):** Owner confirmed CLI #149 and Registry #158 merged; origin merge commits verified. CLI `ca2a999`, Registry `990ad78` and web `4622e1e` are on local `feature/category-hardening` and synchronized. All three restored trees match the reviewed branch content, and all were clean before this tracking update. [Receipt](assets/m17c-batch9-e/merged-and-restored.json). No new tests, commits, pushes or public promotion; only local closeout notes changed afterward. Later README/release-band and promotion gates remain separate.

**M17F released/deployed pre-cutover evidence (December 22 local / December 23 UTC):**
[Actual verification](m17f-precutover-verification.md) records official CLI 0.1.49
and published SDK 0.1.19 Try/Build/Template, Tool/Agent-load/Harness-host,
negative and packaging checks; 92 current API tests / 234 subtests, 74 Web
tests, 6 CLI parser-reference tests and 46 live package requests pass. Production
protected preview matches all 85 reviewed Markdown/heading records and both
structured guide IRs; public latest remains v0.1, with anonymous isolation and
all 58 historical pages checked. The [acceptance matrix](m17f-acceptance-matrix.md)
links prior evidence separately from this pass. One post-merge Python ARM macOS
allocation ended cancelled with zero steps; four other jobs and identical-source
PR CI passed. This remains an explicit hosted-CI disposition, not a claimed pass.
T-DOCS-12, public promotion and final Stage 2 acceptance remain open until owner
release approval, guarded cutover and recorded post-cutover verification.


**M17F final targeted verification:** 29 current source tests pass; the fresh
loopback-only Chrome/WebKit/Firefox matrix passes 12 desktop/320px, JS/no-JS
combinations (72 visits). Six final public interaction cases pass across eight
paced document reads, with prefetch/mutations blocked. Prior owner native/AT/
authentication evidence is explicitly carried, not claimed rerun. The owner
confirms final fixes review/CI passed and defers the unexecuted Python hosted
allocation follow-up. Public v0.2 and immutable Knowledge remain at the same
reviewed digest. [Final signoff packet](m17f-final-signoff.md) and
[acceptance matrix](m17f-acceptance-matrix.md) close builder evidence; final
owner Stage 2 acceptance remains the single approval gate.


**Final owner acceptance:** The owner approves the complete final package on
December 22 local / December 23 UTC, 2026. M17F, Release Band 6 and Stage 2 are
complete under the recorded evidence and nonblocking dispositions. This approval
does not add test executions or turn the deferred Python runner, unfamiliar-user
research or native/capacity limits into passed checks. See
[final signoff](m17f-final-signoff.md).
