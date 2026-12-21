# CLI command reference

Use this index to find the syntax, options, outputs and behavior of an AgentPM CLI command.

## Set up AgentPM

| Page                                                    | Purpose                                             |
| ------------------------------------------------------- | --------------------------------------------------- |
| [Install the CLI](/docs/v0.2/reference/cli/install-cli) | Install, upgrade, uninstall and verify the CLI.     |
| [agentpm login](/docs/v0.2/reference/cli/login)         | Authenticate and manage locally cached credentials. |
| [agentpm whoami](/docs/v0.2/reference/cli/whoami)       | Check the authenticated identity and scopes.        |

## Create and manage packages

| Command                                             | Purpose                                                     |
| --------------------------------------------------- | ----------------------------------------------------------- |
| [agentpm init](/docs/v0.2/reference/cli/init)       | Create a package definition or scaffold.                    |
| [agentpm lint](/docs/v0.2/reference/cli/lint)       | Validate a definition against its declared standard.        |
| [agentpm install](/docs/v0.2/reference/cli/install) | Resolve and install Agent Packages and reusable Components. |
| [agentpm publish](/docs/v0.2/reference/cli/publish) | Validate and publish a package version.                     |
| [agentpm new](/docs/v0.2/reference/cli/new)         | Generate a workspace from a Template.                       |
| [agentpm package](/docs/v0.2/reference/cli/package) | Build an archive and portable build descriptor.             |

## Run and integrate

| Command                                             | Purpose                                            |
| --------------------------------------------------- | -------------------------------------------------- |
| [agentpm run](/docs/v0.2/reference/cli/run)         | Execute an installed Tool.                         |
| [agentpm harness](/docs/v0.2/reference/cli/harness) | Execute an Agent Package with the AgentPM Harness. |
| [agentpm serve](/docs/v0.2/reference/cli/serve)     | Expose installed Tools through MCP.                |
| [agentpm export](/docs/v0.2/reference/cli/export)   | Generate a Skill scaffold for an installed Tool.   |

## Build Component assets

| Command                                                 | Purpose                              |
| ------------------------------------------------------- | ------------------------------------ |
| [agentpm knowledge](/docs/v0.2/reference/cli/knowledge) | Build, inspect or query Knowledge.   |
| [agentpm memory](/docs/v0.2/reference/cli/memory)       | Build or inspect a Memory Blueprint. |

## Signing and namespace management

| Command                                                 | Purpose                                              |
| ------------------------------------------------------- | ---------------------------------------------------- |
| [agentpm keys](/docs/v0.2/reference/cli/keys)           | Generate, list and export local author signing keys. |
| [agentpm namespace](/docs/v0.2/reference/cli/namespace) | Manage registered namespace signing keys.            |

## Global options and help

| Option            | Description                                                                                                                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--base-url URL`  | Override the Registry API base URL; can also be set using `AGENTPM_BASE_URL`. The release binary defaults to `https://api.agentpackagemanager.com`; debug builds use `http://api.agentpackagemanager.local`. |
| `-h`, `--help`    | Display help for the CLI or selected command.                                                                                                                                                                |
| `-V`, `--version` | Display the installed CLI version (at the top level).                                                                                                                                                        |

```bash
agentpm --help
agentpm --version
agentpm install --help
agentpm knowledge query --help
```

The help subcommand also displays usage for commands or subcommands. The individual command pages list command-specific options; use the help of the installed binary for its supported version. See [Environment variables](/docs/v0.2/reference/environment) for shared configuration.

## Registry connection failures

Registry-backed commands report the operation and server on connection failure, distinguishing timeouts and other failures. Check the network and configured Registry address. For transport troubleshooting, use `RUST_LOG=agentpm=debug agentpm whoami` in an appropriate environment; do not share unreviewed verbose logs or credentials. See [Login](/docs/v0.2/reference/cli/login) for authentication-specific behavior.
