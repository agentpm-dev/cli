# M17D Checkpoint E — shared community policy editorial handoff

Owner-approved direction, 2026-12-21. This is the proposed copy for a shared public `agentpm-dev/.github` repository, not a policy already published or a claim that any administrative setting is enabled. Implement after confirming repository availability and access; keep repository-specific build/test guidance in each public README. The private Registry and website remain closed source.

## Decisions and implementation boundaries

- Create or reuse the public organization default community-health repository. Use the same policies for the four public AgentPM repositories, with no need for duplicate local copies unless required by a tested integration. Verify inheritance and direct README links before the release.
- Enable GitHub private vulnerability reporting on each of CLI, Node SDK, Python SDK and Examples if available. Confirm that the reporting entry point is actually offered to reporters and the maintainer can receive reports. If administrative access is unavailable, request the owner's action; do not claim that the setting is enabled.
- The owner created and approved `security@agentpackagemanager.com` on 2026-12-21 as an alias delivering to the existing monitored `support@agentpackagemanager.com` mailbox. Use the security alias as the primary private security email and the support address as the fallback and ordinary support contact. Before publication, obtain owner confirmation of a benign external inbound delivery test; if not yet verified, keep the working support address in the published security copy until delivery is confirmed. Alias setup is confirmed, but external delivery is not yet evidenced. Do not change email/DNS configuration on the owner's behalf.
- No response SLA, paid support tier, bounty, fixed disclosure timeline, broad safe-harbor authorization, CLA, DCO, formal governance or new approval requirement is introduced here. No separate code of conduct or CODEOWNERS policy is required at this stage; keep a concise conduct expectation in contributing guidance.
- The owner approved the solo-maintainer branch-protection baseline for public repositories only on 2026-12-21: PR required, validated PR CI where available, resolved conversations, no force pushes or deletion of `main`, and zero required approving reviews. Codex owns administrative configuration and evidence as scoped in `tasks.md`, after verifying the release merge path. Leave the private Registry and website unchanged; never make them public or purchase a plan to obtain branch protection.

## README.md (organization community-policy repository)

```markdown
# AgentPM community guidelines

Shared guidance for contributing to and getting help with AgentPM's open-source CLI, SDKs and maintained examples.

- [Contributing](CONTRIBUTING.md)
- [Security reporting](SECURITY.md)
- [Support](SUPPORT.md)

For the product and documentation, visit [AgentPM](https://agentpackagemanager.com) or [the documentation](https://agentpackagemanager.com/docs/latest).
```

## CONTRIBUTING.md

```markdown
# Contributing to AgentPM

Contributions to the public AgentPM CLI, SDKs and maintained examples are welcome. Bug fixes, tests, documentation improvements, example improvements and ideas for new capabilities all help the project.

## Choose the right repository

- [CLI and Harness](https://github.com/agentpm-dev/cli)
- [Node SDK](https://github.com/agentpm-dev/sdk-node)
- [Python SDK](https://github.com/agentpm-dev/sdk-python)
- [Examples](https://github.com/agentpm-dev/agentpm-examples)

Each repository's README describes its local development setup and verification commands. See [AgentPM documentation](https://agentpackagemanager.com/docs/latest) and [APDS 1.0.0](https://agentpackagemanager.com/standards/agentpm/1.0.0) for supported product behavior and the definition contract.

## Make a contribution

1. For a substantial feature, architectural change or change to a public contract, discuss the problem and proposed direction in an issue first. Small bug fixes and documentation corrections do not need a separate issue.
2. Work on a focused branch or fork. Keep changes scoped to the problem and follow the repository's existing conventions.
3. Add regression coverage for behavior changes, and update affected documentation. Run the relevant checks from the repository README.
4. Open a pull request explaining the change, why it is needed, how it was verified, and any compatibility or documentation impact. Note any checks you could not run.

Published Agent Packages, Components, Templates and versioned APDS contracts are compatibility surfaces. Do not rewrite a published artifact or an existing normative standard version in place. Consider existing packages, lockfiles, CLI/SDK integration and applicable runtimes when changing public behavior. Official releases, publishing credentials and release tags are managed by the maintainers.

AI-assisted contributions are welcome. Contributors remain responsible for understanding and verifying the changes they submit. Only contribute material you have permission to share under the repository's license, and preserve applicable third-party notices.

Be respectful and constructive. Keep discussions focused on the technical problem and avoid harassment or sharing private information.

## Report problems safely

For ordinary reproducible bugs, use the appropriate repository's issue tracker. For a suspected vulnerability, do not open a public issue or pull request with details; follow the [security reporting policy](https://github.com/agentpm-dev/.github/blob/main/SECURITY.md). For other help, see [Support](https://github.com/agentpm-dev/.github/blob/main/SUPPORT.md).
```

