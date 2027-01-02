# M2A — Exact capability identity

Status: builder implementation and verification prepared; Zack reports Claude review passed with no new findings after corrections. Owner manual testing and final acceptance remain pending. This is an engineering handoff, not product documentation or a release announcement.

Harness retains the selected owner dependency edges, resolves direct bindings within the Agent Package's declarations and follows each bound Skill's selected Tool edges. Effective-phase catalogs, action aliases, validation, dispatch and result/trace metadata preserve the selected versions. Existing unambiguous bindings remain supported; unresolved ambiguity and unavailable targets are not resolved by choosing an installed version arbitrarily.

The bounded early APDS 1.1 candidate implements optional exact publisher bindings. Its schema, semantics and shared corpus feed the same M6A/B contract. Published APDS 1.0 and its generated compatibility schema are unchanged. The development Cargo feature uses a separate target directory; default readers continue to reject the unsupported candidate. Nothing is frozen, tagged, published or asserted as released 1.1 support.

Verification includes actual machine-hosted Harness → public CLI → Python Tool calls with distinct outputs, separate/shared phases, additive scope, hidden-version/other-Agent/Loop-denial cases, source ambiguity and legacy regressions. Tests distinguish package identity, runtime action identity and human-readable name. Multi-version custom Memory/Knowledge runtime mappings are explicitly refused rather than silently selecting a version or falling back locally.

Detailed source pins, decisions, test results, proof and synthetic machine/trace receipts are in private `agentpm-dev/intelligence/records/2026-12-24-proof-and-flagship/m2a/`; the owner-approved optional-binding design is in adjacent `m2a-planning/`. M2B owns Manager/SDK parity; M6/D18 retain independent consumer readiness and freeze gates. S4 M5E/F receive the tested native identity/error contract, not a claim that delegation or served-MCP adaptation is implemented.

Public product docs/READMEs remain unchanged. Recommendations are retained in private `records/2026-12-24-proof-and-flagship/docs-editorial-handoff.md` for Zack and Planner. Owner manual-test setup waits until Claude review passes and Zack requests it. No later milestone or release is started automatically.
