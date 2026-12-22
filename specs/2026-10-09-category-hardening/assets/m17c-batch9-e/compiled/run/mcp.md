# Integrate with MCP

**Model Context Protocol (MCP)** lets a client discover and call Tools exposed by a server. AgentPM supports both directions: import an existing MCP server into Harness, or expose installed AgentPM Tools to other hosts.

| Direction                      | Configure                                  | What it exposes                                                           |
| ------------------------------ | ------------------------------------------ | ------------------------------------------------------------------------- |
| Existing server → Harness      | `mcp.imports`                              | Selected external Tools in eligible Loop phases                           |
| Installed Tools → another host | `agentpm serve --mcp`                      | Selected Tools pinned in `agent.lock`                                     |
| Agent Package → another host   | Authored `bindings.mcp` plus `mcp.exports` | The Agent Package's declared MCP surfaces, while Harness owns the Session |

## 1. Use an existing MCP server inside Harness

This example adapts the [maintained MCP bridge](https://github.com/agentpm-dev/agentpm-examples/tree/main/app-harness-mcp-bridge). A local HTTP server offers `lookup`, and Harness makes it available only in the published Loop's `act` phase. A deterministic model requests the lookup, then completes the Run.

Use Node 20.6+, Python 3.11+ and AgentPM CLI 0.1.48+. In a new directory:

```bash
mkdir mcp-bridge-example
cd mcp-bridge-example
npm init -y
npm install @agentpm/sdk@0.1.18
```

Save the files below. The **Tool** dependency and `bindings.mcp` in `agent.json` are used for the later export example. The imported `lookup` is configured separately in Harness config.

**agent.json**

File: `agent.json` · SHA-256: `0fec1f2480cdb0fc6bc3ea93f1b3e3344ab88da5395c105e2ac8dd39cd7cd88b`

```json
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "agent",
  "name": "mcp-bridge-example",
  "version": "0.1.0",
  "description": "Use a phase-scoped MCP import and an authored MCP export.",
  "tools": [
    {
      "name": "@zack/json-transform",
      "version": "0.1.2"
    }
  ],
  "skills": [],
  "knowledge": [],
  "memory": [],
  "profiles": [],
  "loop": {
    "name": "@zack/react-loop",
    "version": "0.1.0"
  },
  "bindings": {
    "mcp": [
      {
        "id": "authored-tools",
        "tools": ["@zack/json-transform"]
      }
    ]
  }
}
```

**agentpm.harness.json**

File: `agentpm.harness.json` · SHA-256: `6a7ec8a3c694c2520920d4516254b07c09fed5e71e5e4f54c495b37864791f0e`

```json
{
  "version": 1,
  "model": {
    "provider": "bridge-model",
    "model": "deterministic-bridge"
  },
  "providers": {
    "models": {
      "bridge-model": {
        "implementation": {
          "type": "host"
        }
      }
    }
  },
  "approvals": {
    "controller": {
      "implementation": {
        "type": "host"
      }
    }
  },
  "mcp": {
    "imports": {
      "bridge-search": {
        "transport": "http",
        "url": "http://127.0.0.1:18241/mcp",
        "headers": {
          "Authorization": {
            "env": "MCP_BRIDGE_AUTHORIZATION"
          }
        },
        "scope": {
          "mode": "phases",
          "phases": ["act"]
        },
        "tools": ["lookup"]
      }
    },
    "exports": {
      "enabled": false,
      "host": "127.0.0.1"
    }
  },
  "runtime": {
    "limits": {
      "max_steps": 6,
      "max_model_calls_per_phase": 4
    }
  },
  "trace": {
    "level": "normal",
    "content": "full"
  }
}
```

Under `mcp.imports`, the `bridge-search` entry uses `tools` as an allowlist of names exposed by that server. Its `scope` restricts those Tools to `act`. The authorization header reads a value from the environment; the config contains its name, not the credential.

For this local server, save `bridge.env` with the example value below. Real server credentials belong in your own environment or secret store.

**bridge.env**

File: `bridge.env` · SHA-256: `e97d4299d57ff790419179f9dc0103543143e52aa56a9d48c54233e8d259a8d5`

```text
MCP_BRIDGE_AUTHORIZATION="Bearer local-example"
```

The small server answers initialization, discovery and `lookup` requests:

**lookup-server.mjs**

File: `lookup-server.mjs` · SHA-256: `f310761a90887cd05e0fa98d5a84b6a6449e879b519ee84a9497f2f2691117f5`

```javascript
import http from "node:http";

const port = Number(process.env.MCP_BRIDGE_PORT || "18241");
const expectedAuthorization = process.env.MCP_BRIDGE_AUTHORIZATION || "";

const server = http.createServer(async (request, response) => {
  if (request.method === "GET" && request.url === "/health") {
    writeJson(response, 200, { ok: true });
    return;
  }

  if (request.method !== "POST" || !["/", "/mcp"].includes(request.url || "")) {
    writeJson(response, 404, { error: "not found" });
    return;
  }

  if (expectedAuthorization) {
    const actual = request.headers.authorization || "";
    if (actual !== expectedAuthorization) {
      writeJson(response, 401, {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32001, message: "unauthorized MCP bridge request" },
      });
      return;
    }
  }

  let body;
  try {
    body = JSON.parse(await readBody(request));
  } catch {
    writeJson(response, 400, {
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "invalid JSON" },
    });
    return;
  }

  const result = handleJsonRpc(body);
  writeJson(response, 200, {
    jsonrpc: "2.0",
    id: body.id ?? null,
    result,
  });
});

server.listen(port, "127.0.0.1", () => {
  console.error(`MCP bridge fixture listening on http://127.0.0.1:${port}/mcp`);
});

