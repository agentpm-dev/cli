# APDS 1.1.0 working candidate

**Unpublished, incomplete candidate.** M2A implements only the optional exact-binding portion. This directory is the single working candidate for later M6A/B consolidation; it is not a frozen standard, supported release or permission to publish 1.1 packages.

The schema starts from immutable [1.0.0](../1.0.0/README.md). Its only authored changes so far are the candidate standard selector and optional exact versions in `packageIdentity`. [Binding semantics](semantics.md) define the corresponding graph rules, including exact selection from applicable bound Skills without duplicate Agent Tool declarations. The reference Runner requires explicit Tool bindings for every version intentionally exposed together in one phase; dependency edges and generated names alone are not opt-in. Other planned 1.1 requirements and consumer-readiness checks remain open.

Focused contract probes use `cargo test -p agentpm-cli --target-dir target/apds-1-1-candidate --features apds-1-1-candidate --test harness_standard exact_identity` and `cargo test -p agentpm-cli --target-dir target/apds-1-1-candidate --features apds-1-1-candidate --bin agentpm binding_candidate`. Default builds continue to reject 1.1 as unsupported. Release workflows must not enable this development feature. No official versioned URL or tag is created here.

Keep candidate build outputs separate from ordinary builds; changing feature flags in a shared target directory is not proof that its root executable was restored. Verify the default reader explicitly after candidate work.
