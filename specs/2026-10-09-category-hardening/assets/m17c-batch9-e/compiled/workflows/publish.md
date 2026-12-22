# Publish your first package

Publishing makes a **versioned artifact** available through the AgentPM Registry so other developers can discover and reuse it. You can publish an **Agent Package**, any of its six independently reusable **Components**, or a project **Template**.

This is the **shared publishing workflow** for all eight artifact kinds. You don't need to learn a different publishing command for every kind. If you're still creating the definition itself, start with [Build an Agent Package](/docs/v0.2/start/build-an-agent-package), [Author a Tool](/docs/v0.2/components/tools/author) or [Author a Template](/docs/v0.2/templates/author).

Publishing is optional: you can validate and use local artifacts without distributing them.

## Before publishing: understand namespaces and versions

A **namespace** is the named publisher identity that owns package releases in the Registry. A package you publish is identified by a qualified name such as `@your-handle/my-package` and a semantic version such as `0.1.0`.

Publishing a public package requires an AgentPM account, CLI authentication and permission to publish into the namespace. **Installing public packages does not require logging in.**

The steps below use a public namespace. For private distribution and trial details, see [Private packages](/docs/v0.2/workflows/private-packages).

1. [Sign in to AgentPM](/signIn), then open [Profile → Namespaces](/profile#namespaces). Use an existing namespace you can publish to, or choose **Create namespace**, enter a handle and choose **Public** for public distribution.
2. Authenticate the CLI. In a terminal, use [`agentpm login`](/docs/v0.2/reference/cli/login) and complete the supported device flow, or supply an appropriately scoped personal access token (PAT).
3. Check which account the CLI is using:

```bash
agentpm whoami
```

## 1. Validate your package before uploading

Run these checks from the package source directory:

```bash
agentpm lint --strict
agentpm publish --dry-run --namespace your-handle
```

The first checks the authored definition. The second prepares the publication payload and catches additional packaging/preflight problems **without uploading it**.

The dry-run prints the archive path under `target/agentpm/`. Inspect that archive to confirm it contains the files you intend to publish. It does not upload or execute the package.

Include the files required by your package kind. The [Component authoring guides](/docs/v0.2/concepts/choose-a-component) and [Template authoring guide](/docs/v0.2/templates/author) explain those inputs.

For a Python Tool with third-party dependencies, a dry-run also prepares missing or stale dependency resolution in `agent.lock`. To explicitly refresh that resolution, run:

```bash
agentpm publish --dry-run --refresh-python --namespace your-handle
```

Review and commit the updated `agent.lock` before publishing the Python Tool.

## Different ways to prepare or publish

**From an authored package to a published version**

Validate the definition, inspect the prepared archive, then publish into your namespace.

- Diagram element: Validate
agentpm lint checks the authored definition.
- Diagram element: Prepare
agentpm publish --dry-run creates a local archive without uploading.
- Diagram element: Publish
agentpm publish uploads the package version to the Registry.
- agentpm package saves an archive and build descriptor for a later agentpm publish --build invocation, commonly in CI workflows with separate build and publish jobs.
- The Registry validates the uploaded artifact and checks authorization before making the version available.

| Command | Purpose | Uploads a release? |
|---|---|---|
| `agentpm lint` | Validate the authored definition | No |
| `agentpm package` | Produce a saved artifact archive and build descriptor | No |
| `agentpm publish --dry-run` | Validate and prepare the publisher's build locally | No |
| `agentpm publish` | Prepare source and publish an authorized release | **Yes** |
| `agentpm publish --build <descriptor>` | Publish one or more previously prepared build descriptors | **Yes** |

For a first publication, follow **lint → dry-run → publish**. `agentpm package` instead writes a reusable archive and `package-build.json` under `target/agentpm/build/`, ready for a later `agentpm publish --build` command. See [Publish from CI](/docs/v0.2/workflows/publish-from-ci) for that workflow.

## 2. Publish the selected version

Once your namespace and package are ready, publish from your source directory:

```bash
agentpm publish --namespace your-handle
```

Replace `your-handle` with your namespace handle. This command uploads the package version to the Registry.

`--namespace` is required for Python Tools. For other kinds, you can omit it when your account can publish to exactly one namespace; otherwise, specify the destination explicitly.

Depending on the destination namespace's signing policy, publishing may require a registered author-signing key. You can also elect to sign a release where supported. See [Author signing](/docs/v0.2/security/signing) for key setup and the [Publish CLI reference](/docs/v0.2/reference/cli/publish) for signing options.

The Registry performs its own validation and authorization checks; a local lint or dry-run isn't a promise that the Registry will accept the upload.

## 3. Inspect the published result

After an actual successful publication, open the Registry URL for the **exact selected version**. Check:

- The publisher, kind, package name and semantic version are correct.
- The description, README, files and declared dependencies match the artifact you intended to distribute.
- The selected release's Health & Security page attributes any available verification, signatures, scanning and provenance accurately; missing or pending checks are not successes.
- A fresh consumer can install the exact version and test the documented workflow with its required runtime/environment.

## 4. Publish changes as a new version

The Registry rejects attempts to replace an existing published version. To fix a defect, update your source and publish **a new version**. Consumers pinned to an earlier version in `agent.lock` keep it until they update.

Continue to [Publish a new version](/docs/v0.2/workflows/publish-new-version) for dependency changes, version choices, prereleases and recovery from a bad release.

## What comes next?

If you want an automated pipeline, use [Publish from CI](/docs/v0.2/workflows/publish-from-ci). If you want other developers to discover an Agent Package, see [Share an Agent Package](/docs/v0.2/workflows/share-an-agent-package). For precise flags, exit behavior and kind-specific packaging rules, use the [Publish CLI reference](/docs/v0.2/reference/cli/publish).