function handleJsonRpc(request) {
  switch (request.method) {
    case "initialize":
      return {
        protocolVersion: "2025-06-18",
        serverInfo: {
          name: "agentpm-harness-mcp-bridge-fixture",
          version: "0.1.0",
        },
      };
    case "tools/list":
      return {
        tools: [
          {
            name: "lookup",
            description: "Lookup bridge context for a Harness MCP import demo.",
            inputSchema: {
              type: "object",
              additionalProperties: false,
              properties: {
                query: {
                  type: "string",
                  description: "Lookup query.",
                },
                include_context: {
                  type: "boolean",
                  description: "Whether to include explanatory context.",
                },
              },
              required: ["query"],
            },
          },
        ],
      };
    case "tools/call": {
      const args = request.params?.arguments || {};
      return {
        content: [
          {
            type: "text",
            text: `lookup ok: ${String(args.query || "")}`,
          },
        ],
        structuredContent: {
          ok: true,
          query: args.query || "",
          import_scope: "act",
          context: args.include_context
            ? "This result came from the local HTTP MCP import fixture."
            : undefined,
        },
        isError: false,
      };
    }
    default:
      return {};
  }
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    let data = "";
    request.setEncoding("utf8");
    request.on("data", (chunk) => {
      data += chunk;
    });
    request.on("end", () => resolve(data));
    request.on("error", reject);
  });
}

function writeJson(response, statusCode, value) {
  const body = JSON.stringify(value);
  response.writeHead(statusCode, {
    "content-type": "application/json",
    "content-length": Buffer.byteLength(body),
  });
  response.end(body);
}
```

The model chooses the Loop's `act` outcome, requests `bridge-search/lookup` in that phase, and completes after receiving its result:

**bridge-model.mjs**

File: `bridge-model.mjs` · SHA-256: `b652d0f938f7ca6e2fe1cee1ad0ca3a3892412835b853193731680f208b9e7b3`

```javascript
export function registerModel(client) {
  // Fixed responses exercise the Loop without calling an external model.
  client.registerModelProvider(
    "bridge-model",
    (payload) => {
      const request = payload.request ?? payload;
      const phase = request.phase_id ?? request.phase?.id;
      const usage = { model_calls: 1 };
      let action;
      if (phase === "reason") {
        // Choose the Loop's act outcome to enter the phase where lookup is allowed.
        action = { type: "phase_completion", outcome: "act", output: {} };
      } else if (phase === "act") {
        // Each model request includes the Run's transcript; check whether lookup already returned.
        const found = request.transcript?.some(
          (entry) =>
            entry.kind === "action_result" &&
            entry.content?.identity === "mcp:bridge-search/lookup" &&
            entry.content?.result?.ok !== false,
        );
        if (!found)
          action = {
            type: "external_mcp_tool",
            server: "bridge-search",
            tool: "lookup",
            arguments: { query: "AgentPM MCP import", include_context: true },
          };
        // After lookup returns, leave action unset: an empty actions list completes act.
      } else if (phase === "reflect") {
        // Choose the Loop's complete outcome to finish the Run.
        action = {
          type: "phase_completion",
          outcome: "complete",
          output: {
            summary: "The imported lookup completed in the act phase.",
          },
        };
      } else throw new Error(`Unexpected phase: ${phase}`);
      return {
        assistant_content: action ? null : "The action phase completed.",
        actions: action ? [{ id: `action-${phase}`, action }] : [],
        usage,
        finish_reason: action ? "tool_calls" : "stop",
      };
    },
    { model: "deterministic-bridge", context_window_tokens: 16000 },
  );
}
```

The host registers the model and its approval callback, checks readiness, then runs the example:

**host.mjs**

File: `host.mjs` · SHA-256: `9c0dcc02e253937db28b129614c8225bac12aa99ff378b9ccb4e1d0b397fa0e4`

```javascript
import fs from "node:fs";
import { HarnessClient } from "@agentpm/sdk";
import { registerModel } from "./bridge-model.mjs";

