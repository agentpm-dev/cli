# Instruction Profiles

An **Instruction Profile** is a reusable declaration of intended agent identity, objectives and behavior. It helps a consumer compose consistent guidance across Agents or Run phases; it does not itself execute a task, supply a Tool, or enforce a security policy.

For the selection-level difference between Profile, Skill and Loop, use [Choose the right Component](/docs/v0.2/concepts/choose-a-component). This page explains the Profile declaration and its interpretation.

## What a Profile declares

| Area | Purpose |
|---|---|
| `identity` | Authored role and optional expertise or description |
| `objectives` | Durable intended goals |
| `principles` | Priorities that should influence decisions |
| `audience` | Intended readers and adaptation guidance |
| `communication` | Tone, verbosity, formatting and vocabulary guidance |
| `boundaries` | Authored behavioral limits and escalation expectations |
| `constraints` | Named instructions with `required` or `preferred` authored strength |
| `compatibility` | Descriptive host/model capability expectations |

A constraint contains an `id`, an `instruction` and an authored `strength` of `required` or `preferred`. Tone strings are author-defined; verbosity uses the fixed values shown below. These are instructions and hints. They do not independently grant authority, enforce compliance, or substitute for a Loop access policy or a Runner's authorization.

## An authored example

This complete local example has been linted with CLI 0.1.48 and APDS 1.0.0. Create the declared README before packaging:

````json
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": { "id": "agentpm", "version": "1.0.0" },
  "kind": "profile",
  "name": "maintainer-handoff-style",
  "version": "0.1.0",
  "description": "Behavioral guidance for concise maintainer handoffs.",
  "profile": {
    "identity": { "role": "Maintenance assistant" },
    "objectives": [
      "Summarize the reported problem and actionable next steps."
    ],
    "communication": {
      "tone": ["clear", "cautious"],
      "verbosity": "concise"
    }
  },
  "readme": "README.md"
}
````

Create a local starter with `agentpm init --kind profile`; inspect its generated `agent.json` and README. Replace the scaffold manifest with the example above, retain its README, then validate with `agentpm lint --strict`. The required core is `identity.role`, at least one objective, at least one communication tone and a verbosity of `concise`, `balanced` or `detailed`. No generated executable source or runtime configuration is needed for the Profile itself. A Profile declares no package dependencies. README and license remain package documentation/metadata, separate from the structured `profile` content.

## Participation in an Agent Package

An Agent Package may declare the Profile as a dependency and bind it globally or to named Loop phases. Global and phase-specific Profile guidance is **additive** within its applicable scope. A phase binding doesn't automatically erase global guidance, and APDS doesn't promise a universal natural-language conflict-resolution or prompt-precedence algorithm.

For example, a maintainer assistant may use a global Profile favoring concise explanations and an additional review-phase Profile emphasizing evidence checks. This describes intended guidance, not a mechanically guaranteed response format. A compatible Runner decides how to integrate it while preserving authored meaning.

## Profile versus Skill resources

A Skill packages a procedure and may supply referenced files and declared Tool dependencies. A Profile packages structured behavioral intent. Don't place a process checklist in a Profile merely to avoid creating a Skill, or treat a Profile boundary as permission enforcement.

The Registry Profile view exposes authored instructions and compatibility details for a selected release; README and licensing remain separate package metadata. The existence of a compatibility hint is not proof of model support or enforcement.

See [Composition](/docs/v0.2/concepts/composition), [Skills](/docs/v0.2/components/skills), [Loops](/docs/v0.2/components/loops), and the [APDS Instruction Profile rules](/standards/agentpm/1.0.0#7-instruction-profiles).
