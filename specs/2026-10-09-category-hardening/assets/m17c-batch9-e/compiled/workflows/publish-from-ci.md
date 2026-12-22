# Publish from CI

Once a package is ready to distribute, you may want releases to happen through **continuous integration (CI)** rather than from one developer's laptop. A CI service checks out a selected source revision, runs repeatable checks, prepares build artifacts and publishes them using explicitly authorized credentials.

If this is your first package, begin with [Publish your first package](/docs/v0.2/workflows/publish). This guide explains the automation pattern and links to complete maintained workflows, including a multi-platform native example.

## The release pipeline

A typical pipeline has five steps:

1. **Identify the release:** a package-specific tag/version refers to committed source and a matching `agent.json`.
2. **Build and check:** each needed runner validates source and prepares its package archive plus a `package-build.json` descriptor using `agentpm package --machine`. A native-target build should run on that actual OS/architecture, not merely label an artifact as though it were cross-compiled.
3. **Fan in:** collect the complete set of required build bundles; all required jobs must succeed before publishing.
4. **Publish once:** one authorized job invokes `agentpm publish --build …` using the saved descriptors, and optionally checks required build targets.
5. **Verify from a consumer:** install the exact published version with the intended integrity/signature requirements and perform the appropriate non-destructive test.

The build jobs contribute artifacts to one package version; one job publishes after the required builds pass. Publishing an Agent Package does not republish its Component dependencies.

## When do you need multiple builders?

A pure-source Python Tool can sometimes ship as a portable `any` artifact, even if its separately resolved dependencies need platform-specific wheels. A Tool bundling native binaries can require real platform-specific archives; the supported consumer chooses the appropriate target.

Don't confuse one *logical package version* with the number of target archives attached to it. A release can represent one identity/version with multiple suitable payloads. See [Release integrity](/docs/v0.2/reference/release-integrity) for target selection and the [Package reference](/docs/v0.2/reference/cli/package) for build options.

A package with one archive can use a single build job followed by the publish job.

## Credentials and signing

Publishing is an authenticated, authorized Registry operation. A CI publisher generally needs:

- An AgentPM **personal access token (PAT)** with `packages:publish`, stored as `AGENTPM_TOKEN`. Its account must be allowed to publish into the selected namespace.
- For signed publication, an encrypted AgentPM author key file and its passphrase (`AGENTPM_KEY_PASSPHRASE`). Register the corresponding public key as a trusted signer in the destination namespace; publish with `--sign --key-file` using the encrypted file.

Store publishing credentials in the protected final publish job. Run untrusted pull-request builds without those secrets, and keep credentials out of workflow files and logs.

**AgentPM does not currently offer OIDC/keyless publication.** The PAT authorizes publishing; the author key signs the package. See [Signing](/docs/v0.2/security/signing), [PATs](/docs/v0.2/security/pats) and the CLI's [Publish reference](/docs/v0.2/reference/cli/publish).

## Use the maintained GitHub Actions workflows

The [AgentPM examples publication directory](https://github.com/agentpm-dev/agentpm-examples/tree/main/publishing) includes real maintained publication guidance and examples for a Python Tool and an Agent Package.

The [native-target GitHub Actions workflow](https://github.com/agentpm-dev/agentpm-examples/blob/main/.github/workflows/publish-native-example.yml) demonstrates a four-runner build and a separate fan-in publishing job, including package-specific version gating, CLI verification, descriptor/archive transfer and post-publication checks.

Start with the complete workflow and its [setup instructions](https://github.com/agentpm-dev/agentpm-examples/blob/main/publishing/README.md). Keep each archive beside its descriptor when transferring bundles between jobs. The final command repeats `--build` for each descriptor and `--expect-build-target` for each required build host, so an incomplete set fails before upload.

For a portable payload or an Agent Package, simplify the build matrix to the actual requirements rather than copying all targets without reason.

## Release safety checks

Before enabling publication, confirm:

- The manifest version and package-specific release tag agree.
- All required build outputs and descriptors are present and their paths, targets, digests and manifest identities match; never modify a descriptor to bypass validation.
- The publishing job waits for successful build jobs. Do not use unconditional `always()` fan-in logic that publishes after missing or failed builders.
- The publish job's token/namespace and encrypted signing material are authorized.
- The post-publication consumer installs **the actual selected version**. Failure after finalization does not erase that immutable release; diagnose and publish a new version where necessary.


## Next

For source-level build flags, consult [Package](/docs/v0.2/reference/cli/package) and [Publish](/docs/v0.2/reference/cli/publish). For consumer checks, see [Install and update](/docs/v0.2/workflows/install-and-update). If you need to fix a released package, follow [Publish a new version](/docs/v0.2/workflows/publish-new-version).
