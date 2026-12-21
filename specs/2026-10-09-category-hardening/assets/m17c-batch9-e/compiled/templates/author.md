# Author a Template

You have a useful project setup with files, configuration and dependencies, and you want someone else to start from it without recreating everything by hand. A **Template** lets you package that starting point so `agentpm new` can generate a *new, editable project* for each consumer.

This guide creates a small **Tool-based starter**, not a Harness-driven Agent. It uses one published, model-free document conversion Tool to demonstrate how a Template can prepare real AgentPM dependencies without requiring a model API key. The example below was checked with AgentPM CLI 0.1.48 and Python 3.13, including generation, strict lint and actual Tool execution.

Before authoring, see [Use a Template](/docs/v0.2/templates/use) for the concept and [Generated workspace anatomy](/docs/v0.2/templates/workspace) for what consumers receive.

## What you'll build

You'll author a Template named `review-notes-starter`. A consumer will generate a project containing a sample HTML note and a small Python script that invokes the installed [@zack/document-convert@0.1.1](https://agentpackagemanager.com/tools/9462ad49-3ce6-4626-888f-f2ce446f940f/v0.1.1/overview) Tool to convert it to Markdown, then prints the result.

The Template source and consumer output are different:

| Template source (you publish) | Generated project (someone owns) |
|---|---|
| `agent.json` defines a `kind: "template"` artifact | A **new** `agent.json` defines the generated workspace |
| `template/` contains files to copy/render | Those files appear at the project root |
| `README.md` explains the Template to consumers | `README.md` comes from `template/README.md` and explains the project |
| Variables and dependency declarations live in the Template manifest | Rendered values, installed dependencies, `agent.lock` and origin/workspace metadata live in the consumer project |

## 1. Scaffold the Template package

Use a current AgentPM CLI and a Python 3.11+ interpreter available as `python3`. The commands below use a Bash-compatible shell. Public dependency installation needs no AgentPM account, and this example makes no model requests.

```bash
mkdir review-notes-starter
cd review-notes-starter
agentpm init --kind template --name review-notes-starter --description "Starter workspace for reviewing local notes"
```

`agentpm init --kind template` creates the *Template package*, including its manifest and a starter scaffold directory. It does **not** generate a consumer's root `agent.json` inside `template/`.

## 2. Define the source files

Complete the source layout below. The comments distinguish what `agentpm init` created from what you add or replace in this guide. Files under `template/` become the generated project's files.

```text wrap=false
review-notes-starter/    # directory created in step 1
  agent.json             # created by init; replace in step 3
  README.md              # add: describes the Template package
  template/              # created by init
    README.md            # created by init; replace below
    inputs/              # add this directory
      notes.html         # add using the example below
    scripts/             # add this directory
      show-notes.py      # add using the example below
```

`template/inputs/notes.html`:

```html
<h1>Daily handoff</h1>
<p>The nightly import failed. Check the source format and rerun the import
after confirming the corrected input.</p>
```

