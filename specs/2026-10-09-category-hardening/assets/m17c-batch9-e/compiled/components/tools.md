# Tools

A **Tool** is a reusable executable capability with a declared input/output contract. A Tool might transform text, call an API or inspect a file. It can be useful on its own; you do not need to create an Agent Package or start Harness just to invoke one.

If you are deciding between a Tool and another Component, start with [Choose the right Component](/docs/v0.2/concepts/choose-a-component). This page focuses on what a Tool declares, how it is executed and what is required to use it.

## A Tool has a contract and an implementation

A Tool release brings together:

- **`inputs` and `outputs`:** JSON Schemas describing the data contract.
- **`entrypoint`:** how to launch the implementation: `command` and `args`, with optional `cwd`, `timeout_ms` and static `env` values.
- **`runtime`:** the Node or Python interpreter family and its version requirement (`type: "node"` or `type: "python"`).
- **`files`:** the actual code and assets packaged with the release.
- **`environment.vars`:** variable requirements, descriptions and optional defaults. This is separate from static `entrypoint.env` values; supply secrets at runtime.

AgentPM launches the declared entrypoint, sends JSON input over stdin, and reads the Tool's JSON result from stdout. Diagnostics belong on stderr. The CLI validates the input and result against the declared schemas.

The Tool's documented result tells you whether the requested operation succeeded. For example, it may return `{"ok": false}` even though its process exited normally and the result matches its output schema.

**How a Tool is invoked**

Each invocation follows the Tool's input/output contract.

- Diagram element: JSON input (stdin)
- Diagram element: Tool: declared entrypoint
- Diagram element: JSON result (stdout)
- Input flows into the Tool process; its result flows back to the caller.
- The declared runtime, packaged files and required environment values must be ready before invocation.
- Diagnostics go to stderr, separate from the JSON result.

A Tool's declaration is not a guarantee that its dependencies, credentials or interpreter are available on every machine. [Validity and readiness](/docs/v0.2/concepts/validity-and-readiness) explains this boundary.

## Three ways to consume the same Tool

1. **CLI:** Install a Tool and invoke it directly using [`agentpm run`](/docs/v0.2/reference/cli/run). This executes an individual Tool, not a Harness Agent Run.
2. **Node or Python SDK:** Load and call an installed Tool from an application. The SDK consumer can use the same installed artifact and Tool contract.
3. **Inside an Agent Package:** Declare the Tool as a dependency, bind it where it participates, and let a compatible Runner offer it subject to the Loop's access policy. A dependency or binding alone does not invoke the Tool.

The [Composition](/docs/v0.2/concepts/composition) page explains dependencies versus bindings; the [Harness guide](/docs/v0.2/run/harness) covers Agent execution.

## Cross-language Tool invocation

**A Node application can call an installed Python Tool, and a Python application can call an installed Node Tool.** The consumer uses its language's AgentPM SDK; AgentPM delegates Tool execution through the CLI and the Tool's *own* interpreter. No source-code translation occurs.

This works only when the required CLI, runtime, compatible dependencies and environment are available to the consumer. Python dependency resolution and installation can be platform-specific. Cross-language support means invocation interoperability, **not** that a Node library is magically a Python library or that every artifact is ready on every host.

For worked SDK consumers, continue to [Node integration](/docs/v0.2/run/node) and [Python integration](/docs/v0.2/run/python). Their full executable verification belongs to the Run & Integrate documentation batch; examples there are not evidence of universal readiness.

## Inspect a selected release

Open a Tool in the Registry and select an exact version. The **Interface** area summarizes inputs and output-schema variants; **Runtime & execution** shows how the selected release runs and what environment it requires. The full manifest, schemas and source evidence remain inspectable.

A starter input derived from schema annotations is an example of its *shape*, not a confirmed successful call. Complex schemas may require author-provided values. Registry Health indicators are independent evidence: a declared runtime, schema or signature must not be mistaken for a tested invocation.

## Authoring and safe interfaces

An illustrative `inputs` field, not a complete `agent.json`:

````json
{
  "inputs": {
    "type": "object",
    "properties": {
      "text": {
        "type": "string",
        "minLength": 1
      },
      "limit": {
        "type": "integer",
        "minimum": 1,
        "maximum": 20
      }
    },
    "required": [
      "text"
    ],
    "additionalProperties": false
  }
}
````

Author interfaces that make invalid input difficult, keep sensitive values out of files and static defaults, and document application-level failure representations. Advanced Draft 2020-12 features—including enums, arrays, nullable values, nested objects, `patternProperties` and discriminated alternatives—are supported subject to the declared schema and consumer compatibility. The current CLI validates JSON input against `inputs` before launching the Tool and its parsed result against `outputs`. Schema conformance does not establish that an application-level operation succeeded. Do not imply that a schema branch universally denotes success or failure. The [Tool execution reference](/docs/v0.2/reference/tool-execution#defining-inputs-and-outputs-json-schema) retains complete schema-pattern examples.

**Packaging details:** `files` uses literal safe package-relative paths, not shell glob expansion. Entrypoint paths and interpreter selection must agree with runtime declarations. For Python Tools, distribution requirements belong under supported Python runtime dependency metadata, not under Agent Component dependencies. An available interpreter and an installed release are still separate checks.

## Continue

Follow [Author a Tool](/docs/v0.2/components/tools/author) for a local, deterministic Tool from scaffold through validation and invocation. Use the [Tool execution reference](/docs/v0.2/reference/tool-execution) and [APDS Tool rules](/standards/agentpm/1.0.0#tool-execution-contracts) for exact contracts. Publishing is a separate lifecycle step covered by [Publish your first package](/docs/v0.2/workflows/publish).
