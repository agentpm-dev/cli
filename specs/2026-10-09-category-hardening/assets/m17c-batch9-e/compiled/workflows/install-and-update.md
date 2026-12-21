# Install and update

Installing with AgentPM brings a selected published package and its declared dependencies into your local project. A **dependency** is another package the artifact needs; a **version constraint** describes which releases are acceptable.

AgentPM resolves those requirements to concrete versions, prepares installed files and records the result in `agent.lock`. **Installation does not call a Tool, start an Agent or prove that its runtime configuration is ready.**

If you're still choosing what to reuse, start with [Discover packages](/docs/v0.2/workflows/discover-packages).

## Two ways to install

**Direct install:** you chose a published artifact and want it available locally.

Install the [CLI](/docs/v0.2/reference/cli/install-cli) first. The Agent Package below references Tools that require Python 3.11+ and Node.js 20+. No model API key is needed for installation.

From an empty project directory:

```bash
agentpm install @zack/devwork-copilot@0.1.11
```

This installs the Agent Package and its declared Components.

In a project with a local Agent Package `agent.json`, a direct Component install also adds the dependency to that file. Installing another Agent Package leaves the local manifest unchanged.

**Manifest-driven install:** your project already has a local `agent.json` that declares Components and version requirements.

```bash
# From the directory containing your authored agent.json
agentpm install
```

AgentPM reads the local declaration, resolves eligible dependency releases, installs them, and writes the lockfile. This is the normal follow-up when you edit a local Agent Package's dependency declarations. Your own Agent Package stays in your project directory; its dependencies are installed under `.agentpm/`.

Templates are different: use `agentpm new` to generate a new project. In a generated multi-root workspace, edit its manifests or `agentpm.workspace.json` and rerun `agentpm install`; do not try to add an arbitrary spec using `agentpm install <spec>` there. See [Generated workspace anatomy](/docs/v0.2/templates/workspace).

## Exact versions, ranges and the lockfile

A package can be requested at an **exact version**, such as `@zack/devwork-copilot@0.1.11`, or with a compatible range, such as `@zack/devwork-copilot@^0.1.11`.

With a range, the resolver may choose a newer eligible release when you perform a normal resolution. An exact version asks for that specific release. Default selection and prerelease/yanked policies have more rules; see [CLI install reference](/docs/v0.2/reference/cli/install).

**From declared requirements to a reproducible installed package graph**

AgentPM resolves your declared requirements, records the selected graph, and prepares the packages in this project.

- Diagram element: Authored requirements
agent.json declares package names and acceptable versions.
- Diagram element: Locked graph
Resolution selects exact versions, integrity and dependency relationships for agent.lock.
- Diagram element: Installed state
.agentpm holds extracted artifacts, cached archives and any prepared runtimes.
- A frozen install replays the locked graph. It can still contact the Registry for authorization and downloads, and prepare local runtimes.
- Machine-specific targets and environment paths belong to local state, rather than the portable lockfile.

The important distinction is:

| File | Question it answers |
|---|---|
| `agent.json` | What packages and version constraints did I declare? |
| `agent.lock` | Which exact versions, integrity identities and relationships were resolved? |
| `.agentpm/` | Which package artifacts, cached bytes and prepared runtimes are available locally? |

A lockfile is useful when teammates and CI should resolve the same package graph. It does not contain your credentials and does not grant access to private releases.

## Reuse the locked graph

After a successful manifest-driven installation, review the generated lockfile and run this from the directory containing `agent.json`:

```bash
agentpm install --frozen
```

For a direct install in a directory without `agent.json`, repeat the package spec:

```bash
agentpm install @zack/devwork-copilot@0.1.11 --frozen
```

This **replays the recorded resolution** rather than silently choosing a substitute version. It can still need to download artifacts or prepare runtimes for the local machine. A frozen install may fail when the lockfile and authored requests don't agree, the release is inaccessible or the local platform cannot consume it; it should not rewrite the lock to make the error disappear.

