# agentpm export

Generate a starter Skill scaffold from an installed or published Tool.

## Synopsis

```text
agentpm export [OPTIONS] --skill <PACKAGE_REF>
```

## Options

| Option       | Value       | Default              | Description                                                                                        |
| ------------ | ----------- | -------------------- | -------------------------------------------------------------------------------------------------- |
| `--skill`    | PACKAGE_REF | None                 | Required. Source Tool reference; installed content is preferred, with supported Registry fallback. |
| `--output`   | PATH        | `skills/<tool-name>` | Override the output directory (default: `skills/<tool-name>`)                                      |
| `--manifest` | Flag        | Off                  | Also generate a starter kind="skill" agent.json                                                    |
| `--force`    | Flag        | Off                  | Overwrite an existing output directory                                                             |
| `--token`    | PAT         | None                 | Personal Access Token for private remote export fallback                                           |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

## Examples

For the published JSON transformation Tool:

```bash
agentpm export --skill @zack/json-transform@0.1.2 --output skills/json-transform --manifest
```

## Behavior and output

Prefers an installed prepared Tool; eligible missing-install cases can fall back to the Registry, including private access through resolved credentials. It does not publish the generated Skill or turn the Tool implementation into Skill instructions automatically.

Writes `SKILL.md`, a Tool contract, examples and a starter run script. `--manifest` also writes a starter `kind: "skill"` manifest referencing the exact source Tool. Review and edit the generated procedural guidance for your intended task before publishing it.

The default output is `skills/<tool-name>`; Tools with the same leaf name in different namespaces can collide there, so use `--output` for a specific destination. Existing output is rejected unless `--force` is provided. Forced replacement can remove existing generated content; review the destination first. Generated-manifest validation happens before replacing previous output.

Completion reports the generated scaffold path on stderr. This command has no machine-output flag.

## Errors and exit status

| Exit status | Meaning                                                                                                           |
| ----------- | ----------------------------------------------------------------------------------------------------------------- |
| 0           | Skill scaffold generated.                                                                                         |
| 1           | Invalid/unavailable Tool source, generated metadata failure, existing output without force or filesystem failure. |
| 2           | Invalid usage, including omitted required --skill.                                                                |

## Related reference

- [Skills](/docs/v0.2/components/skills)
- [agentpm publish](/docs/v0.2/reference/cli/publish)
- [Package discovery](/docs/v0.2/reference/sdk/discovery)
