# Install the CLI

Install the AgentPM CLI on your machine. This is different from [agentpm install](/docs/v0.2/reference/cli/install), which installs packages into a project.

## macOS and Linux

With Homebrew installed:

```bash
brew tap agentpm-dev/tap
brew install agentpm
```

The current formula supplies macOS Apple Silicon/Intel and Linux x86-64 binaries. For other published targets, use the matching asset on [CLI releases](https://github.com/agentpm-dev/cli/releases).

If Homebrew reports that the third-party formula is untrusted, authorize the formula explicitly:

```bash
brew trust --formula agentpm-dev/tap/agentpm
```

Or trust the tap using `brew trust --tap agentpm-dev/tap`. These commands depend on your Homebrew version; see [Homebrew's command reference](https://docs.brew.sh/Manpage#trust-options-target-).

### Upgrade

```bash
brew update
brew upgrade agentpm
```

### Uninstall

```bash
brew uninstall agentpm
```

### Verify

```bash
command -v agentpm
agentpm --version
brew info agentpm
```

If the command is missing, ensure Homebrew's binary directory is on `PATH`. After an upgrade, open a new terminal or run `hash -r` in Bash/Zsh. `brew doctor` can diagnose Homebrew setup and permission problems.

## Windows

With Scoop installed:

```powershell
scoop bucket add agentpm https://github.com/agentpm-dev/scoop-bucket
scoop install agentpm
```

The current bucket manifest supplies the Windows x86-64 build. Other published targets are listed on [CLI releases](https://github.com/agentpm-dev/cli/releases).

### Upgrade

```powershell
scoop update
scoop update agentpm
```

### Uninstall

```powershell
scoop uninstall agentpm
```

### Verify

```powershell
where.exe agentpm
agentpm --version
scoop info agentpm
```

In PowerShell, `where.exe` searches `PATH`; bare `where` is a different shell command. If the executable is missing after installation, try `scoop reset agentpm` or reopen the terminal.

## Direct release assets

Choose the archive for your OS and architecture from the versioned release, verify its supplied checksum and put the extracted `agentpm`/`agentpm.exe` on `PATH`. Upgrade or remove it using the same installation method. Do not overlay binaries from a different target.

## Discover commands

```bash
agentpm --help
agentpm init --help
agentpm install --help
agentpm harness --help
```

The [CLI index](/docs/v0.2/reference/cli) groups commands by purpose and owns shared options. Debug builds use a development Registry URL; release builds default to the production API. Tool runtimes and Harness providers are separate prerequisites for the packages you execute, not for displaying CLI help.

## Troubleshooting

| Symptom                                           | Check                                                                                                                                                                                                     |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Command missing or older version appears          | Inspect `PATH`, command lookup and the package manager's installed version; reopen the terminal                                                                                                           |
| Homebrew refuses to load an untrusted tap/formula | Run `brew trust --formula agentpm-dev/tap/agentpm`, or trust the whole tap with `brew trust --tap agentpm-dev/tap`, then retry. See [Homebrew trust](https://docs.brew.sh/Manpage#trust-options-target-). |
| Homebrew setup or permission error                | Run `brew doctor` and follow its guidance for your Homebrew installation and prefix permissions.                                                                                                          |
| Package-manager download blocked                  | Review proxy/TLS configuration, including applicable `HTTPS_PROXY`/`HTTP_PROXY` settings                                                                                                                  |
| Architecture error                                | Select a published binary for the actual OS/CPU                                                                                                                                                           |
| Registry connection error after installation      | Check [global CLI options](/docs/v0.2/reference/cli#registry-connection-failures) and the configured API URL                                                                                              |
