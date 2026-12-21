# agentpm new

Scaffold a project you own from a published or local Template.

## Synopsis

```text
agentpm new [OPTIONS] <TEMPLATE_REF> [TARGET_DIR]
```

## Arguments

| Argument       | Required | Description                                                                                        |
| -------------- | -------- | -------------------------------------------------------------------------------------------------- |
| `TEMPLATE_REF` | Yes      | Template source: @namespace/name[@version], a local template directory, or a local agent.json path |
| `TARGET_DIR`   | No       | Optional output directory; otherwise derived from project_name or the Template name.               |

## Options

| Option    | Value     | Default | Description                                                              |
| --------- | --------- | ------- | ------------------------------------------------------------------------ |
| `--var`   | KEY=VALUE | None    | Generation-time variable overrides (repeatable, KEY=VALUE)               |
| `--quiet` | Flag      | Off     | Reduce output                                                            |
| `--token` | PAT       | None    | Personal Access Token for registry-backed templates (overrides env/file) |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

## Examples

```bash
agentpm new @zack/cli-automation-worker@0.1.1 my-project
agentpm new ./my-template ./my-template-test --var project_name=my-template-test
```

The first example uses the pinned public Template in [Start from a Template](/docs/v0.2/start/from-a-template). The second assumes a local Template and a declared `project_name` variable.

## Behavior and output

Accepts a published Template reference, local Template directory or direct local `agent.json` path. It renders files, creates a root Agent Package manifest and workspace topology, resolves dependencies and provisions their Tool environments using the normal install path. It does not run the Template's advertised entrypoints or generated application code.

Variable precedence is explicit `--var`, Template defaults, inferred `project_name` from the target when applicable, then prompts for remaining required values in an interactive terminal. Missing required values fail noninteractively. Variables are generation-time values, not secret storage.

| Output                   | Purpose                                                                |
| ------------------------ | ---------------------------------------------------------------------- |
| `agent.json`             | Generated local root with supported standard declaration               |
| `agentpm.workspace.json` | Committed local/Registry root topology                                 |
| `agent.lock`             | Exact resolved dependency versions and integrity                       |
| `.agentpm/template.json` | Published source/integrity or local source path                        |
| Template-authored files  | Rendered README, source and optional extra `agents/*.agent.json` files |

A Template can reference the six Component kinds and Agent Package roots; its direct Loop dependency is singular. Registered Agent Package roots live in workspace metadata, not a recursive `agents[]` collection on an Agent Package manifest.

The completion output prints the created project, the next lint/README step and authored commands. `--quiet` suppresses progress, not those useful completion lines. Generation does not execute the displayed commands.

### Updating a generated workspace

After changing manifests or topology, run `agentpm install` without a package argument. Direct `agentpm install <spec>` is rejected in a generated workspace. The initial `new` already installs its declared dependencies; a redundant install is not a required generation step.

### Upgrading generated local manifests

The synthesized root declares the supported standard. Extra Template-authored `agents/*.agent.json` files retain the author's declarations after variable rendering. If one lacks `standard`, completion lists that local file and its lint command. Add the reviewed declaration to that local source, then lint it; [legacy lint](/docs/v0.2/reference/cli/lint#older-local-manifests) is a read-only preview, not publish authorization.

## Errors and exit status

| Exit status | Meaning                                                                                                                          |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 0           | Workspace generated and dependencies installed.                                                                                  |
| 1           | Unavailable/non-Template source, unsafe files, invalid variables, nonempty target, dependency preparation or filesystem failure. |
| 2           | Invalid command usage.                                                                                                           |

Failed generation cleans up partial target output so it can be retried.

## Related reference

- [Using a Template](/docs/v0.2/templates/use)
- [Generated workspace anatomy](/docs/v0.2/templates/workspace)
- [agentpm install](/docs/v0.2/reference/cli/install)
