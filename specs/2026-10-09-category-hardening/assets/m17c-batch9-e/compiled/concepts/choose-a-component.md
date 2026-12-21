# Choose the right Component

You don't need to start by designing a complete Agent Package. Start with the capability you want to reuse.

AgentPM has six Component kinds. Some represent operations, some represent information or instructions, and others describe behavior or workflow. **You can use Components independently**, then combine them in an Agent Package when that makes sense.

## Start with the job

| I need to… | Start with… | Why |
|---|---|---|
| Call an API, transform a document or summarize text | [**Tool**](/docs/v0.2/components/tools) | Software can invoke a concrete operation with defined input and output |
| Give a developer or agent a reusable procedure | [**Skill**](/docs/v0.2/components/skills) | It packages instructions and related resources |
| Supply prepared reference information | [**Knowledge**](/docs/v0.2/components/knowledge) | The consumer can read or retrieve authored context |
| Define ongoing records and their maintenance rules | [**Memory Blueprint**](/docs/v0.2/components/memory) | It describes the shape and lifecycle of persistent information |
| Define a role, objectives or behavioral boundaries | [**Instruction Profile**](/docs/v0.2/components/profiles) | It expresses how an agent is intended to approach its work |
| Describe phases, possible outcomes and transitions | [**Loop**](/docs/v0.2/components/loops) | It captures the authored structure of a workflow |

These are starting points. An application may need several of them—or only one.

## Tool or Skill?

Choose a **Tool** when you need something to *happen in software*: fetch data, call a service, resize an image or summarize a piece of text. A Tool declares an executable entrypoint and an input/output contract.

Choose a **Skill** when you need a *reusable way of doing something*: how to review an issue, which checks to perform, or how to prepare a maintainer handoff. A Skill can include supporting references and scripts, and it can declare Tool dependencies. That doesn't make the Skill itself an automatically executed Tool.

For example, "summarize this note" could be a Tool operation. "Review the issue, check for missing evidence, then prepare a handoff" is a good candidate for a Skill.

## Knowledge or Memory Blueprint?

Use **Knowledge** for prepared information the consumer may need to consult: technical documentation, policies or a project handbook. AgentPM supports direct-context and vector-retrieval Knowledge packages, depending on how the information is prepared.

Use a **Memory Blueprint** to define persistent record structures and lifecycle expectations, such as an active work thread that may change between Runs. A Blueprint is a declaration; it is **not the stored records themselves** or a promise that a particular runtime has supplied a Memory service.

A maintainer guide can be Knowledge. The shape and retention policy for ongoing maintainer notes can be a Memory Blueprint.

## Skill, Instruction Profile or Loop?

These overlap in everyday language, but they describe different things:

- A **Skill** explains *how to carry out a procedure*.
- An **Instruction Profile** expresses *who the agent is meant to be and how it should behave*.
- A **Loop** describes *which workflow phases and outcomes are possible*, including access restrictions.

For issue triage, the review checklist might belong in a Skill; an instruction to be a concise, cautious maintainer assistant might belong in a Profile; and inspect → draft → resolve-or-handoff might belong in a Loop.

A Profile doesn't grant executable permissions, and a Loop definition doesn't start a Run by itself.

## Components work on their own

You can publish and install an individual Component without creating an Agent Package. This is particularly useful for **Tools**.

An installed Tool can be executed directly using the [`agentpm run` command](/docs/v0.2/reference/cli/run), or invoked from an application through an AgentPM SDK. You don't need Harness merely to call an individual Tool.

### Node and Python Tools can be used across languages

The Tool's implementation language doesn't have to match the application calling it. **A Node application using the AgentPM Node SDK can invoke an installed Python Tool; a Python application using the AgentPM Python SDK can invoke an installed Node Tool.**

AgentPM makes this possible by delegating execution to its CLI, which launches the Tool using its declared runtime. It doesn't translate code between languages. The installed Tool, compatible interpreter, dependencies and required environment still have to be available.

For a working example, see [Run Tools from Node](/docs/v0.2/run/node) or [Run Tools from Python](/docs/v0.2/run/python). For the exact execution contract, use [Tool execution](/docs/v0.2/reference/tool-execution).

## Combine Components when the task calls for it

A maintainer-assistance Agent Package might reference a Tool that summarizes notes, a Skill that explains the review process and Knowledge containing team guidance. A Loop could describe phases for the task. Another developer could reuse the Tool alone in a separate application.

You don't need all six kinds, and you don't need to adopt a particular Runner simply to reuse an individual Component.

**An authored composition**

An Agent Package can reference independently reusable Components. These relationships declare composition; they do not establish execution order or local readiness.

- Diagram element: Agent Package
- Diagram element: Tool
- Diagram element: Skill
- Diagram element: Knowledge
- Diagram element: Memory Blueprint
- Diagram element: Instruction Profile
- Diagram element: Loop
- Agent Package → selected Components: authored dependencies and bindings.
- A compatible Runner interprets a supported Loop; the package itself does not execute.

When you're ready to describe how an Agent Package brings pieces together, continue to [Composition](/docs/v0.2/concepts/composition). To author a specific Component, follow its linked guide rather than trying to derive every manifest field from this overview.