`template/README.md` (this becomes the consumer project's README):

````markdown
# {{ project_name }}

A local HTML-to-Markdown note converter generated with AgentPM.

The generated project has the document-convert Tool installed.
Review the sample in inputs/notes.html, then run:

```bash
python3 scripts/show-notes.py
```

Update the input file and script for your own workflow. This is a Tool-based
project; it does not require AgentPM Harness or model credentials.
````

`template/scripts/show-notes.py`:

```python
import json
import subprocess
from pathlib import Path

root = Path(__file__).resolve().parents[1]
source = (root / "inputs" / "notes.html").resolve()
command = [
    "agentpm", "run", "@zack/document-convert@0.1.1",
    "--input", json.dumps({"path": str(source), "to_format": "markdown"}),
]
completed = subprocess.run(
    command, cwd=root, text=True, capture_output=True, check=True
)
result = json.loads(completed.stdout)
if not result.get("ok"):
    raise SystemExit(result.get("error", {}).get("message", "Conversion failed"))
print(result["content"])
```

The Python script uses the Tool's documented JSON contract and its absolute input path. It invokes one installed Tool; there is no Agent or Harness Run. In a production starter, you should handle runtime errors and non-JSON failures more fully.

Create the Template's own root `README.md` as well. It describes the reusable package, while `template/README.md` describes the generated project:

```markdown
# Review Notes Starter

Generate a project that converts an HTML note to Markdown with document-convert.

Requires a current AgentPM CLI and Python 3.11+ available as python3.
The generated project installs @zack/document-convert@0.1.1; no model key is needed.

From this Template directory, generate a separate project with:
agentpm new . ../review-notes-test --var project_name=review-notes-test

The project contains a sample HTML note, a Python script and its own README.
project_name is a non-secret generation value used in that README.
```

## 3. Declare the Template

Replace the contents of the scaffold's `agent.json` with this complete Template definition:

```json
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": { "id": "agentpm", "version": "1.0.0" },
  "kind": "template",
  "name": "review-notes-starter",
  "version": "0.1.0",
  "description": "Starter workspace for reviewing local notes.",
  "readme": "README.md",
  "template": {
    "display_name": "Review Notes Starter",
    "use_case": "note-review",
    "stack": ["python"],
    "execution_surfaces": ["agentpm-run"],
    "files_root": "template",
    "variables": [
      {
        "name": "project_name",
        "description": "Name used in the generated project README.",
        "required": true,
        "default": "review-notes"
      }
    ],
    "dependencies": {
      "tools": [
        { "name": "@zack/document-convert", "version": "0.1.1" }
      ],
      "agents": []
    },
    "entrypoints": [
      {
        "label": "Review a local note",
        "command": "python3 scripts/show-notes.py"
      }
    ]
  }
}
```

The manifest is for the **Template package**, not the generated application. The `standard` field selects APDS 1.0.0; `files_root` identifies which source directory to copy; `variables` describe generation-time values; `dependencies` declare the AgentPM packages the new project needs; and `entrypoints` name suggested next-step commands. **Neither the presence of an entrypoint nor `agentpm new` authorizes or automatically runs that command.**

### Generation variables

Values passed with `--var name=value` take precedence. This CLI derives `project_name` from the destination directory unless you override it explicitly. Other variables use their authored defaults, then prompt for any remaining required values in an interactive terminal. A missing required value fails in a noninteractive session.

Variables are non-secret text used during generation. Declared `{{ project_name }}` placeholders are replaced in scaffold paths and text; unrelated placeholders are preserved. Keep paths inside the scaffold and destination roots. Runtime credentials belong in the application's runtime environment.

### Dependency groups

A Template can declare the kinds its project needs:

| Group in `template.dependencies` | Generated relationship |
|---|---|
| `tools` | Direct **Tool** references in root `tools[]` |
| `skills` | Direct **Skill** references in root `skills[]` |
| `knowledge` | Direct **Knowledge** references in root `knowledge[]` |
| `memory` | Direct **Memory Blueprint** references in root `memory[]` |
| `profiles` | Direct **Instruction Profile** references in root `profiles[]` |
| `loop` | One resolved **Loop** reference in root `loop` |
| `agents` | Published **Agent Package** roots recorded in `agentpm.workspace.json`, separate from local manifests |

APDS 1.0.0 requires the `tools` and `agents` arrays within `template.dependencies`; use `[]` for either unused group. Other groups are optional. The singular `loop` field selects at most one Loop for the generated root. Other Agent Packages in the workspace can have their own Loops.

AgentPM preserves the requested identities and selects concrete versions for the generated graph; installing these dependencies does not bind them for an Agent or start execution.

### Suggested commands

`template.entrypoints` supplies labels and commands shown after generation. Run them from the generated project only when you choose to. They are not hooks that `agentpm new` executes.



## 4. Validate the Template and generate a local consumer

First validate the authored package:

```bash
agentpm lint --strict
```

Then generate a separate project from your local Template source, rather than publishing just to test it:

```bash
agentpm new . ../review-notes-test --var project_name=review-notes-test
cd ../review-notes-test
agentpm lint --strict
python3 scripts/show-notes.py
```

`agentpm new` copies and renders the authored files, installs the declared Tool, synthesizes a new root manifest, and writes `agentpm.workspace.json`, `agent.lock` and `.agentpm/template.json`. No second install is needed after successful generation.

The script prints the converted Markdown:

```markdown
# Daily handoff
The nightly import failed. Check the source format and rerun the import
after confirming the corrected input.
```

The generated README begins with `# review-notes-test`. Check that both the rendered name and note output match.

If something fails:

- **Tool error:** The script exits with the Tool's application error message.
- **Missing or stale environment:** If an older CLI left the environment unprepared, update the CLI and run `agentpm install --refresh` in the generated project before retrying.

You may edit and rerun the generated project; those changes don't alter your original Template source. To test different generation variables or source edits, generate into a fresh destination.

## 5. Before sharing the Template

- **Inspect the generated files and metadata.** Verify that the consumer's root `agent.json` was synthesized by AgentPM, not copied from `template/`.
- **Check paths and variable rendering.** Placeholders such as `{{ project_name }}` are for non-secret generation values; do not put tokens, API keys or passwords into Template variables or committed output.
- **Check dependency and execution readiness separately.** A Template can resolve packages without guaranteeing external services, application dependencies or model providers are configured.
- **Use real source/pin and license evidence.** If you distribute it, include only code and documents you can share.
- **Describe its execution surface accurately.** This one uses standalone Tool invocation. Other Templates may generate Harness, Node/Python SDK, MCP or multi-Agent workspaces; don't label them all as Harness agents.

For exact Template fields (including optional Skills, Knowledge, Memory, Profiles, a singular Loop and Agent Package dependencies), use the [Manifest reference](/docs/v0.2/reference/manifest) and [APDS Template rules](/standards/agentpm/1.0.0#10-templates-and-project-scaffolding). The [publishing workflow](/docs/v0.2/workflows/publish) covers distribution; publishing is optional for local Template testing.

## Next

See [Generated workspace anatomy](/docs/v0.2/templates/workspace) for the outputs you just created, or [Start from a Template](/docs/v0.2/start/from-a-template) for a separately verified published Template example. That first-use guide is intentionally not duplicated here.
