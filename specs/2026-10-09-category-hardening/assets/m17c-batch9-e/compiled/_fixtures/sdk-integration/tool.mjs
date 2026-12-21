import { load } from "@agentpm/sdk";
const transform = await load("@zack/json-transform@0.1.2");
const output = await transform({
  input: { user: { name: "Ada", role: "admin" } },
  operations: [{ op: "pluck", path: "user.name", as: "name" }],
});
if (!output.ok) throw new Error(JSON.stringify(output.error));
console.log(JSON.stringify(output.result));
