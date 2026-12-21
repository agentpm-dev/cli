import assert from "node:assert/strict";
import { load } from "@agentpm/sdk";

const transform = await load("@zack/json-transform@0.1.2");
const output = await transform({
  input: { user: { name: "Ada", role: "admin" } },
  operations: [{ op: "pluck", path: "user.name", as: "name" }],
});
assert.equal(output.ok, true);
assert.deepEqual(output.result, { name: "Ada" });
console.log(JSON.stringify(output, null, 2));
