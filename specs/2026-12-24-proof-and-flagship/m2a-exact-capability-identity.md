# M2A — Exact capability identity and deliberate same-phase selection

Status: the owner-directed Test 3 correction is implemented and locally verified. Previous Claude review, CI and acceptance cover the earlier revision; Claude review passed with no new findings as reported by Zack; corrected hosted CI and final owner acceptance remain pending. Zack reports the corrected manual walkthrough and optional TUI passed. This is an engineering handoff, not product documentation or a release announcement.

Harness retains selected owner dependency edges and checks the effective Tool set after combining global, phase and bound-Skill inheritance. Multiple versions in a phase require authored exact Tool bindings covering every version intentionally exposed. Dependency constraints, pinned Skills and generated callable names do not constitute opt-in. Otherwise preflight reports `ambiguous_locked_component` with the phase and competing versions before model or Tool execution. Separate-phase versionless selection and same-version de-duplication remain supported.

The unpublished candidate can explicitly bind a same-scope Skill's selected Tool dependency without duplicating the Agent top-level Tool declaration. Standalone validation reports incomplete inherited context; resolved validation proves membership, version, kind and scope. An unbound Skill or other phase cannot supply eligibility. A direct pin never replaces a Skill's dependency or subtracts a global candidate.

Local verification: 1,394 Rust workspace tests passed serially, seven existing ignored; 19 candidate integration tests passed; the shared 24-case candidate corpus and 21 Python APDS test methods passed; both Clippy configurations passed. Five manual-fixture tests replayed the actual 16 walkthrough commands through sourced shell aliases. These are source-build/deterministic technical checks, not paid-model, hosted-CI, SDK-parity or owner-TUI proof.

Published APDS 1.0 and its compatibility schema remain unchanged. Candidate schema bytes remain compile-time excluded from default builds, and unsupported-reader rejection is verified. Nothing is frozen, tagged, published or represented as released 1.1 support.

The [updated manual walkthrough](manual-tests/M2A_MANUAL_TESTS.md) makes Test 3 a negative case and adds explicit direct-plus-inherited and additive positive cases. Old operator directories are preserved. The supplied corrected TUI report/trace confirm both phase-specific versions; the headless walkthrough pass is owner-reported. Detailed decisions, source pins, logs, captures and remaining limits are private at `agentpm-dev/intelligence/records/2026-12-24-proof-and-flagship/m2a/`, including `collision-policy-correction.md`.

M2B owns Manager/SDK parity; M6/D18 retain independent consumer readiness and freeze gates. Public product docs remain unchanged; proposed copy updates await Zack and Planner. No later milestone or release starts automatically.
