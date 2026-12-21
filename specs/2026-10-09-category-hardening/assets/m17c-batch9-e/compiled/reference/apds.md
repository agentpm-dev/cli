# APDS

The **Agent Package Definition Standard (APDS)** defines a package's authored structure and meaning. Use this page to find the exact contract or interpret a validation result. For individual fields, use [Manifest](manifest); for authoring steps, use the [Component guides](/docs/v0.2/concepts/choose-a-component).

The supported declaration is `standard: { "id": "agentpm", "version": "1.0.0" }`. The package's own version is independent. `$schema` is an optional editor hint, not a replacement for `standard`.

## Navigate the website

[APDS 1.0.0](/standards/agentpm/1.0.0) is the authoritative versioned destination. This documentation explains AgentPM's use of it; it does not define a second standard.

| Need                                               | Authoritative source                                                                                                                                                                                                                                          |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Introduction, roles and document precedence        | [Documents and precedence](/standards/agentpm/1.0.0#documents-and-precedence)                                                                                                                                                                                 |
| Exact fields, variants and JSON Schema constraints | [Pinned manifest.schema.json](https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json)                                                                                                           |
| What declarations mean                             | [Semantic rules](/standards/agentpm/1.0.0#1-scope-roles-and-normative-language)                                                                                                                                                                               |
| Rules by subject, role and evaluation level        | [Rule index](https://github.com/agentpm-dev/cli/blob/apds-v1.0.0/standards/agentpm/1.0.0/conformance/rule-index.md)                                                                                                                                           |
| Inputs and expected validation findings            | [Fixture index](https://github.com/agentpm-dev/cli/blob/apds-v1.0.0/standards/agentpm/1.0.0/conformance/fixture-index.json) and [conformance instructions](https://github.com/agentpm-dev/cli/blob/apds-v1.0.0/standards/agentpm/1.0.0/conformance/README.md) |
| Observable execution checks                        | [Runner observations](https://github.com/agentpm-dev/cli/blob/apds-v1.0.0/standards/agentpm/1.0.0/conformance/runner-observations.json)                                                                                                                       |

The schema and semantic rules apply together. Examples and fixtures clarify them; they cannot override either. The versioned source bundle includes checksums. Published files and rule meanings stay immutable under that version; changes require a new standard version.

### Rules by package kind

| Declaration             | Relevant rules                                                                                                                                                                                                                                |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| All kinds               | [Identity and references](/standards/agentpm/1.0.0#2-artifact-identity-versions-namespaces-and-references), [dependencies](/standards/agentpm/1.0.0#3-dependencies-and-composition) and [content paths](/standards/agentpm/1.0.0#apds-id-004) |
| **Agent Package**       | [Bindings and effective capabilities](/standards/agentpm/1.0.0#4-agent-bindings-and-effective-capabilities)                                                                                                                                   |
| **Tool**                | [Process, runtime and environment](/standards/agentpm/1.0.0#tool-execution-contracts)                                                                                                                                                         |
| **Skill**               | [Resources and inherited Tools](/standards/agentpm/1.0.0#5-skills-and-inherited-tools)                                                                                                                                                        |
| **Knowledge**           | [Modes and payload identity](/standards/agentpm/1.0.0#8-knowledge)                                                                                                                                                                            |
| **Memory Blueprint**    | [Spaces, scopes, operations and records](/standards/agentpm/1.0.0#9-memory-blueprints-spaces-and-lifecycle-operations)                                                                                                                        |
| **Instruction Profile** | [Behavioral guidance](/standards/agentpm/1.0.0#7-instruction-profiles)                                                                                                                                                                        |
| **Loop**                | [Phases, outcomes, access and transitions](/standards/agentpm/1.0.0#6-loops-and-authored-orchestration)                                                                                                                                       |
| **Template**            | [Scaffolding and execution-surface intentions](/standards/agentpm/1.0.0#10-templates-and-project-scaffolding)                                                                                                                                 |

## From a package page

A package's standard link identifies its declared contract. Its Health & Security page reports evaluation evidence for the selected package version. Read each check's scope and result rather than interpreting the standard label as an execution or safety verdict.

**View agent.json** shows the Registry's stored manifest for that selected version. It is a JSON serialization of the stored record, rather than a byte-for-byte extraction from the archive. Private package access still requires namespace access. **View APDS specification** follows the declared standard identity/version, independently of the package version.

An undeclared historical manifest is labeled **legacy**; a compatibility reference is not a conformance verdict. Malformed or unsupported declarations do not silently link to a substituted standard. The website uses a trusted bundled standard, never an arbitrary package-supplied `$schema` URL.

See [Package health](/docs/v0.2/security/package-health) for the website's evidence presentation and [Trust boundaries](/docs/v0.2/security) for what the signals establish.

## Read evaluation evidence separately

| Scope        | Supplied evidence                                      | What it can establish                                                                                  |
| ------------ | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `standalone` | One manifest                                           | Schema and semantic facts available from that declaration.                                             |
| `resolved`   | Manifest plus selected dependency graph                | Dependency kinds/versions, binding membership and facts requiring inspection of selected dependencies. |
| `packaged`   | Manifest plus complete content, and graph where needed | Required files, safe content paths and payload-dependent rules for the supplied artifacts.             |

A result is `conformant`, `nonconformant`, `incomplete` or `unsupported`. **Incomplete** means checks still lack required evidence; it is not a pass. An explicit violation remains a failure even if other checks cannot be evaluated. Diagnostics identify evaluated rules, findings and unevaluated checks. None of these validation levels runs an agent.

[`agentpm lint`](cli/lint) documents local evaluation. Its advanced disclosure shows how to supply resolved and packaged evidence. On publication the Registry assembles selected dependencies and evaluates applicable content; authors do not have to create the local graph fixture just to publish.

The bundled conformance runner verifies fixture/schema expectations, mappings and checksums. It does not itself implement semantic validation or execute Runner observations. An implementation must evaluate applicable rules independently rather than copy expected answers from fixtures.

Registry-recorded evaluation is not a fresh independent browser check. The website uses the validated `apds_evidence` projection; an inconsistent or missing report remains unavailable rather than falling back to raw compatibility `apds_validation` data. See [Package health](/docs/v0.2/security/package-health) for evidence interpretation.

## Interpret composition separately

| Role      | Responsibility                                                          |
| --------- | ----------------------------------------------------------------------- |
| Author    | Declares a package and its intended relationships.                      |
| Validator | Evaluates supplied declarations, graph or content for applicable rules. |
| Manager   | Selects versions and manages artifacts and dependency relationships.    |
| Registry  | Distributes packages and reports its checks.                            |
| Runner    | Interprets the constructs it supports during execution.                 |

One product can perform several roles. AgentPM's CLI is a Manager and includes the reference Harness Runner; the Registry distributes artifacts and performs validation. Another Runner can interpret supported declarations without adopting AgentPM's lockfile, storage layout or wire protocols.

The Registry's current authorized dependency resolution is not a historical consumer lockfile or verification of downloaded dependency bytes. Direct and Skill-inherited dependencies can select different versions; missing or inaccessible resolution is not an empty graph. See [Composition](/docs/v0.2/concepts/composition) for bindings and Loop restrictions.

An Agent Package can be APDS-valid with no dependencies or Loop. Harness needs a supported Loop and configured runtime to execute it. A valid definition, Runner support and local readiness are separate questions. See [Composition](/docs/v0.2/concepts/composition), [Run with Harness](/docs/v0.2/run/harness) and [Harness configuration](harness-config).
