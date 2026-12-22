# AgentPM™ CLI

[![CI](https://github.com/agentpm-dev/cli/actions/workflows/ci.yml/badge.svg)](https://github.com/agentpm-dev/cli/actions/workflows/ci.yml)

**AgentPM is the Agent Package Manager for AI agents.**

An Agent Package is a versioned software artifact describing one complete authored agent system: its definition, the parts it depends on and the requirements a compatible consumer needs to understand it.

The AgentPM CLI lets you build, validate, publish and install Agent Packages, reusable Components and project Templates. It also includes AgentPM Harness, a Runner for supported Agent Packages.

[Website](https://agentpackagemanager.com) · [Documentation](https://agentpackagemanager.com/docs/latest) · [Explore packages](https://agentpackagemanager.com/explore) · [Examples](https://github.com/agentpm-dev/agentpm-examples) · [APDS 1.0.0](https://agentpackagemanager.com/standards/agentpm/1.0.0)

## Install the CLI

**macOS and Linux** (Homebrew):

```bash
brew tap agentpm-dev/tap
brew install agentpm
```

**Windows** (Scoop):

```powershell
scoop bucket add agentpm https://github.com/agentpm-dev/scoop-bucket
scoop install agentpm
```

Verify your installation:

```bash
agentpm --version
```

Homebrew supplies macOS Apple Silicon/Intel and Linux x86-64 binaries; Scoop supplies Windows x86-64 binaries. See [CLI releases](https://github.com/agentpm-dev/cli/releases) for direct downloads and [Install the CLI](https://agentpackagemanager.com/docs/latest/reference/cli/install-cli) for installation, upgrades, uninstallation and troubleshooting.

## Create your first Agent Package

In an empty directory:

```bash
mkdir my-agent
cd my-agent
agentpm init
agentpm lint
```

`agentpm init` creates an `agent.json` manifest for a new Agent Package. `agentpm lint` validates the local definition against its declared Agent Package Definition Standard (APDS).

This example does not require an AgentPM account, model credentials or installed Components. It creates and validates a definition; it does not execute an agent.

Choose where to go next:

- [Try an Agent Package](https://agentpackagemanager.com/docs/latest/start/try-an-agent-package) — install and run an existing Agent Package with Harness.
- [Build an Agent Package](https://agentpackagemanager.com/docs/latest/start/build-an-agent-package) — compose an authored agent system from reusable Components.
- [Start from a Template](https://agentpackagemanager.com/docs/latest/start/from-a-template) — generate an editable project or workspace.
- [Find examples](https://agentpackagemanager.com/docs/latest/examples) — discover working examples by artifact type and use case.

## What you can do with AgentPM

AgentPM manages three groups of artifacts:

- **Agent Packages** describe complete authored agent systems.
- **Components** are independently reusable parts: Tools, Skills, Knowledge, Memory Blueprints, Instruction Profiles and Loops. Agent Packages use only the Components they need.
- **Templates** generate editable starting points for projects and workspaces.

| Task                                      | CLI                                  |
| ----------------------------------------- | ------------------------------------ |
| Author and validate a package definition  | `agentpm init`, `agentpm lint`       |
| Install packages and resolve dependencies | `agentpm install`                    |
| Generate a project from a Template        | `agentpm new`                        |
| Build and publish a versioned package     | `agentpm package`, `agentpm publish` |
| Invoke an installed Tool                  | `agentpm run`                        |
| Execute a supported Agent Package         | `agentpm harness`                    |
| Expose Tools over MCP                     | `agentpm serve`                      |

Public packages are free to install. No account needed. Publishing requires an AgentPM account and appropriate namespace access. See [the publishing guide](https://agentpackagemanager.com/docs/latest/workflows/publish).

Installing an Agent Package does not run it. Harness requires a supported installed Agent Package, a Loop and the necessary runtime/model configuration. Executing Tools may also require Node.js or Python and package-specific configuration.

For all commands and options, use `agentpm --help` or the [CLI reference](https://agentpackagemanager.com/docs/latest/reference/cli).

## Integrate with your application

The AgentPM SDKs support Tool invocation, inspection of installed Agent Packages and their resolved Components, and hosting Harness in an application.

- [Node SDK](https://github.com/agentpm-dev/sdk-node) — `@agentpm/sdk`
- [Python SDK](https://github.com/agentpm-dev/sdk-python) — `agentpm`

An Agent Package definition is distinct from its execution. Use the SDKs to inspect definitions without starting an agent, or use their Harness integration when you want AgentPM to operate the agent.

Read the [Agent Package Management introduction](https://agentpackagemanager.com/agent-package-management) for the underlying concepts. For manifest structure and interpretation, see [AgentPM APDS 1.0.0](standards/agentpm/1.0.0/README.md) and the [bundled schema index](schemas/README.md).

## Telemetry and privacy

Minimal anonymous CLI/Harness usage telemetry is enabled by default. Events contain CLI version, OS/architecture, a random installation ID and, where applicable, Harness surface and terminal outcome. They do not contain prompts, Tool inputs or outputs, paths, credentials or package identities.

Disable CLI telemetry with `AGENTPM_TELEMETRY=0` or add the following to the existing CLI `config.toml`:

```toml
[telemetry]
enabled = false
```

See [Telemetry and privacy](https://agentpackagemanager.com/docs/latest/security/telemetry) for configuration locations, event details and the scope of opt-out, and the [Privacy Policy](https://agentpackagemanager.com/privacy).

## Contributing

This repository contains the Rust CLI and Harness. The Rust toolchain is pinned in [rust-toolchain.toml](rust-toolchain.toml).

From a checkout of this repository, build with `cargo build -p agentpm-cli`. To install the CLI from source, run `cargo install --path crates/agentpm-cli --locked`.

Run the local checks before submitting changes:

```bash
cargo fmt --all
cargo clippy --all-targets -- -D warnings
cargo test --all
```

See [development checks](scripts/README.md) for the APDS corpus, real CLI probes and validation-scope tests.

Report reproducible CLI bugs through [GitHub Issues](https://github.com/agentpm-dev/cli/issues). For product feedback, use Feedback in the [website](https://agentpackagemanager.com) footer.

Shared community guidance: [Contributing](https://github.com/agentpm-dev/.github/blob/main/CONTRIBUTING.md) · [Security reporting](https://github.com/agentpm-dev/.github/blob/main/SECURITY.md) · [Support](https://github.com/agentpm-dev/.github/blob/main/SUPPORT.md).

## License

[MIT](LICENSE).
