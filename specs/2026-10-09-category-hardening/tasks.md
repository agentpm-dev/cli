# Tasks

**Stage 2: Category-Enabling Hardening — Make the Agent Package Real**  
**Implementer:** Codex. **Independent reviewer:** Claude Code.  
**Authoritative requirements:** [`spec.md`](spec.md). **Verification:** [`test-plan.md`](test-plan.md). **Review:** [`review-checklist.md`](review-checklist.md).

> This document follows the **Stage 1 Immediate Hardening** task conventions: numbered **Release Bands**, numbered **Milestones** with A/B/C subtasks when a domain needs smaller slices (plus `.1` decimal inserts where one landed between existing slices), explicit **Scope notes**, implementation notes, checkboxes, and a band integration gate. Each milestone tells an implementer what *changes*, what is *not included*, its dependencies, the tests/evidence, and the acceptance conditions.
>
> **Each milestone has exactly one task list.** Its **Implementation checklist** is the work. Its **Binding requirements** are the authoritative constraints from `spec.md` that the work must satisfy — reference material, deliberately not checkboxes, so nothing is tracked twice. The four evidence requirements that apply to every milestone are stated once under [Per-milestone evidence requirements](#per-milestone-evidence-requirements) rather than repeated at every milestone; each milestone's own **Decisions/Acceptance** line carries the IDs it must map.

## How to use this implementation plan

- **Read `spec.md` first.** It is fully self-contained; do not assume access to its planning chat. Especially read the detailed APDS chapter blueprint and cases A–P before changing schema or validation. The blueprint guides the *authoring* of `semantics.md`; AgentPM implementation notes in that blueprint must not be copied into the normative standard.
- **APDS is human-first.** The versioned `README.md` must be a short, navigable introduction and `semantics.md` must be precise without becoming dense or repetitive. Short rules, examples when useful, links to schema/fixtures, and a dedicated newcomer editorial review are **required** alongside technical conformance. Do not sacrifice accuracy for brevity or reproduce the entire Stage 2 implementation spec in the published standard.
- `REQUIRED / AGREED` is not optional. `PREFERRED` is our strong suggested approach but Codex may improve it with evidence. `INVESTIGATE / EXPERIMENT` requires a documented outcome even when the feature itself is deferred. Claude reviews all normal D01–D24 decisions; escalate only product-semantic or high-impact compatibility conflicts.
- Each `Milestone X[A/B/C]` should normally fit a focused PR or review unit. Split again if necessary rather than merging unrelated backend/UI migrations into a giant change. A **Release Band** is a coherent integration/deployment boundary; parallel development within a band is fine with explicit dependencies.
- **Stage 1 owns** search correctness/facets/ranking/stars/trending, namespace pins/scoped search, shared detail shell, technical SEO, CLI scaffold/lint/output hardening, analytics, Python portability, lockfile v4, multi-artifact publishing, digest/signature/attestation and CI. Review actual landed/in-flight Stage 1 work before any overlapping change; do not implement a competing version.
- **Ship M1A.1 first, and early.** The old-client tolerance release has no dependencies and no gate: it is one permissive schema field so every already-released CLI can accept and round-trip `standard` before anything emits it. Without it, publishing a package with `standard` makes `agentpm lint` hard-fail (exit 1) on every CLI in the wild, and `agentpm new` fail during scaffolding. Ship it during Stage 1, in parallel.
- **APDS freeze gate:** M1B/M1C (and therefore M2A–M4B) cannot start until Stage 1 **M2** and **M11A** manifest-schema additions are merged. Those add fields to closed (`additionalProperties: false`) definitions in the very schema v1.0.0 freezes, so freezing first would make legitimate Stage 1 manifests nonconformant. M1A and all Band 4/5 work are unaffected. Details in `spec.md` §1.
- **APDS rollout safety:** new-release Registry enforcement and strict CLI validation must ship in a coordinated order. Historical released bytes remain immutable; cutover handling must be decided and verified. A fixture corpus or standard with unresolved semantic contradictions is not ready to freeze.
- **Documentation hard gate:** comprehensive docs and AgentPM-owned README cleanup begins **only in M17A**, after all Stage 1 milestones—including Stage 1 documentation/migration—are done. Normative APDS specification files and small feature-local help may be authored earlier.
- **Visual references:** `assets/landing-structure.png`, `detail-structure.png`, `landing-layered.png`, `detail-layered.png`, `explore-layered.png`. The three `-layered` images are **one site-wide redesign sharing a global shell**, and they are a **guide weighted toward layout** — strongest on structure, hierarchy and component inventory, with some styling worth taking selectively. Nothing is adopted 1:1 by default; **D21** decides adopt/adapt/reject per element with Zack's sign-off before the shell is built. The **existing website** is the default for colors, typography, design tokens, kind icons and the layered/floating aesthetic; the mockups contain fictional data, illustrative copy and invalid illustrative JSON. Because several elements are global, **M8B.1 builds the shell once and every page milestone adopts it** — see `spec.md` §9.1.
- **Milestone evidence:** Record exact changed repo paths/DTOs, tests actually run, CLI screenshots/terminal output, browser screenshots, backward-compatibility/migration notes, AC references, open D choices with option/rationale, Claude findings, and the merge/deployment order. Never check off tests not performed.
- **Milestone ID convention:** Stage 1 and Stage 2 share an `M<n><A/B/C>` namespace — `M11A`, `M13A`, `M14A/B`, `M15A/B`, `M16A/B` and `M17` all exist in **both** stages. In this document and its companions, a bare `M…` reference **always means this stage (Stage 2)**, and any Stage 1 milestone is **always** written with an explicit `Stage 1` prefix. Never read a bare ID as Stage 1, and never write a Stage 1 reference without the prefix. When citing a Stage 1 milestone that has been split, name the exact sub-milestone (`Stage 1 M10A`, not `Stage 1 M10`) — the sub-milestones own materially different work.
- **Naming reminder:** Agent Package means `kind: agent` complete authored system (valid even empty/no Loop). Six reusable Components are Tool, Skill, Knowledge, Memory Blueprint, Instruction Profile and Loop. Template is separate. AgentPM CLI = Agent Package Manager. Harness = built-in Agent Package Runner, not the definition standard.

## Per-milestone evidence requirements

These apply to **every** milestone and are not repeated per milestone. A milestone is not complete until all
four hold. The AC and decision IDs each milestone must map are on its own `**Decisions:** / **Acceptance:**`
line.

- [ ] Record automated tests and the exact commands actually run, with exit status; attach targeted negative/edge cases, not just a happy-path screenshot.
- [ ] Record migration, legacy/private behavior and any shared Stage 1 contract touched (or state explicitly that none was).
- [ ] Update the evidence mapping for the milestone's listed `S2-AC-xx` IDs and the decision record for its listed `Dxx` IDs.
- [ ] Have Claude Code review requirements, tests, regressions and implementation choices; address blockers before considering the milestone complete.

Each milestone then closes with its own **Exit gate**, which is the review boundary for that slice.

## Milestone and release map

| Release band | What users/implementers get | Milestones |
|---|---|---|
| **1 — APDS definition and enforcement** | Old-client tolerance release; versioned contract; Rust/Python conformance; Agent-first authoring; Registry new-release gate | M1A–M4B |
| **2 — Reproducible install and Runner support** | APDS-aware lock/install/frozen behavior; honest Harness + SDK preflight | M5A–M6B |
| **3 — Inspectable packages and objective Health** | Health evidence; immutable spec links; **global layout/shell system**; visual composition/Loop pages; specialized detail pages | M7A–M10B |
| **4 — Product/category website and discovery** | Data-driven featured content/cards; homepage; Explore; namespace; category/pricing/SEO copy | M11A–M14C (including M12C) |
| **5 — CLI/first-use adoption** | Category-first help; republished example/Template versions; beginner example; try/build/template journeys; future Developer handoff | M15A–M16B |
| **6 — Final docs and overall review** | Full docs/READMEs, command verification and independent approval **after Stage 1** | M17A–M17F |

---

## Milestone 1A: Inventory the Existing AgentPM Manifest and Composition Contracts
> **Scope note:** Create a traceable inventory of what AgentPM already declares and interprets across the eight kinds before changing the standard. Outside this milestone: normative schema edits, new validation engine, Runner redesign.
> **Implementation notes:**
> - A normatively frozen version can only represent behavior we have inspected. Include the manifest source, Rust CLI, Python Registry, SDKs, published examples, and Harness interpretations. Treat implementation discrepancies as review findings, not automatic APDS requirements.
> - **Dependencies:** None; consult latest Stage 1 branch and Phase 6/7 source.
> - **Decisions:** D01, D02, D19. **Acceptance:** S2-AC-01, S2-AC-03.

**Implementation checklist**

- [x] Inventory top-level schema: `$schema`, `$id`, `kind`, local `name`, version, description, and conditional kind requirements.
- [x] Record the eight kinds and separate Agent Package (`agent`) from six Components and `template`.
- [x] Map each kind to its actual manifest metadata fields and related CLI commands.
- [x] Record how dependency declarations are represented (strings versus object selectors) and how Registry `@namespace/name` differs from local manifest `name`.
- [x] Trace global and phase Agent bindings through actual phase lookup and effective capabilities.
- [x] Trace Skill Tool inheritance through declared dependencies, bindings and Runner exposure.
- [x] Trace Memory spaces and operation triggers including `capacity`, `record_count`, `interval`, and `external`.
- [x] Trace Loop terminal outcomes, default omitted outcomes, and phase restrictions.
- [x] Classify observed behavior as structural contract, candidate portable semantics, or AgentPM-specific implementation policy; record the evidence and unresolved interpretation instead of treating current code as automatically normative.
- [x] List published legacy manifests and known common authored examples that will be used for regression.
- [x] Make an explicit cross-repo contract table and attach file paths/line references to the PR.
- [x] Have Claude independently review whether the inventory omits a meaningful authoring or execution behavior. User confirmed Claude review passed on **2026-11-13**, after the environment-precedence and Tool-invocation additions.

**Builder evidence — 2026-11-13:** [Contract inventory](m1a-contract-inventory.md) includes the cross-repo table/source line references for the review handoff, baseline revisions, regression catalog, S/P/I classification, reconciliation register and D01/D02/D19 decisions. The [schema index](m1a-schema-index.md) covers all 78 manifest and 36 Harness configuration definitions. [Verification](m1a-verification.md) records 421 unique CLI tests (including the review additions for Tool environment precedence and process invocation), 213 Registry tests plus 91 subtests, 137 SDK tests passed with two optional SDK tests skipped, and 38 focused schema/CLI/source-manifest probes. No product/schema/migration/shared Stage 1 contract changed. S2-AC-01/S2-AC-03 contributions and later unmet portions are explicit; Claude review passed, as confirmed by the user on **2026-11-13**, with no remaining findings. **M1A is complete.** No other milestone's checklist is completed by this audit.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Inventory current artifacts and cross-repo contracts before editing: Rust CLI schema/lint/init/install/harness paths, Registry schema/publish/finalize/resolve, Python/Node SDK loads and Runner machine initialization, current `agentpm.manifest.schema.json` and Harness configuration schema. Capture exact schema `$id`, `$defs`, eight kinds, `oneOf` requirements, dependency forms, Loop, bindings, Memory operations, Template execution surfaces. Note fields on which current clients rely.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 1A.1: Ship the Old-Client Tolerance Release
> **Scope note:** Make every already-released CLI able to accept and round-trip a `standard` field **before** anything emits it. One narrow schema change plus round-trip verification. Outside this milestone: defining APDS, emitting `standard`, validating it, enforcing it, or any other schema loosening.
> **Implementation notes:**
> - **Why this must come first.** The root schema is `additionalProperties: false`, so pre-tolerance clients hard-reject a manifest carrying `standard`. Verified on 0.1.33: `agentpm lint` returns `[ERROR] Additional properties are not allowed ('standard' was unexpected)` and exits 1. Affected validation/generation surfaces include `lint`, `publish` preflight, `new`, `export`, `knowledge build`, `memory build`. Export reads the Tool and generates a fresh Skill rather than independently linting the source. `install`, `harness`, `run` and `serve` do no general manifest-schema validation, so accepting the extra root field does not require a new validator on those paths.
> - `agentpm new` is the sharpest edge because it validates generated manifests through a blocking check (`commands/new.rs::validate_generated_manifests_blocking`): an old CLI scaffolding a Template whose files carry `standard` fails **during `new`**, not at a later lint.
> - This is `spec.md` §1's add/read → validate → enforce sequencing applied in the client direction, which the rest of the plan applies only to the server.
> - **Relax the root by exactly one known field.** Do not move to `additionalProperties: true`: an open root permanently stops catching misspelled top-level keys in the version about to be frozen immutable. Later extensions use the §3 ch.2 extension policy.
> - **This milestone does not depend on APDS being designed and should ship during Stage 1**, in parallel, well before the M1B freeze gate lifts. It is the one piece of Band 1 with no gate on it.
> - **Dependencies:** None. Deliberately ahead of M1B's hard gate.
> - **Decisions:** D02, D04, D19. **Acceptance:** S2-AC-02.

**Implementation checklist**

- [x] Add `standard` to the existing schema's root `properties` with a permissive shape so it is accepted and ignored. Do not add validation, requirements, or emission. Already shipped by Stage 1 M8 (`e0143af`); verified without changing the schema in this milestone.
- [x] Confirm nothing else loosens: root stays `additionalProperties: false` for all other keys, and no `$defs` object is opened. The original tolerance commit changes only that one property; new all-kind negative cases retain required fields and typo rejection.
- [x] Verify each manifest-rewriting path preserves the field. `agentpm install <pkg>` writes back the loaded `manifest_value` (**preserves**); `knowledge build` writes by default, mutating only the `knowledge` object (**preserves**); `memory build` writes `memory/contracts/` and `memory/build.json` (**never rewrites `agent.json`**); `agentpm export` builds a **fresh** Skill scaffold (no declaration copied or emitted); typed `workspace.rs` writers operate on workspace/template metadata, not manifests.
- [x] Add a regression test: a manifest containing `standard` plus one additional unknown top-level key survives `agentpm install <pkg>` write-back and `knowledge build` with no field lost. Both repeated operations are byte-stable; the Knowledge extra-key probe uses a local schema override while the bundled root continues to reject that key.
- [x] Confirm `serde_json` stays pinned **without** `preserve_order` (`crates/agentpm-cli/Cargo.toml` notes publish author signatures depend on it). Rewrites alphabetize keys while losing nothing; Cargo's actual feature graph also confirms no `preserve_order` activation.
- [x] Verify the tolerance implementation on every named validation/generation surface: `lint`, `publish` preflight (dry run), `new`, `export`, `knowledge build`, `memory build` all accept a manifest carrying `standard`. Current build verification retains the already-shipped tolerance behavior; it is not a claim that a historical 0.1.36 binary was re-executed.
- [x] Verify `agentpm new` from a Template whose scaffolded files carry `standard` completes, including `validate_generated_manifests_blocking`. The negative counterpart rejects `standrad` and cleans the failed output.
- [x] Confirm publication of **CLI 0.1.36** and record it as the minimum CLI version named by M4B's outdated-client error and by the detail page's install guidance. Operator confirmed publication/installation on **2026-10-22**, and a live Production first-use event reports **0.1.36**. The schema change landed in Stage 1 M8; the Band 5 handoff / Band 7 publication record supersedes the original 0.1.35 target. This publication record satisfies M3A's publication prerequisite; its other dependencies and acceptance requirements remain unchanged.
- [x] Do **not** emit `standard` from any command in this milestone; emission is M3A. Init and fresh export/generated-root manifests remain without the field; copied authored Template Agents retain it.

**Builder evidence — 2026-11-13:** [M1A.1 verification](m1a1-verification.md) maps T-APDS-20, D02/D04/D19 and the tolerance portion of S2-AC-02. Changes are regression tests and internal evidence only; no new schema, runtime behavior, migration, version bump or release is needed. The 0.1.36 publication prerequisite remains satisfied by the existing operator record. The user confirmed independent Claude review passed with **no findings on 2026-11-13**. **M1A.1 is complete.**

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- A manifest with `standard` must lint clean on the tolerance build for **all eight kinds**, and must still fail for genuinely invalid content — the relaxation must not mask unrelated defects.
- A manifest with a **misspelled** top-level key (for example `standrad` or `tool`) must still be rejected, proving the root was not opened.
- Round-trip a manifest through `install` twice and confirm idempotence: no field loss, no repeated reordering churn beyond the first alphabetization.
- Confirm an old pre-tolerance CLI's failure mode is understood and documented, since those installs persist in the wild: it is a hard lint error, not a warning, and M4B's upgrade guidance must account for it.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The tolerance release is published, its version is recorded as the minimum floor, and round-trip preservation is proven by test — not inspection.

## Milestone 1B: Create the Versioned APDS Schema and Standard README
> **Scope note:** Turn the existing `agentpm.manifest.schema.json` into the canonical immutable v1.0.0 structural contract, with a clear definition README and backward-compatible legacy schema path. Outside this milestone: new alternate manifest format, federation or moving `main` URI authority.
> **Implementation notes:**
> - The existing schema is authoritative starting material. The evolved versioned schema becomes normative; the old path is a derived/aliased compatibility entrypoint. `standard` is a structured object, not a single `apds` string.
> - **🚦 HARD GATE — do not start this milestone until Stage 1's manifest-schema additions have landed.** Stage 1 adds fields to the same `schemas/agentpm.manifest.schema.json` this milestone freezes, and the target definitions are closed (`additionalProperties: false`), so each addition changes what is conformant. Required to be merged first: **Stage 1 M2** (`agentpm-harness` added to the closed `$defs/templateMetadata.execution_surfaces` enum; Stage 1 Release Band 2) and **Stage 1 M11A** (optional Python `dependencies` on `$defs/runtime`, which is `additionalProperties: false, required: [type, version]`; Stage 1 Release Band 8). Stage 1 M12's payload classification metadata lives in the build descriptor/release manifest rather than `agent.json`, so it does not gate the freeze — confirm that when M12 lands. These fields are part of v1.0.0's structural contract, not a later standard version. Verify against merged Stage 1 code, not the Stage 1 plan. See `spec.md` §1 "APDS freeze gate" for the collision table.
> - **Dependencies:** M1A; **Stage 1 M2 and M11A merged** (see hard gate above).
> - **Decisions:** D02, D19. **Acceptance:** S2-AC-01, S2-AC-03.

**Implementation checklist**

- [x] **Gate check before any other task here:** confirm Stage 1 M2 and M11A manifest-schema additions are merged, and record the exact commits/schema diff inspected. Also confirm Stage 1 M12 kept payload classification out of `agent.json`; if it did not, this gate extends to M12. If any is outstanding, stop — this milestone is blocked, not startable with a planned-field placeholder.

Historical Stage 1 M11A handoff (2026-10-22, working-tree implementation, not merge evidence; superseded by the 2026-11-14 merged-code verification in [M1B evidence](m1b-verification.md)):
`$defs/runtime` now accepts optional Python `dependencies` and rejects the field
for Node; requirement semantics are validated by the CLI. The portable
`agentpm.python-resolution.v1` type includes non-empty SHA-256 distribution
digest sets and conditional markers. Inspect the merged schema/type/tests before
lifting this gate; no APDS freeze or Stage 2 implementation is claimed here.

- [x] Include Stage 1's landed schema additions in the frozen v1.0.0 structural contract: `agentpm-harness` in `$defs/templateMetadata.execution_surfaces` and optional Python `dependencies` on `$defs/runtime`. Add positive fixtures for each in M2A.
- [x] Create `standards/agentpm/1.0.0/` (or justified equivalent) and make the intended files independently readable.
- [x] Add `standard.id` and `standard.version` to the existing common schema with a fixed supported-v1 expectation.
- [x] Make nonblank `description` a **hard conformance error**, owned by the schema. Today the schema types it as bare `{"type": "string"}` and the Rust CLI emits a separate semantic `[WARN] description should not be empty` (verified on 0.1.33: whitespace-only lints with a warning, not an error). Express it structurally in the pinned schema (`minLength` + non-whitespace `pattern` or equivalent) so Rust and Python both enforce it from the contract.
- [x] Remove or replace the existing CLI-side description warning so the same defect is not reported twice at two severities; confirm trimming semantics are identical in Rust and Python and covered by a shared fixture.
- [x] Remove the incorrect unconditional Agent `tools` requirement while preserving kind-specific Tool requirements.
- [x] Verify optional `loop`, `profile`/`profiles`, bindings, empty deps and omitted deps on minimal Agent manifests.
- [x] Preserve the local `name` shape; do not rewrite it as `@namespace/name`.
- [x] Preserve exact existing eight-kind vocabulary and avoid adding `AgentPackage` as a new machine kind.
- [x] Give normative schema a version-stable `$id`, distinct from optional editor `$schema`.
- [x] Decide and record the pinned `$schema` URL that scaffolds should emit, so new manifests are edited against the same frozen contract they are validated against.
- [x] Select a reproducible build/vendoring mechanism so no two schemas are independently edited.
- [x] Add a CI or build assertion detecting old-path versus canonical-schema drift.
- [x] **Close the runtime schema-source override.** `manifest.rs::resolve_schema_source()` currently prefers a working-directory-relative `schemas/agentpm.manifest.schema.json` over the compiled-in schema, and `--schema` is honored by both `lint` and `publish` (which can point at an `http(s)` URL that `load_schema_value()` fetches). Verified on CLI 0.1.33: a permissive local copy makes lint pass manifests the bundled contract rejects. Make the pinned bundled contract authoritative for APDS validation; an overridden schema must never yield a `conformant` APDS result, must be labeled non-authoritative in output, and must not reach `publish` preflight as if it proved conformance.
- [x] Write the normative `README.md` covering every element the binding requirement below enumerates, including the version/immutability/extension policy and what changes force a new standard version.
- [x] Give the README a human-first editorial pass: plain-language definition, scope, conformance roles, key guarantees and a quick map to schema/semantics/fixtures; remove duplicated field-by-field schema explanations and unnecessary formality.
- [x] Ask Claude to review the README as a technically capable newcomer without access to AgentPM's code or this planning history; address unclear terms and navigation before the standard is frozen. User confirmed full review complete with no remaining findings on **2026-11-14**.
- [x] Demonstrate that offline validation doesn't fetch a mutable repository URL.
- [x] Record selected path/build relationship and a structural before/after diff.

**Completion evidence — 2026-11-14:** [M1B verification](m1b-verification.md) records exact prerequisite commits, D02/D19, test commands, compatibility decisions and S2-AC-01/03 contributions. [Structural before/after diff](m1b-structural-diff.json) limits changes to five paths and confirms all 78 definitions are unchanged. User confirmed Claude's full review, including the [canonical README](../../standards/agentpm/1.0.0/README.md), passed with no remaining findings. **M1B is complete.** The bundle remains unpublished; M1C/M2A own completion of semantics/corpus and the release gate still requires publishing/verifying the immutable tag. No conformance DTO, declaration emission or Registry enforcement is claimed here.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Produce an explicit before/after structural diff of the **existing** `schemas/agentpm.manifest.schema.json`: add `standard:{id,version}`, enforce nonempty trimmed description, remove `tools` as unconditional Agent requirement, retain actual name vs `@namespace/name` reference semantics, keep Loop/Profile/Tools optional for Agent; preserve other kind-specific constraints unless required to correct a conformance defect. **Do not create a greenfield schema.**
- Establish immutable versioned contract location, **prefer** `cli/standards/agentpm/1.0.0/`, with normative `README.md`, versioned `manifest.schema.json`, `semantics.md`, conformance README/fixtures and a stable semantic contract identifier. Document where the canonical source lives and how the existing schema path remains compatible without independently drifting.
- Fix normative JSON Schema `$id` to a version-stable URI and document `$schema` editor affordance separate from manifest `standard` identity. Ensure bundled offline validation never requires fetching GitHub's mutable `main` URL.
- Write `README.md`: what APDS is, scope/roles/portability, exact version/immutability/extension policy, authored package versus runtime, registry independence, eight kinds, terminology, links to schema/semantics/fixtures, how implementers declare support. It must be a concise, developer-friendly **entry point**, not a restatement of the schema or normative semantics.
- Verify minimal `kind:agent` no-Tools/no-Loop/no-Profile common-fields manifest is structurally valid; **not** falsely Harness-runnable. Preserve all other kinds' valid field contracts. Decide if unknown properties are rejected according to existing schema, and write explicit extension policy.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 1C: Write and Review Normative APDS Semantics
> **Scope note:** Specify the meaning of the already implemented artifact/composition system in `semantics.md`, with stable normative rules and examples. Outside this milestone: Do not create an executable semantics DSL or silently standardize a runtime defect.
> **Implementation notes:**
> - This is the most important APDS editorial milestone. Follow the detailed chapter blueprint and behavioral cases in `spec.md`. Every normative assertion must have a portable justification and traceable evidence; map testable claims to fixtures without manufacturing invalid cases for purely explanatory guidance. **Write for human readers first**: the chapter blueprint lists guarantees to cover, not a paragraph quota or mandatory verbose rule template.
> - **Normative boundary:** APDS defines artifact validity and authored portable meaning, not incidental AgentPM CLI/Registry/SDK/Harness implementation choices. Apply the three-part inclusion test (validity, meaning, intended interoperability) to each proposed rule. Put AgentPM-specific instructions in the Stage 2 spec or implementation documentation, not the published `semantics.md`.
> - **Dependencies:** M1A/M1B; freeze with initial conformance fixture review from M2A. **Inherits M1B's hard gate:** normative semantics cannot be frozen before Stage 1 M2/M11A schema additions are merged, because their fields carry semantics this document must state.
> - **Decisions:** D01, D19. **Acceptance:** S2-AC-01, S2-AC-03.

**Implementation checklist**

- [x] Define normative terminology and role-specific conformance subjects (author, validator, Registry, Manager, Runner); a role is not obliged to implement unrelated roles.
- [x] Distinguish standalone, resolved-composition and packaged-content validation, unevaluated requirements and unsupported standards; distinguish artifact conformance from the extent of verification.
- [x] Apply the normative inclusion test to each candidate rule: necessary for artifact validity, authored meaning or an intended interoperability guarantee. Label implementation-specific explanations as non-normative; do not codify current Harness behavior by default.
- [x] Write artifact identity, standard and artifact versions, namespaces, reference kinds, direct/transitive composition and resolved-version meaning without specifying a particular Registry, resolver or lockfile format.
- [x] Distinguish dependency declarations from Agent bindings; write global/phase additive binding semantics, Loop restrictions and capability eligibility separately from actual runtime availability/invocation.
- [x] Write Skill Tool inheritance for global and phase bindings, logical identity across multiple direct/inherited paths and the absence of automatic Skill-script execution; do not prescribe de-duplication algorithms or a shell-executor Tool.
- [x] Write Loop entry/phase/outcome/transition/terminal/limit/access/checkpoint/error-policy semantics; make omitted-outcome `complete` a portable identifier, not a prompt-generation mechanism.
- [x] Reconcile transition determinism/completeness, step counting, explicit approval/checkpoint behavior and explicit failure policy without elevating omitted-policy Harness defaults into normative rules.
- [x] Write additive global/phase Instruction Profile applicability, authored constraints and advisory compatibility (`compatibility.requires`/`recommends`); do not impose Profile prompt order, de-duplication or universal natural-language conflict precedence.
- [x] Write Knowledge `context`/`vector`, paths, corpus/embedding/index identities, retrieval defaults, provenance and compatibility; distinguish manifest and packaged-content checks from Runtime retrieval implementation.
- [x] Write Memory scopes, record type schemas/versions, the three space models, retrieval modes, capacity/retention/constraints and governance annotations without specifying a storage backend.
- [x] Write Memory direct-space versus lifecycle-operation access, global/phase participation, triggers (`external`, `interval`, `record_count`, `capacity`), trigger eligibility versus invocation, and operation inputs/targets/source-handling/provenance/cascade behavior.
- [x] Preserve operation access to valid declared input/output/target spaces not directly bound in the current phase; reconcile applicable Loop policy without granting operations a blanket access bypass.
- [x] Write Template files, variable interpolation, dependency and entrypoint declarations, and supported execution-surface meaning; do not make `agentpm new`, Harness installation or automatic command execution normative.
- [x] Define accurate conformance claims and portable logical outcomes without requiring every independent implementation to use AgentPM diagnostic formatting, API enums or user interfaces.
- [x] Keep AgentPM legacy-inferred handling outside normative APDS; the standard requires explicit identification for v1.0.0 authoring but does not mandate retroactive migration of historical releases.
- [x] Explicitly exclude Runner model selection, prompt ordering, approvals UI, hook architecture, storage/retrieval algorithms, scheduling, retry engines and traces unless a specific authored behavior requires an observable guarantee.
- [x] Give each normative rule a stable ID, clear requirement, conformance subject and applicability; keep validation levels, diagnostic expectations, rationale when needed and fixture links traceable without forcing a long repeated prose template. Keep AgentPM diagnostic presentation separate from APDS semantics.
- [x] Create a concise rule index so future validation errors and Registry reference pages can deep link correctly.
- [x] Perform a separate human-readability edit of all eleven chapters: use the reviewed APDS README as the writing benchmark; introduce concepts in plain language, shorten abstract sentences, remove redundant rules and implementation-boundary disclaimers, avoid repeating schema definitions, and use compact examples or tables where they explain difficult distinctions. Preserve every actual semantic guarantee.
- [x] Have Claude read `semantics.md` as a technically capable developer new to APDS: can they find the rules relevant to their role, identify guarantees and implementation freedoms, and understand a representative fixture without the source code or an AI explanation? Resolve unclear or needlessly dense passages.
- [x] Verify every semantic example uses schema-accurate fields; do not copy mockup-generated `type` or `apds` fields or describe internal product behavior as universal.
- [x] Produce a semantic reconciliation log identifying ambiguous intended behavior, implementation-only defaults and any schema/runtime contradictions; escalate actual product-semantic decisions before freezing.
- [x] Require focused Claude rule-by-rule signoff for all eleven chapters, including an explicit audit for AgentPM implementation details mistakenly made normative.

**Completion evidence — 2026-11-14:** [M1C verification](m1c-verification.md) maps all eleven chapters, tests and acceptance boundaries; [inclusion/reconciliation log](m1c-reconciliation.md) records portable versus implementation/compatibility decisions. The [semantic rules](../../standards/agentpm/1.0.0/semantics.md), [rule index](../../standards/agentpm/1.0.0/conformance/rule-index.md) and [A–T case map](../../standards/agentpm/1.0.0/conformance/semantic-cases.md) passed independent review; user confirmed no remaining findings on **2026-11-14**. **M1C is complete**. Review corrected the Memory authority boundary to preserve Phase 7B: Loop Memory flags constrain direct Agent access, while separately bound operations retain declared lifecycle authority. User explicitly reversed the earlier proposed tightening; M6B retains regression verification, not a new prohibition-enforcement fix. A fixture-only ignore exception plus a Git-visible-bundle regression prevents the Agent fixture being omitted. Review includes the revised Memory authority boundary, trigger cases Q–T and their regression evidence. No schema/runtime behavior changes, full semantic engine, complete executable corpus or publication is claimed; initial M2A fixture review and the release publication gate remain.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Write *detailed normative* `semantics.md` aligned to the revised eleven-chapter blueprint and cases A–P in `spec.md`. At minimum cover:
  - role-specific conformance subjects; standalone, resolved-composition and packaged-content evaluation; partial/unsupported verification states and the distinction between conformance and verification;
  - portable artifact identity, declared standard, namespaced references, artifact versions, kind constraints, direct/transitive graph composition and exact selected-version meaning **without requiring `agent.lock`**;
  - **global + phase bindings additive**, scope validity, authored eligibility versus Runner support and Loop access restrictions; MCP bindings and consumer context without prescribing protocol internals or prompt injection;
  - Skill-inherited Tool capability scope and identity for **global and phase** bindings, duplicate paths without extra permissions, no required internal de-duplication algorithm, and no Skill script auto-execution;
  - Loop graph/phase/entry/outcome/transition/terminal/limit/access/checkpoint and explicit error-policy semantics, including the fixed omitted-outcome identifier `complete`; keep omitted-policy recovery/prompt strategies implementation-defined;
  - Profiles' additive global/phase applicability, behavioral `required` versus `preferred` constraints and actual `compatibility.requires`/`recommends` hints; **no normative prompt concatenation order, guidance de-duplication algorithm or automatic conflict precedence**;
  - Knowledge `context`/`vector` structure, packaged content paths, embedding/index identity and compatibility, retrieval defaults and provenance versus verified trust, without mandating a provider or retrieval engine;
  - Memory scopes, record contracts and schema versions, `document`/`collection`/`sequence` models, retrieval modes, capacity/retention/append-only, operation kinds and source-handling/provenance/cascade/governance declarations;
  - Memory direct-space binding versus separately bound operation participation; global/phase scopes, eligibility for `external`/`interval`/`record_count`/`capacity`, and valid operation targets **without direct space bindings**, subject to applicable policy, with no prescribed scheduler/backend;
  - Template file/variable substitution/dependency/entrypoint/declared execution surface semantics, including the `agentpm-harness` identifier, **without requiring `agentpm new`, automatic entrypoint execution or any particular Runner**;
  - conformance distinctions from trust/scanning, Runner compatibility and local readiness; legacy missing-standard inference is **AgentPM compatibility policy, not a normative alternate APDS authoring format**;
  - implementation boundaries: provider, prompts, Profile ordering/de-duplication, approvals UI, hooks, runtime scheduling, storage, retry, I/O and tracing mechanisms must not become normative absent a deliberate observable contract.
- For every candidate rule, first apply the **normative inclusion test**: is it necessary for artifact validity, portable authored meaning, or intended interoperability? Distinguish normatively required behavior from explanatory examples and AgentPM-specific implementation guidance; put the latter **outside** the published normative `semantics.md`.
- Give each **normative** rule a stable ID, concise MUST/SHOULD/MAY statement, conformance subject and applicability. Keep validation level, rationale where useful, expected findings and fixture mapping accessible via short annotations or a rule/fixture index instead of repeating long templates. AgentPM validators should attach useful rule IDs/paths/levels, but **independent APDS implementations need not emit AgentPM's exact diagnostic schema, enum or UI**. The publication gate includes editorial clarity as well as technical completeness. Treat sample IDs `APDS-ID-001`, `APDS-AGENT-001`, `APDS-BIND-001/002`, `APDS-SKILL-001`, `APDS-LOOP-001/002`, `APDS-PROFILE-001`, `APDS-MEM-001/002`, `APDS-TEMPLATE-001` in spec as suggested, not finished rules.
- Audit Phase 6/7 authored semantics against current manifests and Harness as **evidence**, not automatic authority. Record contradictions, undocumented defaults and ambiguous policy interactions; request product decisions before publishing normative v1.0.0, rather than standardizing accidental implementation behavior.
- Record **D01**, **D02**, **D19** decisions and evidence; include canonical schema synchronization check strategy and a candidate-rule classification table (normative / non-normative implementation guidance / AgentPM compatibility). Require focused Claude APDS contract review before freezing the version.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 2A: Create a Shared, Executable APDS Conformance Fixture Corpus
> **Scope note:** Convert APDS structure and semantics into deterministic positive, negative, and unresolved-graph test cases. Outside this milestone: assumption that a standalone manifest can validate its entire graph; no fake retrospective verification.
> **Implementation notes:**
> - Both language implementations will read the same normative validation fixtures and expected outcomes/rule IDs. Supply positive/negative counterparts where a rule is validator-testable; **do not** invent an invalid manifest solely to test advisory guidance or require a validator to execute a Runner-only behavior.
> - Cases A–P in `spec.md` cover both authored conformance and Runner interpretation. Tag each case by evaluation role/level; the Rust/Python parity suite covers normative validation results, while execution/capability behavior tests belong to M6A/M6B.
> - **Dependencies:** M1B/M1C normative draft.
> - **Decisions:** D03, D19. **Acceptance:** S2-AC-01, S2-AC-03, S2-AC-04.

**Implementation checklist**

- [x] Define fixture index format with case ID, root manifest, optional resolved graph/packaged files, conformance subject, validation level and expected results; distinguish validator outcomes from Runner-observation expectations.
- [x] Add a short implementer quickstart to `conformance/README.md`: prerequisites, working directory, copyable commands for the available corpus checks, expected output/exit status, and how to run one case or the full available suite. Explain that an intentionally invalid fixture passes its test when the expected violation is detected, and show how another implementation can consume the index. Require no hosted Registry or credentials. State each command's coverage accurately; M2B/M2C must extend the instructions with their validator-suite commands when implemented, keeping Runner observations separate.
- [x] Add one valid authored manifest for each of the eight kinds.
- [x] Add the dependency-free valid Agent case with no `tools`, `loop` or Profiles.
- [x] Add a multi-component valid Agent case with real schema-shaped references.
- [x] Add paired global Skill inherited Tool and phase Skill inherited Tool cases, plus repeated direct/inherited paths to the same resolved Tool without additional permissions (cases A–C and J).
- [x] Add additive global+phase bindings with Loop allowing and denying tools in different phases.
- [x] Add wrong phase and wrong-kind reference failures with stable rule IDs.
- [x] Add Loop missing entry, unknown transition/outcome, invalid target and omitted-outcome `complete` valid cases; include defined checkpoint/limit/error-policy semantics without assuming Harness-only prompt or recovery defaults (case O).
- [x] Add Profile `compatibility.requires.tool_use` versus Loop prohibition plus additive global/phase Profile applicability; do not assert prompt ordering or text de-duplication (cases E and K).
- [x] Add Memory direct space versus operation-mediated access, phase-scoped operation participation versus trigger eligibility, unbound-but-declared operation targets, external trigger without invocation, and valid/invalid operation references (cases F, G, L and M).
- [x] Cover all three Memory space models; record-type/schema references; retrieval modes; `external`, `interval`, `record_count`, `capacity` triggers; retention/source-handling/output/provenance/cascade and supported governance annotation shapes where applicable.
- [x] Add Knowledge `context`/`vector` and Template scaffold positives/negatives, including packaged-file/embedding/index relationships, non-secret variables, declared execution surfaces and entrypoints that are not executed by declaration.
- [x] Add selector missing, unsupported, malformed and whitespace description failures. The whitespace-description case must assert **error** severity, not a warning, and must come from the pinned schema rather than CLI-only logic.
- [x] Add incomplete resolved-graph and unavailable packaged-content cases; distinguish standalone conformance from unverified graph/content and from unsupported Runtime capabilities (cases H, N and P).
- [x] Add separate AgentPM legacy-inference compatibility fixtures without claiming historical undeclared artifacts are explicitly APDS-conformant; keep these outside the normative APDS authoring-validity corpus.
- [x] Map each of the sixteen semantic cases A–P to standalone/resolved/packaged-content validator fixtures, Runner interpretation tests, or both; include supplemental Q–T stateful trigger observations (initial armed count, no refire, rearm, interval baseline/reset) on the Runner side. Cover multi-version graph selection and exact capability identity (case I) without mandating an AgentPM lockfile.
- [x] Pin normative fixture bytes/version for v1.0.0 and document controlled fixture updates.
- [x] Keep detailed fixture expectations, paths and result metadata in the fixture index rather than duplicating them as verbose text in `semantics.md`; link from concise normative rules.
- [x] Review examples against actual parser before declaring case validity.

**Completion evidence — 2026-11-14:** [Verification and decision record](m2a-verification.md) maps 129 shared validation cases, 28 separate Runner observations and all 56 semantic rules to the required coverage. The portable quickstart/comparator, 19 Python checks, five Rust integration tests, 41 actual CLI-positive probes and actual vector-reader positive/truncation checks pass locally. The schema and production behavior are unchanged. **User confirmed Claude review complete with no remaining findings on 2026-11-14; M2A is complete.** See the subsequent [M2B probe/input corrections](m2b-verification.md#reviewed-corpus-and-probe-corrections). Hosted CI remains unverified. Semantic engines/parity remain M2B/M2C; Runner execution remains M6A/M6B. No standard publication or deployment is claimed.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Design conformance harness/fixture manifest, **prefer** `conformance/fixtures/{valid,invalid,resolved}` plus expected-results index and optional packaged-content cases. Label subject/level, expected logical status and stable rule IDs (plus JSON paths/severity where meaningful). No universal APDS diagnostic serialization is required. Retain exact bytes/checksums once APDS v1.0.0 freezes.
- Map **all spec cases A–P** to the right verification surface: standalone and resolved-composition validator assertions, packaged-content validation, and/or compatible Runner capability/behavior tests. The Rust/Python parity gate tests only what independent validators can evaluate; it must not require a Registry to execute Loops, Skills or Memory operations.
- Build positive fixtures for every kind, minimal Agent, global/phase and inherited Tool bindings (including duplicate-path logical identity), additive Profiles, Loop `complete`, Knowledge modes and payload references, Memory direct and operation-mediated access/triggers/policies, Template instantiation declarations, and a resolved graph with multiple exact dependency versions.
- Build negative fixtures for missing/unsupported standard, whitespace description, malformed identity/reference, wrong-kind dependency, unknown bound Loop phase, invalid transitions/outcomes, invalid Memory space/operation/schema reference, invalid kind-specific structures and artifact-content mismatches where observable at the declared validation level.
- Include explicit **incomplete/not fully evaluated** fixtures when a valid standalone manifest lacks external graph or packaged content; separate unsupported-standard/Runner capability from authored invalidity. Test AgentPM legacy inference as a compatibility adapter without pretending historical undeclared artifacts are explicitly APDS-conformant.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 2B: Make Rust CLI Validate APDS v1.0.0
> **Scope note:** Implement independent Rust APDS schema/semantics validation with stable diagnostics and offline standard selection. Outside this milestone: Registry dependency and automatic fallback to whatever version is newest.
> **Implementation notes:**
> - Start from existing CLI lint infrastructure and reuse current validation shape. The new contract adds a version selector and graph-aware semantic checks; it does not require rewriting the entire CLI.
> - **Dependencies:** M1B/M1C, M2A fixture corpus; **Stage 1 M8** root kind-union diagnostic restructure (Stage 1 owns it — see `spec.md` §3 "Diagnostic substrate"). Without it, rule IDs have no usable manifest path to attach to; coordinate rather than forking a second renderer.
> - **Decisions:** D03, D19. **Acceptance:** S2-AC-01, S2-AC-04.

**Implementation checklist**

- [x] Map manifest `standard` into explicit supported-contract selection.
- [x] Bundle authoritative v1.0.0 schema; validate offline with no GitHub fetch.
- [x] Verify no schema-source override path (CWD-relative file or `--schema`, including an `http(s)` value) can produce a `conformant` APDS verdict or silently substitute the pinned contract; add a regression test that a permissive local `schemas/agentpm.manifest.schema.json` does not make an invalid manifest pass APDS checks.
- [x] Implement intrinsic checks and rule-ID diagnostics with affected JSON paths. Attach rule IDs to the diagnostic shape Stage 1 M8 produced; do **not** re-cut the lint renderer or re-solve root kind dispatch here.
- [x] Verify a kind-specific APDS violation reports the offending field/path plus rule ID rather than a bare `/oneOf` verdict. If Stage 1 M8 has not landed, record this as a blocked prerequisite instead of working around it.
- [x] Implement resolved-graph checks when dependency definitions are available.
- [x] Implement applicable packaged-content checks when referenced artifact files are available; missing files/context must be reported according to whether the validator was actually supplied a complete package.
- [x] Return incomplete/not evaluated rather than false failure when graph or packaged-content context is absent.
- [x] Return unsupported when declaration is unknown rather than silently using v1.
- [x] Preserve human-readable CLI lint formatting and compatible structured output behavior.
- [x] Run entire fixture corpus against Rust expected results, not selective handpicked cases.
- [x] Test invocation in a disconnected local environment.
- [x] Test deterministic diagnostic ordering and duplicate-rule behavior.
- [x] Record supported conformance role/level, evaluated rules and unevaluated checks in AgentPM CLI output used by downstream publish/inspect code; do not claim full-graph verification from standalone success.
- [x] Document any parser behavior that must be fixed to preserve APDS optional dependencies.

**Completion evidence — 2026-11-14:** [Verification, corrections and capability decisions](m2b-verification.md) records the independent Rust engine, explicit `lint --apds standalone|resolved|packaged` integration, all 129 actual CLI corpus results accepted by the portable comparator, 14 targeted integration tests, 20 Python checks, and full workspace regression. The implementation-specific engine/probes remain outside the standard bundle. The historical positive-probe discovery gap and one contradictory inherited-only Skill input were corrected and documented; schema/rule meanings and expected outcomes are unchanged. **User confirmed Claude review passed with no findings and all CLI hosted CI jobs passed on 2026-11-14; M2B is complete.** M3B retains ordinary authoring/preflight rollout; no later milestone is completed by this work.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Update Rust CLI validation engine to select bundled supported version, run schema and semantic checks with stable diagnostics, distinguish standalone and resolved validation, reject unknown selector rather than silently falling back.
- Create a simple contract capability matrix: which checks can run intrinsically, which require the resolved graph or packaged files, and which are **Runner interpretation/compatibility checks outside validator conformance**; report certainty and unresolved checks without false success. Use AgentPM-specific actionable diagnostics without claiming their exact shape is normative APDS.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 2C: Make Python Registry Independently Validate the Same APDS

> **Scope note:** Add a Registry-side APDS implementation that independently evaluates the same pinned fixture corpus and agrees with Rust. Outside this milestone: Do not shell out to Rust CLI or accept a client-authored `valid=true` assertion as verification.
> **Implementation notes:**
>
> - Stage 2 needs two implementations with one normative contract. Python JSON Schema library behavior/regex matching may diverge from Rust; explicitly test and reconcile instead of masking differences.
> - **Dependencies:** M2A and M2B expected outcome model.
> - **Decisions:** D03, D19. **Acceptance:** S2-AC-01, S2-AC-04.

**Implementation checklist**

- [x] Choose existing Registry Python test/runtime conventions and pin the v1.0.0 schema bundle.
- [x] Implement standard ID/version lookup with explicit unsupported result.
- [x] Implement schema checks using compatible JSON Schema draft semantics.
- [x] Implement semantic rules independently in Python, respecting standalone/resolved-composition/packaged-content levels and excluding Runner-only execution behavior from Registry validation.
- [x] Produce stable rule IDs, paths and validation-level/result states.
- [x] Run the same **validator-applicable** fixture corpus against Python and compare case-by-case to Rust outcomes; keep Runner interpretation cases in Harness tests, not as Registry execution requirements.
- [x] Test regex, optional arrays and malformed/unknown property handling for parity.
- [x] Add CI parity/checksum job or equivalent cross-repo fixture synchronization gate.
- [x] Test scanner/signing/ACL failures remain separate from APDS results.
- [x] Document how canonical fixtures reach both repos without relying on mutable production network.
- [x] Have Claude exercise representative same-manifest Rust/Python results independently. **Sign-off:** user supplied Claude’s nine-case direct comparison on 2026-11-15; all contract-visible results agree. The nonblocking `evaluated_rules` difference is documented as implementation-specific completed-check reporting.
- [x] Freeze v1.0.0 contract only after discrepancies and semantic mismatch log are resolved. **Reviewed candidate baseline approved 2026-11-15:** parity/review gates passed, the diagnostic-metadata difference is resolved, and [D06 compatibility policy](d06-lockfile-compatibility.md) is settled. Public immutable tag publication remains Release Band 1.

The freeze records approval of the reviewed candidate. Before publication, deliberate revisions can retain version 1.0.0 after synchronization, testing and renewed review. Publishing the immutable `apds-v1.0.0` tag is the separate Release Band 1 commitment.

**Completion evidence — 2026-11-15:** [M2C verification and discrepancy record](m2c-verification.md) maps D03/D19 and S2-AC-01/04 to the independent Python engine, immutable canonical snapshot, full 129-case actual Rust/Python agreement, 39 additional native parity cases and Registry regression/static checks. The developer guide and parity workflow provide offline commands, checksum synchronization and actual results; implementation/test adapters remain outside the versioned standard. User confirmed Claude code review and Python CI passed and supplied Claude’s completed nine-case independent comparison. Conformance fields agree; the nonblocking diagnostic-metadata difference is documented. The [D06 compatibility decision](d06-lockfile-compatibility.md) resolves the final pre-freeze policy requirement. **The reviewed v1.0.0 candidate is frozen and M2C is complete as of 2026-11-15.** No canonical schema/rule/fixture change, public tag, deployment, publication enforcement or M5A implementation is claimed.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Implement independent Python Registry validation engine that uses the **same pinned standard files/fixtures** but independently evaluates schema/semantic rules. Confirm appropriate JSON Schema draft support and regex/semantic equivalence; avoid simply shelling out to the CLI or accepting client assertion.
- Integrate conformance fixture suite in both CI pipelines, with a single documented fixture update process; fail any change that causes divergence or a schema path/version mismatch. Include a hash/check that packaged canonical files match expected versioned bundle.
- Record **D03** and final **D19** shape, and have Claude independently exercise representative fixtures against both validators and the written semantics.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 3A: Default CLI `init` to an APDS Agent Package

> **Scope note:** Change new authoring to start with a valid Agent Package and keep explicit scaffolds for seven other kinds. Outside this milestone: mandatory Loop/Tools/Profile; preserve Stage 1 Tool scaffold repair.
> **Implementation notes:**
>
> - This is an intentional early adopter compatibility change. Existing scripts that relied on `init` producing a Tool should select `--kind tool` explicitly; explain the migration in README/init docs. Per user direction, `--kind` help describes the default Agent Package and lists values without Tool migration copy.
> - **Dependencies:** M1B/M2B; **M1A.1 tolerance release 0.1.36 publication prerequisite satisfied by operator confirmation on 2026-10-22**, recorded in Stage 1's Band 5 handoff / Band 7 publication record; Stage 1 M8 CLI authoring improvements. This publication confirmation does not waive M1B/M2B or other M3A acceptance requirements.
> - **Decisions:** D04. **Acceptance:** S2-AC-02, S2-AC-03.

**Implementation checklist**

- [x] Change clap default kind from Tool to Agent.
- [x] Set default project/artifact name appropriate for an Agent Package (not `my-tool`).
- [x] Write a useful nonblank description and APDS `standard` in default scaffold.
- [x] Emit the **pinned versioned** `$schema` URL in all scaffolds instead of the current moving `main` branch URL (`commands/lint.rs` shows the `main` URL in use today, and lint warns when `$schema` is missing, so the field is both emitted and encouraged). New manifests must be edited against the same frozen contract they are validated against. `$schema` stays an editor affordance and must not be treated as the standard selector.
- [x] Keep optional component and Loop fields absent or empty without violating APDS.
- [x] Generate `standard` for Tool, Skill, Knowledge, Memory, Profile, Loop and Template explicit scaffolds.
- [x] Also emit `standard` from `agentpm export`'s generated Skill scaffold (`commands/export.rs` builds a fresh `json!` manifest, so it is a scaffold generator the init-focused tasks above do not cover).
- [x] Preserve Stage 1's runnable Python Tool scaffold files/defaults and Python/Node Tool authoring/packaging compatibility. `init --kind tool` generates Python only; there is no existing Node scaffold to preserve or new Node template delivered here.
- [x] Use proper JSON encoding for quotes, slashes, Unicode and newlines in generated descriptions.
- [x] Validate invalid local names before writing files; prevent partial/broken files on error.
- [x] Ensure `init --kind agent` equals default behavior.
- [x] Snapshot no-flags and all eight explicit kind scaffolds and lint them with v1.0.0.
- [x] Check templates, docs snippets and help that previously assumed default Tool.
- [x] Explain valid-without-Loop but not-yet-Harness-runnable next steps in immediate CLI output.

**Builder evidence (2026-11-15):** [Implementation, migration decision and verification record](m3a-verification.md) maps S2-AC-02/03 and D04 to real CLI tests, nine scaffold snapshots, negative input/collision checks, full workspace regression and feature-local docs. Implementation and local checks pass. User confirmed independent Claude review passed with no remaining findings on **2026-11-15**. User confirmed all hosted CI passed on **2026-11-15**. The [manual runbook](manual-tests/CLI_M3A_MANUAL_TESTS.md) is prepared and locally replayed. User confirmed all manual tests passed on **2026-11-15**; **M3A is complete**, including the requested operator acceptance. Ordinary authoring enforcement remains M3B.

**Existing-capability clarification:** The plan's "Python/Node Tool scaffolding" wording refers to preserving existing runtime compatibility. The shipped init command has only a Python Tool template; Node regression evidence comes from manually authored Tool manifests and payload packaging. A Node init template would be additional functionality, not an M3A preservation fix.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Change `agentpm init` default `--kind` to `agent` and default name to an Agent Package-appropriate value (not `my-tool`); generate a valid package with `kind`, name, version, meaningful description, supported `standard`; no forced Tools/Loop/Profile.
- Update all seven **explicit** non-Agent kinds to emit standard declaration and valid existing kind-specific scaffold, including Stage 1's repaired Python/Node Tool scaffolding. Verify each with lint/build where relevant.
- Serialize user-provided name/description/inputs using a safe JSON writer, never string interpolation. Validate malformed inputs and duplicates without emitting broken JSON or mutating preexisting files unexpectedly.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 3B: Make CLI Lint and Authoring Preflight APDS-aware
> **Scope note:** Use the standard selector and diagnostic model in normal authoring commands with clear strict defaults. Outside this milestone: broad CLI messaging rewrite (Stage 1 M9) and premature full docs rewrite (Stage 2 final milestone).
> **Implementation notes:**
> - Local historical definitions may benefit from explicit migration mode, but strict new authored lint must never silently infer APDS and call it verified.
> - **Dependencies:** M2B, M3A, Stage 1 M8/M9 coordination.
> - **Decisions:** D04. **Acceptance:** S2-AC-02, S2-AC-03, S2-AC-04.

**Implementation checklist**

- [x] Make normal `lint` validate explicitly declared supported standard.
- [x] Distinguish missing standard, unknown version, schema defect and resolved-graph issue in output.
- [x] Provide targeted remediation including version selector and source path.
- [x] Preserve exit statuses, stderr/stdout/machine output guarantees from Stage 1.
- [x] Evaluate need for optional opt-in legacy migration/lint mode and record D04 outcome.
- [x] Prevent permissive migration mode from becoming default publish authorization.
- [x] Ensure build/inspect/publish preflight reuse same canonical validation outcomes.
- [x] Regression-check `agentpm new`, `agentpm run`, Tool exports and the existing publish link.
- [x] Snapshot interactive and noninteractive diagnostics.
- [x] Test whitespace descriptions, malformed names, unknown kinds and incorrect paths.
- [x] Have Claude verify users don't confuse APDS validation with Runner readiness.

**Local implementation evidence (2026-11-16):** [Verification and D04 decision](m3b-verification.md) cover strict ordinary lint, the user-selected read-only `--legacy` adapter over the same APDS engine, shared local build/inspect/publish gates and saved-build rejection. Workspace tests pass **1,287 tests (6 ignored)**; the expanded authoring integration suite passes **9 tests**, Clippy/formatting and frozen-schema checks pass, the actual-CLI fixture probe passes 41 positive manifests plus the Knowledge pair, and public docs tests pass **5 tests plus 166 subtests**. Scope/legacy/migration notes and human/machine diagnostic snapshots are recorded. The [Template-generation review correction](m3b-verification.md#review-correction-template-generation-and-the-next-lint-command) adds the supported declaration to the CLI-generated root and generation-time migration guidance for undeclared nested Agents; 16 authoring tests and 30 Template-generation tests pass after that correction. The follow-up Stage 1 messaging correction deliberately updates both goldens, retains one next-step line and groups nested migration notices; the final `cargo test --workspace --no-fail-fast` passes 1,287 tests with 0 failures and 6 ignored. **User confirmed full Claude review passed on 2026-11-16, including the resolved Template-generation and messaging findings. User confirmed all hosted CI passed for the reviewed implementation on 2026-11-16. User confirmed all [local-project manual tests](manual-tests/CLI_M3B_MANUAL_TESTS.md) passed on 2026-11-17. **M3B is complete**, including independent review, hosted CI and requested operator acceptance.**

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Integrate APDS selector/rule diagnostics into `agentpm lint` with actionable CLI messages, correct exit codes, and structured/machine output compatibility where present. Add a direct path/command for validating published/installed artifacts if existing inspect flow permits without inventing an unrelated command family.
- Handle unsupported/missing standard in newly authored files strictly. Investigate explicit opt-in local migration/legacy lint helper; **D04** decision must explain migration UX and why it does not make silent bypass the default.
- Preserve Tool execution `agentpm run`, Template `agentpm new` and `agentpm publish` existing behavior at this milestone; top-level category help/copy polishing is later M15.
- Tests: no-flags init, all eight explicit kinds, dangerous escape characters/Unicode, no-dependency Agent lint, old manifests, unknown standard, direct semantic rule failures; use Stage 1 CLI golden-output conventions.
- Document any authored artifact migration notes needed **now** to avoid developer dead ends; defer broad docs rewrite to M17A–M17F.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 4A: Enforce APDS in Registry Publish Finalization
> **Scope note:** Make the Python Registry reject invalid newly uploaded releases by inspecting the staged artifact, independent of CLI validation. Outside this milestone: rewriting existing artifacts; no replacing Stage 1 release integrity or malware/ACL gates.
> **Implementation notes:**
> - Treat the Registry as the authoritative new-release gate even for custom HTTP clients. Preserve atomic finalize and accurate errors.
> - **Dependencies:** M2C; Stage 1 M13A/B release/finalize changes if deployed.
> - **Decisions:** D05, D19. **Acceptance:** S2-AC-05.

**Implementation checklist**

- [x] Trace init/finalize/upload/scan flow and identify the last safe precommit enforcement point.
- [x] Add version-scoped standard ID/origin metadata with backward-compatible migrations/serializers.
- [x] Load actual embedded `agent.json` from staged artifact using existing secure tar validation.
- [x] Run Python APDS structural checks and all resolvable semantic checks.
- [x] Compare artifact local identity, Registry namespace mapping, kind and version against init metadata.
- [x] Compare embedded declared standard against request metadata; reject mismatches.
- [x] Ensure multi-artifact Tool publish applies correct release/artifact association checks.
- [x] Keep malware scan, signer verification, Registry attestation, ACL and APDS statuses separate.
- [x] Reject before discoverability and preserve atomic rollback/idempotent retry behavior.
- [x] Add forged request tests that bypass CLI lint and still fail server.
- [x] Add malformed/missing/unsupported schema and mismatched tar negative tests.
- [x] Expose precise diagnostics and retain existing successful Registry package link.
- [x] Prove unsigned/invalid signature cannot be bypassed merely by APDS conformance.

**Builder verification:** [M4A evidence and decisions](m4a-verification.md) records local archive, PostgreSQL/Pyway, HTTP, docs and static checks. User confirmed full independent Claude review passed with no remaining findings on 2026-11-17. User confirmed all hosted CI passed on 2026-11-17. User confirmed all [real-local publication manual tests](manual-tests/REGISTRY_M4A_MANUAL_TESTS.md) passed on 2026-11-18; the saved acceptance summary records 36 passing cases. Enforcement defaults off while declaration-only recording remains active. M4B owns production history/session inventory and activation. **M4A is complete.**

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Inventory published version rows, version identity, init/finalize endpoints, staged tar/manifest bytes, scan/attestation and publish metadata. Record snapshot of legacy cases and queued/pending publish sessions.
- Add `standard` ID/version and explicit/inferred provenance to Registry schema/response DTOs where needed; version rollouts/backfills distinguish inferred from declared and never rewrite immutable tar, digest, signature, release version or malware evidence.
- Validate staged `agent.json` actual bytes, not merely init request payload; validate requested kind/name/version/standard match embedded manifest and resolved package/release metadata, including Stage 1 multi-artifact target release paths. Enforce **every new version**, including a release under legacy package identity.
- Apply independent Python APDS validator; reject structural/semantic violations prior to final commit/discoverability and without bypass via custom client or old CLI. Properly separate APDS errors from ACL/namespace, scan, integrity and signing failures.
- Decide reliable resolution context needed for composition validation: prove what server can validate at publish, report incomplete checks rather than claiming full conformance, and decide hard publishing requirements without blocking legitimate packages that reference unavailable/private graph context unintentionally. Preserve normal dependency-visibility/authorization behavior.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 4B: Roll Out New-Publish Enforcement Without Breaking Legacy Releases
> **Scope note:** Define safe transition policy for legacy published bytes, new versions of old identities, and sessions in flight at cutover. Outside this milestone: grandfathering of new versions and false retroactive declaration.
> **Implementation notes:**
> - This milestone implements and verifies the compatibility switch: old immutable releases stay installable, but all new finalized versions need declared v1.0.0 or other explicitly supported APDS when enforcement is active. Per the agreed sequencing, production inspection/backfill, capacity measurements and activation execute as Release Band 1 operator gates; preparing and locally verifying them belongs here.
> - **Dependencies:** M4A, Stage 1 multi-artifact rollout status.
> - **Decisions:** D05, D19. **Acceptance:** S2-AC-05.

**Implementation checklist**

- [x] Inventory available real pre-APDS versions and immutable digest/signature references, and prepare the production inventory/archive-inspection command and procedure. Actual production execution is required by Release Band 1 steps 4–5. **Local database inventory complete (2026-11-18):** 113 versions, 16 pending session rows, captured immutable/signature references in ignored `target/m4b/history-local.json`. Production inventory/archive inspection runs during [Release Band 1's ordered production rollout](#ordered-production-rollout), after deploying the audit command with enforcement off and before activation; null rows are not automatically classified as legacy.
- [x] Define server-controlled enforcement boundary for each new finalized release.
- [x] Choose and record in-flight session restart/grace policy; do not trust client timestamp.
- [x] Make outdated CLI error actionable by naming the **concrete minimum CLI version, 0.1.36** — the M1A.1 tolerance release whose publication was operator-confirmed on 2026-10-22 in Stage 1 Release Band 5 / Release Band 7 — not a generic "upgrade your CLI". Document the same floor and concrete upgrade steps in feature-local `agentpm-api/docs` MDX. Package-page guidance is owned by M9B/M10A alongside their APDS/detail work; M4B adds no APDS-facing web UI. An upgrade error without a version floor is not actionable.
- [x] Preserve already published manifest bytes and stored integrity values exactly.
- [x] Represent effective legacy `agentpm/1.0.0` interpretation as **inferred**, not verified.
- [x] Require explicit standard for new versions of historically legacy package identities.
- [x] Test sessions created before deployment and finalized afterward.
- [x] Test old released version install/lookup and its new APDS-compliant successor side by side.
- [x] Exercise rollback on rejected finalize and ensure no phantom discoverable package exists.
- [x] Add migration/verification script if backend metadata needs backfill; never re-sign old tar.
- [x] Document deployment order of CLI, Registry and public UI to avoid temporary false success.
- [x] Prepare the T-PUB-10 capacity procedure and activation gate covering gate-off/gate-on publication of dependency-heavy Agent Packages/Templates, representative large artifacts, repeat versions and planned concurrency; require GET/byte/extraction/latency/RSS/temp-disk/cleanup measurements against actual resource and timeout limits. **Preparation is complete; measurement has not run.** Execution and reviewed operating-envelope evidence remain mandatory at [Release Band 1 step 6](#ordered-production-rollout), before approval or activation. Count/metadata and per-artifact bounds are not an aggregate artifact-byte budget; see [M4A capacity findings](m4a-verification.md#capacity-evidence-required-before-m4b-activation).
- [x] Have Claude approve migration/security matrix before server enforcement is enabled. **Design/local-evidence approval granted**, as supplied by the user on 2026-11-18. This approval is separate from [Release Band 1 step 7](#ordered-production-rollout), which remains pending production history findings and the measured capacity envelope. The stored-versus-artifact guard finding has been addressed by six passing regression cases, each also failing when the guard is disabled. The user subsequently confirmed full Claude review complete with no new findings on 2026-11-18. Production activation approval is still separate and pending.

**Builder handoff (2026-11-18):** [M4B implementation, compatibility matrix and verification](m4b-verification.md) records the no-grace finalize-time policy, concrete 0.1.36 publisher guidance, explicit artifact-derived history audit/backfill command and local regression evidence. Full Registry suite: **1,071 passed, 7 unrelated opt-in skips, 347 subtests passed**. No production changes or activation occurred. Claude's migration/security design approval is granted, and the user confirmed full Claude review complete with no new findings on 2026-11-18. The user confirmed all PR CI passed on 2026-11-18; actual CLI build and all four Resolver Contract native targets were independently verified in GitHub. Production history inspection/backfill and immutable-reference verification were subsequently operator-confirmed on 2026-11-19 (138 inferred versions, zero remaining backfills or reference changes). The measured capacity envelope and later activation approval remain outstanding. The user subsequently confirmed release-preparation PR CI in all three repos and CLI main/post-merge CI passed on 2026-11-18. **M4B is complete** as the implementation/review/PR-CI milestone. Production execution is tracked by Release Band 1; its remaining capacity/activation/smoke gates stay unchecked there; this completion does not certify production capacity or enable enforcement.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Define and test **rollout cutoff and in-flight session policy** on the server. Prepare compatible CLI release + Registry accepted DTOs before the strict gate activates; explicit upgrades/errors for older publishing clients, failed finalize cleanup and safe rollback.
- Preserve old published versions as installable and their original bytes/signatures; report an effective legacy interpretation only with **legacy-inferred** status, never `verified` unless separately supported by evidence.
- Integration/security tests: direct forged init, request/manifest mismatch, altered staged tar, invalid selector/rule, mixed release artifact targets, private deps, pending session boundary, legacy old version, new version of legacy package, stable server error classification and atomic finalization.
- Produce an end-to-end publication compatibility/migration brief and D05/D19 decision record; require Claude review before enabling strict enforcement in production.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Release Band 1: APDS Definition, Authoring and New-release Enforcement
Covered milestones: 1A–4B.

**Status: complete.** Independent review, hosted CI, releases, activation, approved capacity evidence and the operator-accepted production smoke scope are complete. The final quick API results are recorded below; larger retry/release-negative/cutover cases retain reviewed local/CI evidence rather than being claimed as additional production runs.
**Entry gate:** Stage 1 M2 and M11A manifest-schema additions must be merged before M1B begins. **M1A and M1A.1 are ungated and should start immediately** — M1A.1 in particular should ship during Stage 1, since nothing may emit `standard` until it is released.

This gives AgentPM one pinned APDS v1.0.0 definition derived from its current schema, well-specified Phase 6/7 semantics, independent Rust/Python conformance, Agent Package-first new authoring, and a server-side new-release gate. Shipping the strict gate must be coordinated with the CLI and legacy session policy. An existing immutable release remains installable, but a new version cannot bypass APDS by using an older client.

- [x] Confirm the M1A.1 tolerance release shipped **before** any command emits `standard`, that its version is recorded as the minimum CLI floor, and that round-trip preservation is proven by test.
- [x] Confirm Stage 1 M2/M11A schema additions were merged **before** the v1.0.0 freeze and are represented in the frozen contract plus fixtures.
- [x] Confirm one canonical immutable schema, normative rules and shared fixture corpus, with offline parity across Rust and Python.
- [x] After complete schema/semantics/corpus and independent contract/readability review, publish the immutable CLI-repo `apds-v1.0.0` tag containing `standards/agentpm/1.0.0/`. Verify the pinned raw schema URL is available **before releasing the CLI that emits those editor links**. M1B creates the candidate and chooses the URI; it does not publish this tag or ship a complete standard. **Publication confirmed 2026-11-18:** the user fetched the public tagged schema and obtained SHA-256 `f123150ff42cea4b29edb5076d7d70697269d20ad85118b4a07fe5af5cf2ab04`, exactly matching the reviewed bundle. APDS 1.0.0 is published; its normative files/tag must not be changed in place.
- [x] Confirm the APDS README and `semantics.md` pass independent newcomer readability review: concise rules, skimmable navigation, clear guarantees, and no unnecessary schema duplication or implementation-specific prose.
- [x] Confirm all eight newly authored kinds lint, default init is Agent, explicit Tool scaffold remains valid.
- [x] Run custom-client server bypass attempts and in-flight/legacy/new-version migration matrix.
- [x] Obtain Claude review of APDS rule coverage, schema/version immutability, security and rollout order.

**Release preparation — 2026-11-18:** [Readiness/version/evidence record](release-band-1-readiness.md) reconciles these prerequisites with the completed milestone records and fresh local checks. CLI **0.1.45**, a new public changelog, matching Registry migration-version guidance and Web CLI status marker (planned 2026-11-18) are prepared. SDK versions remain 0.1.17. Fresh Rust/Python corpus executions agree on all 129 cases; the rebuilt CLI and eight scaffold kinds validate. The checklist above records local/review prerequisites, not production execution. The user subsequently confirmed APDS tag/public-schema publication on 2026-11-18 with the expected SHA-256; CLI release/install confirmation and production tests/activation remain below.

### Ordered production rollout

These are **Release Band 1 operator gates**. Complete code review and hosted CI
before deploying. Production history inspection requires the new Registry audit
command to be deployed in Render; it is required **before enforcement activation**,
not before that initial deployment. Keep enforcement off through inspection and
capacity verification. The band remains open until the rollout and smoke checks
below are evidenced. The M4B checklist references these same operational gates;
local test results do not satisfy them.

Follow this order; the isolated capacity work may run in parallel after the
reviewed build and intended production configuration are available:

1. [x] Confirm independent review and all required pre-merge hosted CLI/Registry/Web CI pass for the exact release revisions. The user confirmed all three release-preparation PRs passed CI on 2026-11-18, and the CLI was merged to main with all push-triggered jobs successful. M4B independent review was already complete. Public main is `914cb00f0e1b0a1c3a31997cb66ee192fbc91e68`; its full APDS directory was independently verified identical to the reviewed frozen source. Actual CI completion is user-confirmed; tag/publication steps remain below.
2. [x] Complete the immutable APDS tag/raw-schema verification above. **CLI main merge and all post-merge jobs are complete**, as confirmed by the user on 2026-11-18; **APDS tag/public-schema publication also passed on 2026-11-18** with the expected schema SHA-256. **CLI 0.1.45 release and installation confirmation also passed**, as confirmed by the user on 2026-11-18. After merging the CLI to `main`, confirm the push-triggered `CI / platform-targets` and Native runtime matrix pass before tagging the CLI release. Then release the matching authoring CLI and confirm it is installable through the supported distribution channels. Keep **0.1.36** documented as the already-shipped declaration-tolerance floor; recommend the current release for authoring checks.
3. [x] Deploy the reviewed Registry code and matching feature-local MDX with **`APDS_PUBLISH_ENFORCED=false`**. Verify the deployed revision and setting, normal historical lookup/install behavior, and availability of `registry audit-apds-history` in the production Render shell from the directory containing `run.py`. This deploy makes inspection possible; it does not activate enforcement. Deploy the prepared Web CLI status marker only after CLI 0.1.45 is published/installable, using its actual release date. APDS-facing package-page presentation remains with M9B/M10A. **Operator confirmation 2026-11-18:** CLI release/installation and Web/Registry deployments completed with additional CI passing; Registry enforcement remains off. Production audit/inspection is the next active step. Historical install and publication smoke evidence remains required in step 9.
4. [x] From that production shell, run `python -m flask --app run registry audit-apds-history --out history-before.json`, then `python -m flask --app run registry audit-apds-history --inspect-artifacts --out history-inspected.json` (or reviewed `--version-id` batches). Retain the production version/digest/signature references and pending-session inventory. Inspect actual archives before deciding declared versus inferred provenance; do not treat null metadata as proof of legacy. Keep the private reports out of Git. **User-confirmed production inspection — 2026-11-19:** enforcement false, 138 versions inspected, zero pending sessions, 138 metadata backfills proposed (all `legacy_inferred`), zero actually backfilled. Private reports are in `/tmp/agentpm-apds-audit.NugfKM` on the service; the summary was supplied by the operator. The user subsequently confirmed step 5 applied 138 metadata backfills; post-apply inspection/fingerprint verification also passed, as supplied by the user on 2026-11-19.
5. [x] Review production discrepancies and proposed metadata changes. If backfill is needed, deliberately run the reviewed `--inspect-artifacts --apply` command with a fresh report filename, then inspect again to confirm no missing backfill remains in the selected batch. Compare immutable version/artifact/signature/attestation fingerprints before/after; no archives or signatures may be rewritten. Resolve blockers before activation; a no-change result is valid when no backfill is required. **User-confirmed apply — 2026-11-19:** `APDS history: 138 versions; 138 backfilled`, saved as `/tmp/agentpm-apds-audit.NugfKM/history-applied.json`. **Post-verification confirmed by the user:** enforcement false, zero remaining backfills, 138 stored `legacy_inferred` origins, zero missing original versions and zero immutable-reference changes, with the verification PASS line. This completes step 5; it does not certify capacity or authorize activation. **Full report retention/verification — 2026-11-19:** the operator's checksum-framed copy/paste archive was verified and unpacked locally into ignored `release-band1-evidence/production-audit/`; the builder independently rechecked all four 138-version reports and confirmed the same results. The private checksum inventory and verification summary are retained with the reports.
6. [x] Satisfy **T-PUB-10** using the operator-approved local Docker approach (2026-11-19), without an additional Render environment: constrain the actual Linux Registry to 0.5 CPU / 512 MB RAM, use the normal Gunicorn entrypoint/defaults and disposable PostgreSQL/Redis/S3 emulator, and explicitly review differences from production architecture, CPU performance, disk, S3 latency and proxy timeouts. Cover both protocols, gate off/on, the realistic Agent Package/Template graphs, representative large artifacts, repeated publications and planned concurrency. Record GET counts/bytes, cumulative extraction work, latency, peak worker RSS/temp-disk use and cleanup; review an acceptable operating envelope or verify mitigation. Use the [single-command capacity runbook](manual-tests/REGISTRY_CAPACITY.md). A successful script is measurement evidence, not automatic activation approval; the quick profile only verifies tooling. Confirm actual production worker/timeout configuration and review the local-to-production uncertainty before step 7. Maximum-load experiments are not required on the live Registry. **Production baseline reconfirmed by the user 2026-11-19:** 0.5 CPU / 512 MB RAM, start command `gunicorn run:app`, with no production configuration changes. Capture effective worker/timeout settings and disk headroom during measurement. **Builder measurement 2026-11-19:** the single-command representative run passed 100 finalize attempts (98 publications, one APDS rejection, one controlled timeout), with 306.04 MiB peak cgroup memory, no OOM/unplanned restart and no sequential temp-file residue. See [measurement evidence and limits](release-band-1-readiness.md#local-capacity-measurement-completed--2026-11-19). **Claude independently approved the measured envelope on 2026-11-19**, within the tested protocols/settings, approximately 26 nodes, 64 MiB compressed/128 MiB expanded and at most two concurrent publishers. Production activation was explicitly not approved. Mandatory orphan reclamation plus production configuration confirmation remain prerequisites under step 7; no maximum-size or sustained-load certification is implied.
7. [x] Obtain Claude's activation approval against the production history findings, migration/security matrix and measured capacity envelope. Review/test the required orphan cleanup (including SIGKILL during extraction and named snapshots), pass follow-up Registry CI, and deploy it with enforcement still off. Retain `python scripts/inspect_publication_capacity.py` output for actual workers/timeouts, temp mount type/disk headroom and live Redis-backed rate limiting. The operator confirmed HTTP `/health` and no additional proxy/CDN; review Render's documented response/health thresholds and the remaining single-sync-worker queue starvation risk. **Follow-up review 2026-11-19:** Claude accepted the cleanup mechanism and real SIGKILL/snapshot proof and re-approved the revised 333.90 MiB measured envelope. The two nonblocking guard-coverage comments were closed with isolated tests and in-memory mutation checks. Runtime code is unchanged by that coverage follow-up. **Operator confirmation 2026-11-19:** CI passed and the Registry cleanup deploy completed with enforcement still off. **Production probe received 2026-11-19:** one sync worker/thread, 30-second timeouts, ext4 `/tmp`, 48.69 GiB free, 512 MiB memory, live Redis counters and enforcement false all confirmed. A remaining mismatch is production `preload_app=true` versus the measured false setting, explained by Render's automatic native-Python `GUNICORN_CMD_ARGS` default. **Aligned follow-up probe received:** `preload_app=false`, one sync worker/thread, 30-second timeouts, ext4 `/tmp` with 52.73 GiB free, 512 MiB memory, zero inspection names, live Redis counters and enforcement false. Both operator probe outputs are retained privately. The configuration mismatch is resolved. Claude subsequently approved activation conditional only on green hosted Registry CI for the exact deployed revision, with no further review required. The builder verified successful hosted runs on `72bb09016632a80a3ca621eda9125bbfa0597796`, then found that the release job's explicit pytest list omitted the cleanup/probe test files. Both are now included; the exact updated job selection passes locally (449 tests and 24 subtests). The operator subsequently confirmed the corrected hosted CI passed and the Registry was redeployed with enforcement enabled. Claude's final CI condition is satisfied; application code is unchanged by the workflow correction. See the [CI correction and cutover record](release-band-1-readiness.md#final-ci-coverage-correction-and-operator-cutover--2026-11-19). Closing the Render shell does not require replaying the already-applied history backfill; the four reports are retained locally. Confirm publisher upgrade guidance and the no-grace pending-session policy are ready. Record the release revisions and retain the evidence before changing the flag.
8. [x] **Operator-confirmed cutover simplification:** there are no current users or active publishes, so no separate publishing-pause mechanism is needed. After step 7's CI condition is met, set **`APDS_PUBLISH_ENFORCED=true`** in Render and redeploy **all** Registry workers. Confirm the new deployment is serving and old workers are gone; record server UTC activation time, deployment ID, commit and configuration evidence. If publication traffic starts before the cutover, pause it and drain running finalizes first. Pending sessions receive finalize-time validation regardless of age; compliant unexpired sessions can finish, while invalid sessions need correction, rebuild and a fresh reservation. **Operator-confirmed activation:** corrected hosted CI passed and the Registry redeployment completed with `APDS_PUBLISH_ENFORCED=true`. This is operator-reported deployment evidence; no builder production connection or mutation occurred. Retain the precise deployment ID, commit and UTC activation time with step 9 evidence; the current deployed commit was subsequently supplied as `80f860a0465dae15eae4e8e57d56033b87b499c7`; the original activation UTC and deployment ID have not been supplied.
9. [x] Finish the **operator-requested quick production API check**: resolve the published GitHub Tool, upload/finalize a tiny Agent archive missing `standard`, confirm HTTP 422 with `APDS-ID-001 /standard` and CLI upgrade guidance, then confirm that rejected version cannot resolve. See the quick script below. **PASS confirmed:** the operator supplied `quick-api-results.json` for `0.0.0-smoke-676fe4773c39`; the builder verified the locally saved report: published Tool resolves, finalize HTTP 422 with `apds_nonconformant` / `APDS-ID-001 /standard` and CLI >= 0.1.36 guidance, and rejected version resolve returns `no_satisfying_version` without that version. This closes step 9 under the agreed scope. The operator requested a quick finish instead of the larger remaining production matrix: completed-finalize retries, release-protocol negative cases and cutoff/staged-session policy retain their reviewed local/PostgreSQL/hosted-CI evidence and are **not claimed as newly run production tests**. Keep enforcement enabled; ordinary rollback retains it.

**Current production evidence:**

- Immutable APDS publication, CLI **0.1.45 → 0.1.46** release/install confirmation, independent review and hosted CI are operator-confirmed complete. Registry enforcement is enabled; matching Registry docs and Web updates are deployed.
- Production history inspection/backfill preserved all 138 historical versions and immutable references. Reports are retained privately; fresh historical install archives/locks match the audit.
- Both publication protocols succeeded: summarize-text **0.1.11 / ID 139**; github-issues **0.1.2 / ID 140**; issue-triage-playbook **0.1.1 / ID 141**; devwork-copilot **0.1.10 / ID 142**. Do not repeat successful publications. The failed Agent 0.1.9 reservation expires normally after one day; 0.1.10 used a fresh reservation.
- Smoke runbook steps **2–5 passed**. Both new clean installs reported machine success with required signature/attestation flags in the runbook. The builder checked all nine lock entries, canonical Python release integrity, cached archive provenance, installed manifests/READMEs and managed native imports. Consumer apps and installed locks were not manually edited.
- The post-activation **Render operational probe passed** on deployed commit **80f860a0465dae15eae4e8e57d56033b87b499c7**: enforcement true, one sync worker/thread, preload false, 30-second timeouts, ext4 `/tmp`, **59.93 GiB free**, 512 MiB memory limit, zero managed/unrecognized inspection names, health HTTP 200 and two fresh Redis counters. The probe's `activation_approved: false` is its constant non-approval marker, not a failed runtime check. Its scope remains shell/config interpretation plus live loopback health/Redis, not process argv or another capacity run. Deployment ID/original UTC activation time and a separate publication-window log review have not been supplied; no such evidence is invented.
- The temporary-directory setgid failure and README/archive omission were corrected, reviewed, CI-tested and released. Final CLI verification: **1,297 passed, 0 failed, 6 ignored**, clippy/format checks passing; Registry/real-Linux cleanup evidence remains in the [readiness record](release-band-1-readiness.md). Python declarations now fail locally for missing/unsafe/invalid-text/oversized files while undeclared discovery stays optional.

**Final quick check:** from any local directory, run `python3 /tmp/agentpm-quick-api-smoke.py` (also retained as `release-band1-evidence/smoke/20261120T034804Z/quick-api-smoke.py`). It prompts for the existing PAT if `AGENTPM_TOKEN` is unset, performs the small raw-API negative test, and saves `quick-api-results.json` under `BAND1_SMOKE` or a private temporary directory. No new version is expected to publish; a tiny pending upload remains under normal expiry. The builder syntax-checked the script only and has not executed it against production. **Final result received and verified: step 9 is complete.** The private saved report matches the operator-pasted result; no new version was published by the negative test.

**Release Band 1 is closed.** No further smoke command is required under the operator-accepted scope.

The [smoke runbook](manual-tests/RELEASE_BAND1_SMOKE.md) and [readiness/incident record](release-band-1-readiness.md) retain detailed commands, version history, measured capacity and scope limits. Private evidence lives under ignored `release-band1-evidence/`. The original larger matrix is not silently presented as completed: the operator explicitly requested quick API checks to finish, with the other behavior supported by reviewed local/CI tests. Remaining live signature/attestation row-fingerprint comparison was not rerun after activation; old payload integrity and required verification were exercised by the production installs.

Detailed operator commands, inspection semantics and measurement requirements are
in `agentpm-api/app/apds/ROLLOUT.md`; implementation/test evidence is in
[M4B verification](m4b-verification.md). Do not close this band solely because the
code is merged, deployed with enforcement off, or locally verified.

---

## Milestone 5A: Carry APDS Identity Through Resolve, Install and agent.lock
> **Scope note:** Make resolved and installed packages retain their effective APDS standard ID/version and the distinction between authored declaration and historical inference. Outside this milestone: Do not introduce host-target metadata into the portable lock or duplicate Stage 1 lock v4.
> **Implementation notes:**
> - The authoritative bytes are the installed artifact manifest; versioned Registry records, resolve DTOs and lock metadata are cached/derived views that must be reconciled rather than blindly trusted.
> - **Dependencies:** M4B; Stage 1 M11B lock v4, **Stage 1 M14A** release-digest contract (M14A defines release-level SHA-256 over canonical release-manifest bytes and keeps `LockedPackage.integrity` a bare 64-char lowercase hex; M14B covers release-level signature statements and stored-byte integrity, which this milestone does not depend on).
> - **Pre-freeze decision settled 2026-11-15:** [D06 record](d06-lockfile-compatibility.md) selects extended v4 and a minimum-CLI rollout. Implement known metadata for installed packages and represented local roots, including justified `legacy_inferred`; prove regeneration and SDK 0.1.17 compatibility. Implemented as optional `standard` plus `standard_origin` (`declared` / `legacy_inferred`), requiring v4 and CLI 0.1.47+. See [verification](m5a-verification.md); publication and rollout verification remain pending.
> - **Decisions:** D06, D19. **Acceptance:** S2-AC-06.

**Implementation checklist**

- [x] Read Stage 1's final `LockedPackage`, resolve plan and forward-version checks as implemented.
- [x] Choose standard/origin lock shape while preferring lockfile version 4.
- [x] Add explicit versus legacy inferred origin to Registry resolve responses.
- [x] Map APDS metadata through CLI resolve DTO, in-memory plan and lock serialization.
- [x] Retain new metadata through ordinary install lock regeneration.
- [x] Reconcile the locked version/kind/name with the actual downloaded embedded manifest.
- [x] Verify integrity using Stage 1's logical release digest rules, not new ad hoc checksum logic.
- [x] Do not write chosen platform target or local Python interpreter into portable lock entries.
- [x] Test v2/v3 reads, new v4 writes, future lock version rejection and unknown-field safety.
- [x] Test multiple root kinds and exact version identity collisions.
- [x] Document any justified v5 proposal before coding it and require Claude compatibility review. **Not applicable:** D06 retains v4; no v5 proposal or implementation. User confirmed Claude review of the selected extension passed with no remaining findings on 2026-11-20.
- [x] Check legacy inferred status is not promoted to declared/verified by serialization.
- [x] Prepare and builder-replay the [M5A manual runbook](manual-tests/CLI_M5A_MANUAL_TESTS.md), with visible sources, exact commands, expectations and captured results under gitignored `cli-m5a-test/`. Real local API/DB/dev-S3 publications and installs are distinct from controlled loopback download faults. Four isolated builder checks pass; those checks are separate from operator acceptance below.
- [x] Complete operator manual testing after Claude review and **before hosted CI**, as the user explicitly requested. User supplied the passing real-local audit on 2026-11-20: **38 command results**, all expected/actual exits matching, in `cli-m5a-test/20261120T170444Z-21931/evidence/summary.json`. The helper's fixed `operator_signoff: false` and `hosted_ci_complete: false` fields do not self-grant approval. Declared/legacy installs, v4 metadata, regeneration, supported frozen replay and exact rejection/unchanged-state checks passed the operator-run audit.
- [x] After manual acceptance, push the reviewed changes together and confirm hosted Registry/CLI/SDK CI, including native target jobs, before marking M5A complete. **Operator confirmed all hosted CI passed on 2026-11-20.**

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Read Stage 1's finalized `agent.lock` v4 contract and implement APDS standard+declared/inferred metadata without introducing an extra file format when possible. Verify no existing v4 reader silently drops it or rewrites future unknown fields.
- Carry effective standard and provenance through Registry resolve DTO, CLI resolved package plan, installed state and lock records; compare against actual embedded manifest + pinned release kind/name/version/digest.
- Validate unsupported standard and malformed/mismatched identity in install path with clear remediation; preserve verified release integrity and target selection from Stage 1.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

**Implementation evidence — 2026-11-20:** [M5A verification](m5a-verification.md) records the Registry/CLI/lock propagation, embedded-manifest reconciliation, ordinary regeneration and frozen metadata regressions, Stage 1 integrity/target safeguards, actual published SDK 0.1.17 probes and unchanged-lock rejection by released CLI 0.1.46. CLI 0.1.47 is prepared but unreleased. User confirmed Claude review passed with no remaining findings on 2026-11-20. User supplied a passing 38-result operator-run manual audit on 2026-11-20. **User confirmed all hosted CI passed on 2026-11-20; M5A is complete.** Reader-before-shared-emission release verification and restoring SDK CI selection to CLI `main` remain Release Band 2 gates. M5B graph/semver/empty-Agent fixes are not claimed.

## Milestone 5B: Fix Frozen Installs, Dependency Closure and Empty-Dependency Agents
> **Scope note:** Make a clean workspace reproducibly install a locked Agent/Skill/Component graph and gracefully handle empty dependency sets. Outside this milestone: broad resolver rearchitecture or redo of Stage 1 Python target-aware install.
> **Implementation notes:**
> - `--frozen` is meaningful only when it reproduces exact root and transitive closure from the lock. Current Tool assumptions in direct kinds and checksum/version satisfaction must be audited explicitly.
> - **Dependencies:** M5A; Stage 1 M15 target-aware installer.
> - **Decisions:** D06. **Acceptance:** S2-AC-07.

**Implementation checklist**

- [x] Reproduce frozen direct Agent root, not just frozen Tool root.
- [x] Reproduce frozen direct Skill root and its Tool dependencies.
- [x] Reconstruct full transitive closure in an initially empty `.agentpm` workspace.
- [x] Validate every locked dependency satisfies authored version range.
- [x] Validate exact kind identity and selected version for every edge.
- [x] Fail on missing lock entry rather than filling it from latest Registry version.
- [x] Fail on Registry returned digest mismatch before modifying installed state.
- [x] Install valid Agent with no deps without sending erroneous empty resolve request.
- [x] Test normal install lock regeneration preserves every APDS origin/metadata field.
- [x] Test duplicate same-named package references and multi-Agent/multi-version coexistence.
- [x] Test legacy artifact install/read still succeeds with accurate inferred metadata.
- [x] Test offline/frozen behavior separately from normal online resolve.
- [x] Add integration tests for repeated clean installs producing same pinned closure.
- [x] Document failures with actionable command/error output (not fabricated package version).
- [x] Address the user-reported Node invocation smoke flake with an explicit test-only startup timeout; full-suite and 24 concurrent repeated runs pass. Production timeout defaults remain unchanged.
- [x] Complete independent Claude review. User confirmed review passed with no findings on 2026-11-20.
- [x] Confirm hosted CLI/native-target CI. User confirmed all hosted CI passed on 2026-11-20.
- [x] Prepare and builder-replay the [M5B manual runbook](manual-tests/CLI_M5B_MANUAL_TESTS.md): visible sources and 51 command expectations under ignored `cli-m5b-test/`, six new declared local publications reusing four immutable M5A fixtures, complete graph replay and isolated faults. Five builder tests pass; all 28 shell blocks parse. Builder verification makes no real API/DB/S3 writes.
- [x] Complete operator manual acceptance using the M5B runbook. User supplied the passing **51-result** audit from `cli-m5b-test/20261121T014721Z-49256/evidence/summary.json`; all 51 expected/actual exits, 12 intended negative messages, 30 byte-comparison proofs, 18 request proofs and 11 current project locks/payloads were independently checked from saved files. No new API/DB calls were made for that inspection. The helper approval flags remain false by design.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Fix `install --frozen` direct Agent and Skill cases that currently assume a Tool; verify exact kind and selected version for roots and dependencies and reconstruct **entire transitive closure** on a fresh workspace.
- Check authored semver ranges vs frozen locked versions and artifact integrity across Registry responses, downloaded tar/sidecars, lock and local installation; mismatch must fail without corrupting working state.
- Treat an Agent Package with no dependencies as a successful no-op dependency resolution/installation, including frozen and nonfrozen modes; do not submit an empty resolver list that fails.
- Regression test normal/frozen reinstall, clean workspace recreation, duplicated/transitive refs, kind-specific roots, legacy packages, mismatched digests, unsupported standard, v4 reader/writer roundtrip and older locks allowed by migration policy.
- Record **D06** decision if any format bump is even considered; must show why v4 cannot safely work and how all consumers migrate.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

**Implementation evidence — 2026-11-20:** [M5B verification](m5b-verification.md) maps S2-AC-07 / T-LOCK-02–06 and D06 to complete frozen replay, authored constraint and integrity failures, multi-Agent/version coexistence, older-lock compatibility, empty Agents/workspaces, and unchanged-state checks. The additional user-reported Node invocation flake is addressed with a test-only startup allowance and concurrent repeated runs. CLI 0.1.47 remains prepared and unreleased; there is no new lock format, APDS change, SDK runtime change or production action. Local automated and focused CLI smoke evidence is recorded; User confirmed Claude review passed with no findings on 2026-11-20. User confirmed all hosted CI passed on 2026-11-20. **The operator supplied the passing 51-result manual audit; M5B is complete.** Reader-first publication and SDK CI variable cleanup remain Release Band 2.

## Milestone 6A: Validate Harness Standard Support and Real Preflight Readiness
> **Scope note:** Teach Harness which APDS versions it understands and distinguish conformant definition, compatible Runner, and configured runtime. Outside this milestone: new Runner implementation or change to phase/approval engine design.
> **Implementation notes:**
> - An Agent Package with no Loop is valid APDS but the current Harness requires a Loop to run. Model/provider readiness must not be assumed when no terminal is available.
> - **Dependencies:** M5B and M2B APDS; CLI/Runner machine protocol current source.
> - **Decisions:** D20. **Acceptance:** S2-AC-08.

**Implementation checklist**

- [x] Define supported standards capability list with exact version IDs.
- [x] Check selected Agent and relevant resolved Component standards before run.
- [x] Preserve legacy interpretation as qualified status.
- [x] Return unsupported-standard result for unknown version, without fallback.
- [x] Return valid-but-not-runnable reason for absent Loop.
- [x] Keep readiness errors separate from conformance violations.
- [x] Test missing model/provider in headless preflight returns not-ready.
- [x] Retain interactive bootstrap prompt where a TTY is actually available.
- [x] Expose same supported standards through existing machine initialization/preflight.
- [x] Add clear CLI/TUI status text without claiming one Runner is mandatory for APDS.
- [x] Test unsupported Memory/Knowledge backend as Runner limitation, not APDS invalidity.
- [x] Prove no accidental change in loop stop/transition/approval behavior.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Define Harness supported-standard capabilities (`agentpm` v1.0.0) and integrate into current preflight/machine initialization/CLI/TUI/headless/SDK report surfaces, keeping Harness protocol versions distinct. Preserve existing APIs when possible.
- Use pinned Agent graph and standard provenance to validate selected Agent + relevant Components before execution; error explicitly on unsupported declared standards, structural conformance failures or unresolved composition.
- Display distinct readiness outcome: **APDS conformance** vs **Harness support** vs **local runtime ready**. APDS-valid without Loop is a **not runnable** explanation, not invalid APDS. Don't block external Runner use.
- Ensure headless/noninteractive preflight fails truthfully when required model/provider data is missing; prevent TUI bootstrap assumptions from leaking into machine mode.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

**Builder evidence — 2026-11-21:** [M6A verification and D20 interface choice](m6a-verification.md) maps S2-AC-08 / T-RUN-01–04,07 to selected-graph definition/provenance checks, exact supported-standard reporting, qualified legacy interpretation, no-Loop compatibility, noninteractive model/provider failures, optional backend limitations and unchanged execution regressions. Final workspace: **1,353 passed, 0 failed, 6 opt-in ignores**; all **10 native environment tests** also pass, as do Clippy, formatting, docs and APDS/SDK drift guards. The actual init/lint/empty-install/preflight smoke passes with unchanged source/lock bytes. Existing protocol version 1 is retained; new fields are additive. **User confirmed independent Claude review passed with no remaining findings on 2026-11-21, including the scoped D20 interface choice. User confirmed all hosted CI passed on 2026-11-21. The [manual runbook](manual-tests/CLI_M6A_MANUAL_TESTS.md) is prepared with 21 visible local cases, 26 command expectations and four TUI checks under ignored `cli-m6a-test/`. Four builder checks pass, including actual shell-block and PTY replay; all 23 runbook shell blocks parse. User supplied the passing 26-result audit with all four TUI observations on 2026-11-21. Saved diagnostics, reports, model traffic and source hashes were independently rechecked; the disclosed 13-result builder recovery remains recorded in verification. M6A is complete.** M6B exact runtime binding fixes, SDK wrapper parity and D13 remain untouched.

**Review correction:** legacy APDS diagnostics now exempt only the missing declaration; other structural/resolved findings are visible warnings with rule IDs and source paths. Legacy status and source bytes stay unchanged. Root/Component description and resolved-phase regression cases pass; the full workspace and checks above were rerun. Selector diagnostic messages also share the same relative source path as their structured field, with passing root/Component assertions. User confirmed independent re-review passed with no further findings on 2026-11-21.

## Milestone 6B: Fix Exact-version Harness Bindings and SDK Visibility
> **Scope note:** Resolve actual pinned Components in Harness and make standard support visible consistently to headless, TUI and SDK clients. Outside this milestone: rewrite of Node/Python SDK package models or new machine protocol.
> **Implementation notes:**
> - Versionless authored binding IDs must resolve **via the selected Agent graph**. Name-only workspace search can select a different compatible-looking version and violates reproducibility.
> - **Dependencies:** M6A; M5A/B locked identity; Stage 1 runtime changes.
> - **Decisions:** D13, D20. **Acceptance:** S2-AC-08, S2-AC-09.

**Implementation checklist**

- [x] Trace current Harness Component lookup that only uses a name.
- [x] Use selected Agent's resolved graph/lock to determine exact Component version and kind.
- [x] Test workspace with two Agents binding the same named Tool at different versions.
- [x] Verify Skill-inherited Tools are exposed only in valid global/phase scope and Loop policy.
- [x] Verify Memory operation target semantics remain as in Phase 7A, including operation access to declared spaces not directly phase-bound and scope/trigger eligibility remaining distinct from actual invocation.
- [x] Verify the reviewed M1C/Phase 7B Memory authority boundary: Loop read/write flags restrict direct Agent access, not separately bound lifecycle operations. Check that eligible authorized operations can use declared unbound targets while those spaces remain unavailable for direct Agent access; unbound/out-of-phase/ineligible operations remain restricted. Preserve edge-trigger/rearm and interval baseline/reset meanings without prescribing a scheduler. See [M1C-R06](m1c-reconciliation.md#reconciliation-outcomes).
- [x] Test supported Runner interpretation separately from schema validation: global/phase additive Profiles without prescribed prompt ordering; no automatic Skill script execution; Loop implicit `complete` transition and authored access/checkpoint/error-policy meaning, within features Harness actually supports.
- [x] Confirm Knowledge backend compatibility and local readiness failures are not reported as APDS invalidity.
- [x] Expose standard support list through Node SDK bridge/host APIs.
- [x] Expose equivalent support list through Python SDK bridge/host APIs.
- [x] Confirm TUI, headless and machine preflight outputs agree semantically.
- [x] Set up A/B test fixture for optional Agent description in prompt context.
- [x] Compare outputs, duplication, token footprint and traceability; record D13 decision.
- [x] Keep existing prompt behavior if experiment doesn't show material benefit.
- [x] Record D20 interface choice and Claude signoff on exact-version resolution. User confirmed full Claude review passed with no remaining findings on 2026-11-21, after the candidate-suppression assertion correction.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Fix binding-to-installed-Component resolution where name-only lookup could select the wrong version in multi-Agent/multi-version workspaces. Use exact lock identity/version and test phase/global plus Skill-inherited Tool scopes and Loop access restrictions.
- Validate TUI, headless, machine initialization/controls, and Node/Python SDK parity for compatibility/status output, including back-compat for consumers of existing payload fields.
- **D13 experiment:** select a small repeatable loop-based Agent; compare prompts/outputs with and without injecting top-level Agent `description`; measure fidelity, duplication, token/cost effects, and phase output quality; record keep/defer/reject and tests for chosen behavior. Do **not** amend APDS semantics based solely on preference.
- **D20 decision:** describe why the selected capabilities advertisement belongs in existing Harness interfaces rather than a new standard protocol. Require Claude to review no Loop/provider model errors and version correctness.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

**Builder evidence — 2026-11-21:** [M6B verification](m6b-verification.md) records exact selected-graph runtime construction, all-six-kind multi-version snapshot tests, actual Node/Python-hosted Tool execution, global/phase/Skill/Memory/Profile/Loop interpretation, and real CLI/SDK report parity. Existing protocol version 1 and response envelopes are preserved. [D13 comparison](m6b-description-decision.md) selects **defer injection and retain current prompts**: reproducible one-/three-phase runs expose added prompt duplication without claiming a real-model quality benefit. Final local Rust workspace: **1,359 passed, 0 failed, 6 opt-in ignores**; native environment regressions: **10 passed**. Node: **119 passed, 2 optional skips**; Python: **120 passed, 2 optional skips**, with all twelve new real-CLI/transport cases passing in each SDK. Formatting, Clippy, SDK type/lint/build checks, feature-local docs and APDS/shared-fixture guards pass. CLI 0.1.47 remains prepared/unreleased; SDK APIs are recorded as Unreleased, without publication. **User confirmed independent Claude review passed with no remaining findings on 2026-11-21, including D13/D20 and the guard assertions. User confirmed all hosted CI passed on 2026-11-21 after the Windows corrections and macOS dependency-download rerun. User supplied the passing 30-result audit with both TUI observations on 2026-11-21; saved evidence and pinned hashes were independently rechecked. M6B is complete.** The selected graph's simultaneous active-name multi-version limitation is explicit and does not label the artifact APDS-invalid.

**Review correction — 2026-11-21:** directly assert that ambiguous Tool and Memory candidates remain suppressed, independently of the fatal ambiguity diagnostic. Reverting lookup to arbitrary first-match fails the new assertion; restoring the uniqueness check passes both focused exact-version tests. Production behavior is unchanged. See the [verification record](m6b-verification.md); user subsequently confirmed independent review passed with no remaining findings on 2026-11-21. The user reports a future ambiguity solution is being planned in Stage 3; M6B retains the documented limitation and explicit safeguard.

**SDK CI triage — 2026-11-21:** both failed SDK jobs use old CLI pin `25bd743a86099cee318d4e7d39490c9ea66ac23b`; M6B adds the shared fixture at reviewed CLI commit `1134b3c0aa0de5c978356ff6b271d9aad257d4fe`, and both committed SDK snapshots match it. Update both SDK repositories’ temporary `AGENTPM_CLI_REF` variables (or explicit dispatch `cli_ref`) to that reviewed commit, rerun and verify the checkout before recording CI success. CLI `main` does not yet contain the fixture. [Evidence](m6b-verification.md#remaining-gates-and-release-order). User subsequently requested resuming manual runbook preparation; no CI pass is claimed.

**Manual runbook prepared — 2026-11-21:** [M6B operator guide](manual-tests/CLI_M6B_MANUAL_TESTS.md) provides ten visible local cases, 30 captured expectations and two actual TUI Run observations under ignored `cli-m6b-test/`. Four builder checks pass, including actual guide shell replay, both real PTY Runs and the complete audit; all 13 shell blocks parse. Covers exact six-kind versions through headless/SDK execution, phase/Skill scope, qualified ambiguity and the Skill-only workaround, five CLI/SDK report comparisons and the reproducible D13 experiment. No Registry or paid service is used. Existing operator runs are untouched; builder cleanup is limited to its own UUID directory. [Verification](m6b-verification.md#manual-runbook-preparation--2026-11-21) records evidence and limits. Hosted CI and operator manual acceptance are now confirmed passed; M6B is complete.

**Windows SDK CI correction — 2026-11-21:** shared-fixture drift is resolved, but subsequent Windows jobs exposed literal `node` lookup versus `node.exe` in CLI preflight and Node test cleanup racing subprocess working-directory release. CLI readiness now recognizes extensionless Windows executable paths, with a platform-aware PATH/absolute-path regression; Node cleanup awaits bounded asynchronous native retries. Both SDK execution tests expose preflight diagnostics before running. Latest local validation: 27 Harness-plan tests, two exact-version tests, Node 119 passed / two optional skips, Python 120 passed / two optional skips; formatting, Clippy, SDK checks and fixture guards pass. [Verification](m6b-verification.md#windows-sdk-ci-correction--2026-11-21). Push the CLI correction and update both temporary SDK CLI refs to that new commit before rerunning; the earlier `1134b3c` pin lacks this fix. Windows hosted CI and operator acceptance remain pending; no release is claimed.

**Hosted CI confirmation — 2026-11-21:** user confirmed all CI passed after the Windows corrections in CLI `b7a762be2f6129a9b98ef8fc3751577a1a1659cb`. The macOS Python 3.11 native-test failure was a PyPI connection timeout; its rerun passed without another code change. This closes the hosted CI gate. User subsequently supplied the passing [30-result/two-TUI manual audit](manual-tests/CLI_M6B_MANUAL_TESTS.md); all saved checks, both fresh ended TUI Runs and pinned hashes were independently rechecked without changing operator files. **M6B is complete.** Release Band 2 rollout remains separate.

**Manual acceptance — 2026-11-21:** operator run `cli-m6b-test/20261121T204948Z-11496` passes all 30 command checks and both TUI observations, with CLI SHA-256 `5db89f2870604489de3122050d83c748eb3dcf8b9d8560d708f83dd2dd978f72`. Rechecked expected diagnostics/statuses, six-kind runtime versions, Tool markers, SDK envelopes, description experiment, ended Run reports and source/CLI/SDK hashes from saved evidence. No new Runs, Registry requests or evidence edits were made. Summary approval fields intentionally remain false; operator/CI acceptance is recorded here. Independent review, hosted CI and manual acceptance are passed; **M6B is complete**. Release Band 2 remains the next separate rollout gate.

## Release Band 2: Pinned Install and Harness Runner Compatibility
Covered milestones: 5A–6B.

**D06 ordering:** publish CLI 0.1.47 (or a later release containing its APDS-aware v4 reader/writer), confirm installability through supported distribution channels, and upgrade every developer/CI/container CLI before examples or automation distribute extended locks. SDK 0.1.17 already tolerates these additive fields; no SDK release is required solely for lock reading. Registry response additions can deploy before the CLI: older DTO readers ignore them, while the new CLI also reconciles older responses against artifact bytes.

This gives users exact APDS metadata through resolve/install/lock v4, reproducible direct/transitive frozen installs, no-dependency Agent install behavior, and Harness capability/preflight reporting that differentiates a conformant Agent Package from a supported Runner and a ready local environment. It retains the existing Harness engine rather than introducing a new framework.

**Version preparation — 2026-11-21 (before publication; completed below):** CLI Cargo metadata and lock already agree on **0.1.47**. Both public SDKs are now prepared as **0.1.18**, with matching versioned Unreleased changelog sections; Python `uv.lock` carries the same project version without changing the dependency snapshot. Version consistency, Cargo locked metadata, Python locked-state check, shared fixture guards, Node build/package-content checks and both SDK test suites pass locally (Node 119 / Python 120, each with two existing optional skips). No publication, tag, merge, deployment or CI-ref change was made. User will push these changes and rerun hosted CI, then merge CLI to `main` before restoring both SDK workflows to CLI `main`. This preparation does not close the publication or release-band gates below.

**Web version preparation — 2026-11-21 (before deployment; completed below):** `agentpm-web/src/app/status/page.tsx` now carries CLI **0.1.47** and both SDKs **0.1.18**, dated **2026-11-21**, ready for deployment once those releases are available. TypeScript, targeted ESLint, formatting and diff checks pass. The web change is prepared locally; publication and deployment remain pending.

- [x] After the matching CLI changes merge into `main`, remove the temporary `AGENTPM_CLI_REF` repository variable in both `agentpm-dev/sdk-node` and `agentpm-dev/sdk-python`, or reset it to `main`. Run both SDK CI workflows against CLI `main` and confirm they pass; for manual dispatch, use `cli_ref=main` rather than the temporary commit pin.
- [x] Prepare and publish new Node/Python SDK versions for the added support-list API/types after the compatible CLI is released. Preserve existing raw payload access; SDK 0.1.17 remains compatible for extended-v4 lock reading. Run SDK CI against the matching CLI-owned fixture revision before publication.
- [x] Reproduce frozen multi-kind dependency closure from clean workspace; test wrong digest/range/kind and legacy versions.
- [x] Verify minimal Agent is conformant but not Harness runnable without Loop.
- [x] Verify supported versions through TUI/headless/machine/SDK and missing-model headless failure.
- [x] Verify multi-version workspaces use exactly locked Component identity and Skill/Memory/Loop semantics.

**Completion — 2026-11-21:** user confirmed all hosted CI passed, both SDK CLI-ref overrides were removed, CLI 0.1.47 was released and verified, and Registry/SDK/web deployments completed. [Independent release verification](release-band2-verification.md) confirms Homebrew/Scoop manifests and release hashes, npm `latest` / PyPI 0.1.18 artifacts and their hashes, CLI-before-SDK publication ordering, live web/health and declared/legacy Registry metadata. The released CLI passes a signed/attested eight-package install, frozen replay and clean reconstruction with identical lock bytes and 40 portable payload files; wrong kind/digest/range faults are rejected without replacing valid state. Fresh published SDKs pass four exact-version Runs, five report-parity cases and two additional released headless Runs. M6B's accepted TUI/scope/Memory evidence and user-confirmed hosted regressions complete the cross-surface coverage. Raw evidence: ignored `release-band2-evidence/20261122T020408Z-a5f10895/summary.json`. Private CI-ref settings and Render configuration were not independently read. No package versions or paid model calls were created during verification. Changelogs now record the release date. **Release Band 2 is complete.**

---

## Milestone 7A: Inventory Universal Package Health Evidence
> **Scope note:** Define which release facts are actually verifiable and what each can legitimately claim. Outside this milestone: quality score, reviews, ranking changes or retrospective fabricated proof.
> **Implementation notes:**
> - Evidence can refer to package identity, selected version, release artifact, or local Runner state. The Health API/public page must never confuse those scopes.
> - **Dependencies:** APDS status from M2B/M2C and M4A/M4B (this stage); Stage 1 M12–M16 provenance and portability evidence. **Specifically Stage 1 M14C** (root-signed registry key set, attestation-key backfill, and client-side verification of release digest / author signature / registry attestation, Stage 1 Release Band 11) is what makes a *verified* attestation signal possible at all. Until M14C is deployed, the `registry_attestation` signal must read `unknown`/`not evaluated` rather than `verified` — Stage 2 Band 3 may legitimately ship ahead of Stage 1 Band 11 with that honest state, but must not imply verification it cannot perform.
> - **Decisions:** D12, D19. **Acceptance:** S2-AC-10.

**Implementation checklist**

- [x] List all proposed universal signals with exact originating DB fields/services.
- [x] Classify each as identity, release, artifact or local-environment scoped.
- [x] Define declared standard separate from independently verified APDS conformance result.
- [x] Define explicit APDS versus legacy inferred origin in Health terms.
- [x] Define verified signature versus merely present author signature.
- [x] Define Registry attestation versus unsupported/unverified attestation.
- [x] Define malware scan status and unavailable/unknown scan distinction.
- [x] Define logical release/artifact digest and integrity evidence from Stage 1.
- [x] Define maintenance recency and deprecation only when actual data exists.
- [x] Separate star/installs as identity-level popularity, not Health.
- [x] Specify status vocabulary and evidence freshness/report link semantics.
- [x] Write a signal-to-source matrix as a review artifact before building UI.
- [x] Have Claude challenge every trust-related label for overstated claims.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Inventory authoritative source for every proposed Health signal: APDS declaration/conformance level, release/artifact digests, author signer verification, Registry attestation, scan, license, release date, dependency integrity/resolution, deprecation, Tool targets/platform/runtime/compatibility. Mark unavailable data plainly.
- Define evidence origin and freshness/verification semantics for each field; signatures can exist without independent verification; clean malware scan ≠ safe; declared platform compatibility ≠ local enforcement; APDS inference ≠ verified conformance.
- Separate identity-level stars/installs/publisher from selected-version integrity/conformance/release metadata; preserve Stage 1 metrics calculations rather than duplicating scores.

**Builder evidence — 2026-11-22:** [Source inventory and D12/D19 decisions](m7a-health-evidence-inventory.md), [verification and remaining gates](m7a-verification.md). Registry checks: 169 passed plus 11 subtests, including 22 new source probes; Rust provenance: 6 passed, 1 opt-in proof test ignored; existing eight-kind Security UI: 18 passed. APDS bundle parity and touched-file format/static checks pass. No runtime/API/UI/schema/migration changes or production requests. The audit distinguishes stored proof presence from independent verification and records missing freshness/deprecation/report data for M7B. S2-AC-10 is covered only for this evidence-design slice; public aggregation/rendering remains later work. User confirmed independent Claude review passed with no open findings on 2026-11-22, completing the trust-label review item. User confirmed hosted CI passed on 2026-11-22. **M7A is complete.** M7B and its dated operator renewal task remain pending.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 7B: Implement Kind-specific Health Extensions and Registry Responses
> **Scope note:** Expose a coherent Health evidence envelope with optional kind-specific facts, only where data is supported. Outside this milestone: OS compatibility badge on Profile/Loop/Template unless meaningful and sourced.
> **Implementation notes:**
> - Prefer one shared evidence representation with per-kind providers/adapters, not eight diverging APIs or eight copies of security math.
> - Use the [M7A source inventory](m7a-health-evidence-inventory.md) for authoritative fields, allowed claims and missing-data boundaries. Expose existing evidence and record actual future checks; do not add new vulnerability scanners, formal deprecation infrastructure or retrospective certification to fill absent signals.
> - **Dated operator dependency:** the retained production key-set evidence expires `2026-12-07T22:31:48Z`. Reconfirm the served set and renew it before expiry even if M7B is not ready. This is signed key-set renewal under the existing Stage 1 custody procedure; it does not require rotating the root or attestation signing keys.
> - **Dependencies:** M7A; Stage 1 final release artifact model.
> - **Decisions:** D12, D17, D19. **Acceptance:** S2-AC-10.

**Implementation checklist**

- [x] Implement universal signal aggregation in Registry with version scope.
- [x] Operator (Zack): renew and deploy the production root-signed key set before the recorded `2026-12-07T22:31:48Z` expiry, following Stage 1 M14C's existing custody/renewal procedure. Retain historical attestation verification keys; record the served replacement's validity period, root/origin verification and a strict attestation-install smoke check. Do not wait for M7B completion to meet this deadline.
- [x] Reconcile APDS identity/origin with the selected manifest; keep declaration, inferred compatibility and actual validation levels/results distinct, including incomplete or unsupported evidence.
- [x] Separate signature/attestation presence from verification results; reuse Stage 1 verifiers for any verified claim and include its observer, named check and subject/trust context, otherwise report not evaluated/unknown. Distinguish Registry-reported checks from actual local verification; local verification instructions are not completed results.
- [x] Use full authoritative legacy artifact digests and the selected release's publication date; never substitute display hashes or the latest release's date.
- [x] Expose existing per-artifact scan start/finish timestamps and retain progress, result and target coverage separately; a completed clean release summary requires every expected artifact to be covered and complete.
- [x] Record actual evaluation timestamps for future Registry APDS validations; keep older untimed results unknown, retain existing scan dates where available, and distinguish evaluation/verification, retrieval and publication times. Do not fabricate timestamp backfills or rewrite historical artifacts/reports.
- [x] Preserve unknown/unavailable for missing deprecation, vulnerability/SBOM, scanner-version or report-link evidence; never infer a positive result from absent data, optional columns or an old publication date.
- [x] Make cache behavior preserve concrete selected-version identity and source/check timestamps; a fresh HTTP retrieval must not imply fresh validation, scan or cryptographic verification.
- [x] Add Tool target, runtime, dependency portability evidence only from real Stage 1 outputs.
- [x] Add Agent graph/Runner support evidence without pretending server knows local readiness.
- [x] Add Skill declared Tool/reference/script facts with no auto-execute claim.
- [x] Add Knowledge mode/corpus/index evidence where metadata/hash is trustworthy.
- [x] Add Memory spaces/record type/operation/trigger facts without backend-execution claim.
- [x] Add Profile guidance/hints and Loop graph validity as appropriate advisory facts.
- [x] Add Template scaffold stack/execution surface compatibility only when declared.
- [x] Support `not applicable` and absent evidence explicitly, not green success defaults.
- [x] Prevent leakage of private dependency metadata through public Health aggregation.
- [x] Test one recent and one legacy release for every kind.
- [x] Test forged report/status fields cannot override authoritative source.
- [x] Test version switching changes release Health but not identity-level star state.
- [x] Test existing scan dates, older APDS reports without dates, newly timed validations, partial/running scan coverage and cached evidence; verify honest unknown states and unchanged historical evidence/artifact bytes.
- [x] Test that missing observer/trust context cannot yield verified status and that Registry-reported verification cannot be presented as a completed local check.
- [x] Add a clock-controlled expired-key-set Health fixture, including the expiry boundary and a previously cached verified result: current attestation verification degrades to unknown/not evaluated with an expired-trust reason, never fresh verified or an invalid-package verdict. Confirm renewed trusted material permits a new attributed verification result, unrelated evidence is unchanged, and existing strict CLI verification remains fail-closed.
- [x] Record D12/D17 representation decision and review evidence language.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Propose **universal per-version evidence envelope** plus **kind-specific extensions/adapters**; define status vocabulary verified/passing, failed, unavailable/unknown, incomplete, advisory, not-applicable. Avoid implying all kinds have Tool-style OS support.
- Build or extend Registry DTO(s)/server aggregation using existing services. Avoid inventing per-kind database tables or duplicating Stage 1 integrity computation without justification. Handle old releases, incomplete evidence and offline/failed retrieval safely.
- Test representative release of **each of eight kinds** (including Template): universal signal applicability, kind extensions, nonexistent data, ambiguous verification, adversarial forged signals, version switch, public/private visibility, no false safety claims.
- Record D12/D17/D19 selected shape and Claude review of evidence/wording before UI badges ship.

**Builder evidence — 2026-11-22:** [M7B implementation, D12/D17/D19 decisions and verification](m7b-verification.md). Added the shared selected-version Health endpoint, attributed Registry checks, per-kind facts, safe dependency projections and future APDS evaluation timestamps; existing Security transport and immutable artifacts are preserved. Final local Registry suite: 1,200 passed plus 350 subtests, 11 documented environment-dependent skips; Rust provenance: 6 passed, 1 existing opt-in proof test ignored. Python format/static hooks, docs checks and APDS bundle parity pass. User confirmed independent Claude review passed with no findings on 2026-11-22. User confirmed hosted CI passed on 2026-11-22. The operator signed a renewed public key set expiring `2027-02-20T19:41:17Z`; its signature/inventory were verified locally against the pinned production root. User confirmed configuration-only deployment with no new code pushed. A read-only public GET independently verified the exact served renewal against the pinned root, with [retained evidence](m7b-keyset-renewal.json); the user subsequently supplied a successful strict signature/attestation install result, completing the renewal task. **M7B is complete.** Implementation tests used isolated fixtures; no UI work or key rotation occurred. M7B code deployment remains a release-band action.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 8A: Publish the Versioned APDS Website Reference
> **Scope note:** Give developers a stable explanation and exact authoritative source for APDS 1.0.0, linked from package pages. Outside this milestone: user-supplied runtime schema fetching and confusing it with a general category landing page.
> **Implementation notes:**
> - Preferred route `/standards/agentpm/1.0.0`; immutable schema and semantics are bundled/build-pinned. Deep links must lead to the exact version.
> - **Dependencies:** M1B/C frozen contract; Stage 1 M7 technical SEO foundation when available. **Global shell:** this route is built before M8B.1 establishes the site-wide shell — either sequence it after M8B.1, or record explicitly that it ships on the current shell and schedule its migration in M8B.1's adoption order. Do not hand-roll a one-off layout for it.
> - **Decisions:** D07. **Acceptance:** S2-AC-12, S2-AC-17.

**Implementation checklist**

- [x] Choose trusted version catalog representation and deployment integration.
- [x] Publish human-readable standard overview for `agentpm / 1.0.0`.
- [x] Present the short README entry point and readable section/rule navigation before deep technical references; render the frozen normative text faithfully without creating a conflicting or more verbose second authority.
- [x] Link to exact JSON Schema (canonical `$id`) and normative `semantics.md`.
- [x] Link to fixture/conformance instructions and authoritative GitHub source.
- [x] Make raw manifest `View agent.json` links separately point to selected artifact version.
- [x] Make APDS declaration distinct from verification status in UI label.
- [x] Use inferred legacy label where appropriate, not verified conformance.
- [x] Test unknown standard version route yields honest not-supported response.
- [x] Ensure no untrusted package URL is fetched for standards content.
- [x] Coordinate canonical/robots/sitemap decisions with Stage 1 SEO.
- [x] Test stable links, keyboard navigation, accessible code/link typography.
- [x] Record D07 trusted-source/build-versus-runtime choice.

**Builder evidence — 2026-11-25:** [M8A implementation and D07 verification](m8a-verification.md). The web deployment bundles the published README, semantics and schema, checks their frozen hashes before every build, renders the reference at `/standards/agentpm/1.0.0`, and adds separate selected-version manifest/APDS links across all eight kinds. Security and Health share one APDS identity/report validator and safe projection; the web displays only the new additive `apds_evidence` field, never raw JSONB, separately from declarations and legacy inference. Review regressions cover contradictory reports, older/cached API responses without the projection, and sparse/extended projected level maps without a fixed web-side level set. The route deliberately uses the current global shell and existing Panel/prose primitives; its adoption into the new shell is assigned to M8B.1 below. Feature-local MDX explains the links and evidence boundaries. User confirmed independent Claude review is complete with no new findings on **2026-11-25**. User confirmed all hosted CI passed on **2026-11-25**. The [local browser/API runbook](manual-tests/WEB_M8A_MANUAL_TESTS.md) reuses existing M4A/M5A releases and the private `zack-internal` namespace. The user supplied the passing manual audit on **2026-11-25**: 11 fixtures, 60 local GETs, seven browser observations, operator-reported authorized private HTTP 200 and saved anonymous web/API HTTP 404s. Saved evidence and implementation/input pins in `web-m8a-test/20261125T215934Z-35556/` were independently rechecked. **M8A is complete.** Production deployment remains a Release Band 3 action. Broader S2-AC-17 category/pricing/layout work remains with its assigned later milestones.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Add versioned standard reference route, prefer `/standards/agentpm/1.0.0`: human-readable intro, normative `semantics.md` and schema links, stable canonical source and version, supporting fixture docs. Use **trusted pinned** content; no arbitrary standard URL fetch from authors or moving `main` for immutable normative bytes.
- Expose separate links/components for declared standard vs conformance evidence, actual version-specific raw `agent.json`, and verified/legacy inference states. Ensure links work with real current detail routes and new/old releases.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 8B: Create Reusable Component, Composition and Package Card UI Primitives
> **Scope note:** Build shared website building blocks for real Agent Package composition, kind labels, standard status and Package Health without rebranding the site. Outside this milestone: Do not copy mockup metrics, invented `apds` manifest fields or fake integrations.
> **Implementation notes:**
> - Reuse current AgentPM theme, gradients, elevation, rounded floating surfaces and kind icons. The first mockups teach hierarchy; second mockups demonstrate depth; production design tokens remain authoritative.
> - **Dependencies:** M7B Health, Stage 1 M6 shell, M8A standard references.
> - **Decisions:** D09. **Acceptance:** S2-AC-11, S2-AC-12, S2-AC-16.

**Implementation checklist**

- [x] Inventory existing design tokens, reusable cards and Stage 1 shared detail shell.
- [x] Document colors/elevation/typography to preserve in before/after reference captures.
- [x] Decide what the Agent Package Card must convey when it appears **unaccompanied** off-site — in a README, a social preview, a pasted link. That standalone case sets the content floor for the full-fidelity variant, including the homepage hero placement; it is not a hero-balance question. Record the decision, since M11B's embed investigation and M12A's hero both depend on it.
- [x] Build a compact Agent Package identity/summary card from real DTOs.
- [x] Build reusable kind icon and category label primitives for six Components/Template.
- [x] Build exact-version link and direct/transitive dependency chip primitives.
- [x] Build truth-state badges that distinguish declaration, verification, inference and unknown.
- [x] Build a graph-to-UI mapping for resolved Agent composition without relying on raw JSON on screen.
- [x] Build Loop phase/transition/capability model that handles branches and cycles.
- [x] Provide keyboard/screen-reader text fallback for large or interactive graphs.
- [x] Support empty deps, missing resolved context, private dependencies and unsupported Loop.
- [x] Test cards with long names, narrow viewport, theme support if existing site has it.
- [x] Keep presentation architecture flexible across detail, featured, Explore and OG usage.
- [x] Record D09 variant approach and why it fits existing React/Next patterns.

**Completion evidence — 2026-11-25:** [M8B verification](m8b-verification.md) and [D09 design/inventory](m8b-design-decision.md) record shared selected-release cards, exact UUID links, attributed evidence, nonlinear Loop/scoped binding views and the standalone install-command floor. The composition primitive has at most six direct-kind nodes, `+N` below-graph expansion, no absent-kind placeholders, no Loop `+N`, and inherited dependencies grouped by exact parent. All 421 web tests, typecheck, lint and isolated production build pass; 18 browser captures prove no overflow and fixed graph dimensions for one/64 Tools, collapsed/expanded, at 390/768/1440px. API docs checks pass (5 tests plus 173 subtests). Review correction: APDS-LOOP-002 phase and terminal reachability guards are implemented and independently mutation-tested. The composition walk also stops at convergence, with a deterministic maximum-size work-budget regression. Existing dark identity/tokens are preserved. No route adoption, global shell, OG/embed service or production changes are claimed. **User confirmed Claude review passed with no remaining findings on 2026-11-25. User confirmed all hosted CI passed. **M8B is complete.**** There is no separate live-site manual gate for this primitives-only milestone. Capture review is optional; live navigation, expansion, screen-reader and layout checks belong to M8B.1/M9/M10 as the primitives are adopted.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Audit current website tokens/layout components and Stage 1 detail shell/OG implementation; document which existing cards, icons, layered shadows, typography and gradients must be preserved. Shared primitives should make pages clearer, not flatten current look.
- Build reusable kind icon/label, version/tag/source, truth-state, concise composition-chip and responsive Agent Package identity/card primitives. Avoid coding mockup placeholder values into production.
- Implement a reusable graph-to-view model for direct/transitive resolved Components and Loop phase/scoped binding summaries, with honest missing/invalid/nonlinear cases and accessible text fallback. Prove readability in light/dark/mobile if current site supports both.
- Include links to standard/raw manifest, Health, and kind-specific detail surfaces in component design examples. Record D07/D09 implementation decisions and screenshot deviations from mockup with rationale.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 8B.1: Establish the Global Layout and Shell System
> **Current status (2026-11-26):** Zack approved [D21](m8b1-d21-adoption.md) before implementation. Subsequent owner amendments adopt viewport-wide landing/detail bands, integrated search with an Explore exception, terminal command styling and the full responsive footer. M8B.1 implementation includes all owner amendments (two-row mobile nav, restored type/spacing, white branding, full footer and shared viewport-wide bands) and local verification is complete; see [verification and token diff](m8b1-verification.md). The prose audit is 32 → 0 small-text paragraph sites. Zack confirmed independent Claude review is complete with no remaining findings on 2026-11-26. Zack confirmed all hosted CI passed on 2026-11-26. **M8B.1 is complete.** The deployed after-capture remains deferred to Release Band 3; local after captures are retained.
> **Scope note:** Build the site-wide shell and shared layout system the `-layered` mockups establish — header, page canvas, section-card primitive, kind tokens, grids, footer — **once**, so every page-level milestone adopts it instead of re-deriving it. Outside this milestone: redesigning any individual page's content, changing brand tokens/palette, writing final category copy, or adopting mockup data.
> **Implementation notes:**
> - **Why this is its own milestone.** The three `-layered` images are one site-wide redesign sharing a global shell, not three page comps. Several elements (header, search placement, page canvas, section card, kind tokens, footer) appear on every route, so the first page to adopt them commits the rest. Building the shell once here avoids two competing shells and a reconciliation pass later. See `spec.md` §9.1 for the element inventory.
> - **Already settled, excluded from D21:** per-kind color (the shipped `Badge.tsx` tone assignment) and the generated per-package identity gradient (`ToolBox.tsx`) are preserved as-is. The mockups depict different kind colors and replace the generated avatar with stock glyphs; both depictions are rejected by default rather than reviewed. A per-kind glyph set **may** still be introduced for genuine category contexts such as the Explore facet rail — see the identity-vs-category test in `spec.md` §9.1 — but never as a replacement for identity marks. The work here is centralizing what already exists, not choosing new values. See `spec.md` §9.1.
> - **The mockups are a guide, weighted toward layout — not a design to reproduce 1:1.** Their strongest contribution is structure, layout, hierarchy, component inventory and interaction model, but they also contain styling ideas worth taking selectively. Nothing is adopted by default simply because it appears in an image, and nothing is rejected by default either. **D21** resolves this per element before the build begins.
> - **The mockups are a light-theme redesign of an already-dark site; the theme is not up for adoption.** Production is dark today — `src/app/layout.tsx` renders `min-h-screen bg-slate-950 text-slate-100`, the header is `sticky top-0 z-40 backdrop-blur bg-slate-950/70 border-b border-slate-800`, and surfaces are translucent darks (`bg-slate-950/60`, `bg-slate-900/60`, `bg-slate-800/50`). The mockups depict floating **white** cards on a tinted light canvas. Adopt their *structure* — tinted canvas, elevated surfaces floating above it — expressed in the existing dark palette; never their light values. Operator-confirmed (2026-11-22): the current color scheme is kept. This also means the mockups' soft grey drop shadows are not the elevation mechanism here: on `slate-950` they barely read, and `backdrop-blur` plus border contrast is the dark-native equivalent. Treat any mockup treatment that depends on a light ground as `reject` without spending review time on it.
> - Always excluded regardless of the review: **every number, name, date, count and badge** (must come from real data). The production site is the default for brand identity; a mockup styling treatment is adopted only where the review deliberately chooses it.
> - **Copy is no longer uniformly excluded (amended 2026-11-25).** The bounded list of wording approved on the 2026-11-25 design references — landing hook, thesis heading, core-four Standard/Registry/Manager/Runner vocabulary, the three onboarding path labels and commands, Explore contextual filter copy and group-shortcut labels, and the Agent Package / Component / Template terminology — is an agreed positioning direction that M14A/M14B should not redo. Everything outside that list stays open to M14 as before. Approval covers wording only: factual, legal or behavioral inaccuracies are still corrected, and it does **not** extend to type size (see the prose floor).
> - **This is a change to an existing site, not a rewrite. The existing code is the baseline; the mocks are the reference.** The current references are the **four approved files in `assets/mocks/chatpgt-updates/`** — `01-landing-approved.html`, `02-explore-approved.html`, `03-agent-package-detail-approved.html`, `04-tool-detail-approved.html` — with every decision recorded in `AgentPM_Stage2_Web_Design_Decisions_Handoff.md` in that directory. The earlier mocks directly under `assets/mocks/` are **superseded and historical**; build from the approved four, not from those. The `-layered` PNGs are superseded for direction by both sets. The same D21 rules apply to the approved references: reference weighted toward structure, layout, hierarchy and interaction model, with styling adopted selectively rather than wholesale. What is **new** here is the direction of default: start from what `agentpm-web` already has and change it, rather than building to the mock and back-filling. Concretely, these are preserved unless D21 deliberately decides otherwise, with the existing value winning any unexplained difference: **shared components** (`Panel`, `Badge.tsx`, the `ToolBox.tsx` mark components, the MDX/prose renderers, existing layout wrappers), the **spacing and gap scale**, the **breakpoint set** and where each layout actually switches, **container max-widths**, and the established **Tailwind utility conventions**. `agentpm-web/CLAUDE.md` already treats changes that bypass the current utility/component approach as a review finding; this note is that rule applied to mock-derived work. Equally, a mock value is not forbidden simply for being new — reference it freely where D21 chose it, and say so.
> - **Type scale is the named exception to "existing wins": the direction is to enlarge, and shrinking back needs the argument.** Operator-confirmed (2026-11-22): the production site's text is harder to read than the mocks', and the mocks are comfortable throughout. The measured difference is **not** overall scale — the mocks actually use *more* small type than production (184 `text-[11px]` and 32 `text-[10px]` uses across the five files, where production floors at 12px). The difference is **what each size is allowed to carry**. In `agentpm-web/src`, `<p>` elements break down as **42 at `text-xs` (12px), 37 at `text-sm` (14px), and only 4 at `text-base` or larger** — so more production paragraphs are set at 12px than at 14px, and 12px is doing real prose work (helper text, release descriptions, explanations under fields). The mocks never set a paragraph below 13px, sit mostly at 14–15px, and reserve ≤11px strictly for micro-labels that are scanned rather than read (uppercase eyebrows, kind chips, version strings, counts). Adopt that discipline as the rule: **nothing that carries a sentence goes below 13px; 10–11px is for labels only; monospace/code blocks are exempt.** The test is mechanical rather than a matter of taste: an element with **five or more words and terminal punctuation** is prose and takes the floor; a shorter fragment without terminal punctuation is a label and may go smaller; a `<pre>`/`<code>` block is exempt at any size, because code is scanned by shape, not read as prose. Applied to the 2026-11-25 design references this classifies 20 small-type elements as 15 prose (raise), 3 labels (leave) and 1 code block (exempt) — the code exemption was the clause missing from the original rule, and its absence is what made that audit look worse than it was. This is a readability floor, not a styling preference, so it is the default rather than something to be argued for — the preceding note's "existing value wins" does not apply to type size. Weight and leading still go through D21 normally.
> - **The HTML mocks' scaffolding is not an implementation target — this applies to the approved four as much as to the superseded set.** Every file in both sets is standalone so it can be pasted into another model, and all four approved files carry the same scaffolding (verified 2026-11-25: CDN Tailwind in all four, one inline `<style>` block each, 23–57 `href="#"` stubs each, a hardcoded `© 2026`, and 2–3 inline `<script>` blocks). None of that reaches the codebase: no CDN `<script src="cdn.tailwindcss.com">`, no per-file inline `<style>` redefining `.surface` / `.surface-sunken` / `.hero-band` / `.edge`, no hand-ported `hashString` → `mulberry32` → `gradientFromSeed` or vanilla identity-mark shapes, no hardcoded year, no `href="#"` stubs. **Distinguish scaffolding from behavior:** the approved detail pages also carry scroll listeners, `IntersectionObserver` and `aria-expanded` toggles — those *behaviors* are approved design intent (see M9A and `spec.md` §10/§12) and must be rebuilt with React state, the router and proper ARIA. Dropping the behavior because its mock implementation was scaffolding is the error to avoid. The mark shapes in particular are ports **of** `ToolBox.tsx` and were verified byte-identical to it — import the real components rather than reimplementing them, and compute the footer year. Treat these as mock plumbing; the design intent sits in the markup structure, not in the inline CSS or scripts.
> - Two structural (not cosmetic) decisions to make deliberately here: global search moves **into the header** on every route, and Explore uses a persistent left facet rail. Both should come from one shared layout system.
> - **Detail-route geometry is kind-dependent, not a fixed asymmetric two-column grid** (superseded 2026-11-25). The earlier rule — identity left / get-started panel right, then Composition left / Execution right — is replaced on both halves. Header: a wide **unboxed** package header, identity and metadata left, a quiet **At a Glance** right, **full-width Get Started below**; the two tall side-by-side cards were rejected as uneven and box-heavy. At a Glance carries only facts real for the selected version — **never force exactly three**, invent zeros, or render blank placeholders; one or two meaningful facts is a valid result. Body: geometry follows content density per kind — Agent Composition stacks **above** Execution Architecture on desktop as well as mobile, while a Tool's Interface and Runtime sit side by side and deeply nested JSON Schemas may need full width. The shared primitives must permit both.
> - Progressive adoption is expected — routes can migrate one at a time. What is not acceptable is a second header/footer/canvas implementation living alongside the first.
> - **Dependencies:** M8B card primitives; Stage 1 M6 shared detail shell and Stage 1 M7 SEO/SSR structure (the shell must not break server-rendered metadata or canonical behavior).
> - **Consumed by:** M8A, M9A, M9B, M10A, M10B, M12A, M12B, M12C, M13A, M13B, M14A, M14B, M14C. Those milestones adopt this shell; they do not fork it.
> - **Decisions:** **D21** (primary — the adoption review gates this milestone), D08, D09, D12, D17. **Acceptance:** S2-AC-11, S2-AC-13, S2-AC-13a, S2-AC-14, S2-AC-17.

**Review corrections — 2026-11-26:** APDS anchors use responsive pre-hydration header-height defaults (117px below lg, 67px from lg) and measured heights afterward; native/hydrated hard-load and in-page rule-link placement are checked at 1440/1024/1023/768/390/320. Header search permits empty-category browsing again, removes the redundant cursor deletion and explicitly reports default-sort/type-filter telemetry for nonempty queries. Local suite: 448 tests; see [verification](m8b1-verification.md#review-corrections-2026-11-26). M9 combined offsets remain deferred.

**Implementation checklist**

- [x] **Run the D21 design adoption review first, before building anything.** Walk the **four approved 2026-11-25 design references** (`assets/mocks/chatpgt-updates/01-landing-approved.html`, `02-explore-approved.html`, `03-agent-package-detail-approved.html`, `04-tool-detail-approved.html`, with decisions in `AgentPM_Stage2_Web_Design_Decisions_Handoff.md`) element by element, treating the three `-layered` PNGs as **historical only** — they are a light-theme redesign of an already-dark site and several of their elements are explicitly rejected above. Walk the mockups element by element and classify each as **adopt** (take as shown), **adapt** (take the idea, express it in current tokens) or **reject** (keep today's treatment), with a one-line reason each. Cover the global layout elements **and** the genuinely open styling treatments: surface elevation/shadow depth, corner radii, background gradient/tint, card border and divider weight, spacing rhythm and density, badge/pill *shape*, the monospace command-block look, and type scale/weight contrast. **Excluded from the review** (already settled, preserved as-is): per-kind color, the generated per-package identity gradient, copy, and every displayed value. The mockups are a guide weighted toward layout — selective styling adoption is expected, wholesale adoption is not.
- [x] Put the classification in front of Zack and **get sign-off before implementation starts**. The signed list — not the images — is what the build follows and what review checks against. Record it where the milestone evidence lives.
- [x] Flag anything where the mockup treatment is clearly better than the current site so it is a conscious choice rather than an omission; equally, flag anything in the mockups that would fight the existing brand.
- [x] Capture before/after reference screenshots of the current production site at desktop, tablet and narrow widths, so layout change is reviewable against reality rather than against the mockups. **Production before and local after are retained at 1440/768/390; [deployed after captures](assets/release-band3/production-after/report.json) were completed during Release Band 3 on 2026-11-29 UTC.** Production APDS currently returns 404; a retained local SSR before is qualified in verification.
- [x] Inventory the current global shell: header, nav, search placement, footer, page container widths, background treatment, and every route that renders them.
- [x] **Include the existing primitives in that inventory, and make the D21 sheet say which ones each element reuses.** Before classifying anything, list what is already available to reuse — shared components, the spacing/gap scale, the breakpoint set, container widths, the Tailwind utility conventions — so D21 is a decision about *changing* known values rather than a fresh style selection. Then, for every element classified `adopt` or `adapt`, name the existing component or token it builds on, or state plainly that none fits and why a new one is justified. The cheap failure here is silent divergence: a mock's gap, radius or breakpoint landing in the code simply because it was in the file, with nobody having decided to change the existing one. Reviewing the build as a **diff against today's site** rather than as a match to the mocks is what catches it.
- [x] **Apply the prose type floor and prove it by audit, not by eye.** Raise every element that carries a sentence to at least 13px, keeping 10–11px for scan-only micro-labels (uppercase eyebrows, kind chips, version strings, counts). The concrete starting list is the **42 `<p className="...text-xs...">` occurrences in `agentpm-web/src`** — each is either prose that must move up, or a label that should not have been a paragraph. Both outcomes are fine; what is not fine is leaving it at 12px by default. Audit with a grep for `text-xs` and `text-[1[012]px]` on paragraph, `<dd>`, list-item and description elements, and record the count before and after so the change is reviewable as a number rather than a screenshot impression. Watch for the inverse error too: do not globally bump `text-xs`, because the shipped chips, `<dt>` labels and mono hashes legitimately use it and enlarging those flattens the hierarchy that makes the mocks readable.
- [x] Build the global header as one component with **anonymous** (Sign in / Sign up) and **authenticated** (notifications, avatar menu) variants. **D21-03 approved adaptation:** retain the accessible profile link; do not add unsupported notification/menu features. **Keep the shipped full-bleed sticky treatment** (`sticky top-0 z-40 backdrop-blur bg-slate-950/70 border-b border-slate-800`); the mockups' floating rounded bar inset from the viewport edge is **rejected**. Operator-confirmed (2026-11-22). The blur is functional, not decorative: content passing under a translucent blurred bar is how elevation reads on a dark ground, and an inset floating bar gives up the full-bleed blur edge that makes the effect legible. Consolidating the two variants into one component is the work here; the treatment does not change.
- [x] Move global search into the header across all routes, including the ⌘K affordance, and confirm it does not regress Stage 1's search behavior, query URLs or cursor state. **Owner amendment:** Explore keeps only its dedicated page field; shortcuts target that field. The header has no Explore link and its inset selector is widened.
- [x] Build the page canvas: tinted/gradient background with elevated card surfaces floating above it, centered max-width column, consistent outer margin. **Use the shipped dark palette** — `bg-slate-950` canvas with translucent `slate-900/60`-class surfaces — not the mockups' white-on-light values. The adopted idea is the canvas/surface separation, not its lightness.
- [x] Adopt a **subtle hero-band background texture/gradient** on the landing page (the mockups' treatment is the starting point, not the required artwork). Operator-confirmed (2026-11-22) as worth keeping: on a dark ground this is how layering and depth register without drop shadows. **Scope it to the hero band only** — run full-page, it competes with the card surfaces for the same depth signal and flattens the hierarchy it is meant to create. Respect `prefers-reduced-motion` if any movement is involved, and confirm it does not reduce text contrast below the shell's accessibility baseline.
- [x] Build the **section card** primitive — icon chip, title, one-line subtitle, optional right-aligned action link — as **one** available container, **not** the default for every major section. Superseded 2026-11-25: the approved landing page is mostly open sections with restrained dividers and a single thesis card, and detail pages use panels only where they hold genuinely structured technical content. Do not nest a card inside a card for visual consistency alone. Where a section does not need a container, it does not get one.
- [x] **Decide section-card density and weight tiers as part of D21, before the primitive ships.** The landing mockup stacks four full-width section cards with identical icon-chip + title + subtitle treatment; by the third the pattern reads as a template rather than a hierarchy, so nothing leads. Define at least one lighter-weight variant (or an explicit rule for when a section is *not* a card) so one section can carry the page's thesis while the rest support it. The primitive is good and over-applied in the mockups; because every page milestone consumes it, uniform application becomes site-wide once built. Related narrow-width risk to resolve here: the detail mockup nests cards three deep in Execution architecture (section card → phase card → capability chips).
- [x] Centralize the **existing** kind token system into one source of truth consumed by nav filters, facet lists, cards, composition nodes and capability chips. This is consolidation, not invention: the shipped assignment is **Agent → amber, Tool → indigo, Skill → rose, Knowledge → fuchsia, Memory → teal, Profile → cyan, Loop → lime, Template → emerald** (`sky` is reserved for the cross-cutting `Signed` badge), currently hardcoded across eight card components. Preserve those values exactly — the mockups assign different hues to the same kinds and adopting them would break recognition for existing users.
- [x] Preserve the **generated per-package identity gradient** (`components/ui/ToolBox.tsx`: deterministic FNV-1a → mulberry32 → two HSL stops, seeded by package identity, used in 17 places). The mockups replace it with generic per-kind glyph chips and a stock avatar; that is a downgrade and is rejected. Every package keeps a unique, stable avatar with no authored artwork.
- [x] Apply the identity-vs-category test when choosing which mark a surface uses: **does this stand for a specific package, or for a category of packages?** Specific package → generated identity gradient. Kind as a category/filter/legend → a per-kind glyph is reasonable and often better at small sizes. Indicative (not locked): Agent Package Card, Explore result cards, detail identity block and composition-chart nodes are identity contexts; the Explore facet rail and kind filters/legends are category contexts. Resolve edge cases with the test rather than an exhaustive surface list.
- [x] Keep the two systems complementary in identity contexts: the generated avatar carries *which package*, while the kind tone and label carry *what kind*. Never convey kind by replacing the avatar — that is the specific mistake the mockups make, and it conveys kind twice while losing identity entirely.
- [x] If a per-kind glyph set is needed for category contexts, scope it as a **small deliberate addition** for those surfaces only. It must not leak into identity surfaces or become a second avatar system. The mockups' glyphs may inform it, subject to D21.
- [x] Confirm the tone styling carries into the planned dark theme without rework — the shipped pattern (`bg-{c}-500/15 text-{c}-300 border-{c}-700/50`) is already dark-native.
- [x] Build the shared grid primitives: Explore's persistent left facet rail, and the detail route's **wide unboxed header** (identity left, quiet At a Glance right, full-width Get Started below). The previously specified fixed asymmetric two-column detail grid is **superseded 2026-11-25** — the two tall side-by-side cards were rejected as uneven and box-heavy, and body geometry now follows content density per kind: Agent Composition stacks **above** Execution Architecture on desktop as well as mobile, while a Tool's Interface and Runtime sit side by side. Build primitives that permit both; do not hard-code one geometry for all kinds.
- [x] Build the global footer with its full and compact variants. **Owner amendment:** full is the active global default; stacked brand/legal content is centered above a centered horizontal Product/Develop/Project row, with one SDKs link.
- [x] Build the kicker + headline + supporting-paragraph pattern used by landing and Explore.
- [x] Confirm every primitive matches the **signed D21 list**: production tokens everywhere except the styling treatments deliberately marked adopt/adapt, and nothing adopted that the list does not name. Produce a token-by-token diff annotated against that list.
- [x] Verify responsive behavior for every primitive at narrow widths, including header nav collapse, facet rail behavior and card reflow. **Owner amendment:** mobile navigation stays visible in its original top row; no Menu disclosure. Search is a separate lower row with a slate-700 divider; typography/spacing and white branding are restored. At exceptionally narrow widths, links scroll within their own area while account controls remain visible.
- [x] Verify keyboard navigation, focus order, visible focus states, ARIA labelling on icon-only controls, and reduced-motion handling in the shell.
- [x] Confirm SSR/metadata, canonical links and crawlability from Stage 1 M7 still work under the new shell on every migrated route.
- [x] Record the adoption order for the remaining routes and which milestone migrates each, so partial rollout is deliberate and tracked. **M8A handoff (2026-11-25):** `/standards/agentpm/1.0.0` is delivered on the current shared shell; migrate it in M8B.1 as the first content-route adoption after the shared shell/Panel primitives are ready, before the M9/M10 package-page migrations. Preserve the immutable rendered text, rule anchors, canonical URL and source-link targets.

**Binding requirements** — authoritative constraints from `spec.md` §9 and §9.1 for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Per-kind color and the generated per-package identity gradient are **settled and preserved**, not D21 inputs. The shipped assignment and the `ToolBox` generator survive the redesign unchanged; the mockups' conflicting kind hues and stock avatars are rejected.
- The `-layered` mockups are a **guide weighted toward layout**, not a design to reproduce 1:1. Their structure, layout, hierarchy, component inventory and interaction model are the strongest signal; styling may be adopted **selectively** where the signed D21 review chooses it, and never by default. Copy and every displayed number, name, date, count and badge are always excluded — §12–§15 and M14A/M14B settle copy, and values come from real data. The production site is the default for brand identity.
- Exactly one implementation of each global element may exist: header, page canvas, section card, kind tokens, grid primitives, footer. A second competing shell is a regression even if each looks correct in isolation.
- Progressive route-by-route adoption is acceptable and expected. Any route shipping before its migration must be named explicitly in milestone evidence with its migration scheduled, not left undeclared.
- The shell must not regress Stage 1's work: search behavior and query URL/cursor state, SSR metadata, canonical/robots handling, private-result visibility, or the shared detail shell.
- Accessibility and responsive behavior are part of this milestone, not a later polish pass — the shell is what every route inherits.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The D21 adoption review is signed off, the global shell and layout primitives exist as single implementations matching that signed list, responsive/accessibility behavior is verified, Stage 1 search/SEO behavior is intact, and the route adoption order is recorded.

## Milestone 9A: Replace Agent Overview JSON-first Layout with Composition
> **Scope note:** Make the selected Agent Package version understandable as a whole system before visitors need to inspect raw manifest JSON. Outside this milestone: loss of Bindings, Examples, Readme, Security or actual manifest link.
> **Implementation notes:**
> - The diagram is a representation of real authored/resolved relationships. Direct dependencies are not equivalent to Skill-inherited Tools; each link must resolve to an exact version where known.
> - **Dependencies:** M5B resolved graph, M8B shared components, Stage 1 M6 shared shell. **M8B.1 global shell and layout system — adopt it, do not fork it.** This milestone consumes the shared header, page canvas, section card, kind tokens, grid primitives and footer; it must not create a second implementation of any of them. The `-layered` mockups govern structure/layout only (see `spec.md` §9.1); production tokens and §12–§15 copy still win.
> - **Decisions:** D09. **Acceptance:** S2-AC-11.

**Builder status (2026-11-26):** Implemented and locally verified; see [D09 decisions](m9a-design-decision.md) and [verification](m9a-verification.md). Uses the approved `chatpgt-updates` Agent mock and handoff. The owner-authorized shared refresh-flash correction is included. Owner visual review is complete, confirmed 2026-11-26. User confirmed independent Claude review passed with no other findings on 2026-11-26. User confirmed all hosted CI passed on 2026-11-26; **M9A is complete**; M9B’s remaining work and the owner-authorized command exception are explicit below.

**Review correction:** The M8B.1 prose-floor failure is fixed without weakening its guard. Fresh full web verification passes: 485 tests in 76 files, typecheck and lint (six existing warnings). The main [summary](assets/m9a/summary.json) and source pins now describe this corrected tree; older snapshots are explicitly historical. User confirmed Claude re-review passed with no other findings on 2026-11-26; all hosted CI passed, as confirmed by the user on 2026-11-26.

**Implementation checklist**

- [x] **Build the two independently staged sticky surfaces.** A compact package identity strip (mark, breadcrumbs, name, version selector) docks under the global nav as soon as the full name/version row scrolls out of view; the tab bar docks **later and separately**, only once it reaches the bottom of that strip. Each reverses independently on scroll back. **There must be no scroll position where the package name and version are unavailable** — that gap is the defect this staging exists to prevent. Clicking the compact identity returns to the full header. Account for the taller mobile global header, keep the strip short on mobile, let tabs scroll horizontally, and do not build a second global header. The approved mocks demonstrate this with vanilla scroll listeners; **rebuild with React state and the router** — the behavior is required, the mock's implementation is not.
- [x] **Make every in-page anchor clear both sticky surfaces.** Phase links, Readme headings, Health and Bindings jumps must land below the docked identity strip *and* the docked tab bar, which needs real `scroll-margin-top` accounting for both plus correct keyboard focus placement, not only visual scroll position.
- [x] **Preserve the cross-links between related regions — they are part of the explanation, not decoration.** The approved Agent page carries 14. Specifically: Execution Architecture outcome destinations link to their phase cards so the transition graph is navigable; each Bindings phase row offers **View execution phase →** into the matching Overview phase and **View binding JSON ↓** into the selected version's source; the Overview Evidence summary links out to **Health & Security →**. Keep `→` for forward transitions and `↶` for backtracks, and **remove the `↗`**, which reads as an external link. Checked 2026-11-25: the glyph appears **6 times, all in the Agent mock's Composition panel** on Component package names (`issue-triage-playbook ↗`, `summarize-text ↗`, `devwork-maintainer-guide ↗`, `devwork-maintainer-state ↗`, `devwork-maintainer-style ↗`, `devwork-triage-loop ↗`) — **not** on Execution transitions, where the handoff's §6 wording places it. Those links go to each Component's own detail page, so they are internal navigation and the outward arrow actively misleads. Removal is safe: the glyph appears **zero times in shipped `agentpm-web`**, which marks genuine external links with `target="_blank"` and no arrow convention, so nothing existing is broken and no competing convention has to be preserved.
- [x] **Render Composition as one node per Component kind with a `+N` overflow, not one node per package.** The approved Agent reference cannot demonstrate this — `@zack/devwork-copilot` holds exactly one package of each kind, so it renders **zero** `+N` badges and shows only the sparsest density. `assets/mocks/composition-density.html` is the one file in the superseded set that remains **current**, showing three real densities; the rules are also written into `spec.md` §10 so they do not depend on it. Key invariants: six nodes maximum whatever the package contains, so a 30-Tool package renders at the same size as a 1-Tool one; absent kinds disappear entirely rather than rendering ghosted or zeroed; the Loop never carries a `+N` because it is a single manifest binding, not an array; inherited dependencies group under the parent that pulled them in; and expanding reveals exact identities, versions and links without changing the graph's shape. Settle the open questions here rather than at build time — visible-package selection (manifest order vs alphabetical), a cap inside very large expansions (`+7` is readable, `+40` is not), whether the count pill reads as expandable, and whether deep links must open a package pre-expanded. **Owner clarification, 2026-11-26:** Expansion belongs inside the kind card as in `composition-density.html`, never in a detached section below. Collapsed shape stays bounded; expanded contents use a capped internal scroll pane and Show all. Inherited Tools remain in independent per-Skill groups, with the exact Skill name/version in Skill rose/red and the component count retained.
- [x] **Stack Composition above Execution Architecture on desktop as well as mobile.** The earlier two-column pairing left dead space under Composition for longer Loops, and the stack teaches the right order: what this Agent is made of, then how that system can operate. Composition gets full width; Execution's phase cards keep a comfortable reading measure rather than stretching across the page.
- [x] **Render Execution Architecture as a transition graph, not a numbered sequence.** The real `devwork-triage-loop` has 3 phases and **7 authored outcome transitions**, including backward transitions and `$end`/`$handoff` terminals — all verified against the live manifest. Preserve authored phase objectives, outcome IDs and destination links; `access.tools: false` on `resolve-or-handoff` must be visible rather than showing Tools as usable. Never imply declaration order is execution order. Handle one-phase, branched, cyclic, Loop-free and long-Loop states.
- [x] Define new Overview reading order: identity/purpose/actions, composition, execution, compact Evidence, Source. **Owner correction, 2026-11-26:** Examples stay on their own tab; standard and manifest links belong in Source, with the header standard badge linking to the same supported reference. No separate Package definition panel or latest-stable header line.
- [x] Show exact kind/name/version for each direct declared Component.
- [x] Show transitive Skill-declared Tools with inherited relationship and source Skill.
- [x] Link to real Component detail routes for selected versions.
- [x] Distinguish authored direct reference from resolution result when unavailable.
- [x] Provide no-dependencies state that says valid Agent Package, not invalid/broken.
- [x] Support graph fan-out, multiple Skills and repeated dependencies without double-counting.
- [x] Handle packages with private dependencies using appropriate authorization/limited state.
- [x] Keep actual `agent.json` accessible as a full source view.
- [x] Maintain all existing tab links and author-owned README rendering.
- [x] **Fix the live phase-ordering bug on the Bindings tab.** `/agents/<id>/<version>/bindings` currently lists phase bindings **alphabetically** — observed 2026-11-22 on `@zack/devwork-copilot@0.1.10` as `draft-comment`, `inspect-issue`, `resolve-or-handoff`. That is not execution order, and `inspect-issue` is the Loop's `entry_phase`, so a reader scanning the page infers the wrong sequence. Order phases by the resolved Loop's actual traversal from `entry_phase`, and fall back to authored `loop.phases` array order when a Loop is absent or unresolved. Never sort phase identifiers as strings. This is a correctness fix to existing output, independent of any layout change.
- [x] **Make Overview and the Bindings tab a summary/reference pair rather than duplicates.** Overview's execution panel shows bindings *joined to* phase order and the Loop's `access` flags, progressively disclosed — it answers "what can this reach, and when". The Bindings tab remains the complete flat reference: every binding in one scannable, deep-linkable view, including anything Overview does not surface. Retaining the tab is required (`spec.md` §"Specific page/regression map": removing these panels "is a regression even if the shared shell looks cleaner"), so the two surfaces must be deliberately differentiated instead of one quietly duplicating the other. Same summary-vs-detail split as Health summary on Overview versus the Health & Security tab.
- [x] **Place `consumer_context` and `bindings.mcp` by what they mean, not by where they sit in the manifest.** `consumer_context` is a file the consuming project supplies and is explicitly "not a privilege grant" (`spec.md`); surface it with the run/install actions as something the visitor must provide, never among bound Components. `bindings.mcp` describes Tools the Agent exposes outward, so it belongs with execution/integration facts. Both still appear in full on the Bindings tab. State the empty case explicitly — "no MCP surfaces declared" — rather than hiding the row, consistent with how absent evidence is handled elsewhere.
- [x] Build accessible text/table fallback for composition graph.
- [x] Test long names, mobile overflow, unknown component, legacy version, and selection changes.
- [x] Capture screenshots and ask Claude to inspect accuracy versus manifest/lock. **User confirmed Claude review passed with no other findings on 2026-11-26.**

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Restructure Agent Overview information hierarchy: purpose/publisher/version, direct/transitive Component graph, phase/Loop architecture, compact Health summary and Source (APDS reference plus complete `agent.json`); Examples remain on their own tab per the owner correction above. Retain existing Bindings/Examples/Readme/Security tabs.
- Render exact versioned links for direct Tools/Skills/Knowledge/Memory/Profiles/Loop and transitive Skill-inherited Tools; distinguish authored declarations vs resolved references where needed. Never rely only on name in multi-version graph.
- Test minimal no-Tools/no-Loop Agent; complex multi-Component Agent; missing/unresolved dependency; legacy package; private Component access; nonlinear Loop; out-of-date/unsupported standard; long names/mobile/keyboard.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 9B: Show Actual Loop Architecture, Standard, Health and Run Actions
> **Explicit M9A handoff — updated by owner request, 2026-11-26:** The basic copyable Runner commands were pulled forward into M9A: `agentpm harness @owner/name@version` for an inspectable Loop and a clearly labeled `--json` preflight otherwise. Syntax was verified against current CLI help/source; no Run was executed. The numbered 02 column keeps short configured-Runner copy and the conditional consumer-context note. M9B must complete minimum CLI/update guidance, model/provider/workspace onboarding, richer SDK/actions and the dedicated Examples tab; verify the existing command gates rather than reimplementing or treating them as pending. Full Health & Security remains M10B.
> **Scope note:** Expose how a compatible Agent Package is structured for execution and how to use it, while separating APDS conformance from Harness availability. Outside this milestone: fake linear phase flow and hidden model/credential prerequisites.
> **Implementation notes:**
> - The primary detail page should teach installed/runnable distinctions. Exact command syntax must be checked in the current CLI and SDK.
> - **Dependencies:** M6A/B Harness compatibility, M7B Health, M8A standard reference, M9A composition. **M8B.1 global shell and layout system — adopt it, do not fork it.** This milestone consumes the shared header, page canvas, section card, kind tokens, grid primitives and footer; it must not create a second implementation of any of them. The `-layered` mockups govern structure/layout only (see `spec.md` §9.1); production tokens and §12–§15 copy still win.
> - **Decisions:** D09. **Acceptance:** S2-AC-11, S2-AC-12.

**Builder status (2026-11-27):** Implemented and locally verified; see [D09 action decisions](m9b-design-decision.md) and [verification](m9b-verification.md). M9A architecture/source/evidence is retained and regression-tested. New work completes CLI/setup guidance, exact SDK snippets and actionable authored Examples on their dedicated tab. **500 web tests**, typecheck, lint, production build, docs checks, 13 real CLI/SDK probes and isolated responsive/keyboard/copy checks pass. User confirmed Claude review passed with no findings and owner visual acceptance on 2026-11-27. User confirmed all hosted CI passed on 2026-11-27. **M9B is complete.**

**Implementation checklist**

- [x] Show Loop presence and actual phase IDs/objectives/access policies when authored.
- [x] Represent transitions and outcomes including branch/cycle/terminal targets correctly.
- [x] Show global and phase bindings and relevant inherited Tools, without inventing permissions.
- [x] Make Install primary available action with selected version.
- [x] Add minimum CLI version/update guidance from M4B's documented compatibility floor (0.1.36 tolerance floor) beside the existing package actions, using a shared presentation also consumed by M10A. Distinguish new-publication requirements from selected-release installation/Runner requirements; preserve honest historical-version compatibility. M4B owns the MDX/error wording; this milestone owns the Agent detail-page presentation.
- [x] Verify and complete the existing M9A Run/preflight action across supported, no-Loop, unresolved/unsupported, missing-model/provider and consumer-context states. Basic exact-version copyable commands and the context note already exist by explicit owner request; remaining onboarding and compatibility guidance belongs here.
- [x] Show Load via Node/Python SDK with actual current supported package/version syntax.
- [x] Link to raw selected-version `agent.json` and exact versioned APDS specification.
- [x] Place standard identity and conformance evidence as separate labels.
- [x] Include selected-version Health summary with link to deeper evidence.
- [x] Render Examples with actual authored prompts or honest empty state.
- [x] **Make example prompts actionable on the Examples tab. Owner correction, 2026-11-26: do not add an Overview Examples section.** The live tab (`/agents/<id>/<version>/examples`, observed 2026-11-22) renders six authored examples as title + description prose only — no code block, no copy control, no route into running them. These are literally text a visitor would paste, so present each prompt in a selectable monospace block with a copy control and a run affordance consistent with the Run-with-Harness action above, falling back to the honest no-Loop explanation when the Agent cannot run. Keep the Examples tab as the dedicated surface for authored prompts; the Overview intentionally does not duplicate them.
- [x] Provide no-Loop Agent explanatory section, not a broken Run button.
- [x] Test unknown standard, legacy inferred, backend unavailable and no-model-ready examples.
- [x] Verify mobile/code copy/keyboard behavior and screen reader reading order.
- [x] Claude reviews content truthfulness and compatibility messaging. **User confirmed review passed with no findings on 2026-11-27; owner visual acceptance also confirmed.**

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Depict effective global and per-phase bindings without inventing permissions, Memory operation execution, approvals or arbitrary linear transition order. Show nonlinear graph branches/terminal outcomes correctly or provide accessible fallback.
- Header actions: Install, conditional **Run with Harness** (available only when meaningful, otherwise explanatory) and Load via Node/Python SDK. Copy code matches actual CLI/SDK syntax, current version and package kind; avoid promising one-click execution without provider setup.
- Show standard id/version as fact, conformance as separately evidenced status; link **View agent.json** and **View APDS specification** to correct version; preserve security/provenance inspection and selected-version identity distinction.
- Preserve author-managed README and existing Examples detail; copyable prompts belong on the Examples tab, use authored examples only and correctly handle none (owner correction, 2026-11-26).
- Capture before/after screenshots and Claude design/content review against current site and both mockup families (hierarchy yes, fictional facts and palette no).

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 10A: Preserve All Specialized Detail Pages Under the New Hierarchy
> **Scope note:** Bring relevant detail tabs across all eight kinds, including remaining Agent Package tabs, into the approved design while retaining specialized technical inspection and consistent standard, identity and version. Outside this milestone: Do not turn all eight kinds into generic Agent Package marketing views.
> **Implementation notes:**
> - Reuse common shell and source/standard/Health primitives but keep kind-specific data and actions. README prose belongs to authors.
> - **Owner clarification (2026-11-27):** Completed M9A/M9B do not establish visual completion of every Agent tab. Agent **Bindings** still needs significant design adoption in M10A. Read every relevant approved HTML in `assets/mocks/chatpgt-updates/` and `AgentPM_Stage2_Web_Design_Decisions_Handoff.md`; HTML comments, implementation notes and recorded decisions are part of the design reference, not disposable scaffolding. Keep mock data and prototype plumbing out of production; rebuild approved interactions using existing React/router/ARIA patterns. Full Health & Security adoption remains M10B.
> - **Dependencies:** M8B primitives, Stage 1 M6 detail shell. **M8B.1 global shell and layout system — adopt it, do not fork it.** This milestone consumes the shared header, page canvas, section card, kind tokens, grid primitives and footer; it must not create a second implementation of any of them. The `-layered` mockups govern structure/layout only (see `spec.md` §9.1); production tokens and §12–§15 copy still win.
> - **Decisions:** D17. **Acceptance:** S2-AC-11, S2-AC-12.

**Delivery cadence — owner request, 2026-11-28:** Complete and verify one kind at a time, then stop for the owner’s visual feedback before adopting the next. Tool is the first checkpoint and is now visually accepted; Skill is now visually accepted; Knowledge is now visually accepted; Memory Blueprint is now visually accepted; Instruction Profile is now visually accepted; Loop is now visually accepted; Template is now visually accepted; Agent Bindings and the final consistency audit are implemented and builder-verified; Bindings owner visual acceptance is approved. Shared groundwork may be prepared, but that does not count as migration of another kind. Agent Bindings remains its own explicit visual checkpoint. Do not mark M10A complete from the Tool-only checkpoint.

**Tool visual corrections — owner request, 2026-11-28:** Align identity/runtime pills, Get Started copy/OR/purple Tool accent, schema/environment cards, Source buttons and spacing with the approved Tool mock and shipped Agent shell. Pull nullable selected-version Python-resolution serialization and the resolved-environment disclosure into this checkpoint; count recorded distribution pins rather than output fields. Reuse existing version-bound Health projections for Overview Evidence. Plain object schemas now use compact cards with full-schema disclosures, and the sticky Tool mark uses a size-appropriate corner radius. Full Health tab/per-artifact trust/scan redesign remains M10B. Stop again for owner visual feedback before another kind.

**Shared copy controls — owner clarification, 2026-11-28:** Use the existing copy icon → checkmark → reset treatment for ordinary copy actions, with accessible names/status. Keep text labels for meaningful distinctions such as Tool environment-variable Copy name versus Copy default. Apply this convention to Knowledge hashes and remaining M10A kinds.

**M9B handoff:** Reuse `PackageCliGuidance` for the documented 0.1.36 declaration-tolerance/publication floor and installation/Runner distinction; it is implemented and tested on Agent pages. This milestone must adopt and verify it on the other kinds rather than inventing a second compatibility-copy definition.

**Kind-specific Overview decisions — owner clarification, 2026-11-27:** Decide and record what replaces the Agent’s Composition / Execution Architecture inspection areas for each other kind, rather than merely moving existing panels into the new shell. The starting hierarchy is already documented in the design handoff **§3.2** and the embedded **“Suggested primary inspection questions by kind”** comment in `04-tool-detail-approved.html` (near its At a Glance markup). It is guidance, explicitly **not a mandated two-card layout**:

| Kind | Starting primary inspection areas |
|---|---|
| Agent Package | Composition; Execution Architecture |
| Tool | Interface (inputs/outputs); Runtime & Execution |
| Skill | Instructions & Resources; Tool Dependencies |
| Knowledge | Content & Documents; Retrieval Configuration |
| Memory Blueprint | Spaces & Record Contracts; Lifecycle Operations |
| Instruction Profile | Identity & Guidance; Constraints & Compatibility |
| Loop | Phases & Transitions; Access & Execution Policies |
| Template | Project Structure; Variables & Entrypoints |

The Tool reference’s **“TOOL-ONLY INSPECTION”** comment also permits full-width complex schemas instead of forcing its simple two-column example. Apply that content-density principle to every kind. Shared identity/Get Started/Evidence/Source treatment stays consistent; the primary technical content, number of sections, arrangement and applicable actions remain kind-specific. No additional mock set is required; use the documented direction and actual selected-version data. Full Health detail remains M10B.

**Final builder verification:** [M10A handoff](m10a-verification.md): 683 web tests, type/lint/native production build, 161 API tests / 199 subtests, docs/static checks, Bindings browser checks and all-eight-kind long-command copy checks pass. The user confirmed Claude review passed with no further findings after the action-gate tests were added. Final Bindings visual acceptance is approved. The user confirmed all hosted CI passed. **M10A is complete.** Full Health redesign remains M10B. Earlier per-kind records are historical checkpoints.

**Implementation checklist**

- [x] Compare every relevant tab across all eight kinds against the relevant `chatpgt-updates` approved HTML, its embedded comments/implementation decisions and the handoff document. Record the reference sections, existing matches, actual gaps and any explicitly deferred work; do not infer Agent tab completion from M9A/M9B acceptance. Use Agent and Tool references for their respective surfaces and adapt the shared pattern for other kinds without forcing Agent-only content onto them.
- [x] **Redesign Agent Bindings to match the approved compact authored inspector.** Read the Agent HTML’s `BINDINGS` implementation-note block and inspector markup/CSS/interaction notes. Adopt open sections, fine dividers, kind-colored field rows and compact collapsed phase rows with declared-kind indicators; expand to authored references, keeping direct Memory spaces separate from operation selectors. Include consumer context, populated global/phase/MCP groups and complete selected-version source disclosure; omit absent groups without hiding unknown/uninterpretable source. Preserve additive scopes, versionless authored identities, exact dependency links only where unambiguous, and execution-phase/source jumps that open the correct disclosure and clear both sticky bars. Do not turn this tab into Overview’s effective/inherited capability graph. Verify desktop/mobile, keyboard/disclosure/focus, empty/unavailable states and selected-version changes against the approved reference.
- [x] Record the D17 per-kind Overview mapping before building each surface: chosen primary inspection areas, selected-version fields/DTOs supplying them, existing specialized content retained elsewhere, stacked/side-by-side/progressive-disclosure layout, applicable actions and meaningful empty/unavailable states. Cite the handoff and embedded HTML notes above, explain adaptations, and compare the resulting UI to that mapping. Do not reuse Agent Composition/Execution headings for unrelated kinds or force exactly two panels.
- [x] Audit existing Tool runtime/input/output/execution detail against proposed shell. Tool candidate now adopts the shared frame, Interface, Runtime & execution and secondary Source. **Owner accepted Tool visual treatment and authorized the Skill checkpoint next.** See [Tool checkpoint](m10a-tool-verification.md).
- [x] Preserve Skill entrypoint, scripts, references, compatible environments and Tool dependencies. **Skill visual treatment accepted by the owner; Knowledge authorized next.** Uses the accepted shared shell; full Instructions (existing Manual route) and distinct README retained. Compatibility hints sit in a panel beneath Tools; empty Tool sections are omitted. Authorized exact dependency links preserve selectors; identical declared/resolved identities collapse to one row. See [Skill checkpoint](m10a-skill-verification.md).
- [x] Preserve Knowledge mode, corpus/docs, embedding/index/provenance, query inspection. **Knowledge visual treatment accepted by the owner; Memory Blueprint authorized next.** Context/vector primary inspection, explicit missing provenance, exact-version install/inspect/vector-query guidance and author README retained. See [Knowledge checkpoint](m10a-knowledge-verification.md) and [semantic HTML experiment](assets/experiments/m10a-knowledge-overview/README.md). The approved direction now uses document-led Context and a compact Vector corpus/retrieval summary; complete technical metadata is progressively disclosed. Optional index stages are omitted when absent. File controls expose metadata and honest unavailable-content states; no sample content enters production. General live Knowledge-file browsing has no current API reader; its scope and authorization/size/path requirements are recorded separately in the experiment. Stop after Memory Blueprint for the next visual checkpoint.
- [x] Preserve Memory scope, record contracts, spaces, lifecycle and governance tabs. **Memory Blueprint visually accepted by the owner; Instruction Profile authorized next.** Shared shell, semantic space/lifecycle Overview, exact packaged contract selection and complete schema/build inspection retained. Owner refinements put content fields first, collapse the envelope/raw metadata, compact field governance with exact schema paths, and show readable authored interval triggers without promising scheduling. See [Memory checkpoint](m10a-memory-verification.md). Stop after Instruction Profile for the next visual checkpoint.
- [x] Preserve Instruction Profile identity/objectives/audience/communication/boundaries. **Instruction Profile visually accepted by the owner; Loop authorized next.** Identity & guidance leads; optional audience/principles/writing details disclose, and Constraints & compatibility omits empty sections. Principles precede Communication. Required/Preferred retain author intent; unasserted capability rows are omitted while exact source values survive. The lightweight Agent-use docs link is accepted. Exact selected-version install/load/source/README and raw unavailable states are retained. See [Profile checkpoint](m10a-profile-verification.md). Stop after Loop for the next visual checkpoint.
- [x] Preserve Loop phase graph, outcomes/transitions/limits/error policy. **Loop visually accepted by the owner; Template authorized next.** Compact transition-aware workflow summary links to a distinct Phases contract inspector; access prohibitions, all outcome descriptions, limits, approvals/rejection and failure handling are preserved. Exact selected-version install/load/README/source and unsupported/malformed workflow fallbacks retained. Loop Install uses lime after owner correction. See [Loop checkpoint](m10a-loop-verification.md). Stop after Template for owner visual feedback.
- [x] Preserve Template use case, variables, stack, dependencies, entrypoints, bootstrap. **Template visually accepted by the owner; final M10A completion work authorized.** Actual scaffold-root/use-case/stack/surfaces, all seven dependency groups with authorized unambiguous links, explicit variable requirements/defaults and complete author commands retained. Get Started shows only the first next-step command and links to the full disclosure with sticky-aware focus. The owner-approved folded-corner Template identity is adopted from Explore. See [Template checkpoint](m10a-template-verification.md). Final Agent Bindings and cross-kind builder verification are in [M10A handoff](m10a-verification.md).
- [x] Add category-correct breadcrumbs/labels without changing stable route IDs.
- [x] Add standard manifest/spec links to every applicable kind.
- [x] Apply the shared minimum CLI version/update guidance from M9B to Component and Template detail actions, consistent with M4B's Registry errors and MDX migration guidance. Verify all eight kinds and legacy/new selected versions without implying older releases became uninstallable or that the tolerance floor establishes Runner readiness.
- [x] Keep author READMEs verbatim and technically relevant tab names accessible.
- [x] Verify each kind on legacy, new and empty-content examples.
- [x] Check shared shell behavior on responsive layouts and version switching.
- [x] Claude flags any missing specialized inspection as a regression. User confirmed independent review passed with no further findings; action-gate coverage finding resolved.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Preserve/augment Tool runtime and I/O, Skill entrypoints/reference/scripts, Knowledge mode/corpus/embedding and query flows, Memory Blueprint spaces/record/lifecycle/governance, Profile identity/communication/constraints, Loop graph/phases/outcomes/limits, Template variables/stack/dependencies/entrypoints/surfaces.
- Add declared APDS and exact `agent.json`/spec links on all kinds without calling every kind an Agent Package; align breadcrumbs, shell, identity/version facts and signing-policy wording.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 10B: Render Honest Package Health and Security Across All Eight Kinds
> **Explicit M9A handoff (2026-11-26):** Finish the full selected-release Health & Security presentation, evidence timestamps, per-artifact/check/trust detail and state handling here. Keep M9A’s Overview summary bounded to APDS conformance, integrity/provenance and Runner support; do not move the full record back into Overview or turn unknown/legacy signals into a passing verdict.
> **Scope note:** Present universal and kind-specific objective evidence with correct applicability, source and version scope. Outside this milestone: universal quality score or all-green default on missing data.
> **Implementation notes:**
> - Preferred short version summary near identity plus detailed Health/Security view. Codex may choose tab structure after reviewing existing Security; never remove SHA/signature/scan drill-down.
> - **Dependencies:** M7A/B Health data, M10A preserved specialized shell, Stage 1 M6 security panels. **M8B.1 global shell and layout system — adopt it, do not fork it.** This milestone consumes the shared header, page canvas, section card, kind tokens, grid primitives and footer; it must not create a second implementation of any of them. The `-layered` mockups govern structure/layout only (see `spec.md` §9.1); production tokens and §12–§15 copy still win.
> - **Decisions:** D12, D17. **Acceptance:** S2-AC-10, S2-AC-12.

**Builder handoff (2026-11-28 local / 2026-11-29 UTC):** [Verification](m10b-verification.md) and [D12/D17 decisions](m10b-design-decision.md). Builder checks pass; the owner has confirmed final visual acceptance. The user confirmed Claude review passed with no findings. The user confirmed all hosted CI passed. **M10B is complete.** Release Band 3 release/deployment remains separate. Python-resolution serialization/Overview inspection was already delivered in M10A and is reused, not reimplemented. APDS details use the shared validated Health/Security projection rather than raw JSONB. The owner explicitly requested sparse sidebars: actionable Agent preflight, applicable Python metadata check with an Overview link, and verification guidance alone for other kinds. Unsupported global vulnerability/deprecation checks are omitted; Tool-only target support is not rendered for other kinds. Actual per-target hashes/scans and public provenance records remain inspectable.

**Implementation checklist**

- [x] **Use one shared set of plain-English APDS scope captions across every kind.** The approved Agent and Tool mocks worded the same three scopes differently, which contradicts the requirement that Tool Health reuse the *same* disclosure language. Adopt the Agent mock's sentences verbatim: Standalone — "Manifest structure and rules that can be checked without dependencies."; Packaged content — "Required files inside the published artifact and their declared relationships."; Resolved composition — "Selected dependency versions and the relationships between them."
- [x] **Plumb the existing per-scope conformance data through to the web — this is not a new evidence source.** `GET /tools/{id}/{version}/security` already returns `apds_validation.levels` keyed `standalone` / `packaged` / `resolved`, each with `status`, `evaluated_rules`, `issues`, `unevaluated` and `runner_evaluated` (verified live 2026-11-25). `get-tool.ts` does not parse the field today, so nothing renders it. Scope the work as serializer-to-render plumbing, not as building conformance evidence. Findings come from that real data; an incomplete check must never conceal a known failure, and passed scopes must not produce empty accordions.
- [x] **Serialize `python_resolution` so the resolved-distributions panel can be built from real data.** The Registry already stores the full resolution — a JSONB column on the version entity under the frozen `agentpm.python-resolution.v1` contract, with canonical normalization, digest and a 2 MB cap — and `health_composition.py` already reads it to emit `python_resolution_status` (`not_evaluated` / `unknown` / `passed`). It is simply **never serialized into any API response**: `GET /tools/{id}/{version}` returns the seven `resolved_*_dependencies` but not this. Required: an API serializer field, a matching web schema field, and the render. No new capture, storage or CLI change. Three constraints — the count is a resolution **set spanning platforms** (all 17 entries in the verified `@zack/summarize-text` example carry platform markers), so do not present it as "N wheels that install everywhere"; the column is nullable, so Node Tools and older versions need a real absent state, not an empty panel; and reuse the existing `python_resolution_status` vocabulary rather than inventing new words.
- [x] Implement concise release-scoped Health summary with clear status labels.
- [x] Implement detailed evidence inspection and source/freshness explanation.
- [x] Distinguish signed, verified signature, Registry attestation and scanned facts.
- [x] Keep the observer and named check visible in every verified label and accessible name, including compact summaries/badges; prohibit bare "Verified" and attribution available only in tooltips/drill-down. Distinguish "Signature verified by Registry" from instructions to verify locally, and show a completed local check only when actually observed.
- [x] Distinguish declared versus inferred APDS, and validation level completeness.
- [x] Render not-applicable state for irrelevant kind-specific signals.
- [x] Render unknown/unavailable/not evaluated without green checks.
- [x] Display Tool target/platform only from available release artifact evidence.
- [x] Display Agent Runner compatibility without claiming visitor local readiness.
- [x] **Do not render Agent Runner support as supported.** M7B's per-kind extension reports `runner_support: "not_evaluated"` *and* `local_readiness: "not_evaluated"` for Agents, because the Registry does not run the Harness — so neither a positive nor a negative support verdict is available from the server. The strongest honest server-side statement is that a Loop is declared (with its phase count); anything beyond that belongs to `agentpm harness` preflight output. Both the Health detail view and any Overview summary must respect this. Caught while mocking: an earlier Overview draft showed "Runner support — Supported" with a success badge, which the data never supported.
- [x] **Render per-artifact evidence as one row per target, never averaged or merged.** `PackageHealth.artifacts[]` carries target, digest, size, format and that artifact's own scan state. A multi-target Tool must show each target separately with its own digest and scan result; a release-level "clean" summary is only permitted when every expected artifact is covered and complete, per M7B's scan-coverage rule. A single-archive release renders one row, so the same component covers both cases without a special path.
- [x] Preserve existing Security SHA-256/license/signature/attestation/scan data.
- [x] Verify identity-level stars/install counts do not change with version selector.
- [x] Test private/missing/failing evidence, old version and each of eight kinds.
- [x] Review warnings and UI copy for certification/safety overclaims.
- [x] Test Registry-reported versus completed local verification, missing observer/context and instruction-only states across Health summaries/details; assert no unqualified verified badge or accessible name.
- [x] Capture screenshots and Claude audit signal-by-signal against backend evidence. Builder screenshots/replay are recorded; the user confirmed independent Claude review passed with no findings.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Implement concise per-version Health summaries and deeper inspection in dedicated Health tab or reworked Security section; choose tab structure via D12, preserving existing Security evidence (signatures, attestations, scans, SHA/license).
- Render semantic empty/unknown/not-applicable/advisory states appropriately and accessible, never universal green success check by default; provide source/freshness and version switching.
- Test all eight kinds, each with health evidence present and absent, legacy inferred version, withheld private evidence, accurate compatibility/advisory copy, regression of specialized tabs/actions, responsive behavior.
- Record D12/D17 tradeoffs and Claude review for consistent architecture and non-misleading health.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Release Band 3: Inspectability, Versioned Standard Reference and Package Health
Covered milestones: 7A–10B (including 8B.1).
**Layout note:** M8B.1 establishes the site-wide shell the `-layered` mockups define. It lands in this band because the detail-page work (M9A–M10B) is the first consumer; Band 4's homepage, Explore and namespace milestones consume the same shell. Build it once here.

This gives each published Agent Package an intelligible composition and execution Overview, deep access to its immutable manifest and corresponding versioned APDS standard, version-scoped objective Package Health, and preserved specialized detail views for all eight kinds. A Health display is evidence-backed rather than a quality score or blanket safety claim.

- [x] Verify full standard/raw manifest links and direct/transitive Component links to exact versions.
- [x] Verify Loop phase scopes/branches/cycles are rendered without fabricated execution behavior.
- [x] Audit universal and kind-specific Health signals for every kind, status, source, visibility and version scope.
- [x] Have Claude inspect all eight kind pages and current-design-token fidelity versus mockups.
- [x] Confirm one global shell exists — header, page canvas, section card, kind tokens, grids, footer — with no competing second implementation, and that the route adoption order for Band 4 is recorded.
- [x] Confirm the shell preserves Stage 1 search behavior, query URL/cursor state, SSR metadata and canonical handling, and meets responsive/keyboard/ARIA expectations.

**Pre-deployment acceptance — 2026-11-29 UTC:** [Consolidated evidence](release-band3-verification.md) maps all six items to the accepted M7A–M10B records, including M8B.1, final visual acceptance and independent Claude reviews. The user confirmed passing CI for every repository intended for delivery; step 2 is accepted as operator-reported CI, not a new hosted run inspected here. No feature implementation or repeat all-kind design review was needed. **All implementation/review/CI gates are complete. The user subsequently confirmed API and web deployment and verification; production after-captures are retained in the consolidated record. Release Band 3 is complete.**

**Deployment closeout — 2026-11-29 UTC**

- [x] Deploy the reviewed API. User-confirmed deployed and verified.
- [x] Deploy the reviewed web after API. User-confirmed deployed and verified.
- [x] Record the operator-reported production integration verification: exact links/versions, all-kind page availability, Health/API and signing-key trust context, private visibility, search and mobile/keyboard behavior.
- [x] Capture the M8B.1 production after views at 1440/768/390 and close its deferred screenshot item. [Production report](assets/release-band3/production-after/report.json): 12 anonymous GET/HEAD-only captures, no page-wide overflow, one header/footer and deployed APDS rule anchors.

**Post-deployment correction (2026-11-29 UTC):** The owner reported expanded Template suggested commands and Tool input/output schemas overflowing the viewport. [Scoped fix and browser regression](disclosure-overflow-fix.md) adds an explicit shrinkable stacked grid column to the two Overview pages. Builder verification passes (23 focused tests, 24 browser checks, 40 exact command copies); the owner confirmed the fix looks good and the overflow is fixed. The confirmation does not separately identify a new CI run or deployed revision. Earlier Band 3 acceptance/deployment above describes the original release, not this new patch.

---

## Milestone 11A: Implement Data-driven Featured Package Selection
> **Scope note:** Provide one owner-controlled configurable selection for the landing/hero Featured Agent Package, pinned to an exact package version, without changing presentation JSX. Outside this milestone: Explore featured placements/gallery, automatic selection/rotation, CMS, AI recommendation engine, invented metrics, or final featured example selection.
> **Implementation notes:**
> - Prefer lightweight config or Registry-backed editorial records. Namespace pins already exist under Stage 1, but they are publisher-local and may not be the right contract for global placement.
> - **Dependencies:** Stage 1 M4/M5 popularity/pins; new shared cards M8B.
> - **Decisions:** D10. **Acceptance:** S2-AC-15.

**Owner clarification — 2026-11-29:** Selection must be predictable and chosen by Zack, independent of Trending score, newness, stars, installs or automatic ranking. Scope the initial placement to the landing/hero shown in the approved ChatGPT mock. Explore keeps its approved populated Trending/search row experience; do not add a featured section there just because older planning text mentioned it. An unavailable configured release must produce an honest empty/fallback presentation, never silently pick a different Agent. [Recorded direction](m11a-curation-direction.md). D10 now records the checked-in Registry configuration and its API-deploy edit workflow; independent review remains pending.

**Implementation checklist**

- [x] Inspect Stage 1 namespace pins and existing featured/trending data sources.
- [x] Compare static checked-in config and small Registry-backed curation; record D10.
- [x] Define the single landing/hero placement and owner-managed package/version selection; defer additional placements and ordered showcase lists.
- [x] Represent Agent Package identity and an exact reviewed version without hardcoding IDs in components or following latest automatically.
- [x] Add server authorization/visibility filtering for private/unpublished/yanked/deleted items.
- [x] Avoid leaking even the title of an inaccessible curated artifact to anonymous users.
- [x] Handle absent, malformed or unavailable selections gracefully without automatically choosing another package.
- [x] Keep Featured visually/semantically separate from Stage 1 measured Trending.
- [x] Resolve correct version and real metrics for selected public releases.
- [x] Seed data-driven test fixtures without deciding permanent highlighted packages.
- [x] Test stable selection when Trending, metrics, publication dates or newer releases change; suppress an ineligible selection without substituting another Agent.
- [x] Test the owner/editor configuration procedure without presentation-code changes; namespace publisher pins must not control the global hero. **Evidence distinction:** configuration editing is directly tested; publisher-pin isolation is established by source architecture, not an end-to-end publisher-update/hero test. See [qualification](m11a-verification.md#publisher-pin-separation--evidence-qualification).
- [x] Document D10 selected source and how curator updates it safely.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Select a lightweight owner-controlled curation source (**prefer** data configuration or Registry-backed curation reusing Stage 1), defining the landing/hero placement, Agent Package identity, exact selected version and optional editorial label. Additional placements, latest-following policy and ordered showcases are outside this initial scope. Do not embed fixed IDs inside components or invent a CMS.
- Implement server-validated eligibility and visibility/authorization; gracefully skip unavailable, private, unpublished, deleted, unindexed or malformed entries. A bad featured entry must not crash the homepage or leak private metadata.
- Support changing the owner-selected featured package/version **without editing presentation JSX**; test valid, empty, invalid and stale selections. Do not select by Trending, newness, metrics or rotation. Keep **Featured (curated)** separate from **Trending (Stage 1 measured)** and namespace pins; Explore retains the approved Trending/search design.
- Produce data fixture(s) for later golden starter examples, but **do not require choosing actual featured packages now**.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Builder evidence (2026-11-29):** [D10 source/edit decision](m11a-d10-curation.md) and [M11A verification](m11a-verification.md) map S2-AC-15 and T-WEB-02/03/I9 to the single owner-selected exact release, anonymous live eligibility, config-change workflow, synthetic SQL/DTO fixtures, landing wiring and negative privacy tests. Local checks pass. The checked-in production selection remains null intentionally. Full reusable Card/hero presentation remains M11B/M12. The user confirmed independent Claude review passed with no remaining findings on **2026-11-29**. The user confirmed all hosted CI passed on **2026-11-29**. Implementation, local verification, independent review and CI are complete. Owner acceptance is not separately recorded; production selection/activation remains an explicit Release Band 4 step.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 11B: Build Reusable Agent Package Cards and Investigate README Embedding
> **Scope note:** Create grounded card variants and produce an explicit technical decision/prototype for Markdown-embeddable GitHub README Agent Package Cards. Outside this milestone: Full dynamic public image service is not automatically authorized by the investigation.
> **Implementation notes:**
> - Keep homepage, Explore, social preview and detail visual identity consistent but allow different information density. A card is not an A2A Agent Card protocol document.
> - **Dependencies:** M8B shared primitives; M11A featured data; Stage 1 M7 OG infrastructure.
> - **Decisions:** D09, D16. **Acceptance:** S2-AC-16.

**Builder evidence — 2026-11-29:** [Verification](m11b-verification.md), [D09/D16 decision](m11b-d16-card-decision.md), [prototype](assets/m11b/prototype.png) and [actual browser report](assets/m11b/browser/report.json). Explicit owner checklist additions authorize the implemented dynamic v1. User confirmed independent Claude review passed with no new findings on 2026-11-29, after the limiter-isolation correction. All hosted CI passed (user-confirmed 2026-11-29). Final owner acceptance is not separately recorded; live GitHub/Camo verification and production follow-up belong to Release Band 4. M12 hero/Explore work is unchanged.

**Implementation checklist**

- [x] Define compact listing versus featured/hero Agent Package card variant requirements.
- [x] Show real purpose, selected version, six Component categories where present and install action.
- [x] Avoid implying everything is universally runnable or explicitly APDS verified.
- [x] Reuse Stage 1 social/OG preview generation where practical.
- [x] Prototype Markdown image/link embedding with correct Registry destination.
- [x] Compare static snapshot vs dynamically rendered card, cache/invalidations and abuse limits.
- [x] Compare pinned package version versus latest-version image behavior.
- [x] Decide which trust/Health signals can safely appear on public embeddable images.
- [x] Check private namespace access and accidental exposure through image caching or card URLs.
- [x] Record D16 analysis, prototype screenshot, decision to implement or defer, and rough scope.
- [x] **Frame the Card as a shareable artifact, not a README feature.** Owner intent, 2026-11-29: the model is an Xbox Live gamer card — paste one thing once, it pulls the current Agent Package and renders it, and it works wherever people share links. GitHub READMEs are the most likely home but not the only one; forums, blogs and message boards matter too. Two consequences. **Dynamic, not static**: a snapshot committed to a repo defeats the purpose, so the static-snapshot arm of item 15 is a cost comparison only, not a candidate outcome. **Latest by default**: a shared card should show the package as it is now, which inverts the usual pinning instinct — offer an optional pinned form for someone documenting a specific release, but do not make pinning the default.
- [x] **Ship one image URL, not one per surface.** The surfaces differ in *wrapper syntax*, not in what they fetch: GitHub takes `[![alt](card)](detail)`, BBCode boards take `[url=detail][img]card[/img][/url]`, HTML takes `<a href="detail"><img src="card">`. All three point at the same image and the same destination, so a single endpoint serves every inline surface. **Use PNG.** Do not content-negotiate SVG for GitHub: many forums and BBCode boards will not render SVG, and `Vary: Accept` adds a cache dimension that interacts badly with GitHub's proxy, for a benefit only one surface sees. SVG remains a legitimate internal rendering step; the response should be raster.
- [x] **No interactive affordance may be drawn into the embeddable image.** Owner-confirmed 2026-11-29 from the card prototype, which showed a copy button beside the install command. In a PNG that icon is drawn pixels, and the card ships as `[![alt](card)](detail)` — a single link wrapping the whole image. So clicking the copy icon does not fail quietly, it **navigates to a web page**, which is worse than omitting it. There is no workaround: camo serves SVG as an image so scripts never execute, GitHub's HTML allowlist excludes `<map>`/`<area>`, clipboard access requires JS regardless, and Markdown permits exactly one wrapping link. Keep the install command **text** — it is the most useful thing on the card, carries the pinned version, and is what a reader recognises at a glance — but render no button, checkbox, tab or hover affordance around it. The honest path to the clipboard is already there: read the command, click the card, use the real copy control on the detail page.
- [x] **Treat this as one renderer with two contexts, not two cards.** The same component powers an interactive web card on our own surfaces and a flat embeddable image. The copy control is **correct** in the interactive context and **must be absent** in the image; drive that from a single flag rather than forking the component, so the two cannot drift apart visually.
- [x] **Qualify identity-level metrics on the card, which is seen without surrounding context.** Install counts and stars are package-wide, not scoped to the displayed release, and a bare "26 installs" beside a pinned version reads as that release's total. Wording such as "26 installs total" closes it. The same applies to any other identity-level figure the card gains later.
- [x] **Put the copy controls on the detail page.** One "Share this Agent Package" control offering Markdown, HTML and BBCode snippets, each a copy button, all wrapping the same image URL and the same selected detail destination. This is the whole distribution surface — no separate generator page, no per-surface documentation. Keep the snippet alt text honest: name the package and that it is an Agent Package Card, and assert nothing about verification, conformance, safety or runnability, since alt text is what renders when an image fails and carries the same trust weight as the image itself.
- [x] **State the real limits of "dynamic" in the D16 record.** GitHub rewrites README images through its camo proxy, which fetches server-side with no cookies or auth and caches on a schedule we do not control, so on GitHub the card is *eventually* current rather than live. Design the content accordingly: name, kind, composition and current version age well; anything time-sensitive does not. The same proxy behavior means a card can never be access-controlled, so **no private-namespace package may be renderable through a card URL**, and a request for one must not reveal whether it exists. Also bound the identifier space to real published packages, and add caching plus rate limits, since this is a public render-on-demand endpoint anyone can hammer.
- [x] **Estimate honestly: there is no image generation to reuse.** Item 13's "reuse Stage 1 social/OG preview generation where practical" has nothing to extend — `lib/seo.ts` serves one static `/og.png` (74 KB) as the OG image for **every** route, and no `next/og` / `ImageResponse` / `@vercel/og` dependency exists. "Implement" means building dynamic image generation from scratch. Say so plainly in the D16 record; a reader assuming an OG pipeline exists will badly under-scope this.
- [x] **Fix package link unfurls, and treat it as separable from the Card.** Reddit, Slack, Discord and Twitter mostly do not render arbitrary inline images in posts; they fetch the pasted link and build a preview from its OG tags. Today every AgentPM route advertises the same generic `/og.png`, so pasting any package link anywhere produces a preview with no package name, version or composition. Per-package OG/Twitter images and titles on the detail routes fix that for every link already shared, are far cheaper than the inline Card endpoint, and are **not** gated on D16 deciding implement. Ship this regardless; if the Card endpoint is built, the two can share a renderer.
- [x] Keep any deferred actual embedding implementation tracked as later work.
- [x] Coordinate output with future AgentPM Developer sharing handoff.

**Post-deployment follow-up:** live GitHub/Camo README rendering is owned by [Release Band 4](#release-band-4-category-first-website-curated-discovery-and-sharing-foundation). Local PNG, wrapper/copy and privacy/cache checks remain the M11B verification scope.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Build Agent Package Card variants as appropriate for homepage hero, featured listing, Explore card and OG/share preview; show actual identity/purpose/composition/release standard, with controlled truncation/responsiveness and absent metadata fallbacks. Preserve visual consistency with current site rather than following synthetic mockup colors.
- **Mandatory D16 investigation/prototype:** GitHub README Markdown embed: image URL/static vs dynamic card, pinned/latest semantics, change invalidation, cache, auth/private redaction, proper alt/accessibility, source provenance, share link, costs/abuse, OG reuse. Write decision **implement v1 now** or **defer with a concrete later task/brief**, and ask Claude to review tradeoff. Do not silently label full embedding “done” based on OG alone.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 12A: Redesign Homepage Hero Around the Complete Agent Package
> **Scope note:** Replace Tool/Template-first hero hierarchy with developer problem → AgentPM Manager → real composed Agent Package. Outside this milestone: Not a total color/brand redesign; not a standards-body homepage.
> **Implementation notes:**
> - Preserve current layered/floating visual language and colors. Generated mockups illustrate structure but may include fictional names, counts, false verification and other inaccurate strings.
> - **Dependencies:** M11A/B curation/card, M6 supported run path, Stage 1 M7 SEO primitives. **M8B.1 global shell and layout system — adopt it, do not fork it.** This milestone consumes the shared header, page canvas, section card, kind tokens, grid primitives and footer; it must not create a second implementation of any of them. The `-layered` mockups govern structure/layout only (see `spec.md` §9.1); production tokens and §12–§15 copy still win.
> - **Decisions:** D08. **Acceptance:** S2-AC-13.

**Builder evidence — 2026-11-29:** [D08 adoption/section map](m12a-d08-homepage-decision.md), [verification](m12a-verification.md), [before/after and motion/clipboard checks](assets/m12a/after/report.json). The shared full-fidelity Card uses the same exact curated release as the thesis. Global cross-kind discovery retains Stage 1 ordering and has a documented six-active-package floor with a genuine global recency fallback; no numeric composite-score claim is made. Owner-directed layout/copy/excerpt refinements are included. Zack confirmed visual acceptance and independent Claude review passed with no findings on 2026-11-29. Zack confirmed all hosted CI passed on 2026-11-29. **M12A is complete.** Populated Explore journeys are explicitly transferred to M13A; M12B acceptance remains separate.

**Implementation checklist**

- [x] **Build the thesis composition animation as an approved design element.** The featured Agent's Component families converge toward its Agent Package identity: staggered node reveal, joins tracing inward, Agent identity resolving last. Three properties make it acceptable and must survive implementation — it fires **once** on entering the viewport and is static thereafter (no perpetual motion); it is gated behind `prefers-reduced-motion: no-preference`, with reduced-motion visitors receiving the same illustration **fully composed** rather than degraded or empty; and it reinforces **composition**, not a runtime dependency graph. Hovers stay restrained. This was explicitly preferred over an animation-heavy marketing style — do not add a second lengthy animated section.
- [x] **Make home Trending a genuine cross-kind ranking over a comparable score.** No curated "balanced" mix of kinds, no fabricated ecosystem scale, no single-input metric presented as composite, no false popularity window. It is an acceptable outcome that all nine results are Tools or that a kind is absent; use the planned low-activity fallback when the ranking is not yet meaningful. **Verify before describing the score as composite:** `trending_score` currently equals `installs_last_7d` exactly for every sampled package, including the two with stars, so it is not composite today.
- [x] Inventory current `website/src/app/page.tsx`, Hero, Trending, Templates and codebox sections.
- [x] Identify which existing sections should move to Explore or be compacted.
- [x] Write hero copy centered on reusable complete Agent systems and AgentPM as Manager.
- [x] Explicitly distinguish Agent Package, Components, APDS and built-in Harness Runner.
- [x] Render a real curated Agent Package hero card with exact version and composition. This is the **shareable Agent Package Card at full fidelity** (M8B/M11B primitive, same data model as Explore/detail/OG and the D16 README-embed investigation) — not a bespoke hero graphic. Its content density follows from what the Card must convey when it appears **unaccompanied** somewhere off-site; settle that in the Card design rather than trimming it here for hero balance.
- [x] Link through to current detail route and use real install/Harness command where applicable.
- [x] Show sensible fallback if no eligible featured Agent Package exists.
- [x] Preserve install-CLI affordance and honest SDK/framework portability statement.
- [x] Present Templates as a separate scaffold route rather than the category primitive.
- [x] Supply exact featured-detail/setup actions and correct category/filter URLs; hand off populated no-query Explore integration to M13A. **Owner-directed transfer, 2026-11-29:** M13A owns the landing-to-Agent Packages/Components/Templates group journeys and their scoped Trending defaults. This records the handoff, not completion of no-query browsing.
- [x] Avoid hero stat panels emphasizing zero recent installs or fabricated metrics.
- [x] Capture before/after desktop views and category comprehension check.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Audit existing `website/src/app/page.tsx`, Hero, Trending, Templates and kind-specific showcase components and current design tokens. Draft content hierarchy and before/after section map; retire rather than replicate redundant stacked component-specific trending blocks.
- Rewrite hero around developer problem and missing reusable artifact, with explicit **AgentPM — Agent Package Manager**, meaningful primary CTA, simple Agent Package example and correct Install/Run command hierarchy; copy avoids overselling ecosystem adoption.
- Present a real, data-driven featured Agent Package composition card with versioned link, component summary, standard, installation/Harness snippet when applicable and graceful no-featured fallback; never display fictitious numbers or incorrect package facts.
- Include concise product/standard/Registry/Harness reference Runner model, reusable Component/Template pathways secondary to Agent Package, reduced low-volume metric emphasis and three onboarding paths.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 12B: Complete Responsive Homepage Story, Component Paths and Starter Paths
> **Scope note:** Make the full homepage a coherent category-first product journey that works on desktop/mobile and connects to real destinations. Outside this milestone: repetitive six-kind feature inventory and fictional ready-to-run promise.
> **Implementation notes:**
> - Broader discovery belongs to Explore. Homepage should be deliberate and comparatively concise, with Components as secondary reusable parts and Templates clearly distinct.
> - **The detail page, not the homepage, is the strongest positioning surface — size this milestone accordingly.** The marketing doc's §5 messaging requirement is to "quickly clarify that the managed artifact is the complete agent system — not merely its code," contrasting "npm packages libraries" with "AgentPM packages the agent itself: its capabilities, behavior, dependencies, knowledge, memory, execution structure." The package detail page's side-by-side Composition and Execution architecture — including the transitive dependency hanging off a Skill — *is* that clarification rendered as structure instead of prose, which no competing surface shows. So the homepage's job is narrower than the mockup assumes: establish the category with its familiar package-manager anchor, make the "not just code" correction immediately, and route to a real detail page quickly. Carrying the whole argument across four equal-weight homepage sections is what produces the density problem M8B.1's D21 density decision addresses.
> - **M12A foundation now available:** consume its hero/full Card, once-only composition reveal, minimal four-role/starter explanations and anonymous cross-kind feed rather than building parallel versions. M12B retains final accessibility/signed-in acceptance and review. **Owner decisions, 2026-11-29:** keep the current compact Components link instead of adding individual kind navigation; retain the existing global Trending query/ranking and truthful recency fallback. Populated landing-to-Explore group journeys transfer to M13A.
> - **Dependencies:** M12A hero; M11A featured; M15B starter later—use safe interim fallback. **M8B.1 global shell and layout system — adopt it, do not fork it.** This milestone consumes the shared header, page canvas, section card, kind tokens, grid primitives and footer; it must not create a second implementation of any of them. The `-layered` mockups govern structure/layout only (see `spec.md` §9.1); production tokens and §12–§15 copy still win.
> - **Decisions:** D08. **Acceptance:** S2-AC-13, S2-AC-19.

**Builder status — 2026-11-29:** [M12B verification](m12b-verification.md) records the scoped contrast/focus fixes, complete native Tab coverage, simulated account-state integration and Zack’s real signed-in confirmation. All 870 web tests, typecheck, lint and an isolated production build pass; the 20-state local browser matrix has no contrast/focus/coverage findings. Zack confirmed independent M12B Claude review passed with no findings on 2026-11-29. Zack confirmed all hosted CI passed on 2026-11-29. **M12B is complete.** M13A owns the transferred populated group-discovery journeys.

**Implementation checklist**

**Carry-forward audit — 2026-11-29:** At Zack's request, the checked items below credit work already delivered and locally verified in M12A; they do not declare M12B started or complete. See [M12A verification](m12a-verification.md) for the source/tests/browser evidence. Zack approved the current homepage visually; M12B's combined or broader acceptance items remain open where only part has been demonstrated.

- [x] Build compact visual explanation of Agent Package and how Components compose into it. **Delivered in M12A:** selected-release thesis, one node per present Component family, readable static fallback and once-only/reduced-motion reveal.
- [x] Explain Manager/Registry/APDS/Harness roles without implying all Runners support APDS now. **Delivered in M12A:** four-role section links real implementations and distinguishes the standard from current Runner support.
- [x] **Do not reproduce the mockup's "Harness / Compatible Runners" third-party framework logo row** (LangChain, CrewAI, "and more…"). It fails on two counts, not one. First, it asserts interop that does not exist — the overclaim the Runner-support item above already forbids. Second, and more importantly, it **inverts the positioning**: per `assets/AgentPM_Marketing - Google Docs.pdf` §1 the alternatives AgentPM competes against *are* framework-centric and host-centric development, and §3's differentiated value is framework-independence ("Keep the Agent definition separate from any single framework, host, model provider, or runtime"). A framework logo wall reads as "accessory to the framework you already chose," which is the wrong comparison set — §5 explicitly rejects `agent framework` and `MCP platform` as categories for that reason. If a compatibility story is needed here, state the portability property in AgentPM's own terms and name only integrations that genuinely exist today. **Verified in M12A:** no framework logo row or fictional integration claims.
- [x] Add accurate data-driven discovery cards. **Reconciled with the owner-approved M12A layout:** the editorial featured Agent Package stays in the hero; the compact row/grid below is cross-kind Trending with a genuine recent-release fallback, not another curated Agent-only placement. Card identity, version and destinations use the actual anonymous Registry projection.
- [x] Keep the existing global **Trending** ranking and honest low-activity fallback, with no per-card metric/window or composite-score claim. **Owner-approved reconciliation, 2026-11-29:** numeric score is recent installs; ties use stars, all-time installs, publication recency and stable UUID. One homepage discovery API request uses one cross-kind SQL query, not per-kind fetches/quotas. Six eligible packages with positive recent installs activate Trending (up to nine active results); otherwise use global publication recency and label **Recently published**. Existing SQL tests and docs hold the ordering, six-package boundary, thin-data fallback and visibility. No new weighted composite is required.
- [x] Retain the existing compact reusable-parts link naming all six Component kinds. **Owner removed the individual-kind-navigation/one-line-meaning requirement on 2026-11-29:** do not add another homepage inventory. Richer group discovery belongs to M13A.
- [x] Add distinct Template pathway with real browsing link. **Delivered in M12A:** real selected Template detail/command when available, otherwise `/explore?type=templates`; populated no-query Explore acceptance remains with the link-integration item below.
- [x] Add three onboarding paths (Try, Build, Template) and current real commands/routes. **Delivered in M12A:** exact-version install/local Harness preflight plus setup link, `agentpm init`, and real `agentpm new` with an explicit destination or Template browse fallback. CLI help and copy bytes were verified; public metadata never promises local readiness.
- [x] Reuse kind icons and current brand palette/elevation tokens. **Delivered in M12A:** existing shared shell, Panel, CodeBox, package identities and kind tokens; no second design system.
- [x] Check meaningful responsive layout and code-box overflow on small screens. **Verified in M12A:** 320/390/768/1440px browser captures, normal/reduced motion and no-script coverage, no document overflow, actual clipboard checks and stable hero height across OS tabs. Zack approved the resulting layout visually.
- [x] Test keyboard focus, readable diagram alt/text fallback and contrast. **Verified in M12B:** scoped text contrast and unclipped focus indicators at 320/390/768/1440px, every visible control reached on the hydrated anonymous app, plus static account/fallback fixture styling; the fixture checks explicitly scroll focused elements into view and do not claim hydrated session behavior. M12A supplies diagram/reduced-motion/no-script evidence. Zack also confirmed real Tab reachability. See [verification and limitations](m12b-verification.md).
- [x] Test anonymous, authenticated and absent-featured-data rendering. **Verified in M12B:** four real-component integration cases with a stubbed server-session boundary cover anonymous, signed-in, missing profile details and missing featured selection. Chrome checks the actual anonymous page and corresponding static fixtures. Zack confirmed the real signed-in profile link, search, featured Card and starter commands all work on 2026-11-29; this operator report is distinct from simulated-session tests.
- [x] Verify the delivered destination/query-state wiring and transfer populated discovery acceptance to M13A. **Owner-directed transfer, 2026-11-29:** existing checks cover selected-release/setup/source links, CLI/docs routes and the actual Components-link-to-filter-rail selection. M13A must wire and test landing browse links against its Agent Packages, Components and Templates group blocks, defaulting to scoped Trending (or a truthful low-activity fallback). This does not claim populated no-query journeys already work.
- [x] Verify homepage copy against actual standard version and available Runner support. **Verified in M12A:** APDS 1.0.0 reference, qualified portability, Tool `run` versus Agent Harness semantics and supported-standard preflight gating; no invented Developer Agent or named framework support.
- [x] Capture desktop/tablet/mobile screenshots; Claude review layout and category meaning. M12A captures/visual approval remain; M12B adds representative before/after and focused-control captures plus a passing 20-state browser report under `assets/m12b`. Owner keyboard and real signed-in checks passed. Zack confirmed independent Claude review passed with no findings on 2026-11-29. Zack confirmed all hosted CI passed on 2026-11-29; M12B is complete.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Preserve existing AgentPM brand palette, typography, floating panels/gradients and responsive UX; borrow diagrams/information density from `assets/*-structure.png` and layered feel from `assets/*-layered.png` without copying their styling or invented integrations.
- Wire real Explore/Agent/package-doc destinations; confirm no disabled signup/navigation regression or reliance on a currently nonexistent AgentPM Developer Agent.
- Verify responsive/mobile, keyboard, accessibility, signed-in/out, no featured data and realistic long package descriptions; create side-by-side screenshots and initial developer comprehension walkthrough.
- Record D08 final design decisions; Claude reviews category clarity, copy accuracy, mockup consistency and real-data behavior.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 12C: Make Global Navigation and Scroll Restoration Predictable
> **Scope note:** Fix inconsistent arrival positions and application-caused post-arrival jumps across the website, especially mobile Back/Forward gestures. This is a global behavior milestone, not a package-page patch or visual redesign.
> **Implementation notes:**
> - **Owner addition, 2026-11-29:** see the [navigation/accessibility plan](website-navigation-accessibility-plan.md). Reproduce and measure the reported pre-existing problem before selecting a solution. No root cause is assumed from source inspection alone.
> - **Dependencies:** M8B.1 shared shell and existing M9/M10 package anchors; execute after M12B and before M13A. Later route milestones adopt this contract and extend its regression matrix. Preserve Stage 1 search/filter/history/cursor behavior and public/private boundaries.
> - **Decisions:** D22. **Acceptance:** S2-AC-23.

**Status: M12C complete.** Implementation, local verification, independent restoration review and all hosted CI are complete. Remaining real-device/native acceptance is explicitly transferred to the existing Release Band 4 post-production gate; it is not claimed as performed or waived. S2-AC-23’s final native acceptance remains open until that release gate is verified.

**Implementation checklist**

- [x] Inventory scroll owners: Next/native history restoration, AppLink/router push/replace, hash and package-anchor effects, tab/version/query changes, focus scrolling, sticky measurements, browser scroll anchoring and delayed content/layout.
- [ ] **Deferred native acceptance — Release Band 4:** Reproduce the global problem with recorded routes, device/browser, navigation intent, timing and repeat rate. **Owner clarification, 2026-11-29:** on a real Pixel, the same link → destination → swipe-back sequence between the same pages can restore correctly once and land far away on the next attempt. Treat this as intermittent; a single successful return is not evidence of a fix. Include mobile swipe-back; distinguish client navigation, full document history and persisted browser-cache returns.
- [x] Record D22's navigation policy: new pages start at top; fragment links reveal their targets below sticky surfaces; Back/Forward restores each entry's reading position and relevant UI state, even when the historic URL contains a fragment.
- [x] **Owner clarification, 2026-11-29: activating a package-detail tab aligns the start of that tab's content below the global header and applicable sticky identity/tab bars.** Apply to all eight kinds and their available tabs, including reactivating the current tab. A new tab click does not inherit another tab's offset or revive an old offset; Back/Forward between tabs still restores the saved reading position. Preserve explicit fragment/deep-link intent and keyboard focus semantics.
- [x] Define and test separate policies for query/filter/pagination and version changes, reload and tab refocus. **Owner clarification during implementation:** Next/Previous should show the start of the new catalog results; browser Back should restore the old reading position. Do not reset all URL changes indiscriminately or create history entries just to move scroll.
- [x] Prefer correcting competing effects and unstable layout within existing Next/native behavior. If custom restoration is necessary, document ownership, entry identity, bounds/cleanup and why it will not override native persisted restores or the user's subsequent scrolling.
- [x] Prevent application-controlled wrong-position first paints followed by corrective scroll. Reserve delayed layout where needed and coordinate target availability/restoration without arbitrary timeouts, repeated retries, hidden/blank pages or disabling browser cache.
- [x] Preserve anchor disclosure opening, selected-version identity, sticky offsets, accessibility focus, forms and nested code/row scroll containers; do not turn history restoration into forced focus or scrolling inside the wrong container.
- [x] Implement navigation/scroll traces and regression journeys on representative landing/catalog/namespace/detail/docs/APDS/account routes. Include revisiting the same URL as distinct entries, long/short pages, cold/warm cache, slow data/fonts/images, missing targets and user scrolling during load.
- [ ] **Deferred native acceptance — Release Band 4:** Establish a repeated baseline and post-fix reliability run for the original identical page-pair/start-position sequence: at least 30 automated round trips per available browser and at least 10 native gesture round trips on the real Pixel and iOS Safari device. Predeclare any additional counts/variants from the observed failure rate. Keep unchanged cycles separate from controlled cache/timing/history variants; repeat in fresh and reused sessions. Record attempts, failures, per-cycle expected/actual position and first-paint/settling traces; retain failing attempts rather than rerunning until one passes. Zero observed application-controlled restoration failures is required in the declared acceptance runs, without claiming universal proof. Unavailable native-device runs remain explicitly unverified.
- [ ] **Deferred native acceptance — Release Band 4:** Verify Chromium, Firefox and WebKit plus real Pixel/Android and iOS Safari swipe-back/forward, recording the actual device/OS/browser versions, at narrow/tablet/desktop widths. Retain filmstrip/video and coordinate/layout traces from arrival through settling, not just final positions. Record unsupported/unexecuted device cases explicitly.
- [x] Update feature-local navigation guidance where behavior changes; carry route-specific adoption/regression tasks into M13/M14 and the Release Band 4 smoke check.
- [x] Have Claude independently review restoration ownership, race conditions, first-paint evidence and regressions. **User-reported 2026-11-29:** Claude confirmed ownership is correctly bounded, the two documented races have correct fixes, and first-paint behavior is supported by layout effects and traces.
- [ ] **Deferred native acceptance — Release Band 4:** Have Zack verify the original mobile symptom on the real Pixel; independent review does not close this acceptance gate.

**Owner-directed sequence — 2026-11-29:** Run M12C hosted CI first. Real-device verification is unavailable before production deployment and is explicitly deferred to the post-deployment Release Band 4 gate below. This does not block CI/code handoff or the deployment needed for validation; native acceptance and final sign-off remain open until actually performed.

**Builder evidence:** [D22 ownership and reproduced races](m12c-d22-navigation.md), [verification and remaining acceptance](m12c-verification.md), and [native-device runbook](manual-tests/m12c-navigation.md). Local result: 920 web tests (including the direct-guard review follow-up), 120 repeated round trips and 107 matrix cases pass; one WebKit reload limitation is independently reproduced in script-free HTML and remains a native Safari disposition. Claude’s restoration ownership/race/first-paint review is complete (user-reported 2026-11-29). All hosted CI passed (user-confirmed after the API Card repair). The post-production Pixel/iOS gesture gate and owner acceptance remain open.

**Binding requirements:** `spec.md` global navigation requirement and [the policy table](website-navigation-accessibility-plan.md#m12c-predictable-scroll-and-history). No schema/API/SDK changes, new routing infrastructure or unconditional post-paint scroll reset.

**Verification:** Standard per-milestone evidence plus T-WEB-13/14; native gesture acceptance requires a real device, not mobile viewport emulation.

**Exit gate — complete with owner-approved release deferral:** Intent-specific implementation/local evidence, independent review and hosted CI pass. Unexecuted native checks remain explicit Release Band 4 requirements; completion here does not claim native-device acceptance or close S2-AC-23’s release gate.

## Milestone 13A: Reorganize Explore and Enrich Every Kind of Search Card
> **Scope note:** Make Explore a category-aware discovery experience while leaving Stage 1 search correctness and deterministic ranking intact. Outside this milestone: new relevance algorithm, recursive popularity scoring or AI search.
> **Implementation notes:**
> - No-query `/explore` is data-driven discovery. A text query remains Stage 1 result ranking. Grouping kinds in UI must not alter persisted machine kind or break URLs/cursors.
> - **Before enabling no-query filtered browse:** Stage 1 M2's faceted filters run JSONB predicates (`jsonb_each`, `jsonb_array_elements_text`, `jsonb_array_length`) inside the `base` CTE with no expression indexes, and today they rely on the required text query narrowing the candidate set first. Removing that requirement makes them scan the full search index. Add expression indexes or denormalized filter columns before turning on no-query browse for these facets — see `TODO(M13A)` in `agentpm-api/app/tools/application/search.py` (`_PACKAGE_FILTER_SQL`).
> - **Dependencies:** Stage 1 M1–M4 discovery; M11A featured; M8B cards; M12C navigation/history contract. **M8B.1 global shell and layout system — adopt it, do not fork it.** This milestone consumes the shared header, page canvas, section card, kind tokens, grid primitives and footer; it must not create a second implementation of any of them. Use `assets/mocks/chatpgt-updates/02-explore-approved.html`, its embedded notes and the design handoff. The shared shell and current production tokens remain authoritative.
> - **Decisions:** D11. **Acceptance:** S2-AC-14, S2-AC-15.

**Implementation checklist**

- [x] Adopt M12C/D22 scroll intents in the reorganized Explore routes; retain new-query top, filter position, Next/Previous results-start and per-entry Back/Forward. Extend the repeated first-paint regression to the new category blocks.


- [x] Build the Explore package row as a shared component for reuse by namespace catalogs in M13B. Keep exact package/version identity, kind-specific metadata and relationship/evidence semantics in that shared row; route-specific controls remain with each catalog. Owner clarification 2026-11-26: no separate namespace mock is needed to reuse the row treatment.

- [x] Group Kind facet into Agent Packages, six Components, Templates and Namespaces.
- [x] **Add three artifact-group shortcuts of equal visual weight** — Agent Packages, Components, Templates — that invoke the **same real filter state** rather than a second parallel filtering system. Namespaces stay separately searchable and are **not** a fourth group, nor covered by any claim that results are installable.
- [x] **Own the landing-to-Explore discovery journeys transferred from M12A/M12B (owner decision, 2026-11-29).** Wire the homepage's Agent Package browse links, six-kind Components link and Template browse fallback to the same URL/filter state as the approved mock's three top-level Agent Packages / Components / Templates blocks. Each no-query entry selects its matching block and defaults to Trending within that group; Components selects all six Component kinds, excluding Agents/Templates/Namespaces. Apply a truthful scoped low-activity fallback where needed. Exact selected-release/detail/setup links stay exact; do not replace them with generic browse links. Test populated public results without entering a query, correct group/count/heading/sort state, direct URL/reload/back-forward, visibility and empty/error cases, plus the actual homepage-link click into each group. Keep query-bearing relevance and Stage 1 cursor behavior intact; satisfy the no-query facet scalability prerequisite above before enabling this.
- [x] **Use neutral monochrome category marks for the group shortcuts**, never generated per-package identity gradients, which belong to named packages only. A combined six-in-one Components glyph was **rejected as illegible at small size**; the approved mark is a three-shape collection (square + ring + overlapping tiles) for independent building blocks. It must not be the Tool icon alone, which would misrepresent every Component as a Tool. Templates use the folded-corner concept, which still requires an actual component to be created (see M8B).
- [x] **Derive the heading and description from the active filters, not from which shortcut was clicked.** The default "Agent Packages, Components, and Templates in one list" message must change when any group or individual kind is selected, and keep changing as the selection changes. Counts are truthful and scoped to current filters.
- [x] Preserve each underlying kind/filter value and URL query parameter interpretation.
- [x] Show accurate grouped result counts and labels for selected filters.
- [x] **Build the no-query `/explore` as a populated, browsable cross-kind Trending list in the same row language as search** — not a featured-Agent-first card gallery (superseded 2026-11-25). Use genuine live Registry ranking with a truthful low-activity fallback. The approved mock previews a subset of real captured `q=zack` items sorted for demonstration; **that order is not a verified registry-wide ranking and must not ship as one**. Curated Featured, if it appears on other routes, stays visibly distinct from measured Trending and never inherits dependency metrics.
- [x] Keep curated Featured separate from measured Trending and publisher pins.
- [x] **Render search results as full-width rows, not a 2-up card grid.** Operator-confirmed 2026-11-23 against the real 52-result response for `q=zack`; `assets/mocks/explore-rows.html` was the chosen treatment and `assets/mocks/explore-page.html` is retained as the rejected alternative so the comparison is not re-litigated. Both are **historical provenance only** — the decision was carried into the approved `assets/mocks/chatpgt-updates/02-explore-approved.html`, which is the reference to build from. `spec.md` §9.1 and §13 are amended to match — the old "2-up search result" card variant no longer applies. Structural reasons, in priority order: names form a **single scan column**; installs and dates occupy a **true right-aligned grid track** and so compare without the eye zigzagging, and without the `flex`/`mt-auto` workaround a 2-up grid needs to align them at all; one hairline-divided container replaces twenty bordered boxes; the full width absorbs the per-kind metadata on the title line instead of forcing a fifth stacked row. **The no-query state uses the same rows** (operator-confirmed 2026-11-25, reversing my earlier recommendation to switch to a card gallery there). The reason is positioning, not layout: an Agent Package is the category anchor on *Landing*, not a privileged ranking on Explore, and someone who uses AgentPM only for Tools must get an equally good discovery path. One row language across both states.
- [x] **Carry kind on a colour rail at the row's leading edge**, in the existing kind token, alongside the kind chip and the identity mark. The rail is the only kind signal that works peripherally: scrolling a mixed result set shows its kind distribution without anything being read or counted. Do **not** tint the whole row — and replace `TemplateCard`'s current hash-selected tint (one of cyan/emerald/amber/rose/indigo/sky) with the single emerald Template token, since four of those six collide with other kinds' tokens and one is the reserved `Signed` sky.
- [x] **Clamp result descriptions to two lines from `sm:` up and three below it.** Measured on the real result set at the real widths: two lines show 20/20 descriptions in full on desktop with only 5 rows needing the second line, while one line shows 2/20 on mobile. Single-line `truncate` is the wrong default and was the only genuine objection to rows before it was measured.
- [x] Enrich the Agent Package result row with real composition/Loop summary.
- [x] **Enrich Tool/Skill/Knowledge/Memory/Profile/Loop/Template rows with kind-specific metadata, all of which is already in the search payload** — nothing here needs new API work, and the approved `assets/mocks/chatpgt-updates/02-explore-approved.html` renders each from live data. One parallel label-plus-chips grammar: Agent `Composed of` from `manifest.tools/skills/knowledge/memory/profiles/loop`; Tool `Exposes` from `inputs.properties.action.enum` and `environment.vars`; Skill `Uses` from `manifest.tools` plus `skill.references`; Loop `Phases` from `loop.phases` rendered as an ordered flow (`inspect-issue → draft-comment → resolve-or-handoff`), which teaches what a Loop is better than any prose on the page; Profile `Role` from `profile.identity.role`; Memory `Retrieval` from `memory.spaces` and `memory.operations`; Template `Stack` from the literal `template.stack` and `template.use_case` fields; Knowledge `Mode` from `knowledge.mode`. Before this, six of eight kinds were informationally identical — name, version, description, kind chip, Signed, license, installs, date — with only the chip colour differing.
- [x] **Give Explore a visible page header that names the category.** The route currently renders only `<h1 class="sr-only">`, which assumes arrival via the landing page; someone who uses global search lands here cold and meets nine unexplained nouns with no anchor, and the facet rail teaches the Agent Packages / Components split only structurally, through indentation, in the place people go to filter rather than to learn. State the two-tier model in words and offer it as the first filter: eyebrow naming Agent Package Management, a visible `<h1>`, and the approved lede describing complete Agent Packages and independently reusable Components. **Owner clarification 2026-11-30:** omit the extra standalone-installability sentence here; retain that meaning in the taxonomy and feature-local documentation.
- [x] **Put the facet counts on the facets.** `totals_by_type` is already in the search response and is currently rendered only as a flat text run above the results (`Tools: 20 Agents: 3 Skills: 4 …`). On the rail checkboxes those same numbers turn the filter list from a guess into a map; remove the duplicated text row.
- [x] **Collapse the kind-specific filter groups by default.** `kindInPlay()` returns true whenever "All Artifacts" is selected, so the default rail renders every conditional group at once — roughly 45 controls before the user has narrowed anything. Agent-includes, Tool runtime, Skill compatibility, Knowledge mode, Memory retrieval and Template are only meaningful after a kind is chosen: render them as labelled, counted disclosures, collapsed by default and auto-expanded when their kind is the only one selected. "Artifact type" and "More filters" stay open, being cross-kind.
- [x] **Build the active-filter chip row** that `app/explore/layout.tsx` already carries a commented-out TODO for (`<FilterChip label="lang: python" />`). Without it the only record of what is narrowing the result set is the rail, which is off-screen on mobile and scrolled out of view on desktop.
- [x] Use absent/unknown field fallbacks instead of invented attributes. Verify with the two real Tools that have neither actions nor environment variables (`@zack/native-release-check`, `@zack/release-check-5f7d58034c75`): their rows must omit the metadata line entirely rather than render an empty label.
- [x] **Decided 2026-11-25: no `Signed` badge on result rows.** All 52 results in the live sample are signed, so the badge currently differentiates nothing and costs a chip position on every row. Retain the optional Signed filter under More filters, and retain signing evidence on package detail. An absent badge is **not** absent evidence and must not read as unknown. Revisit once third-party publishers make the signal discriminating.
- [x] **Consider a "used by" relationship on Component rows, and treat it as backend work.** Page 1 of `q=zack` contains `@zack/devwork-copilot` together with five of its six Components, listed as unrelated peers — the page is showing an Agent Package and most of its parts while teaching nothing about the relationship, which is the single largest missed explanation on the route. The search payload has no reverse-dependency field (an Agent's manifest lists its Components; a Component does not know its dependents), so this needs an API addition and is **not** free card design. When it ships it must read as supplementary context, never as the Component's identity: Components are independently installable artifacts, and framing one as "part of an Agent" contradicts the reusable-building-block positioning the page header states.
- [x] Preserve relevance sorting for text searches; do not force Agent-first ranking.
- [x] Preserve Stage 1 pagination/cursor/history/filter URL state.
- [x] Improve context-specific no-results CTA without hiding clear filters.
- [x] Test public/private visibility, no-query, query, kinds, empty/error/loading and long names.
- [x] Test tiny catalogs and a mix of exact and fuzzy matches.
- [x] Claude independently compares results/order with Stage 1 known-good behavior. User confirmed item 42 and the full review passed with no findings: unchanged ORDER BY/ranking expression, inactive facets preserve membership, kind-scoped AND/OR semantics remain intact, no Agent-first boost, and the new index follows the existing Trending order.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Group kind filters/facets/UI counts as Agent Packages / Components (six kinds) / Templates / Namespaces while preserving actual backend kind constants, existing deep link query params, URL history and search semantics.
- Make no-query `/explore` the approved populated cross-kind Trending row list with Component and Template pathways and an honest low-activity fallback. The older Featured-gallery wording is superseded by D11; global editorial Featured remains the landing placement. Query-bearing Explore must keep Stage 1's deterministic relevance, pagination, facet combination and visibility.
- Expand kind-specific result summaries using existing trustworthy metadata: Agent composition; Tool runtime/target; Skill capabilities/dependencies; Knowledge mode/corpus; Memory spaces/retrieval; Profile identity; Loop phase/archetype; Template stack/use case/surfaces; anonymous users should see only public data.
- Align package-detail breadcrumbs, search labels/status, catalog taxonomy, loading/no-result/error states, filters and footer copy with new category. Stage 2 may add copyable “build something like this” idea prompts, but only active AgentPM Developer destinations when Agent is actually available.
- Regression suite for no-query Explore; text relevancy and stable sort with/without filters; public/private mixed; missing curated items; namespace-specific card/pin result order; back/forward and cursor navigation; long labels and responsive layout.

**Builder evidence:** [M13A verification and D11 decision](m13a-verification.md). Automatic low-activity discovery selects the existing Newest option; explicit Trending remains available and is honored. Kind-specific URL facets are retained, with chips shown only while their section applies. Global-header query drafts clear on route changes (owner clarifications, 2026-11-30). Used-by was considered and deferred pending an authorized reverse-dependency contract. Local migration, automated, parity and browser evidence are recorded. Independent Claude review, including item 42 Stage 1 parity, passed with no findings (user-confirmed). Final owner visual sign-off is approved (user-confirmed). Registry CI exposed psycopg 3 NULL-parameter inference; explicit SQL casts and both-driver regressions now pass locally, with the follow-up recorded in the verification. All hosted CI passed after the driver fix (user-confirmed). **M13A is complete.** Production deployment/native-device checks remain Release Band 4 requirements.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 13B: Update Namespace Publisher Catalogs to Match Category Hierarchy
> **Scope note:** Organize each publisher page as a clear catalog of Agent Packages, Components and Templates while preserving Stage 1 namespace features. Outside this milestone: new namespace search implementation and Agent-only pinned policy.
> **Implementation notes:**
> - Namespace Owner/Admin pins can highlight any supported artifact kind. Namespace-scoped searches share the same service as Explore, with hard server constraint.
> - **Dependencies:** Stage 1 M5 scoped discovery/pins; M13A category cards. **M8B.1 global shell and layout system — adopt it, do not fork it.** This milestone consumes the shared header, page canvas, section card, kind tokens, grid primitives and footer; it must not create a second implementation of any of them. Use `assets/mocks/chatpgt-updates/05-namespace-catalog-final.html`, its embedded notes, and `05-namespace-catalog-final-design-notes.md`; the existing production shell, tokens and typography win when the mock differs. The owner explicitly selected these references for M13B.
> - **Decisions:** D11. **Acceptance:** S2-AC-14.

**Implementation checklist**

- [x] Keep namespace catalog links and controls on M12C/D22 navigation ownership; verify pin/filter/cursor history and reading positions after layout changes. Builder verified filter/cursor/detail history and retained the existing in-place pin refresh. Zack confirmed the real signed-in pinning, moving and removing flow looks good (2026-12-01); this is operator-reported smoke acceptance, separate from automated role/trace tests.


- [x] Decide namespace catalog density in this milestone against real data. If rows are adopted, reuse M13A’s shared package-row presentation; keep authorization, filters, pins and catalog controls around it rather than forking a namespace row. Owner clarification 2026-12-01: the final namespace mock and handoff now exist; the catalog must reuse the real Explore controls/state/rows rather than a parallel implementation.

- [x] Show Agent Packages and Components/Templates as understandable catalog groups.
- [x] Preserve Stage 1 scoped search, facets, sort, URL state and pagination.
- [x] Preserve Owner/Admin pin management for any eligible kind.
- [x] Render pins with shared enriched card primitives where practical.
- [x] Render accurate type summary/counts rather than generated peer-kind word salad.
- [x] Ensure recent-activity entries lead to useful artifact/version destinations.
- [x] Use correct signing/attestation wording for namespace security policy.
- [x] Keep publisher identity/permission controls unchanged.
- [x] Test no pins, some pins, invalid/yanked pins and mixed visibility.
- [x] Test anonymous pages versus Owner/Admin management states.
- [x] Compare equivalent namespace query results to filtered Explore for semantic consistency.
- [x] Claude checks there is no private data leakage or type-priority distortion. User confirmed independent review passed with no findings on 2026-12-01.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Adjust namespace pages to showcase Agent Packages, Components and Templates while respecting owner/admin pinned **any-kind** selections and Stage 1 scoped search, sorting, pagination and namespace-signing semantics. Improve Recent Activity click-through only if trivial and correctly grounded.
- Record D11 and any DTO change against Stage 1 shared result API; Claude checks no arbitrary Agent sort boost and no private data leakage.

**Builder evidence:** [M13B verification and D11 adoption](m13b-verification.md): 998 web tests; 1,084 Registry tests plus 485 subtests; 75 final browser checks including 30 repeated Back journeys. Explore controls/results and the existing identity measurement are shared. Owner refinements for the scope pill, top link, full-width activity and aligned pin footers/retained buttons are included. An existing local namespace-counter/search-index discrepancy (68 versus 70) is recorded without silently repairing data. Independent Claude review passed with no findings and final owner visual acceptance is approved (user-confirmed 2026-12-01). Zack also confirmed signed-in pinning/moving/removing works (2026-12-01). All hosted CI passed after the cross-spawn lockfile fix (user-confirmed 2026-12-01). **M13B is complete.** Deployed/native-device checks remain Release Band 4 requirements; the local counter/index observation is retained.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 14A: Publish a Deeper Agent Package Management Explainer and Shared Terminology
> **Scope note:** Give the category its own focused explanation while making all shared website chrome identify AgentPM and artifact kinds correctly. Outside this milestone: misleading industry-standard claim and generic global rename of machine fields.
> **Implementation notes:**
> - Prefer `/agent-package-management` for why/the mental model and `/standards/agentpm/1.0.0` for normative technical rules. The homepage remains AgentPM-first.
> - **Dependencies:** M12 homepage, M8A normative APDS reference; Stage 1 M7 SEO. **M8B.1 global shell and layout system — adopt it, do not fork it.** This milestone consumes the shared header, page canvas, section card, kind tokens, grid primitives and footer; it must not create a second implementation of any of them. The `-layered` mockups govern structure/layout only (see `spec.md` §9.1); production tokens and §12–§15 copy still win.
> - **Decisions:** D18. **Acceptance:** S2-AC-17.

**Implementation checklist**

- [x] Write product-focused explanation of developer reuse problem and common alternatives.
- [x] Define Agent Package versus six Component kinds versus Template.
- [x] Explain APDS semantics, Manager, Registry and compatible Runner without overpromising support.
- [x] Explain why this differs from copying Git repos or packaging individual Tools.
- [x] Link to real install/run/build flows and versioned APDS technical page.
- [x] Audit top nav, footer, breadcrumbs, category naming and search prompt language.
- [x] Replace product-controlled Agents labels with Agent Packages when referring to artifacts.
- [x] Retain Agent where referring to acting runtime behavior or machine `kind: agent`.
- [x] Avoid inflating unverified claims such as `works in every framework`.
- [x] Check meta title, H1/H2 and internal-link labels for category terms.
- [x] Capture anonymous reader comprehension feedback and necessary copy changes. Completion confirmed by the user on 2026-12-01; copy refinements are recorded in verification.
- [x] Record D18 route/design/claim rationale and Claude editorial review. User confirmed Claude review passed with no findings on 2026-12-01.

**M14A builder evidence — 2026-12-01:** [Verification and D18 rationale](m14a-verification.md)
record the `06` HTML/comments/handoff mapping, shared primitives, truthful public
selected-version example, cross-site terminology/claims audit and scoped docs
link. The owner requested contextual homepage/Explore/docs links and **About** in
the Develop footer; no primary-nav destination was added. Web tests pass **1,007
tests / 129 files**, with typecheck, lint (five existing warnings), production
build, formatter and MDX/source-link checks. Twelve local production-browser
cases cover three engines at 320/390/768/1440, matching Landing's top gap and
checking overflow, anchor clearance and homepage return. D18 rationale is
recorded. **Claude review passed with no findings and owner visual inspection
passed**, both user-confirmed on 2026-12-01. The user also confirmed the reader
comprehension/copy item complete. **All hosted CI passed**, user-confirmed on
2026-12-01. **M14A is complete.** No M14B/M14C checklist item is closed.

**Owner refinement follow-up:** Restore the mock's Problem grid, preferred copy,
inset handoff visual, execution subtitles/bullets and ecosystem grid. Use the
selected example's generated identity in both illustrations; simplify the starter
command treatment; add the passive active-section marker and full-width hero
divider. Desktop ecosystem cells have equal heights and bottom-aligned example
links. The compact subtitle and illustration typography follow the owner's
feedback. Refinement suite: **1,008 tests / 130 files**, plus **16 focused tests**
after final visual/copy changes. See updated [verification](m14a-verification.md)
and `assets/m14a/refinement/` for current-source evidence; first-pass evidence is
retained separately.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Add a concise deeper category explainer, **prefer** `/agent-package-management`, linking to AgentPM Manager/Registry/Harness product actions, APDS normative route, portable Agent composition and the main competitor/status-quo problem; AgentPM remains hero product, not generic standards site.
- Audit shared navigation, mobile chrome, breadcrumbs, footer, pricing, metadata titles/descriptions, H1/H2, internal links, OG previews, and social snippets for Agent Package vs Component vs Agent acting-entity usage. Avoid blind global renames and route breaks.
- Review security/legal honesty of “standard”, “open”, “framework-independent”, “works everywhere”, “verified”, runtime provider and category adoption claims; no unproven universal compatibility or fake third-party endorsement.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 14B: Align Pricing and Account Copy, SEO Semantics and Shared Navigation
> **Scope note:** Carry consistent product/category terminology into pricing, both modes of `/signIn`, social/search metadata and reusable site navigation. Preserve the approved pricing/sign-in/sign-up layouts and functional behavior. Outside this milestone: visual or authentication redesign, security implementation, checkout, entitlement enforcement or plan pricing changes; no new SEO engine.
> **Implementation notes:**
> - Keep existing Free/Pro/Team behavior. Fix only copy and public access explanation; preserve Stage 1 canonical/sitemap/robots behavior.
> - **Owner direction — 2026-12-07:** Pricing, sign-in and sign-up already fit the Stage 2 design language. Their existing visual designs are approved as the baseline; no new mocks or extended redesign cycle is needed. Apply the surgical copy guidance below using the established shared shell, footer, typography, colors and form presentation. Keep the substantive engineering effort on SEO/sitemap reliability and package-specific social/search images.
> - Treat this as three workstreams: **copy and terminology** (including the small authentication-page subsection), **SEO and sitemap reliability**, and **package-specific social/search images**. Inspect already-landed M11B/M14A work before implementing overlapping items; reuse it and verify remaining gaps rather than building another renderer or SEO system.
> - **Dependencies:** M14A category story; Stage 1 M7 SEO and **Stage 1 M10A** analytics (Stage 1 M10B is CLI telemetry and is not a dependency here). **M8B.1 global shell and layout system — adopt it, do not fork it.** This milestone consumes the shared header, page canvas, section card, kind tokens, grid primitives and footer; it must not create a second implementation of any of them. The `-layered` mockups govern structure/layout only (see `spec.md` §9.1); production tokens and §12–§15 copy still win.
> - **Decisions:** D18. **Acceptance:** S2-AC-17.

**Implementation checklist**

- [x] Carry M12C/D22 navigation intents into changed category/pricing/docs links and extend arrival/Back anchor checks without adding a second scroll effect.

### Copy and Terminology: Pricing and Shared Navigation

- [x] Preserve the current pricing layout, three plan cards, comparison table, prices and headline **“Simple pricing. Always free to start.”** Do not add longer feature lists merely to differentiate the cards visually.
- [x] Make the pricing introduction explicit: **“Publish and install public Agent Packages, reusable Components, and Templates for free. Upgrade to Pro for private personal namespaces, or Team to share private packages within your organization.”** Confirm this wording against existing plan rules without changing them.
- [x] Keep the account-creation action appropriate for publishers, and add a quiet secondary **“Explore public packages”** link beneath the introduction with **“No account required to browse or install”**. Use the existing public Explore destination; do not add a competing prominent CTA button or imply that anonymous users can publish.
- [x] Update the Free card's **“Public namespaces for all your packages”** bullet to **“Public namespaces for Agent Packages, Components, and Templates.”** Keep the rest of the useful, concise comparison.
- [x] Describe paid private namespaces and shared internal Team work accurately.
- [x] Tighten Team copy to **“Private organization namespaces and role-based access for teams sharing internal Agent Packages and Components.”** Do not imply a dedicated Registry instance. M14A already removed the “building shared internal registries” phrase; refine the current wording rather than assuming the older copy is still present.
- [x] Replace **“Shared access to all private packages”** with **“Share private packages with authorized team members.”** Preserve the existing namespace and membership authorization boundaries.

### Authentication Page Copy & Visual Consistency

- [x] Cover both sign-in and sign-up modes of `/signIn`. Preserve the existing two-column layouts, breathing room, form surfaces and shared shell/footer. Do not add marketing panels, Agent Package diagrams or another onboarding wizard.
- [x] Replace the Tool-centric sign-in subtitle with **“Sign in to manage your packages, namespaces, access tokens, and account settings.”** Generic *packages* is intentional here; do not enumerate every artifact kind in account-management copy.
- [x] Replace the sign-up introduction with **“Create an account to publish Agent Packages and reusable Components, manage namespaces, and control access.”**
- [x] Add a restrained sign-up clarification near the introductory text or form: **“You don’t need an account to browse or install public packages.”** Provide a clear public browsing route without changing the form flow.
- [x] Remove speculative **“SSO (coming soon)”** and **“Passwordless (coming soon)”** badges from both modes. Retain an MFA indicator only if it accurately describes the currently available authentication experience. Remove **“Secure by default”** or use the neutral **“AgentPM account”** label; do not introduce a new security guarantee or implement additional authentication capabilities.
- [x] Preserve the working GitHub, Google, email/password, account-creation and sign-in flows as configured. No provider, session, credential, MFA, redirect/return-target or authentication-logic changes.
- [x] **Owner amendment, 2026-12-07:** All signed-out global-header variants have one **Sign in** link to `/signIn`; remove the separate Sign up destination. Retain account creation and the return-to-sign-in link in the existing forms, and preserve the authenticated avatar/profile variant. Mode-link destinations and authenticated/anonymous header presentation are held by native tests.
- [x] Record focused form regression evidence and acceptance disposition: native tests cover existing labels, accessible names, keyboard order, errors and mode navigation. Zack approved visual inspection and reported auth looks good and works (2026-12-07). **Owner-approved deferral:** the deployed live auth-form smoke, including mobile/desktop focus visibility, is tracked in Release Band 4 below; it is not claimed as executed. The broader site-wide accessibility audit remains M14C.

### SEO and Sitemap Reliability

- [x] Audit homepage, Explore, category page, namespace, package details, pricing and both authentication modes' metadata/copy. Preserve account-route noindex rules and avoid making sign-in/sign-up indexable just to add category terms.
- [x] Use unique descriptive titles/H1/H2 and category-related anchor text.
- [x] Check canonical behavior for new routes and parameterized Explore URLs.
- [x] Validate OG/social images have truthful public selected-version data.
- [x] **Decide whether the `pages` sitemap should still fail whole when the docs API is unavailable.** Noted during M14A review, 2026-12-01; pre-existing, not introduced by that milestone. `agentpm-web/src/lib/sitemap.ts` builds the `pages` child map by first fetching docs versions and each version's sidebar, and throws on either (`Sitemap docs versions unavailable` at line 22, `Sitemap docs sidebar unavailable` at line 26). `src/app/sitemap/[id]/route.ts` awaits `getSitemapEntries` with **no try/catch**, so the throw propagates and `/sitemap/pages.xml` returns **500** rather than a partial map. The blast radius is wider than docs: that one map also carries every static route — `/`, `/agent-package-management`, `/pricing`, `/explore`, `/blog`, `/privacy`, `/terms`, `/status` — plus every `APDS_CATALOG` path including `/standards/agentpm/1.0.0`, and the blog slugs. So a docs-API hiccup makes the category page and the APDS reference undiscoverable for as long as it lasts, and crawlers see an error rather than a shorter list. The `registry-N` maps are unaffected, being served from a separate backend source. Fail-loud is a defensible choice — a silently shrinking sitemap is its own hazard — but it is currently implicit rather than decided. Either keep it and say so in the code, or degrade: emit the static and catalog entries, omit only the section that failed, and surface the failure through logging rather than a 500. Settle it here because this milestone owns sitemap and crawlability, and because the category route added in M14A now depends on that map for discovery.
- [x] **Verify whether `src/app/head.tsx` is dead code before relying on anything in it.** It holds the only structured data in the codebase — a site-level `WebSite` + `SearchAction` JSON-LD block — but `head.tsx` was a Next 13 beta convention **removed in 13.2** in favour of the Metadata API, this project is on Next 15.5.28, `layout.tsx` uses `export const metadata`, and nothing imports the file. Confirm with a live `view-source` or fetch of the rendered HTML rather than by reading the file. If it is dead, that site-level structured data is currently shipping to nobody and must be reimplemented through the Metadata API or a rendered `<script type="application/ld+json">` before any search-presence claim is made.
- [x] Exercise docs-version and docs-sidebar outages and hold the chosen sitemap policy with tests. Verify the effect on static/category/APDS/blog entries and the independence of `registry-N` partitions; if degrading, expose the source failure through existing logging rather than silently treating a partial map as complete.
- [x] Keep new route indexing intentional; no crawl explosion from filters.

### Package-specific Social and Search Images

- [x] **Audit and complete package-specific OG and Twitter images using the existing M11B Card integration.** `src/lib/get-seo.ts` already passes a selected-version `packageCardImagePath` and `packageCardAlt` into `publicMetadata`; do not assume every package still uses the generic `/og.png` or implement a second renderer. Verify actual rendered metadata and image responses across all eight artifact kinds, fill genuine gaps, and reuse the selected public version for name, generated identity, version and applicable package information. Keep public-only eligibility checks and private-package non-disclosure. Image content must not imply verification, conformance or runnability.
- [x] **Understand that Google Search does not read `og:image`, and wire the separate mechanism it does read.** Social unfurls use `og:image` and Twitter uses `twitter:image`, but Google selects search thumbnails from **page content and structured data**. Add per-package `schema.org` structured data to the package detail routes exposing name, description, version, publisher and an `image`, and set the **`max-image-preview:large`** robots directive — without it Google typically shows a small thumbnail or none, wasting whatever image is supplied. A dynamically generated image is entirely acceptable to Google; what it requires is a stable, crawlable URL returning a real image with the correct content type, which `robots.ts` already permits.
- [x] **Use a thumbnail-appropriate image variant for search, not the dense shareable Card.** Google thumbnails render small and are often cropped toward square, so a full card — name, version, six component counts, install command — becomes an unreadable smudge at that scale. Expose a simpler high-contrast variant from the same renderer as a parameter on the same endpoint, rather than building a second system or shipping the dense card into search results. Verify at actual thumbnail dimensions, not at full size.
- [x] **Confirm the image endpoint survives crawl load.** Googlebot will request the image across every package route, so the caching and rate limiting specified in M11B stop being optional once structured data points at a generated image. Check cache headers, measure cost per render, and confirm private-namespace packages return no image and disclose no existence to a crawler. Exercise a synthetic catalog from one client identity using paced requests and bursts across **different package IDs**, with cold renders, warm images and conditional requests. Warm PNGs still perform anonymous Registry eligibility reads, so they still consume the shared `public_read` budget (currently 30/second and 1800/minute); do not assume render-cache hits bypass it. Record throughput, latency, cache hits, upstream 429s, PNG 503s, retry headers and recovery after the window resets; distinguish upstream throttling from render-concurrency saturation. Include traffic to other public-read routes because they share this budget. Use a local/staging fixture, not an unapproved production load test. Record whether existing logs/metrics expose these signals and add narrowly scoped visibility only if needed, using the current logging/monitoring system. Keep the current limits unless measured capacity and normal catalog-fetch behavior support a reviewed adjustment; do not exempt a caller just because its User-Agent claims to be Googlebot or Camo.

### Verification and Review

- [x] Review claim language for signing, scans, conformity and Runner support.
- [x] Test pricing links and existing checkout/signup regressions, both `/signIn` modes, mode-switch/header navigation, anonymous public browsing, and authenticated versus anonymous shared-header presentation. Use existing fixtures/test conventions; confirm account, entitlement and provider behavior is unchanged.
- [x] Capture SEO/meta screenshots/test results and Claude copy review. Zack confirmed Claude review passed with no findings (2026-12-07).

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Pricing pass: Free/public Agent Packages, Components and Templates, private namespaces on paid plans, Team as shared internal publisher workspace, accurate anonymous access for public Explore. Preserve approved pricing/auth layouts. **No plan, checkout, entitlement or authentication-logic changes.**
- Authentication copy pass: both `/signIn` modes use accurate package/account language, omit unsupported future-feature claims, retain usable existing form labels and mode navigation, and distinguish public consumption from authenticated publishing. Reuse the current shell/footer and provider forms; no auth redesign or security implementation.
- Reuse Stage 1 SSR SEO, canonical, sitemap and robots implementation; ensure new standard/category routes are intentionally crawlable and arbitrary Explore query/filter states aren't accidentally indexed; preserve old package detail canonical/OG paths.
- Test links/canonicals/share previews, anonymous browsing, SEO snapshots, pricing consistency, page navigation and comprehension; record D18 copy/IA rationale.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

**M14B builder evidence — 2026-12-07:** [D18 rationale, S2-AC-17 mapping and verification](m14b-verification.md).
Pricing/account copy, public-only selected-version structured data, separate search thumbnails,
sitemap feed isolation, image diagnostics and owner-requested edge-to-edge PNGs are implemented.
Local tests/typecheck/lint/production build and the synthetic image probe passed. The
browser evidence separates the real account shell from forms whose third-party bootstrap
was blocked; mocked-SDK tests verify existing forms and keyboard order. Zack approved
visual inspection and reported auth looks good and works on 2026-12-07. At his request,
the formal deployed live form/focus-visibility smoke is deferred to Release Band 4.
Claude review passed with no findings and all hosted CI passed (user-confirmed 2026-12-07).
The owner's local README embed is visually
accepted; raw-image-viewer corner wedges are viewer background, not opaque PNG pixels.
**M14B is complete.** The owner-approved deployed auth-form smoke remains an open
Release Band 4 task; no deployment or execution of that check is claimed. No M14C
or later milestone is closed here.

## Milestone 14C: Audit and Fix Site-wide Contrast and Accessibility
> **Scope note:** Extend M12B's scoped homepage checks to the whole website and remediate actual accessibility defects in shared primitives and route-specific interactions. Preserve the approved design and product behavior; this is not a new visual system or a blanket certification claim.
> **Implementation notes:**
> - **Owner addition, 2026-11-29:** see the [navigation/accessibility plan](website-navigation-accessibility-plan.md). Run after the M13/M14 page work settles and before Release Band 4.
> - **Dependencies:** M8B.1 shared shell, M12B measurement lessons, M12C navigation policy and M13A/B–M14A/B route changes. Later web changes inherit the resulting regressions.
> - **Decisions:** D23. **Acceptance:** S2-AC-24, S2-AC-13a.

**Implementation checklist**

- [x] Inventory route families, shared controls and states: landing, Explore/namespaces, all eight kinds and tabs, APDS/category/docs/blog/legal/pricing, sign-in/account/management and loading/empty/error/unavailable states. Record third-party ownership and unavailable environments explicitly.
- [x] Establish applicable WCAG 2.2 A/AA criteria and route/state coverage in D23; reuse existing primitives and bounded checks instead of adding competing UI or accessibility infrastructure.
- [x] Measure actual rendered text/placeholder/code and non-text control/state contrast, including gradients, alpha, hover/focus/selection, kind/status colors and disabled/legitimate exceptions. Use 4.5:1 normal text, 3:1 large text and applicable 3:1 non-text criteria; do not mistake token comparisons for rendered evidence.
- [x] Fix shared foreground/state tokens and primitives first, then justified route exceptions, preserving kind meanings and generated identity marks. Ensure information is not conveyed by color alone and do not alter authored package content or evidence claims to make checks pass.
- [x] Verify full keyboard operation, focus order/visibility/clearance, scroll-container access, skip/landmark navigation, disclosure/tab/dialog behavior, Escape and focus return; test at least one complete journey per route family without a pointer.
- [x] Verify programmatic accessible names, labels, descriptions, form validation/errors and status semantics; include icon/copy controls, search/filter changes, tables/images/diagrams and semantic heading structure. Tests and browser AX/DOM checks are complete; actual spoken announcements remain part of the screen-reader item below.
- [x] Run the automated reflow/resize checks: 320-CSS-pixel layout equivalence, representative computed 200% text enlargement, text-spacing overrides, target geometry/exception review and reduced motion. Nested code/data scrolling remains intentional; these checks do not establish native browser zoom or real-device usability.
- [x] Obtain Zack's representative narrow-layout/high-zoom visual acceptance. User reported Chrome mobile device-size views and large zoom values look good (2026-12-07). Exact zoom levels were not reported; no physical-device/touch or exact native 200%/400% run is claimed. Keyboard/screen-reader interaction acceptance remains in the next item; existing deployed device checks remain Release Band 4.
- [x] Record owner screen-reader smoke acceptance using macOS VoiceOver. After reporting and retesting the dialog, copy, paired-fact and publication-date findings, Zack confirmed VoiceOver looks good and the visual presentation remains good. Exact browser/version and separate search/account-form journey details were not supplied; synthetic account checks remain distinct, and deployed auth acceptance remains Release Band 4.
- [x] Run repeatable automated route/state checks; retain reproductions, criterion/impact, before/after evidence and regression coverage for actual defects. Manual validation remains required by the screen-reader and operator-acceptance items above; a clean automated scan does not establish full accessibility.
- [x] Recheck M12C history/tab/anchor behavior after focus or layout fixes. Preserve current authorization, query/cursor state, billing and publication behavior; use fixtures/staging for forms rather than modifying production data.
- [x] Record remaining limitations, owners and follow-ups in D23, verification, the evidence summary and operator runbook.
- [x] Obtain Claude's independent review of fixes, scope, exceptions and evidence. User confirmed review passed with no remaining findings (2026-12-07); ongoing browser-audit responsibility is documented below.
- [x] Record hosted CI results for the reviewed M14C revision. User confirmed CI passed on 2026-12-07, before the VoiceOver follow-up changes.
- [x] Retest the owner-reported Feedback opening, copy announcements and paired At a Glance facts with VoiceOver. Zack confirmed these updates look and sound good and general reading order makes sense; exact browser/version and individual search/account-form journeys were not supplied.
- [x] Retest the later profile-dialog title focus, site-wide paired metadata and spoken Published-date follow-up with VoiceOver. Zack confirmed VoiceOver and visual acceptance after these changes.
- [x] Obtain Claude re-review of the follow-up delta. User confirmed re-review passed with no new findings.
- [x] Record fresh hosted CI for the follow-up delta. User confirmed all CI passed after Claude re-review; this is operator-reported CI, not a separately fetched run/SHA.

**Binding requirements:** `spec.md` site-wide accessibility requirement and [the coverage plan](website-navigation-accessibility-plan.md#m14c-site-wide-contrast-and-accessibility). M12B's passing homepage audit is prior scoped evidence, not proof that other routes conform.

**Verification:** Standard per-milestone evidence plus T-WEB-15/16 and the M12C regression journeys.

**Exit gate:** The declared route/criteria matrix is verified, found defects are fixed or explicitly dispositioned with owner-approved follow-up, no unexecuted checks are claimed, and independent review has passed.

Builder evidence (2026-12-07): [verification](m14c-verification.md),
[D23 matrix](m14c-d23-accessibility.md), [operator runbook](manual-tests/m14c-accessibility.md)
and `assets/m14c/summary.json`. The implementation fixes shared rendered contrast,
keyboard/code access, native management modality, form/status semantics and narrow
reflow. Three-engine keyboard and 30-cycle Back checks are bounded local evidence.
Completed builder checks are checked above; their remaining manual acceptance is
listed separately. Claude review passed with no remaining findings (user-confirmed
2026-12-07). Chrome narrow-layout/high-zoom visual acceptance is user-confirmed
with the scope recorded above. The user also confirmed hosted CI passed for the
reviewed code. Subsequent VoiceOver findings have a separately verified follow-up
recorded in [verification](m14c-verification.md#owner-voiceover-follow-up). Manual
screen-reader and visual acceptance now cover the follow-up (owner-confirmed).
Claude re-review passed with no new findings and all follow-up CI passed
(owner-confirmed). Existing deployed auth/device/accessibility checks and ongoing
browser-audit responsibility remain Release Band 4.
The owner's quick Safari all-items-Tab confirmation is recorded with that scope.
**M14C is complete.** Implementation, local verification, owner VoiceOver/visual
acceptance, independent re-review and hosted CI are complete. Production deployment
and the existing Release Band 4 checks are not claimed here.

**Continuing regression ownership:** The real-browser accessibility checks are
operator-run, not wired into hosted CI. Zack owns the release gate; the builder
reruns the declared matrix before each release band shipping web changes, with
affected checks after relevant styling/interaction edits and the full matrix
after shared-token/primitive changes. Review report contents and missing coverage,
not just command exit codes. See the [maintenance procedure](manual-tests/m14c-accessibility.md#continuing-regression-responsibility).
Self-contained fixtures, portable browser tooling and explicit failing exits are
prerequisites for a future CI gate; that integration is not claimed here.

## Release Band 4: Category-first Website, Curated Discovery and Sharing Foundation
Covered milestones: 11A–14C, including global navigation M12C and site-wide accessibility M14C.

This gives visitors a product-first homepage centered on complete Agent Packages, an intentional no-query Explore, richer cards and namespace catalog hierarchy, a deeper category page, accurate pricing/SEO meaning, and lightweight data-driven featured package selection. It also includes an explicit investigation into GitHub README-embeddable cards without requiring a CMS or a new recommendation engine.

- [x] **Complete the deferred M12C real-device acceptance after production deployment.** Owner tested Pixel and iPad, reported generally good behavior, then confirmed the corrected navigation issues work on both devices and desktop after passed review/CI and redeployment. On explicit follow-up, owner confirmed at least 10 identical native swipe-back/forward round trips per device, with no wrong positions or visible jumps. This is owner-reported acceptance; exact browser/OS versions, per-cycle ledger and recordings were not supplied and are not independently claimed.
- [x] **Complete the deferred M14B live auth-form smoke after deployment (owner direction, 2026-12-07).** Zack checks both `/signIn` modes at desktop and mobile widths: labels, keyboard access and visible focus, mode links, normal validation/error presentation, and the configured sign-in/sign-out flow with its return target and signed-in header. Record the actual flows tested and results; local visual approval and the report that auth works do not substitute for this deployed check. This is the focused M14B release follow-up, not an authentication redesign or a replacement for M14C. Owner subsequently instructed this item be marked off and confirmed the deployed Auth form looks good. This is owner-reported acceptance; exact provider/subflow/device details were not enumerated and are not independently claimed.
- [x] **Complete the bounded anonymous production smoke.** Thirteen desktop/mobile page observations, three image variants, API health/feature/Card reads and actual hero command copying pass. Keyboard-selected Health & Security lands within 1px of its sticky offset at both widths. This is automated Chrome evidence, not native-device or live-auth acceptance. See [production report](assets/release-band4/production/report.json).
- [x] Review M12C/M14C evidence and perform deployed navigation/accessibility smoke checks, including a real iOS Safari back/forward gesture, package-tab content alignment, critical keyboard paths and representative contrast states. Do not replace the milestone matrices with a final-coordinate or automated-score-only check. Evidence combines the accepted M14C keyboard/contrast/VoiceOver work, deployed anonymous checks and owner desktop/Pixel/iPad acceptance of the corrected tab and version behavior. Native iPad results are owner-reported; exact browser/version and video were not supplied.
- [x] **Rerun the M14C browser audits against the Release Band 4 candidate.** The builder records current web/API revisions, the route/state inventory, rendered contrast and keyboard results; Zack reviews findings, exceptions and coverage before release. Follow the [continuing regression procedure](manual-tests/m14c-accessibility.md#continuing-regression-responsibility), including JSON-report review because the main scan is not a failing CI gate. Repeat this responsibility for subsequent release bands shipping web changes; prior M14C evidence and green hosted CI do not guard later color/layout edits.
- [x] **Check production curation readiness before deployment.** The tracked JSON already pins `@zack/devwork-copilot@0.1.10`; anonymous exact Card and existing live-feature reads agree. The local ignored override is separate. No selection/configuration change was made. Owner selection approval and the new deployment/hero check remain in the next item.
- [x] **Choose and activate the production Featured Agent Package.** Zack selects and reviews one exact public, published, unyanked, indexed release. Set its UUID/version in the tracked `agentpm-api/config/featured-agent.json` (not the ignored local override), review/commit the configuration, and deploy the API before the web release. Verify anonymously that production `GET /stats/featured-agent` returns that exact selection; after web deployment, verify the hero Card, detail link and copied install command agree. Record owner approval, selected UUID/version and configuration/deployment revisions in the release evidence. Use the [curation guide](../../../agentpm-api/operations/featured-agent.md); do not select by Trending or follow latest automatically.
- [x] **Accept Card embedding in Markdown, HTML and BBCode.** Owner tested both Latest and specific-version embeds in all three formats and confirmed they look good. This records six visual format/selector combinations; exact renderer/cache observations were not supplied.
- [x] **Check live GitHub/Camo README rendering after deployment.** Copy the default Markdown snippet from a chosen public Agent detail page into an operator-owned GitHub draft/preview, inspect the Camo-served 1200×630 image and destination, and repeat with exact-version pinning. Record the URL/revisions and observed cache freshness without claiming immediate proxy refresh. Confirm an inaccessible UUID returns the same generic missing response as an unknown UUID. Publishing or modifying a README requires the operator's authorization. This is a Release Band 4 deployment check; M11B local browser and PNG tests are already retained. Owner confirmed this check is good. Exact preview/cache observations were not supplied; acceptance is owner-reported. M15A.1 explicitly repeats GitHub/Camo, destination, privacy and layout checks on the scoped published example READMEs.
- [x] **Review the M14B catalog-crawl capacity evidence before release.** Relevant route/renderer/reader/probe files and the API policy are unchanged. Retain 30/second and 1800/minute: the local 40-request paced cold probe and 48-request burst (30 successes, 18 retryable PNG 503s) remain applicable measured evidence, with explicit local/production limits. No limit change or production load test. See [readiness](release-band4-verification.md#capacity-decision-and-first-week-observation).
- [x] Change featured package choices/order using data/config without editing React presentation code.
- [x] Verify Featured and Trending are separately labeled and private/ineligible curated items never leak.
- [x] Verify query relevance, filters/cursors and namespace pins still behave exactly as Stage 1 promises.
- [x] Verify website preserves existing palette/elevation while adopting composition-centric hierarchy; review SEO and pricing truthfulness.
- [x] Verify homepage, Explore and namespace all render on the **M8B.1 shell** rather than forked layouts, and that any route still on the old shell is explicitly named with a migration owner.


**Pre-deployment evidence (2026-12-08):** [Readiness and deployment sequence](release-band4-verification.md)
and [current reports](assets/release-band4/summary.json) consolidate accepted
M11A–M14C evidence, unchanged source pins, refreshed curation/Card tests and the
required browser rerun. Prior owner/Claude visual, Stage 1 parity and pinning
acceptance is reused with its original scope; this is not a new production run.
The broad rerun found one additional doubled-text Agent overflow. The localized
inherited-Tool link wrapping fix and focused after checks are separately recorded.

- [x] **Pass fresh web CI for the release-preflight wrapping fix before shipping it.**
  User confirmed CI passed, then deployed both Registry and web. This records
  operator-reported CI/deployment; no hosted-run or Render deployment IDs fetched.
- [x] **Deploy Registry and web.** Both production deployments are owner-confirmed;
  bounded anonymous production verification is recorded separately.

- [x] **Ship and retest the owner-reported in-content cross-tab navigation fix.**
  Replace plain cross-tab anchors with the existing shared NavigationLink across
  package kinds; preserve exact query/fragment targets and explicit anchors.
  Version dropdowns in primary/compact headers explicitly start at page top while
  retaining tab/query (owner clarification). Retain the six reproduced desktop/mobile
  reload/top failures and actual-link
  regressions; local full tests (1,101), typecheck/lint/build and focused three-engine
  browser checks pass. Hosted CI then exposed a clean-checkout Next link typing
  dependency on generated route declarations; the type-only correction and
  pre/post-generation verification are recorded in the release evidence. Owner
  confirmed review and CI passed, redeployment completed, and both fixes work on
  Pixel, iPad and desktop. The repeated native gesture check is confirmed above.

**Release Band 4 rollout and acceptance are complete.** Navigation review/CI/redeployment,
owner desktop/Pixel/iPad acceptance (including repeated native journeys), auth,
all six Card format/selector combinations and the GitHub/Camo check are complete.
Acceptance is owner-reported where noted; exact browser versions, recordings and
proxy/cache details were not supplied. Codex did not perform deployments.

**Post-release owner follow-up:** Zack confirmed he will keep an eye on image-path
behavior. This ongoing observation is handed to the owner; no completed seven-day
log review or measured production-capacity conclusion is claimed. It does not
block the next milestone. M15A.1 retains its separate actual-README verification.

- [ ] **Watch the deployed image path for the first week.** After deployment, use existing API/web access logs or metrics to review image-request volume, upstream 429s, PNG 503s and latency during the first week, including bursts across many package IDs from shared proxy/crawler client identities where observable. Zack owns this release follow-up and records the observation window/results; no traffic means insufficient evidence to tune, not proof the ceiling is adequate. If legitimate fetching is throttled, open a measured capacity/limit follow-up referencing the M14B probe. Do not stress production or create a separate monitoring platform for this check.

---

## Milestone 15A: Make CLI Help Identify AgentPM as an Agent Package Manager
> **Scope note:** Turn CLI discovery into an accurate guide to Agent Package Management and the Tool-vs-Harness distinction. Outside this milestone: breaking command renames, argument redesign or Stage 1 error/TTY rewrite.
> **Implementation notes:**
> - The literal terms Agent Package Manager and Agent Package Management must appear in top-level help. Keep help compact, current and accurate.
> - **Dependencies:** M3A init, M5 install, M6 Harness; Stage 1 M8/M9 changes.
> - **Decisions:** D14. **Acceptance:** S2-AC-18.

**Implementation checklist**

- [x] Set top-level clap help heading to explicitly describe AgentPM as an Agent Package Manager.
- [x] Explain Agent Package Management in one concise lifecycle sentence.
- [x] Show working Get Started command examples, tested against current parser.
- [x] Explain default `agentpm init` now generates an Agent Package.
- [x] Explain `--kind tool`/other Components for explicit initialization.
- [x] Explain `agentpm lint` as APDS-aware definition validation.
- [x] Explain `agentpm install` as dependency/lock resolution and local install.
- [x] Explain `agentpm new` as Template workspace scaffolding.
- [x] Explain `agentpm run` as Tool execution, not full Agent Package run.
- [x] Explain `agentpm harness` as reference Runner for compatible Agent Packages.
- [x] Preserve publish Registry link copy and SDK loading explanation.
- [x] Snapshot `--help` top-level and relevant subcommands under noninteractive output.
- [x] Test code examples rather than copying mockup-generated pseudo-CLI syntax.

**Builder evidence (2026-12-08):** [M15A verification](m15a-verification.md) maps S2-AC-18, T-ONB-01 and T-CLI-01–06; latest owner-approved help refinements pass 1,366 workspace tests, six existing ignored, plus Clippy, formatting, nine real PTY checks and docs checks. Coverage includes preserved kind-specific defaults and hidden compatibility flags still returning their original preflight rejection. D14's starter choice remains M15B. The owner forwarded Claude's no-findings review of the earlier implementation, and the accidental review-time reset was recovered. The owner confirmed re-review and all hosted CI passed on 2026-12-08. **M15A is complete.** CI acceptance is owner-reported; no run/SHA was independently fetched.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Rewrite top-level `agentpm --help`: explicitly **“AgentPM — Agent Package Manager”** and **“Agent Package Management”**, summarize package lifecycle, show short working first-use commands. Keep commands/options backward-compatible; no verbose marketing essay in clap help.
- Update relevant help for `init` (new Agent default, Component kinds), `lint` (APDS), `publish` (Registry and link), `install` (dependencies/lock), `new` (Template scaffold), `run` (individual Tool), `harness` (Run an Agent Package with built-in reference Runner), and SDK-facing context. Verify CLI output snapshots/TTY/non-TTY and machine-readable contracts.
- Provide honest next steps for a default `agentpm init` scaffold that is **valid but not necessarily runnable** until a compatible Loop/model setup is present. Preserve existing CLI success publish Registry link; no duplicate dashboard requirement.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 15A.1: Republish Example Packages and Templates Under APDS
> **Scope note:** Bring the `agentpm-examples` corpus into the new contract where it actually matters, so scaffolding and first-run demos produce conformant workspaces. Owns new published versions of affected Templates and of the packages used in first-run/featured surfaces. Outside this milestone: mass-republishing the whole corpus, mutating existing published versions, or authoring new example functionality.
> **Implementation notes:**
> - **Inventory refresh (2026-12-08):** the checkout has 74 tracked manifests and 52 package roots across all eight kinds; four roots already declare `standard`. This supersedes the original ~150/none-declared estimate. Owner-approved scope includes affected downstream consumers; see the explicit 28-package work plan below. **Why this exists:** Templates are the blocking case: a Template ships scaffolded manifests *inside* `files_root` (for example `template-packages/support-assistant-workspace/template/agents/answer-drafter.agent.json`), and those files have no `standard`. With M3B strict validation, `agentpm new <template>` rejects those undeclared generated manifests during scaffolding itself, before returning a usable workspace — breaking Journey C end to end. Published versions are immutable, so the fix is **new Template versions**, not edits in place.
> - Scope the republish deliberately rather than sweeping the corpus:
>   - **Required:** every Template whose `files_root` contains manifests — scaffolded files must declare `standard` and the generated workspace must lint clean.
>   - **Required:** the Agent Package selected as the M15B starter, so the Try journey demonstrates a declared-and-verified standard rather than legacy inference.
>   - **Recommended:** at least one package per kind, so Package Health, the standard card and the detail/Explore surfaces have non-legacy examples to render instead of eight "inferred" states.
>   - **Leave alone:** the rest. They stay installable as legacy and are the most realistic corpus for M2A's legacy-inference fixtures and M1A's inventory. Do not republish for tidiness.
> - Template `dependencies` pin exact versions at publish time, so a republished Template must also point at any republished Component versions it should scaffold against; verify the generated workspace resolves and installs.
> - Keep old Template versions published and installable. A consumer on an older CLI must still be able to use the older Template version (see the old-client compatibility requirement in `spec.md` §4).
> - **Dependencies:** M3A/M3B (scaffold + strict lint), M4A/M4B (publish enforcement live, so republished versions are validated server-side). Must complete **before** M16A demonstrates Journey C and before M15B's starter is pinned for docs/screenshots.
> - **Decisions:** D04, D14. **Acceptance:** S2-AC-02, S2-AC-19.

**Implementation checklist**

- [x] Inventory `agentpm-examples`: every manifest by kind, published version, and whether it is reachable through a Template `files_root`, the first-run journey, or a featured/detail surface. **Planning inventory complete:** 74 tracked manifests, 52 package roots, 49 matched public identities and four existing declarations; see the dated inventory.
- [x] Identify every Template whose `files_root` ships `agent.json`/`*.agent.json` files and list the scaffolded manifests needing `standard`. **All eleven inspected:** only `support-assistant-workspace` embeds two such files (`answer-drafter` and `escalation-reviewer`).
- [x] Trace downstream consumers of selected republishes to a fixed point and list affected checked-in workspaces/code/locks/docs, per owner request on 2026-12-08. Inventory complete. All selected package/Agent/Template publications are now verified; the ten selected checked-in consumers and six scoped docs are also complete.

**Package-by-package execution plan — all 28 package items and ten consumers complete**

**Execution cadence:** work one package at a time in dependency order, except for the owner-authorized parallel preparation of the five independent Components/Skill from `devwork-maintainer-guide` through `research-brief-playbook`. Complete its manifest/dependency changes, affected package/consumer/root README updates, applicable checks and publication/verification checklist before considering that package done. Revisit shared README sections with each affected package; there is no deferred end-of-milestone README cleanup. This is scoped synchronization, not the broad M17 documentation rewrite.

**Publication method (owner preference, 2026-12-09):** prepare each changed package for direct CLI publication from its own directory, with the exact namespace/signing command and a reviewable validated artifact/lock state. Stop at the publish handoff for the owner. Release tags/GitHub publishing workflows are optional, not a milestone gate. After the owner publishes, record the receipt and finish Registry/install/immutability checks before moving on.

Planning completed 2026-12-08: [inventory and complete source/Template tables](m15a1-package-inventory.md); [machine-readable work plan](assets/m15a1/package-plan.json). Scope is now **28 package work items: 26 new-release identities and two reused existing releases, plus ten selected checked-in consumer workspaces**. The two Node follow-up patches plus the newly authorized sentiment repair bring the full planned new-version count to 28. Four additional Tool archive repairs and the necessary Slack Skill pin release were added after the three-Agent validation; all five are now published and independently verified. **Execution update (2026-12-09 America/Denver): 20 package items complete through research-console, including the five Tool/Slack Skill repairs and all three Agents; eighteen new identities owner-published in 20 versions, including the two Node intermediates.** Independent Registry checks, actual trusted clean installs/frozen replay, published READMEs and historical immutability checks pass. Owner confirms all packages through research-console are published and look correct on the web, and accepts the Cards in local Markdown preview. Owner subsequently verified all three Cards on GitHub; actual rendered-README visual acceptance is complete and owner-reported. See [current package close-out](m15a1-agent-closeout.md). **Current: all 28 package work items are complete: 26 new-release identities in 28 new versions including the two Node intermediates, plus two verified unchanged reuses. All seven Templates pass public generation/lint/tests/trusted install/frozen checks on both CLI builds. Owner accepts publication and web appearance; all three actual GitHub Agent Cards were previously accepted. Ten app/workspace updates and shared docs/config/review gates remain open. See [closeout](m15a1-package-closeout.md).**

**Historical owner-approved plan correction (2026-12-09; repairs now published/verified):** the research Skill publish failed because its five retained Tool archives omit their declared README. Add the five new Tool releases immediately before the Skill and synchronize their already-planned consumers when handled. **Owner authorized preparation of all five Tools on 2026-12-09, stopping before publication and the research Skill.** Python module entrypoints matching summarize-text are also explicitly authorized; owner publication and Skill changes remain separate gates. Historical missing declarations may be reported as incomplete; missing packaged content is a genuine rejection and is not exempted. See [failure analysis and revised plan](m15a1-skill-dependency-repair-plan.md).

**Tool batch preparation history (2026-12-09; publication now complete):** final versions were prepared as web-page-extract `0.1.4`, robots-aware-crawl `0.1.3`, document-convert `0.1.1`, table-extract `0.1.1`, markdown-chunk `0.1.2`. Node `0.1.3` / `0.1.2` were owner-published during preparation; their immutable digests are recorded, and the additional patches carry the subsequently approved README command correction. See [Tool preparation history](m15a1-tool-batch-verification.md). The later authorized Skill retry updates its five pins and README and is now published/verified; downstream consumer source remains unchanged.

**Normal example commands:** use the released CLI's production Registry default; do not add `AGENTPM_BASE_URL` exports or `--base-url` merely to select production. Explicit URL selection is limited to deliberate local/test Registry use and internal debug-binary verification. No Cards are added to this five-package batch.

- [x] **@zack/summarize-text — retain published 0.1.11 (verified; no new release)** (`agentpm-examples/tools-python/summarize-text/`)
  - [x] Confirm existing APDS declaration/schema hint and matching manifest/project version; reviewed 17-distribution lock is reused unchanged. No implementation, dependency or packaged README change is needed.
  - [x] Run five existing unit/native-extension tests, strict standalone/packaged lint and the real `agentpm package --strict --machine` path. The portable `any` archive exactly matches the published SHA-256: `149fd0e4c9318c46d0193606ba8e733ac4cc663d0ad1729e36a42c0492dea0b5`.
  - [x] Trusted clean install with `--require-signature --require-attestation`, frozen replay with unchanged lock, and actual installed-Tool execution through its managed Python environment pass on Apple Silicon macOS. The provider is a loopback fixture; no paid model call was made. No new cross-platform build/publication is necessary for unchanged bytes.
  - [x] **README gate:** audited package and root READMEs; both remain valid without package-content changes. Cards apply only to Agents. Correct repository-level publishing instructions to identify the existing release as published, not a pending release.
  - [x] **Publication decision:** reuse `0.1.11`; do not bump or tag `0.1.12` merely for this milestone. No package source, lock, published version or artifact bytes were changed. Publication-only before/after checks are inapplicable to this no-release decision.
  - [x] Update planned downstream targets to the existing `@zack/summarize-text@0.1.11`; consumer changes occur when each consuming package/workspace is handled. Evidence: [existing-release verification](m15a1-existing-releases-verification.md).

- [x] **@zack/issue-triage-playbook — retain published 0.1.1 (verified; no new release)** (`agentpm-examples/skill-packages/issue-triage-playbook/`)
  - [x] Confirm existing APDS declaration/schema hint and current exact `@zack/github-issues@0.1.2` dependency. README, manual/references and wrapper need no content change or Card.
  - [x] Strict standalone/packaged lint and local build pass. Archive SHA-256 exactly matches the full attested published digest: `0e9b9665182101f6f96ffdd03c7c7977725f3cab31acd3815668832bdef66959` (the security display SHA itself is abbreviated).
  - [x] Trusted clean install and frozen replay pass with the exact inherited `github-issues@0.1.2` graph. Shell syntax, three wrapper delegation modes and the invalid-argument guard pass; no live GitHub action was run.
  - [x] **README gate:** audited package and root READMEs; neither requires a package-content edit. Cards apply only to Agents; existing documentation/behavior remains intact.
  - [x] **Publication decision:** reuse `0.1.1`; do not bump or tag `0.1.2` without a real package change. No package source or published bytes were changed. Publication-only checks are inapplicable here.
  - [x] Retain Devwork's already-current Skill pin and update Ops' planned old Skill pin to the existing `0.1.1` when its turn is reached. Evidence: [existing-release verification](m15a1-existing-releases-verification.md).

- [x] **@zack/devwork-maintainer-guide — 0.1.0 → 0.1.1 (published and verified)** (`agentpm-examples/knowledge-packages/devwork-maintainer-guide/`)
  - [x] Add `"standard": {"id": "agentpm", "version": "1.0.0"}` and the pinned APDS schema hint; bump `agent.json` to `0.1.1` and synchronize this release's own metadata/usage references.
  - [x] Verify the existing source/chunk/vector/index counts, associations and hashes. Preserve corpus contents and example 4-D vectors; refresh build/provenance metadata only if actual build inputs require it. Do not re-embed or rebuild the separate `agentpm-docs` corpus here.
  - [x] Keep the README clear that the example vectors/index declaration do not establish a configured retrieval service; verify with Knowledge inspection and packaged-content checks.
  - [x] Run strict standalone and packaged validation plus the applicable build/tests/inspection; validate the exact resolved graph for composed packages. Record the final artifact and readiness limits without treating conformance as execution readiness.
  - [x] **README gate for this package, before publication:** update its README and any affected Template-payload/consumer READMEs and `agentpm-examples/README.md` as this package is changed. Cover affected purpose/composition, prerequisites, setup/build/install/run commands, manifest/version examples, links and readiness claims, not just version strings. Verify affected commands/links or record no README impact; do not defer this work to the end of the milestone.
  - [x] Confirm `0.1.1` is unused; capture the `0.1.0` full attested digest and verify a signed/attested clean install and downloaded archive hash. All old digests remain unchanged after local preparation; see the batch evidence.
  - [x] Owner: publish **only `0.1.1`** via the direct CLI namespace/signing flow, then verify independent Registry APDS results and recorded artifact/signature/attestation/scan states. Never replace an existing version's bytes.
  - [x] Clean-install and frozen-replay the new version; compare old-version digests/installability afterward. Verify the published README content and links; Cards are limited to Agent Package READMEs.
  - [x] **Web acceptance:** owner confirms publication and visibility on the website; recorded as owner-reported, separately from automated Registry/install checks. [Close-out evidence](m15a1-completed-package-batch.md).

- [x] **@zack/devwork-maintainer-state — 0.1.0 → 0.1.1 (published and verified)** (`agentpm-examples/memory-packages/devwork-maintainer-state/`)
  - [x] Add `"standard": {"id": "agentpm", "version": "1.0.0"}` and the pinned APDS schema hint; bump `agent.json` to `0.1.1` and synchronize this release's own metadata/usage references.
  - [x] Run the existing Memory build and inspect paths; refresh `memory/build.json`, `memory/contracts/index.json` and generated contract files from the unchanged authored schemas as needed for the new package version. Do not invent build timestamps/hashes or introduce live Memory records.
  - [x] Run strict standalone and packaged validation plus the applicable build/tests/inspection; validate the exact resolved graph for composed packages. Record the final artifact and readiness limits without treating conformance as execution readiness.
  - [x] **README gate for this package, before publication:** update its README and any affected Template-payload/consumer READMEs and `agentpm-examples/README.md` as this package is changed. Cover affected purpose/composition, prerequisites, setup/build/install/run commands, manifest/version examples, links and readiness claims, not just version strings. Verify affected commands/links or record no README impact; do not defer this work to the end of the milestone.
  - [x] Confirm `0.1.1` is unused; capture the `0.1.0` full attested digest and verify a signed/attested clean install and downloaded archive hash. All old digests remain unchanged after local preparation; see the batch evidence.
  - [x] Owner: publish **only `0.1.1`** via the direct CLI namespace/signing flow, then verify independent Registry APDS results and recorded artifact/signature/attestation/scan states. Never replace an existing version's bytes.
  - [x] Clean-install and frozen-replay the new version; compare old-version digests/installability afterward. Verify the published README content and links; Cards are limited to Agent Package READMEs.
  - [x] **Web acceptance:** owner confirms publication and visibility on the website; recorded as owner-reported, separately from automated Registry/install checks. [Close-out evidence](m15a1-completed-package-batch.md).

- [x] **@zack/devwork-maintainer-style — 0.1.0 → 0.1.1 (published and verified)** (`agentpm-examples/profile-packages/devwork-maintainer-style/`)
  - [x] Add `"standard": {"id": "agentpm", "version": "1.0.0"}` and the pinned APDS schema hint; bump `agent.json` to `0.1.1` and synchronize this release's own metadata/usage references.
  - [x] Preserve the authored Profile identity, guidance, constraints and compatibility hints; update only packaging/terminology/usage documentation needed for the new declared release. Do not imply enforcement by a model or Runner.
  - [x] Run strict standalone and packaged validation plus the applicable build/tests/inspection; validate the exact resolved graph for composed packages. Record the final artifact and readiness limits without treating conformance as execution readiness.
  - [x] **README gate for this package, before publication:** update its README and any affected Template-payload/consumer READMEs and `agentpm-examples/README.md` as this package is changed. Cover affected purpose/composition, prerequisites, setup/build/install/run commands, manifest/version examples, links and readiness claims, not just version strings. Verify affected commands/links or record no README impact; do not defer this work to the end of the milestone.
  - [x] Confirm `0.1.1` is unused; capture the `0.1.0` full attested digest and verify a signed/attested clean install and downloaded archive hash. All old digests remain unchanged after local preparation; see the batch evidence.
  - [x] Owner: publish **only `0.1.1`** via the direct CLI namespace/signing flow, then verify independent Registry APDS results and recorded artifact/signature/attestation/scan states. Never replace an existing version's bytes.
  - [x] Clean-install and frozen-replay the new version; compare old-version digests/installability afterward. Verify the published README content and links; Cards are limited to Agent Package READMEs.
  - [x] **Web acceptance:** owner confirms publication and visibility on the website; recorded as owner-reported, separately from automated Registry/install checks. [Close-out evidence](m15a1-completed-package-batch.md).

- [x] **@zack/devwork-triage-loop — 0.1.0 → 0.1.1 (published and verified)** (`agentpm-examples/loop-packages/devwork-triage-loop/`)
  - [x] Add `"standard": {"id": "agentpm", "version": "1.0.0"}` and the pinned APDS schema hint; bump `agent.json` to `0.1.1` and synchronize this release's own metadata/usage references.
  - [x] Preserve the authored phases, outcomes, transitions, policies and terminal behavior. Validate the same graph locally; do not add checkpoints or redesign the workflow.
  - [x] Run strict standalone and packaged validation plus the applicable build/tests/inspection; validate the exact resolved graph for composed packages. Record the final artifact and readiness limits without treating conformance as execution readiness.
  - [x] **README gate for this package, before publication:** update its README and any affected Template-payload/consumer READMEs and `agentpm-examples/README.md` as this package is changed. Cover affected purpose/composition, prerequisites, setup/build/install/run commands, manifest/version examples, links and readiness claims, not just version strings. Verify affected commands/links or record no README impact; do not defer this work to the end of the milestone.
  - [x] Confirm `0.1.1` is unused; capture the `0.1.0` full attested digest and verify a signed/attested clean install and downloaded archive hash. All old digests remain unchanged after local preparation; see the batch evidence.
  - [x] Owner: publish **only `0.1.1`** via the direct CLI namespace/signing flow, then verify independent Registry APDS results and recorded artifact/signature/attestation/scan states. Never replace an existing version's bytes.
  - [x] Clean-install and frozen-replay the new version; compare old-version digests/installability afterward. Verify the published README content and links; Cards are limited to Agent Package READMEs.
  - [x] **Web acceptance:** owner confirms publication and visibility on the website; recorded as owner-reported, separately from automated Registry/install checks. [Close-out evidence](m15a1-completed-package-batch.md).

- [x] **@zack/web-page-extract — 0.1.3 → 0.1.4 (published and verified)** (`agentpm-examples/tools-node/web-page-extract/`)
  - [x] Recheck `0.1.4` availability and preserve all recorded historical digests. The original `0.1.2` archive lacks its declared README; owner-published `0.1.3` fixes that packaging defect. The owner approved this additional patch for the corrected fresh-checkout `pnpm install` command after the initial version was published. Neither earlier release is modified.
  - [x] Add explicit `standard: {"id":"agentpm","version":"1.0.0"}` and the pinned APDS schema hint; synchronize the new version across manifest/project metadata. Preserve Tool implementation, input/output schemas, entrypoint and runtime contract.
  - [x] Synchronize `package.json` and applicable lock metadata; run the existing pnpm build/tests and inspect the bundled `dist/` output. Confirm the actual archive contains its declared README, runtime files and all other required content; correct packaging declarations only as needed.
  - [x] **README gate, as this package is handled:** verify/update package and affected root/consumer/Template READMEs, documented commands, prerequisites and links. Use the released CLI production default without redundant URL exports. Record no impact where appropriate. No Card for Tools.
  - [x] Run strict standalone/packaged lint, the real strict package path, existing relevant tests and installed-Tool smoke checks with bounded local fixtures. Validate the actual saved archive through the API dependency-content validator, not only its manifest; no live crawl or model call without separate authorization. Apple Silicon macOS checks pass; other platforms remain untested. The local CLI smoke uses explicit fixture-only Python selection sidecars, not production cryptographic proof; Actual production-trusted installation/frozen replay is now also verified in the close-out evidence, superseding the fixture-only limitation for that gate.
  - [x] Prepare the exact owner CLI namespace/signing command and final artifact digest, then stop for owner publication of **only `0.1.4`**. Preparation and subsequent owner publication are complete.
  - [x] Owner: publish **only `0.1.4`** with the saved descriptor and registered namespace signer, using the [exact Tool batch commands](m15a1-tool-batch-verification.md). No builder publication was performed.
  - [x] After owner publication: verify independent Registry APDS/artifact/signature/attestation/scan and README state; trusted exact-version clean install/frozen replay; compare old-release digest/installability. Research Skill pins/README are updated and published. Future Template/workspace pin and README/test updates remain in their own open tasks below.
  - [x] **Web acceptance:** owner confirms publication and visibility on the website; recorded as owner-reported, separately from automated Registry/install checks. [Close-out evidence](m15a1-completed-package-batch.md).

- [x] **@zack/robots-aware-crawl — 0.1.2 → 0.1.3 (published and verified)** (`agentpm-examples/tools-node/robots-aware-crawl/`)
  - [x] Recheck `0.1.3` availability and preserve all recorded historical digests. The original `0.1.1` archive lacks its declared README; owner-published `0.1.2` fixes that packaging defect. The owner approved this additional patch for the corrected fresh-checkout `pnpm install` command after the initial version was published. Neither earlier release is modified.
  - [x] Add explicit `standard: {"id":"agentpm","version":"1.0.0"}` and the pinned APDS schema hint; synchronize the new version across manifest/project metadata. Preserve Tool implementation, input/output schemas, entrypoint and runtime contract.
  - [x] Synchronize `package.json` and applicable lock metadata; run the existing pnpm build/tests and inspect the bundled `dist/` output. Confirm the actual archive contains its declared README, runtime files and all other required content; correct packaging declarations only as needed.
  - [x] **README gate, as this package is handled:** verify/update package and affected root/consumer/Template READMEs, documented commands, prerequisites and links. Use the released CLI production default without redundant URL exports. Record no impact where appropriate. No Card for Tools.
  - [x] Run strict standalone/packaged lint, the real strict package path, existing relevant tests and installed-Tool smoke checks with bounded local fixtures. Validate the actual saved archive through the API dependency-content validator, not only its manifest; no live crawl or model call without separate authorization. Apple Silicon macOS checks pass; other platforms remain untested. The local CLI smoke uses explicit fixture-only Python selection sidecars, not production cryptographic proof; Actual production-trusted installation/frozen replay is now also verified in the close-out evidence, superseding the fixture-only limitation for that gate.
  - [x] Prepare the exact owner CLI namespace/signing command and final artifact digest, then stop for owner publication of **only `0.1.3`**. Preparation and subsequent owner publication are complete.
  - [x] Owner: publish **only `0.1.3`** with the saved descriptor and registered namespace signer, using the [exact Tool batch commands](m15a1-tool-batch-verification.md). No builder publication was performed.
  - [x] After owner publication: verify independent Registry APDS/artifact/signature/attestation/scan and README state; trusted exact-version clean install/frozen replay; compare old-release digest/installability. Research Skill pins/README are updated and published. Future Template/workspace pin and README/test updates remain in their own open tasks below.
  - [x] **Web acceptance:** owner confirms publication and visibility on the website; recorded as owner-reported, separately from automated Registry/install checks. [Close-out evidence](m15a1-completed-package-batch.md).

- [x] **@zack/document-convert — 0.1.0 → 0.1.1 (published and verified)** (`agentpm-examples/tools-python/document-convert/`)
  - [x] Confirm target `0.1.1` is unused; record the prior release's full artifact digest, signature/attestation state and a trusted install baseline. Preserve every historical release unchanged. The historical archive is missing its declared `README.md` (`APDS-ID-004`), a real packaging defect requiring a new release.
  - [x] Add explicit `standard: {"id":"agentpm","version":"1.0.0"}` and the pinned APDS schema hint; synchronize the new version across manifest/project metadata. Preserve Tool logic and input/output schemas. Owner authorized matching summarize-text: use `python -u -m document_convert` and relative imports in `__main__.py`, removing the manual `sys.path` bootstrap. Verify installed CLI execution and update README commands with the same change.
  - [x] Synchronize `pyproject.toml` and applicable lock metadata; run the existing uv-based tests and verify the reviewed Python dependency resolution and managed-environment packaging. Confirm the actual archive contains its declared README, runtime files and all other required content; correct packaging declarations only as needed.
  - [x] **README gate, as this package is handled:** verify/update package and affected root/consumer/Template READMEs, documented commands, prerequisites and links. Use the released CLI production default without redundant URL exports. Record no impact where appropriate. No Card for Tools.
  - [x] Run strict standalone/packaged lint, the real strict package path, existing relevant tests and installed-Tool smoke checks with bounded local fixtures. Validate the actual saved archive through the API dependency-content validator, not only its manifest; no live crawl or model call without separate authorization. Apple Silicon macOS checks pass; other platforms remain untested. The local CLI smoke uses explicit fixture-only Python selection sidecars, not production cryptographic proof; Actual production-trusted installation/frozen replay is now also verified in the close-out evidence, superseding the fixture-only limitation for that gate.
  - [x] Resolve the observed HTTP 403 request-filter false positive: remove only redundant inline backtick-formatted Python command prose, retain the valid fenced examples, confirm full README bodies pass the non-mutating edge diagnostic, and rebuild/revalidate the saved archive. Subsequent owner publication succeeded and is independently verified.
  - [x] Prepare the exact owner CLI namespace/signing command and final artifact digest, then stop for owner publication of **only `0.1.1`**. Preparation and subsequent owner publication are complete.
  - [x] Owner: publish **only `0.1.1`** with the saved descriptor and registered namespace signer, using the [exact Tool batch commands](m15a1-tool-batch-verification.md). No builder publication was performed.
  - [x] After owner publication: verify independent Registry APDS/artifact/signature/attestation/scan and README state; trusted exact-version clean install/frozen replay; compare old-release digest/installability. Research Skill pins/README are updated and published. Future Template/workspace pin and README/test updates remain in their own open tasks below.
  - [x] **Web acceptance:** owner confirms publication and visibility on the website; recorded as owner-reported, separately from automated Registry/install checks. [Close-out evidence](m15a1-completed-package-batch.md).

- [x] **@zack/table-extract — 0.1.0 → 0.1.1 (published and verified)** (`agentpm-examples/tools-python/table-extract/`)
  - [x] Confirm target `0.1.1` is unused; record the prior release's full artifact digest, signature/attestation state and a trusted install baseline. Preserve every historical release unchanged. The historical archive is missing its declared `README.md` (`APDS-ID-004`), a real packaging defect requiring a new release.
  - [x] Add explicit `standard: {"id":"agentpm","version":"1.0.0"}` and the pinned APDS schema hint; synchronize the new version across manifest/project metadata. Preserve Tool logic and input/output schemas. Owner authorized matching summarize-text: use `python -u -m table_extract` and relative imports in `__main__.py`, removing the manual `sys.path` bootstrap. Verify installed CLI execution and update README commands with the same change.
  - [x] Synchronize `pyproject.toml` and applicable lock metadata; run the existing uv-based tests and verify the reviewed Python dependency resolution and managed-environment packaging. Confirm the actual archive contains its declared README, runtime files and all other required content; correct packaging declarations only as needed.
  - [x] **README gate, as this package is handled:** verify/update package and affected root/consumer/Template READMEs, documented commands, prerequisites and links. Use the released CLI production default without redundant URL exports. Record no impact where appropriate. No Card for Tools.
  - [x] Run strict standalone/packaged lint, the real strict package path, existing relevant tests and installed-Tool smoke checks with bounded local fixtures. Validate the actual saved archive through the API dependency-content validator, not only its manifest; no live crawl or model call without separate authorization. Apple Silicon macOS checks pass; other platforms remain untested. The local CLI smoke uses explicit fixture-only Python selection sidecars, not production cryptographic proof; Actual production-trusted installation/frozen replay is now also verified in the close-out evidence, superseding the fixture-only limitation for that gate.
  - [x] Resolve the observed HTTP 403 request-filter false positive: remove only redundant inline backtick-formatted Python command prose, retain the valid fenced examples, confirm full README bodies pass the non-mutating edge diagnostic, and rebuild/revalidate the saved archive. Subsequent owner publication succeeded and is independently verified.
  - [x] Prepare the exact owner CLI namespace/signing command and final artifact digest, then stop for owner publication of **only `0.1.1`**. Preparation and subsequent owner publication are complete.
  - [x] Owner: publish **only `0.1.1`** with the saved descriptor and registered namespace signer, using the [exact Tool batch commands](m15a1-tool-batch-verification.md). No builder publication was performed.
  - [x] After owner publication: verify independent Registry APDS/artifact/signature/attestation/scan and README state; trusted exact-version clean install/frozen replay; compare old-release digest/installability. Research Skill pins/README are updated and published. Future Template/workspace pin and README/test updates remain in their own open tasks below.
  - [x] **Web acceptance:** owner confirms publication and visibility on the website; recorded as owner-reported, separately from automated Registry/install checks. [Close-out evidence](m15a1-completed-package-batch.md).

- [x] **@zack/markdown-chunk — 0.1.1 → 0.1.2 (published and verified)** (`agentpm-examples/tools-python/markdown-chunk/`)
  - [x] Confirm target `0.1.2` is unused; record the prior release's full artifact digest, signature/attestation state and a trusted install baseline. Preserve every historical release unchanged. The historical archive is missing its declared `README.md` (`APDS-ID-004`), a real packaging defect requiring a new release.
  - [x] Add explicit `standard: {"id":"agentpm","version":"1.0.0"}` and the pinned APDS schema hint; synchronize the new version across manifest/project metadata. Preserve Tool logic and input/output schemas. Owner authorized matching summarize-text: use `python -u -m markdown_chunk` and relative imports in `__main__.py`, removing the manual `sys.path` bootstrap. Verify installed CLI execution and update README commands with the same change.
  - [x] Synchronize `pyproject.toml` and applicable lock metadata; run the existing uv-based tests and verify the reviewed Python dependency resolution and managed-environment packaging. Confirm the actual archive contains its declared README, runtime files and all other required content; correct packaging declarations only as needed.
  - [x] **README gate, as this package is handled:** verify/update package and affected root/consumer/Template READMEs, documented commands, prerequisites and links. Use the released CLI production default without redundant URL exports. Record no impact where appropriate. No Card for Tools.
  - [x] Run strict standalone/packaged lint, the real strict package path, existing relevant tests and installed-Tool smoke checks with bounded local fixtures. Validate the actual saved archive through the API dependency-content validator, not only its manifest; no live crawl or model call without separate authorization. Apple Silicon macOS checks pass; other platforms remain untested. The local CLI smoke uses explicit fixture-only Python selection sidecars, not production cryptographic proof; Actual production-trusted installation/frozen replay is now also verified in the close-out evidence, superseding the fixture-only limitation for that gate.
  - [x] Resolve the observed HTTP 403 request-filter false positive: remove only redundant inline backtick-formatted Python command prose, retain the valid fenced examples, confirm full README bodies pass the non-mutating edge diagnostic, and rebuild/revalidate the saved archive. Subsequent owner publication succeeded and is independently verified.
  - [x] Prepare the exact owner CLI namespace/signing command and final artifact digest, then stop for owner publication of **only `0.1.2`**. Preparation and subsequent owner publication are complete.
  - [x] Owner: publish **only `0.1.2`** with the saved descriptor and registered namespace signer, using the [exact Tool batch commands](m15a1-tool-batch-verification.md). No builder publication was performed.
  - [x] After owner publication: verify independent Registry APDS/artifact/signature/attestation/scan and README state; trusted exact-version clean install/frozen replay; compare old-release digest/installability. Research Skill pins/README are updated and published. Future Template/workspace pin and README/test updates remain in their own open tasks below.
  - [x] **Web acceptance:** owner confirms publication and visibility on the website; recorded as owner-reported, separately from automated Registry/install checks. [Close-out evidence](m15a1-completed-package-batch.md).

- [x] **@zack/research-brief-playbook — 0.1.0 → 0.1.1 (published and verified)** (`agentpm-examples/skill-packages/research-brief-playbook/`)
  - [x] Add `"standard": {"id": "agentpm", "version": "1.0.0"}` and the pinned APDS schema hint; bump `agent.json` to `0.1.1` and synchronize this release's own metadata/usage references.
  - [x] Update the selected dependency pins: `@zack/summarize-text@0.1.8` → `@zack/summarize-text@0.1.11`.
  - [x] Update the summarizer pin in the Skill manifest and any corresponding `SKILL.md`, `references/` or scripts. The summarizer and five repaired Tool pins are now current. Preserve the research procedure.
  - [x] Initial Skill standalone/packaged source/archive checks and manual/wrapper checks pass. These do not establish dependency-content validity or publication readiness.
  - [x] After the five Tool releases are published, update their exact pins, rebuild the Skill and repeat strict standalone/packaged/resolved checks, actual saved-archive inspection, and existing manual/wrapper checks.
  - [x] Diagnose the real publication failure: all five historical Tool archives omit their declared README (`APDS-ID-004`); only the selected summarizer passes the API dependency-content check. The earlier manifest-only publication replay bypassed that check and is insufficient evidence. The initial descriptor was withdrawn. The corrected retry descriptor and six real dependency archives subsequently pass full validation; retain the failure as history.
  - [x] Remove migration-specific missing-standard/incomplete-dependency commentary from the Skill README, per owner feedback; keep that history in milestone evidence.
  - [x] **README gate before retry:** refresh the exact dependency list and any affected manual/reference/root/consumer instructions as the new pins are selected. Describe purpose, dependencies, prerequisites and normal usage; do not couple the README to the temporary migration state or claim conformance/readiness not established by evidence. No Card for this Skill.
  - [x] Confirm `0.1.1` is unused; capture the `0.1.0` full attested digest and verify a signed/attested clean install and downloaded archive hash. All old digests remain unchanged after local preparation; see the batch evidence.
  - [x] Select the published repaired versions: `@zack/web-page-extract@0.1.4`; `@zack/robots-aware-crawl@0.1.3`; `@zack/document-convert@0.1.1`; `@zack/table-extract@0.1.1`; `@zack/markdown-chunk@0.1.2`. Keep `summarize-text@0.1.11`; do not mutate old archives.
  - [x] Replay the complete API publication path with actual verified dependency archive bytes, including `dependency_loader` / `_dependency_content`; a resolver returning only manifest dictionaries is not sufficient. Record the new descriptor/hash and only then restore the owner publication handoff.
  - [x] Owner: publish **only `0.1.1`** via the direct CLI namespace/signing flow, then verify independent Registry APDS results and recorded artifact/signature/attestation/scan states. Never replace an existing version's bytes.
  - [x] Clean-install and frozen-replay the new version; compare old-version digests/installability afterward. Verify the published README content and links; Cards are limited to Agent Package READMEs.
  - [x] **Web acceptance:** owner confirms publication and visibility on the website; recorded as owner-reported, separately from automated Registry/install checks. [Close-out evidence](m15a1-completed-package-batch.md).

- [x] **@zack/devwork-copilot — 0.1.10 → 0.1.11 (published and verified)** (`agentpm-examples/agent-packages/devwork-python/`)
  - [x] Preserve the existing `standard` declaration and pinned schema hint; bump `agent.json` to `0.1.11` and synchronize this release's own metadata/usage references.
  - [x] Update the selected dependency pins: `@zack/summarize-text@0.1.10` → `@zack/summarize-text@0.1.11`; `@zack/devwork-maintainer-guide@0.1.0` → `@zack/devwork-maintainer-guide@0.1.1`; `@zack/devwork-maintainer-state@0.1.0` → `@zack/devwork-maintainer-state@0.1.1`; `@zack/devwork-maintainer-style@0.1.0` → `@zack/devwork-maintainer-style@0.1.1`; `@zack/devwork-triage-loop@0.1.0` → `@zack/devwork-triage-loop@0.1.1`.
  - [x] When Devwork is republished, validate the exact published `@zack/devwork-triage-loop@0.1.1` in this Agent's resolved graph; this future consuming-Agent check moved here from the completed Loop package item.
  - [x] Update changed selected Component references coherently, retaining the already-current triage Skill pin. Preserve existing binding identities and supplied consumer-context requirements; verify direct and Skill-inherited Tool resolution without widening access.
  - [x] Update the supplied-text example to the new Agent/Tool versions, state provider/cost prerequisites and expected report/trace evidence, and retain the distinction from live GitHub actions. It is a proposed configurable M15B starter, not a hardcoded permanent default or an already measured first-run success.
  - [x] Run strict standalone and packaged validation plus the applicable build/tests/inspection; validate the exact resolved graph for composed packages. Record the final artifact and readiness limits without treating conformance as execution readiness. Complete API publication validation with all seven actual trusted dependency archives passes.
  - [x] **README gate for this package, before publication:** update its README and any affected Template-payload/consumer READMEs and `agentpm-examples/README.md` as this package is changed. Cover affected purpose/composition, prerequisites, setup/build/install/run commands, manifest/version examples, links and readiness claims, not just version strings. Paste its latest-by-default Card snippet from its public detail page with the generated kind/alt text. Verify affected commands/links or record no README impact; do not defer this work to the end of the milestone.
  - [x] Record old-version digests, publish **only `0.1.11`** via the owner-run direct CLI namespace/signing flow, and verify independent Registry APDS results and recorded artifact/signature/scan states. Never replace an existing version's bytes.
  - [x] Clean-install and frozen-replay the new version; compare old-version digests/installability afterward. Owner accepted this README Card in local Markdown preview; latest PNG and detail destination are verified. Actual GitHub rendering is now owner-approved in the shared checkpoint below; no new cache timing or viewport measurements were supplied.
  - [x] Capture original Agent full attested digest, trusted clean install/frozen replay and unchanged archive bytes; verify production detail-generated latest Card snippet and public PNG. Owner web/local Markdown acceptance is recorded; Actual GitHub README rendering is now owner-approved in the shared checkpoint below.
  - [x] Validate exact published `@zack/devwork-triage-loop@0.1.1` and preserved binding identities in the local candidate resolved graph; post-publication confirmation remains above.
  - [x] Owner confirms publication and web acceptance. Actual new-Agent signature/attestation-required clean install/frozen replay, exact selected graph, published archive/README bytes, original digest/installability and readiness-only diagnostics pass. [Publication close-out](m15a1-agent-closeout.md).

- [x] **@zack/csv-query — 0.1.4 → 0.1.5 (published and verified)** (`agentpm-examples/tools-python/csv-query/`)
  - [x] Check the published version map and target `0.1.5` availability; record full prior-version digest/signature/attestation and trusted install baseline. Availability was checked before preparation; the final recheck records publication state. Availability is not a reservation.
  - [x] Include its declared README in the actual archive; preserve CSV behavior and schemas. Add the supported standard declaration and pinned schema hint; synchronize version/project metadata only for a genuine content/packaging change.
  - [x] Follow the owner’s existing Python entrypoint preference: use `python -u -m csv_query` and relative imports, removing path bootstrapping if present; verify native/installed success and error behavior without changing the Tool contract.
  - [x] Preserve business logic and input/output/environment contracts; synchronize applicable build/lock metadata, run existing native tests/builds and inspect required files in the actual saved archive.
  - [x] **README gate while handling this package:** update package and affected root/consumer/Template README commands, prerequisites and links; use the CLI production default and add no Card. Record no-impact decisions; keep migration diagnostics in milestone evidence.
  - [x] Run strict standalone/source-packaged/archive-packaged checks, real strict packaging and full API dependency-loader/content/hash validation using actual archive bytes. [Saved descriptors, hashes and owner publish commands](m15a1-ops-repair-verification.md) are ready. For the Skill, full local validation uses the actual new Slack Tool candidate archive; real published-dependency verification remains a required server/post-publication gate.
  - [x] Owner: publish only the unused prepared new version through the namespace/signing flow; independently verify Registry APDS/artifact/signature/attestation/scan/README states, then trusted clean install/frozen replay and historical immutability.
  - [x] Dependency handoff complete: Slack Skill is published and Ops/Research candidate pins/README lists now select the repaired releases. Future Template/workspace updates remain in their own open tasks below; they are not claimed complete here.
  - [x] Owner began publication during final recordkeeping: public csv-query0.1.5 digest matches the final candidate exactly. Full post-publication install/README/trust checks remain open.

  - [x] Independently verified public archive/README hashes, Registry APDS/signature/attestation/recorded scan states, actual trusted clean install/frozen and historical digests/replay. Real published CSV/JSON module execution passes without fixtures. [Evidence](m15a1-remaining-agents-verification.md).

- [x] **@zack/json-transform — 0.1.1 → 0.1.2 (published and verified)** (`agentpm-examples/tools-python/json-transform/`)
  - [x] Check the published version map and target `0.1.2` availability; record full prior-version digest/signature/attestation and trusted install baseline. Availability was checked before preparation; the final recheck records publication state. Availability is not a reservation.
  - [x] Include its declared README; the Agent currently selects older 0.1.0, whose archive fails. Preserve JSON transformation behavior and schemas. Add the supported standard declaration and pinned schema hint; synchronize version/project metadata only for a genuine content/packaging change.
  - [x] Follow the owner’s existing Python entrypoint preference: use `python -u -m json_transform` and relative imports, removing path bootstrapping if present; verify native/installed success and error behavior without changing the Tool contract.
  - [x] Preserve business logic and input/output/environment contracts; synchronize applicable build/lock metadata, run existing native tests/builds and inspect required files in the actual saved archive.
  - [x] **README gate while handling this package:** update package and affected root/consumer/Template README commands, prerequisites and links; use the CLI production default and add no Card. Record no-impact decisions; keep migration diagnostics in milestone evidence.
  - [x] Run strict standalone/source-packaged/archive-packaged checks, real strict packaging and full API dependency-loader/content/hash validation using actual archive bytes. [Saved descriptors, hashes and owner publish commands](m15a1-ops-repair-verification.md) are ready. For the Skill, full local validation uses the actual new Slack Tool candidate archive; real published-dependency verification remains a required server/post-publication gate.
  - [x] Owner: publish only the unused prepared new version through the namespace/signing flow; independently verify Registry APDS/artifact/signature/attestation/scan/README states, then trusted clean install/frozen replay and historical immutability.
  - [x] Dependency handoff complete: Slack Skill is published and Ops/Research candidate pins/README lists now select the repaired releases. Future Template/workspace updates remain in their own open tasks below; they are not claimed complete here.

  - [x] Independently verified public archive/README hashes, Registry APDS/signature/attestation/recorded scan states, actual trusted clean install/frozen and historical digests/replay. Real published CSV/JSON module execution passes without fixtures. [Evidence](m15a1-remaining-agents-verification.md).

- [x] **@zack/slack-post-message — 0.1.2 → 0.1.3 (published and verified)** (`agentpm-examples/tools-node/slack-post-message/`)
  - [x] Check the published version map and target `0.1.3` availability; record full prior-version digest/signature/attestation and trusted install baseline. Availability was checked before preparation; the final recheck records publication state. Availability is not a reservation.
  - [x] Include its declared README; the Slack Skill currently selects older 0.1.1, whose archive fails. Preserve Slack actions, schemas and authorization requirements. Add the supported standard declaration and pinned schema hint; synchronize version/project metadata only for a genuine content/packaging change.
  - [x] Preserve implementation, entrypoint and input/output/environment contracts unless a separately approved repair is needed; synchronize applicable build/lock metadata, run existing native tests/builds and inspect required files in the actual saved archive.
  - [x] **README gate while handling this package:** update package and affected root/consumer/Template README commands, prerequisites and links; use the CLI production default and add no Card. Record no-impact decisions; keep migration diagnostics in milestone evidence.
  - [x] Run strict standalone/source-packaged/archive-packaged checks, real strict packaging and full API dependency-loader/content/hash validation using actual archive bytes. [Saved descriptors, hashes and owner publish commands](m15a1-ops-repair-verification.md) are ready. For the Skill, full local validation uses the actual new Slack Tool candidate archive; real published-dependency verification remains a required server/post-publication gate.
  - [x] Owner: publish only the unused prepared new version through the namespace/signing flow; independently verify Registry APDS/artifact/signature/attestation/scan/README states, then trusted clean install/frozen replay and historical immutability.
  - [x] Dependency handoff complete: Slack Skill is published and Ops/Research candidate pins/README lists now select the repaired releases. Future Template/workspace updates remain in their own open tasks below; they are not claimed complete here.

  - [x] Independently verified public archive/README hashes, Registry APDS/signature/attestation/recorded scan states, actual trusted clean install/frozen and historical digests/replay. Real published CSV/JSON module execution passes without fixtures. [Evidence](m15a1-remaining-agents-verification.md).

- [x] **@zack/translate-text — 0.1.4 → 0.1.5 (published and verified)** (`agentpm-examples/tools-node/translate-text/`)
  - [x] Check the published version map and target `0.1.5` availability; record full prior-version digest/signature/attestation and trusted install baseline. Availability was checked before preparation; the final recheck records publication state. Availability is not a reservation.
  - [x] Include the declared LICENSE in the actual archive and verify any declared README; preserve translation/provider behavior and schemas. Add the supported standard declaration and pinned schema hint; synchronize version/project metadata only for a genuine content/packaging change.
  - [x] Preserve implementation, entrypoint and input/output/environment contracts unless a separately approved repair is needed; synchronize applicable build/lock metadata, run existing native tests/builds and inspect required files in the actual saved archive.
  - [x] **README gate while handling this package:** update package and affected root/consumer/Template README commands, prerequisites and links; use the CLI production default and add no Card. Record no-impact decisions; keep migration diagnostics in milestone evidence.
  - [x] Run strict standalone/source-packaged/archive-packaged checks, real strict packaging and full API dependency-loader/content/hash validation using actual archive bytes. [Saved descriptors, hashes and owner publish commands](m15a1-ops-repair-verification.md) are ready. For the Skill, full local validation uses the actual new Slack Tool candidate archive; real published-dependency verification remains a required server/post-publication gate.
  - [x] Owner: publish only the unused prepared new version through the namespace/signing flow; independently verify Registry APDS/artifact/signature/attestation/scan/README states, then trusted clean install/frozen replay and historical immutability.
  - [x] Dependency handoff complete: Slack Skill is published and Ops/Research candidate pins/README lists now select the repaired releases. Future Template/workspace updates remain in their own open tasks below; they are not claimed complete here.

  - [x] Independently verified public archive/README hashes, Registry APDS/signature/attestation/recorded scan states, actual trusted clean install/frozen and historical digests/replay. Real published CSV/JSON module execution passes without fixtures. [Evidence](m15a1-remaining-agents-verification.md).

- [x] **@zack/slack-status-update — 0.1.0 → 0.1.1 (published and verified)** (`agentpm-examples/skill-packages/slack-status-update/`)
  - [x] Check the published version map and target `0.1.1` availability; record full prior-version digest/signature/attestation and trusted install baseline. Availability was checked before preparation; the final recheck records publication state. Availability is not a reservation.
  - [x] Select the repaired published Slack Tool in a new Skill version; update dependency documentation and validate the actual Tool archive without executing live Slack actions. Add the supported standard declaration and pinned schema hint; synchronize version/project metadata only for a genuine content/packaging change.
  - [x] Prepare the exact Slack Tool0.1.3 pin in the Skill manifest, README and version-bearing contract reference; manual, helper and example procedure bytes are unchanged. Three wrapper modes and two invalid-arity guards pass without live Slack calls. Actual dependency publication is still required before the Skill publish step.
  - [x] **README gate while handling this package:** update package and affected root/consumer/Template README commands, prerequisites and links; use the CLI production default and add no Card. Record no-impact decisions; keep migration diagnostics in milestone evidence.
  - [x] Run strict standalone/source-packaged/archive-packaged checks, real strict packaging and full API dependency-loader/content/hash validation using actual archive bytes. [Saved descriptors, hashes and owner publish commands](m15a1-ops-repair-verification.md) are ready. For the Skill, full local validation uses the actual new Slack Tool candidate archive; real published-dependency verification remains a required server/post-publication gate.
  - [x] Owner: publish only the unused prepared new version through the namespace/signing flow; independently verify Registry APDS/artifact/signature/attestation/scan/README states, then trusted clean install/frozen replay and historical immutability.
  - [x] Dependency handoff complete: Slack Skill is published and Ops/Research candidate pins/README lists now select the repaired releases. Future Template/workspace updates remain in their own open tasks below; they are not claimed complete here.

  - [x] Independently verified public archive/README hashes, Registry APDS/signature/attestation/recorded scan states, actual trusted clean install/frozen and historical digests/replay. Real published CSV/JSON module execution passes without fixtures. [Evidence](m15a1-remaining-agents-verification.md).

- [x] **@zack/ops-console — 0.1.5 → 0.1.6 (published and verified)** (`agentpm-examples/agent-packages/ops-python/`)
  - [x] After repaired publications, select csv-query0.1.5, json-transform0.1.2 and slack-status-update0.1.1 (or revised unused versions); retain other selected dependencies and binding identities.
  - [x] Add `"standard": {"id": "agentpm", "version": "1.0.0"}` and the pinned APDS schema hint; bump `agent.json` to `0.1.6` and synchronize this release's own metadata/usage references.
  - [x] Update the selected dependency pins: `@zack/issue-triage-playbook@0.1.0` → `@zack/issue-triage-playbook@0.1.1`.
  - [x] Update the selected Skill dependency and verify inherited Tools, existing phase bindings and Memory references against the new resolved graph. Preserve the other pinned packages and the operations workflow.
  - [x] Strict standalone/source-packaged/archive-packaged checks pass. Actual trusted dependency install/frozen replay and resolved-graph inspection completed; raw strict resolved checks report historical missing declarations. The original blocked snapshot is superseded by accepted full validation of the repaired graph and actual published Agent checks. [Close-out evidence](m15a1-agent-closeout.md).
  - [x] **README gate for this package, before publication:** update its README and any affected Template-payload/consumer READMEs and `agentpm-examples/README.md` as this package is changed. Cover affected purpose/composition, prerequisites, setup/build/install/run commands, manifest/version examples, links and readiness claims, not just version strings. Paste its latest-by-default Card snippet from its public detail page with the generated kind/alt text. Verify affected commands/links or record no README impact; do not defer this work to the end of the milestone.
  - [x] Publish **only `0.1.6`** via the owner-run direct CLI namespace/signing flow, and verify independent Registry APDS results and recorded artifact/signature/scan states. Never replace an existing version's bytes.
  - [x] Clean-install and frozen-replay the new version; compare old-version digests/installability afterward. Owner accepted this README Card in local Markdown preview; latest PNG and detail destination are verified. Actual GitHub rendering is now owner-approved in the shared checkpoint below; no new cache timing or viewport measurements were supplied.
  - [x] Capture original Agent full attested digest, trusted clean install/frozen replay and unchanged archive bytes; verify production detail-generated latest Card snippet and public PNG. Owner web/local Markdown acceptance is recorded; Actual GitHub README rendering is now owner-approved in the shared checkpoint below.
  - [x] Published repairs verified; exact Agent/README pins refreshed and descriptor rebuilt in `retry-build`. Complete API publication/dependency-loader checks pass with actual trusted published bytes and zero dependency-content failures. [Final handoff](m15a1-remaining-agents-verification.md).
  - [x] Record the retained historical compatibility boundary: standalone/packaged conformant; resolved evidence incomplete only for four unchanged legacy declarations (`APDS-ID-001`), accepted by the Registry policy. No required packaged content is missing.
  - [x] Owner confirms publication and web acceptance. Actual new-Agent signature/attestation-required clean install/frozen replay, exact selected graph, published archive/README bytes, original digest/installability and readiness-only diagnostics pass. [Publication close-out](m15a1-agent-closeout.md).

- [x] **@zack/research-console — 0.1.2 → 0.1.3 (published and verified)** (`agentpm-examples/agent-packages/research-node/`)
  - [x] After repaired publication, select translate-text0.1.5 (or the revised unused version), preserving the valid no-Loop Agent.
  - [x] Add `"standard": {"id": "agentpm", "version": "1.0.0"}` and the pinned APDS schema hint; bump `agent.json` to `0.1.3` and synchronize this release's own metadata/usage references.
  - [x] Update the selected dependency pins: `@zack/research-brief-playbook@0.1.0` → `@zack/research-brief-playbook@0.1.1`.
  - [x] Update the selected research Skill and its inherited Tool graph. Preserve the valid no-Loop Agent and explicitly retain the honest not-runnable-by-Harness explanation; do not add a Loop merely to make this a starter.
  - [x] Strict standalone/source-packaged/archive-packaged checks pass. Actual trusted dependency install/frozen replay and resolved-graph inspection completed; the final strict resolved graph and all Registry validation scopes are conformant. The original blocked snapshot is superseded by accepted full validation of the repaired graph and actual published Agent checks. [Close-out evidence](m15a1-agent-closeout.md).
  - [x] **README gate for this package, before publication:** update its README and any affected Template-payload/consumer READMEs and `agentpm-examples/README.md` as this package is changed. Cover affected purpose/composition, prerequisites, setup/build/install/run commands, manifest/version examples, links and readiness claims, not just version strings. Paste its latest-by-default Card snippet from its public detail page with the generated kind/alt text. Verify affected commands/links or record no README impact; do not defer this work to the end of the milestone.
  - [x] Publish **only `0.1.3`** via the owner-run direct CLI namespace/signing flow, and verify independent Registry APDS results and recorded artifact/signature/scan states. Never replace an existing version's bytes.
  - [x] Clean-install and frozen-replay the new version; compare old-version digests/installability afterward. Owner accepted this README Card in local Markdown preview; latest PNG and detail destination are verified. Actual GitHub rendering is now owner-approved in the shared checkpoint below; no new cache timing or viewport measurements were supplied.
  - [x] Capture original Agent full attested digest, trusted clean install/frozen replay and unchanged archive bytes; verify production detail-generated latest Card snippet and public PNG. Owner web/local Markdown acceptance is recorded; Actual GitHub README rendering is now owner-approved in the shared checkpoint below.
  - [x] Published repairs verified; exact Agent/README pins refreshed and descriptor rebuilt in `retry-build`. Complete API publication/dependency-loader checks pass with actual trusted published bytes and zero dependency-content failures. [Final handoff](m15a1-remaining-agents-verification.md).
  - [x] Strict resolved graph and API all scopes conformant; no-Loop validity and actual Harness `agent_missing_loop` diagnostic preserved.
  - [x] Owner confirms publication and web acceptance. Actual new-Agent signature/attestation-required clean install/frozen replay, exact selected graph, published archive/README bytes, original digest/installability and readiness-only diagnostics pass. [Publication close-out](m15a1-agent-closeout.md).

**Template execution — all seven published and verified**

[Verification and publish commands](m15a1-template-verification.md). All seven source changes, generated-project checks and old released-client compatibility checks pass. Six exact published versions now pass production evidence/README checks and generation, strict lint, tests and trusted install/frozen replay on both clients; old digests and frozen graphs remain intact. The sentiment repair and support0.1.9 are now published and independently verified; all 18 dependency-content checks pass. Owner accepts all package web appearances. See the [package-phase closeout](m15a1-package-closeout.md).

- [x] For each remaining Template, first establish a real content/packaging/dependency change requiring publication; do not bump an already-conformant unchanged package. Recheck the version map and old-version artifact/digest baseline before implementation; retain exact unselected dependency pins and immutable historical releases. If a target version is already taken, revise this plan before publishing.

- [x] **@zack/cli-automation-worker — 0.1.0 → 0.1.1** (`agentpm-examples/template-packages/cli-automation-worker/`)
  - [x] Add `"standard": {"id": "agentpm", "version": "1.0.0"}` and the pinned APDS schema hint; bump `agent.json` to `0.1.1` and synchronize this release's own metadata/usage references.
  - [x] Also synchronize the newly selected research Tool dependencies and generated README/code/test references: `@zack/document-convert@0.1.1`. Other pins are retained.
  - [x] Update the selected dependency pins: `@zack/summarize-text@0.1.8` → `@zack/summarize-text@0.1.11`.
  - [x] Update the Template dependency plus version-bearing commands in `template/scripts/run-daily-brief.sh`, README files and scaffold tests. Preserve CLI Tool execution and generated-project behavior.
  - [x] Generate a clean workspace from the final local archive; strict-lint its root and every packaged local Agent. Existing source/generated scaffold tests and genuine signature/attestation-required install/frozen replay pass. Exact selected pins and runtime/no-Loop diagnostics are recorded; generation does not run entrypoints.
  - [x] Actual exact-version production generation, strict root lint, scaffold tests and genuine signature/attestation-required install/frozen replay pass on both the builder and released CLI. These six ship no nested Agent payloads.
  - [x] **README gate for this package, before publication:** update its README and any affected Template-payload/consumer READMEs and `agentpm-examples/README.md` as this package is changed. Cover affected purpose/composition, prerequisites, setup/build/install/run commands, manifest/version examples, links and readiness claims, not just version strings. Verify affected commands/links or record no README impact; do not defer this work to the end of the milestone.
  - [x] Record old-version digests, publish **only `0.1.1`** via the owner-run direct CLI namespace/signing flow, and verify independent Registry APDS results and recorded artifact/signature/scan states. Never replace an existing version's bytes.
  - [x] Generate/install and frozen-replay the exact published Template workspace; compare old-version digests/installability afterward. Verify the published README content and links; Cards are limited to Agent Package READMEs.
  - [x] Full offline API publication validation accepts the exact saved archive; actual selected dependency archive/content checks pass with zero failures. [Evidence](m15a1-template-verification.md).

  - [x] Published archive and README match final source/build hashes. Registry standalone/packaged scopes pass; resolved evidence retains only the documented historical-declaration limitation where applicable. Original digests and real old frozen graphs pass after new publication. [Production evidence](assets/m15a1/templates/postpublication-verification.json).

- [x] **@zack/harness-minimal-agent — 0.1.1 → 0.1.2** (`agentpm-examples/template-packages/harness-minimal-agent/`)
  - [x] Add `"standard": {"id": "agentpm", "version": "1.0.0"}` and the pinned APDS schema hint; bump `agent.json` to `0.1.2` and synchronize this release's own metadata/usage references.
  - [x] Update the selected dependency pins: `@zack/devwork-copilot@0.1.6` → `@zack/devwork-copilot@0.1.11`.
  - [x] Replace the old `devwork-copilot@0.1.6` pin in the Template and generated README with the planned new exact Agent. Reconcile the displayed Component graph with that version, including the summarizer; remove the stale claim that this Agent excludes it.
  - [x] Keep both Harness configs, consumer context and scope guidance truthful for the new graph. Verify preflight, TUI/headless instructions, missing-provider guidance and the supplied-text path; this Template ships no nested Agent manifest, so do not add an unnecessary one.
  - [x] Generate a clean workspace from the final local archive; strict-lint its root and every packaged local Agent. Existing source/generated scaffold tests and genuine signature/attestation-required install/frozen replay pass. Exact selected pins and runtime/no-Loop diagnostics are recorded; generation does not run entrypoints.
  - [x] Actual exact-version production generation, strict root lint, scaffold tests and genuine signature/attestation-required install/frozen replay pass on both the builder and released CLI. These six ship no nested Agent payloads.
  - [x] **README gate for this package, before publication:** update its README and any affected Template-payload/consumer READMEs and `agentpm-examples/README.md` as this package is changed. Cover affected purpose/composition, prerequisites, setup/build/install/run commands, manifest/version examples, links and readiness claims, not just version strings. Verify affected commands/links or record no README impact; do not defer this work to the end of the milestone.
  - [x] Record old-version digests, publish **only `0.1.2`** via the owner-run direct CLI namespace/signing flow, and verify independent Registry APDS results and recorded artifact/signature/scan states. Never replace an existing version's bytes.
  - [x] Generate/install and frozen-replay the exact published Template workspace; compare old-version digests/installability afterward. Verify the published README content and links; Cards are limited to Agent Package READMEs.
  - [x] Full offline API publication validation accepts the exact saved archive; actual selected dependency archive/content checks pass with zero failures. [Evidence](m15a1-template-verification.md).

  - [x] Published archive and README match final source/build hashes. Registry standalone/packaged scopes pass; resolved evidence retains only the documented historical-declaration limitation where applicable. Original digests and real old frozen graphs pass after new publication. [Production evidence](assets/m15a1/templates/postpublication-verification.json).

- [x] **@zack/harness-provider-lab — 0.1.1 → 0.1.2** (`agentpm-examples/template-packages/harness-provider-lab/`)
  - [x] Add `"standard": {"id": "agentpm", "version": "1.0.0"}` and the pinned APDS schema hint; bump `agent.json` to `0.1.2` and synchronize this release's own metadata/usage references.
  - [x] Update the selected dependency pins: `@zack/devwork-maintainer-guide@0.1.0` → `@zack/devwork-maintainer-guide@0.1.1`.
  - [x] Update version-bearing payload references in `template/README.md`, Harness/provider configs, `template/runtime/` and `template/scripts/configure-agent-bindings.mjs` where they consume the selected Knowledge package. Preserve provider/SDK contracts, example vectors and existing dynamic binding behavior.
  - [x] Generate a clean workspace from the final local archive; strict-lint its root and every packaged local Agent. Existing source/generated scaffold tests and genuine signature/attestation-required install/frozen replay pass. Exact selected pins and runtime/no-Loop diagnostics are recorded; generation does not run entrypoints.
  - [x] Actual exact-version production generation, strict root lint, scaffold tests and genuine signature/attestation-required install/frozen replay pass on both the builder and released CLI. These six ship no nested Agent payloads.
  - [x] **README gate for this package, before publication:** update its README and any affected Template-payload/consumer READMEs and `agentpm-examples/README.md` as this package is changed. Cover affected purpose/composition, prerequisites, setup/build/install/run commands, manifest/version examples, links and readiness claims, not just version strings. Verify affected commands/links or record no README impact; do not defer this work to the end of the milestone.
  - [x] Record old-version digests, publish **only `0.1.2`** via the owner-run direct CLI namespace/signing flow, and verify independent Registry APDS results and recorded artifact/signature/scan states. Never replace an existing version's bytes.
  - [x] Generate/install and frozen-replay the exact published Template workspace; compare old-version digests/installability afterward. Verify the published README content and links; Cards are limited to Agent Package READMEs.
  - [x] Full offline API publication validation accepts the exact saved archive; actual selected dependency archive/content checks pass with zero failures. [Evidence](m15a1-template-verification.md).

  - [x] Published archive and README match final source/build hashes. Registry standalone/packaged scopes pass; resolved evidence retains only the documented historical-declaration limitation where applicable. Original digests and real old frozen graphs pass after new publication. [Production evidence](assets/m15a1/templates/postpublication-verification.json).

- [x] **@zack/mcp-tool-server — 0.1.0 → 0.1.1** (`agentpm-examples/template-packages/mcp-tool-server/`)
  - [x] Add `"standard": {"id": "agentpm", "version": "1.0.0"}` and the pinned APDS schema hint; bump `agent.json` to `0.1.1` and synchronize this release's own metadata/usage references.
  - [x] Also synchronize the newly selected research Tool dependencies and generated README/code/test references: `@zack/document-convert@0.1.1`. Other pins are retained.
  - [x] Update the selected dependency pins: `@zack/summarize-text@0.1.8` → `@zack/summarize-text@0.1.11`.
  - [x] Update the Template and version-bearing payload/README/test references to the new summarizer. Preserve MCP server behavior and environment guidance; scaffolding must not start the server or run authored commands automatically.
  - [x] Also update the selected `@zack/translate-text@0.1.4` → `0.1.5` pin wherever this Template or its local Agent payload consumes it; this is the already-published owner-approved Tool repair.
  - [x] Generate a clean workspace from the final local archive; strict-lint its root and every packaged local Agent. Existing source/generated scaffold tests and genuine signature/attestation-required install/frozen replay pass. Exact selected pins and runtime/no-Loop diagnostics are recorded; generation does not run entrypoints.
  - [x] Actual exact-version production generation, strict root lint, scaffold tests and genuine signature/attestation-required install/frozen replay pass on both the builder and released CLI. These six ship no nested Agent payloads.
  - [x] **README gate for this package, before publication:** update its README and any affected Template-payload/consumer READMEs and `agentpm-examples/README.md` as this package is changed. Cover affected purpose/composition, prerequisites, setup/build/install/run commands, manifest/version examples, links and readiness claims, not just version strings. Verify affected commands/links or record no README impact; do not defer this work to the end of the milestone.
  - [x] Record old-version digests, publish **only `0.1.1`** via the owner-run direct CLI namespace/signing flow, and verify independent Registry APDS results and recorded artifact/signature/scan states. Never replace an existing version's bytes.
  - [x] Generate/install and frozen-replay the exact published Template workspace; compare old-version digests/installability afterward. Verify the published README content and links; Cards are limited to Agent Package READMEs.
  - [x] Full offline API publication validation accepts the exact saved archive; actual selected dependency archive/content checks pass with zero failures. [Evidence](m15a1-template-verification.md).

  - [x] Published archive and README match final source/build hashes. Registry standalone/packaged scopes pass; resolved evidence retains only the documented historical-declaration limitation where applicable. Original digests and real old frozen graphs pass after new publication. [Production evidence](assets/m15a1/templates/postpublication-verification.json).

- [x] **@zack/research-assistant-node — 0.1.1 → 0.1.2** (`agentpm-examples/template-packages/research-assistant-node/`)
  - [x] Add `"standard": {"id": "agentpm", "version": "1.0.0"}` and the pinned APDS schema hint; bump `agent.json` to `0.1.2` and synchronize this release's own metadata/usage references.
  - [x] Also synchronize the newly selected research Tool dependencies and generated README/code/test references: `@zack/web-page-extract@0.1.4`, `@zack/robots-aware-crawl@0.1.3`, `@zack/document-convert@0.1.1`, `@zack/table-extract@0.1.1`, `@zack/markdown-chunk@0.1.2`. Other pins are retained.
  - [x] Update the selected dependency pins: `@zack/summarize-text@0.1.8` → `@zack/summarize-text@0.1.11`.
  - [x] Update the Template and any generated app/README/test references to the new summarizer. Keep the current Node orchestration, SDK interfaces and unselected Tool pins; do not blindly replace the separately customized research app with Template output.
  - [x] Also update the selected `@zack/translate-text@0.1.4` → `0.1.5` pin wherever this Template or its local Agent payload consumes it; this is the already-published owner-approved Tool repair.
  - [x] Generate a clean workspace from the final local archive; strict-lint its root and every packaged local Agent. Existing source/generated scaffold tests and genuine signature/attestation-required install/frozen replay pass. Exact selected pins and runtime/no-Loop diagnostics are recorded; generation does not run entrypoints.
  - [x] Actual exact-version production generation, strict root lint, scaffold tests and genuine signature/attestation-required install/frozen replay pass on both the builder and released CLI. These six ship no nested Agent payloads.
  - [x] **README gate for this package, before publication:** update its README and any affected Template-payload/consumer READMEs and `agentpm-examples/README.md` as this package is changed. Cover affected purpose/composition, prerequisites, setup/build/install/run commands, manifest/version examples, links and readiness claims, not just version strings. Verify affected commands/links or record no README impact; do not defer this work to the end of the milestone.
  - [x] Record old-version digests, publish **only `0.1.2`** via the owner-run direct CLI namespace/signing flow, and verify independent Registry APDS results and recorded artifact/signature/scan states. Never replace an existing version's bytes.
  - [x] Generate/install and frozen-replay the exact published Template workspace; compare old-version digests/installability afterward. Verify the published README content and links; Cards are limited to Agent Package READMEs.
  - [x] Full offline API publication validation accepts the exact saved archive; actual selected dependency archive/content checks pass with zero failures. [Evidence](m15a1-template-verification.md).

  - [x] Published archive and README match final source/build hashes. Registry standalone/packaged scopes pass; resolved evidence retains only the documented historical-declaration limitation where applicable. Original digests and real old frozen graphs pass after new publication. [Production evidence](assets/m15a1/templates/postpublication-verification.json).

- [x] **@zack/sentiment-analysis — 0.1.5 → 0.1.6** (`agentpm-examples/tools-python/sentiment-analysis/`; owner-approved repair before support)
  - [x] Owner approves this additional Tool repair before the support Template. Record source/old-artifact baselines; keep `0.1.5` immutable.
  - [x] Add the explicit standard and pinned APDS schema; bump manifest/project metadata to `0.1.6`. Include the declared README/license and runtime source in the archive.
  - [x] Use the proven Python module entrypoint without `sys.path`/vendored import injection; preserve VADER scoring, thresholds, JSON I/O and exit behavior. Declare its runtime dependencies and prepare the real portable `agent.lock`.
  - [x] Update the package README, affected root/publishing README and release plan during this package work. Document uv development/tests, installed Tool use and CLI publication; no Card applies.
  - [x] Run native tests and original-versus-module comparisons, strict standalone/source/archive checks, actual API archive/dependency-content validation and an installed CLI runtime/frozen check. Preserve the malformed historical archive as a negative control; record any fixture-only trust limitations.
  - [x] Stop with the exact final archive/descriptor ready for owner CLI publication. Do not publish it or repin/rebuild support before the owner publishes and the new Tool is independently verified.
  - [x] Owner publishes only `0.1.6`; verify Registry APDS scopes, README/artifact digests, signatures/attestations and recorded scan states. Then genuine trusted clean install/frozen/runtime checks and old digest/installability replay.
  - [x] After actual Tool publication verification, repin support’s local `escalation-reviewer` and package/payload READMEs, rebuild the Template and repeat its complete nested graph checks. The three existing checked-in consumer updates remain in their separate tasks below.

  - [x] Final prepared archive and portable lock match source; all API scopes conformant. Five tests/nine original-module comparisons, three installed CLI cases, fixture frozen replay and real historical trust checks pass. [Publish handoff](m15a1-sentiment-verification.md).

  - [x] Owner publication confirmed. Actual archive/README, all Registry scopes, real signed/attested clean install, three genuine module runs, frozen replay and historical digest/graph checks pass. [Production evidence](assets/m15a1/sentiment-analysis/postpublication-verification.json).

- [x] **@zack/support-assistant-workspace — 0.1.8 → 0.1.9** (`agentpm-examples/template-packages/support-assistant-workspace/`)
  - [x] Add `"standard": {"id": "agentpm", "version": "1.0.0"}` and the pinned APDS schema hint; bump `agent.json` to `0.1.9` and synchronize this release's own metadata/usage references.
  - [x] Update the selected dependency pins: `@zack/summarize-text@0.1.8` → `@zack/summarize-text@0.1.11`; `@zack/ops-console@0.1.1` → `@zack/ops-console@0.1.6`.
  - [x] Add `standard` and pinned `$schema` hints to `template/agents/answer-drafter.agent.json` and `template/agents/escalation-reviewer.agent.json`. They remain local generated Agent definitions at their own existing versions, not two additional Registry releases or Card identities.
  - [x] Update the Template dependency pins and `template/app/main.py::SUMMARY_SPEC`, README examples and scaffold tests. Keep the existing support Loop/Knowledge/Memory/Profile and local-role behavior; no recursive multi-agent execution feature is introduced.
  - [x] Also update the selected `@zack/translate-text@0.1.4` → `0.1.5` pin wherever this Template or its local Agent payload consumes it; this is the already-published owner-approved Tool repair.
  - [x] Generate a clean workspace from the final local archive; strict-lint its root and every packaged local Agent. Existing source/generated scaffold tests and genuine signature/attestation-required install/frozen replay pass. Exact selected pins and runtime/no-Loop diagnostics are recorded; generation does not run entrypoints.
  - [x] After owner publication, repeat generation, strict root/nested lint, scaffold tests and trusted install/frozen replay using this exact published Template version.
  - [x] **README gate for this package, before publication:** update its README and any affected Template-payload/consumer READMEs and `agentpm-examples/README.md` as this package is changed. Cover affected purpose/composition, prerequisites, setup/build/install/run commands, manifest/version examples, links and readiness claims, not just version strings. Verify affected commands/links or record no README impact; do not defer this work to the end of the milestone.
  - [x] Record old-version digests, publish **only `0.1.9`** via the owner-run direct CLI namespace/signing flow, and verify independent Registry APDS results and recorded artifact/signature/scan states. Never replace an existing version's bytes.
  - [x] Clean-install and frozen-replay the new version; compare old-version digests/installability afterward. Verify the published README content and links; Cards are limited to Agent Package READMEs.
  - [x] Root Template publication validation accepts the archive, but checking every nested Agent dependency separately exposes missing `README.md` and `LICENSE` in `sentiment-analysis@0.1.5`. No later public version exists.
  - [x] Verified published sentiment-analysis0.1.6; local reviewer and both READMEs now select it. Root Template remains 0.1.9 and local Agent versions remain 0.1.0. No Ops republication is needed.
  - [x] New `retry-build` archive passes full API publication and real content/hash checks for all 18 dependencies, with zero content failures. Both local Agent resolved graphs are conformant. Root resolved evidence retains only historical APDS-ID-001 incompleteness.
  - [x] Builder/released CLI generation, all three strict manifest checks, scaffold tests, genuine trusted install/frozen replay, SDK no-key topology/Loop smoke and installed sentiment execution pass. Original0.1.8 digest/graph preserved. [Ready handoff](m15a1-support-retry-verification.md).

  - [x] Owner confirms publication and web acceptance. Actual 0.1.9 archive/README and independent Registry results match the retry build. Builder/released CLI exact public generation, three manifest lints, scaffold tests and trusted install/frozen replay pass; SDK no-key, real sentiment runtime and original 0.1.8 graph replay pass. [Current closeout](m15a1-package-closeout.md).

- [x] **@zack/triage-worker-python — 0.1.3 → 0.1.4** (`agentpm-examples/template-packages/triage-worker-python/`)
  - [x] Add `"standard": {"id": "agentpm", "version": "1.0.0"}` and the pinned APDS schema hint; bump `agent.json` to `0.1.4` and synchronize this release's own metadata/usage references.
  - [x] Update the selected dependency pins: `@zack/summarize-text@0.1.8` → `@zack/summarize-text@0.1.11`; `@zack/ops-console@0.1.1` → `@zack/ops-console@0.1.6`.
  - [x] Update the Template Agent/Tool pins and every corresponding generated code, README and scaffold-test reference. Preserve the generated Python workflow and supported SDK flow.
  - [x] Generate a clean workspace from the final local archive; strict-lint its root and every packaged local Agent. Existing source/generated scaffold tests and genuine signature/attestation-required install/frozen replay pass. Exact selected pins and runtime/no-Loop diagnostics are recorded; generation does not run entrypoints.
  - [x] Actual exact-version production generation, strict root lint, scaffold tests and genuine signature/attestation-required install/frozen replay pass on both the builder and released CLI. These six ship no nested Agent payloads.
  - [x] **README gate for this package, before publication:** update its README and any affected Template-payload/consumer READMEs and `agentpm-examples/README.md` as this package is changed. Cover affected purpose/composition, prerequisites, setup/build/install/run commands, manifest/version examples, links and readiness claims, not just version strings. Verify affected commands/links or record no README impact; do not defer this work to the end of the milestone.
  - [x] Record old-version digests, publish **only `0.1.4`** via the owner-run direct CLI namespace/signing flow, and verify independent Registry APDS results and recorded artifact/signature/scan states. Never replace an existing version's bytes.
  - [x] Generate/install and frozen-replay the exact published Template workspace; compare old-version digests/installability afterward. Verify the published README content and links; Cards are limited to Agent Package READMEs.
  - [x] Full offline API publication validation accepts the exact saved archive; actual selected dependency archive/content checks pass with zero failures. [Evidence](m15a1-template-verification.md).

  - [x] Published archive and README match final source/build hashes. Registry standalone/packaged scopes pass; resolved evidence retains only the documented historical-declaration limitation where applicable. Original digests and real old frozen graphs pass after new publication. [Production evidence](assets/m15a1/templates/postpublication-verification.json).

**Affected consumer workspaces — updates only, not ten additional publications**

Use the new exact versions above wherever a scoped package is consumed. Add/preserve `standard` and a pinned `$schema` in each existing local manifest, including local Agent mirrors; preserve consumer ownership and valid no-Loop states. Replace only affected references, not every historical version string in the repository. Lockfiles must come from real post-publication resolution/install, never fabricated digests.

- [x] **`agentpm-examples/agent-app-devwork-python/`**
  - [x] Update `app/tooling.py`, `app/sdk_smoke.py`, `tests/test_manifest.py` and README Agent pins (`0.1.8` to the new Devwork release). Preserve the explicit test that this app has no local `agent.json`; do not introduce one.
  - [x] Reinstall the selected published versions and regenerate/review `agent.lock` and applicable workspace metadata from real results; keep runtime/cache/state directories out of the source change.
  - [x] Run strict lint where a local manifest exists, the existing documented app/scaffold tests and its SDK/CLI smoke. Keep existing orchestration and environment requirements; record any credential-dependent run separately.

- [x] **`agentpm-examples/agent-app-node/`**
  - [x] Update the selected Tool request/call references in `agent.json`, `src/main.ts` and README. Keep this app labeled legacy, not the recommended Node first-run path.
  - [x] After publication, synchronize the newly selected `@zack/sentiment-analysis@0.1.6` manifest/code/README reference (including the support local reviewer mirror); then resolve actual locks.
  - [x] Reinstall the selected published versions and regenerate/review `agent.lock` and applicable workspace metadata from real results; keep runtime/cache/state directories out of the source change.
  - [x] Run strict lint where a local manifest exists, the existing documented app/scaffold tests and its SDK/CLI smoke. Keep existing orchestration and environment requirements; record any credential-dependent run separately.

- [x] **`agentpm-examples/agent-app-python/`**
  - [x] Update the selected Tool request/call references in `agent.json`, `app/main.py` and README. Keep this app labeled legacy, not the recommended Python first-run path.
  - [x] After publication, synchronize the newly selected `@zack/sentiment-analysis@0.1.6` manifest/code/README reference (including the support local reviewer mirror); then resolve actual locks.
  - [x] Reinstall the selected published versions and regenerate/review `agent.lock` and applicable workspace metadata from real results; keep runtime/cache/state directories out of the source change.
  - [x] Run strict lint where a local manifest exists, the existing documented app/scaffold tests and its SDK/CLI smoke. Keep existing orchestration and environment requirements; record any credential-dependent run separately.

- [x] **`agentpm-examples/agent-app-ops-python/`**
  - [x] Update the selected Tool, package-root/workspace references and any expected versions in `agent.json`, `agentpm.workspace.json`, `app/tooling.py`, README and `tests/test_scaffold.py`. Preserve its existing LangChain orchestration.
  - [x] Reinstall the selected published versions and regenerate/review `agent.lock` and applicable workspace metadata from real results; keep runtime/cache/state directories out of the source change.
  - [x] Run strict lint where a local manifest exists, the existing documented app/scaffold tests and its SDK/CLI smoke. Keep existing orchestration and environment requirements; record any credential-dependent run separately.

- [x] **`agentpm-examples/agent-app-research-node/`**
  - [x] Update the selected Skill request and its inherited Tool expectations in `agent.json`, README and `src/sdk-smoke.ts`. Preserve its direct OpenAI orchestration and any intentional customization beyond Template output.
  - [x] Verify all five repaired research Tool versions inherited from the updated Skill and synchronize SDK-smoke expectations/README.
  - [x] Reinstall the selected published versions and regenerate/review `agent.lock` and applicable workspace metadata from real results; keep runtime/cache/state directories out of the source change.
  - [x] Run strict lint where a local manifest exists, the existing documented app/scaffold tests and its SDK/CLI smoke. Keep existing orchestration and environment requirements; record any credential-dependent run separately.

- [x] **`agentpm-examples/agent-app-support-assistant-workspace/`**
  - [x] Synchronize selected Agent/Tool pins in `agent.json`, `agentpm.workspace.json`, `app/main.py`, README and scaffold tests; add the declaration/hint to the two local `agents/*.agent.json` mirrors as well.
  - [x] After publication, synchronize the newly selected `@zack/sentiment-analysis@0.1.6` manifest/code/README reference (including the support local reviewer mirror); then resolve actual locks.
  - [x] Reinstall the selected published versions and regenerate/review `agent.lock` and applicable workspace metadata from real results; keep runtime/cache/state directories out of the source change.
  - [x] Run strict lint where a local manifest exists, the existing documented app/scaffold tests and its SDK/CLI smoke. Keep existing orchestration and environment requirements; record any credential-dependent run separately.

- [x] **`agentpm-examples/app-cli-automation-worker/`**
  - [x] Update selected Tool pins in `agent.json`, `scripts/run-daily-brief.sh`, README and scaffold tests; retain its matching Template behavior.
  - [x] Include the newly planned `document-convert@0.1.1` pin and its affected README/tests when this workspace is handled.
  - [x] Reinstall the selected published versions and regenerate/review `agent.lock` and applicable workspace metadata from real results; keep runtime/cache/state directories out of the source change.
  - [x] Run strict lint where a local manifest exists, the existing documented app/scaffold tests and its SDK/CLI smoke. Keep existing orchestration and environment requirements; record any credential-dependent run separately.

- [x] **`agentpm-examples/app-harness-minimal-agent/`**
  - [x] Refresh the installed Devwork root and generated `agentpm.workspace.json`/README graph for the new Agent, without inventing or hand-editing locked package digests.
  - [x] Reinstall the selected published versions and regenerate/review `agent.lock` and applicable workspace metadata from real results; keep runtime/cache/state directories out of the source change.
  - [x] Run strict lint where a local manifest exists, the existing documented app/scaffold tests and its SDK/CLI smoke. Keep existing orchestration and environment requirements; record any credential-dependent run separately.

- [x] **`agentpm-examples/app-harness-provider-lab/`**
  - [x] Update the selected Knowledge pin in `agent.json`, configs, `runtime/model-provider.mjs`, `runtime/reference-knowledge-runtime.mjs`, `scripts/configure-agent-bindings.mjs` and README; preserve its provider contracts.
  - [x] Reinstall the selected published versions and regenerate/review `agent.lock` and applicable workspace metadata from real results; keep runtime/cache/state directories out of the source change.
  - [x] Run strict lint where a local manifest exists, the existing documented app/scaffold tests and its SDK/CLI smoke. Keep existing orchestration and environment requirements; record any credential-dependent run separately.

- [x] **`agentpm-examples/app-mcp-tool-server/`**
  - [x] Update selected Tool pins in `agent.json`, README and scaffold tests; preserve MCP behavior and explicit startup.
  - [x] Include the newly planned `document-convert@0.1.1` pin and its affected README/tests when this workspace is handled.
  - [x] Reinstall the selected published versions and regenerate/review `agent.lock` and applicable workspace metadata from real results; keep runtime/cache/state directories out of the source change.
  - [x] Run strict lint where a local manifest exists, the existing documented app/scaffold tests and its SDK/CLI smoke. Keep existing orchestration and environment requirements; record any credential-dependent run separately.

All ten consumers are complete. Locks came from real signature/attestation-required `agentpm install` and remain byte-identical under final frozen replay. The two older Agent apps remain explicitly legacy. Native tests/builds, SDK checks, local MCP discovery, selected Knowledge runtime and the real CLI worker pipeline pass; no live model/SaaS run or app publication is claimed. Legacy Node’s three unused Tool declarations were removed after a historical archive blocked safe installation; its actual five-Tool workflow remains. [App verification and limits](m15a1-app-verification.md).

**Other affected references and publication sequencing**

- [x] Record the additional-example scope decision: `template-packages/harness-mcp-bridge`, `app-harness-mcp-bridge` and `skill-workflow-slack-post-message` remain excluded from M15A.1. Their original manifest hashes and tracked sources are unchanged; no additional release or consumer repin is required. Any future refresh needs separate explicit scope. [Decision](assets/m15a1/additional-example-scope-decision.json).

- [x] Published-package release/version instructions and per-package/root/publishing README updates are complete for the28-package batch. Existing release-tag fixtures use dynamic current manifests and need no source edits; both selector/verification tests pass. Historical tag examples are explicitly labeled completed, not instructions to republish. Further app README updates remain in each consumer task. No new release platform was introduced.
- [x] Update exact-version usage references in the six scoped API docs, preserving their existing flows. Five metadata/link/content tests, all six MDX compilations and formatting/content checks pass. Three fresh consumers install actual trusted artifacts, frozen-replay unchanged locks and run no-model SDK checks. Python smoke selects Devwork0.1.11; Node smoke selects Research Skill0.1.1. Broad terminology/Quickstart rewrites remain M17. [Verification](m15a1-shared-closeout.md).
- [x] Owner completed the featured-Agent config update. Tracked `agentpm-api/config/featured-agent.json` confirms Devwork0.1.11 with the same owner-selected UUID; the builder did not rewrite it. Production activation and hero/explainer rechecks remain Release Band5. First-run selection remains independent. [Owner acceptance](assets/m15a1/shared-owner-acceptance.json).
- [x] Leave immutable published READMEs, historical blog examples, compatibility fixtures, APDS bundles and the packaged `agentpm-docs` Knowledge corpus unchanged. Its source refresh/re-embedding/republication remains M17E; documentation references are not executable package consumers.
- [x] Published in dependency order: verified unchanged summarizer/triage Skill, repaired Components, dependent Skills, Agents, consuming Templates and the sentiment-before-support repair. All selected releases now exist and are independently verified.
- [x] Refresh checked-in consumers after these verified publications; audit affected manifest/code/test/workspace/lock/README references against the inventory during the app phase.
- [x] Old/new CLI Template compatibility, independent Registry results and all recorded prior-artifact digests are verified for the complete package batch. Actual GitHub README Card appearance for the selected three Agents is owner-approved. [Closeout evidence](m15a1-package-closeout.md).
- [x] Owner confirms the remaining Card privacy/cache verification is complete. This is separately recorded owner acceptance, not an inferred extension of earlier GitHub appearance signoff or fabricated builder measurements. [Owner acceptance](assets/m15a1/shared-owner-acceptance.json).

**Shared milestone acceptance checks — complete**

[Closeout audit](m15a1-package-closeout.md) records all 28 exact receipts, all eight declared-kind examples, 26 original and two intermediate digests, seven Template compatibility/public-generation checks, owner web acceptance and the 24 unselected roots/two reuse decisions. That audit predates app implementation; the ten subsequent consumer updates are now verified separately in [App verification](m15a1-app-verification.md).

- [x] Add `standard` to those scaffolded template files and bump the Template package version.
- [x] Verify `agentpm new <template>` output passes strict `agentpm lint` for every republished Template, from a clean directory.
- [x] Verify the scaffolded workspace still installs and resolves, including exact pinned Component versions.
- [x] Republish the proposed initial M15B starter (`devwork-copilot` in this plan) with a declared standard and record exact `0.1.11` / digest for docs/screenshots/curation. M15B selects the initial default through independently changeable configuration; future starter swaps must not mutate published examples or implicitly change the homepage selection.
- [x] Ensure at least one declared published example per kind is available for Health/standard surfaces. Reuse already-conformant unchanged releases; publish a new version only for a real scoped change. Record the selected identities/versions and no-release decisions.
- [x] Confirm prior published versions of every touched package remain byte-identical and installable, with digests recorded before and after.
- [x] Confirm republished versions pass independent Registry validation (M4A) rather than only local lint.
- [x] Record explicitly which examples were deliberately **not** republished and why, so the remaining legacy corpus is an intentional fixture set rather than an oversight.
- [x] Scoped published package and Template README/usage updates are complete; all published README bodies match final source.
- [x] Finish the remaining scoped consumer README/manifest examples during the app updates; leave unrelated examples and the broad M17 rewrite alone.
- [x] **Add the shareable Agent Package Card to each republished Agent Package README (kind `agent` only).** Owner clarification, 2026-12-09: do not add Cards to Tool, Skill, Knowledge, Memory, Profile, Loop or Template READMEs. Owner request, 2026-11-29. The placement is here rather than M11B for one reason: a README is published package content, so adding a card needs a new version either way. Doing it alongside this milestone's republish costs **one** version bump per package; doing it in M11B would bump for the card and again here for `standard`, doubling churn and adding noise to the byte-identical audit above. If D16 **deferred**, add no cards and note it in the "deliberately not republished" log, so a later reader sees a sequencing decision rather than an oversight.
- [x] **Scope cards to the packages this milestone already republishes.** Only the three republished Agent Package READMEs receive Cards. Other scoped READMEs still receive all necessary usage/dependency updates. No share controls or new web functionality are introduced here.
- [x] **Paste the snippet the detail page produces; do not hand-assemble URLs.** Use the Markdown form of the shared card (`[![alt](card)](detail)`) copied from the package's own detail page, so the examples exercise the real distribution path a third-party publisher would use. The card is **latest-by-default** (see M11B), so it does not need re-pasting on future republishes and must not be pinned to this milestone's version. Keep the alt text as generated: it names the package and that it is an Agent Package Card, and asserts nothing about verification, conformance, safety or runnability.
- [x] **Shared post-push checkpoint, before Templates: verify actual GitHub README rendering.** Owner confirms all three Cards look good on GitHub, completing the rendered-README visual acceptance after the earlier local preview checks. Direct PNG/detail destinations were independently verified during close-out. Acceptance is owner-reported; exact Camo cache timings and additional private/narrow-viewport measurements were not supplied and are not fabricated. The existing broader Card privacy/cache regression task remains separately tracked. [Owner acceptance](assets/m15a1/agent-closeout/github-readme-owner-acceptance.json).
  - [x] `agent-packages/devwork-python/README.md`: owner verified Card rendering/appearance on GitHub.
  - [x] `agent-packages/ops-python/README.md`: owner verified Card rendering/appearance on GitHub.
  - [x] `agent-packages/research-node/README.md`: owner verified Card rendering/appearance on GitHub.

- [x] Owner-requested README language audit: remove13 internal planning-prose references and three internal report pointers from the ten editable app READMEs and publishing guide. All82 local READMEs are now clear of planning labels; all49 live latest public example READMEs have no matches. Historical published versions were not scanned and package content remains unchanged. [List and evidence](m15a1-shared-closeout.md#readme-planning-language-audit).

**Final milestone gate: passed. M15A.1 is complete.** The owner confirms independent review and all hosted CI passed. Acceptance is owner-reported; no CI run/SHA was independently fetched. Release Band5 retains its production rechecks. [Shared closeout](m15a1-shared-closeout.md).

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- A consumer running an **older CLI** against an older Template version must still scaffold and lint successfully; a consumer on the new CLI must get the republished Template. Verify both, and verify the old client's behavior against a *republished* Template matches whatever §4's old-client policy decided.
- A Template that scaffolds an Agent with no Loop must still produce a lint-clean workspace and an honest "not runnable by Harness" explanation, not a lint failure.
- Republishing must not alter any existing version's bytes, digest, signature or attestation, and must not retroactively mark legacy versions as APDS-verified.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 15B: Select or Publish a Reliable Low-cost First-run Agent Package
> **Scope note:** Provide one real, small, useful, tested Agent Package for the first-run try path. Outside this milestone: Not AgentPM Developer, not a generic misleading Tool-only demo and not a hardcoded featured registry ID.
> **Implementation notes:**
> - Candidate selection can occur during implementation. Prefer existing genuine examples when reliable, otherwise author one with small composition and low external prerequisites.
> - **Dependencies:** M6 Harness valid path; M11A featured selection; M15A.1 republished examples (the chosen starter must declare a standard); Stage 1 compatibility as deployed.
> - **Decisions:** D14. **Acceptance:** S2-AC-19.

**Implementation checklist**

- [x] Inventory example repo and Registry candidates against first-run requirements.
- [x] Choose or create a useful Agent Package with small understandable composition.
- [x] Implement owner-controlled, exact-version **first-run Agent selection**, following the existing featured-Agent configuration pattern; keep its selection independent of `landing_hero`. No hardcoded package ID/name/version in UI or CLI logic, ranking fallback or new CMS is required.
- [x] Start evaluation with the republished `devwork-copilot` supplied-text flow from the M15A.1 plan. Confirm its model/Tool credentials, consumer context/scopes, actual Tool call, bounded requests/cost/latency and expected handoff/completion; the candidate remains replaceable, not permanently selected by this inventory.
- [x] Route applicable first-run entry points and generated snippets through the selected exact release; test changing the configured package **and** version without application-code edits, plus empty/missing/private/yanked/unsupported/no-Loop cases. Use a generic unavailable state for inaccessible selections, or manual guidance; never silently choose another package or ranking fallback. Expose honest requirements without claiming local Runner readiness.
- [x] Document the owner config/deploy/swap procedure and preserve published example/README bytes and explicit historical tutorial pins when selection changes. Never silently change the homepage's independently curated Agent.
- [x] Ensure Loop is compatible with currently shipped Harness if demonstrating run.
- [x] Avoid mandatory external SaaS credentials besides clearly explained model provider where feasible.
- [x] Document required model selection and estimated short-run cost/latency.
- [x] Write a short starting prompt and representative expected output shape.
- [x] Install fresh workspace from the public/authorized Registry and verify exact closure.
- [x] Run through supported Harness TUI or headless path and capture evidence.
- [x] Test missing provider/credential case and actionable remediation.
- [x] Pin working package version in tutorial/demo codeboxes.
- [x] Keep first-run selection data-driven and independent of featured selection; swap either example through its own curation data, not JSX rewrites.
- [x] Record why the example is useful and what it demonstrates about Components.
- [x] Claude independently follows try flow without unstated setup assumptions. Owner forwarded the no-findings review; the newcomer walkthrough and context-path mutation check pass. [Review record](assets/m15b/claude-review.json).

**Builder evidence:** [D14 decision](m15b-d14-starter-decision.md) and [verification](m15b-verification.md). Existing Devwork0.1.11 is selected through independent config. The default prompt is natural and does not force Tools; genuine capability checks are separately recorded. Headless live runs, missing-key/frozen checks, TUI startup, selector/negative tests and responsive/copy checks pass. Optional GitHub access is documented, not executed. Local override is ignored and follows the local featured Agent. Claude review/newcomer walkthrough passed with no findings, and the owner approves visual acceptance. The owner confirms all hosted CI passed. **M15B is complete.** CI acceptance is owner-reported; no run/SHA was independently fetched. Release Band 5 retains production rechecks. [Owner acceptance](assets/m15b/owner-acceptance.json).

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Select **or create** real beginner-friendly published Agent Package, not the complex flagship AgentPM Developer. Candidate must require few external credentials, have predictable behavior, small genuine composition, short run, low model cost, readable example prompts/outcomes and clear provider/model setup.
- Verify exact dependency closure and Harness command on clean compatible systems (or capture documented environment constraints); keep starter version pinned in tutorial/example instructions to avoid drift; avoid a hidden paid service dependency.
- Test complete beginner try flow end-to-end, fallback for unavailable credentials or provider, CLI init/lint/publish help and all kind-specific init paths.
- Document D14 starter choice/cost/limitations; Claude reviews that a fresh developer can actually follow examples without unlisted prerequisites.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.


## Milestone 16A: Connect Try, Build and Template Journeys Across the Product
> **Scope note:** Turn homepage, Explore, package/Template details and CLI into three explicit paths with meaningful completion. Outside this milestone: forced account wizard, mandatory Developer assistant and dead destination.
> **Implementation notes:**
> - **Owner direction (2026-12-11, D15):** connect the existing homepage Try/Build/Template paths directly to the Guides and make the guides clearly discoverable. Start without a separate Get Started hub; consider one only if implementation reveals a concrete discovery gap. User chooses path; default experience encourages actually running an Agent Package.
> - **Owner visibility requirement (2026-12-11):** before implementing contextual links/guidance or next-step/empty-state changes, present an exact change inventory to the owner: each page/route and section/state, current behavior or copy, proposed behavior or copy, and destination link. Record the inventory with the journey map and keep it current as implementation changes. This is a communication checkpoint, not a new approval gate.
> - **Owner direction (2026-12-11):** new hands-on walkthrough docs belong in the **Guides** sidebar section introduced by M15B, including Try/Build/Template guides. Keep introductory/installation content in Getting started; preserve existing URLs and defer broad docs migration to M17.
> - **Owner direction (2026-12-11, Template guide):** use an owner-controlled `first-run-template.json` selecting an exact published Template version, with an ignored `first-run-template.local.json` override for local testing. Keep selection independent of the first-run Agent and featured Agent; reuse the proven M15B configuration pattern. Generate version-specific guide instructions from the selected manifest where possible, with any additional recipe covering variables, destination directory, setup requirements, supported execution surface/command and expected result. Switching the selection must not leave stale package-specific prose or commands in the guide.
> - **Build guide distinction:** no first-run package selector is needed because the reader creates their own Agent Package. Use explicit, tested Component/Loop version pins where needed and maintain those examples as documentation.
> - **Owner direction (2026-12-11, landing entry point):** the homepage “Start from where you are” section is the visible entrance to the three Guides. Update Try/Build/Template guide links accordingly, preserving the established Try treatment. Add a copyable Template command block using the configured exact first-run Template (`agentpm new <selected-template>@<version> my-project`, then `cd my-project` where appropriate); keep the destination and subsequent guide commands consistent. Use the shared code-block/copy treatment and verify mobile layout. Include these changes in the owner-facing change inventory.
> - **Dependencies:** M12–M15; Stage 1 analytics if deployed.
> - **Decisions:** D15. **Acceptance:** S2-AC-19.

**Implementation checklist**

- [x] Map Try journey: discover → install → provider/configure → Harness run.
- [x] Map Build journey: default init → compose → lint/install → test → publish.
- [x] Map Template journey: choose → `agentpm new` → customize → run via supported surface.
- [x] Evaluate existing published Templates and choose the production first-run Template with the owner during M16A; record the exact version, rationale, prerequisites and successful scaffold/customize/run evidence, then populate the production configuration. Do not leave production selection as an unresolved release-time decision.
- [x] Populate the ignored local override with any suitable available local Template and verify its guide/scaffolding flow independently; it need not match the production choice. Production deployment remains in the applicable release band.
- [x] Implement independent owner-controlled exact Template selection in `first-run-template.json` and an ignored local override, following M15B's deployment/local isolation and eligibility conventions; document selection, replacement and disable procedures.
- [x] Render the Template guide from the selected version and validated recipe: variables, chosen destination directory, setup requirements, supported execution surface/command and expected result. Derive authored facts from the manifest where possible; ensure suggested commands run in the generated directory.
- [x] Verify Template selection replacement updates all affected guide instructions, local overrides cannot affect production, and missing/invalid/unavailable selections produce an honest unavailable state without falling back to Agent selections. Exercise the chosen Template end to end with real AgentPM commands.
- [x] Write the Build guide without a first-run package selector; use and verify explicit Component/Loop version pins and keep package-specific examples accurate as documentation.
- [x] Identify exact current routes/commands and first meaningful success for each path.
- [x] Prepare and share the exact contextual-link, next-step and empty-state change inventory before implementing those changes; identify each location, current/proposed copy or behavior and destination, including existing links that already satisfy the journey.
- [x] Link homepage CTAs, Explore, package detail and Template detail contextually.
- [x] Update the homepage “Start from where you are” Try/Build/Template links to the corresponding Guides; add a copyable selected-version `agentpm new` command and generated-directory step to the Template path. Source the selection from first-run Template config, keep commands consistent with the guide, and verify selection changes, unavailable states, copy accuracy and narrow-screen layout.
- [x] Align the three “Start from where you are” cards when displayed horizontally on desktop: preserve aligned headings/text starts, start all code blocks at the same vertical position despite differing description lengths, and align all action links despite differing code-block heights. Verify with wrapped descriptions and multiline commands; preserve natural stacking and usable copying on mobile.
- [x] Make valid-but-not-runnable default init's next step explicit.
- [x] Ensure successful CLI publish still provides Registry URL and page loads.
- [x] Give creators a next step to author/share after successfully running existing package.
- [x] Use copyable AgentPM Developer prompts only where tool is actually available.
- [x] Provide manual/Template alternative where Developer isn't ready.
- [x] Improve no-result and empty states without hiding clear/search controls.
- [x] Decide and document whether small Get Started hub is worth introducing (D15).
- [x] Test mobile/accessibility, signed-out and no-permission states and all CTAs.
- [x] Use Stage 1 metrics only within privacy-approved instrumentation scope.

- [ ] **Owner follow-up, nonblocking (2026-12-11):** Zack will schedule and record the separate technical-developer comprehension walkthrough. The owner explicitly directs that it does not hold up this milestone or release. No session or comprehension result is claimed; M16B retains its script/evidence/handoff work.

**Builder status:** Implementation and local verification are complete. [Exact UI inventory and D15 journey map](m16a-journey-map.md), [verification and acceptance](m16a-verification.md). The owner selected CLI Automation Worker0.1.1 for production; ignored local selection is independently verified. Real Template and Build Runs, actual staged archive finalization, native suites and production-route browser checks are recorded. The owner confirms Claude review passed with no more findings. [Review record](assets/m16a/claude-review.json). The owner also approves visual acceptance and owns the separate walkthrough as a nonblocking follow-up; it is not claimed performed. [Owner acceptance](assets/m16a/owner-acceptance.json). The owner confirms all hosted CI passed. **M16A is complete.** CI acceptance is owner-reported; no run/SHA was independently fetched. Production rechecks remain Release Band 5.

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Map three complete journeys with actual routes and commands: **Try** discover/install/configure/Harness; **Build** init/compose/lint/test/publish; **Template** choose/new/customize/run. Capture first successful outcome and correct next action for each. No forced signup wizard.
- Add contextual entry points/CTAs and small helpful empty states across homepage, Explore, Agent detail, Template detail and relevant completed paths. Choose whether a concise `Get Started` hub adds value (**D15**) while avoiding duplicated docs or long funnel.
- Ensure installing/running naturally leads to how to author or publish one's own package; publishing returns the existing Registry link and, where Card foundation is available, offers appropriate sharing affordance. Never require Developer for authoring.
- AgentPM Developer integration **only when present**: copyable scoped prompts on package pages or no-result searches; hide/replace with direct manual/Template guidance if absent. No imaginary launch CTA.
- Conduct small technical-developer comprehension walk-through: category definition, Agent vs Agent Package, Components, APDS vs Runner readiness, first successful run, build/publish entry. Use Stage 1 analytics if available, with appropriate privacy and no new covert data collection. Record misunderstanding and fix high-severity copy blockers.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Milestone 16B: Validate Comprehension and Write the Future AgentPM Developer Handoff
> **Scope note:** Check basic category comprehension and preserve the future user-owned creation/publishing adoption loop in a standalone brief. Outside this milestone: Do not implement the full AgentPM Developer wizard or assert category-market fit was proven.
> **Implementation notes:**
> - The user is learning Deploy Empathy and intends to discuss customer conversations separately. This milestone asks for lightweight comprehension evidence, not a full research program.
> - Owner direction carried forward from M16A: Zack schedules the actual newcomer walkthrough; it is nonblocking for this milestone and release. Zero sessions are recorded. Observation tasks remain unverified owner follow-ups, not implicit passes.
> - Builder documents: [future Developer brief](agentpm-developer-handoff.md), [walkthrough script](m16b-comprehension-walkthrough.md), [observations](m16b-observations.md), [verification/evidence](m16b-verification.md). The owner confirms Claude review and all CI passed. **M16B is complete.** The owner-scheduled walkthrough remains nonblocking and unverified; [acceptance record](assets/m16b/owner-acceptance.json).
> - **Dependencies:** M16A journeys; M11B card investigation.
> - **Decisions:** D15, D16. **Acceptance:** S2-AC-20, S2-AC-21.

**Implementation checklist**

- [x] Prepare a short newcomer comprehension script for Agent Package versus Component/Template. First impressions precede facilitator answer notes.
- [x] Include APDS versus Harness compatibility versus local runtime readiness questions.
- [ ] Observe ability to find/inspect the full `agent.json` and immutable standard. Owner-scheduled, nonblocking; unverified.
- [ ] Observe ability to install/run first package with disclosed model requirements. Owner-scheduled, nonblocking; unverified.
- [ ] Observe ability to find Build and Publish paths without founder guidance. Owner-scheduled, nonblocking; unverified.
- [ ] Record concrete misunderstandings and fix material UX/copy blockers. Owner follow-up after actual sessions; none invented. Builder source review found no new material blocker; prior owner feedback is attributed separately.
- [x] Document participation and evidence honestly; if no user sessions occur, mark unverified. Zero participant sessions; S2-AC-21 remains empirically unverified.
- [x] Write self-contained AgentPM Developer stage brief with cold-start supply rationale.
- [x] Describe bring-your-own-idea assisted authoring and optional publication.
- [x] Describe user-owned ideas rather than tutorial clone generation.
- [x] Include Registry link + future README Agent Package Card as optional sharing outcome. Existing Card infrastructure is delivered; only Developer orchestration is future work.
- [x] State AgentPM Developer scope: help build AgentPM artifacts, not general coding.
- [x] Define meaningful reuse/runs as success signals, not raw publication count.
- [x] Link D16 README card investigation and outstanding future decisions. Reconcile M14B image refinements and M15A.1 owner-reported GitHub rendering; preserve unmeasured external-cache timing/capacity limits.
- [x] Preserve owner-proposed Explore creation entries in the future brief: no results and/or a quiet action after results. Leave placement/context transfer to that stage; no new CTA now.
- [x] Preserve Harness/TUI as the intended primary Developer surface. Assess cross-Run conversation/project continuity versus supported Memory; potentially substantial Harness changes require a separately scoped prerequisite, not an implicit refactor in this milestone.
- [x] Require the future ChatGPT planning session to inventory all supporting capabilities/packages: existing reuse/updates, new Tools and other kinds, contracts, tests/docs/publication work and dependency order, with host changes scoped separately. Package choices remain open; no new packages are implemented here.
- [x] Claude reviews handoff for portability to a new chat without this conversation. Owner confirms M16B review passed; [review record](assets/m16b/claude-review.json).

**Binding requirements** — authoritative constraints from `spec.md` for this milestone. These are requirements to satisfy and verify, not a second task list; the work itself is in the implementation checklist above.

- Produce a **self-contained future AgentPM Developer-stage handoff brief**: developer brings personal idea, Developer helps assemble APDS artifacts, lint/test/run, optional publish, Registry link and eventual README Card; user-owned ideas, no repetitive tutorial clones, no mandatory publish, meaningful reusability and outcome tracking, Developer restricted to AgentPM-building domain. Explicitly mark as **deferred implementation**.
- Cross-check README Card D16 outcome and document follow-on implementation location (later Stage 2 if approved or subsequent stage) in Developer handoff.
- Claude reviews three journeys, accessibility, meaningful completion, no false promises/dead CTAs, and the preserved future-stage brief.

**Verification:** the standard four evidence requirements apply — see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Map the AC and decision IDs listed in this milestone's header.

**Exit gate:** The scoped deliverable works against real source contracts; the binding requirements are satisfied, the standard evidence requirements are met, and Claude review has passed.

## Release Band 5: First-run Agent Package Adoption and Developer-stage Handoff
Covered milestones: 15A–16B (including 15A.1).

This gives the CLI explicit Agent Package Manager/Management identity, one real economical starter Agent Package, and three actionable Try/Build/Template journeys across web and CLI. The guided user-owned idea→AgentPM Developer→optional publish→share journey is handed to its future stage, not implemented prematurely.

Pre-deployment audit and ordered rollout: [Release Band 5 verification](release-band5-verification.md).
The owner confirms fresh CI passed and CLI, Registry and web were released.
Independent deployed selections/Guides, published-CLI journeys, staged Build
publication and historical checks pass. **Release Band 5 is complete.** The
separate participant walkthrough remains owner-scheduled, unverified and nonblocking.

- [x] Prepare CLI patch release **0.1.48**, update its Cargo lock entry and the web status version/planned release date, and verify the optimized binary's production default. Fresh CI and releases are owner-confirmed; the published archive checksum/version/default and production status page are independently verified.
- [x] Audit the three tracked curation files against actual anonymous published Agent/Template manifests, production/local isolation and the exact guide recipe; compile the three Guides and record current regression/build/browser evidence. This does not claim production activation.
- [x] After deployment, recheck the owner-selected Devwork `0.1.11` featured config on both the landing hero and category explainer; confirm the first-run Agent and Template selections remain independent. Anonymous production slots and rendered command/detail links match tracked configuration; existing swap/isolation tests remain the independence proof without changing production selections.
- [x] Follow Try from anonymous Explore/detail to real install, configuration and Harness run. Actual deployed entry navigation and released-CLI trusted install, missing-key/preflight, useful handoff and explicit-package frozen replay pass.
- [x] Follow Build from default Agent init to APDS lint and publish, preserving existing Registry link. Deployed guide → released CLI init/compose/lint/install/run/package passes; actual archive finalized and exact receipt/version inspected in disposable staging, without production publication.
- [x] Follow Template from scaffold to advertised supported execution surface, and confirm the scaffolded workspace passes strict `agentpm lint` from a republished Template version. Exact deployed selection generates/lints/tests/freezes and runs; customized notes produce a changed brief.
- [x] Deploy `first-run-template.json` and ingest the three Guides before web. Anonymous production selector, Guides sidebar and exact MDX bodies match; homepage/guide entries and actual workflow pass. Production values do not expose local fixtures; candidate ProdConfig/isolation regressions remain recorded separately from runtime reads.
- [x] Confirm republished example/Template versions are conformant while their prior published versions remain byte-identical and installable. All 28 current scopes/digests and all 28 recorded historical digests match; actual old Agent/Tool installs and old Template generation/frozen replay verify original byte digests for three samples, alongside full M15A.1 evidence. Known incomplete resolved scope remains honest.
- [x] Review available beginner-comprehension evidence and deliver a self-contained future AgentPM Developer handoff including README card follow-up. M16B review/CI passed; zero actual participant sessions remain honestly recorded. The separate walkthrough is owner-scheduled and explicitly nonblocking for the milestone/release.

---

## Milestone 17A: Approve Documentation v0.2 IA, Content Inventory and Technical Contracts

> **Scope note:** Final Stage 2 architecture/design milestone. Audit all AgentPM-controlled information, identify gaps and migration destinations, approve a developer-friendly v0.2 experience, and specify infrastructure/verification contracts **before cross-repo implementation**. Outside this milestone: publishing v0.2, mutating docs ingestion/renderer, rewriting hosted author READMEs or claiming the preview is running product.
> **Implementation notes:**
> - All Stage 1 and preceding Stage 2 Release Bands 1–5 gates were accepted before this work; [starting gates/baseline](m17a-starting-gates.md) records released CLI 0.1.48, SDKs 0.1.18, package/lock/APDS contracts and reviewed evidence. Existing owner-scheduled participant/operational follow-ups remain nonblocking and unverified where stated.
> - **Exact owner-supplied M17A inputs:** `M17A_documentation_content_audit_2026-12-12.md` (58 MDX files, six roots, nested examples, gaps), `M17A_v0.2_information_architecture_DRAFT_2026-12-12.md` (§§9–15 authoritative owner-approved design/guide contracts), and `M17A_v0.2_docs_high_level_mock.html` (**required visual/interaction reference for M17B/C**). `M17A_release_band6_review_brief_2026-12-12.md` is the existing Claude review brief to reconcile before independent review. These are exact filenames, not interchangeable drafts: verify they are present in the spec/project tree, link them from review evidence, and do **not** treat HTML mock copy/package pins as executable or deployed proof.
> - **Dependencies:** ALL Stage 1 milestones complete; Stage 2 Release Bands 1–5 contracts stable.
> - **Decisions:** D24, aligned with D18/D22/D23. **Acceptance:** S2-AC-22 (design gate), S2-AC-22a (plan only).

**Implementation checklist**

- [x] Verify Stage 1 complete including M17 SDK compatibility and M18 documentation/migration. The accepted Stage 1 closeout and baseline are recorded in `m17a-starting-gates.md`.
- [x] Confirm prior Stage 2 Release Bands 1–5 shipped/accepted, distinguishing separately scheduled participant and operations follow-ups from successful tests.
- [x] Record released CLI/SDK/APDS/lockfile/publish/search/security contracts and fingerprints as the pre-rewrite baseline.
- [x] Perform the source-based v0.1 docs audit across all **58** tracked MDX pages; enumerate content to keep, split, relocate, correct or redirect and record missing-coverage candidates. This is a **draft source audit**, not approved information architecture.
- [x] Review all six repository root READMEs, public/private visibility and representative maintained nested example READMEs; record need for full owned-README inventory and OSS contributor updates in M17D.
- [x] Produce proposed v0.2 group hierarchy, Read/Do/Understand journeys and an interactive high-level mock for owner feedback; the owner approved its high-level visual direction, not yet the full technical contract.
- [x] Approve the **source coverage and ownership boundary** from the 58-MDX audit and six-repository Git tree: six root READMEs plus maintained nested examples are in scope; archival CLI spec/test fixtures, frozen APDS sources and authored Registry package READMEs are not an indiscriminate rewrite target. Inventory candidate copy surfaces (docs, homepage first-use, CLI help, Registry/package codeboxes, SDKs, examples, contributor/security guidance). **M17C/D perform the exhaustive live/link/snippet/maintained-README checks and document individual ownership; M17A does not claim those checks executed.** Preserve the user-authored Registry README boundary.
- [x] Approve the **complete 58-route v0.1 → canonical v0.2 page-ID/slug/type map**, 28 candidate-gap dispositions and goal-based example-catalog mapping in `M17A_v0.2_information_architecture_DRAFT_2026-12-12.md` §§9–11. Preserve concrete v0.1 routes; use explicit `latest` migration and historical fragment-alias policy (D24 §14), not duplicate learning-journey bodies. **M17B enumerates every existing heading fragment, authors/verifies the actual machine-readable route+anchor migration, and tests redirects against the final v0.2 content; this exhaustive inventory is not represented as already done in M17A.**
- [x] Record **owner-aligned D24 architecture selection and implementation contracts** in `M17A_v0.2_information_architecture_DRAFT_2026-12-12.md` §14: Git-owned edition/page-ID manifest → Registry API → website; docs search/content types; semantic snippet/learning/media primitives; unified MDX+JSON heading IDs; staged/published/current state, promotion/cache/rollback and historical recipe baseline; transactional scoped reconcile/prune, explicit route/fragment migration; mobile/a11y/SEO/scroll invariants; ownership/test matrix. **Decision recorded, not implemented or independently Claude-approved.** The exact first-run JSON/text-export schema, full anchor inventory and remaining M17A gates stay unchecked.
- [x] Record the **owner-approved structured JSON-first Try/Template and complete text-export architecture** in `M17A_v0.2_information_architecture_DRAFT_2026-12-12.md` §15: one immutable recipe authority; exact release/manifest snapshot; live selection pointers separate from versioned docs; strict typed steps/actions; build-time normalized guide IR → SSR UI + deterministic Markdown export + headings/search; historical v0.1 baseline; integrity/provenance and contract tests. **Architecture recorded only; M17B implementation, M17C content/execution, M17E corpus and independent Claude review remain unchecked.**
- [x] Record the **owner-selected `agentpm-docs` general-purpose corpus inclusion and source-precedence policy** below for D24/S2-AC-22d. This is a **planning source list only**: M17E must validate each inclusion and license, compile/export/capture provenance, build chunks/vectors/index, test retrieval, publish a new immutable version, and explicitly exclude blocked examples. No source has been ingested or republished by M17A.
  - **Include — official v0.2 documentation:** all published canonical v0.2 concept/guide/reference text, including the complete compiler-generated Try/Template Markdown exports (not raw `<FirstRunAgent />`/`<FirstRunTemplate />` JSX tags) and the normalized Build guide/other MDX content. One canonical page ID per topic; do not add separate duplicate learning-journey bodies. Only the frozen, publicly approved edition is eligible.
  - **Include — category explainer:** a stable, complete text extraction/snapshot of the public `/agent-package-management` explanation, sourced from `agentpm-dev/website/src/app/agent-package-management/page.tsx`. Preserve meaningful headings/links; exclude dynamic featured-package state, UI-only implementation details and duplicated sidebar/marketing chrome. It explains the category but cannot override APDS rules or released product contracts.
  - **Include — immutable normative APDS 1.0.0:** pinned `agentpm-dev/cli/standards/agentpm/1.0.0/README.md`, `manifest.schema.json`, `semantics.md` and `conformance/rule-index.md`; include the conformance README/semantic cases and a **curated, faithful, source-linked representation** of representative fixture cases (including the eight kinds, optional/no-Loop Agent and important rejected cases). The original unchanged version-pinned APDS files remain normative; normalized schema/fixture text is a retrieval aid, not a rewritten standard. Do not bulk-embed opaque fixture trees or claim all fixtures were evaluated.
  - **Include conditionally — a small set of owner-controlled, maintained, VERIFIED example guides:** start with `agentpm-dev/agentpm-examples/app-harness-minimal-agent/README.md`, `app-harness-sdk-host-node/README.md`, `app-harness-sdk-host-python/README.md`, `agent-app-devwork-python/README.md`, and `app-harness-mcp-bridge/README.md`. These cover a Harness first run, SDK hosting in both languages, non-Harness Agent Package consumption and MCP integration. M17C/D must verify the published artifact pins, setup commands, editorial freshness and source ownership; M17E must confirm explicit redistribution rights/license before inclusion. If a candidate fails, **omit it with a recorded reason**, not an unverified fallback; do not index both its published package README and an identical source/generated README as peers. Additional examples require a separately documented source-list amendment.
  - **Exclude from the general corpus:** v0.1/historical docs as current guidance; unreviewed public READMEs and arbitrary third-party/publisher-owned Registry READMEs; test fixtures beyond the approved APDS representation; entire CLI/SDK source trees, private Registry/website internals, deployment/runbooks, credentials, secrets, environment files, transient model traces, analytics, unverified generated output, raw JSX and cached live selector state. Historical editions remain available at their own URLs but are not silently blended with current instructions.
  - **Defer to a separately planned AgentPM Developer-specific Knowledge set:** carefully selected current CLI/SDK source/API definitions, authoring templates, deeper integration/provider examples, internal implementation guides when appropriate and permitted, specialized validation/evaluation fixtures, and agent-authoring workflows. Record potential sources in `agentpm-developer-handoff.md`; do not create/merge that corpus in Stage 2.
  - **Authority and conflict policy (scope-specific, not one blanket ranking):** frozen APDS 1.0.0 schema/semantics are normative for APDS shape and portable meaning; final v0.2 official documentation and released CLI/SDK/Registry behavior govern AgentPM product usage within their stated versions; the edition-pinned compiled guide is the sole authority for its tutorial steps; the category explainer supplies non-normative framing; tested examples are illustrative and never redefine supported contracts. If two sources disagree within the same scope, flag and resolve the conflict **before ingestion** rather than selecting the higher vector score or silently privileging newer prose. Duplicate passages use one canonical source with cross-links/aliases, not competing chunks.
  - **Required source manifest per included item:** stable source ID and role (`normative`, `official-product-guide`, `category-explainer`, `tested-example`), owner/repository/path, exact Git commit or immutable release/ref, source and normalized-content hashes, public canonical URI and heading anchors, docs edition/recipe/package-version provenance where applicable, redistribution permission/license determination, transformation/compiler version and relation to any canonical duplicate. No private source becomes public simply because the repo owner can read it. Build must fail or explicitly exclude a blocked/unverifiable source; maintain an inclusion/exclusion report for Claude and owner review.
- [x] Establish **documentation example-verification requirements** and identify known broken/high-risk references from the M17A audit, including the **nine** nonexistent `@zack/…` packages recorded as GAP-05a (not only `@zack/support-agent@0.1.0`; see the audit's "Unresolvable package references" section), Tool-to-Node mid-tutorial switches, outdated locks/CLI flags and package/version pins. Distinguish executable, illustrative, expected-output and intentionally invalid snippets; require stated CLI/SDK/runtime versions, prerequisites and results. **Delegate register format, population, fixture integration, automated checks and negative tests to M17C; M17F supplies independent clean-room/live-run evidence.** M17A did not execute all snippets or build a register.
- [x] Finalize cross-file integration of D24 §§14–15 and S2-AC-22a–22e across `spec.md`, `tasks.md`, `test-plan.md`, `review-checklist.md`, the M17A review brief, and `agentpm-developer-handoff.md` (future multi-source Knowledge only); retain D01–D23, S2-AC-01–24 and all earlier evidence unchanged. The exact named sources are `M17A_documentation_content_audit_2026-12-12.md`, `M17A_v0.2_information_architecture_DRAFT_2026-12-12.md`, `M17A_v0.2_docs_high_level_mock.html` (**M17B/C visual reference**), and `M17A_release_band6_review_brief_2026-12-12.md`. **The full-file updates for `spec.md`, `tasks.md`, and the M17A review brief are prepared. Apply `M17A_apply_review_alignment.py` to the current repository copies of `test-plan.md`, `review-checklist.md`, and `agentpm-developer-handoff.md`; review the generated complete-file diffs, then mark this item complete before requesting Claude review. This is plan alignment, not passed tests or implementation evidence.**
- [x] Obtain **independent Claude architecture review**, resolve blocking findings, and record owner approval of the final D24 IA/technical boundaries before M17B begins. Mark the milestone complete **only then**.

**M17A design handoff status (2026-12-12):** Owner-approved IA/content-map and D24 contracts are defined, with a bounded README source inventory and conditional corpus-source list. The actual legacy heading-alias file, final per-page link/README ownership audits and snippet register are **M17B/C/D implementation evidence**, not prerequisites to an independent architecture review. Complete `test-plan.md` / `review-checklist.md` / `agentpm-developer-handoff.md` updates using the supplied repository-update artifact before requesting Claude's review. **Only independent Claude architecture findings and owner final signoff remain as M17A acceptance gates after artifact integration.**

**Binding requirements** — authoritative constraints from `spec.md`; not additional tracked tasks.

- Preserve Stage 1 gating and implemented APDS/Registry/Manager/Runner contracts. No normative APDS mutation, implicit publication of draft docs, unsupported security guarantees or mandatory Harness claim.
- The new IA must give novice and experienced developers direct, truthful access to Agent Packages, six independently useful Components, Templates, guides and exact references, plus source-based future AgentPM Developer retrieval.
- Any visual mock is illustrative; contents, public package IDs and commands must be independently verified before publication. No hosted author-owned README rewrite.

**Verification:** the four standard evidence requirements apply; see [Per-milestone evidence requirements](#per-milestone-evidence-requirements). Link the audit, IA, approved mock, decision record, source inventory, unresolved risks and Claude review.

**Exit gate:** D24 content and platform contracts, source ownership, gap disposition and planned tests are explicitly owner/Claude-approved; **not** merely drafted.

## Milestone 17B: Build the Versioned, Data-driven Documentation Platform

> **Scope note:** Implement the content infrastructure, renderer capabilities and complete staged navigation/page scaffold required by the approved v0.2 IA. All approved sections and page entries must be browsable in the protected preview; the full content rewrite remains in M17C. Outside this milestone: automatic public v0.2 cutover, arbitrary CMS deployment, new user-progress accounts or second hard-coded website navigation tree.
> **Implementation notes:** Implement D24 §§14–15 from `M17A_v0.2_information_architecture_DRAFT_2026-12-12.md`, using `M17A_v0.2_docs_high_level_mock.html` as the **actual approved high-level Docs home, navigation, guided article, catalog and responsive UI reference** (not pixel-perfect or a source of tested commands). Infrastructure remains Git-owned MDX/JSON → Registry/Postgres/API → website. Versioned Try/Template pages are structured JSON, Build may remain MDX. Stage does not mean public; preserve historical v0.1 and do not promote docs by version ordering. M17B should establish the content infrastructure, not independently rewrite the full documentation. That will help us preserve the editorial decisions we've made and avoid duplicating work.
> - **Dependencies:** M17A owner/Claude approval.
> - **Decisions:** D24, D22, D23. **Acceptance:** S2-AC-22a.

**Implementation checklist**

**Execution order:** M17B remains one milestone, delivered in the two sequential parts below. Complete and verify Part 1 as a reviewable backend checkpoint before starting Part 2. Part 1 establishes the content and API contracts consumed by Part 2; neither checkpoint promotes v0.2 or completes M17B on its own.

### Part 1: Backend, content setup and API contracts

- [x] Implement **D24 §14.1–14.2**: Git-owned v0.2 edition manifest with stable page IDs, source/slug/type, nested nav, journeys and catalog references; enforce missing-source, duplicate/cyclic and invalid-reference checks. Registry remains the authority and exposes a versioned nested navigation projection while preserving existing v0.1 `/sidebar` and page API compatibility. Supply the manifest-derived data needed for Docs home, sidebar, breadcrumbs, journeys and catalog, without a second hardcoded route tree.
- [x] Populate the **complete approved v0.2 navigation hierarchy and source-page scaffold**, not just sample branches: register every planned section and page entry, its canonical route and appropriate sidebar, Docs home, journey or catalog references. Supply minimal Git-owned source pages clearly labeled as unfinished scaffolds wherever full content is deferred to M17C; do not bypass missing-source, page-type or recipe validation. Supply representative completed source pages for each required layout, including fully compiled Try/Template guides, for Part 2 to render. Scaffold content is not publication-ready and must not change public v0.1 or leak through public endpoints, search or SEO.
- [x] Implement **D24 §14.3**: Registry-owned staged/published/current docs state, explicit approved-content-revision promotion (never semver auto-promotion), protected staging preview, atomic `/docs/latest` switch, idempotent promotion and explicit rollback. Keep v0.1 concrete URLs and approved historical guide baseline intact; staged editions cannot leak through public versions, pages, Docs search, metadata/canonicals/sitemap or caches.
- [x] Implement **D24 §14.4**: schema/source/slug/route/anchor validation first; machine- and human-readable per-edition reconcile dry-run (`create/update/retain/prune/redirect`); transactionally apply complete staged changes with locking and rollback on failure. Protect all other editions and archived published data, including a transiently missing source directory; require an explicit reviewed revision procedure for changes to a current published edition.
- [x] Implement the Registry-owned explicit redirect/legacy-fragment mapping for moved/merged routes, including `publish-a-tool/pubilsh`; distinguish `/docs/latest/*` from concrete `/docs/v0.1/*`, guard loops and expose the mapping needed for Part 2 route handling.
- [x] Implement **D24 §14.5 and §15.3–15.4** unified **compiler-produced heading index** for MDX and structured Try/Template guides; store and expose exact `{id,text,level,source}` rather than an independent Registry regex. Establish the IR/Markdown/heading contract consumed by SSR and TOC in Part 2; preserve v0.1 concrete anchors and test `&`, Unicode, punctuation and duplicate headings.
- [x] Implement **D24 §15** Registry-owned **recipe v2 compilation**: migrate live `config/first-run-agent.json` and `config/first-run-template.json` to approved immutable recipe references (with v1 compatibility only as a controlled rollout adapter); preserve validation in `app/stats/application/first_run.py` and `first_run_template.py`; generate one exact-release-bound IR + complete deterministic Markdown/heading/source-digest sidecar per versioned Try/Template page at ingest/build time. Define the enumerated content/snippet contracts required by **D24 §14.6**, including stable semantic snippet IDs, roles and source/test-fixture metadata, for Part 2 rendering. Test live selector fail-closed and no changed published edition after pointer swaps.
- [x] Implement **D24 §14.7 and §15.4** edition/type/heading-aware Docs search over canonical normalized MDX **and compiled structured guide Markdown text**, returning canonical page IDs/anchors and safe excerpts; reuse Registry/Postgres search infrastructure where practical and keep it separate from Registry package search. Do not index or reveal staged editions on public endpoints.
- [x] Build the backend portion of **D24 §§14.8 and 15.6 contract tests**: invalid/cyclic manifests, duplicate slugs/missing sources and complete approved page-map coverage; strict recipe v2 schemas and duplicate step/unknown action failures; exact package/Template surface/binding validation; shell quoting and no-secret outputs; deterministic IR/Markdown/heading compilation; archived edition isolation and historical v0.1 recipe baseline; anonymous draft exclusion, atomic promotion/rollback and cache coherence; dry-run/prune rollback; legacy route/anchor mappings and Docs search. Record real test names and evidence; contract labels in the IA are proposed, not preexisting files.
- [x] Record the **Part 1 backend checkpoint**: source diff, repo-native checks, ingest/reconcile evidence and representative API responses for the full staged page/navigation projection, compiled guides, heading index, redirects and search. Document the contracts Part 2 consumes and demonstrate that public v0.1/default behavior remains intact. This checkpoint verifies backend readiness; browser/UI acceptance remains in Part 2.

**Part 1 builder checkpoint (2026-12-12):** [Implementation and verification](m17b-part1-verification.md), [API/source evidence](assets/m17b-part1/summary.json). Registry full suite: 1,104 passed; docs PostgreSQL: 17 passed with each supported driver. The 86-page source scaffold is complete, with 80 pages explicitly unfinished for M17C. Backend tasks are implemented and locally verified. The owner confirmed Claude re-review passed with no additional findings on 2026-12-12. Hosted CI and all Part 2 web/visual/integration acceptance remain open. No v0.2 promotion occurred.

### Part 2: Web rendering, navigation and UI verification

**Visual consistency:** Continue using the website's established design system: shared shell/components, font families and sizes, prose readability floors, colors/kind tokens, spacing, borders, radii, focus states and responsive conventions. Use `M17A_v0.2_docs_high_level_mock.html` for structure, hierarchy and interactions; where its visual styling differs, the existing app's styles take precedence. Do not introduce a separate Docs theme or typography scale.

- [x] Consume the Part 1 Registry contracts to render the **complete approved staged v0.2 hierarchy and canonical page routes** in the protected preview: Docs home, nested sidebar, breadcrumbs, journeys and catalog must derive from the edition manifest, with no second hardcoded route tree. Every planned page must be navigable; unfinished pages must visibly identify their scaffold status. Retain server-rendered/no-JS content and preserve public v0.1 compatibility and draft exclusion across routes, metadata/canonicals/sitemap and caches.
- [x] Render **D24 §15** compiled guide IR in place of instructional hardcoding in `agentpm-dev/website/src/components/docs/FirstRunAgentGuide.tsx` and `agentpm-dev/website/src/components/docs/FirstRunTemplateGuide.tsx`; replace divergent command generation in `agentpm-dev/website/src/lib/template-guide-command.ts` with the compiled commands. Verify exact-release, homepage/Quickstart and archived-edition parity without changing published guide content after selector swaps.
- [x] Implement **D24 §14.6** enumerated reusable content primitives for guide steps, prerequisites, checkpoints, next steps, diagrams with complete text and optional short recordings/transcripts; support stable semantic snippet IDs, roles and source/test-fixture metadata. Use the interaction/content treatments shown in **`M17A_v0.2_docs_high_level_mock.html`** for Docs home/guide/CLI-reference/example catalog/mobile as high-level targets, while deriving actual content/routes from the IA manifest, not mock text. Ensure visible role labels, copy behavior, SSR/no-JS reading, accessible alternatives and no color-only or falsely verified status. Do not build a generic page-builder/CMS.
- [x] Use the compiler-produced heading index for rendered headings, TOC and right rail, with no independent website slugify. Verify IR/Markdown/SSR step-and-heading parity, special characters and duplicate headings; implement the Part 1 redirect/legacy-fragment mappings while preserving SEO canonicals, sticky-header clearance, history and D22 scroll/focus behavior for latest and concrete-edition routes.
- [x] Connect the Docs search UI to the edition/type/heading-aware Registry projection, preserving canonical page/anchor destinations, safe excerpts and separation from Registry package search. Verify staged preview access and public draft exclusion end to end.
- [x] Complete the web and integration portion of **D24 §§14.8 and 15.6 contract tests**: SSR/TOC/Markdown/Quickstart parity, homepage/archived edition isolation, protected-preview access and anonymous draft exclusion, promotion/rollback cache coherence, legacy routes/anchors, Docs search, no-JS, snippet labels, keyboard/mobile/scroll and Stage 1 SEO regressions. Record real test names, repo-native checks and browser evidence.
- [x] Verify the complete staged navigation and route scaffold against the approved IA: no omitted sections/pages or dead-end navigation links; unfinished pages are clearly identified; representative completed page types demonstrate working layouts and interactions. Cover the Registry projection, SSR/no-JS reading, desktop/mobile navigation and keyboard access without weakening draft isolation or source/recipe validation.
- [x] Produce M17B verification showing the **complete staged v0.2 navigation/page scaffold**, representative completed pages and all infra behaviors working **without** changing the public default; obtain Claude review. Record remaining content work for M17C rather than treating scaffold pages as completed documentation.
  - [x] Builder implementation and verification recorded in [Part 2 verification](m17b-part2-verification.md) and [evidence](assets/m17b-part2/summary.json): 86 pages/nine groups, 80 explicit unfinished scaffolds, 1,196 web tests, 1,106 Registry tests, docs PostgreSQL with both supported drivers, 144 browser visits and local running-service draft isolation. No public promotion; latest remains v0.1.
  - [x] Claude Part 2 review passed with no remaining findings (owner-confirmed 2026-12-13).
  - [x] Final owner visual acceptance (owner-confirmed 2026-12-13). Representative catalog content remains provisional for M17C.
  - [x] Owner assistive-technology acceptance passed (owner-confirmed 2026-12-13).
  - [x] Hosted CI for the complete changeset passed (owner-confirmed 2026-12-13).


**M17B closeout (2026-12-13):** Complete. The owner confirmed visual and assistive-technology acceptance, Claude review with no remaining findings, and all hosted CI passed. [Final verification](m17b-part2-verification.md) and [acceptance evidence](assets/m17b-part2/summary.json) record the completed platform scope. No CI run/SHA was independently fetched. The 80 unfinished scaffold pages and full catalog authoring remain M17C; public v0.2 promotion remains the later explicit publication gate. Public latest is unchanged at v0.1.

**Binding requirements** — from `spec.md`.

- The source stays Git/MDX/data-driven and the normative APDS bundle stays separate. No new CMS, no hidden second table of contents, no public promotion before acceptance.
- Preserve original v0.1 archive behavior, public links, product shell, D22/D23 accessibility, authored first-run data ownership and cross-version isolation.

**Verification:** the four standard evidence requirements apply; record source diff, API responses, test results, browser/mobile/keyboard evidence and Claude review.

**Exit gate:** the new platform exposes the complete approved v0.2 navigation/page scaffold and representative completed page types in protected preview, while v0.1 remains the public latest without stale rows, broken anchors or leaking draft content. Full documentation authoring/rewrite remains in M17C; unfinished scaffold pages cannot satisfy the later publication acceptance gate.

## Milestone 17C: Rewrite Documentation and Deliver Guided Learning, Examples and References

> **Scope note:** Author the substantive v0.2 content and learning experiences against the approved platform, preserving accurate technical references and independent Component paths. Outside this milestone: changing product runtime semantics or republishing hosted author-owned READMEs.
> - **Dependencies:** M17B platform; M17A IA and example verification plan.
> - **Decisions:** D24, D18. **Acceptance:** S2-AC-22b.

**Implementation checklist**

- [ ] Migrate/redistribute the 58 audited v0.1 MDX files into the approved v0.2 canonical page map, marking each kept, split, merged, replaced or redirected; preserve technical substance, establish original-source traceability and ensure no unexplained missing subject.
- [ ] Implement one concise, **self-contained** canonical Try first-run guide (CLI installation, supported model/credential prerequisites, real pinned published Agent Package, preflight, useful Run outcome, and direct Understand link). Retire the separate v0.2 Quickstart canonical page; preserve its historical route/fragment redirects. Fix all stale package IDs, particularly historical `@zack/support-agent@0.1.0`, from verified live releases.
- [ ] Improve the Try and Template guides by **authoring complete v2 JSON recipes** and consuming **the M17B compiled IR/Markdown output** (D24 §15), with exact selected package/Template manifests, shell-aware setup, all preflight/credentials/cost/optional steps and expected outcomes; make incremental MDX Build’s credential component text-exportable. Use one canonical Try recipe/commands and export, not a separate Quickstart presentation or copied Run. Teach installation vs definition loading vs Agent execution, and add **Understand your first Run** and Read → Do → Understand transitions.
- [ ] Teach **Choosing the right Component** with real independent Component scenarios and their potential use in Agent Package composition; reorganize six Components, Template authoring, dependencies/bindings/Skill inheritance/Loop access, Knowledge vs Memory, package lifecycle and validity/readiness into clear concept, guide and reference destinations.
- [ ] Replace Tool-specific publish tutorial with kind-neutral **Publish your first package** and distinct version-updating and CI paths. Explicitly compare `agentpm package`, `publish --dry-run` and `publish --build`; explain `init` vs `new`, Tool `run` vs Harness `harness` and SDK metadata loading vs SDK-run Harness.
- [ ] Restructure complete CLI reference (17 families), Node/Python/Harness SDK API reference, manifest/APDS gateway, Harness config/protocol/provider, Registry, Package Health, security and Python dependency references for fast lookup; avoid duplicating tutorial bodies. No new unsupported spec promises.
- [ ] Deliver a goal-based maintained **examples catalog** with source/expected outcome, tested revision, prerequisites, skill level and model/service costs. Preserve tested Tool/MCP/Skill interoperability and independent Tool consumption paths, not only Harness examples.
- [ ] Add meaningful diagrams (composition, Loop branches, Knowledge/Memory, Manager/Registry/Runner, SDK/Harness), accessible captions and text equivalents; optional reproducible short Harness recordings with transcripts. Use semantic code snippet roles and reusable guide blocks from M17B, not per-page React forks.
- [ ] **Resolve every unresolvable package reference, and make pin resolution a build-blocking check.** GAP-05a records **nine** `@zack/…` packages cited in the v0.1 docs that do not exist in the Registry, across **13 files**; **seven appear in copyable `agentpm install` / `agentpm run` commands**, so they fail at a reader's first use. Four files carry most of it — `agent.json/agents.mdx` (six unresolvable packages) and `cli/install-cmd.mdx`, `sdks/node.mdx`, `sdks/python.mdx` (five each). **Each needs a decision, not a find-and-replace**: republish under M15A.1, substitute a real package whose shape fits the surrounding prose, or rewrite the example — swapping a name without reading the explanation leaves prose that no longer describes the package. Pins that resolve today are not permanently safe, so add extraction-plus-resolution of every `@zack/<name>@<version>` against the Registry search API to the snippet verification below, failing the build on any unresolved pin.
- [ ] Create/implement deterministic **snippet verification** and source-backed fixtures: CLI flag/command parser checks, APDS manifests, Node type-check/runner, Python syntax/runner, APIs, documented failure cases and static links; record actual pinned release and expected result. Separate illustrative text from executable snippets; verify core real-service journeys in M17F.
- [ ] Recheck all deep links, source/version references, `v0.1` redirect matrix, search/excerpts, accessibility/no-JS text, current UI/Package Health labels and Stage 1 / Stage 2 semantics. Obtain independent Claude content/technical review and record deficiencies before marking docs editorially frozen for M17E.

**Batch 1 — Docs Home + Core Concepts: Codex integration tasks (companion to the M17C editorial PR)**

These are implementation/review tasks for Codex after receiving the paired Registry/CLI PRs. They do **not** close the full M17C content migration, executable-snippet verification or final publication gates. The primary content is in `agentpm-dev/registry` on `docs/m17c-batch1-core-concepts`, based on `feature/category-hardening`; the companion checklist lives in `agentpm-dev/cli` on the same-named branch. The complete migration ledger is `registry/docs/v0.2/_editorial/m17c-content-migration-ledger.md`. Use the approved `M17A_v0.2_information_architecture_DRAFT_2026-12-12.md` and `M17A_v0.2_docs_high_level_mock.html` for information structure and UI reference; do not copy unverified mock content.

- [x] **Compile and render the actual Batch 1 staged v0.2 snapshot.** Validate all six `docs/v0.2/concepts/*.mdx` pages plus the minimal `docs/v0.2/index.mdx` adjustment through the real M17B Registry MDX/semantic-block compiler and website `DocsExperience`, not just Markdown parsing; confirm no `scaffold: true` remains in those six concepts, no text/JSX/compiler errors, and correct heading IDs, TOC, search excerpts, bread crumbs, related links and no-JS reading order. Keep the existing Docs Home design and navigation structure intact.
- [x] **Finish the visual treatment with existing tokens and primitives.** Use the shipped AgentPM kind colors (Agent amber; Tool indigo; Skill rose; Knowledge fuchsia; Memory teal; Profile cyan; Loop lime; Template emerald), without inventing alternate meanings or per-page React forks. Review the Component chooser, Composition and artifact-type comparison tables at desktop/tablet/mobile against the approved high-level HTML mock. If a small reusable MDX kind-label/link wrapper or more legible responsive relationship view is actually needed, implement it once in the shared M17B website components and preserve all content in semantic text.
- [x] **Render semantic blocks and human/agent parity.** In `concepts/choose-a-component.mdx`, render the existing `composition-boundary` block. In `concepts/composition.mdx`, render the `maintainer-composition-overview` diagram and `devwork-tool-skill-manifest-excerpt` snippet from `concepts/composition.blocks.json`; `docs.manifest.json` must register its `blocks_source`. Ensure the diagram has meaningful visible text and relationships, the snippet is correctly labeled as an illustrative excerpt (not a standalone valid manifest), and **all** prose/code/diagram meaning is preserved in the exported Markdown for search, `agentpm-docs` and future AgentPM Developer. Check source/provenance metadata and avoid graphic-only information.
- [x] **Verify and reconcile legacy fragment destinations.** The editorial PR remaps 38 old fragment aliases across `getting-started/introduction` and `agent.json/agents` to current canonical headings in `docs/v0.2/migrations/from-v0.1.json`. Run the full M17B migration/heading-ID/redirect validation, ensure direct `/docs/v0.1/...` pages remain historical, and test old `/docs/latest/...#fragment` navigation through the version-changing `latest` policy. Do not add meaningless empty headings or silently drop other historical mappings. Correct any parser-specific discrepancies in the migration manifest.
- [x] **Check technical sources, exact package pins and links.** Confirm the cited published `@zack/devwork-copilot@0.1.11` and the subset of its authored Tool/Skill references against the actual selected release; do not claim every Tool or Memory operation runs on every task. Verify internal routes, `/agent-package-management` terminology reuse, `agentpm run` vs Harness, SDK cross-language Tool invocation and CLI/runtime prerequisites. The M17C automated pin/snippet register and all cross-language runnable examples remain separate later M17C work.
- [x] **Document actual verification and request review.** Record the Registry/website tests, source revisions, compiled Markdown export diff, responsive screenshots or observed gaps and any necessary Codex follow-up; do not mark unexecuted checks passed. Obtain owner visual/editorial and Batch 1 technical review; retain final M17C independent technical review at the milestone gate below. Leave edition `v0.2` staged and do not promote `latest` here.

**Batch 1 builder checkpoint (2026-12-13):** [Integration and visual/editorial handoff](m17c-batch1-verification.md), [evidence](assets/m17c-batch1/summary.json). Registry #150 and CLI #141 are integrated locally; six concepts authored, 75 other scaffolds remain. Exact package sources, all 58 ledger entries, all 38 historical aliases, real staging/compilation/exports and shared badge/table/diagram rendering are verified. Public latest remains v0.1; v0.2 is staged. No remote merge or publication occurred.

- [x] Builder verification record and local review links supplied, including the owner-requested kind badges, sentence removal, one-line first columns and table-header padding.
- [x] Owner visual acceptance of Batch 1 (owner-confirmed 2026-12-13).
- [x] Owner editorial acceptance of Batch 1 (owner-confirmed 2026-12-13).
- [x] Batch 1 review passed with no findings (owner-confirmed 2026-12-13).
- [x] Hosted CI for the Batch 1 changeset passed (owner-confirmed 2026-12-13).
- [ ] Final M17C independent technical review and CI acceptance at the milestone gate.

**Batch 1 review acceptance (2026-12-13):** The owner confirms review is complete with no findings and separately approves the editorial pass. Visual acceptance was already recorded. CI has not yet been confirmed for this changeset. The remaining M17C batches, final milestone review and publication gate remain open; no remote PR merge is implied.

**Batch 1 closeout (2026-12-13):** Complete. The owner confirms all CI passed and Registry #150 / CLI #141 were merged into `feature/category-hardening`. Visual/editorial acceptance and no-findings review are recorded. Local Registry/CLI feature branches were fast-forwarded to the observed merge commits. No CI run details were independently fetched. Remaining M17C batches and the final milestone/publication gates remain open; Batch 2 is awaiting owner-supplied PRs.

**Batch 2 — Start Here: Codex implementation and verification tasks (companion to the M17C Registry PR)**

The Registry editorial PR on `docs/m17c-batch2-start-here` supplies new immutable `try-maintainer-handoff@revision-002` and `template-daily-brief@revision-002` recipes, the incremental Build guide, the first-Run explainer, migration ledger and staged manifest updates. This subsection is the implementation contract for Codex **before owner review/merge**. Complete all items with real evidence and keep the v0.2 edition staged; do not change the published v0.1 docs or old recipe bytes.

- [x] **Compile the five Start Here destinations as a single coherent group.** Build the real M17B edition, validating both recipe revisions against selected immutable Registry release snapshots, compiled IR/Markdown/provenance digests, all MDX articles, the approved `docs.manifest.json` route/recipe references and historical fragment destinations. No hidden JSX-only instructions, undefined renderer props, unbound steps or unresolved links. Use the final exact revisions/versions across the compiled docs, guide exports, indexed search excerpts, docs navigation and verification fixtures.
- [x] **Implement a genuinely short but complete Quickstart** using the **same immutable Try revision-002 recipe, pinned manifest and compiler-owned command generation** as `Try an Agent Package`. The current `recipe-summary` mode only changes title/description; implement a summary projection/view whose visible steps include CLI installation, supported runtimes/model/credential, exact package install, any essential files, preflight, headless Run, expected output/terminal result and full Try link. Summary may collapse or reduce explanations, not omit required actions, warnings, costs or useful checks. Do not create duplicate hard-coded commands or a second recipe.
- [x] **Confirm shell-aware CLI installation and required setup.** Review Bash/WSL/macOS/Linux and native PowerShell/Scoop paths, interpreter dependencies, credential snippets, requirements and order. Treat incompatible shell workflows as distinct supported instructions, not cosmetic tab choices. Fix recipe/schema/compiler behavior when authored commands don't match their actual declared shell. Keep optional steps and associated warnings visible or accessible and always complete in Markdown.
- [x] **Provide a real annotated headless Run fixture, not an invented trace.** Execute the exact `try-maintainer-handoff@revision-002` supplied-text prompt with the selected `@zack/devwork-copilot@0.1.11` release and supported model. Choose a *bounded, reproducible prompt* likely to produce a concise useful handoff while still displaying meaningful phases and a terminal result. Preserve exact package/CLI/SDK/model/provider/recipe revision, prompt, configuration, command, date, trace settings and outcome. Capture the actual `first-run.json` report and its `events.jsonl`, sanitize and audit the **full** fixture for tokens, private information, internal paths and classified metadata before public commit. Record event count, terminal status, observed phase results, actions/Tool invocations or absence, model usage and a plain-English interpretation. If the first result isn't a good example, rerun; never fabricate events or edit their semantics. Include a human-readable annotated set of important **actual** events in `Understand your first Run` and a durable link to the full JSONL and report. The full fixture remains optional for human readers but must be available as structured text with complete provenance for `agentpm-docs` and future AgentPM Developer.
- [x] **Verify the complete incremental Build experience.** Clean-checkout run `agentpm init`, incremental dependency additions, complete final `agent.json`, README/consumer context, `lint`, `install`, `install --frozen`, Harness preflight and a short headless Run. Compare with the current APDS v1.0.0 contract and actual CLI/parser. Label incomplete fragments illustrative, and validate final manifest as standalone. Never require or imply publication. Do not present estimated model cost as a guarantee.
- [x] **Make credentials text-exportable.** The Build MDX now provides both Bash and PowerShell credential commands in text. Verify the full output of the documented credential component `<BuildAgentCredentials />` (wherever still used) has a semantic, complete Markdown export. Prefer the source-owned semantic snippet or equivalent single-source shared primitive to JSX-only command text; avoid parallel contradictory snippets and preserve correct shell-specific quoting. Verify CLI/env configuration needed for the real Builder workflow.
- [x] **Verify Template-generated project behavior.** Use the selected exact `@zack/cli-automation-worker@0.1.1` Template: `agentpm new`, inspect generated files/dependencies, run tests, set required credential, execute its declared **shell** entrypoint and inspect `outputs/daily-brief.md`. Confirm standalone Tool invocations, not a Harness Agent Run. Validate `init` versus `new`, runtime requirements, sample input/output paths, licensed source/Template provenance and the emitted command.
- [x] **Audit all links to and within the five Start Here pages across the entire website.** Pay special attention to the **three primary journey cards** on Docs Home (`Try an Agent Package`, `Build an Agent Package`, `Start from a Template`) and the Read → Do → Understand / Try → Understand progression. Inspect real `DocsHome` journey entry IDs, manifest step/next-page IDs, docs sidebar, breadcrumbs, next/previous, Quickstart/full Try links, public landing page CTAs, Agent Package Management explainer, Registry package pages, guided starter surfaces and any website content pointing to `/docs/latest`, concrete `/docs/v0.1` or old `getting-started/*` slugs. Update **website code/copy as needed**, ensuring links open the intended staged v0.2 page where edition-appropriate, while intentionally retaining historical v0.1 links where required. Test route resolution in the actual preview and public/latest semantics, query strings, anchors, scroll positioning, no-JS links, mobile/desktop and keyboard usage. No broken journey card, stale target, redirect loop, mismatched version selector or dangling fragment; don't silently turn historical links into v0.2. List every altered incoming website link in evidence.
- [x] **Human/agent parity and semantic source verification.** Compare visible Guide SSR with compiler-owned Markdown (including both Quickstart and full Try, all required/optional steps, credentials and exact files), Build MDX and semantic source code, trace links and annotations, search excerpts and `agentpm-docs` export input. A text-only agent must obtain all substantive instructions and explain the same Run without screenshots, browser-only disclosure state, injected code or invented facts. Include accessible captions/text alternatives for any figures and selected trace events.
- [x] **Reconcile 58-source ledger and all historical fragments.** Update the four Start Here predecessor rows and any affected secondary destinations; prove migration of substantive content from old Quickstart (including independent Node/Python Tool consumption, which belongs to Run & Integrate). Validate the complete v0.1 redirect/fragment matrix for the changed heading IDs and recipe revisions, not only the page root.
- [x] **Owner-authorized Run-report identity correction.** Use the selected Agent name/version already carried by the runtime snapshot in shared report generation; cover headless persisted reports, repeated machine Runs, TUI reports and absent lower-level identity. Capture a fresh real Tool-using Run with the fixed build; remove the obsolete warning paragraph, preserve original evidence, and ship the CLI correction with Release Band 6.
- [x] **Owner-requested shared code presentation.** Reuse CodeBox for MDX, recipe snippets and recording files; add on-demand syntax highlighting (currently opt-in only for docs, per owner preference 2026-12-14), preserve exact copy/Markdown/no-JS text, authored titles, accessibility and shell controls. Apply shared prerequisite/report-check wording, natural summarization prompts, file labels and collapsed metadata consistently across current guides.
- [x] **Owner-requested linked trace reader.** Preserve the ordinary observed-path table in MDX and full original JSONL in the export; validate sequence/event references before enhancing it. Reveal exact events under a selected row and highlight physical file lines, with distinct sequence/line labels, focus retention, live announcements, native no-JS links, raw copy/download, and single-line JSONL in both code panes. Keep capture provenance optional under “How this example was recorded.” Browser/keyboard tests and scoped axe results are recorded; the owner subsequently approved the enhancement and reported Claude review passed with no findings. Specific manual AT procedures were not separately reported.
- [x] **Collect verification/owner acceptance.** Record precise CLI/Registry/website revisions, tests and errors, fixture trace/report digest/provenance, generated Markdown diff, source pin-resolution checks, browser screenshots and responsive/a11y/no-JS evidence, link matrix, and eventual independent Claude review. Do not mark unexecuted checks as passed. Keep `v0.2` staged, avoid promoting `latest` and do not close all of M17C while other batches are unfinished.


- [x] Builder implementation, real Try/Build/Template execution, export/alias/link audit, automated checks and local protected-preview refresh. Evidence: [Batch 2 verification](m17c-batch2-verification.md).
- [x] Owner visual acceptance of final Batch 2, including the Template correction and linked trace reader (owner-confirmed 2026-12-14).
- [x] Owner editorial acceptance of final Batch 2, including the Template correction and linked trace reader (owner-confirmed 2026-12-14).
- [x] **Owner-authorized Template creation correction.** Make `agentpm new` use the existing consumer-aware runtime selection and managed Python provisioning used by `install`, including Tools reached through an Agent dependency. Provision before dependency-session finalization; preserve cleanup on failure and avoid reporting a successful scaffold with an unusable environment. Cover successful execution without a second install, provisioning failure, selected-interpreter compatibility and unchanged non-Python/no-dependency scaffolds. Re-run the exact Template guide from a clean project, remove the extra-install workaround from its shared recipe/export, and include the CLI fix in Release Band 6.
- [x] Independent Claude review of final Batch 2: passed with no findings (owner-reported 2026-12-14).
- [x] Hosted CI for the final Batch 2 changeset, including post-consolidation integration: all passed (owner-confirmed 2026-12-15). Merge into `feature/category-hardening` remains with the owner.

**Builder boundary:** Bash/macOS flows are executed; native PowerShell commands are contract/quoting-tested, not run on Windows. Browser checks use real shared components in an isolated fixture. Later Run & Integrate pages retain explicitly illustrative SDK examples and remain unfinished. No publication, remote push/merge, or full M17C closure is implied.

**Batch 2 final owner/review acceptance (2026-12-14):** The owner confirms approval of the final experience, including the linked trace reader, and reports Claude review passed with no findings. This supersedes the earlier Template/viewer acceptance exceptions. Hosted CI was pending at this checkpoint; the owner subsequently confirmed all CI passed for the final post-consolidation changeset on 2026-12-15. No independent final CI run/SHA, remote merge, public v0.2 promotion or full M17C completion is inferred.


**Batch 2 first-run consolidation amendment (2026-12-15; existing PR #142):** Owner approved consolidating the redundant Quickstart/Try views. The Registry PR #151 removes `start/quickstart` from the staged canonical manifest/navigation, points Docs Home's three journeys at Try/Build/Template, makes Try → Understand the first-run sequence and redirects the former Quickstart URLs/anchors to appropriate canonical topics. Codex must verify the amended M17C acceptance contract rather than restore the older two-view implementation. Do not rewrite revision-002, the real 25-event trace/linked viewer, completed Build/Template checks, or the two runtime fixes. Hosted CI is now owner-confirmed passed for the final integration (2026-12-15); Release Band 6 corrected-CLI publication/minimum-version gates remain open.

- [x] **Post-consolidation Codex verification (replacement for the old two-view requirement):** Compile the current staged v0.2 edition; prove no canonical `start/quickstart` page, no orphan journey/nav/page ID and no duplicate first-run Markdown export; verify all 58 migration source routes and topic-specific Quickstart fragments, concrete v0.1 preservation, redirects, Try → Understand flow, three Docs Home journey cards, incoming website links, protected previews, SEO/latest behavior and IR/SSR/Markdown parity. Update evidence for the new PR head and report genuine findings. Do not mark hosted CI or release gates complete on the basis of the old pre-consolidation screenshots/tests. Evidence: [2026-12-15 consolidation verification](m17c-batch2-consolidation-verification.md). 85 canonical pages, 59 aliases, 715 mapped fragments; updated tests/fixtures and M17A IA. Local checks pass; all hosted CI is owner-confirmed passed (2026-12-15).

- [x] **Owner-requested incoming Quickstart audit:** account for active website links, historical aliases and concrete v0.1 references; update the two active homepage/explainer links to Try without exposing staged routes. Topic-specific Build/install/SDK fragments stay targeted to their topics. The evidence inventories 32 incoming website links and remaining Quickstart mentions across six repositories.
- [x] **Owner-requested guide heading consistency:** derive the treatment from the declared `guide` page type and share the label/title component between recipe and MDX renderers; identical spacing/typography and no H1 hash link. Browser checks hold the 16px gap across all three first-run/build/template guides.
- [x] Owner visual acceptance of the post-consolidation experience, including shared guide headers (owner-confirmed 2026-12-15).
- [x] Owner editorial acceptance of the post-consolidation experience (owner-confirmed 2026-12-15).
- [x] Independent Claude review of the post-consolidation integration: passed with no findings (owner-reported 2026-12-15). All CI is also owner-confirmed passed (2026-12-15); this does not close the remaining M17C batches or authorize publication.

### Batch 3 — Components: Codex integration and verification (Registry editorial companion)

**Branches:** `docs/m17c-batch3-components` in Registry and CLI, based on `feature/category-hardening`. **State:** 11 pages editorially drafted, **all integration and acceptance tasks below unchecked**. Registry content and the 58-source ledger are the authoritative editorial handoff. Follow the Batch 1/2 pattern: integrate paired PRs, run the real compiler and website, capture evidence, obtain owner checkpoint acceptance, independent Claude review and hosted CI before merging. **Do not** mark entire M17C complete or promote staged v0.2.

**Checkpoint A — Tools, Skills and Profiles (4 pages; obtain owner review before B)**

- [ ] **Validate editorial definitions and page ownership.** Audit current public website, Agent Package Management explainer, Registry kind descriptions, approved `concepts/choose-a-component` and `concepts/artifact-types` against the four drafted pages. The chooser owns detailed cross-kind selection; Component pages may define their kind in a sentence, but must focus on structure, real usage, bindings and compatibility. Flag any conflicting canonical definition here, naming both source locations and a proposed correction, instead of silently inventing replacement wording. Run an overlap/duplication review for *meaning*, not just identical phrases.
- [ ] **Test Tool authoring and direct use.** Validate `components/tools/author` with actual CLI/version/APDS 1.0.0 and Python: `init --kind tool`, full valid manifest, source file, lint/strict, direct JSON input/output check and `publish --dry-run`. Correct the authored example after executing it; show complete prerequisite, expected result and failure behavior. If the page's `@YOUR_NAMESPACE/word-count` invocation remains illustrative, clearly mark it as publication-dependent; do not present nonpublished Tool identity as a verified release. Optionally test a real existing pinned Tool from a clean consumer for direct `agentpm run`.
- [ ] **Prove and accurately explain cross-language Tool consumption.** Inspect current Node/Python SDK bridge and CLI Tool execution; show Node→Python and Python→Node with source-backed tests or explicit future Run & Integrate verification deferral. Do not claim code translation, unconditional cross-platform portability or automatic provisioning. Distinguish schema contract, CLI JSON validation, exit status, application-result error and dependency readiness. Preserve advanced JSON Schema examples and environment precedence in appropriate v0.2 reference destinations.
- [ ] **Check Skill resources, inheritance and README distinction against Harness code.** Verify declared `skill.entrypoint` (`SKILL.md` convention), references, scripts, `README.md` and resource-read behavior; demonstrate default resources versus optional explicitly declared README resource. Don't say the README is *never* readable or that the entire Skill is automatically injected. Verify global/phase Tool inheritance with Loop access restrictions, no duplicate direct binding requirement, safe relative paths and descriptive-only compatibility metadata using actual APDS conformance/tests.
- [ ] **Verify Profile guidance and standalone example.** Lint the authored Profile manifest and source, including required identity/objectives/communication fields; confirm that global/phase Profiles are additive, no runtime enforcement of natural-language boundaries is claimed, and compatibility hints do not grant authority. Preserve Profile-vs-Skill distinction without duplicating the chooser.
- [ ] **Checkpoint A evidence and review:** compile/render four pages using M17B; record source SHA, exact CLI/runtime version, tested commands/outputs, definition comparison table, migrated v0.1 topics, Markdown/SSR/search/headings parity, mobile/keyboard/no-JS checks and owner visual/editorial review. Do not mark B underway until owner reviews A.

**Checkpoint B — Knowledge and Memory (5 pages; obtain owner review before C)**

- [ ] **Verify Context Knowledge from a clean workspace.** Run scaffold, authored document paths/schema, `lint`, `knowledge build`, inspect build artifacts and missing-file negative case using current CLI. Replace any placeholder/illustrative `knowledge.documents` shape with the precise generated APDS 1.0.0 contract, preserving complete source files and commands. Verify local text-export parity; no model/provider or embedding requirement for context creation.
- [ ] **Verify Vector Knowledge end to end.** Inspect the maintained `agentpm-dev/agentpm-examples/knowledge-packages/agentpm-docs` corpus/chunk/embedding scripts; link as a *separate optional pipeline example* rather than teach chunking in official docs. Distinguish the example's old v0.1 corpus from future M17E v0.2 publication. Use real deterministic vector fixtures or a suitable source-backed example to test `knowledge build`, explicit compatible query vector, metadata/provenance and citations; verify malformed vector dimensions/bytes and incompatible query failures. Do not claim `knowledge build` crawls, splits or calls an embedding API.
- [ ] **Confirm Memory Blueprint semantics and actual Harness readiness.** Compare old v0.1 no-runtime statement to current Harness MemoryRuntime activation, process/host adapter, trigger evaluation and available built-ins. Verify supported configurations, storage/retention/semantic limitations and capability-failure messages with code/tests before authoring claims. Run CLI Memory scaffold/lint and validate record contracts. Distinguish document/collection/sequence, scope tuples, record types, governance annotations, actual stored records and Blueprint metadata.
- [ ] **Verify Memory lifecycle semantics against APDS and runtime.** Cover consolidate/transform/delete; external/interval/count/capacity eligibility, edge rearming, durable state, global/phase operation scope, operation-only bindings, declared target-space access (distinct from direct Agent Memory access), authorization and source handling. Use real scripted service/test evidence where possible; if backend execution is unavailable, mark exact scope and avoid fabricated stored records, outcomes or scheduler claims.
- [ ] **Design and review accessible Memory models illustration.** Propose a compact realistic case (e.g., project status document, research finding collection, ordered activity log) showing actual example content, not abstract empty boxes; reuse M17B semantic primitives and kind tokens. Supply a complete text-equivalent table and preserve its meaning in compiled Markdown and no-JS. Obtain owner visual/editorial review; don't invent a general-purpose diagram platform.
- [ ] **Checkpoint B evidence and review:** real compiler, source/provenance and README/corpus links, prerequisite/output checks, failure cases, knowledge/Memory tests, v0.1 substantive coverage, text export and responsive/accessibility observations. Keep all unsupported runtime capabilities explicitly qualified.

**Checkpoint C — Loops and whole-section integration (2 pages + end-to-end review)**

- [ ] **Validate Loop examples with APDS validator.** Execute `init --kind loop`, reconcile the complete authored example and README against the supported CLI/APDS 1.0.0 schema, lint strict, verify implicit versus explicit `complete`, unique phase/outcome transitions, reachability, $end/$abort/$handoff distinction, max_steps, checkpoints and error policy. Include negative tests for missing/ambiguous transitions and invalid phase references. An authored Loop alone must not be presented as a live Harness Run.
- [ ] **Implement an accessible graph-to-JSON exploration if proportional to existing M17B primitives.** Derive phase nodes, transitions and highlighting from **one** authored example; selecting a graph phase highlights its corresponding JSON phase, selecting an edge highlights source/outcome/destination. Support keyboard, focus, narrow screens, reduced motion and no-JS; compiled Markdown must contain complete manifest and full readable transition table. Prefer a clean static semantic diagram plus full text over a fragile React-specific new visualization framework. Verify actual content/heading parity before owner acceptance.
- [ ] **Audit content ownership, all 11 pages and old source retention.** Compare the **full text** of the six v0.1 Component pages plus `publish-a-tool/init` and `publish-a-tool/agent.json` to the new 11 pages and their correct later reference/publish/integrate destinations. Record each substantive item as retained/relocated, intentionally obsolete, deferred with destination, or missing/blocked; do not mistake redirects for migration. Verify meaningful legacy anchor mappings, exact package pins, all internal links, three Start Here primary journeys, Docs Home/sidebar and no additional Quickstart duplication.
- [ ] **Run complete staged v0.2 integration.** Compile the actual Registry edition, validate manifest route IDs and `type: "component"` versus `type: "guide"` (Knowledge context/vector and Memory lifecycle are guides), source digests, text/SSR/search/TOC parity, no `scaffold: true` among these 11 pages, Docs Home links and route/fragment redirects. Inspect representative desktop/mobile/tablet, no-JS and keyboard paths; document genuine browser/assistive-tech limitations.
- [ ] **Final Batch 3 acceptance and handoff.** Produce a Batch 3 verification report, source-based migration/definition/links matrices, actual test receipts, visuals, remaining M17C reference work, owner review for A/B/C, independent Claude technical/content review and CI results. Only check off demonstrated gates. Do not merge before approval, change immutable v0.1 or hosted author-owned READMEs, publish artifacts, release an unverified CLI fix, or promote v0.2.

**Batch 3 cross-batch boundaries:** The owner-approved Batch 1 Choose the right Component remains the selection authority. Batch 2 Try/Build/Template/trace remain canonical and unchanged. The Tools overview explicitly teaches cross-language Tool invocation while full SDK examples are verified separately in Run & Integrate. Knowledge corpus preparation code belongs to its maintained example, not the packaged builder. Memory/Loop declarations are not universal Runner functionality promises. Preserve M17E Knowledge source freeze and Release Band 6 CLI version gates.

**Binding requirements** — from `spec.md`.

- Intro should not function as a changelog. The docs are multi-path and human/agent-friendly, not a mandatory Harness course; one canonical page per topic with optional journey links.
- Exact examples, terminology, SDK/CLI compatibility, signing/scan/readiness claims and normative APDS links are grounded in released implementation and verified source, not mock/example fiction.

**Verification:** the four standard evidence requirements apply; report v0.2 content map, full coverage, snippet checks, tested examples, a11y/visual evidence and Claude review.

**Exit gate:** complete **staged** v0.2 editorial content, no unaudited missing docs, and all advertised executable instructions have tested evidence or explicit illustrative qualification.

## Milestone 17D: Rewrite AgentPM-owned READMEs and Improve Public OSS Entry Points

> **Scope note:** Professionally rewrite public project READMEs, maintained nested example/Template READMEs and private maintainer README guidance to match the approved terminology and tested docs; do not edit hosted user-authored Registry READMEs or historical published artifacts.
> - **Dependencies:** M17A IA/terminology; coordinate content and snippet source with M17C; M17B components as needed for linked paths.
> - **Decisions:** D24. **Acceptance:** S2-AC-22c.

**Implementation checklist**

- [ ] Complete a tracked inventory of all AgentPM-owned root/nested README and contributor/support/security surfaces; confirm public/private visibility before choosing style and destination; explicitly exclude hosted author-controlled Registry READMEs.
- [ ] Rewrite **public** CLI, Node SDK, Python SDK and Examples root READMEs with professional concise purpose, accurate Agent Package/Component/Template framing, one minimal validated first-use example, prerequisites, links to canonical docs/APDS/SDK and example reference, and no decorative emoji-led feature catalogs.
- [ ] Retain/focus **private** Registry/API and website READMEs on reproducible local setup, content ingest/promotion, architecture, testing, migrations, operational caveats and appropriate contributor instructions without publishing private configuration or secrets.
- [ ] Improve representative maintained nested examples (Try/Build/Template, SDK consumer, Harness minimal/host/provider/MCP, Knowledge corpus) so each clearly states its intended user, package/template identity, prerequisites, exact source/pin, expected outcome, tested commands and limitations; do not bulk-rewrite every historical example without a reason.
- [ ] Create or consolidate relevant `CONTRIBUTING.md`, issue/PR templates and a responsible security-reporting path when missing, grounded in actual team contacts/processes; provide a useful community entry point without inventing support commitments or policy badges.
- [ ] Reuse canonical, tested snippet/test fixtures where feasible rather than maintaining divergent standalone examples; verify README installation, sample commands, license/support links, version references, contribution steps and clean checkout flows.
- [ ] Align Examples README and website goal-based catalog metadata, preserving actual source ownership and author/package README boundaries; review all public facing copy for non-inflated portability/security claims.
- [ ] Record a repo-by-repo before/after and link/command verification report; obtain Claude OSS/editorial review. Change source-owned published example artifacts only via new version as applicable.

**Binding requirements** — from `spec.md`.

- Public READMEs are concise OSS introductions, not full docs or milestone history; private READMEs are accurate maintainer aids. No false promise of supported runtimes, native platform targets, security guarantees or contributor policies.
- All owned examples use valid, versioned behavior, and no hosted user-authored README or immutable published version is rewritten.

**Verification:** the four standard evidence requirements apply; include six repository reviews, selected nested source diffs, test/setup evidence and independent Claude review.

**Exit gate:** public repositories present coherent, tested, contribution-ready entry points and private maintainer instructions match the final v0.2 content/release architecture.

## Milestone 17E: Regenerate and Publish the Multi-source `agentpm-docs` Knowledge Package

> **Scope note:** Build a new, immutable Knowledge version from the approved v0.2 docs **and approved non-doc authoritative sources**, with readable JSON-driven guide exports and provenance. Outside this milestone: changing past published Knowledge bytes, using private operations as public sources or implementing the future AgentPM Developer.
> - **Dependencies:** M17C v0.2 content editorial freeze; M17D approved owned example/README source selection; M17B structured export/preview contracts.
> - **Decisions:** D24. **Acceptance:** S2-AC-22d.

**Implementation checklist**

- [ ] Implement the **M17A-approved `agentpm-docs` source list, exclusions, scope-specific authority and conflict policy** above: verify the final v0.2/JSON export snapshot, source ownership, exact APDS source revisions, category-explainer text extraction, selected maintained example pins and redistribution rights; materialize the complete source-owner/authority/provenance and inclusion/exclusion register. If any candidate or source license fails verification, exclude it transparently and obtain approval for a replacement instead of silently adding unrelated content or inventing permission.
- [ ] Extend `agentpm-examples/knowledge-packages/agentpm-docs/scripts/build_corpus.py` beyond pinned `docs/v0.1` to the approved v0.2 edition and explicit non-doc source manifest. Ingest the **already compiler-generated, frozen §15 Markdown exports** for Try/Template (not JSX tags, React scraping, or a second guide renderer), plus normalized Build/MDX text; retain exact edition/page/recipe/release/heading provenance, prerequisites and expected outcomes.
- [ ] Copy/transform approved source texts to stable version-pinned source paths, generate correctly attributed `sources.jsonl`, `chunks.jsonl`, source manifests, deduplicated authority metadata and public provenance/citation URIs; ensure chunk text does not consist of unexplained JSX or only diagrams/images.
- [ ] Recompute embeddings, vector file, source/chunk/index hashes and built local indexes; bump `agentpm-docs` `agent.json`, pipeline constant and provenance publication version consistently. Validate with supported CLI `lint`, `knowledge build`, `knowledge inspect/query` and `publish --dry-run`.
- [ ] Run retrieval probes for Quickstart, every Try/Build/Template path, Component choice, composition/bindings/inherited Tools, Agent definition vs Harness Run, Knowledge/Memory, `package`/`publish` and APDS/Runners, checking actual source/answer correctness and citations (not merely nonempty nearest neighbors).
- [ ] Publish **a fresh version** under authorized namespace after review, then clean-install/retrieve it and compare source revision/content counts/hashes with generated corpus. Confirm prior published version and source archive remain immutable and independently installable.
- [ ] Append explicitly deferred Knowledge-source requirements and source precedence choices to `agentpm-developer-handoff.md`; do not implement agent authoring assistant/UI/monitoring as a side effect. Obtain Claude review with exact publisher/consumer evidence.

**Binding requirements** — from `spec.md`.

- Preserve complete JSON-guided instruction content, APDS normative precedence and source/revision provenance. General-purpose Knowledge and future Developer corpus remain distinct when their scope differs.
- Do not republish existing version, incorporate non-public operational secrets or claim untested retrieval effectiveness.

**Verification:** the four standard evidence requirements apply; include source manifest, build metadata, query traces, old/new digests, new publication/consumer receipt and Claude review.

**Exit gate:** a new, correct, retrievable, source-attributed `agentpm-docs` version is published and checked by a clean consumer without mutating historical versions.

## Milestone 17F: Final Documentation Release, Integration Verification and Stage 2 Signoff

> **Scope note:** Independently verify all M17A–E outputs, deliberately promote v0.2 to the public latest edition and close the complete Stage 2 acceptance/evidence matrix. Outside this milestone: unsupported claims of passed tests, changing settled product semantics for prose, or treating draft/staging as production success.
> - **Dependencies:** M17A–E accepted; all prior Stage 1 and Stage 2 gates preserved.
> - **Decisions:** D01–D24 closure, with D24 docs signoff. **Acceptance:** S2-AC-01–S2-AC-24 and S2-AC-22a–22e (including S2-AC-13a).

**Implementation checklist**

- [ ] Verify required Stage 1/Stage 2 deployments, actual released CLI/SDK/Registry/web versions and repo/source commits; identify stale or unexecuted checks honestly. Reconcile test-plan, review-checklist and final D01–D24/S2-AC matrix.
- [ ] Execute the single self-contained canonical Try first-run guide, incremental Build, Template, standalone Component, SDK invocation/Agent-load/Harness-host, package/dry-run/CI and publishing paths in fresh isolated workspaces with exact verified package versions. Capture useful outputs and no-Loop/missing-key/unsupported-host/ambiguous-version/frozen/private-access negative cases as applicable.
- [ ] Run automated CLI/manifest/Node/Python/reference snippet checks and bounded live-model tests, verifying documented inputs/outputs and correct error categories. Cross-check website codeboxes, Guide JSON, README snippets and examples with source truth; note nonportable/platform-specific prerequisites.
- [ ] Verify v0.2 staging hidden from public until approval; direct v0.1 historical paths and its explicitly labeled cutover guide baseline; §15 historical/live-selector isolation and IR/SSR/Markdown/search/TOC parity; redirects/legacy anchors, correct TOC with `&` and duplicate headings; Docs search, canonicals/sitemap, no 404s, mobile/reflow, keyboard/screen readers and reduced motion, D22/D23 history/scroll. Compare Docs home, guided page, CLI reference, example catalog and mobile interaction against **`M17A_v0.2_docs_high_level_mock.html`** as an approved structural reference, without treating it as a tested runtime.
- [ ] Verify the maintained Examples catalog, README contribution paths/links and Package Health/legacy/security/integrity outcomes; rerun Stage 1 search/SEO/trending/pins/lock/SDK compatibility and Stage 2 APDS/Registry/Runner regression evidence as needed without claiming to rerun suites not executed.
- [ ] Clean-install the new `agentpm-docs` Knowledge version, test text-export completeness and actual retrieval/citations from docs and non-doc sources, and verify provenance/embeddings/hashes plus old published version byte identity.
- [ ] Obtain **independent Claude release review** and owner approval of the final v0.2 UX, cross-product evidence and the **explicit promote-latest action**. Resolve blocking findings; record legitimate deferrals and unverified owner-scheduled participant observations separately.
- [ ] Promote v0.2 only after signoff; verify deployed public `/docs/latest`, v0.2 canonicals/version selector/search/sitemap and archived v0.1 after release. Capture post-cutover checks/evidence and rollback plan before declaring Stage 2 complete.
- [ ] Close S2-AC-01–24, S2-AC-13a, S2-AC-22a–22e and D01–D24 in a single linked review package. Do not mark Stage 2 complete when any blocking release/integration/security issue remains.

**Binding requirements** — from `spec.md`.

- Final acceptance is **released, verified behavior**, including concrete immutable v0.1 docs and Knowledge, owner-approved v0.2 publication and a complete evidence map; staging/mock success is not a substitute.
- Preserve strict APDS/Runner/Registry/Health distinctions, anonymous/private access, practical first-run requirements and Stage 1 SEO/navigation contracts without rewriting product semantics.

**Verification:** the four standard evidence requirements apply; include version/route matrix, actual command/test output, browser accessibility checks, new/old Knowledge evidence, Claude review and owner release approval.

**Exit gate:** v0.2 is deliberately promoted and observed live, all blocking findings resolved, and the complete Stage 2 release evidence/decision map is signed off.

## Release Band 6: Documentation v0.2, Owned OSS READMEs, Knowledge and Final Independent Approval

Covered milestones: **17A–17F**.

This is the **final Stage 2 release band**, after all Stage 1 work and stabilized earlier Stage 2 contracts. It delivers one coherent Agent Package-first learning/reference system, usable by developers and retrievable by future AgentPM Developer; professional public OSS entry points; and a new source-attributed Knowledge snapshot. The architecture/preview are planning evidence, **not** a shipped product or permission to change historical content. Stage 2 is complete only after the final public edition and cross-product checks are independently reviewed.

- [ ] Release the CLI with the M17C Batch 2 Run-report identity and `agentpm new` Python environment corrections before/with the Registry and web docs cutover; record the released CLI version/build, update first-use minimum/version references and web status as needed, and verify a real report records the selected Agent Package and a fresh Template can execute its Python Tools without a second install. The Template guide minimum must name the first released CLI containing the fix, rather than retaining its older 0.1.47 setup floor. The current fixture records the local corrected build explicitly; it must not be mistaken for the already released 0.1.48 binary.
- [ ] Record M17A D24/IA/source ownership and approved technical contracts, including review of the existing 58-page audit, high-level mock and missing-documentation register.
- [ ] Demonstrate staged, data-driven v0.2 coexistence, safe per-version pruning/redirects, accessible guide/TOC and version-correct `latest` publication controls.
- [ ] Demonstrate short-enough accurate canonical Try, its Understand transition and progressive Build/Template/Component/Harness learning, focused CLI/SDK/APDS reference and actually verified snippets.
- [ ] Complete professional AgentPM-owned public/maintainer README updates, examples entry points and grounded contribution guidance while preserving hosted author-owned data.
- [ ] **Perform a final v0.1 → v0.2 documentation completeness and factual-retention audit before editorial/release signoff.** Compare the **full text of all 58 historical v0.1 MDX pages** (including code, examples, notes, edge cases, limitations, flags, compatibility/security claims, cross-links and previously documented behavior) against the final staged v0.2 canonical pages **and compiled JSON-guide Markdown exports**, not merely the route map or page headings. Cross-check the 58-source M17C migration ledger and the approved missing-topic register; identify each materially useful fact or instruction missing, weakened, contradicted, or no longer findable in v0.2. Produce a **reviewable, source-linked gap report** with v0.1 page/heading or line, factual summary, v0.2 destination searched, classification (retained/relocated, intentionally replaced, obsolete or factually inaccurate, missing, or deferred), technical verification notes and severity/reader impact. Do **not** blindly restore obsolete v0.1 statements or stale package pins: verify changed claims against released CLI/SDK/Registry/APDS behavior. Fix all omissions and broken discovery paths that should remain documented, or record an explicit owner-approved rationale and destination for each intentional exclusion/deferral. Have Codex deliver the gap report and reconciled ledger for independent Claude and owner review **before final v0.2 publication and M17E Knowledge source freeze**; do not claim full coverage solely from redirects, passing links or snippet tests.
- [ ] Publish and clean-consumer-test the new `agentpm-docs` Knowledge corpus with selected non-doc sources and historical byte preservation.
- [ ] Record owner approval and Claude independent technical/editorial verification, deliberately promote v0.2, verify deployed/historical links and close S2-AC-01–24, S2-AC-22a–22e and D01–D24.

---

## End-of-stage signoff and follow-on coordination

- [ ] Ensure all six numbered release bands have complete evidence and no unresolved blocking security/reproducibility failure.
- [ ] Validate the immutable APDS source files, schema compatibility path, Rust/Python fixture parity, Registry enforcement and accurate legacy status.
- [ ] Validate the full user mental model: Agent Package, Component, Template, APDS, Manager, Registry, Runner.
- [ ] Hand off future **reverse dependency discovery** as a deferred Registry idea, not an incomplete Stage 2 task.
- [ ] Hand off the **AgentPM Developer guided creator journey** separately, with optional publish/share and README card investigation notes.
- [ ] Retain first-run and customer-comprehension questions for Stage 5 user learning; no claim that category-market fit is established.
- [ ] Deliver Codex implementation records and Claude independent review findings with evidence links and unresolved issues clearly marked.
