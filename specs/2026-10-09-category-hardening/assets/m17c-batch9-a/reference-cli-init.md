# agentpm init

Create an Agent Package definition, or scaffold an explicit Component or Template.

## Synopsis

```text
agentpm init [OPTIONS]
```

## Options

| Option          | Value                                                                          | Default                                                                                                                    | Description                                                                                            |
| --------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `--kind`        | `tool`, `agent`, `template`, `skill`, `knowledge`, `memory`, `profile`, `loop` | `agent`                                                                                                                    | Package kind (defaults to an Agent Package)                                                            |
| `--mode`        | `context`, `vector`                                                            | `context`                                                                                                                  | Knowledge scaffold mode; context is the default. Vector mode is only applicable with --kind knowledge. |
| `--name`        | NAME                                                                           | `my-agent`; `my-<kind>` for Components/Templates                                                                           | Local package name; defaults to my-agent, or `my-<kind>` for an explicit Component/Template            |
| `--description` | DESCRIPTION                                                                    | `A reusable Agent Package defining an agent's capabilities and behavior.` for Agent Packages; kind-specific text otherwise | Package purpose; the default describes the selected scaffold                                           |
| `--out-dir`     | Directory                                                                      | Current directory                                                                                                          | Output directory (defaults to current dir)                                                             |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

## Examples

```bash
agentpm init
agentpm init --kind tool --out-dir my-tool
agentpm init --kind knowledge --mode vector --out-dir my-knowledge
agentpm init --kind template --out-dir my-template
```

## Behavior and output

Writes an authored `agent.json` with the supported `standard` selector and version-pinned editor `$schema`. Kind-specific scaffolds also create source documents, schemas or example implementation files. `--name` and `--description` override the scaffold's kind-dependent defaults; descriptions must contain non-whitespace text.

| Kind        | Default name   | Additional scaffold                                           |
| ----------- | -------------- | ------------------------------------------------------------- |
| `agent`     | `my-agent`     | Agent Package composition with no mandatory Loop              |
| `tool`      | `my-tool`      | Python JSON echo implementation                               |
| `skill`     | `my-skill`     | `SKILL.md` procedural instructions                            |
| `knowledge` | `my-knowledge` | Context documents or vector-mode layout, selected by `--mode` |
| `memory`    | `my-memory`    | Memory Blueprint and record schema                            |
| `profile`   | `my-profile`   | Instruction Profile guidance                                  |
| `loop`      | `my-loop`      | Loop phase/outcome definition                                 |
| `template`  | `my-template`  | Template package and generated-project source                 |

The command prints created paths. It does not resolve dependencies or configure an execution environment. Existing conflicting output files are rejected rather than overwritten; an existing Tool implementation can be preserved when its path is a regular file. `--mode vector` is rejected unless `--kind knowledge` is selected.

## Errors and exit status

| Exit status | Meaning                                                                    |
| ----------- | -------------------------------------------------------------------------- |
| 0           | Scaffold created.                                                          |
| 1           | Conflicting files, invalid content, unsuitable mode or filesystem failure. |
| 2           | Invalid command usage or unsupported kind/mode.                            |

## Related reference

- [Build an Agent Package](/docs/v0.2/start/build-an-agent-package)
- [Author a Template](/docs/v0.2/templates/author)
- [agentpm lint](/docs/v0.2/reference/cli/lint)
