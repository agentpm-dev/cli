# Publish a new version

You've already published an Agent Package, Component or Template. Now you need to fix a bug, change its behavior, update dependencies or add a capability.

The Registry rejects attempts to replace an existing published version. Changes are published as **a new immutable version**, so existing consumers can keep their known dependency graph.

If this is your first release, start with [Publish your first package](/docs/v0.2/workflows/publish).

## 1. Decide what changed

Before changing the version, identify the kind of change:

- **Fix:** Correct source, documentation or behavior without intending to break existing consumers.
- **Feature:** Add functionality or new optional behavior while preserving expected interfaces.
- **Breaking change:** Remove or change a contract that existing consumers rely on, such as Tool inputs/outputs, binding expectations, or supported workflow behavior.

Use semantic versioning appropriately for your package's current maturity and compatibility promise. As a simple illustrative progression: `0.1.0` could have a follow-up `0.1.1` fix, while a more substantial compatibility change may warrant a different version increment. Don't infer compatibility from version numbers alone.

A newly published dependency version also deserves review. Updating a Tool dependency, Knowledge corpus or Loop in an Agent Package can change observable behavior even if your own source code looks unchanged.

## 2. Update the authored source and references

Work from the source of the existing artifact, not the extracted immutable package in a consumer's `.agentpm/` directory. Update `agent.json` with the intended new `version` and any changed dependency requirements, then update referenced source files, tests, schema, README and examples.

For a composed Agent Package, check any Tool or Skill version changes, bindings, and the selected Loop. For a Template, check generation variables and what `agentpm new` will produce in **newly generated projects**; an updated Template does not silently rewrite past projects.

For Python Tools with dependencies, prepare and review the supported Python resolution and lock as required. For Knowledge/Memory packages, regenerate versioned build artifacts where the authored content or schemas require it.

## 3. Validate the successor before publication

```bash
agentpm lint --strict
agentpm publish --dry-run --namespace your-handle
```

Test the actual artifact's operation in the appropriate environment, not only its schema. Where relevant, test installation of the successor in a **fresh consumer workspace** and compare important outputs against the previous release.

For deterministic or critical dependencies, record selected exact versions and review their provenance rather than relying on a moving "latest" during verification.

## 4. Publish the new version

When you're ready and authorized:

```bash
agentpm publish --namespace your-handle
```

This uploads the new version. The Registry rejects attempts to overwrite an existing published version.

Open the exact new release in the Registry, inspect its metadata and selected artifact contents, and verify an authorized consumer can install it.

## 5. What happens to older releases?

Older published versions remain separately addressable unless made unavailable through supported administrative actions. A consumer locked to an exact older version does not automatically move to the new release.

| Consumer's request | Effect of publishing a successor |
|---|---|
| **Exact version** (for example `@namespace/name@0.1.0`) | Keeps asking for that exact version |
| **Compatible range** | A new normal resolution may select the successor if it satisfies the range |
| **Frozen lockfile** | Replays previously recorded versions; never silently substitutes a new release |
| **Default latest-stable selection** | May select the highest eligible non-yanked stable release, subject to current selection rules |

A prerelease (such as `1.1.0-rc.1`) does not simply replace a stable default. A **yanked** version is excluded from new installation selection under the supported rules; withdrawal is different from deleting bytes already installed or erasing copies held by external consumers.

If a version is defective, publish a corrected **new** version. Existing consumers keep their recorded versions until they update. See the [Install reference](/docs/v0.2/reference/cli/install) for version-selection rules and [Release integrity](/docs/v0.2/reference/release-integrity) for artifact details.

## 6. Tell consumers what to change

Update the package README and changelog for the **new release**, and share an exact link when reproducibility matters. Let consumers know when their manifest constraints and lockfiles should be reviewed.

If a project wants to adopt the new release, it can change its dependency declaration and perform a normal install; a frozen install is for repeating its current recorded graph, not upgrading it.

See [Install and update](/docs/v0.2/workflows/install-and-update) for consumer updates and [Share an Agent Package](/docs/v0.2/workflows/share-an-agent-package) for latest-stable versus exact-version links. For advanced publishing, see [Publish from CI](/docs/v0.2/workflows/publish-from-ci).
