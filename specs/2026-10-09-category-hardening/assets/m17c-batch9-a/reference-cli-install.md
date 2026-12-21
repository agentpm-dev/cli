# agentpm install

Resolve and install Agent Packages and reusable Components in a workspace.

## Synopsis

```text
agentpm install [OPTIONS] [SPEC]
```

## Arguments

| Argument | Required | Description                                                                                         |
| -------- | -------- | --------------------------------------------------------------------------------------------------- |
| `SPEC`   | No       | Optional Agent Package or Component reference: exact version, supported range or default selection. |

## Options

| Option                  | Value    | Default              | Description                                                                                                 |
| ----------------------- | -------- | -------------------- | ----------------------------------------------------------------------------------------------------------- |
| `--manifest`            | MANIFEST | `agent.json`         | Path to the consumer manifest (agent.json)                                                                  |
| `--frozen`              | Flag     | Off                  | Replay the portable lock without changing it; never substitute a locked version                             |
| `--refresh`             | Flag     | Off                  | Refresh AgentPM packages and repair local runtimes; Python dependencies replay the recorded resolution      |
| `--update-range`        | Flag     | Off                  | For supported direct Component installs, update a conflicting authored range; not valid as a frozen update. |
| `--quiet`               | Flag     | Off                  | Reduce output                                                                                               |
| `--require-attestation` | Flag     | Off                  | Require a cryptographically verified Registry attestation for every package                                 |
| `--require-signature`   | Flag     | Off                  | Require at least one valid trusted author signature for every package                                       |
| `--machine`             | Flag     | Off                  | Emit a structured JSON result; never prompt for compatibility recovery                                      |
| `--token`               | PAT      | Resolved credentials | Personal Access Token for headless auth (overrides env/file)                                                |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

## Examples

```bash
agentpm install @zack/devwork-copilot@0.1.11
agentpm install
agentpm install --frozen
agentpm install --frozen --refresh
```

The first is a direct published-package install. The remaining commands assume a local manifest or a previously generated workspace; frozen operations require its committed `agent.lock`. With no local manifest/workspace root, repeat the direct package spec when replaying its lock. See [Install and update](/docs/v0.2/workflows/install-and-update) for the complete task flow.

## Installation modes

| Mode                 | Behavior                                                                                                                 |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Direct `SPEC`        | Resolve that Agent Package/Component and its graph; adding a Component can update a compatible local manifest collection |
| No `SPEC`            | Resolve local Agent Package/Skill requirements, or all roots described by workspace topology                             |
| `--frozen`           | Replay every locked version and integrity without changing the lock or authored requests                                 |
| `--refresh`          | Re-fetch packages/repair local environments; ordinary resolution can select new eligible package versions                |
| `--frozen --refresh` | Re-fetch the locked versions and repair local preparation without re-resolution                                          |

Templates use [agentpm new](/docs/v0.2/reference/cli/new), not install. A generated workspace rejects a direct package argument; edit its manifests/topology and run a manifest-driven install. `--update-range` applies to supported direct Component changes that conflict with the local declaration, not to an arbitrary graph rewrite or a frozen replay.

Installation records exact selections and prepares Tool runtimes. It does not start an Agent or establish Harness readiness. Skill-inherited Tools and all first-class Component dependencies are included; kind mismatches fail before downloading or committing a new lock.

## agent.lock

The portable lock records logical selections, not local paths or authorization. Commit it with authored manifests. Edit the manifests/topology to change dependencies, then regenerate the lock through AgentPM.

| Field                                                                | Type / meaning                                                                                    |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `lockfile_version`                                                   | Integer format version; current APDS/Python metadata uses `4`                                     |
| `generated`                                                          | UTC generation timestamp                                                                          |
| `packages`                                                           | Map keyed by `kind:@namespace/name@version`; exact resolved package records                       |
| `roots`                                                              | Local manifest and Registry Agent Package root topology                                           |
| `packages.*.kind`, `name`, `version`                                 | Selected kind, package identity and exact semantic version                                        |
| `packages.*.integrity`                                               | Logical package integrity: historical archive SHA-256 or canonical multi-artifact release digest  |
| `standard`, `standard_origin`                                        | Effective APDS identity and `declared`/`legacy_inferred` origin on packages and represented roots |
| `python_resolution`                                                  | Recorded Python distributions/targets where applicable                                            |
| `roots.*.tools`, `skills`, `knowledge`, `memory`, `profiles`, `loop` | References into the selected package map; Loop is singular                                        |
| `roots.*.python_input_fingerprint`                                   | Local Tool input identity used to detect stale recorded Python resolution                         |

