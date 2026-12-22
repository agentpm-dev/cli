# Environment

Tool subprocesses, SDK discovery and CLI authentication read different settings. This reference identifies who reads each value and how overrides combine. For a complete application, use the [Node](/docs/v0.2/run/node) or [Python SDK guide](/docs/v0.2/run/python).

## Tool environment precedence

For CLI-backed SDK execution (SDKs 0.1.17 or later and CLI 0.1.43 or later), values combine in this order, with later sources overriding earlier ones:

| Order | Source                            | Behavior                                                       |
| ----- | --------------------------------- | -------------------------------------------------------------- |
| 1     | Inherited process environment     | Values already available to the app/CLI process.               |
| 2     | `environment.vars.<NAME>.default` | Fills only a missing name. An empty string is already present. |
| 3     | `entrypoint.env`                  | Tool-author overrides declared in the manifest.                |
| 4     | SDK caller `env`                  | Consumer overrides for this loaded Tool.                       |

The SDK checks required names when loading; the CLI validates the effective environment before invocation. `required: true` requires the key to exist, not a nonempty value. A Tool can impose stricter requirements of its own.

For a managed Python Tool, the CLI removes `PYTHONHOME` and `PYTHONPATH` after merging **all** sources. This protects its selected dependency environment. Tools without a managed dependency environment retain their existing environment semantics. Python Tools without declared dependencies use the selected interpreter without provisioning a dependency environment. SDK calls neither create a separate temporary home nor provision dependencies.

This `agent.json` root-field excerpt shows a non-secret default and an author override:

```json title="Tool environment declarations (agent.json excerpt)"
{
  "environment": {
    "vars": {
      "OUTPUT_STYLE": {
        "required": false,
        "description": "Preferred output presentation.",
        "default": "compact"
      }
    }
  },
  "entrypoint": {
    "command": "python3",
    "args": ["-u", "-m", "example_tool"],
    "env": { "OUTPUT_STYLE": "detailed" }
  }
}
```

