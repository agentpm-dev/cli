# Use AgentPM with Python

The Python SDK provides three distinct paths: **call a Tool**, **inspect installed Agent Packages and Components**, or **host Harness**. You can also use installed content with other agent frameworks, without using Harness.

## 1. Invoke a deterministic Tool

You'll need Node 20+, AgentPM CLI 0.1.48+ and Python 3.11+ for these examples. Install the [Python SDK from PyPI](https://pypi.org/project/agentpm/) in a new working directory:

```bash
mkdir python-consumer
cd python-consumer
python3 -m venv .venv
source .venv/bin/activate
python -m pip install agentpm==0.1.18
agentpm install @zack/json-transform@0.1.2
```

On Windows, create the environment with `py -3.11 -m venv .venv` and activate it with `.venv\Scripts\Activate.ps1` instead.

Save `tool.py`:

**tool.py**

File: `tool.py` · SHA-256: `a4c89e8cf52f5fe2bc6bcf56d4aebe5599af0b1920dd716f3d1855eef58d7bce`

```python
import json

from agentpm import load

transform = load("@zack/json-transform@0.1.2")
output = transform(
    {
        "input": {"user": {"name": "Ada", "role": "admin"}},
        "operations": [{"op": "pluck", "path": "user.name", "as": "name"}],
    }
)
if not output["ok"]:
    raise RuntimeError(str(output.get("error")))
print(json.dumps(output["result"]))
```

```bash
python tool.py
```

Output:

```json
{ "name": "Ada" }
```

The SDK invokes the installed Tool through the CLI and returns its JSON output. In this example, the Tool runs with Python. Install dependencies before calling the Tool; an SDK call doesn't install or repair them.

A Tool's application error is returned as ordinary JSON; check its documented result fields, as the example does with `ok`. Input-schema, interpreter and other execution failures raise an exception. The SDK uses the CLI's structured `agentpm run --machine` interface, not its human-readable terminal output.

### Call a Node Tool from Python

