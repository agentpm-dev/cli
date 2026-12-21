# Package Health API

Read version-specific evidence for any **Agent Package**, **Tool**, **Skill**, **Knowledge**, **Memory Blueprint**, **Instruction Profile**, **Loop** or **Template**. This reference defines the response and its limits. For deciding what the evidence means when choosing a package, use [Package Health](/docs/v0.2/security/package-health).

## Request and access

```http title="Read the selected release's evidence"
GET /tools/{package_id}/{version}/health
```

The API origin is `https://api.agentpackagemanager.com`. The historical `/tools` prefix serves all eight kinds; it does not restrict this endpoint to Tools.

| Parameter       | Type                       | Meaning                                                                                           |
| --------------- | -------------------------- | ------------------------------------------------------------------------------------------------- |
| `package_id`    | UUID                       | UUID from the package page URL.                                                                   |
| `version`       | String                     | Exact stored version, such as `0.1.11`, or `latest`. Do not include the website URL's `v` prefix. |
| `Authorization` | Optional Bearer credential | Public packages permit anonymous reads. Private packages require authorized namespace access.     |

For example, the page URL `/agents/3199cd1c-dfe1-4f08-92a9-fdebef838c86/v0.1.11/overview` contains package ID `3199cd1c-dfe1-4f08-92a9-fdebef838c86`. The path prefix changes by kind; the Health endpoint still uses `/tools`.

Use an exact version to select repeatably. `latest` selects a concrete version, which the response names. Every response carries `Cache-Control: private, no-store`; do not reuse an earlier verification verdict as current evidence.

```bash title="Inspect a published Agent Package"
curl -fsS 'https://api.agentpackagemanager.com/tools/3199cd1c-dfe1-4f08-92a9-fdebef838c86/0.1.11/health'
```

| HTTP status | Meaning                                                                                                         |
| ----------- | --------------------------------------------------------------------------------------------------------------- |
| `200`       | Evidence for the accessible selected release; individual checks may still be failed, incomplete or unavailable. |
| `401`       | An invalid or expired supplied credential could not authenticate.                                               |
| `404`       | Missing/inaccessible package or missing version; private identities are not disclosed.                          |
| `429`       | Request rate limit reached; retry later.                                                                        |
| `503`       | Temporary database failure: `code: "health_unavailable"`, with a user-facing `message`.                         |

## Response

