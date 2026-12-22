# Troubleshooting Run & Integrate

Start with the error you can observe: installation, Tool invocation, preflight or an actual Run. Each reveals a different part of the system.

## Start with the symptom

| Symptom | First check | What to do next |
|---|---|---|
| Frozen install rejects the graph | `agentpm install --frozen` names the unmatched request | Review the manifest and `agent.lock`; [update intentionally](/docs/v0.2/workflows/install-and-update) |
| Unsupported standard | `agentpm lint` reports `APDS-ID-001` and the supported declaration | Use a compatible CLI, or correct an incorrectly authored local declaration |
| Tool/version not installed | Match the exact requested version against `agent.lock` | Install the intended graph; [Tool invocation](/docs/v0.2/run/choose-integration#call-one-tool-without-harness) does not install it |
| Several bound Tool versions are ambiguous | Harness preflight reports `ambiguous_locked_component` | Give the selected Agent Package an unambiguous binding graph; another workspace Agent Package may use a different version |
| Missing Node/Python interpreter | Tool preparation names the missing executable | Install the required runtime; check `AGENTPM_NODE` or `AGENTPM_PYTHON` if set |
| Managed Python environment missing or stale | Tool execution requests environment repair | Run `agentpm install --refresh` with the intended interpreter, then retry |
| SDK cannot use the CLI | Check `agentpm --version` and any `AGENTPM` executable override | Use a compatible CLI; see [Node](/docs/v0.2/run/node) or [Python](/docs/v0.2/run/python) prerequisites |
| No Loop or no model | `agentpm harness --json` names the missing requirement | Follow [Harness configuration](/docs/v0.2/run/configure-harness) |
| Approval required or Run limited | Read `terminal_status` in the actual report | Supply the intended approval interaction or review limits; [Understand Runs](/docs/v0.2/run/understand-runs) explains outcomes |
| Knowledge/Memory unavailable | Preflight or service events identify the package/capability | Check [provider mappings and capabilities](/docs/v0.2/run/providers); credentials alone cannot repair an incompatible corpus or store |
| MCP Tool unavailable | Inspect server startup, allowlist, authorization and phase scope | Follow the matching [MCP import or export path](/docs/v0.2/run/mcp) |
| Process provider fails at startup | Inspect the SDK exception and process stderr | Verify executable, protocol initialization and response framing in [Custom providers](/docs/v0.2/run/providers) |
| Container fails while the host works | Check architecture, glibc, interpreter and wheel compatibility | Follow [Deploy](/docs/v0.2/run/deploy); validate on the actual deployment target |

## Verify installation

Run these from the consuming workspace:

```bash
agentpm --version
agentpm lint
agentpm install --frozen
```

A frozen install checks that authored dependency requests still match `agent.lock`. For example, suppose the lock contains `@zack/json-transform@0.1.2`, but `agent.json` now requests `0.1.1`. Running `agentpm install --frozen` reports:

```text
No locked tool @zack/json-transform satisfies 0.1.1; run agentpm install without --frozen to update the lock
```

If the dependency change was intentional, run normal `agentpm install` and review the updated `agent.lock`. Avoid deleting the lock to hide a mismatch. `--refresh` repairs local package/runtime state; it is not an automatic version upgrade.

For a Tool failure, inspect the CLI's error and the named run-log directory. Input-schema errors, missing interpreters and subprocess failures need different fixes. A Tool can also execute successfully but return application data such as `{"ok": false}`; inspect that result separately from CLI or SDK errors.

## Verify Harness preflight

```bash
agentpm harness --json
```

Inspect `status`, `harness_support`, `local_readiness` and `diagnostics`. A local Agent Package without a Loop produces `agent_missing_loop`; a selected Loop with no configured model produces `model_not_configured`. Add the needed Loop and resolve it, or configure the model, according to the diagnostic.

A missing provider credential is a local setup problem. Set it in the same terminal or deployment environment that starts Harness. Do not store it in the manifest or change the standard declaration to make preflight pass.

Preflight can be ready before a process provider's first request fails. Inspect the actual initialization/Run error too. An unavailable custom Knowledge/Memory provider does not silently become built-in local storage. Check the configured package/version/corpus mapping and the capabilities advertised by that provider.

## Capture an actual Run outcome

For a selected Agent Package with its model, context and services configured:

```bash
mkdir -p reports
agentpm harness --headless --input "Inspect this workspace." --report reports/debug.json
```

This is a diagnostic command shape; use input appropriate to your Agent Package. Open **`reports/debug.json`** and inspect `terminal_status`, error details and `trace_path`. A created report is not proof of completion. A startup failure may occur before a report is written, so retain the command's error output too.

Headless execution does not automatically approve checkpoints. A Run can stop as `approval_required`; use the TUI or an explicitly configured approval controller where interaction is needed. Review a limit failure before changing limits or retrying.

For MCP imports, a running server is not enough: the Tool must be allowlisted and eligible in the current phase, with any configured header environment variable available. For standalone serving, start from the right `agent.lock`; for Harness exports, the endpoint exists only for the owning execution's lifetime. See [MCP integration](/docs/v0.2/run/mcp).

## Capture evidence safely

Keep the selected package/version, CLI/SDK versions, operating system, command, exit status and exact error. Include the relevant preflight diagnostic or report/trace excerpt. Remove credentials, personal data and private content before sharing; full traces can contain prompts, Tool arguments and results.

## Still need help?

Use **Feedback** in the site footer or email [support@agentpackagemanager.com](mailto:support@agentpackagemanager.com). Include the sanitized details above so we can reproduce the problem.

For detailed options and protocol fields, see [Harness CLI reference](/docs/v0.2/reference/cli/harness) and [Harness protocols](/docs/v0.2/reference/harness-protocols).
