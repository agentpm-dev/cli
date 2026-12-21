# M17D command and prerequisite reuse register

Recorded 2026-12-21. These are source-backed editorial building blocks, not README
rewrites or new execution receipts. Prior M17C evidence is explicitly identified.
After drafts exist, verify any changed command in an isolated workspace through
the actual AgentPM CLI; do not generate installed state or lockfiles by hand.

## CLI installation and minimal authored definition

The current [CLI installation reference](../../../../../agentpm-api/docs/v0.2/reference/cli/install-cli.mdx)
and CLI source own the installer/package-manager commands:

```bash
brew tap agentpm-dev/tap
brew install agentpm
agentpm --version
```

```powershell
scoop bucket add agentpm https://github.com/agentpm-dev/scoop-bucket
scoop install agentpm
agentpm --version
```

Prerequisites: the selected package manager and a supported native CLI platform.
Do not infer Linux arm64/musl support or a new Windows/Homebrew installation test
from source inspection. Batch 9 A/E verified CLI source/help/parser behavior;
this inventory did not install package managers. Existing release evidence and
native CI are separate from fresh maintainer-machine installation acceptance.

For a minimal CLI README first use, reuse the default Agent Package scaffold:

```bash
mkdir my-agent
cd my-agent
agentpm init
agentpm lint
```

Expected: authored `agent.json` with `kind: "agent"`, supported `standard`, pinned
editor schema and a passing standalone definition check. No dependencies, account
or model key are needed for this authoring check. It does not execute an agent.
M17C CLI/scaffold verification already covers this path. The complete authored
execution journey belongs to the canonical Build guide.

Correction for the existing Template-authoring sequence, if retained in a draft:

```bash
agentpm init --kind template --name my-template --out-dir my-template
cd my-template
```

`--name` alone does not create/select that directory. This correction is checked
against `InitArgs` and `init`'s output-directory logic; a later retained multi-step
Template tutorial still needs its own selective clean-workspace check.

## Deterministic published Tool for both SDKs

Baseline actually used by Batch 9 D: released CLI **0.1.48**, published Node/Python
SDKs **0.1.18**, Python **3.11.16** for the Python Tool. Node requires **20+**.
Provenance-bearing locks need CLI **0.1.47+**; do not reduce that floor to the
older 0.1.43 Tool bridge floor. A compatible later version is acceptable, subject
to its documented compatibility. The exact versions here identify the receipt.

Start from a new consumer workspace and install through the CLI:

```bash
agentpm install @zack/json-transform@0.1.2
```

This installs a public deterministic Python Tool. It needs a compatible Python
interpreter even when called from Node. It needs neither an AgentPM account nor
a model API key. The SDK does not install missing packages or repair environments.

For Node consumer setup use the published npm package, not editable repository
development dependencies:

```bash
npm install @agentpm/sdk@0.1.18
```

The verified application body, saved as an ESM `example.mjs`:

```javascript
import { load } from '@agentpm/sdk';

const transform = await load('@zack/json-transform@0.1.2', {
  env: { OUTPUT_STYLE: 'compact' },
  timeoutMs: 30_000,
});
const result = await transform({
  input: { user: { name: 'Ada' } },
  operations: [{ op: 'pluck', path: 'user.name', as: 'name' }],
});
console.log(result);
```

```bash
node example.mjs
```

For Python use a Python 3.11+ virtual environment and the published PyPI package:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install agentpm==0.1.18
```

Activation above is Bash; Windows needs its shell's virtualenv activation. The
verified application body, saved as `example.py`:

```python
from agentpm import load

transform = load(
    '@zack/json-transform@0.1.2',
    env={'OUTPUT_STYLE': 'compact'},
    timeout=30.0,
)
result = transform({
    'input': {'user': {'name': 'Ada'}},
    'operations': [{'op': 'pluck', 'path': 'user.name', 'as': 'name'}],
})
print(result)
```

```bash
python example.py
```

Both observed results contain:

```json
{
  "applied_operations": ["pluck"],
  "ok": true,
  "result": { "name": "Ada" },
  "validation_errors": []
}
```

Python/Node console formatting differs; compare the data. `OUTPUT_STYLE` is a
non-secret environment-layering illustration, not an option this Tool promises
to use. A final minimal README can omit this option, but then verify that shorter
snippet as a draft instead of labeling it byte-identical to the captured example.

Original source: `agentpm-api/docs/v0.2/reference/environment.mdx`, plus
[actual result receipts](../m17c-batch9-d/sdk-example-receipts.json) and
[verification report](../../m17c-batch9-d-verification.md). This inventory reuses
those executions; it does not claim fresh SDK installs or a paid model call.
The published SDK package links are
[@agentpm/sdk](https://www.npmjs.com/package/@agentpm/sdk) and
[agentpm](https://pypi.org/project/agentpm/).

## Guided Agent Package / Template material

Use the existing Try, Build and Start from a Template canonical sources and
edition-pinned recipe IR. Do not copy one selected package's instructions onto
another or reconstruct a new independent README tutorial.

The current Template selection's tested generation command is:

```bash
agentpm new @zack/cli-automation-worker@0.1.1 my-project --var 'project_name=my-project' --var 'workflow_label=Daily Brief'
cd my-project
```

This scaffolds an owned application using standalone Tools, not necessarily an
Agent Package. Separate generation, deterministic scaffold tests and the later
model-backed summarization command's credential requirement. The OpenAI key is
for applicable execution, not public browsing/installation.

**Release dependency:** released CLI 0.1.48 had the known `new` managed-Python
setup issue. M17C verified a corrected local candidate; the coordinated release
must establish the actual released minimum before a new README promises that
complete first-run path. The same distinction applies to corrected Run identity.
Do not relabel a local candidate as the already-released CLI.

Batch 7 covers eleven actual Template generations, source apps, installed Tool
checks and scoped deterministic provider fixtures. Its exact 46-entry catalog
metadata and current-source comparisons are in
[the reconciliation](batch7-reconciliation.json). Published Template READMEs and
payload files remain excluded from M17D updates.

## Existing contributor and private maintainer workflows

Reuse each repo's actual guidance and CI rather than inventing a new pipeline:

| Repository         | Existing source of commands                                                                      | Verification boundary                                                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| CLI                | `rust-toolchain.toml` (1.89.0), root contributing section, `scripts/README.md`, CI               | Keep cargo fmt/clippy/test and APDS probes; no new Rust run for this audit.                                                               |
| Node SDK           | `package.json` scripts, root development/contributor verification, CI                            | pnpm install/build/test/lint/format; native Tool checks require the stated CLI/uv/Python variables. Retain conditional skips honestly.    |
| Python SDK         | `pyproject.toml`, pre-commit config, root contributor verification, CI                           | Editable `.[dev]` belongs here, not in the consumer Quick Start. Keep Black/Ruff/mypy/pytest and native integration scope.                |
| Examples           | Per-source README/scripts and Batch 7 receipts                                                   | Use agentpm for installs, frozen replay and generation. SDK package-manager setup is separate. Do not repeat all external/paid workflows. |
| Registry (private) | Root README, requirements files, operations/docs-platform.md, config/README.md, configured hooks | Install requirements-test.txt before pytest. Validate future clean-checkout edits separately; no private values exported here.            |
| Website (private)  | package.json, root README, docs fixture/browser scripts and CI                                   | pnpm typecheck/lint/test/build and scoped browser checks; protected preview is separate from public latest.                               |

Existing tests/CI results are prior evidence. This preparation task adds no runtime
behavior and does not report a newly run six-repository suite.