The following **selected fields** were captured anonymously from [@zack/devwork-copilot@0.1.11](https://agentpackagemanager.com/agents/3199cd1c-dfe1-4f08-92a9-fdebef838c86/v0.1.11/security) on December 21, 2026. Only one signal and one artifact's metadata are shown; other signals and the artifact's own `signals` are omitted. Times and verification states describe that captured observation.

```json title="Selected fields from an actual Health response"
{
  "schema_version": 1,
  "package_id": "3199cd1c-dfe1-4f08-92a9-fdebef838c86",
  "kind": "agent",
  "name": "@zack/devwork-copilot",
  "version_id": 155,
  "version": "0.1.11",
  "published_at": "2026-12-10T02:32:44.467616Z",
  "observed_at": "2026-12-21T16:37:28.045738Z",
  "signals": [
    {
      "signal_key": "author_signature",
      "scope": "release",
      "status": "verified",
      "label": "Author signature verified by Registry",
      "value": {
        "present_count": 1,
        "verified_count": 1
      },
      "reason": null,
      "explanation": "This is a Registry-performed check, not independent local verification by the reader or a safety guarantee.",
      "evidence": {
        "source": "stored provenance and Stage 1 verification contracts",
        "observer": "Registry",
        "check": "Author signature",
        "trust_context": "Registry namespace signer history; Ed25519 and exact statement binding",
        "observed_at": "2026-12-21T16:37:28.045738Z",
        "evaluated_at": null,
        "verified_at": "2026-12-21T16:37:28.045738Z",
        "valid_until": null,
        "digest": null,
        "report_url": null
      }
    }
  ],
  "artifacts": [
    {
      "target": "legacy",
      "digest": "sha256:cbe7f0d3bab5641605f54aa5f79768c276e9f2ab2e6468a0ac8710020114a082",
      "size_bytes": 3505,
      "format": "tar.gz"
    }
  ],
  "extensions": {
    "kind": "agent",
    "status": "declared",
    "execution_evaluated": false,
    "loop_declared": true,
    "runner_support": "not_evaluated",
    "local_readiness": "not_evaluated"
  }
}
```

| Response field               | Type               | Meaning                                                                 |
| ---------------------------- | ------------------ | ----------------------------------------------------------------------- |
| `schema_version`             | Integer `1`        | Version of this response contract.                                      |
| `package_id`, `kind`, `name` | Strings            | Selected Registry UUID, literal kind and qualified name.                |
| `version_id`, `version`      | Integer, string    | Registry version-row ID and package semantic version.                   |
| `published_at`               | Timestamp or null  | Selected release's recorded publication time.                           |
| `observed_at`                | Timestamp          | Time this evidence view was assembled.                                  |
| `signals`                    | Array of signals   | Independent release-level checks/declarations; no aggregate score.      |
| `artifacts`                  | Array of artifacts | Target-specific metadata and signals.                                   |
| `extensions`                 | Object             | Known kind-specific facts; see [extensions](#kind-specific-extensions). |

Clients should use stable keys, support null/missing optional detail and distinguish absent evidence from a positive result.

### Signals

| Signal field           | Type                                         | Meaning                                                                                                         |
| ---------------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `signal_key`           | String                                       | Check identifier from the [current signal catalog](#what-the-evidence-establishes), such as `author_signature`. |
| `scope`                | `release`, `artifact` or `local_environment` | The scope of this signal. A local-environment scope does not mean Registry execution occurred.                  |
| `status`               | String                                       | One of the [statuses below](#statuses).                                                                         |
| `label`, `explanation` | Strings                                      | Attributed display label and explanation of the result's limits.                                                |
| `value`                | Object                                       | Signal-specific structured facts. Do not interpret every signal's value as the same schema.                     |
| `reason`               | String or null                               | Machine-readable reason when the result needs qualification.                                                    |
| `evidence`             | Object                                       | Source, observer, times and trust context.                                                                      |

### Evidence and timestamps

| Evidence field           | Type               | Meaning                                                                                                |
| ------------------------ | ------------------ | ------------------------------------------------------------------------------------------------------ |
| `source`                 | String             | Recorded source used for this signal.                                                                  |
| `observer`               | `Registry` or null | Who performed an attributed verification.                                                              |
| `check`, `trust_context` | String or null     | Named check and the trust basis used.                                                                  |
| `observed_at`            | Timestamp          | Snapshot assembly time, not an invented check completion time.                                         |
| `evaluated_at`           | Timestamp or null  | Recorded APDS/scan evaluation time where available.                                                    |
| `verified_at`            | Timestamp or null  | Time an actual verification was performed.                                                             |
| `valid_until`            | Timestamp or null  | Expiry of applicable trust material, such as the authenticated Registry key set.                       |
| `digest`, `report_url`   | String or null     | Relevant digest or available report location. A null report URL does not imply a hidden report exists. |

Absent historical times remain null. Older timezone-less times retain that form; the API does not invent their timezone or substitute publication time.

### Statuses

| Status           | Interpretation                                                                                                |
| ---------------- | ------------------------------------------------------------------------------------------------------------- |
| `declared`       | Author or stored metadata, without a completed verification claim.                                            |
| `advisory`       | A current fact or hint, not a safety verdict.                                                                 |
| `passed`         | A specific check passed at its recorded scope.                                                                |
| `verified`       | An actual attributed integrity/provenance check; retain observer, check, trust context and verification time. |
| `failed`         | A check produced a negative result.                                                                           |
| `unknown`        | The supported check lacks usable evidence or trust context.                                                   |
| `not_evaluated`  | This check was not performed.                                                                                 |
| `incomplete`     | Only part of the required inspection could be completed.                                                      |
| `not_applicable` | The check does not apply to this kind or release format.                                                      |

Render `verified` as its complete attributed label, for example **Author signature verified by Registry**. It is not independent verification by the reader's machine. Never collapse these states into a bare green Verified badge.

## What the evidence establishes

The current signal keys are listed below. They are grouped by release or artifact scope; kind-specific declaration fields live separately in [extensions](#kind-specific-extensions).

| Signal key              | Scope               | Value / boundary                                                                                                                               |
| ----------------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `apds_declaration`      | Release             | Standard ID/version and declared versus `legacy_inferred` origin. Inference is not authored conformance.                                       |
| `apds_conformance`      | Release             | Validated standalone/packaged/resolved scope projections, evaluated/unevaluated rules and redacted findings; Runner behavior is not evaluated. |
| `release_integrity`     | Release             | Recomputed logical release metadata binding, or not applicable for a single archive. No archive download/hash on this read.                    |
| `author_signature`      | Release             | Current attributed author-signature check with exact identity binding and signer history.                                                      |
| `registry_attestation`  | Release             | Current attributed Registry-attestation check using the available authenticated trust material.                                                |
| `malware_scan`          | Release or artifact | Progress, result and recorded scan times; the release summary also records target coverage.                                                    |
| `dependency_resolution` | Release             | Current authorized selections, expected digests and edges, not a historical install lock.                                                      |
| `dependency_integrity`  | Release             | Not evaluated by a metadata-only read; downloaded bytes are checked during installation.                                                       |
| `license`               | Release             | Declared SPDX/text digest, not legal assurance.                                                                                                |
| `release_date`          | Release             | Recorded publication time, not a maintenance-quality score.                                                                                    |
| `withdrawal`            | Release             | Recorded publication/withdrawal status.                                                                                                        |
| `deprecation`           | Release             | Placeholder contract signal; no dedicated deprecation data source exists.                                                                      |
| `vulnerability_report`  | Release             | Placeholder contract signal; no completed vulnerability/SBOM report writer exists.                                                             |
| `tool_target_support`   | Release             | Declared Tool artifact targets, without guaranteed runtime compatibility.                                                                      |
| `artifact_integrity`    | Artifact            | Expected archive digest with `bytes_verified_now: false`; no archive is downloaded by this read.                                               |

APDS scope values include `status`, `issues`, `evaluated_rules`, `unevaluated` and `diagnostic_details`. Findings retain rule IDs and counts; filenames, diagnostic messages, instance/schema paths and notes are withheld to avoid exposing private dependency/host details. A violation remains negative even if inspection was otherwise incomplete.

Common reasons include `validation_absent`, `validation_policy_unrecorded`, `validation_report_inconsistent`, `signature_absent`, `signature_check_failed`, `attestation_absent`, `registry_keyset_unavailable`, `registry_keyset_expired`, `scan_absent`, `dependencies_unavailable` and `dependency_inspection_limit`. Use the accompanying explanation; a missing current key set does not by itself prove corrupt package bytes.

### Dependency inspection limits

Inspection is bounded to 256 distinct selections/nodes, 4,096 edges and 16 MiB of manifest metadata. If a dependency is unavailable, unauthorized or exceeds a bound, the partial graph is withheld. It must not leak private names through an otherwise public root. A successful graph has `context: "current_resolution"`, `nodes` containing kind/name/version/digest, and `edges` connecting parent IDs and manifest fields.

## Artifacts and scanning

Each artifact has `target`, `digest`, `size_bytes`, `format` and its own `signals`. Nullable metadata stays null when unavailable. `artifact_integrity` records the expected digest with `bytes_verified_now: false`; it is not a download performed by this endpoint.

Single-archive records use API target `legacy`. The website calls these Single archive for Node Tools and other kinds, or Legacy archive for historical Python Tools. This release-format label is separate from APDS `legacy_inferred`.

Release-level malware evidence aggregates the expected inventory. Coverage and scan progress/result remain distinct. Every expected artifact needs a completed clean result for a complete clean summary; a known threat is not hidden by missing coverage elsewhere. Scanner version, raw scanner notes and complete external report URLs may be unavailable. See [Malware scanning](/docs/v0.2/security/malware-scanning#multi-artifact-releases-and-dependency-scope).

## Kind-specific extensions

Every extension has `kind`, `status` and `execution_evaluated: false`. The following fields describe declarations or stored build metadata:

| Kind                    | Additional fields / meaning                                                                                                                                                                                                                                                      |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tool**                | `runtime_type`, `runtime_version`, `compatibility_declared`, `python_resolution_present`, `python_resolution_status`, `python_resolution_digest`; a valid resolution also supplies `python_requirements_count` and `python_packages_count`. `runtime_provisioned` remains false. |
| **Agent Package**       | `loop_declared` (null if dependency visibility prevents disclosure), `runner_support`, `local_readiness`; both readiness values remain `not_evaluated`.                                                                                                                          |
| **Skill**               | `entrypoint_declared`, `references_declared`, `scripts_declared`, `scripts_auto_execute: false`.                                                                                                                                                                                 |
| **Knowledge**           | `mode`, declared document/corpus/index/embedding counts and identity/hash metadata, plus `provider_readiness: "not_evaluated"`.                                                                                                                                                  |
| **Memory Blueprint**    | Declared space/type/operation/trigger counts, `build_metadata_present`, `contract_index_present`, `backend_execution: "not_evaluated"`.                                                                                                                                          |
| **Instruction Profile** | Identity/objective/constraint/compatibility declarations; `constraints_enforced: false`.                                                                                                                                                                                         |
| **Loop**                | Declared phase/transition/checkpoint counts; `graph_execution: "not_evaluated"`.                                                                                                                                                                                                 |
| **Template**            | Scaffold/stack/entrypoint/execution-surface declarations; `scaffold_execution: "not_evaluated"`.                                                                                                                                                                                 |

:::details[Complete kind-extension field names]

The common fields are `kind`, `status` and `execution_evaluated`. `status` is `declared`, except Instruction Profiles use `advisory`. A missing declared collection can yield null rather than a fabricated zero.

- **Tool:** `runtime_type`, `runtime_version`, `compatibility_declared`, `python_resolution_present`, `runtime_provisioned`, `python_resolution_status`, `python_resolution_digest`; `python_requirements_count` and `python_packages_count` are present for a validated resolution.
- **Agent Package:** `loop_declared`, `runner_support`, `local_readiness`.
- **Skill:** `entrypoint_declared`, `references_declared`, `scripts_declared`, `scripts_auto_execute`.
- **Knowledge:** `mode`, `documents_declared`, `corpus_declared`, `indexes_declared`, `context_content_hash`, `corpus_content_hash`, `vectors_hash`, `declared_content_hashes`, `embedding_declared`, `embedding_dimensions`, `provider_readiness`.
- **Memory Blueprint:** `spaces_declared`, `record_types_declared`, `operations_declared`, `triggers_declared`, `build_metadata_present`, `contract_index_present`, `backend_execution`.
- **Instruction Profile:** `identity_declared`, `objectives_declared`, `constraints_declared`, `compatibility_declared`, `constraints_enforced`.
- **Loop:** `phases_declared`, `transitions_declared`, `checkpoints_declared`, `graph_execution`.
- **Template:** `scaffold_declared`, `stack_declared`, `stack`, `execution_surfaces`, `entrypoint_declared`, `execution_surfaces_declared`, `scaffold_execution`.

:::

A passed Python resolution status means its recorded metadata is internally consistent, not that wheels were installed or assessed for vulnerabilities. Arbitrary authored `health` fields are not merged into this response.

## Inspect Health & Security on the website

The selected package's **Health & Security** tab presents supported evidence with the same observer/source boundaries. It retains per-scope findings, full expected artifact digests and scan coverage. Missing evidence does not become a pass; it does not borrow another version's result.

For independent consumer checks on installable Agent Packages and Components, use [strict installation](/docs/v0.2/reference/cli/install#verification-private-access-and-output). Templates use `agentpm new`, which has no `--require-signature`/`--require-attestation` flags; the website states that limitation rather than offering an unsupported command. The existing Security endpoint exposes its established detailed proof/scan/license records; Health omits raw signed statements, publisher account IDs and internal storage paths.

### Supported evidence versus unavailable evidence

API placeholder signals remain compatible, but the website does not show permanent vulnerability/SBOM or formal-deprecation checklist rows without a report writer. Overview declarations, build presence and inventory counts are not execution evidence. The Registry does not run Harness preflight or certify provider readiness, scheduling, behavior or successful scaffolding.
