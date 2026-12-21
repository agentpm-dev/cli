# Skills

A **Skill** packages reusable procedural instructions and optional supporting resources. Its primary content tells an agent, application or reader *how to approach a task*. A Skill can work without Tools, or it can declare Tool dependencies that support the procedure.

For guidance on **choosing** a Skill over another Component, see [Choose the right Component](/docs/v0.2/concepts/choose-a-component). Here we'll examine the package and its runtime participation.

## Inside a Skill package

````text
incident-review/
  agent.json
  SKILL.md
  README.md
  references/checklist.md
  scripts/check-input.sh
````

This is an illustrative file layout, not an existing published release:

| File | Role |
|---|---|
| `agent.json` | Declares a `kind: "skill"` package, its `skill.entrypoint`, optional references/scripts and Tool dependencies |
| `SKILL.md` | Default instruction file created by the CLI; `skill.entrypoint` can select a different filename |
| `README.md` | Human-facing information about the package, how to evaluate or use it, and maintainership |
| `references/*` | Additional authored instructional material that the Skill declares |
| `scripts/*` | Packaged helpers, **not** automatically executable privileges |

**`SKILL.md` is not interchangeable with `README.md`.** AgentPM Harness exposes a bound Skill's declared entrypoint and references as readable Skill resources. It doesn't automatically load the README as the Skill manual. An author could explicitly declare a README as a reference, so the precise guarantee concerns declared resources, not a universal file-name ban. Availability also does not mean the model necessarily reads every resource at Run start.

## Minimal authored declaration

````json
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": { "id": "agentpm", "version": "1.0.0" },
  "kind": "skill",
  "name": "incident-review",
  "version": "0.1.0",
  "description": "A repeatable incident review procedure.",
  "tools": [],
  "skill": {
    "entrypoint": "SKILL.md",
    "references": ["references/checklist.md"],
    "scripts": ["scripts/check-input.sh"]
  },
  "readme": "README.md"
}
````

This is an **illustrative standalone manifest example**; supply all referenced files before packaging. A Tool-free Skill can carry a useful procedure. The main instructions and declared resource paths must be safe package-relative paths included in the actual package. Absolute paths, parent traversal (`..`), drive roots and UNC paths are rejected. Packaging includes the declared entrypoint, references, scripts and declared README/license files; it preserves relative paths and does not crawl Markdown links or include every undeclared file automatically.

## Tools declared by Skills

The top-level `tools` array is optional. Omit it or use `"tools": []` for a Tool-free Skill; declare Tool dependencies there when needed. Skills cannot declare other Skills as dependencies. An Agent Package or Template may depend on a Skill. For example, an issue-review Skill may depend on a summarize-text Tool and explain when to invoke it.

The important composition rule is **inheritance**: if an Agent Package binds that Skill globally, its declared Tool dependencies become candidate capabilities globally. If the Skill is bound to a specific Loop phase, the inherited Tools are candidates in that phase. The Agent does **not** need to redundantly declare and bind every Tool solely because the Skill depends on it.

````text
Agent Package
  global Skill binding: issue-review
    -> Skill's declared summarize-text Tool is a global candidate

Loop phase policy
    -> can further restrict Tool use, including inherited Tools
````

Neither the Skill binding nor the inherited dependency invokes a Tool by itself. The compatible Runner still determines effective capabilities and enforces the Loop's access policy. For how dependency collections differ from bindings, see [Composition](/docs/v0.2/concepts/composition).

## References, scripts and compatibility

- `skill.references` records files that support the authored procedure. The Harness resource-reading action can make declared entrypoint/reference text available in an eligible phase.
- `skill.scripts` packages helper files. A script's presence does **not** grant shell execution or the ability to call unrelated Tools.
- `skill.compatibility` records descriptive hints about model families, runtimes or environments. Hints help discovery and integration planning; they do not override permission checks or guarantee execution.
- A Skill is **not** a direct JSON-in/JSON-out Tool and is not invoked with `agentpm run` merely because it includes a script.

## Inspect and create a Skill

On a Registry Skill detail page, review **Instructions & resources**, the declared Tool dependencies, and the distinct author README. Source and verification evidence refer to the selected published version, not arbitrary installed local files.

For local authoring, start with:

````bash
agentpm init --kind skill --name incident-review --description "A repeatable incident review procedure"
agentpm lint
````

Inspect the generated manifest and instruction entrypoint, replace placeholder prose and create each declared resource, README and license file before packaging. `agentpm publish --dry-run` checks the resulting local archive without publication. If `tools` is nonempty, use `agentpm install` to resolve dependencies for local development; dependency installation is separate from packaging the instructions. Do not assume an example Tool identity is published without verifying the exact release.

The [APDS Skill rules](/standards/agentpm/1.0.0#5-skills-and-inherited-tools) cover path validation and inheritance. [Loops](/docs/v0.2/components/loops) explains policy that can constrain available Tool capabilities; [Instruction Profiles](/docs/v0.2/components/profiles) explains separate behavioral guidance.
