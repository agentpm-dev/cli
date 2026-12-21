# agentpm lint

Validate local package definitions against their declared standard.

## Synopsis

```text
agentpm lint [OPTIONS] [PATHS]...
```

## Arguments

| Argument | Required | Description                                                                     |
| -------- | -------- | ------------------------------------------------------------------------------- |
| `PATHS`  | No       | Files, directories or globs; multiple paths accepted. Defaults to ./agent.json. |

## Options

| Option           | Value                                | Default                 | Description                                                                    |
| ---------------- | ------------------------------------ | ----------------------- | ------------------------------------------------------------------------------ |
| `--schema`       | PATH                                 | None                    | Local schema for non-authoritative development lint (not APDS conformance)     |
| `--strict`       | Flag                                 | Off                     | Treat warnings as errors                                                       |
| `--format`       | String                               | `pretty`                | Use lowercase `json` or `ndjson` for structured output; otherwise pretty text. |
| `--fix`          | Flag                                 | Off                     | Attempt automatic fixes (non-invasive)                                         |
| `--legacy`       | Flag                                 | Off                     | Read-only compatibility check for undeclared historical manifests              |
| `--apds`         | `standalone`, `resolved`, `packaged` | `standalone` at runtime | Validation scope for the manifest's declared standard (defaults to standalone) |
| `--graph`        | FILE                                 | None                    | Local selected-dependency graph JSON for --apds resolved                       |
| `--package-root` | DIR                                  | None                    | Complete supplied package directory for --apds packaged                        |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

## Examples

```bash
agentpm lint
agentpm lint agent.json --format json
agentpm lint "packages/**/agent.json" --strict
agentpm lint --legacy agent.json
```

Paths can be explicit files, directories or quoted globs. An omitted path selects `./agent.json`; missing inputs fail rather than becoming an empty successful check.

## Validation scopes

| Scope        | Inputs and meaning                                                                     |
| ------------ | -------------------------------------------------------------------------------------- |
| `standalone` | Default. Validate the authored definition and local semantic rules                     |
| `resolved`   | Use `--apds resolved`; `--graph FILE` supplies a selected dependency graph when needed |
| `packaged`   | Use `--apds packaged`; `--package-root DIR` supplies the complete package contents     |

`standard` selects the definition standard. `--apds` selects the depth of validation. Unsupported or incomplete evaluation is not a pass. Full [APDS conformance](/docs/v0.2/reference/apds) and [manifest](/docs/v0.2/reference/manifest) contracts are separate references.

:::details[Resolved and packaged validation examples]

When you [publish a package](/docs/v0.2/reference/cli/publish), the Registry assembles the graph from selected dependency releases and performs resolved validation before finalizing publication. You do not need to create or upload `selected-graph.json` for publication; it is an input to the local lint check below.

### Resolved validation

Supply the selected dependency manifests and the edges that connect them. For a small example, run these commands in an empty directory:

```bash
agentpm init --name validation-example
agentpm install @zack/json-transform@0.1.2
```

The install adds the Tool to the local Agent Package's `tools` array and makes its manifest available locally. Save this as `selected-graph.json` alongside `agent.json`:

```json
{
  "complete": true,
  "artifacts": [
    {
      "id": "json-transform",
      "identity": "@zack/json-transform",
      "kind": "tool",
      "version": "0.1.2",
      "manifest": ".agentpm/tools/zack/json-transform/0.1.2/agent.json"
    }
  ],
  "edges": [{ "from": "root", "field": "/tools/0", "to": "json-transform" }]
}
```

Then validate the Agent Package against that selection:

```bash
agentpm lint agent.json --apds resolved --graph selected-graph.json
```

`root` identifies the manifest being linted; `/tools/0` identifies its first Tool declaration. Dependency manifest paths are relative to the graph file. `complete: true` means the graph supplies every dependency selection, including transitive dependencies. Adapt the artifacts and edges to match your package.

Lint reads this graph offline; it does not resolve dependencies, generate this file or read `agent.lock` automatically. Without the required graph evidence, the evaluation is incomplete and exits nonzero.

### Packaged validation

Supply a directory containing the manifest and all declared package files. For example, scaffold a Tool and check its files:

```bash
agentpm init --kind tool --out-dir my-tool
agentpm lint my-tool/agent.json --apds packaged --package-root my-tool
```

For an existing package, point both paths at its complete source directory or extracted archive. Build any required Knowledge or Memory output first. This scope checks supplied files without creating an archive or uploading anything. Omitting the package root leaves applicable content checks unevaluated; a declared file missing from a supplied complete root fails validation.

:::

## Behavior and output

Ordinary lint requires an explicit supported `standard`. It checks schema constraints, nonempty descriptions, Loop graph consistency and local Agent binding membership. Standalone lint does not resolve installed phase IDs, Memory spaces or runtime permissions, and does not establish Runner readiness.

Use lowercase `--format json` for an array of file reports, or `--format ndjson` for one report per line. Other values, including uppercase spellings, currently select pretty text. Structured diagnostics go to stdout; command-level failure information goes to stderr.

| Report field    | Meaning                                                                                                                |
| --------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `file`          | Evaluated manifest path                                                                                                |
| `ok`            | Whether that file passed the requested checks and warning policy                                                       |
| `issues`        | Findings with `file`, `level`, `message`, `instance_path`, `schema_path` and optional `rule_id`                        |
| `apds`          | Declared/supported standard, scope `level`, `status`, `evaluated_rules`, `unevaluated`, `notes` and `runner_evaluated` |
| `compatibility` | `legacy-unverified` for the historical inference path, which omits an APDS verdict                                     |

APDS status is `conformant`, `nonconformant`, `incomplete` or `unsupported`. An evaluated rule can include checks of absent optional declarations; its presence is not proof that every clause was exercised. Other checks for that rule can still need context and appear in `unevaluated`.

Warnings are permitted unless `--strict` is set. A missing editor `$schema` is a warning; an unsupported `standard` is an error.

### Development schema and fixes

`--schema` is a local, non-authoritative development check, not a replacement APDS declaration. Arbitrary remote overrides are rejected. `--fix` can add a missing editor schema hint to otherwise valid supported input; it does not insert `standard` or migrate semantic fields.

`--legacy` conflicts with `--apds`, `--schema` and `--fix`. `--apds` conflicts with `--schema` and `--fix`. `--graph` requires `--apds resolved`; `--package-root` requires `--apds packaged`.

### Older local manifests

`--legacy` checks an undeclared historical definition using an in-memory inferred selector, without changing its bytes. That report uses `compatibility: "legacy-unverified"` and does not give an inferred input an APDS verdict. A malformed or unsupported explicit declaration does not become eligible for inference.

To migrate authored source, review it and add its supported `standard` declaration, then run ordinary lint. Rebuild Knowledge/Memory derived output afterward. Compatibility lint does not authorize publishing or packaging. Do not edit downloaded historical artifacts; generated local workspaces are covered by [agentpm new](/docs/v0.2/reference/cli/new).

## Errors and exit status

| Exit status | Meaning                                                                                           |
| ----------- | ------------------------------------------------------------------------------------------------- |
| 0           | All requested checks passed; warnings are permitted unless strict.                                |
| 1           | Invalid/missing input, failed or incomplete validation, invalid scope context or strict warnings. |
| 2           | Invalid parser usage, values or conflicting flags.                                                |

## Related reference

- [Publish](/docs/v0.2/workflows/publish)
- [APDS](/docs/v0.2/reference/apds)
- [agentpm package](/docs/v0.2/reference/cli/package)
