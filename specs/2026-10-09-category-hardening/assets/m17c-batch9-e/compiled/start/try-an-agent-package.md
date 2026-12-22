<a id="guide-title"></a>
# Prepare your first maintainer handoff

Install a real, versioned Agent Package and use Harness—AgentPM's built-in Runner—to prepare a short maintainer handoff from supplied text. No repository access is needed.

A concise handoff that identifies disappearing search results, the refresh workaround and the missing regression test. The agent may finish without invoking a Tool. Check the terminal status and recorded report: a handed_off status can be an appropriate successful outcome when the next action belongs to a maintainer; provider or limit failures are not success.

Package: @zack/devwork-copilot@0.1.11

Recipe: try-maintainer-handoff@revision-002

**Prerequisites**

- A terminal on macOS or Linux (Homebrew) or Windows (Scoop and PowerShell). If you work in WSL, install and run AgentPM inside WSL; do not mix WSL and native Windows installations. Choose only the commands for your shell.
- A compatible local Python 3.11+ and Node 20+ runtime for this selected Agent Package and its dependencies. The CLI installation and version check are shown below.
- An OpenAI API key with access to gpt-4o-mini. The example calls a paid model. If a model-backed Tool is invoked, its own usage can add cost.

This is a paid model-backed example. For the short supplied task with gpt-4o-mini, the existing example's budget estimate is under US$0.01, not a guarantee: provider pricing, model usage and optional model-backed Tool calls can change the actual charge.

<a id="cli-install"></a>
## Install and verify the AgentPM CLI

Required step.

Choose one CLI installation command for your platform. On macOS/Linux use Homebrew in a Bash-compatible shell; on native Windows use Scoop in PowerShell. If you use Windows Subsystem for Linux, install the CLI and run all later steps inside WSL instead of switching between shells. Verify the CLI version afterward. These are setup commands, not Agent Package execution.

**Command** · bash · cli-install.bash · compiled

```bash
brew tap agentpm-dev/tap
brew install agentpm
```

**Command** · powershell · cli-install.powershell · compiled

```powershell
scoop bucket add agentpm https://github.com/agentpm-dev/scoop-bucket
scoop install agentpm
```

**Command** · bash · cli-version · compiled

```bash
agentpm --version
```

Check: `agentpm --version` shows a CLI version compatible with this recipe (0.1.47 or later). Stop and fix CLI installation before proceeding.

<a id="install"></a>
## Install in a new workspace

Required step.

Work in a fresh directory on the same machine and in the same shell used for later steps. Install the selected immutable published Agent Package and its dependencies; the resulting agent.lock records resolved versions. This is package installation, not a Run. Public installation does not require an AgentPM login.

**Command** · bash · install.1.bash · compiled

```bash
mkdir agentpm-starter
cd agentpm-starter
agentpm install @zack/devwork-copilot@0.1.11 --require-signature --require-attestation
```

**Command** · powershell · install.1.powershell · compiled

```powershell
mkdir 'agentpm-starter'
cd 'agentpm-starter'
agentpm install '@zack/devwork-copilot@0.1.11' --require-signature --require-attestation
```

Check: Installation succeeds and records agent.lock.

<a id="configure"></a>
## Configure the Runner

Required step.

Save both shown files inside the installed workspace using your text editor. The Harness configuration selects the model, limits and redacted trace policy. The consumer context explicitly limits the first task to supplied notes; it does not authorize GitHub access or repository writes. Keep credentials outside these files.

**Configuration** · none · configure.1 · compiled

Save as `agentpm.harness.json`.

```json
{
  "version": 1,
  "model": {
    "provider": "openai",
    "model": "gpt-4o-mini"
  },
  "scopes": {
    "user": "local-maintainer",
    "repository": "example/repository"
  },
  "runtime": {
    "limits": {
      "max_steps": 3,
      "max_model_calls_per_phase": 3,
      "max_actions_per_phase": 4,
      "max_tool_call_repairs": 0,
      "max_structured_output_repairs": 0,
      "max_memory_operation_repairs": 0
    }
  },
  "trace": {
    "enabled": true,
    "level": "normal",
    "content": "redacted"
  }
}
```

**Source File** · none · configure.2 · compiled

Save as `maintainer-context.md`.

```text
This workspace is for reviewing supplied maintainer notes. It has no authorization to fetch GitHub data or perform repository writes. Use only the supplied text and produce a concise human-readable handoff. Do not change stored Memory for this task.
```

