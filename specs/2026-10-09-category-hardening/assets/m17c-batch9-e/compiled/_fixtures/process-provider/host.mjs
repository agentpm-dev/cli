import fs from "node:fs";
import { HarnessClient } from "@agentpm/sdk";

const client = new HarnessClient({ configPath: "agentpm.harness.json" });
const events = [];
client.onEvent((event) => events.push(event));
// The model runs in its configured process; this host only supplies approval.
client.onApproval(() => "approve");
fs.mkdirSync("capture", { recursive: true });
try {
  await client.initialize();
  const preflight = await client.preflight();
  fs.writeFileSync(
    "capture/preflight.json",
    JSON.stringify(preflight, null, 2),
  );
  if (!["ready", "ready_with_warnings"].includes(preflight.report?.status))
    throw new Error("Inspect capture/preflight.json before running.");
  const result = await client.run("Check this local process provider.");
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