## SECURITY.md

Publish the GitHub private-report instructions only when verified for the affected repositories; publish the security alias below after the inbound delivery check. Until then, use the existing support address as the working email path.

```markdown
# Security reporting

If you discover a suspected vulnerability in AgentPM or a suspicious package on the AgentPM Registry, report it privately.

## Where to report

- **CLI, Harness, SDKs and maintained examples:** use the affected public GitHub repository's Security / Advisories area and its private vulnerability reporting form if available. If the form is unavailable, email [security@agentpackagemanager.com](mailto:security@agentpackagemanager.com) with the subject `[Security]`.
- **Hosted Registry, website, account access, private namespaces or suspicious Registry packages:** email [security@agentpackagemanager.com](mailto:security@agentpackagemanager.com) with the subject `[Security]`.

If you cannot reach the security address, email [support@agentpackagemanager.com](mailto:support@agentpackagemanager.com) with the same subject.

Do not disclose vulnerability details in public issues, pull requests or the website Feedback form. Those are not private security-reporting channels.

## What to include

- Affected product, repository, release version or package identity and version.
- Summary of the issue and its potential security impact.
- A minimal, sanitized description of how to reproduce or observe the issue, where possible.
- Any relevant non-sensitive environment details, logs or links.

Do not send passwords, access tokens, private package contents, other users' data or unnecessary sensitive artifacts. If sensitive evidence is needed, first arrange an appropriate private way to share it.

Limit testing to authorized accounts and environments. Do not disrupt services, access other users' data or perform destructive testing. If you encounter information you should not have access to, stop and report the issue privately.

Maintainers assess reports and coordinate remediation and disclosure as appropriate. Please give the maintainers an opportunity to investigate before publishing technical details. AgentPM does not advertise a bug bounty or a guaranteed response or disclosure timeline.

For ordinary non-security bugs and usage questions, see [Support](https://github.com/agentpm-dev/.github/blob/main/SUPPORT.md).
```

## SUPPORT.md

```markdown
# Getting help with AgentPM

Start with the [documentation](https://agentpackagemanager.com/docs/latest) and [maintained examples](https://agentpackagemanager.com/docs/latest/examples).

## Where to get help

| What you need | Where to go |
| --- | --- |
| Reproducible CLI or Harness bug | [CLI Issues](https://github.com/agentpm-dev/cli/issues) |
| Node SDK bug or SDK-specific feature request | [Node SDK Issues](https://github.com/agentpm-dev/sdk-node/issues) |
| Python SDK bug or SDK-specific feature request | [Python SDK Issues](https://github.com/agentpm-dev/sdk-python/issues) |
| Problem in a maintained example | [Examples Issues](https://github.com/agentpm-dev/agentpm-examples/issues) |
| Product feedback, general suggestions, website or Registry behavior | Feedback in the [website](https://agentpackagemanager.com) footer |
| Account, billing, private namespace or privacy assistance | [support@agentpackagemanager.com](mailto:support@agentpackagemanager.com) |
| Suspected vulnerability or malicious package | [Security reporting](https://github.com/agentpm-dev/.github/blob/main/SECURITY.md) — private reporting only |

Public GitHub issues are visible to others. Include relevant versions, OS/architecture and runtime, minimal reproduction steps, expected and actual behavior, and sanitized diagnostics when useful. Do not include secrets or private package contents.

The website Feedback form is for product feedback, not a guaranteed support ticket. Email is optional and permission to follow up is a separate choice. For help with a private or account-specific issue, use the support email rather than a public issue.

Support is provided as available. No separate response-time guarantee or priority-support tier is advertised by this policy.
```

