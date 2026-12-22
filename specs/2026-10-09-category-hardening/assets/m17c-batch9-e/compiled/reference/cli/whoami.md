# agentpm whoami

Display the current authenticated AgentPM account and token scopes.

## Synopsis

```text
agentpm whoami [OPTIONS]
```

## Options

| Option    | Value | Default              | Description                                                                                              |
| --------- | ----- | -------------------- | -------------------------------------------------------------------------------------------------------- |
| `--token` | PAT   | Resolved credentials | Personal Access Token for headless authentication; explicit flag overrides environment and cached token. |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

## Examples

```bash
agentpm whoami
```

This checks the identity associated with the resolved token; if none is available, it reports that authentication has not been configured.

## Behavior and output

Credential resolution order: explicit `--token` flag, `AGENTPM_TOKEN` environment variable, then cached token from `agentpm login`. With a token, the command requests identity from the configured Registry and prints the email address and scopes. With no resolved token, it prints a not-authenticated message without requesting an identity.

Illustrative successful output (account and scopes vary):

```text
✅  Logged in as you@example.com (["packages:publish"])
```

Output when no token is available:

```text
Not authenticated. Set AGENTPM_TOKEN or pass --token, or run `agentpm login --paste`.
```

## Errors and exit status

| Exit status | Meaning                                                                         |
| ----------- | ------------------------------------------------------------------------------- |
| 0           | Identity retrieved, or no resolved token (informational result).                |
| 1           | Runtime error, including rejected credentials or unsuccessful Registry request. |
| 2           | Invalid command usage.                                                          |

An exit status of zero alone is not evidence that authentication is configured. Check the output. Registry connection failures identify the server and operation; see [Login](/docs/v0.2/reference/cli/login) for shared authentication and connection behavior.

## Related reference

- [Personal Access Tokens](/docs/v0.2/security/pats)
- [agentpm login](/docs/v0.2/reference/cli/login)
- [Environment variables](/docs/v0.2/reference/environment)
