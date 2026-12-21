"""Extract the authored example pairs and verify types and actual SDK execution.

Real CLI lifecycle cases and synthetic callback-transport cases are explicitly
separated in the receipts. No installs, external models or production services.
"""

import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import tempfile
import textwrap
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument(
    "--node-package",
    type=Path,
    default=Path("/tmp/m17c-batch6-runtime/node_modules/@agentpm/sdk"),
)
parser.add_argument("--python", default="/tmp/m17c-batch6-python-sdk/bin/python")
parser.add_argument("--cli", default="/opt/homebrew/bin/agentpm")
args = parser.parse_args()
out = Path(__file__).resolve().parent
w = next(p for p in out.parents if (p / "agentpm-api").is_dir())
root = Path(tempfile.mkdtemp(prefix="harness-expanded-examples-"))
doc = w / "agentpm-api/docs/v0.2/reference/sdk/harness.mdx"
source = doc.read_text()
node_package = args.node_package.resolve()
python = args.python
fixture = w / "agentpm-api/docs/v0.2/_fixtures/sdk-integration"
env = {
    k: v
    for k, v in os.environ.items()
    if not any(
        t in k.upper()
        for t in ("TOKEN", "SECRET", "PASSWORD", "OPENAI", "ANTHROPIC", "PYTHONPATH")
    )
}
env.update(AGENTPM=args.cli, AGENTPM_NO_TELEMETRY="1", AGENTPM_TELEMETRY="0")
assert json.loads((node_package / "package.json").read_text())["version"] == "0.1.18"
assert (
    subprocess.check_output(
        [
            python,
            "-c",
            "import importlib.metadata; print(importlib.metadata.version('agentpm'))",
        ],
        text=True,
    ).strip()
    == "0.1.18"
)
blocks = {
    (lang, title): body
    for lang, title, body in re.findall(
        r'```(typescript|python) title="([^"]+)"\n(.*?)\n```', source, re.S
    )
}
# These are the authored examples, not declaration-only blocks or hidden copies.
cases = {
    "Create a configured client": "construction",
    "Start another Run": "real-cli",
    "Handle an idle Memory operation": "real-cli",
    "Observe Run events": "real-cli",
    "Read buffered events": "real-cli",
    "Register a model host": "real-cli",
    "Register an embedding host": "transport:embedding",
    "Register a Knowledge host": "transport:knowledge",
    "Register a Memory host": "transport:memory",
    "Inspect host registrations": "real-cli",
    "Reject a Tool call": "transport:hook",
    "Register an approval policy": "transport:approval",
    "Cancel an active Run": "real-cli",
    "Close a Session": "real-cli",
    "Serve a Knowledge process": "process:knowledge",
    "Serve a Memory process": "process:memory",
}
results = []


def run(name, argv, cwd, overrides=None, stdin=None):
    p = subprocess.run(
        argv,
        cwd=cwd,
        env={**env, **(overrides or {})},
        input=stdin,
        capture_output=True,
        text=True,
        timeout=45,
    )
    result = dict(
        name=name,
        argv=[str(x) for x in argv],
        cwd=str(cwd),
        exit=p.returncode,
        stdout=p.stdout,
        stderr=p.stderr,
    )
    results.append(result)
    (out / "expanded-example-checks.json").write_text(
        json.dumps(results, indent=2) + "\n"
    )
    assert p.returncode == 0, result
    return p


