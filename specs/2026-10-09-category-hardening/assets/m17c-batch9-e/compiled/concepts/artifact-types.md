# Artifact types

AgentPM manages three groups of reusable artifacts: **Agent Packages**, **Components** and **Templates**. They have different jobs, even though each can be versioned and distributed.

| Artifact group | What it gives you | Typical next step |
|---|---|---|
| **Agent Package** | A definition of one complete authored agent system and its declared relationships | Inspect or install it; run it with a compatible Runner when supported and configured |
| **Component** | One reusable part, such as an executable Tool or prepared Knowledge | Use it independently or include it in an Agent Package |
| **Template** | A starting point for generating a project or workspace | Scaffold with `agentpm new`, then inspect and work with the generated files |

An Agent Package is represented by `kind: "agent"` in its manifest. **Component** is the reader-facing name for six other package kinds. Templates use `kind: "template"`; they are neither Agent Packages nor Components.

## Agent Packages: the complete authored system

An Agent Package describes an agent's identity, dependencies and other authored expectations. It may reference several Components or none at all. "Complete" refers to the package definition under its selected standard, not a guarantee that the package is immediately runnable.

For the underlying idea, read [Agent Packages](/docs/v0.2/concepts/agent-packages).

## Components: independently reusable parts

The six Components each describe a different responsibility.

| Component | What it provides | Example |
|---|---|---|
| [**Tool**](/docs/v0.2/components/tools) | An executable operation with defined inputs and outputs | Summarize a note |
| [**Skill**](/docs/v0.2/components/skills) | Reusable procedural instructions and supporting resources | A repeatable issue-triage procedure |
| [**Knowledge**](/docs/v0.2/components/knowledge) | Prepared information available as context or for retrieval | A maintainer handbook |
| [**Memory Blueprint**](/docs/v0.2/components/memory) | A declaration of persistent record shapes and lifecycle policies | Structure for ongoing work threads |
| [**Instruction Profile**](/docs/v0.2/components/profiles) | Identity, objectives and behavioral guidance | A maintainer's review style |
| [**Loop**](/docs/v0.2/components/loops) | Phases, outcomes, transitions and access policy | Inspect an issue, draft a response, then resolve or hand off |

A Component can be published, installed and consumed without first creating an Agent Package. A Tool, for example, can be invoked directly or through an SDK. Declaring a Skill or a Loop is different from automatically executing any script or workflow it describes.

An Agent Package uses only the Components its system needs. These are **not six required slots**.

If you're deciding between them, see [Choose the right Component](/docs/v0.2/concepts/choose-a-component).

## Templates: starting points, not agents

A Template scaffolds files for a new project. It might create a starter Agent Package, a Tool-based workflow or an application that uses the SDK.

The `agentpm new` command generates the workspace using the chosen Template. It does **not** execute the Template's suggested workflow just because files were generated. You inspect, customize and run the generated project through its advertised execution surface.

See [Start from a Template](/docs/v0.2/start/from-a-template) for the first-use walkthrough, or [Use a Template](/docs/v0.2/templates/use) for the general workflow.

## How they fit together

For a maintainer-assistance project, a Template might create a workspace. That workspace could contain an Agent Package whose definition references a Tool for summarization, a Skill for review instructions and a Loop for workflow phases. Or the project might use the summarization Tool on its own without an Agent Package.

These are options, not steps everyone must follow.

Next, learn how to [choose the right Component](/docs/v0.2/concepts/choose-a-component) or how [Composition](/docs/v0.2/concepts/composition) connects declared dependencies inside an Agent Package.
