# Personal Access Tokens

A Personal Access Token (PAT) is a credential that lets the AgentPM CLI authenticate to the Registry as your account. Use a PAT for private package installs, authorized publishing, and local or automated workflows without an interactive browser.

A PAT is not a model-provider API key, password or package-signing key. Treat it as a secret.

## Create a token

Sign in and open the **Personal access tokens** section in [your profile](/profile#tokens). Choose **Create token** and give it a name that identifies its purpose. The current profile form offers the `packages:publish` scope, selected by default.

Copy the token when it is revealed; you cannot retrieve its secret later. Keep it in a password manager or your automation platform's secret store.

## Current publish scope

The `packages:publish` scope authorizes publication of supported Agent Packages, reusable Components and Templates, subject to namespace role and entitlement checks. Legacy `tools:publish` tokens remain accepted for Tool publication only. A PAT used for installation need not have the publication scope.

A scope does not grant membership of a namespace or provide paid private access. Read [Namespaces and access](/docs/v0.2/security/namespaces).

## Using a PAT with the CLI

For commands such as `install`, `publish` and `whoami`, the CLI uses the first available PAT from:

1. The explicit `--token` flag, where supported.
2. The `AGENTPM_TOKEN` environment variable.
3. Credentials saved by `agentpm login`.

An environment token therefore overrides a saved login. Use `agentpm whoami` to confirm which account your current credentials identify.

For interactive developer authentication, start the browser-based device flow:

```bash
agentpm login
agentpm whoami
```

To use an existing PAT locally, paste it when prompted:

```bash
agentpm login --paste
agentpm whoami
```

The CLI saves its token in a local credential file during normal login. Keep that file private. See the [Login reference](/docs/v0.2/reference/cli/login) for options such as requesting the publication scope or avoiding credential persistence. The CLI uses a PAT rather than the browser's sign-in session.

### Environment variable

For CI or a script, configure `AGENTPM_TOKEN` as an environment secret in your execution environment. For example, once the secret has been injected:

```bash
agentpm whoami
```

Then run your intended private installation or authorized publish command. See [Publish from CI](/docs/v0.2/workflows/publish-from-ci).

### Per command

Commands that support `--token` can be given an explicit token. Prefer environment injection for automation instead of passing secrets in command arguments, which may be visible to other local processes.

## Rotate or revoke a token

From your profile, revoke the old token when it is no longer needed. For planned rotation, create a replacement, update the secret store and verify the replacement before revocation. If you suspect exposure, revoke the compromised token promptly and check relevant account or publication activity.

Revocation prevents future authentication with that token. It does not remove downloaded packages or invalidate package signatures. Signing-key revocation is separate; see [Signing and verification](/docs/v0.2/security/signing).

## Best practices

- Use distinct, clearly named credentials for workflows and minimize their permissions.
- Never commit secrets into source, package definitions, lockfiles or examples; avoid logging them or putting literal tokens into shell history.
- Verify your intended identity with `agentpm whoami`.
- Revoke unused tokens and rotate credentials if exposed.

See [Login reference](/docs/v0.2/reference/cli/login) for exact options and authentication behavior.