# Extract the guide's actual deterministic callback to supply documented context.
extract_js = """import fs from 'node:fs'; import ts from './agentpm-sdk-node/node_modules/typescript/lib/typescript.js';
const text=fs.readFileSync(process.argv[1],'utf8');const file=ts.createSourceFile('host.js',text,ts.ScriptTarget.Latest,true);let handler;
function walk(n){if(ts.isCallExpression(n)&&n.expression.getText(file)==='client.registerModelProvider')handler=n.arguments[1].getText(file);ts.forEachChild(n,walk)}walk(file);process.stdout.write(handler);"""
model_js = subprocess.check_output(
    ["node", "--input-type=module", "-e", extract_js, str(fixture / "host.mjs")],
    cwd=w,
    text=True,
)
node_prefix = (fixture / "host.mjs").read_text().split('fs.mkdirSync("capture"')[0]
node_prefix = node_prefix.replace(
    'import { HarnessClient } from "@agentpm/sdk";',
    'import { HarnessClient, HarnessProtocolError, serveKnowledgeRuntimeProcess, serveMemoryRuntimeProcess } from "@agentpm/sdk";',
)
node_prefix += "\nconst modelHandler = " + model_js + ";\n"
python_prefix = (fixture / "host.py").read_text().split('capture = Path("capture")')[0]
python_prefix = python_prefix.replace(
    "from agentpm import HarnessClient",
    "from agentpm import HarnessClient, HarnessProtocolError, serve_knowledge_runtime_process, serve_memory_runtime_process\nfrom concurrent.futures import ThreadPoolExecutor",
)
python_prefix += "\nmodel_handler = model\n"
node_context = """
const memoryCapabilities = {descriptor: {space_models: ["collection"], retrieval_modes: ["filter"]}};
const memoryHandler = (method, payload) => {
  if (method !== "count") throw new Error("This test context only exercises count");
  const request = payload.request;
  return {ok:true, package:request.package, package_version:request.package_version, space:request.space, count:2};
};
const knowledgeCapabilities = {modes:["context_document"],features:[]};
const knowledgeHandler = (request) => ({ok:true,package:request.package,version:request.version,mode:request.mode,document:request.document,content:"Local fixture context."});
"""
python_context = """
memory_capabilities = {"descriptor": {"space_models": ["collection"], "retrieval_modes": ["filter"]}}
def memory_handler(method, payload):
    if method != "count":
        raise RuntimeError("This test context only exercises count")
    request = payload["request"]
    return {"ok": True, "package": request["package"], "package_version": request["package_version"], "space": request["space"], "count": 2}
knowledge_capabilities = {"modes": ["context_document"], "features": []}
def knowledge_handler(request):
    return {"ok": True, "package": request["package"], "version": request["version"], "mode": request["mode"], "document": request["document"], "content": "Local fixture context."}
"""
imports_ts = f"""import {{HarnessClient, HarnessProtocolError, serveKnowledgeRuntimeProcess, serveMemoryRuntimeProcess,
 type ModelProviderHandler, type MemoryRuntimeHandler, type MemoryProviderCapabilities,
 type KnowledgeRuntimeHandler, type KnowledgeProviderCapabilities}} from "{node_package}/dist/index.js";
declare const client: HarnessClient;
declare const modelHandler: ModelProviderHandler;
declare const memoryHandler: MemoryRuntimeHandler;
declare const memoryCapabilities: MemoryProviderCapabilities;
declare const knowledgeHandler: KnowledgeRuntimeHandler;
declare const knowledgeCapabilities: KnowledgeProviderCapabilities;
declare const modelStarted: Promise<void>;
"""
ts_files = []
for index, title in enumerate(cases):
    body = blocks[("typescript", title)]
    target = root / f"example-{index}.ts"
    preamble = "" if title == "Create a configured client" else imports_ts
    target.write_text(
        preamble
        + body.replace('"@agentpm/sdk"', f'"{node_package}/dist/index.js"')
        + "\nexport {};\n"
    )
    ts_files.append(target)
