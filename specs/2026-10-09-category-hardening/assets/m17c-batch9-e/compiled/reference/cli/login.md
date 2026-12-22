# agentpm login

Authenticate with a Personal Access Token or browser-assisted device flow.

## Synopsis

```text
agentpm login [OPTIONS] [TOKEN_OPT]
```

## Arguments

| Argument    | Required | Description                                                                                                           |
| ----------- | -------- | --------------------------------------------------------------------------------------------------------------------- |
| `TOKEN_OPT` | No       | Optional PAT input; `-` reads stdin. Prefer stdin or a secret environment over putting a credential in shell history. |

## Options

| Option       | Value                      | Default | Description                                                                         |
| ------------ | -------------------------- | ------- | ----------------------------------------------------------------------------------- |
| `--paste`    | Flag                       | Off     | Prompt to paste a PAT. The interactive default without this flag uses device login. |
| `--stdin`    | Flag                       | Off     | Read a PAT from stdin (single line, trimmed). Default if not a TTY                  |
| `--no-write` | Flag                       | Off     | Validate the token but do not write credentials to disk                             |
| `--device`   | Flag                       | Off     | Force browser-assisted device flow                                                  |
| `--no-open`  | Flag                       | Off     | Do not auto-open the browser in device flow                                         |
| `--timeout`  | Seconds (unsigned integer) | `600`   | Override device-flow timeout (seconds)                                              |
| `--interval` | Seconds (unsigned integer) | `0`     | Optional starting poll interval (seconds). If 0, use server-provided                |
| `--scope`    | SCOPE                      | None    | Optional scopes to request (repeat flag)                                            |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

## Examples

```bash
agentpm login --device
agentpm login --paste
agentpm login --stdin --no-write
```

For the last command, supply a PAT through stdin from your secret manager. `--no-write` validates it without saving credentials. [Personal Access Tokens](/docs/v0.2/security/pats) explains creation, scopes and rotation.

## Behavior and output

| Input                                                           | Selected behavior                                                                         |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Positional token                                                | Validate that token; positional `-` reads stdin                                           |
| `--stdin`, or noninteractive stdin without `--paste`/`--device` | Read stdin to EOF and trim surrounding whitespace                                         |
| `--paste`                                                       | Prompt for a hidden PAT, with a visible-input fallback when terminal input is unavailable |
| Interactive default, or `--device` without another token input  | Request a device code, display the approval URL/code and poll                             |

Device login can open a browser unless `--no-open` is set. `--scope` requests scopes for a new device-flow token; it does not change the permissions of a pasted token. A zero starting interval uses the server's interval; later server suggestions are bounded. The command can fall back to paste mode if the server does not implement device login.

A validated token prints the account/scopes and, unless `--no-write` is set, saves the local credential file. Other commands resolve explicit token flags before `AGENTPM_TOKEN`, then the saved token. Login itself reads the selected input rather than implicitly validating a saved token.

## Errors and exit status

| Exit status | Meaning                                                                                                 |
| ----------- | ------------------------------------------------------------------------------------------------------- |
| 0           | Token validated, optionally saved; device denial, expiry and timeout also return 0 without a new token. |
| 1           | Failed token validation, unreadable input, unsuccessful request or credential write.                    |
| 2           | Invalid command usage.                                                                                  |

In the current CLI, device denial, expiry or timeout can return zero without saving a new token. For automation, verify effective identity with [whoami](/docs/v0.2/reference/cli/whoami); process exit alone is not proof of successful device login.

## Related reference

- [Personal Access Tokens](/docs/v0.2/security/pats)
- [agentpm whoami](/docs/v0.2/reference/cli/whoami)
- [Environment variables](/docs/v0.2/reference/environment)
