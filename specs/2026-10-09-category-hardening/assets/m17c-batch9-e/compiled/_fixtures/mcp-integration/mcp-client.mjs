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