## PULL_REQUEST_TEMPLATE.md

```markdown
## What changed and why?

## Verification

Commands, tests, results, and any checks that were not run.

## Compatibility and documentation

Note any public API, package, APDS, lockfile, runtime or docs impact, if applicable.

## Related issue (optional)

Do not include credentials, private package contents or vulnerability details in public PRs. Report suspected vulnerabilities privately using the security policy.
```

## .github/ISSUE_TEMPLATE/bug_report.yml

```yaml
name: Bug report
description: Report a reproducible non-security issue
title: "Bug: "
body:
  - type: markdown
    attributes:
      value: |
        Use this form for reproducible bugs in this repository.
        Do not include credentials, private package contents, or vulnerability details.
        For suspected vulnerabilities follow the [security reporting policy](https://github.com/agentpm-dev/.github/blob/main/SECURITY.md).
  - type: input
    id: version
    attributes:
      label: Affected version
      description: AgentPM CLI, SDK, example or package version, as applicable.
    validations:
      required: true
  - type: textarea
    id: environment
    attributes:
      label: Environment
      description: OS and architecture, relevant runtime versions and other useful context.
    validations:
      required: true
  - type: textarea
    id: reproduction
    attributes:
      label: Steps to reproduce
      description: Minimal commands or code, with any sensitive values removed.
    validations:
      required: true
  - type: textarea
    id: behavior
    attributes:
      label: Expected and actual behavior
      description: What did you expect to happen, and what happened instead?
    validations:
      required: true
  - type: textarea
    id: diagnostics
    attributes:
      label: Additional information
      description: Optional sanitized logs or other useful context.
```

## .github/ISSUE_TEMPLATE/feature_request.yml

```yaml
name: Feature request
description: Propose an improvement to this repository
title: "Feature: "
body:
  - type: textarea
    id: problem
    attributes:
      label: What are you trying to accomplish?
      description: Describe your use case and what is preventing you from accomplishing it today.
    validations:
      required: true
  - type: textarea
    id: outcome
    attributes:
      label: Desired outcome
      description: What would a successful improvement enable?
    validations:
      required: true
  - type: textarea
    id: alternatives
    attributes:
      label: Alternatives and other context
      description: Optional approaches you have tried or considered.
```

## .github/ISSUE_TEMPLATE/config.yml

```yaml
blank_issues_enabled: true
contact_links:
  - name: Security reporting
    url: https://github.com/agentpm-dev/.github/blob/main/SECURITY.md
    about: Report a suspected vulnerability privately, not in a public issue.
  - name: Help and product feedback
    url: https://github.com/agentpm-dev/.github/blob/main/SUPPORT.md
    about: Find the appropriate documentation, support or feedback channel.
```

## Website and documentation follow-through

- Add a short "Report a security issue" section to the v0.2 Security & Trust landing page. Direct public SDK/CLI/example vulnerabilities to private GitHub reporting where verified; provide the approved security alias after inbound delivery is verified, with the support address as the alternative for service, account, suspicious package, or fallback reports. Link to the shared security policy. Never invite confidential details through the public Feedback survey or issues.
- Keep the website Feedback form for product feedback; clarify its GitHub link as a CLI/Harness bug route and direct SDK/example issues through the shared support guide where helpful. Preserve the actual optional email and separate follow-up consent behavior and existing privacy/terms obligations.
- Add concise links to the common Contributor, Security and Support policies in all four public root READMEs, not in immutable published package or Template READMEs. Do not duplicate the policies in the private repos; keep their maintainer setup docs private.
- Verify default community-health files are actually inherited and usable, the issue forms render correctly, private reporting works and notifications are configured, and the approved security alias delivers to the monitored support mailbox (owner-confirmed external inbound test). No public vulnerability test, real customer data, paid model request or package publication is needed to check these surfaces.
- Confirm links before inclusion in the final release and Knowledge source freeze. Do not claim settings are active without evidence.
