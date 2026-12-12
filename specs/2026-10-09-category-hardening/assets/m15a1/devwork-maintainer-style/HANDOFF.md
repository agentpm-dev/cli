# devwork-maintainer-style 0.1.1 handoff

**Final integration:** The final source/archive verification and current artifact digest are in [final-summary.json](final-summary.json) and the [batch handoff](../../../m15a1-batch-five-verification.md). They supersede the worker artifact snapshot below. Main completed version-availability, old trusted-install and full digest checks. Publication and post-publication gates remain pending. Normal owner commands use the released CLI production default.

Prepared for owner publication; no publication or external action was performed. Target availability and historical Registry baselines remain main's responsibility.

Changed source files:

- `agentpm-examples/profile-packages/devwork-maintainer-style/agent.json`: declare `standard` as `agentpm` `1.0.0`, pin the APDS tag schema URL, bump `0.1.0` to `0.1.1`.
- `agentpm-examples/profile-packages/devwork-maintainer-style/README.md`: release notes, prerequisites, strict validation/package commands, conditional post-publication install and Agent binding instructions, truthful activation/enforcement limits. No Card.

The full authored `profile` object is identical before/source/archive, including identity, objectives, principles, audience, communication, boundaries, constraints, and compatibility. Prettier only reflows two authored arrays; all values and order are preserved. All other manifest fields are unchanged. The package has no dependencies, resolved graph, dedicated Profile build/inspect command, generated content, or executable entrypoint.

## Verification

All final commands exited `0`, with `AGENTPM_TELEMETRY=0` and `AGENTPM_BASE_URL=https://api.agentpackagemanager.com` for CLI checks. Full absolute commands, stdout/stderr paths, working directories and actual exit codes are in [commands.json](commands.json).

- Installed `agentpm-web/node_modules/.bin/prettier --write agent.json README.md`, then `--check` on both source files.
- `agentpm lint --strict --apds standalone --format json`.
- `agentpm lint --strict --apds packaged --package-root <source-package> --format json`.
- `agentpm package --strict --machine --output <this-evidence>/build`.
- The same strict packaged lint against the actual extracted archive in `unpacked/`.
- Archive/descriptor inspection: exactly `agent.json` and `README.md`; both source files byte-identical to archive files; descriptor manifest and README match source; archive digest matches descriptor; local README links resolve; no Card. See [inspection.json](inspection.json).
- Scoped `git diff --check` on source files.

All final lint results report conformance, empty issues and no unevaluated rules; Runner behavior is explicitly not evaluated. The first lint invocations used uppercase `--format JSON`, which produced pretty output with exit `0`; those actual text outputs are retained separately. Final invocations use lowercase `json` and parse successfully as JSON. No package/source validation issues remain.

Archive SHA-256: `53b660bedb454403e1f2d7bbb23c38222669a4d32b6809a95a887dc8e0679bd6` (3,155 bytes).

## Owner publication gate

After main verifies target availability and prior-version baselines, the owner can run this from the package directory with their existing namespace authorization and signing credentials. This command was **not executed**:

```bash
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/devwork-maintainer-style/build/package-build.json
```

Keep the descriptor and archive together. Remaining release gates are independent Registry APDS and trust/scan-state checks, fresh exact-version installation and frozen replay, published README/link verification, and before/after historical digest/installability comparison. Local conformance does not establish execution readiness or model enforcement.

## Shared README and consumer handoff

The root examples README's existing Profile listing and publishable-source description remain accurate; this package requires no root README edit. Main owns aggregate milestone/readiness copy and downstream consumer changes, including exact pins and consumer-graph validation. No shared README, consumer, tasks, spec, schema, runtime, or existing published artifact was edited by this worker.

This metadata release needs no separate blog brief or new tests. The practical content angle is explicit APDS packaging of unchanged authored guidance, with installation and behavioral enforcement clearly distinguished.