For a reproducible authored project, keep `agent.json` and `agent.lock` together. For a direct install, keep the package spec with the lockfile. Verify the corresponding frozen command on a fresh consumer before treating the installation as portable.

## Update deliberately

When you want different package versions, change the authored requirement and perform a normal install. Then inspect the updated `agent.lock` rather than assuming a lock changed merely because a newer version exists.

The three commonly confused options mean different things:

| Operation | Intended result |
|---|---|
| `agentpm install` | Resolve current authored requests and install the chosen packages; repeat the spec for a direct install without a local manifest |
| `agentpm install --refresh` | Refresh installed AgentPM artifacts and repair supported local runtimes; repeat the spec for a direct install. This does not change your authored constraints |
| `agentpm install --frozen` | Replay the current lock without substituting versions; repeat the spec for a direct install |
| `agentpm install <spec> --update-range` | For supported direct/local-manifest workflows, adjust an incompatible declared range to the requested spec before resolving |

Don't use `--refresh` as shorthand for "upgrade everything." See the [Install reference](/docs/v0.2/reference/cli/install) for details on these options.

## Where did AgentPM put the packages?

Most local projects keep AgentPM-managed state under a project-local `.agentpm/` directory. A representative **installed** layout is:

```text wrap=false
my-project/
  agent.json                 # authored local definition
  agent.lock                 # exact resolved dependency graph
  .agentpm/
    agents/                  # installed published Agent Packages
    tools/                   # installed Tools
    skills/                  # installed Skills
    knowledge/               # installed Knowledge
    memory/                  # installed Memory Blueprints
    profiles/                # installed Instruction Profiles
    loops/                   # installed Loops
    cache/                   # verified downloaded package archives
    runtimes/
      python/                # managed environments for applicable Python Tools
```

A selected version is stored under a kind-specific path such as `.agentpm/tools/<namespace>/<name>/<version>/`. Multiple exact versions of an artifact can exist on disk at once. The active resolution and effective capability selection still follow the relevant manifest/Runner rules.

Directories can be empty when no package of that kind is installed. Managed Python environments are created only where needed, under `.agentpm/runtimes/python/<namespace>/<name>/<version>/<target>/<fingerprint>/`. Interpreter, platform and resolution details help identify the right environment for this machine.

AgentPM also keeps reusable resolver and Python distribution caches in the operating system's user cache directory. Those are separate from this project's downloaded package archives in `.agentpm/cache/`. The lockfile records the logical package graph rather than machine-local environment paths.

Generally **edit authored manifests and app files, not the extracted package or cache directories**. Reinstall from the supported source declarations when you need to repair local state. For a deeper view of target-specific Python installation, see [Tool execution](/docs/v0.2/reference/tool-execution) and [Install reference](/docs/v0.2/reference/cli/install).

## What installation establishes

Install can select, download, verify and prepare a package graph. A Tool may still need a credential or input file; a Harness Agent may still need a model provider, supported Loop, approval configuration or compatible Knowledge/Memory runtimes.

You can require stronger install-time evidence with policies such as `--require-signature` and `--require-attestation`, but those checks do not make untrusted code harmless or establish application-level correctness. See [Package health](/docs/v0.2/security/package-health).

**Private packages:** public installation generally works without an AgentPM account. Private namespaces require authentication **and** authorization; a lockfile is not a pass. Follow [Private packages](/docs/v0.2/workflows/private-packages) for the complete access workflow.

## Next steps

To invoke an independently installed Tool, read [Tools](/docs/v0.2/components/tools) or [Tool execution](/docs/v0.2/reference/tool-execution). To execute a supported Agent Package, continue to [Run with Harness](/docs/v0.2/run/harness) and [Validity and readiness](/docs/v0.2/concepts/validity-and-readiness). To release your own artifact, read [Publish your first package](/docs/v0.2/workflows/publish).
