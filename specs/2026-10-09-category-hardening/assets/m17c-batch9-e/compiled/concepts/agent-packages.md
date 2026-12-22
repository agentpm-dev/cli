# Agent Packages

An **Agent Package** is a versioned software artifact describing one complete authored agent system: its definition, the parts it depends on and the requirements a compatible consumer needs to understand it.

That is the same definition used in the [Agent Package Management introduction](/agent-package-management). In practical terms, it gives an agent system a name, a version and an inspectable description of how its parts belong together.

## Why package the complete agent?

Imagine a team builds an assistant to help with engineering issue triage. The assistant may rely on a Tool that summarizes text, instructions for reviewing issues, prepared maintainer guidance and a workflow for deciding what happens next.

Passing the application repository to another developer might not be enough. They still need to identify the correct supporting pieces, versions and expectations. Without that information, reusing the assistant becomes an exercise in reconstructing its original setup.

An Agent Package makes the **authored system** the unit of reuse. Instead of treating its Tool or prompt as the whole agent, you can identify and share the definition that connects the pieces.

It complements Git repositories, language-specific dependencies and agent frameworks; it does not replace them.

## What does an Agent Package describe?

Every AgentPM package has an `agent.json` manifest. An Agent Package uses `"kind": "agent"` and has its own name and version.

Its definition can describe:

- **Identity and purpose:** which authored system this is and what it is intended to do.
- **Dependencies:** references to reusable Components, with their declared versions.
- **Participation:** optional information about where those Components are intended to apply.
- **Requirements:** information that helps a compatible consumer determine whether it can interpret and use the package.

The Components are independently reusable packages. They do not all have to be copied into the Agent Package archive, and an Agent Package does **not** need one of each Component kind.

For a first look at the different pieces, see [Artifact types](/docs/v0.2/concepts/artifact-types). To learn how they are connected, see [Composition](/docs/v0.2/concepts/composition).

## A package definition is not a running agent

An **Agent Package** is the versioned artifact. An **agent** is the software operating in an execution environment.

A **Runner** is software that interprets a supported Agent Package and operates the agent. AgentPM includes a Runner called **Harness**, but the Agent Package definition is distinct from Harness.

This distinction matters:

- Creating or publishing a package does not execute it.
- Installing a package prepares the selected dependencies; it does not start an agent.
- A package can be valid under its definition standard even if a particular Runner cannot execute it. For example, a valid Agent Package may omit a Loop that AgentPM Harness requires.

The [Validity and readiness](/docs/v0.2/concepts/validity-and-readiness) page explains these separate checks.

## Inspect a published Agent Package

The published [@zack/devwork-copilot@0.1.11](https://agentpackagemanager.com/agents/3199cd1c-dfe1-4f08-92a9-fdebef838c86/v0.1.11/overview) is a concrete example. Its authored manifest references a summarization Tool, an issue-triage Skill, maintainer Knowledge, a Memory Blueprint, an Instruction Profile and a Loop.

Those references describe the intended system; they do not mean every Component is used in every task.

On its Registry page, inspect the selected version's **Overview**, **Composition** and **View agent.json** information. Notice the difference between the Agent Package's identity and the independently versioned Components it references.

You can [try a published Agent Package](/docs/v0.2/start/try-an-agent-package) when you're ready to install and run an example.

## Where to go next

If you are learning the model, continue with [Artifact types](/docs/v0.2/concepts/artifact-types) and [Choosing the right Component](/docs/v0.2/concepts/choose-a-component).

If you want to build, see [Build an Agent Package](/docs/v0.2/start/build-an-agent-package). If you need the exact declaration fields, go to the [Manifest reference](/docs/v0.2/reference/manifest) and the [versioned APDS specification](/standards/agentpm/1.0.0).
