# agentpm harness

Preflight and execute a compatible Agent Package using AgentPM Harness.

## Synopsis

```text
agentpm harness [OPTIONS] [AGENT]
```

## Arguments

| Argument | Required | Description                                                                                                                                 |
| -------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `AGENT`  | No       | Installed or local Agent Package selector; omission is supported only when discovery/interactive selection can identify a runnable package. |

## Options

| Option         | Value     | Default                                                        | Description                                                           |
| -------------- | --------- | -------------------------------------------------------------- | --------------------------------------------------------------------- |
| `--config`     | FILE      | Discovered `agentpm.harness.json`                              | Path to agentpm.harness.json                                          |
| `--state-dir`  | DIR       | Configured runtime state directory, otherwise `.agentpm-state` | Override runtime.state_dir for this Harness session                   |
| `--scope`      | KEY=VALUE | None                                                           | Trusted runtime scope override in KEY=VALUE form. Repeatable.         |
| `--machine`    | Flag      | Off                                                            | Use the machine-readable protocol for SDK and host integrations       |
| `--headless`   | Flag      | Off                                                            | Execute one Run without the interactive terminal UI                   |
| `--json`       | Flag      | Off                                                            | Emit the preflight report as JSON                                     |
| `--verbose`    | Flag      | Off                                                            | Include detailed human-readable preflight sections                    |
| `--input`      | TEXT      | None                                                           | Run input text for one-shot --headless execution                      |
| `--input-file` | FILE      | None                                                           | File containing Run input for one-shot --headless execution           |
| `--report`     | FILE      | `<state-dir>/runs/<run-id>/report.json`                        | Override the report path for headless execution; ignored in TUI mode. |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

## Examples

With the Agent Package installed and its model/configuration prepared:

```bash
agentpm harness @zack/devwork-copilot@0.1.11
agentpm harness @zack/devwork-copilot@0.1.11 --json
agentpm harness @zack/devwork-copilot@0.1.11 --headless --input-file task.txt --report reports/run.json
```

The first starts the TUI; the second only reports preflight; the third reads input from `task.txt` and executes one Run. See [Run with Harness](/docs/v0.2/run/harness) for configuration and prerequisites.

## Surfaces and constraints

| Surface             | Behavior                                                                           |
| ------------------- | ---------------------------------------------------------------------------------- |
| Interactive default | TUI: model/Agent selection when needed, Run input, approvals and subsequent Runs   |
| `--headless`        | One non-TUI Run, then Session cleanup                                              |
| `--machine`         | Structured SDK/host protocol, with correlated requests, events and results         |
| `--json`            | Preflight JSON without starting a Run; cannot combine with --headless or --machine |

`--machine` and `--headless` conflict. `--input` and `--input-file` conflict. Input and `--report` are used by headless execution; they do not select headless mode themselves. `--json` combined with either `--headless` or `--machine` is rejected at runtime. With neither headless input flag, piped stdin can supply Run text. JSON preflight, headless and machine operation do not prompt for a missing model.

`AGENT` can be an installed package selector or local Agent selector. It may be omitted when one runnable Agent Package is discoverable; the TUI can choose among multiple candidates, while noninteractive execution needs an unambiguous selector.

## Preflight output

| Field             | Meaning                                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------ |
| `apds`            | Actual evaluated standalone/resolved definition scopes and rule coverage; not a packaged-content audit |
| `harness_support` | `supported`, `limited`, `unsupported`, `not_runnable`, `not_evaluated`                                 |
| `local_readiness` | `ready`, `limited`, `not_ready`, `bootstrap_required`, `not_evaluated` for this environment/surface    |

Conformance, Runner support and local readiness are separate results. A valid Agent Package without a compatible Loop cannot be executed. A host model provider requires machine mode and host registration. See [Harness configuration](/docs/v0.2/reference/harness-config) for config sources, provider roles, approvals, scopes, limits and state.

## Runs, reports and cancellation

A Session can contain successive Runs in the TUI or machine surface. Headless executes one Run. Limits bound phase steps, model/Tool/action counts and repair attempts. Cancellation is cooperative at runtime/provider boundaries, rather than immediate termination of arbitrary external work.

Reports default to `<state-dir>/runs/<run-id>/report.json`. The TUI always uses this generated path and ignores `--report`. For headless execution, `--report FILE` selects another report location; the JSONL trace stays in the Run's state directory.

Headless prints user-facing output on stdout and diagnostics on stderr. Inspect the report's actual `terminal_status`, identity, selected Loop and `trace_path`. Consumer context is read from the declared workspace binding; the authored context itself is not automatically included in the report. Content retention follows trace configuration.

Terminal statuses include `ended`, `handed_off`, `approval_required`, `cancelled`, `failed`, `aborted` and `limit_reached`. Inspect the actual result rather than treating preflight as an executed Run.

## Errors and exit status

| Exit status | Meaning                                                                                                                       |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 0           | Ready/ready-with-warnings preflight, normal TUI exit, or successful headless completion/handoff.                              |
| 1           | Failed/selection-required preflight, invalid surface combination, bootstrap/runtime failure, or an unsuccessful headless Run. |
| 2           | Invalid parser usage or conflicting flags.                                                                                    |

## Related reference

- [Configure Harness](/docs/v0.2/run/configure-harness)
- [Sessions and Runs](/docs/v0.2/run/understand-runs)
- [Harness SDK API](/docs/v0.2/reference/sdk/harness)
- [Machine and provider protocols](/docs/v0.2/reference/harness-protocols)
