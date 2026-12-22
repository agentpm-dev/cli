# AgentPM schemas

The CLI bundles two JSON Schemas for different files. Use the documentation references for field definitions and examples; the versioned Agent Package Definition Standard (APDS) is the normative contract for package definitions.

| File                                                         | Purpose                                                                             | Reference                                                                                               |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [agentpm.manifest.schema.json](agentpm.manifest.schema.json) | Structure of `agent.json` for Agent Packages, all six Component kinds and Templates | [Manifest reference](https://agentpackagemanager.com/docs/latest/reference/manifest)                    |
| [agentpm.harness.schema.json](agentpm.harness.schema.json)   | Structure of the optional `agentpm.harness.json` runtime configuration              | [Harness configuration reference](https://agentpackagemanager.com/docs/latest/reference/harness-config) |

## Package definitions

AgentPM APDS 1.0.0 defines package structure and semantics. The bundled manifest schema is a generated copy of the [versioned APDS manifest schema](../standards/agentpm/1.0.0/manifest.schema.json); the versioned bundle also includes [semantic rules](../standards/agentpm/1.0.0/semantics.md) and [conformance resources](../standards/agentpm/1.0.0/conformance/README.md).

New manifests authored for this standard must declare `standard` as `{ "id": "agentpm", "version": "1.0.0" }`. The optional `$schema` field is an editor hint, not a standard selector. For editor validation, use the [version-pinned JSON Schema](https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json). The CLI validates its supported standard locally, without fetching an arbitrary editor schema URL.

Scaffold a new Agent Package in an empty directory with `agentpm init`; use `agentpm init --help` to see the other package kinds. Validate the generated or edited manifest:

```bash
agentpm lint
```

This performs standalone validation. A schema pass alone does not establish APDS conformance, resolved dependency validity, package completeness or Runner readiness. The [lint reference](https://agentpackagemanager.com/docs/latest/reference/cli/lint) covers validation scopes and read-only inspection of historical undeclared manifests.

See the [AgentPM APDS 1.0.0 bundle](../standards/agentpm/1.0.0/README.md) and the [APDS reference](https://agentpackagemanager.com/docs/latest/reference/apds) for the full contract.

## Harness configuration

`agentpm.harness.json` describes local execution choices such as model providers, limits, approvals and trace settings. It is separate from the portable package definition; its schema does not define APDS conformance.

See [Configure Harness](https://agentpackagemanager.com/docs/latest/run/configure-harness) for setup and the [Harness configuration reference](https://agentpackagemanager.com/docs/latest/reference/harness-config) for supported fields.

## Development

The [CLI development checks](../scripts/README.md) describe how to verify schema alignment, generated scaffolds, semantic validation and the shared APDS corpus. Do not edit the generated manifest schema as an independent contract.