run(
    "all-16-pairs-strict-typescript",
    [
        w / "agentpm-sdk-node/node_modules/.bin/tsc",
        "--noEmit",
        "--strict",
        "--target",
        "es2022",
        "--module",
        "esnext",
        "--moduleResolution",
        "bundler",
        "--skipLibCheck",
        "--types",
        "node",
        "--typeRoots",
        w / "agentpm-sdk-node/node_modules/@types",
        *ts_files,
    ],
    root,
)
# Emit the original TypeScript fragments for Node execution, removing only TS syntax.
(root / "snippets.json").write_text(
    json.dumps({title: blocks[("typescript", title)] for title in cases})
)
transpile = """import fs from 'node:fs';import ts from './agentpm-sdk-node/node_modules/typescript/lib/typescript.js';const p=process.argv[1];let d=JSON.parse(fs.readFileSync(p,'utf8'));for(const k of Object.keys(d))d[k]=ts.transpileModule(d[k],{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;fs.writeFileSync(p,JSON.stringify(d));"""
subprocess.run(
    ["node", "--input-type=module", "-e", transpile, str(root / "snippets.json")],
    cwd=w,
    check=True,
)
js_blocks = json.loads((root / "snippets.json").read_text())
expected_callbacks = {
    "embedding": [1, 0, 0],
    "knowledge": {
        "ok": True,
        "package": "@fixture/docs",
        "version": "1.0.0",
        "mode": "context_document",
        "document": "context.md",
        "content": "Local fixture context.",
    },
    "memory": {
        "ok": True,
        "package": "@fixture/memory",
        "package_version": "1.0.0",
        "space": "notes",
        "count": 2,
    },
    "hook": {
        "decision": "reject",
        "reason": "Tool execution is disabled in this fixture.",
    },
    "approval": {"decision": "deny"},
}
for index, (title, category) in enumerate(cases.items()):
    for lang, ext, exe in [("node", "mjs", "node"), ("python", "py", python)]:
        cwd = root / f"{index}-{lang}"
        cwd.mkdir()
        (cwd / "node_modules/@agentpm").mkdir(parents=True)
        (cwd / "node_modules/@agentpm/sdk").symlink_to(node_package)
        snippet = js_blocks[title] if lang == "node" else blocks[("python", title)]
        before, after, input_frames, extra_env = "", "", None, {}
        if category == "construction":
            program = snippet + (
                "\nif(client.child !== null) throw new Error('Constructor spawned CLI');\nif(client.options.configPath !== 'agentpm.harness.json') throw new Error('Option lost');\nconsole.log('not-started');\n"
                if lang == "node"
                else "\nassert client._process is None\nassert client.config_path == 'agentpm.harness.json'\nprint('not-started')\n"
            )
        elif category.startswith("process:"):
            role = category.split(":")[1]
            program = (
                "import {serveKnowledgeRuntimeProcess,serveMemoryRuntimeProcess} from '@agentpm/sdk';\n"
                + node_context
                if lang == "node"
                else "from agentpm import serve_knowledge_runtime_process, serve_memory_runtime_process\n"
                + python_context
            ) + snippet
            request = (
                {
                    "package": "@fixture/docs",
                    "version": "1.0.0",
                    "mode": "context_document",
                    "document": "context.md",
                }
                if role == "knowledge"
                else {
                    "package": "@fixture/memory",
                    "package_version": "1.0.0",
                    "space": "notes",
                    "scope": {"user": "fixture-user"},
                    "now": "2026-12-20T00:00:00Z",
                }
            )
            input_frames = (
                "\n".join(
                    json.dumps(f)
                    for f in [
                        dict(
                            protocol="agentpm-service",
                            version=1,
                            kind="initialize",
                            id="init",
                            service=role,
                        ),
                        dict(
                            protocol="agentpm-service",
                            version=1,
                            kind="request",
                            id="request",
                            service=role,
                            method="retrieve" if role == "knowledge" else "count",
                            payload={"request": request},
                        ),
                    ]
                )
                + "\n"
            )
        else:
            if category.startswith("transport:"):
                role = category.split(":")[1]
                script = str(out / "example_machine_fixture.py")
                prefix = (
                    "import {HarnessClient} from '@agentpm/sdk';\nconst client=new HarnessClient({agentpmPath:"
                    + json.dumps(python)
                    + ",args:"
                    + json.dumps([script, role])
                    + "});\n"
                    + node_context
                    if lang == "node"
                    else "import json\nfrom agentpm import HarnessClient\nclient=HarnessClient(agentpm_path="
                    + repr(python)
                    + ",args="
                    + repr([script, role])
                    + ")\n"
                    + python_context
                )
                extra_env["HARNESS_EXAMPLE_CAPTURE"] = str(cwd / "registration.json")
                after = (
                    "\nawait client.initialize();\nconst done = await client.waitForEvent(e=>e.event_type==='fixture_callback_done');\nconsole.log('CALLBACK '+JSON.stringify(done.payload));\n"
                    if lang == "node"
                    else "\nclient.initialize()\ndone=client.wait_for_event(lambda e:e.get('event_type')=='fixture_callback_done')\nprint('CALLBACK '+json.dumps(done['payload']))\n"
                )
                # Memory registration already initializes; do not initialize twice.
                if title == "Register a Memory host":
                    after = after.replace("await client.initialize();", "").replace(
                        "client.initialize()", ""
                    )
            else:
                for name in ("agent.json", "agentpm.sdk.harness.json"):
                    shutil.copyfile(fixture / name, cwd / name)
                shutil.copyfile(out / "fixture-agent.lock", cwd / "agent.lock")
                target = cwd / ".agentpm/loops/zack/react-loop/0.1.0"
                target.mkdir(parents=True)
                shutil.copyfile(out / "fixture-loop-agent.json", target / "agent.json")
                shutil.copyfile(out / "fixture-loop-readme.md", target / "README.md")
                prefix = node_prefix if lang == "node" else python_prefix
                if title in (
                    "Handle an idle Memory operation",
                    "Inspect host registrations",
                    "Close a Session",
                ):
                    before = (
                        "await client.initialize();\n"
                        if lang == "node"
                        else "client.initialize()\n"
                    )
                if title == "Close a Session":
                    after = (
                        "\nif(client.child !== null) throw new Error('stop did not release the child');\n"
                        if lang == "node"
                        else "\nassert client._process is None\n"
                    )
                if title == "Observe Run events" and lang == "node":
                    after = "\nif(client.emitter.listenerCount('event') !== 1) throw new Error('listener was not removed');\n"
                if title == "Read buffered events":
                    before = (
                        "await client.run('Prepare buffered events.');\n"
                        if lang == "node"
                        else "client.run('Prepare buffered events.')\n"
                    )
                if title == "Cancel an active Run":
                    prefix += (
                        "let markStarted;\nconst modelStarted=new Promise(resolve=>{markStarted=resolve});\nclient.registerModelProvider('session-model',async payload=>{markStarted();await new Promise(resolve=>setTimeout(resolve,700));return modelHandler(payload)},{model:'deterministic-session',context_window_tokens:8000});\n"
                        if lang == "node"
                        else "import time\nmodel_started=threading.Event()\ndef paused_model(payload):\n    model_started.set()\n    time.sleep(0.7)\n    return model_handler(payload)\nclient.register_model_provider('session-model',paused_model,{'model':'deterministic-session','context_window_tokens':8000})\n"
                    )
            program = prefix + (
                "\ntry {\n"
                + before
                + snippet
                + after
                + "\n} finally {try {await client.shutdown()} finally {client.stop()}}\n"
                if lang == "node"
                else "\ntry:\n"
                + textwrap.indent(before + snippet + "\n" + after, "    ")
                + "\nfinally:\n    try:\n        client.shutdown()\n    finally:\n        client.stop()\n"
            )
        path = cwd / ("example." + ext)
        path.write_text(program)
        result = run(
            title + ":" + lang + ":" + category,
            [exe, path],
            cwd,
            extra_env,
            input_frames,
        )
        if category.startswith("transport:"):
            role = category.split(":")[1]
            payload = json.loads(
                next(
                    line[9:]
                    for line in result.stdout.splitlines()
                    if line.startswith("CALLBACK ")
                )
            )
            assert payload == expected_callbacks[role], (title, lang, payload)
            registration = json.loads((cwd / "registration.json").read_text())[0]
            assert registration["role"] == role
            if role == "embedding":
                assert (
                    registration["capabilities"]["embedding_spaces"][0]["dimensions"]
                    == 3
                )
            if role == "knowledge":
                assert registration["capabilities"]["packages"][0]["ready"] is True
            if role == "hook":
                assert registration["hooks"] == ["before_tool_call"]
        elif category.startswith("process:"):
            role = category.split(":")[1]
            frames = [json.loads(line) for line in result.stdout.splitlines()]
            assert [f["kind"] for f in frames] == ["initialized", "response"]
            assert frames[0]["result"]["ready"] is True
            assert frames[1]["result"] == expected_callbacks[role]
        else:
            expected = {
                "Create a configured client": "not-started",
                "Start another Run": "ended",
                "Handle an idle Memory operation": "memory_operation_no_active_run",
                "Observe Run events": "run_completed",
                "Read buffered events": "run_completed",
                "Register a model host": "true" if lang == "node" else "True",
                "Inspect host registrations": (
                    "model true" if lang == "node" else "model True"
                ),
                "Cancel an active Run": "run_failed",
                "Close a Session": "",
            }[title]
            assert expected in result.stdout, (title, lang, expected, result.stdout)
        print(title, lang, category, "PASS", flush=True)

summary = dict(
    page_sha256=hashlib.sha256(doc.read_bytes()).hexdigest(),
    extracted_pairs=len(cases),
    strict_typescript_examples=len(cases),
    runtime_checks=2 * len(cases),
    cases=cases,
    assertions="constructor no spawn/options; real CLI outcomes/events/registration/cancellation; exact transport callback results/capabilities; process framing and results",
    cli=dict(
        path=args.cli,
        version=subprocess.check_output([args.cli, "--version"], text=True).strip(),
        sha256=hashlib.sha256(Path(args.cli).read_bytes()).hexdigest(),
    ),
    sdk_version="0.1.18",
    snippet_sha256={
        title: {
            lang: hashlib.sha256(blocks[(lang, title)].encode()).hexdigest()
            for lang in ("typescript", "python")
        }
        for title in cases
    },
    temporary_root=str(root),
)
(out / "expanded-example-summary.json").write_text(json.dumps(summary, indent=2) + "\n")
print(json.dumps(summary, indent=2))
