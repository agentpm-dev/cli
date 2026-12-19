# Package Health

How do you decide whether to install a package you have not used before? Package Health collects information about a particular published version. It helps you understand what the publisher has declared, what AgentPM has checked, and what remains unknown.

You do not need to be a security specialist to read it. Begin with three questions:

- **What was checked?** A package definition, the release's signature, a particular file or something else?
- **Who checked it, and when?** Was information supplied by the author, evaluated by the Registry, or verified on your own machine?
- **What does the result mean for my use?** A successful check addresses a specific question, not every possible risk.

## Inspect a selected release

Find a package in [Explore](/explore), choose an exact version, and open **Health & Security**. This information applies to the selected version, not every version of the package. Expand details when you need to understand the source of a result or when it was evaluated.

Health is available for Agent Packages, Templates and all six reusable Component kinds. Its contents vary with the kind and release format. Not every check is relevant to every package.

## Understand the evidence

| Information | What it tells you | What it does not prove |
| --- | --- | --- |
| Standard | The rules the package definition says it follows, such as AgentPM APDS 1.0.0. Older packages may have a standard inferred by the Registry instead. | That validation was performed. |
| Definition validation | Whether a particular check of the definition, dependencies or packaged files met the standard's rules. | That an agent will run successfully or behave as intended. |
| Integrity | A digest is a fingerprint calculated from data. The expected digest provides a value to compare against downloaded bytes. | That the bytes were downloaded and checked by your own machine simply because a digest is displayed. |
| Author signature | A cryptographic signature ties a release to an authorized signing key. A verified result names the party that actually checked it. | That the publisher's code or instructions are trustworthy. |
| Registry attestation | A separate signed statement by the Registry about the release it accepted. | That the Registry independently reviewed the package's behavior. |
| Malware scan | Whether the scanner detected threats in the artifacts it actually scanned. | That there are no vulnerabilities or that every dependency or behavior is safe. |
| Dependencies | Information about the packages a definition refers to and the versions the Registry could resolve for inspection. | That your local dependency lock or downloaded files have been verified. |
| Metadata | Useful context such as publication date, declared license, supported targets and withdrawal status. | Legal assurance, quality of maintenance or readiness for your machine. |

An **artifact** is a packaged downloadable file. Some releases contain one archive; Python Tool releases may provide multiple target artifacts. A scan result for one does not automatically cover the others.

### Read the scope of validation

APDS validation answers whether the package follows its standard at a particular scope. Standalone validation examines the definition itself; packaged validation examines the packaged contents; resolved validation includes the dependency context. Not every historical release has evidence for all of these. A declared or inferred standard is separate from the result of an actual validation.

### Read the scope of verification

When Health identifies a signature as verified by the Registry, it means the Registry performed that check. It is not the same as verifying it independently using the CLI. A displayed expected digest is a reference value, not a newly completed byte comparison.

Evidence can also have different times: when the Registry observed the information, when a validation or scan actually happened, and when a signature or integrity check was performed. A new page view is not proof that an earlier check was repeated.

## Interpret results, including missing evidence

| Result | Plain-language meaning |
| --- | --- |
| Declared or advisory | Information or guidance is available, but it is not proof of a completed check. |
| Passed | A particular check completed successfully at its stated scope. |
| Verified | A particular cryptographic or integrity check succeeded; read who verified it. |
| Unknown, incomplete or not evaluated | Information needed to make the claim is missing, incomplete or not checked. |
| Failed | A check produced a negative result. |
| Not applicable | The question does not apply to this package or release format. |

Unknown is not the same as failed; neither is the same as passed. For example, an old validation report may lack evidence about which validation policy was used. A Registry attestation may be recorded but current verification may be unavailable if the required signing-key information is expired or unavailable. Neither establishes that package bytes were altered.

### Example: evidence available

The [@zack/devwork-copilot@0.1.11](https://agentpackagemanager.com/agents/3199cd1c-dfe1-4f08-92a9-fdebef838c86/v0.1.11/security) Agent Package provides a concrete example. When inspected on **19 December 2026**, its selected-version evidence showed:

| Check | Recorded result | Scope |
| --- | --- | --- |
| APDS validation | Passed | Standalone, packaged and resolved checks; no Runner execution |
| Author signature | Verified by Registry | One author signature bound to this release |
| Registry attestation | Verified by Registry | Matching Registry statement; authenticated key list valid until 20 February 2027 |
| Malware scan | Passed | Complete, clean scan covering its one archive; finished 10 December 2026 |
| Archive digest | Declared | Expected digest recorded; the Health request did not download the archive |

This is a dated observation, not a promise that future checks will return the same results. Open the linked version to inspect current evidence. The scan's completion date is older than the observation date: loading Health does not rerun the scan.

Even with those results, examine the package's instructions, executable code, dependencies and runtime permissions. A successful check answers its named question, not whether every possible behavior is appropriate.

### Example: evidence missing

**Isolated test example, not a public release.** An Instruction Profile was published without an author signature into a local test namespace where signing was optional. Publication succeeded and its Registry attestation verified. Its APDS checks passed, while its malware scan remained queued and incomplete.

The author-signature result was **Not evaluated**, with reason `signature_absent`. This is different from a signature that was present but failed verification. Optional signing allows this publication state; the other checks do not supply the missing author signature.

Installing that fixture with `--require-signature` failed with:

```text
at least one valid trusted author signature is required
```

The CLI rejected it before downloading an artifact or writing installed packages or `agent.lock`. The queued scan was not described as clean.

If your policy requires author signing, choose a signed release or ask the publisher to publish a new signed version. A signature cannot be attached retroactively to that published version.

## Check dependencies and readiness

Dependency evidence is a current Registry inspection of authorized metadata, not a historical installation record. If a graph cannot be fully inspected, Health can report incomplete evidence without revealing private dependencies. Python dependency-resolution evidence checks recorded distribution metadata, not whether wheels are installed or free of known vulnerabilities.

For an Agent Package, check the [Harness requirements and configuration](/docs/v0.2/run/configure-harness) for your environment. For a Tool, check the supported runtime and platform. A package definition that conforms to APDS is not a promise that every Runner can execute it.

## Verify during installation

Select the same exact version you inspected. In a new project directory, the same exact Agent Package used above can be installed with both verification requirements:

```bash
agentpm install @zack/devwork-copilot@0.1.11 --require-signature --require-attestation
```

This command was checked successfully with CLI **0.1.48**. This Agent Package's Tool dependencies need Python 3.11+ and Node.js 20+ for installation; no model call is made by this command.

These options require the CLI to verify the corresponding cryptographic evidence rather than relying on a website badge. If required evidence is missing, invalid or cannot be authenticated, the strict install fails. Read [Signing and verification](/docs/v0.2/security/signing) to understand the two requirements.

Templates are different: use [a Template](/docs/v0.2/templates/use) to generate a workspace. The `agentpm install` command rejects Templates, and the current `agentpm new` command does not expose these two strict verification flags. Inspect the Template's Health evidence without treating successful generation as independent signature verification.

## Make a decision

1. Choose an exact release.
2. Review the available evidence, its scope and any unknown or failed checks.
3. Inspect the definition, code and dependencies relevant to the planned use.
4. Apply your verification requirements during installation, where supported.
5. Review credentials, runtime permissions and approval settings before execution.

There is no universal Package Health score. Use the evidence to make a decision for your environment. For automated inspection, see the [Package Health API](/docs/v0.2/reference/package-health-api).