Install the published [@zack/http-fetch@0.1.1](https://agentpackagemanager.com/tools/af5f8bac-47b6-44f8-878e-171c6e842392/v0.1.1/overview), then save `node_tool.py`. This example reads JSON from an inline data URL, so it needs no server or credentials.

```bash
agentpm install @zack/http-fetch@0.1.1
```

**node_tool.py**

File: `node_tool.py` · SHA-256: `3fba11c1a374a3dd3dc87e7da3fc1e146194ca79c7879854c1dde03ac7389810`

```python
import json

from agentpm import load

fetch = load("@zack/http-fetch@0.1.1")
output = fetch(
    {
        "url": "data:application/json,%7B%22name%22%3A%22Ada%22%7D",
        "response_type": "json",
    }
)
if not output["ok"]:
    raise RuntimeError(str(output.get("error")))
print(json.dumps(output["body_json"]))
```

```bash
python node_tool.py
```

Output:

```json
{ "name": "Ada" }
```

Python receives the JSON returned by the installed Node Tool. Node 20+ must be available to execute it.

## 2. Inspect an Agent Package and every kind

Install [@zack/devwork-copilot@0.1.11](https://agentpackagemanager.com/agents/3199cd1c-dfe1-4f08-92a9-fdebef838c86/v0.1.11/overview) in the same workspace:

```bash
agentpm install @zack/devwork-copilot@0.1.11
```

`load_agent` reads the installed definition and its exact dependency refs from `agent.lock`. Each Component has its own loading surface:

| Component               | Loader           | What you can use                                                            |
| ----------------------- | ---------------- | --------------------------------------------------------------------------- |
| **Tool**                | `load`           | The callable and, with metadata enabled, its input/output schemas.          |
| **Skill**               | `load_skill`     | Instructions, references, scripts and inherited Tool refs.                  |
| **Knowledge**           | `load_knowledge` | Mode, document paths and corpus/vector paths when declared.                 |
| **Memory Blueprint**    | `load_memory`    | Spaces and resolved record contracts; read one with `load_memory_contract`. |
| **Instruction Profile** | `load_profile`   | Identity, objectives and communication guidance.                            |
| **Loop**                | `load_loop`      | Entry phase, phases and transitions.                                        |

Save `inspect_package.py`. It uses each ref's selected version rather than asking for the latest release:

**inspect_package.py**

File: `inspect_package.py` · SHA-256: `2aba5b389bfc9f5689f3eb2bf675862deb205577cdb22aa9215f95c465aa0c18`

```python
"""Inspect installed definitions without executing their capabilities."""

import json
from pathlib import Path
from typing import Any

from agentpm import (
    load,
    load_agent,
    load_knowledge,
    load_loop,
    load_memory,
    load_memory_contract,
    load_profile,
    load_skill,
)

agent = load_agent("@zack/devwork-copilot@0.1.11")


def spec(reference):
    """Keep the exact version selected by this Agent Package's lock graph."""
    return f'{reference["name"]}@{reference["version"]}'


output: dict[str, Any] = {
    "tools": [],
    "skills": [],
    "knowledge": [],
    "memory": [],
    "profiles": [],
}
for ref in agent["resolvedTools"]:
    if not ref["manifestPath"]:
        raise RuntimeError(f"Not installed: {spec(ref)}")
    manifest = json.loads(Path(ref["manifestPath"]).read_text(encoding="utf-8"))
    item = {"ref": spec(ref), "inputs": list(manifest["inputs"]["properties"])}
    try:
        tool = load(spec(ref), with_meta=True)
        item["callable"] = callable(tool["func"])
    except ValueError as error:
        # Required Tool credentials are checked even when requesting metadata.
        item["loadError"] = str(error)
    output["tools"].append(item)

for ref in agent["resolvedSkills"]:
    skill = load_skill(spec(ref))
    output["skills"].append(
        {
            "ref": spec(ref),
            "instructions": next(
                (
                    line
                    for line in skill["entrypointContent"].splitlines()
                    if line.startswith("# ")
                ),
                None,
            ),
            "references": skill["references"],
            "inheritedTools": [spec(tool) for tool in skill["resolvedTools"]],
        }
    )

for ref in agent["resolvedKnowledge"]:
    data = load_knowledge(spec(ref))
    output["knowledge"].append(
        {
            "ref": spec(ref),
            "mode": data["knowledge"]["mode"],
            "chunks": str(Path(data["chunksPath"]).relative_to(data["root"]))
            if data["chunksPath"]
            else None,
            "contextDocuments": len(data["documentPaths"]),
        }
    )

for ref in agent["resolvedMemory"]:
    data = load_memory(spec(ref))
    first = next(iter(data["contracts"]), None)
    schema = (
        load_memory_contract(
            data, space=first["space"], record_type=first["recordType"]
        )
        if first
        else None
    )
    output["memory"].append(
        {
            "ref": spec(ref),
            "spaces": list(data["memory"]["spaces"]),
            "contracts": len(data["contracts"]),
            "schemaType": schema.get("type") if schema else None,
        }
    )

for ref in agent["resolvedProfiles"]:
    data = load_profile(spec(ref))
    output["profiles"].append(
        {
            "ref": spec(ref),
            "role": data["profile"].get("identity", {}).get("role"),
        }
    )

ref = agent["resolvedLoop"]
loop = load_loop(spec(ref)) if ref else None
output["loop"] = (
    {
        "ref": spec(ref),
        "entryPhase": loop["loop"]["entry_phase"],
        "phases": [phase["id"] for phase in loop["loop"]["phases"]],
    }
    if loop
    else None
)
print(json.dumps(output, indent=2))
```

```bash
python inspect_package.py
```

This Agent Package resolves to:

| Component               | Selected release                       | Useful content                                                   |
| ----------------------- | -------------------------------------- | ---------------------------------------------------------------- |
| **Tool**                | `@zack/summarize-text@0.1.11`          | `text` and `max_words` inputs.                                   |
| **Skill**               | `@zack/issue-triage-playbook@0.1.1`    | Instructions and the inherited `@zack/github-issues@0.1.2` Tool. |
| **Knowledge**           | `@zack/devwork-maintainer-guide@0.1.1` | Vector corpus and an empty context-document list.                |
| **Memory Blueprint**    | `@zack/devwork-maintainer-state@0.1.1` | Three spaces and three resolved contracts.                       |
| **Instruction Profile** | `@zack/devwork-maintainer-style@0.1.1` | Repository maintainer role and communication guidance.           |
| **Loop**                | `@zack/devwork-triage-loop@0.1.1`      | The `inspect-issue` entry phase and two later phases.            |

**Inspection output without Tool credentials**

File: `inspection-output.json` · SHA-256: `ccef156dad92b98d2cf8099f22d9979ae656b54999aded730527c5fed1ccb7af`

```json
{
  "tools": [
    {
      "ref": "@zack/summarize-text@0.1.11",
      "inputs": [
        "text",
        "max_words"
      ],
      "loadError": "Missing environment variable: OPENAI_API_KEY. OPENAI_API_KEY is required and has no default value."
    }
  ],
  "skills": [
    {
      "ref": "@zack/issue-triage-playbook@0.1.1",
      "instructions": "# Issue Triage Playbook",
      "references": [
        "references/tool-contract.md",
        "references/triage-decision-cues.md",
        "references/examples.md"
      ],
      "inheritedTools": [
        "@zack/github-issues@0.1.2"
      ]
    }
  ],
  "knowledge": [
    {
      "ref": "@zack/devwork-maintainer-guide@0.1.1",
      "mode": "vector",
      "chunks": "knowledge/chunks.jsonl",
      "contextDocuments": 0
    }
  ],
  "memory": [
    {
      "ref": "@zack/devwork-maintainer-state@0.1.1",
      "spaces": [
        "maintainer_profile",
        "active_work_threads",
        "follow_up_notes"
      ],
      "contracts": 3,
      "schemaType": "object"
    }
  ],
  "profiles": [
    {
      "ref": "@zack/devwork-maintainer-style@0.1.1",
      "role": "Repository maintainer copilot"
    }
  ],
  "loop": {
    "ref": "@zack/devwork-triage-loop@0.1.1",
    "entryPhase": "inspect-issue",
    "phases": [
      "inspect-issue",
      "draft-comment",
      "resolve-or-handoff"
    ]
  }
}
```

The script reads the Tool's manifest even when its required `OPENAI_API_KEY` is absent. In that case `load` reports the missing credential; nothing invokes the summarization Tool. If you have already set the key, the script reports a callable instead, without making a model request.

An empty ref array means that kind isn't present in the selected graph; a missing Loop is `None`. The script handles both. Missing installed files or an unavailable requested version are errors: install the declared dependencies before inspecting them. Loaders don't download replacements.

### Use the content in your own application

Save `application.py` in this workspace. It reads the installed Skill's instructions and invokes the deterministic JSON Tool from the first example:

**application.py**

File: `application.py` · SHA-256: `fc910d11450596232a8aae78a81018b0093d45b244f7f71f6ecedd910109693c`

```python
"""Let a custom application choose how to use installed content."""

import json

from agentpm import load, load_agent, load_skill

agent = load_agent("@zack/devwork-copilot@0.1.11")
ref = next(iter(agent["resolvedSkills"]), None)
if not ref:
    raise RuntimeError("This application needs a Skill to inspect.")
skill = load_skill(f'{ref["name"]}@{ref["version"]}')
transform = load("@zack/json-transform@0.1.2")

# This application chooses the operation; it does not start the authored Loop.
result = transform(
    {
        "input": {"issue": {"title": "Search filters hide results"}},
        "operations": [{"op": "pluck", "path": "issue.title", "as": "title"}],
    }
)
if not result["ok"]:
    raise RuntimeError(str(result.get("error")))
print(
    json.dumps(
        {
            "skill": f'{ref["name"]}@{ref["version"]}',
            "instructionCharacters": len(skill["entrypointContent"]),
            "result": result["result"],
        }
    )
)
```

```bash
python application.py
```

The result contains `title: "Search filters hide results"`, alongside the Skill identity and instruction length. A framework can place `entrypointContent` in its instruction context and expose the Tool callable through its own interface.

Your application chooses how to use that content. Loading a Loop doesn't execute its phases, loading Knowledge doesn't perform retrieval, and loading a Memory Blueprint doesn't create storage. Use Harness when you want AgentPM's reference Runner to interpret the supported execution contracts.

## 3. Host Harness from Python

`HarnessClient` lets your application control Harness through structured JSON messages: register services, check readiness, start or cancel a Run, and receive events and reports.

The maintained [Python SDK-hosted Harness example](https://github.com/agentpm-dev/agentpm-examples/tree/main/app-harness-sdk-host-python) provides the pattern below. Its local Agent Package uses published [@zack/react-loop@0.1.0](https://agentpackagemanager.com/loops/29e07d82-7f2e-4f11-a89a-69d37c103f01/v0.1.0/overview).

Create a separate `sdk-host` directory. Keep the Python virtual environment above active. Save these three files inside it. This deterministic model needs no API key and makes no external model request.

**agent.json**

File: `agent.json` · SHA-256: `52d1836258f03cce494f993370e060c7f609c69bf7bcaea1b90498a783867f0e`

```json
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "agent",
  "name": "sdk-host-example",
  "version": "0.1.0",
  "description": "A deterministic application-hosted Agent Package.",
  "tools": [],
  "skills": [],
  "knowledge": [],
  "memory": [],
  "profiles": [],
  "loop": {
    "name": "@zack/react-loop",
    "version": "0.1.0"
  }
}
```

**agentpm.sdk.harness.json**

File: `agentpm.sdk.harness.json` · SHA-256: `749ea2ff7b85050168793a2992359965e3de994fea91773c0bedf9d60acffc70`

```json
{
  "version": 1,
  "model": {
    "provider": "session-model",
    "model": "deterministic-session"
  },
  "providers": {
    "models": {
      "session-model": {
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
  "hooks": {
    "implementations": {
      "session-hook": {
        "implementation": {
          "type": "host"
        }
      }
    },
    "bindings": [
      {
        "hook": "before_model_request",
        "implementation": "session-hook"
      }
    ]
  },
  "runtime": {
    "limits": {
      "max_steps": 6,
      "max_model_calls_per_phase": 3
    }
  },
  "trace": {
    "level": "normal",
    "content": "redacted"
  }
}
```

**host.py**

File: `host.py` · SHA-256: `709a0a3b898879b4ec456af09263565dda91a3a7d56bd502f96cf068ff796d47`

```python
"""Host one deterministic Harness Run with explicit callbacks and cleanup."""

import json
import signal
import sys
import threading
from pathlib import Path

from agentpm import HarnessClient

client = HarnessClient(config_path="agentpm.sdk.harness.json")
events = []
callbacks = []


def model(payload):
    """Follow react-loop's outcomes without an external model request."""
    request = payload.get("request", payload)
    phase = request.get("phase_id")
    if phase is None:
        nested = request.get("phase", {})
        phase = nested.get("phase_id") or nested.get("id")
    usage = {"input_tokens": 0, "output_tokens": 0, "total_tokens": 0}
    if phase == "act":
        return {
            "assistant_content": "The approved action phase completed.",
            "actions": [],
            "usage": usage,
            "finish_reason": "stop",
        }
    if phase not in {"reason", "reflect"}:
        raise RuntimeError(f"Unexpected phase: {phase}")
    return {
        "assistant_content": None,
        "actions": [
            {
                "id": f"finish-{phase}",
                "action": {
                    "type": "phase_completion",
                    "outcome": "act" if phase == "reason" else "complete",
                    "output": {"summary": "The local SDK host completed its task."},
                },
            }
        ],
        "usage": usage,
        "finish_reason": "tool_calls",
    }


def before_model(_payload):
    """Allow the model request and record that the Hook was called."""
    callbacks.append("before_model_request")
    return {"decision": "continue"}


def approve(_request):
    """Approve this example; a real host should apply its own policy."""
    callbacks.append("approve-next-action")
    return "approve"


def cancel(_signum, _frame):
    """Request cancellation; the main thread still saves and shuts down."""
    client.cancel_run()


def collect_events():
    """Consume events while the main thread waits for the Run result."""
    events.extend(client.events())


client.register_model_provider(
    "session-model",
    model,
    {
        "model": "deterministic-session",
        "context_window_tokens": 8000,
    },
)
client.on_before_model_request(before_model, registry_id="session-hook")
client.on_approval(approve)
signal.signal(signal.SIGINT, cancel)
capture = Path("capture")
capture.mkdir(exist_ok=True)
collector = threading.Thread(target=collect_events, daemon=True)
try:
    client.initialize()
    collector.start()
    preflight = client.preflight()
    (capture / "preflight.json").write_text(json.dumps(preflight, indent=2))
    if preflight.get("report", {}).get("status") not in {
        "ready",
        "ready_with_warnings",
    }:
        raise RuntimeError("Preflight is not ready; inspect capture/preflight.json")
    result = client.run("Check this local SDK host.")
    (capture / "result.json").write_text(json.dumps(result, indent=2))
    print(
        json.dumps(
            {
                "status": result["status"],
                "terminal": result["report"]["terminal_status"],
                "phases": [
                    phase["phase_id"] for phase in result["report"]["phase_summaries"]
                ],
            }
        )
    )
except RuntimeError as error:
    (capture / "error.json").write_text(
        json.dumps(
            {
                "code": getattr(error, "code", None),
                "message": str(error),
            },
            indent=2,
        )
    )
    print(error, file=sys.stderr)
    raise SystemExit(1) from error
finally:
    client.shutdown()
    if collector.is_alive():
        collector.join(timeout=5)
    (capture / "events.jsonl").write_text(
        "".join(json.dumps(event) + "\n" for event in events)
    )
    (capture / "callbacks.json").write_text(json.dumps(callbacks, indent=2))
```

Install the local Agent Package's Loop, then run the host:

```bash
agentpm lint
agentpm install
python host.py
```

Output:

```json
{
  "status": "ended",
  "terminal": "ended",
  "phases": ["reason", "act", "reflect"]
}
```

The host registers its model, before-model Hook and approval callback before preflight. It explicitly approves this example's checkpoint, then runs the three phases and shuts down the Session in `finally`.

Inspect `capture/result.json` for the report and terminal status, `capture/events.jsonl` for events, and `capture/callbacks.json` for the Hook and approval calls. The report's `trace_path` identifies the CLI's per-Run trace.

Ctrl-C requests cancellation through `cancel_run`; the host still saves its events and shuts down. An interrupted Run can raise an error instead of returning a report; inspect `capture/error.json` in that case.

A real application's approval policy should decide whether each requested action is authorized.

For the relationship between these events, phases and reports, continue to [Understand Runs](/docs/v0.2/run/understand-runs).

## Next

Compare [Node integration](/docs/v0.2/run/node), configure [Harness services](/docs/v0.2/run/configure-harness), or look up the [Python SDK reference](/docs/v0.2/reference/sdk/python) for detailed APIs.