const client = new HarnessClient({ configPath: "agentpm.harness.json" });
const events = [];
client.onEvent((event) => events.push(event));
registerModel(client);
client.onApproval(() => "approve");

fs.mkdirSync("capture", { recursive: true });
try {
  const initialized = await client.initialize();
  fs.writeFileSync(
    "capture/initialize.json",
    JSON.stringify(initialized, null, 2),
  );
  const preflight = await client.preflight();
  fs.writeFileSync(
    "capture/preflight.json",
    JSON.stringify(preflight, null, 2),
  );
  if (!["ready", "ready_with_warnings"].includes(preflight.report?.status))
    throw new Error("Inspect capture/preflight.json before running.");
  const result = await client.run("Look up the local bridge context.");
  fs.writeFileSync("capture/result.json", JSON.stringify(result, null, 2));
  console.log(JSON.stringify({ status: result.status, output: result.output }));
  if (result.status !== "ended") process.exitCode = 1;
} catch (error) {
  fs.writeFileSync(
    "capture/error.json",
    JSON.stringify(
      {
        code: error.code ?? null,
        message: error.message,
      },
      null,
      2,
    ),
  );
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await client.shutdown();
  fs.writeFileSync(
    "capture/events.jsonl",
    events.map((event) => JSON.stringify(event)).join("\n") + "\n",
  );
}
```

Install dependencies, then start the server in this terminal:

```bash
agentpm lint
agentpm install
node --env-file=bridge.env lookup-server.mjs
```

In a second terminal, enter the same directory and run:

```bash
node --env-file=bridge.env host.mjs
```

The Run ends with a summary that the imported lookup completed in `act`. Inspect `capture/result.json` for the report and `capture/events.jsonl` for `mcp_import_connected`, `mcp_tool_invoked` and `mcp_tool_completed`. The invocation belongs to the `act` phase; the Run records one Tool call.

The import is runtime configuration, not an authored `tools[]` dependency. Its availability also depends on Loop access policy. A missing server, rejected credential, excluded Tool or wrong phase doesn't authorize a fallback call.

Stop the local server with Ctrl-C when finished. These examples record full local fixture content so the request/result can be inspected; choose an appropriate trace policy for application data.

## 2. Serve installed AgentPM Tools to another host

Create a separate workspace and install the published [@zack/json-transform@0.1.2](https://agentpackagemanager.com/tools/849fa5c9-b1c2-40f2-9152-27d5f503d3a4/v0.1.2/overview):

```bash
mkdir agentpm-mcp-example
cd agentpm-mcp-example
agentpm install @zack/json-transform@0.1.2
agentpm serve --mcp --tool @zack/json-transform
```

Keep that server running. It listens at `http://127.0.0.1:7331/mcp` by default. The `--tool` selection limits exposure to this locked Tool; `--port` can select a different local port.

In another terminal, enter the same directory and save `mcp-client.mjs`. This HTTP client initializes MCP, lists Tools and uses the discovered `zack__json_transform` name to call the Tool:

**mcp-client.mjs**

File: `mcp-client.mjs` · SHA-256: `8ae193efcb0b2ed9c5f2046802c5f214aa18b3e0213203c26c0bbe6453d57fd5`

```javascript
import fs from "node:fs";

const endpoint = process.argv[2] ?? "http://127.0.0.1:7331/mcp";
const wire = [];
let nextId = 0;
async function request(method, params) {
  const body = { jsonrpc: "2.0", id: ++nextId, method, params };
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`MCP HTTP ${response.status}`);
  const value = await response.json();
  wire.push({ request: body, response: value });
  if (value.error) throw new Error(value.error.message);
  return value.result;
}

await request("initialize", {
  protocolVersion: "2025-03-26",
  clientInfo: { name: "agentpm-docs-example", version: "1.0.0" },
  capabilities: {},
});
await fetch(endpoint, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
});
const inventory = await request("tools/list", {});
const tool = inventory.tools.find(
  (entry) => entry.name === "zack__json_transform",
);
if (!tool) throw new Error("The expected installed Tool was not exposed.");
const result = await request("tools/call", {
  name: tool.name,
  arguments: {
    input: { user: { name: "Ada", role: "admin" } },
    operations: [{ op: "pluck", path: "user.name", as: "name" }],
  },
});
if (result.isError) throw new Error(JSON.stringify(result.content));
const output = JSON.parse(result.content[0].text);
if (!output.ok) throw new Error(JSON.stringify(output.error));
fs.mkdirSync("capture", { recursive: true });
fs.writeFileSync("capture/mcp-http.json", JSON.stringify(wire, null, 2));
console.log(JSON.stringify(output.result));
```

