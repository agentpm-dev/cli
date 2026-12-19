# Telemetry and privacy

AgentPM uses product analytics to understand how the website, Registry and CLI are used. CLI telemetry is enabled by default and is designed to carry minimal anonymous usage information rather than agent conversations or package contents.

## Disable CLI telemetry

Set the environment variable before running AgentPM:

Bash (macOS/Linux/WSL):

```bash title="Disable CLI telemetry"
export AGENTPM_TELEMETRY=0
```

PowerShell (native Windows):

```powershell title="Disable CLI telemetry"
$env:AGENTPM_TELEMETRY = "0"
```

For a persistent opt-out, add or update this table in your existing CLI configuration without replacing other settings:

```toml
[telemetry]
enabled = false
```

| Platform | CLI configuration file |
| --- | --- |
| macOS | `~/Library/Application Support/com.agentpm.AgentPM/config.toml` |
| Linux | `${XDG_CONFIG_HOME:-~/.config}/agentpm/config.toml` |
| Windows | `%APPDATA%\agentpm\AgentPM\config\config.toml` |

This is the CLI configuration file, not `agentpm.harness.json` or a project's configuration. The environment opt-out takes precedence. Capture is disabled before telemetry state creation and when queuing or sending events. Invalid or unreadable telemetry configuration/state also disables capture.

Previously transmitted events cannot be recalled. Deleting telemetry state files resets installation/adoption identifiers, not the opt-out.

## What is measured

The website uses deliberately selected PostHog events, not session replay, automatic click/input recording or advertising tracking. Browser analytics respects Do Not Track and Global Privacy Control.

Website events describe page views, search submissions, sign-up starts and checkout handoffs. Their properties are limited to categories, bounded counts and flags rather than raw search text and URLs. Browser-session identifiers are random; authenticated activity uses a pseudonymous account identifier.

The Registry records account creation, completed install and publish operations, actual star changes and verified subscription webhook events after database commit. An install event is not evidence of package execution, and an initiated checkout is not evidence of a paid subscription. Ordinary analytics event properties do not contain package or namespace identities, credentials, prompts, file contents or Tool inputs and outputs.

## CLI and Harness telemetry

The CLI attempts a first-use event once per installation and one start and at most one terminal completion event per Harness Run, including handled failures and cancellations; pausing for interactive approval is not terminal completion. A TUI Session with multiple Runs therefore has multiple Run events. Headless and SDK-hosted machine Runs use the same mechanism. The SDKs do not add separate instrumentation.

The event properties are limited to CLI version, OS category, CPU architecture, a random stable installation ID, and, where applicable, Harness surface and terminal outcome. They do not include command arguments, package or namespace identities, prompts, conversations, Tool inputs/outputs, environment values, credentials, paths, files, Run/Session IDs or durations. The random installation ID is not derived from your machine or account, and is not joined to website identity.

The CLI sends events without a PAT to the selected Registry's analytics endpoint, which forwards to its configured PostHog project. Delivery is best-effort, without retries or an exit-time flush; missing events do not prove zero usage, and a missing completion is not proof of failure. Capture does not change command output or exit status.

## What opting out does and does not change

CLI opt-out stops this CLI analytics collection. It does not suppress Registry-observed operational events or separate access/security logs.

It also does not change where a configured model provider or Tool sends requests or which local traces Harness records. Review [Configure Harness](/docs/v0.2/run/configure-harness), [Understand a Run](/docs/v0.2/run/understand-runs) and the policies of any external providers you use. Those are distinct from AgentPM's usage telemetry.

## Send feedback

Use Feedback in the website footer. Describe what you were trying to do and what got in the way. Email is optional and follow-up consent is a separate, initially unchecked choice. Feedback survey answers go to PostHog survey reporting rather than ordinary product events; do not include secrets or private package contents. Failed delivery is shown as an error.

You can also report reproducible bugs through [GitHub Issues](https://github.com/agentpm-dev/cli/issues/new). See the [Privacy Policy](https://www.agentpackagemanager.com/privacy) for disclosures and contact details.
