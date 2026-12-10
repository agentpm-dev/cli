# devwork-maintainer-state

`devwork-maintainer-state` is an AgentPM Memory Blueprint package for maintainer workflow continuity across repository review sessions. Release `0.1.1` declares AgentPM APDS `1.0.0` and pins its manifest schema to the `apds-v1.0.0` tag.

It is intentionally the workflow-oriented Memory example in the examples repo. The point of this package is to show that a Memory Blueprint can hold stable maintainer preferences, active work-thread summaries, and follow-up notes without pretending AgentPM already owns runtime persistence or lifecycle execution.

Use it for:

- storing durable maintainer triage and review preferences
- carrying active repository work threads across review sessions
- keeping follow-up notes and decision cues available until they are acted on
- demonstrating a maintainer-centric lifecycle policy with document and collection spaces

The package includes:

- [schemas/maintainer-preference.schema.json](schemas/maintainer-preference.schema.json)
- [schemas/work-thread.schema.json](schemas/work-thread.schema.json)
- [schemas/follow-up-note.schema.json](schemas/follow-up-note.schema.json)
- generated contracts under `memory/contracts/` after build
- generated build metadata at `memory/build.json` after build

## Local development

Use an AgentPM CLI that supports APDS `1.0.0` and the `memory` commands. From this directory, validate the definition, regenerate contracts from the authored schemas, inspect the result, then validate and package the complete local payload:

```bash
agentpm lint --strict --apds standalone
agentpm memory build
agentpm memory inspect .
agentpm lint --strict --apds packaged --package-root .
agentpm package --strict --machine
```

The final command writes an archive and `package-build.json` under `target/agentpm/build/`; it does not publish a release. Rebuild after changing the manifest or source schemas so the generated contract IDs and provenance match the package inputs. This release preserves the three authored record schemas, scopes, spaces, retention policies, and lifecycle operations.

The package supplies definitions and generated contracts, not live Memory records or a persistence service. A consuming Agent and compatible Runner must bind the intended spaces and operations, supply the `user` scope (and `repository` for repository-scoped spaces), and provide storage and lifecycle execution. Successful lint, build, and inspection establish local package conformance, not runtime readiness or execution of retention, consolidation, refresh, or deletion policies.

The source for this Memory Blueprint can be found [here](https://github.com/agentpm-dev/agentpm-examples/tree/main/memory-packages/devwork-maintainer-state).
