# Configure Harness

An installed Agent Package describes its authored components and workflow. **Harness configuration** describes how *your machine or application* will supply the services needed to execute it.

The optional `agentpm.harness.json` file lives in your consumer workspace. Harness uses built-in defaults when the file is absent. It is **not part of the published Agent Package**. You may choose a built-in supported model provider, a process-hosted provider or an SDK-hosted service.

## 1. Start with the smallest valid configuration

If your Agent's required services are already supplied by defaults or interactive selection, the minimal version-1 file is:

```json
{
  "version": 1
}
```

This is a **valid configuration shape**, not a promise that any Agent will be runnable. Harness may still need a selected model, credentials, a compatible Loop, Knowledge/Memory services and scope values.

For an example of an explicit built-in model selection, the following is an **illustrative** file requiring an actual supported model/provider account:

```json
{
  "version": 1,
  "model": {
    "provider": "openai",
    "model": "gpt-4o-mini"
  },
  "trace": {
    "level": "normal",
    "content": "redacted"
  }
}
```

Save as `agentpm.harness.json`, then configure provider credentials in your **shell environment**, not in committed JSON:

```bash
# Export your actual key in this shell without committing it to source.
export OPENAI_API_KEY="YOUR_KEY"
agentpm harness --json
```

The example uses a paid external provider when executed. Never paste a real key into a package manifest, a report, a trace fixture or a shared repository.

## 2. Read preflight, not just an error banner

```bash
agentpm harness --json
```

Inspect the selected Agent Package and Loop, model/provider readiness, required scopes, Tool runtimes, Knowledge/Memory compatibility and diagnostics. If preflight is blocked, use its diagnostics to identify what needs configuring or installing before you retry.

For a configured headless Run:

```bash
mkdir -p reports
agentpm harness --headless \
  --input "Summarize the supplied note in one paragraph." \
  --report reports/note.json
```

This is a command template: success depends on an installed Agent Package with an applicable Loop and supplied context. It does **not** claim a specific output or successful run.

## 3. Know which setting belongs where

| What it is | File or location | What belongs there |
|---|---|---|
| Agent Package definition | `agent.json` | Authored identity, dependencies, bindings and optional Loop reference |
| Consumer Harness configuration | `agentpm.harness.json` | Model/provider selection, service descriptors, scopes, limits, tracing and MCP integration |
| Credentials | Shell / secret store | Tokens and API credentials used by your configured providers |
| Resolved dependency graph | `agent.lock` | Exact selected package versions and integrity metadata |
| Installed artifacts | `.agentpm/` | Downloaded packages and prepared Tool environments |
| Harness runtime state | `.agentpm-state/` (default) | Run reports, traces and service-related state |

## 4. Try a provider that needs no API key

For a deterministic host model, use the maintained [Node SDK-hosted Harness](https://github.com/agentpm-dev/agentpm-examples/tree/main/app-harness-sdk-host-node) or [Python SDK-hosted Harness](https://github.com/agentpm-dev/agentpm-examples/tree/main/app-harness-sdk-host-python). Both register a model implementation in the application itself and run a published Loop through Harness.

These are different from the built-in OpenAI example above. Follow their exact README, copied configuration and test commands rather than guessing a provider ID.

## 5. Add advanced features when required

- **Knowledge/Memory:** Bind packages in the Agent and configure a compatible runtime/embedding service when required. A model key alone doesn't fix an incompatible vector corpus.
- **Approvals/Hooks:** Configure an interactive controller or SDK/process host as appropriate. A required checkpoint is not auto-approved by headless mode.
- **MCP:** Import existing servers or export selected Tools through distinct surfaces. See [MCP integration](/docs/v0.2/run/mcp).
- **Limits/trace:** Use conservative limits and default-redacted traces. Full trace content can contain operational or sensitive context even where secret-keyed fields are masked.

For the exhaustive version-1 schema, provider implementations, scopes, precedence and accepted option names, see [Harness configuration reference](/docs/v0.2/reference/harness-config). For a practical provider example, see [Custom providers](/docs/v0.2/run/providers).

## If preflight fails

Use [Troubleshooting](/docs/v0.2/run/troubleshooting). A host-only configuration needs its application to register the model, Hooks and approval service before preflight. Running `agentpm harness --json` directly against that file cannot supply those services; start the corresponding SDK host instead.
