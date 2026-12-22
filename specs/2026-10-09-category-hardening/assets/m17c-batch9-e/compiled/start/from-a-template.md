<a id="guide-title"></a>
# Start a daily-brief project from a Template

Scaffold a project you own from a published Template, then run its shell workflow using two individual Tools. This is not a Harness Agent Run.

The generated Bash workflow invokes the installed document-convert and summarize-text Tools on the supplied local notes and writes outputs/daily-brief.md. Confirm that the report contains a Daily Brief heading, source path and summary. This is a Tool-driven project workflow, not a Harness Agent Run.

Package: @zack/cli-automation-worker@0.1.1

Recipe: template-daily-brief@revision-002

**Prerequisites**

- A Bash-compatible terminal on macOS/Linux or WSL, and a current AgentPM CLI (0.1.47 or later). Run the entire example in the same environment; the CLI installation and version check are included below.
- A compatible Python 3.11+ interpreter available as python3, plus the runtime requirements of the two installed Tools. The generated project uses a Bash script, not a Harness Agent Package.
- An OpenAI API key for the summarization Tool, set in your terminal before execution. Public Template scaffolding does not require an AgentPM account.
- Use the supplied sample notes for the first run. Inspect generated files and never place a credential in Template variables, generated source or a committed file.

The local document conversion stage does not itself require a model; the summarization Tool makes a paid request. For the short supplied sample, the previous recipe estimated under US$0.01, but usage, provider pricing and input length can change the actual cost.

<a id="cli-install"></a>
## Install the CLI in your shell

Required step.

Use Homebrew in the same macOS/Linux/WSL Bash environment where you'll scaffold and run this shell-first Template. If you use WSL, install and execute everything inside WSL. Do not use a native Windows Scoop installation for commands you intend to execute in WSL.

**Command** · bash · template-cli-install · compiled

```bash
brew tap agentpm-dev/tap
brew install agentpm
agentpm --version
```

Check: `agentpm --version` shows CLI 0.1.47 or later.

<a id="scaffold"></a>
## Create your project

Required step.

Choose the pinned public Template and create an owned workspace with `agentpm new`. This generates files and installs the declared dependencies; it doesn't start the workflow. Read the generated project before executing its entrypoint.

**Command** · bash · scaffold.1 · compiled

```bash
agentpm new @zack/cli-automation-worker@0.1.1 my-project --var project_name=my-project --var 'workflow_label=Daily Brief'
cd my-project
```

Check: Enter the generated directory before running later commands.

<a id="prepare-1"></a>
## Inspect and test the generated project

Required step.

Review `agent.json`, the generated README and the declared shell script. `agentpm new` installs the declared dependencies and prepares the Python Tool environments. Lint the generated project and run its tests before continuing; these checks do not make a model request.

**Command** · bash · template.prepare-1 · compiled

```bash
agentpm lint
python3 -m unittest discover -s tests -p 'test_*.py'
```

Check: Review the output before continuing.

<a id="prepare-2"></a>
## Customize the input

Required step.

Read sample-inputs/daily-notes.md. You may edit it to try other non-sensitive notes, but keep the same path for the first walkthrough so the generated workflow can find it.

**Command** · bash · template.prepare-2 · compiled

```bash
cat sample-inputs/daily-notes.md
```

Check: Review the output before continuing.

<a id="credential-1"></a>
## Set OPENAI_API_KEY

Required step.

Used by the summarization Tool. Set it in this Bash/WSL terminal and keep it outside generated files.

**Command** · bash · credential-1.1.bash · compiled

```bash
export OPENAI_API_KEY=your-key
```

Check: The variable is available to the generated workflow.

<a id="run"></a>
## Run the generated workflow

Required step.

Run the exact shell entrypoint declared by this selected Template release. The project calls Tools using their installed runtime. No Harness command is involved. Scaffolding did not automatically grant permission to execute external actions.

**Command** · bash · run.1 · compiled

```bash
bash scripts/run-daily-brief.sh
```

Check: The workflow finishes and writes the declared report.

<a id="expected"></a>
## What to expect

Required step.

The workflow converts the local notes, summarizes them, and writes outputs/daily-brief.md. Look for a Daily Brief heading, the sample source path and a concise summary. This is a generated shell workflow that calls two Tools; it is not an Agent Package Run.

**Expected Output** · none · template.example · compiled

```text
# Daily Brief

Source: sample-inputs/daily-notes.md

A concise summary of the notes you supplied.
```

Check: The generated output uses your own input and may vary.

<a id="inspect"></a>
## Inspect the generated output

Required step.

Inspect the generated Markdown report in the owned project directory. Check its content and source path; do not interpret the existence of a file alone as a guarantee of useful results. Fix any missing provider credentials and rerun the documented workflow as needed.

**Command** · bash · template.inspect · compiled

```bash
cat outputs/daily-brief.md
```

Check: Confirm the result before customizing or sharing the project.

**Expected outcome**

The generated Bash workflow invokes the installed document-convert and summarize-text Tools on the supplied local notes and writes outputs/daily-brief.md. Confirm that the report contains a Daily Brief heading, source path and summary. This is a Tool-driven project workflow, not a Harness Agent Run.

<a id="next-steps"></a>
## Next steps

[templates.workspace](/docs/v0.2/templates/workspace)

[templates.author](/docs/v0.2/templates/author)
