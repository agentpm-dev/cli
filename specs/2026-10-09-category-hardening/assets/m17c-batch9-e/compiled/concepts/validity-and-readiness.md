# Validity and readiness

A valid Agent Package is not necessarily a runnable Agent Package. And a runnable definition is not necessarily ready to execute in your environment.

These distinctions matter when installing, reusing and troubleshooting packages. Instead of asking whether a package simply "works," ask **what has actually been checked**.

## Six different questions

| Question | What an answer establishes | What it does not establish |
|---|---|---|
| **Is the definition valid?** | Its declarations conform to the applicable, evaluated standard and scope | That it has been published, installed or can be executed |
| **Is the release available?** | The intended published version is accessible through the Registry | That the local environment can use it |
| **Is it installed?** | The selected package and dependencies were installed and recorded | That an agent has started |
| **Does a Runner support it?** | The Runner can interpret the relevant definition and capabilities | That providers, credentials and local services are ready |
| **Is this environment ready?** | Necessary local Runner configuration and requirements have passed preflight | That the task will produce a successful outcome |
| **What happened in execution?** | The Run's observed status, output and trace | That every other task will also succeed |

These aren't six mandatory steps for every artifact. For example, you can use an individual Tool directly without a Harness Agent Run. The table separates different kinds of evidence.

## Definition validity comes first

AgentPM's **Agent Package Definition Standard (APDS)** specifies how supported artifacts are structured and interpreted.

A result of validation should be read at the scope actually evaluated. Checking an individual manifest is not the same as inspecting all resolved dependencies or packaged files, and unsupported or unavailable information is not a successful conformance check.

A conformant Agent Package can have **no Tools and no Loop**. A missing Loop does not, by itself, make the authored definition invalid.

Learn about the contract in the [Manifest reference](/docs/v0.2/reference/manifest) and the [APDS 1.0.0 specification](/standards/agentpm/1.0.0).

## Publication and installation are separate

The Registry can make a selected package version available for discovery and installation. An installed workspace can record its exact selected versions in `agent.lock`.

Neither event starts a Tool or an agent. A published release can be unavailable to a particular user because of visibility or authorization, and a successful install can still leave runtime prerequisites unmet.

For the practical process, see [Install and update](/docs/v0.2/workflows/install-and-update).

## Runner compatibility is not local readiness

A **Runner** interprets Agent Package definitions it supports. AgentPM Harness is one such Runner.

Consider two situations:

- **Valid but not Harness-runnable:** an Agent Package has no Loop. That may be valid under APDS, but Harness requires a compatible Loop for execution.
- **Supported but not ready here:** the Agent Package has a supported Loop, but this machine has no configured model provider, credential or required runtime service.

These need different fixes. Changing the manifest is not the same as configuring the environment.

Harness offers a readiness preflight using `agentpm harness <package-spec> --json`. See [Run with Harness](/docs/v0.2/run/harness) and [Configure Harness](/docs/v0.2/run/configure-harness) for complete setup and commands.

## A successful preflight is not a successful Run

Preflight examines support and configuration before execution. Actual results depend on the task, model, Tools and other runtime behavior.

Inspect the Run's **terminal status**, output and trace rather than inferring success from an exit message or from the presence of a Tool call.

For example, a maintainer-review task may validly finish by handing work to another maintainer. A `handed_off` outcome can represent successful task completion if the task expected a handoff. A provider error or limit failure is not success. A short supplied-text task may finish without invoking a Tool at all.

Read [Understand your first Run](/docs/v0.2/start/understand-your-first-run) to connect these distinctions to a real first-use example.

## Package Health and security evidence answer additional questions

A signature, Registry attestation, malware scan or declared compatibility requirement provides information about a specific check or claim. None is a blanket statement that a package is safe, high-quality or runnable everywhere.

Similarly, stars and install counts show interest and usage, not independent security verification.

Always inspect the evidence for the **selected package version** and note whether a check was verified, not evaluated, incomplete, unavailable or inapplicable. See [Package Health](/docs/v0.2/security/package-health) and [Signing](/docs/v0.2/security/signing) for the detailed interpretation.

## Where to go next

If you're new to AgentPM, [Try an Agent Package](/docs/v0.2/start/try-an-agent-package) walks through installation, configuration, preflight and your first useful Run. For technical interpretation, use the [Harness reference](/docs/v0.2/reference/cli/harness) and the [APDS specification](/standards/agentpm/1.0.0).
