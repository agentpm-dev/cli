# Author a Tool

You'll create a small Python Tool that counts words in supplied text. It requires no model, account or remote API. The goal is to learn the Tool package boundary: an executable implementation, JSON interface, manifest and explicit files.

This is a **local authoring walkthrough** tested with AgentPM CLI 0.1.48, Python 3.13 and a Bash-compatible terminal on macOS. It does not publish a release. Other compatible Python 3 interpreters can run this standard-library example; native Windows commands have not been exercised here.

## Prerequisites

Install a compatible AgentPM CLI and Python interpreter, and confirm they are available:

````bash
agentpm --version
python3 --version
````

Use CLI 0.1.48 or later and Python 3.11 or later. The commands below assume Bash, zsh or WSL; use one consistent shell and interpreter. See [Install the CLI](/docs/v0.2/reference/cli/install-cli).

## 1. Scaffold the Tool

````bash
mkdir word-count-tool
cd word-count-tool
agentpm init --kind tool --name word-count --description "Count words in supplied text"
````

`agentpm init --kind tool` creates a Tool, rather than the default Agent Package. Inspect its generated `agent.json` and `main.py`. The generated starter is an echo-style implementation, not the word-count behavior we want.

## 2. Implement the JSON operation

Replace `main.py` with the following example:

````python
import json
import sys


def main():
    try:
        payload = json.load(sys.stdin)
        if (
            not isinstance(payload, dict)
            or set(payload) != {"text"}
            or not isinstance(payload["text"], str)
        ):
            raise ValueError("expected an object containing only a text string")
    except ValueError as error:
        print(f"word-count: {error}", file=sys.stderr)
        return 1

    json.dump({"word_count": len(payload["text"].split())}, sys.stdout)
    sys.stdout.write("\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
````

The implementation reads one JSON value from standard input and writes one JSON value to standard output. Keep diagnostics on stderr, not mixed into stdout. Here, words are whitespace-delimited; this example does not claim linguistic tokenization.

## 3. Declare the interface and entrypoint

Use this complete `agent.json` for the local example. It retains the explicit APDS identity and editor schema reference:

````json
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": { "id": "agentpm", "version": "1.0.0" },
  "kind": "tool",
  "name": "word-count",
  "version": "0.1.0",
  "description": "Count whitespace-delimited words in supplied text.",
  "entrypoint": { "command": "python3", "args": ["main.py"] },
  "files": ["main.py"],
  "runtime": { "type": "python", "version": "3" },
  "inputs": {
    "type": "object",
    "properties": { "text": { "type": "string" } },
    "required": ["text"],
    "additionalProperties": false
  },
  "outputs": {
    "type": "object",
    "properties": { "word_count": { "type": "integer", "minimum": 0 } },
    "required": ["word_count"],
    "additionalProperties": false
  }
}
````

The `standard` field selects the definition contract; `$schema` is an editor aid. `files` tells the package builder what to include, and `runtime` describes the execution requirement. JSON Schema expresses the interface; it is not a replacement for validating your application code.

## 4. Validate before execution

````bash
agentpm lint --strict
printf '%s\n' '{"text":"hello from AgentPM"}' | python3 main.py
````

Lint should report APDS standalone conformance. For the Python command, the expected JSON is `{"word_count":3}`. This direct Python check exercises the implementation, not AgentPM's installed Tool resolution. An empty string yields zero. Malformed JSON, a missing or non-string `text`, or extra fields cause this implementation to write a diagnostic to stderr, emit no result and exit with status 1.

The current CLI parses JSON, validates input against `inputs` before launching the Tool and validates its parsed result against `outputs`. The direct `python3 main.py` check bypasses those CLI checks, so the implementation also checks its own input. A schema-valid result can still represent an application-level failure.

````bash
agentpm publish --dry-run
````

This creates a local archive under `target/agentpm/`, including `agent.json` and `main.py`, without registering a release. It does not demonstrate that installation or actual publication succeeded.

## 5. Invoke as an installed Tool

`agentpm run` consumes a **prepared installed Tool**. It does not automatically run an arbitrary source directory from `agent.json`. Once the exact Tool has been published and installed in a consumer workspace, invocation looks like:

````bash
agentpm run @YOUR_NAMESPACE/word-count@0.1.0 --input '{"text":"hello from AgentPM"}'
````

This is a **publication-dependent template**, not a claim that `@YOUR_NAMESPACE/word-count@0.1.0` exists. Replace it only after publication and installation in your namespace. For a real already-published standalone example, use a selected Tool's exact Registry installation instructions.

Once published, the Tool can also be reused in an Agent Package through dependencies and bindings. See [Composition](/docs/v0.2/concepts/composition) for how those relationships work.

## 6. Share intentionally

Before publishing, add an owned README that explains inputs, outputs, interpreter requirements, failure behavior and a license you actually have the right to grant. Never include API secrets in `entrypoint.env` or source files. If using third-party dependencies, confirm supported packaging and cross-platform interpreter requirements.

The [publishing workflow](/docs/v0.2/workflows/publish) explains actual upload, verification and signing. For detailed schema patterns, see [Tools](/docs/v0.2/components/tools), the [manifest reference](/docs/v0.2/reference/manifest) and [APDS Tool rules](/standards/agentpm/1.0.0#tool-execution-contracts).
