# devwork-maintainer-style

`devwork-maintainer-style` is an AgentPM Instruction Profile Component for repository-maintainer triage and follow-through workflows.

It packages the durable behavioral layer for maintainer assistance: role, objectives, tone, formatting guidance, approval boundaries, and authored constraints. The goal is to keep maintainer-facing behavior portable and inspectable across agents and local apps without burying it inside workflow code.

Use it for:

- summarizing issue queues and maintainer priorities
- drafting concise maintainer comments and follow-up notes
- keeping approval-minded write actions explicit in repository workflows

The package includes:

- [agent.json](agent.json)
- [README.md](README.md)

## Release 0.1.1

This source release declares APDS `agentpm` `1.0.0` and pins its schema hint to the `apds-v1.0.0` tag. The entire authored Profile payload is unchanged: identity, objectives, principles, audience, communication, boundaries, constraints, and compatibility hints. Only packaging metadata and this README change.

The intended Registry identity is `@zack/devwork-maintainer-style@0.1.1`. Local validation and packaging do not establish publication, Registry verification, or execution readiness; owner publication and fresh-install checks are separate release gates.

## Validate and package locally

Prerequisite: an AgentPM CLI that supports APDS `agentpm` `1.0.0` and `agentpm package`. This Profile has no language dependencies, dedicated build/inspect command, generated content, or model credentials to configure. Inspect the authored guidance directly in [agent.json](agent.json).

From this directory:

```bash
export AGENTPM_TELEMETRY=0
export AGENTPM_BASE_URL=https://api.agentpackagemanager.com
agentpm lint --strict --apds standalone
agentpm lint --strict --apds packaged --package-root .
agentpm package --strict --machine --output target/agentpm/build
```

The last command builds a package archive and `package-build.json` descriptor without publishing. Keep them together for the owner's publication step. Strict conformance validates the definition and supplied package files; it does not demonstrate that a consuming Runner applies the guidance.

## Use after publication

Once `0.1.1` is published and independently verified, install the exact version from a consumer workspace:

```bash
export AGENTPM_TELEMETRY=0
export AGENTPM_BASE_URL=https://api.agentpackagemanager.com
agentpm install @zack/devwork-maintainer-style@0.1.1
```

To compose it into an Agent Package, merge the following excerpt into that Agent's `agent.json`, retaining its other dependencies and bindings, then run `agentpm install` there:

```json
{
  "profiles": ["@zack/devwork-maintainer-style@0.1.1"],
  "bindings": {
    "global": {
      "profiles": ["@zack/devwork-maintainer-style"]
    }
  }
}
```

This excerpt is not a complete standalone manifest. A compatible consuming Runner or host must apply the authored binding. Installing this Profile does not execute or activate it, and AgentPM does not enforce its behavioral constraints or guarantee that a model follows them.

The unchanged compatibility hints request at least 2,000 context tokens and Tool use, and recommend structured output. These hints do not grant Tool access. A consuming Agent needs its own authorized Tool bindings, compatible Loop, model configuration, and any provider credentials; model calls may incur costs. This Profile alone has no run command and performs no GitHub actions. Approval-minded guidance does not replace the consuming workflow's authorization checks.

The source for this Instruction Profile can be found [here](https://github.com/agentpm-dev/agentpm-examples/tree/main/profile-packages/devwork-maintainer-style).