Example v4 lock for a local Agent Package with an Instruction Profile dependency:

```json
{
  "generated": "2026-12-20T00:28:11.235336Z",
  "lockfile_version": 4,
  "packages": {
    "profile:@zack/devwork-maintainer-style@0.1.1": {
      "integrity": "7446f3adc3ec54301e2624982c4f3df725b07d847844faeba02cf816ce23a031",
      "kind": "profile",
      "name": "@zack/devwork-maintainer-style",
      "standard": {
        "id": "agentpm",
        "version": "1.0.0"
      },
      "standard_origin": "declared",
      "version": "0.1.1"
    }
  },
  "roots": {
    "local:agent": {
      "name": "my-agent",
      "profiles": ["profile:@zack/devwork-maintainer-style@0.1.1"],
      "standard": {
        "id": "agentpm",
        "version": "1.0.0"
      },
      "standard_origin": "declared",
      "tools": [],
      "version": "0.1.0"
    }
  }
}
```

The root's `profiles` entry refers to the matching key in `packages`, which records that dependency's selected version and integrity.

APDS metadata records declaration origin; it is not a conformance or readiness certificate. A release's selected target archive, runtime location and prepared-environment receipt stay in machine-local state, outside the portable logical package identity.

### Compatibility and frozen validation

Historical lock versions remain readable within their representable graph. New APDS/Python fields require v4; an older CLI must fail rather than discard them. Future versions and unknown structural fields are rejected without rewriting the lock. Ordinary installs can migrate supported older reserved Skill/Knowledge/Memory entries to their first-class root collections; frozen replay does not silently upgrade an incompatible lock.

Frozen install checks the authored requirements and complete locked graph before Registry access. Missing locks, stale local Python inputs, changed requests or unavailable locked releases fail; no fallback release is selected. Every restored private dependency still requires current authorization. A lockfile is not a private-access capability.

## Local files and Python preparation

| Location                                                                      | Contents                                            |
| ----------------------------------------------------------------------------- | --------------------------------------------------- |
| `.agentpm/tools/`                                                             | Prepared Tool releases under namespace/name/version |
| `.agentpm/agents/`, `skills/`, `knowledge/`, `memory/`, `profiles/`, `loops/` | Installed definition/content packages by kind       |
| `.agentpm/cache/`                                                             | Cached downloaded artifacts                         |
| `agent.lock`                                                                  | Portable package graph and Python resolution        |

Target-aware Python releases select an eligible payload for the host, validate inventory/archive identity, replay recorded dependency distributions and provision an isolated managed environment. `--refresh` repairs that environment; it does not request new Python dependency versions. Prepare changed local Python inputs using [publish dry-run](/docs/v0.2/reference/cli/publish). Missing usable target/distribution or an altered wheel digest fails explicitly.

Artifact downloads are streaming and bounded by connect/no-progress timeouts. Frozen planning and strict trust checks happen before committing installed state. Detailed targets, resolver bootstrap, network/preprovisioning and local receipts are covered in [Python dependencies](/docs/v0.2/reference/python-dependencies).

## Verification, private access and output

`--require-signature` requires a valid trusted author signature for every selected package. `--require-attestation` requires locally verified Registry attestation from a root-authenticated key set, including historical packages; an absent proof fails when required. See [Package Health](/docs/v0.2/security/package-health) and [Release integrity](/docs/v0.2/reference/release-integrity) for observer/scope and proof contracts.

Public installation requires no account. Private installation requires a valid resolved token, namespace access and an applicable entitlement. Token precedence is flag, environment, then saved login.

Human progress and diagnostics go to stderr. `--machine` emits one stdout JSON envelope with `schema_version: 1` and `status: "success"`, or `status: "error"` with `error.category`, `error.message` and available `error.details`. Machine mode never prompts for compatibility recovery.

## Errors and exit status

| Exit status | Meaning                                                                                                                       |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 0           | Complete installation.                                                                                                        |
| 1           | Resolution/authorization/verification failure, stale frozen input, unsupported compatibility, runtime or preparation failure. |
| 2           | Invalid parser usage.                                                                                                         |

Registry errors identify the install operation/server; available details remain in machine output.

## Related reference

- [Package discovery](/docs/v0.2/reference/sdk/discovery)
- [Python dependencies](/docs/v0.2/reference/python-dependencies)
- [Release integrity](/docs/v0.2/reference/release-integrity)