```bash
node mcp-client.mjs http://127.0.0.1:7331/mcp
```

Output:

```json
{ "name": "Ada" }
```

`capture/mcp-http.json` contains the complete requests and responses. The Tool runs through AgentPM's installed runtime, just as it does with `agentpm run`. See [Serve reference](/docs/v0.2/reference/cli/serve) for all selection and lifecycle options.

## 3. Connect from Claude or Codex

Codex can connect to the same HTTP endpoint. With the server above still running, register it using the [Codex MCP configuration](https://developers.openai.com/codex/mcp/):

```bash
codex mcp add agentpm --url http://127.0.0.1:7331/mcp
```

Open or restart Codex after adding the server. The discovered Tool is `zack__json_transform`; its schema accepts the same `input` and `operations` used above. For example, ask it to extract `user.name` from `{"user":{"name":"Ada"}}` using a `pluck` operation.

The connection, listing and actual Tool call were verified with **Codex CLI 0.157.0**, returning `{"name":"Ada"}`. Host approval and model choices remain part of your Codex session.

For Claude Code, follow its [HTTP MCP connection instructions](https://code.claude.com/docs/en/mcp). Use the actual AgentPM HTTP endpoint; `agentpm serve --mcp` is not a stdio server. Keep the server local unless you have deliberately arranged a suitable remote deployment and access policy.

## 4. Expose authored Agent capabilities through Harness

Standalone serving reads the workspace's `agent.lock`. A Harness-managed export instead starts from the selected Agent Package's `bindings.mcp`. Only its declared, ready top-level Tools can be exported through that surface.

Return to `mcp-bridge-example` from the first section. Its authored `authored-tools` binding selects `@zack/json-transform`. Save `export.harness.json`:

**export.harness.json**

File: `export.harness.json` · SHA-256: `a1f4788ef33a8d1bb8040ddd3efd14dbad88dd0b05f7aabe0213ed454e26816f`

```json
{
  "version": 1,
  "mcp": {
    "exports": {
      "enabled": true,
      "host": "127.0.0.1"
    }
  },
  "model": {
    "provider": "bridge-model",
    "model": "deterministic-bridge"
  },
  "providers": {
    "models": {
      "bridge-model": {
        "implementation": {
          "type": "host"
        }
      }
    }
  },
  "approvals": {
    "controller": {
      "implementation": {
        "type": "host"
      }
    }
  }
}
```

Save `export-host.mjs`. It reuses `bridge-model.mjs` and keeps the SDK Session open while another client uses the exported Tool:

**export-host.mjs**

File: `export-host.mjs` · SHA-256: `f59c32f7e5aa4a440a7196b90c47a25bb742834a5ded3abbfe898315600eb5e3`

```javascript
import fs from "node:fs";
import readline from "node:readline/promises";
import { HarnessClient } from "@agentpm/sdk";
import { registerModel } from "./bridge-model.mjs";

const client = new HarnessClient({ configPath: "export.harness.json" });
registerModel(client);
client.onApproval(() => "approve");
const terminal = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
try {
  const initialized = await client.initialize();
  fs.mkdirSync("capture", { recursive: true });
  fs.writeFileSync(
    "capture/export-initialize.json",
    JSON.stringify(initialized, null, 2),
  );
  const surface = initialized.mcp_exports?.find(
    (entry) => entry.id === "authored-tools",
  );
  if (!surface?.endpoint)
    throw new Error("The authored MCP surface is unavailable.");
  console.log(`MCP endpoint: ${surface.endpoint}`);
  await terminal.question("Press Enter to shut down this Session.\n");
} finally {
  terminal.close();
  await client.shutdown();
}
```

```bash
node export-host.mjs
```

Copy the printed endpoint. In a second terminal, enter `agentpm-mcp-example`, where you saved `mcp-client.mjs`, and run that client against the endpoint:

```bash
node mcp-client.mjs http://127.0.0.1:PORT/mcp
```

Replace `PORT` with the printed port. The result is again `{"name":"Ada"}`. This calls an exported Tool; it doesn't start an Agent Run.

Press Enter in the host terminal to shut down the Session. The endpoint then stops accepting connections. Headless exports similarly last only for their owning Harness execution; use a running Session or a standalone server when an external host needs an endpoint to remain available.

## Next

For application calls without MCP, see [Node](/docs/v0.2/run/node) and [Python](/docs/v0.2/run/python). For exact import/export fields, read [Harness configuration](/docs/v0.2/reference/harness-config); for external backend services, continue to [Custom providers](/docs/v0.2/run/providers).