Check: The model, limits, scopes and consumer context match the files shown.

<a id="credential"></a>
## Set the model credential

Required step.

Set the credential in the same terminal. Choose the syntax for your shell. Do not commit credentials.

**Command** · bash · credential.1.bash · compiled

```bash
export OPENAI_API_KEY=your-key
```

**Command** · powershell · credential.1.powershell · compiled

```powershell
$env:OPENAI_API_KEY='your-key'
```

Check: The selected provider can read the credential in this terminal.

<a id="preflight"></a>
## Check Runner readiness

Required step.

Preflight reports whether this selected Agent Package, Runner and local environment appear ready; it does not execute the agent. Inspect warnings, fix missing provider credentials or interpreter prerequisites, and rerun preflight before continuing.

This example can run with a limited Knowledge-support warning.

**Command** · bash · preflight.1.bash · compiled

```bash
agentpm harness @zack/devwork-copilot@0.1.11 --json
```

**Command** · powershell · preflight.1.powershell · compiled

```powershell
agentpm harness '@zack/devwork-copilot@0.1.11' --json
```

Check: Read preflight diagnostics before continuing.

<a id="run"></a>
## Run the supplied task

Required step.

Save the supplied prompt to starter-prompt.txt, then execute one headless Harness Run from the same workspace. The result is based only on the note in the prompt. Harness writes a structured report at first-run.json and a JSONL event trace in the local runtime state directory.

**Source File** · none · run.1 · compiled

Save as `starter-prompt.txt`.

```text
Summarize this handoff for the next maintainer: Changing search filters sometimes makes all results disappear. I reproduced it on mobile and desktop. Refreshing the page restores the results. We should add a regression test before merging a fix. Explain the problem, the workaround and the next action. Work only from this note; repository access is not needed.
```

**Command** · bash · run.2.bash · compiled

```bash
agentpm harness @zack/devwork-copilot@0.1.11 --headless --input-file starter-prompt.txt --report first-run.json
```

**Command** · powershell · run.2.powershell · compiled

```powershell
agentpm harness '@zack/devwork-copilot@0.1.11' --headless --input-file starter-prompt.txt --report first-run.json
```

Check: Inspect first-run.json for the actual terminal status; provider and limit failures are not success.

<a id="expected"></a>
## What to expect

Required step.

The wording is model-dependent, but it should cover the problem, workaround and action from the supplied note. Do not infer that any particular Tool ran merely because it was installed or declared. Compare the output and report with this illustrative example.

**Expected Output** · none · agent.example · compiled

```text
Problem: Changing search filters can hide all results on mobile and desktop.
Workaround: Refresh the page to restore the results.
Next action: Add a regression test before merging the fix.
```

Check: The wording may vary; handed_off means the next step belongs to a maintainer.

<a id="report"></a>
## Inspect the Run report

Required step.

Inspect first-run.json and its trace_path. Look for the actual terminal status, terminal output and any phases or actions recorded. Harness Run artifacts are separate from the installed package files. The next page shows how to read the report and selected JSONL events.

**Command** · bash · agent.report.bash · compiled

```bash
cat first-run.json
```

**Command** · powershell · agent.report.powershell · compiled

```powershell
Get-Content first-run.json
```

Check: Confirm what actually ran rather than assuming a Tool call.

<a id="tui"></a>
## Use the interactive TUI

Optional step.

Optional: open the interactive Harness interface from the same configured workspace for follow-up prompts. This starts a new interactive session; it is not needed for the successful headless first run.

**Command** · bash · tui.1.bash · compiled

```bash
agentpm harness @zack/devwork-copilot@0.1.11 --input-file starter-prompt.txt
```

**Command** · powershell · tui.1.powershell · compiled

```powershell
agentpm harness '@zack/devwork-copilot@0.1.11' --input-file starter-prompt.txt
```

Check: The terminal UI opens; execution still depends on the selected model and local readiness.

**Expected outcome**

A concise handoff that identifies disappearing search results, the refresh workaround and the missing regression test. The agent may finish without invoking a Tool. Check the terminal status and recorded report: a handed_off status can be an appropriate successful outcome when the next action belongs to a maintainer; provider or limit failures are not success.

<a id="next-steps"></a>
## Next steps

[start.understand-your-first-run](/docs/v0.2/start/understand-your-first-run)

[start.build-an-agent-package](/docs/v0.2/start/build-an-agent-package)
