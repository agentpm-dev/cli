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
