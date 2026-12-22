# Changelog

## 0.1.49 — Unreleased

- Record the selected Agent Package identity in Run reports instead of the
  internal engine placeholder.
- Prepare Python Tool environments while generating a project with `agentpm new`,
  so a successful scaffold can run its installed Tools without a second install.
- Refresh CLI documentation, contribution and support entry points, and include
  the license in release archives. Published package and APDS contracts remain
  unchanged.

## 0.1.48 — 2026-12-11

- Refresh top-level and lifecycle command help around Agent Packages, reusable
  Components and Templates, with practical starting commands and explicit
  definition, installation and execution boundaries.
- Clarify Harness machine/headless interfaces, validation-scope help and the
  distinction between saved package builds and publication dry runs. Show
  kind-dependent scaffold defaults without misleading static default labels.
- Known issue: `agentpm new` can leave generated Python Tool environments
  unprepared. Run `agentpm install` in the generated project before invoking
  those Tools. The pending 0.1.49 update prepares them during generation.

## 0.1.47 — 2026-11-21

- Build Harness runtime capabilities only from the selected Agent's checked,
  exact locked graph, including Skill-inherited Tools and Memory operations.
  Other workspace Agents' Component versions cannot enter runtime snapshots.
  Report ambiguous active identities as a Runner limitation before execution.
- Recognize extensionless Windows interpreter commands such as `node` when
  `node.exe` is installed on PATH, so Harness preflight does not hide an
  otherwise available Tool.

- Advertise Harness support for APDS `agentpm / 1.0.0` through CLI/TUI and
  machine initialization/preflight. Check selected Agent/Component definitions,
  locked relationships and standard provenance before execution. Keep APDS
  definition status, Harness support and local runtime readiness distinct;
  historical interpretation remains explicitly inferred and unverified.
- Surface structural and resolved APDS findings on legacy definitions as
  warnings, exempting only the missing standard declaration. Keep historical
  interpretation unverified without hiding other defects or rewriting sources.
- Report a valid Agent Package without a Loop as not runnable by Harness.
  Noninteractive preflight now rejects missing model/provider configuration or
  required provider credentials; interactive TUI model selection remains
  available. Failed machine preflight stays inspectable through the existing
  protocol while blocking `start_run`. Optional backend limitations retain
  capability suppression rather than becoming APDS violations.
- Restore the complete locked package set with `install --frozen`, including
  direct Agent Packages, Skills and transitive Components. Check authored
  version constraints, exact kinds and integrity before replacing installations;
  missing pins never fall back to newer Registry versions. Frozen installs
  preserve manifest and lock bytes and still require a Registry session.
- Handle dependency-free local Agent Packages and workspaces without an empty
  resolve request; directly requested dependency-free Agent Packages still
  install their own artifact.
- Preserve effective APDS `standard` and `standard_origin` through Registry
  resolution, installation and portable v4 locks, including represented local
  roots and ordinary regeneration. Historical inference remains
  `legacy_inferred`; authored declarations remain `declared`. Neither certifies
  conformance or Runner readiness.
- Reconcile embedded kind/name/version and standard against the selected
  release/plan before replacing installed packages. Reject unsupported or
  conflicting declarations with remediation, and recheck cached manifests.
  Logical release digests and local artifact/target selection retain their
  existing meaning.
- Existing v2/v3/v4 locks remain readable; APDS metadata requires v4. Upgrade
  all CLI installations to 0.1.47 before sharing regenerated locks, including
  locks for legacy packages. Older strict readers may report `unknown field`;
  do not remove provenance to bypass that error. SDK 0.1.17 accepts the added
  fields and does not require a new release for lock loading. Normal legacy
  installs use the same command without an extra flag.

## 0.1.46 — 2026-11-19

- Include declared README and license files in Agent Package, Template and
  Tool archives, even when those files are not selected as source.
  Registry page metadata alone does not satisfy APDS packaged-content checks.
- Fail those packaging flows on missing or unsafe declared display files while
  preserving a previously built archive. Avoid duplicate archive members when
  a README/license is already part of a Template scaffold or Tool file list.
- Reject declared Python Tool README/license files that are missing, unsafe,
  invalid UTF-8, or exceed the existing 512 KiB README / 128 KiB license limits.
  Optional README discovery remains available when no path is declared.

### Updating affected packages

Rebuild with CLI 0.1.46 before publishing. An older package page can display a
README supplied separately while its downloadable archive omits the declared
file. The updated CLI fixes future archives; already-published immutable
archives are unchanged. Publish a corrected package version and update any
Component references needed by a newly published Agent Package. Historical
releases remain installable.

Explicit Python Tool README/license files must fit the existing CLI text limits
and be readable UTF-8. Packaging now reports an error instead of silently
omitting those required files. A failed build preserves the previous archive
and saved package-build descriptor. Optional README discovery stays optional.

If a failed publication still reserves a version for different archive bytes,
wait for that reservation to expire or publish the corrected source under a
fresh version. Do not replace the bytes bound to an existing reservation.

## 0.1.45 — 2026-11-18

- Bundle AgentPM APDS 1.0.0 with offline structural and semantic validation,
  stable rule IDs and versioned editor-schema links.
- Make `agentpm init` start with an Agent Package by default. All eight package
  kinds and generated Skill/root manifests declare their supported standard.
- Apply standalone APDS checks to ordinary lint and authoring/build/publication
  preflight. Explicit resolved and packaged scopes inspect supplied dependency
  graphs and package content; they do not establish Runner readiness.
- Add `agentpm lint --legacy` as a read-only compatibility preview for older
  undeclared sources. It neither changes files nor authorizes publication.
- Preserve historical installed artifacts while requiring an explicit supported
  standard and a nonblank description for newly authored publications.

### Updating an older local manifest

Add this declaration to your editable `agent.json`, provide a meaningful
description, and run `agentpm lint`:

```json
{ "standard": { "id": "agentpm", "version": "1.0.0" } }
```

Rebuild generated Knowledge/Memory content or saved package builds before
publishing. Empty or whitespace-only descriptions now fail validation. Custom
schema overrides cannot replace the bundled APDS contract for publication.
Previously published immutable versions do not need to be rewritten or re-signed.

CLI 0.1.36 remains the minimum version that reads and preserves the declaration;
0.1.45 introduces the authoring checks described here. Registry publication
enforcement is activated separately. SDK minimum versions and existing lockfile
formats are unchanged.

See [lint and migration guidance](https://www.agentpackagemanager.com/docs/v0.1/cli/lint#older-local-manifests)
and [publication requirements](https://www.agentpackagemanager.com/docs/v0.1/cli/publish).
