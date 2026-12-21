# Lifecycle

An Agent Package is useful when developers can manage it like other software: give it an identity, declare its dependencies, validate the definition, choose versions and reuse it in another project.

**Agent Package Management** is the set of tools and practices for doing that with complete agents and their reusable parts. The [Agent Package Management introduction](/agent-package-management) uses the same terminology and explains why the approach matters.

These activities are not a mandatory sequence. You can author and use local packages without publishing anything, and installation does not automatically execute a package.

## Define and validate

An author starts with a package definition, conventionally in `agent.json`. It identifies the package kind, name, version and other requirements. An Agent Package can also declare Components and their relationships.

The [Agent Package Definition Standard (APDS)](/standards/agentpm/1.0.0) defines the format and meaning of supported declarations. AgentPM's `agentpm lint` command checks a definition against the relevant rules.

Validation tells you about what was checked. It does **not** prove that a particular Runner is configured to execute the package.

To create your own definition, see [Build an Agent Package](/docs/v0.2/start/build-an-agent-package). To inspect the exact manifest fields, use the [Manifest reference](/docs/v0.2/reference/manifest).

## Publish and discover

Authors can publish versioned artifacts to a Registry, where other developers can discover and inspect them. Publishing is optional for local work.

A published Agent Package can reference independently published Components rather than copying every dependency into the same archive.

The **Registry** makes published versions available and exposes the information needed to inspect the selected release. Discovering a package does not establish that it is suitable or ready to run on your machine.

When you are ready to distribute something, follow [Publish your first package](/docs/v0.2/workflows/publish). For browsing, start with [Discover packages](/docs/v0.2/workflows/discover-packages).

## Install and reuse

The **Manager**, implemented by AgentPM's CLI, resolves and installs package versions. An installation can produce an `agent.lock` file recording the selected dependencies for reproducibility.

Installing prepares the package and its required local artifacts. It does not invoke a Tool, open an agent session or start a Runner.

Different projects can consume the same published Tool or Skill independently. A project can also install an Agent Package that brings several Components together.

See [Install and update](/docs/v0.2/workflows/install-and-update) for the practical workflow.

## Use the installed artifact

What happens next depends on the artifact and your application:

- **Tool:** invoke an installed executable capability directly with `agentpm run`, or through a Node or Python SDK.
- **Other Components:** load or inspect their authored content and metadata through supported consumers.
- **Agent Package:** a compatible **Runner** can interpret its supported definition and execute the agent in a configured environment. **AgentPM Harness** is the built-in Runner.
- **Template:** scaffold a workspace using `agentpm new`; follow the generated project's actual supported execution surface.

Loading a definition through an SDK is not the same as running an agent. And the presence of a Loop or a published package does not itself supply model credentials, compatible runtimes or authorization.

[Run and integrate](/docs/v0.2/run/choose-integration) explains the available consumption paths.

## Four responsibilities, working together

AgentPM brings together four roles that may be implemented separately:

| Role | What it does |
|---|---|
| **Standard** | Describes the package format, requirements and meaning of declarations |
| **Registry** | Makes published package identities and versions discoverable and available |
| **Manager** | Handles package creation, dependency resolution, installation and publication |
| **Runner** | Interprets and operates a supported agent in a configured environment |

[Agent Package Management introduction](/agent-package-management) explains these same roles in broader context. AgentPM includes a Registry, a CLI-based Manager and Harness as a Runner; a valid package definition need not be tied to those particular implementations.

## From lifecycle to readiness

You can have a valid package that has not been published, a published package that is not installed, or an installed Agent Package that cannot run under a particular Runner.

These are different stages and different claims. Continue to [Validity and readiness](/docs/v0.2/concepts/validity-and-readiness) to understand how to distinguish them.
