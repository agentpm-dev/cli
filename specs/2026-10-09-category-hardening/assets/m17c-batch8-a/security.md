# Security & Trust

When you install an **Agent Package**, you may be bringing together an executable **Tool**, procedural **Skill**, prepared **Knowledge**, **Memory Blueprint**, **Instruction Profile** or **Loop**. Before using it, you want to know where it came from, what was checked, who can access it, and what it will be allowed to do.

AgentPM provides several ways to answer those questions. Each establishes something different; none is a blanket promise that a package is safe to run.

## Understand the trust boundaries

| Mechanism | What it helps you understand |
| --- | --- |
| [APDS validation](/docs/v0.2/security/package-health#read-the-scope-of-validation) | Does the package definition meet the rules of its declared standard? |
| [Author signing](/docs/v0.2/security/signing#key-concepts) | Was this release signed by a key authorized by its namespace? |
| [Registry attestation](/docs/v0.2/security/signing#what-gets-signed) | Has the Registry signed a statement about this release? |
| [Local verification](/docs/v0.2/security/signing#verify-during-installation) | Can your CLI verify the required cryptographic evidence and downloaded artifact? |
| [Malware scanning](/docs/v0.2/security/malware-scanning#interpret-scan-results) | Were threats detected in the artifacts that were scanned? |
| [Package Health](/docs/v0.2/security/package-health#inspect-a-selected-release) | What evidence is available for the particular package version you are considering? |
| [Namespace access](/docs/v0.2/security/namespaces#org-roles-and-permissions) | Who may see, install, publish or manage the packages? |
| [Harness approvals](/docs/v0.2/run/configure-harness#5-add-advanced-features-when-required) | Which actions require approval during execution? |

For example, a valid, signed **Tool** with a clean scan might legitimately delete files or send messages. Its signature helps establish the integrity and origin of its release; it does not tell you whether every action it performs is appropriate. A **Skill**, **Instruction Profile** or **Loop** can also change what an agent does without itself being executable Tool code.

## Evaluate a package before using it

Start with [Reading Package Health](/docs/v0.2/security/package-health). Inspect the selected release, review its source or definition and dependency information, and decide which checks you require. If you use AgentPM Harness, review its [configuration](/docs/v0.2/run/configure-harness), permissions and approval settings for your environment. Approval settings determine when Harness asks permission to perform an action. They do not isolate the Tool's code from your machine.

## Publish and manage packages

Learn how to [sign a release](/docs/v0.2/security/signing), understand [malware scan results](/docs/v0.2/security/malware-scanning), and use [namespace access control](/docs/v0.2/security/namespaces) and [Personal Access Tokens](/docs/v0.2/security/pats) appropriately. If you automate publication, follow [Publish from CI](/docs/v0.2/workflows/publish-from-ci).

## Understand data handling

[Telemetry and privacy](/docs/v0.2/security/telemetry) explains AgentPM's product analytics, CLI opt-out, feedback and the distinction between analytics and agent execution. See the [Privacy Policy](https://www.agentpackagemanager.com/privacy) for privacy disclosures.