For that example, the author value `detailed` overrides a process value or the default. A caller override can select another value. The excerpt illustrates precedence; it is not a complete Tool implementation. See [Tool execution](tool-execution#environment-precedence) for the process boundary.

## Pass caller overrides

Install the selected Tool first and run your application from its workspace. These examples load the published [@zack/json-transform@0.1.2](https://agentpackagemanager.com/tools/849fa5c9-b1c2-40f2-9152-27d5f503d3a4/v0.1.2/overview) with a non-secret caller environment value; they do not claim that this Tool uses that setting.

Node:

```typescript title="Load with caller environment overrides"
import { load } from '@agentpm/sdk';

const transform = await load('@zack/json-transform@0.1.2', {
  env: { OUTPUT_STYLE: 'compact' },
  timeoutMs: 30_000,
});
const result = await transform({
  input: { user: { name: 'Ada' } },
  operations: [{ op: 'pluck', path: 'user.name', as: 'name' }],
});
console.log(result);
```

Python:

```python title="Load with caller environment overrides"
from agentpm import load

transform = load(
    '@zack/json-transform@0.1.2',
    env={'OUTPUT_STYLE': 'compact'},
    timeout=30.0,
)
result = transform({
    'input': {'user': {'name': 'Ada'}},
    'operations': [{'op': 'pluck', 'path': 'user.name', 'as': 'name'}],
})
print(result)
```

The returned JSON contains `name: "Ada"`. For real credentials, read values from your process environment or secret manager rather than placing them in published manifests, Tool input, or committed files. SDK environment values travel in the CLI request, not its command-line arguments.

## Host settings

Export a variable in your shell before starting the CLI or SDK application, and child processes normally inherit it automatically. You do not need to repeat it in SDK `env`; use that option to add values or override them for a particular Tool. Managed Python Tools still remove `PYTHONHOME` and `PYTHONPATH` as described above.

Some settings configure AgentPM itself rather than your Tool. For example, the SDK reads `AGENTPM` to select the CLI executable and the directory overrides to find installed packages. Set those on the application process; putting them in a Tool's SDK `env` does not change the SDK's earlier executable selection or discovery. Tool input JSON is a separate data channel, not environment configuration.

| Setting                                                                                                                            | Reader                       | Default / effect                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AGENTPM`                                                                                                                          | Node/Python SDK              | CLI executable; defaults to `agentpm` on `PATH`. Harness client constructor options can select their own executable.                                                                |
| `AGENTPM_BASE_URL`                                                                                                                 | CLI                          | Registry URL; explicit `--base-url` wins. Release builds default to `https://api.agentpackagemanager.com`; debug builds use the development origin.                                 |
| `AGENTPM_TOKEN`                                                                                                                    | CLI authentication           | PAT from the environment; a supported explicit `--token` wins, then the saved login token is the fallback. See [PAT precedence](/docs/v0.2/security/pats#using-a-pat-with-the-cli). |
| `AGENTPM_KEY_PASSPHRASE`                                                                                                           | CLI key/signing commands     | Passphrase for an encrypted local author key, as an alternative to an interactive prompt.                                                                                           |
| `AGENTPM_PYTHON`                                                                                                                   | CLI Python runtime selection | Selects the Python executable. Keep install/run selection consistent; changed interpreters can require explicit environment repair.                                                 |
| `AGENTPM_NODE`                                                                                                                     | CLI Node runtime selection   | Selects the Node executable.                                                                                                                                                        |
| `AGENTPM_UV_PATH`                                                                                                                  | CLI dependency engine        | Existing uv binary file matching AgentPM's exact pin; no `PATH` search. See [Managed Resolver](python-dependencies#managed-resolver).                                               |
| `AGENTPM_TOOL_DIR`                                                                                                                 | SDK discovery                | Additional installed Tool search base.                                                                                                                                              |
| `AGENTPM_AGENT_DIR`, `AGENTPM_SKILL_DIR`, `AGENTPM_KNOWLEDGE_DIR`, `AGENTPM_MEMORY_DIR`, `AGENTPM_PROFILE_DIR`, `AGENTPM_LOOP_DIR` | SDK discovery                | Corresponding definition search bases; explicit loader overrides take precedence. See [directory overrides](sdk/discovery#directory-overrides).                                     |
| `AGENTPM_DEBUG`                                                                                                                    | SDK diagnostics              | Enables discovery diagnostics for a nonempty value other than `0`, `false`, `False` or `no`.                                                                                        |
| `AGENTPM_TELEMETRY`                                                                                                                | CLI/Harness telemetry        | Set to `0` to disable. See [Telemetry and privacy](/docs/v0.2/security/telemetry).                                                                                                  |
| `RUST_LOG`                                                                                                                         | CLI diagnostics              | Configures tracing output on stderr.                                                                                                                                                |
| `HTTP_PROXY`, `HTTPS_PROXY`, `NO_PROXY`                                                                                            | Required HTTP transfers      | Host proxy routing for Registry/object/resolver transfers; uv has its own network configuration. Optional CLI telemetry does not inherit proxies.                                   |

Bash (macOS/Linux/WSL):

```bash title="Select the CLI and Python executable"
export AGENTPM=/usr/local/bin/agentpm
export AGENTPM_PYTHON=/usr/local/bin/python3.13
```

PowerShell (native Windows):

```powershell title="Select the CLI and Python executable"
$env:AGENTPM = 'C:\Tools\agentpm.exe'
$env:AGENTPM_PYTHON = 'C:\Python313\python.exe'
```

Replace these illustrative paths with installed executables. A stale/missing managed Python environment requires `agentpm install`; use `agentpm install --refresh` to repair damaged packages. Tool invocation does not repair it or silently fall back to global distributions.

Model credentials, MCP authorization headers and provider-specific variables are named by your [Harness configuration](harness-config). They are not universal AgentPM credentials. Local Registry deployment settings are outside this developer-facing catalog.
