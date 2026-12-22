# agentpm serve

Expose locked, installed Tools through a local HTTP MCP server.

## Synopsis

```text
agentpm serve [OPTIONS] --mcp
```

## Options

| Option      | Value                          | Default     | Description                                                                         |
| ----------- | ------------------------------ | ----------- | ----------------------------------------------------------------------------------- |
| `--mcp`     | Flag                           | Off         | Required. Start the built-in local MCP server                                       |
| `--host`    | HOST                           | `127.0.0.1` | Host address for the MCP server                                                     |
| `--port`    | Port (unsigned 16-bit integer) | `7331`      | Port for the MCP server                                                             |
| `--tool`    | PACKAGE_REF                    | None        | Restrict exposure to a specific package ref; repeatable                             |
| `--tools`   | PACKAGE_REFS                   | None        | Comma-separated locked package references; combined with repeatable --tool filters. |
| `--machine` | Flag                           | Off         | Emit machine-readable JSONL lifecycle and call events on stdout                     |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

## Examples

In a workspace with installed Tool dependencies:

```bash
agentpm serve --mcp
agentpm serve --mcp --tool @zack/json-transform@0.1.2
agentpm serve --mcp --tools "@zack/json-transform@0.1.2,@zack/document-convert@0.1.1"
agentpm serve --mcp --machine --port 0
```

The last command asks the OS for an available port; its `ready` event reports the bound endpoint.

## Behavior and output

Reads the workspace `agent.lock` and installed Tool manifests. Without filters it exposes all eligible locked Tools. Repeat `--tool`, use comma-separated `--tools`, or combine them to restrict the exposed set; requested references must exist in the lock.

This surface is HTTP MCP, not stdio. It maps package identities to MCP-safe Tool names, uses manifest descriptions and input schemas, and executes calls through the same runner as `agentpm run`.

| HTTP surface          | Behavior                     |
| --------------------- | ---------------------------- |
| `GET /`               | Readiness/server information |
| `POST /`, `POST /mcp` | MCP JSON-RPC requests        |

Both POST endpoints accept these MCP methods:

| Method                      | Purpose                                          |
| --------------------------- | ------------------------------------------------ |
| `initialize`                | Return server information and capabilities       |
| `notifications/initialized` | Receive the client's initialization notification |
| `tools/list`                | List exposed Tools and their input schemas       |
| `tools/call`                | Invoke an exposed Tool                           |

Human diagnostics go to stderr. `--machine` reserves stdout for JSONL lifecycle/call events. See [Machine and provider protocols](/docs/v0.2/reference/harness-protocols) for request/response payloads and JSONL event formats.

## Errors and exit status

| Exit status | Meaning                                                                             |
| ----------- | ----------------------------------------------------------------------------------- |
| 0           | Server shut down normally.                                                          |
| 1           | Invalid installed state/filters/host, bind or other server startup/runtime failure. |
| 2           | Invalid usage, including omitted required --mcp.                                    |

A Tool call error is represented in the MCP result and does not necessarily terminate the server.

## Related reference

- [MCP integration](/docs/v0.2/run/mcp)
- [Tool execution](/docs/v0.2/reference/tool-execution)
- [agentpm run](/docs/v0.2/reference/cli/run)
