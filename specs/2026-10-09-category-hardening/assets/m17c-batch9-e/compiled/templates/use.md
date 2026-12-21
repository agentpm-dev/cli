# Use a Template

A **Template** is a reusable starting point for a project. It can include application files, configuration, and dependencies on Agent Packages or Components. When you use a Template, AgentPM generates a **new project that you own**, ready for you to inspect and customize.

You don't need to know how to write a Template manifest to use one. The important idea is that **the published Template and the project it produces are two different things**.

## Why use a Template?

Suppose your team has already worked out how to set up an automation project: the right scripts, configuration files, dependencies, starter examples and tests. Instead of asking every developer to copy those pieces by hand, you can share a Template.

A Template is useful when you want to:

- **Avoid repeated setup.** Begin with a known project structure rather than an empty directory.
- **Reuse integrations.** Start with declared AgentPM dependencies and guidance for how the project is intended to run.
- **Make it your own.** Change the generated files without changing the published Template or anyone else's project.
- **Share a starting point.** Offer a common setup for a team while allowing each generated project to evolve separately.

This fits Agent Package Management's broader goal of making agent systems and their surrounding software easier to reuse. But a Template is **not** itself an Agent Package: an Agent Package describes one authored agent system; a Template describes how to *create a project*. The generated project may or may not contain an Agent Package.

## From published Template to your own workspace

**Choose, generate, customize**

The published Template stays unchanged. AgentPM creates a separate project for you to work in.

- Diagram element: Template: selected version
Reusable starter files and declarations
- Diagram element: agentpm new
Generate your project
- Diagram element: Your project
Files you can inspect, edit and run
- Choose a published Template version as the starting point.
- agentpm new copies and renders starter files, installs declared dependencies and creates the project metadata.
- Customize the new project independently. Suggested commands are not run during generation.

`agentpm new` copies and renders the starter files, resolves and installs declared AgentPM dependencies, and creates the project's root `agent.json`, workspace metadata, `agent.lock` and Template origin record. [Generated workspace anatomy](/docs/v0.2/templates/workspace) explains those files.

AgentPM displays the Template author's suggested commands as possible next steps. Before running any of them, review the generated README and source and complete the application's required setup.

Your project can evolve independently. Editing it doesn't change the published Template, and a new Template version doesn't overwrite projects you've already generated.

## Two very different kinds of starter

These are two published Template releases with maintained source examples. They demonstrate the range of projects a Template can create, rather than two mandatory steps in the same tutorial.

| | CLI Automation Worker | Harness Minimal Agent |
|---|---|---|
| **Package** | [@zack/cli-automation-worker](https://agentpackagemanager.com/templates/8b738be0-596e-404f-b053-086ff4d7cfea/v0.1.1/overview) | [@zack/harness-minimal-agent](https://agentpackagemanager.com/templates/b062f6a6-1188-4ecd-9fac-722e27d7fcf5/v0.1.2/overview) |
| **Selected version** | 0.1.1 | 0.1.2 |
| **Generated project** | Shell-based automation using individual installed Tools | Workspace configured for a published Agent Package and Harness |
| **How work runs** | Scripts call `agentpm run` for Tools | A configured `agentpm harness` executes an Agent |
| **Key dependency** | [@zack/document-convert 0.1.1](https://agentpackagemanager.com/tools/9462ad49-3ce6-4626-888f-f2ce446f940f/v0.1.1/overview) and [@zack/summarize-text 0.1.11](https://agentpackagemanager.com/tools/b36a9384-ed1b-4379-80ce-736f520dcd5c/v0.1.11/overview) | [@zack/devwork-copilot 0.1.11](https://agentpackagemanager.com/agents/3199cd1c-dfe1-4f08-92a9-fdebef838c86/v0.1.11/overview) and its dependency graph |
| **Before running** | Bash and Python 3.11+; `OPENAI_API_KEY` for summarization, which makes a paid model request | Configure a model/provider and compatible Knowledge support; the supplied configs do not configure an embedding provider for the included vector corpus |

The maintained [CLI Automation source](https://github.com/agentpm-dev/agentpm-examples/tree/main/template-packages/cli-automation-worker) and [Harness Minimal source](https://github.com/agentpm-dev/agentpm-examples/tree/main/template-packages/harness-minimal-agent) include their scaffold READMEs and tests.

The Harness starter supports the interactive TUI and headless execution. Its default OpenAI configuration requires a model key and incurs provider usage; its Ollama alternative requires a running local model. See its README for the complete requirements.

The first starter shows that **a Template does not have to create a Harness-driven Agent**. The second shows how a Template can prepare the files and settings around an Agent Package. Neither Template automatically runs its workflow during generation.

## How do I choose a Template?

On a selected Template version's Registry page, inspect:

- **Purpose and execution surface.** Is this for shell automation, a Python or Node application, Harness, MCP or a multi-Agent workspace? An execution-surface label expresses author intent; it doesn't install or guarantee that runtime.
- **Source and files.** What scripts, configuration, sample inputs and README will be copied? Review code before you choose to execute it.
- **Dependencies.** Which Agent Packages and Components will AgentPM resolve and install, and what versions or environments do they require?
- **Variables.** Which non-secret values are needed to create the project, such as its name or report label?
- **Next steps.** What does the generated project ask you to configure, test or run? What accounts, credentials, services or costs might that involve?

The Template's **README** explains the reusable starter to a prospective consumer. After generation, the **new project's README** explains how to work with that project. These are distinct documents; see [Generated workspace anatomy](/docs/v0.2/templates/workspace).

## Generate, then decide what to run

The command shape is:

```bash
agentpm new <template-ref> <project-directory> --var key=value
```

For example, the published CLI Automation Worker declares a `workflow_label` variable. Its exact, versioned first-use path, including setup, execution, expected output and verification, is covered by [Start from a Template](/docs/v0.2/start/from-a-template).

Generation can perform dependency installation and runtime environment preparation; it isn't a general permission to execute Template-provided scripts, app entrypoints or shell hooks. You choose when to run the new application's commands after inspecting them. Public Template generation does not require an AgentPM account; private packages require appropriate access.

After generation, you may edit the local files and use `agentpm install` to resolve changed declarations. A successful `agentpm new` is not proof that a model provider, external service or every application dependency is ready.

## Where to go next

Read [Generated workspace anatomy](/docs/v0.2/templates/workspace) to understand the files in your new directory. If you want to create a starter for others, continue to [Author a Template](/docs/v0.2/templates/author). For the complete working example, follow [Start from a Template](/docs/v0.2/start/from-a-template); for precise CLI options, see [`agentpm new`](/docs/v0.2/reference/cli/new).
