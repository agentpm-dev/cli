# Find a working example

Choose a goal to find maintained source projects. Each example links to its source and a related guide. Open Requirements & details for setup, expected results and verification.

[View the complete examples repository on GitHub](https://github.com/agentpm-dev/agentpm-examples)
[Browse published packages](/namespaces/e6363bd8-e70c-4c11-928b-ebee22de7ede)

These projects are for learning and experimentation, not production-ready applications.

## Browse examples

## Transform JSON with a Python Tool

Apply deterministic transformations to JSON objects and arrays without an Agent Package or model.

**Goals:** First run, Components & composition

**Difficulty:** Starter

**Example type:** Workflow

**Credentials:** No API key

Return transformed JSON from a local input.

fixture-verified · agentpm-run · agentpm-dev

- AgentPM CLI
- Python 3.11+ (compatible interpreter)

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/tools-python/json-transform)

[Read the guide](/docs/v0.2/run/choose-integration)

Package reference: `@zack/json-transform@0.1.2`

[Tools](/docs/v0.2/components/tools)

[Node integration](/docs/v0.2/run/node)

[Python integration](/docs/v0.2/run/python)

2026-12-18; CLI 0.1.48: @zack/json-transform@0.1.2 installed with signature/attestation requirements and invoked with asserted output; source development tests passed. Local deterministic input; no external service.

## Run a repository-maintainer Agent Package

Inspect a complete composed Agent Package and run a bounded supplied-text maintainer handoff in Harness.

**Goals:** First run, Components & composition

**Difficulty:** Starter

**Example type:** Workflow

**Credentials:** Model API key

Inspect the six Component kinds and obtain a real Run report for the supplied-text task.

live-executed · harness · agentpm-dev

- AgentPM CLI
- Python 3.11+ (compatible interpreter)
- Node.js 20+
- OPENAI\_API\_KEY for real model requests (usage may be billed)
- Compatible Harness configuration; live GitHub actions need separately authorized GITHUB\_TOKEN

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/agent-packages/devwork-python)

[Read the guide](/docs/v0.2/start/try-an-agent-package)

Package reference: `@zack/devwork-copilot@0.1.11`

[Understand your first Run](/docs/v0.2/start/understand-your-first-run)

[Composition](/docs/v0.2/concepts/composition)

Reused authorized 2026-12-15 maintainer-handoff receipt: identical selected manifest hash, one completed summarize-text Tool call and handed_off terminal result; corrected local CLI build identified in provenance, not a newly released binary. No additional paid request made in this audit.

## Create a minimal Harness workspace

Generate a workspace for a published Agent Package and try terminal or headless Harness.

**Goals:** First run, Templates

**Difficulty:** Starter

**Example type:** Source definition or development example

**Credentials:** Model API key

Generate the workspace, inspect its lock/configuration and run preflight; a real Run additionally needs model configuration and credentials.

fixture-verified · harness · agentpm-dev

- AgentPM CLI
- Python 3.11+ (compatible interpreter)
- Node.js 20+
- OPENAI\_API\_KEY for real model requests (usage may be billed)
- Check model, scope, Knowledge and Tool readiness; GitHub credentials only for live actions
- Released CLI 0.1.48 requires a follow-up agentpm install after generation to provision Python Tools; the corrected CLI is pending release.

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/app-harness-minimal-agent)

[Read the guide](/docs/v0.2/run/harness)

Template reference: `@zack/harness-minimal-agent@0.1.2`

[View authored Template source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/template-packages/harness-minimal-agent)

[Generated workspace anatomy](/docs/v0.2/templates/workspace)

[Configure Harness](/docs/v0.2/run/configure-harness)

2026-12-18; CLI 0.1.48: fresh source dependency setup and local tests passed. @zack/harness-minimal-agent@0.1.2 generated with required variables; generated source lint/setup/tests passed. Preflight correctly reported missing provider credentials; no full model-backed Run was performed. Released new/setup defect reproduced; the existing corrected local CLI candidate passed the same no-key Tool check.

## Query CSV data

Filter, select, sort and aggregate local CSV records through a structured Tool interface.

**Goals:** First run, Components & composition

**Difficulty:** Starter

**Example type:** Workflow

**Credentials:** No API key

Return matching rows or grouped aggregates.

fixture-verified · agentpm-run · agentpm-dev

- AgentPM CLI
- Python 3.11+ (compatible interpreter)

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/tools-python/csv-query)

[Read the guide](/docs/v0.2/components/tools)

Package reference: `@zack/csv-query@0.1.5`

2026-12-18; CLI 0.1.48: @zack/csv-query@0.1.5 installed with signature/attestation requirements and invoked with asserted output; source development tests passed. Local deterministic input; no external service.

## Analyze sentiment locally

Use VADER to analyze text without sending it to a hosted model.

**Goals:** First run, Components & composition

**Difficulty:** Starter

**Example type:** Workflow

**Credentials:** No API key

Return a sentiment result using the installed Python dependency.

fixture-verified · agentpm-run · agentpm-dev

- AgentPM CLI
- Python 3.11+ (compatible interpreter)
- Compatible managed Python dependency target

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/tools-python/sentiment-analysis)

[Read the guide](/docs/v0.2/components/tools)

Package reference: `@zack/sentiment-analysis@0.1.6`

[Python dependencies](/docs/v0.2/reference/python-dependencies)

2026-12-18; CLI 0.1.48: @zack/sentiment-analysis@0.1.6 installed with signature/attestation requirements and invoked with asserted output; source development tests passed. Local deterministic input; no external service.

## Chunk Markdown for retrieval

Split text into deterministic chunks with heading context and offsets.

**Goals:** Components & composition

**Difficulty:** Starter

**Example type:** Workflow

**Credentials:** No API key

Return structured chunks suitable for preprocessing.

fixture-verified · agentpm-run · agentpm-dev

- AgentPM CLI
- Python 3.11+ (compatible interpreter)

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/tools-python/markdown-chunk)

[Read the guide](/docs/v0.2/components/knowledge/vector)

Package reference: `@zack/markdown-chunk@0.1.2`

[Tools](/docs/v0.2/components/tools)

2026-12-18; CLI 0.1.48: @zack/markdown-chunk@0.1.2 installed with signature/attestation requirements and invoked with asserted output; source development tests passed. Local deterministic input; no external service.

## Normalize local documents

Convert supported text, Markdown, HTML, JSON or CSV files into Markdown or plain text.

**Goals:** Components & composition

**Difficulty:** Starter

**Example type:** Workflow

**Credentials:** No API key

Return normalized document content and optional metadata.

fixture-verified · agentpm-run · agentpm-dev

- AgentPM CLI
- Python 3.11+ (compatible interpreter)
- Local sample document

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/tools-python/document-convert)

[Read the guide](/docs/v0.2/components/tools)

Package reference: `@zack/document-convert@0.1.1`

[Context Knowledge](/docs/v0.2/components/knowledge/context)

2026-12-18; CLI 0.1.48: @zack/document-convert@0.1.1 installed with signature/attestation requirements and invoked with asserted output; source development tests passed. Local deterministic input; no external service.

## Extract structured tables

Read HTML or CSV and extract rows and columns using one Tool contract.

**Goals:** Components & composition

**Difficulty:** Starter

**Example type:** Workflow

**Credentials:** No API key

Return normalized tabular data from a supplied sample.

fixture-verified · agentpm-run · agentpm-dev

- AgentPM CLI
- Python 3.11+ (compatible interpreter)
- Local or inline HTML/CSV sample

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/tools-python/table-extract)

[Read the guide](/docs/v0.2/components/tools)

Package reference: `@zack/table-extract@0.1.1`

2026-12-18; CLI 0.1.48: @zack/table-extract@0.1.1 installed with signature/attestation requirements and invoked with asserted output; source development tests passed. Local deterministic input; no external service.

## Extract public webpage content

Normalize a webpage into content, metadata and links using a reusable Node Tool.

**Goals:** Components & composition

**Difficulty:** Starter

**Example type:** Workflow

**Credentials:** No API key

Return structured page information for a permitted public page or local test fixture.

fixture-verified · agentpm-run · agentpm-dev

- AgentPM CLI
- Node.js 20+
- Network for live public pages; observe site access rules

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/tools-node/web-page-extract)

[Read the guide](/docs/v0.2/components/tools)

Package reference: `@zack/web-page-extract@0.1.4`

2026-12-18; CLI 0.1.48: @zack/web-page-extract@0.1.4 installed with signature/attestation requirements and invoked with asserted output; source development tests passed. HTTP services were loopback fixtures, not live model, GitHub, Slack or public-site checks.

## Crawl a bounded set of pages

Use explicit depth/page bounds and optional robots.txt checks in a reusable crawl Tool.

**Goals:** Components & composition

**Difficulty:** Intermediate

**Example type:** Workflow

**Credentials:** No API key

Return normalized results for a small, permitted crawl.

fixture-verified · agentpm-run · agentpm-dev

- AgentPM CLI
- Node.js 20+
- Controlled fixture or permitted public HTTP targets

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/tools-node/robots-aware-crawl)

[Read the guide](/docs/v0.2/components/tools)

Package reference: `@zack/robots-aware-crawl@0.1.3`

2026-12-18; CLI 0.1.48: @zack/robots-aware-crawl@0.1.3 installed with signature/attestation requirements and invoked with asserted output; source development tests passed. HTTP services were loopback fixtures, not live model, GitHub, Slack or public-site checks.

## Author a Tool with native Python dependencies

Validate an order with Pydantic and learn dependency preparation rather than copying a workstation environment.

**Goals:** Components & composition

**Difficulty:** Intermediate

**Example type:** Source definition or development example

**Credentials:** No API key

Validate a local sample and package the source with an appropriate locked dependency inventory.

fixture-verified · source-development · agentpm-dev

- AgentPM CLI
- Python 3.11+ (compatible interpreter)
- uv
- Compatible platform/wheels; authentication only for optional publication

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/tools-python/validate-order)

[Read the guide](/docs/v0.2/components/tools/author)

[Python dependencies](/docs/v0.2/reference/python-dependencies)

[Publish from CI](/docs/v0.2/workflows/publish-from-ci)

2026-12-18; CLI 0.1.48: source tests and strict lint passed; local input returned total 9.0; dry-run prepared five pinned Python distributions without publication.

## Summarize text with a model-backed Tool

Use a portable Python Tool with managed OpenAI client dependencies and an explicit word budget.

**Goals:** Components & composition

**Difficulty:** Intermediate

**Example type:** Workflow

**Credentials:** Model API key

Return a summary with supplied credentials, or exercise the local mocked/error paths.

fixture-verified · agentpm-run · agentpm-dev

- AgentPM CLI
- Python 3.11+ (compatible interpreter)
- OPENAI\_API\_KEY for real model requests (usage may be billed)
- Compatible managed Python dependency target

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/tools-python/summarize-text)

[Read the guide](/docs/v0.2/components/tools)

Package reference: `@zack/summarize-text@0.1.11`

[Python dependencies](/docs/v0.2/reference/python-dependencies)

2026-12-18; CLI 0.1.48: @zack/summarize-text@0.1.11 installed with signature/attestation requirements and invoked with asserted output; source development tests passed. HTTP services were loopback fixtures, not live model, GitHub, Slack or public-site checks.

## Translate text through a Node Tool

Use a small JSON contract for translation rather than implementing provider calls in each consuming app.

**Goals:** Components & composition

**Difficulty:** Intermediate

**Example type:** Workflow

**Credentials:** Model API key

Return translated text for a supplied target language when configured.

fixture-verified · agentpm-run · agentpm-dev

- AgentPM CLI
- Node.js 20+
- OPENAI\_API\_KEY for real model requests (usage may be billed)

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/tools-node/translate-text)

[Read the guide](/docs/v0.2/components/tools)

Package reference: `@zack/translate-text@0.1.5`

2026-12-18; CLI 0.1.48: @zack/translate-text@0.1.5 installed with signature/attestation requirements and invoked with asserted output; source development build passed. HTTP services were loopback fixtures, not live model, GitHub, Slack or public-site checks.

## Integrate GitHub issue actions

Inspect the Tool action interface for listing, reading and updating issues, including credential boundaries.

**Goals:** Components & composition, Integrations

**Difficulty:** Intermediate

**Example type:** Workflow

**Credentials:** GitHub token for live use

Exercise mocked or separately authorized read actions; writes require explicit approval.

fixture-verified · agentpm-run · agentpm-dev

- AgentPM CLI
- Node.js 20+
- GITHUB\_TOKEN with appropriate scopes for live use
- Mock tests for mutation paths; no unapproved writes

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/tools-node/github-issues)

[Read the guide](/docs/v0.2/components/tools)

Package reference: `@zack/github-issues@0.1.2`

[Custom providers](/docs/v0.2/run/providers)

2026-12-18; CLI 0.1.48: @zack/github-issues@0.1.2 installed with signature/attestation requirements and invoked with asserted output; source development tests passed. HTTP services were loopback fixtures, not live model, GitHub, Slack or public-site checks.

## Integrate Slack messaging

Study a portable notification Tool for posting and updating messages.

**Goals:** Components & composition, Integrations

**Difficulty:** Intermediate

**Example type:** Workflow

**Credentials:** Slack token for live use

Exercise local mocked message requests; send only with approved channel, token and action.

fixture-verified · agentpm-run · agentpm-dev

- AgentPM CLI
- Node.js 20+
- SLACK\_BOT\_TOKEN and authorized channel for live use
- Mock tests do not send a message

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/tools-node/slack-post-message)

[Read the guide](/docs/v0.2/components/tools)

Package reference: `@zack/slack-post-message@0.1.3`

2026-12-18; CLI 0.1.48: @zack/slack-post-message@0.1.3 installed with signature/attestation requirements and invoked with asserted output; source development tests passed. HTTP services were loopback fixtures, not live model, GitHub, Slack or public-site checks.

## Capture a reusable incident handoff procedure

Inspect a procedural-only Skill with instructions rather than a Tool dependency.

**Goals:** Components & composition

**Difficulty:** Starter

**Example type:** Source definition or development example

**Credentials:** No API key to inspect

Read the handoff checklist and authored Skill files; validate and inspect the declared package.

fixture-verified · definition-inspection · agentpm-dev

- AgentPM CLI
- Read/inspect only; no Agent execution

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/skill-packages/incident-handoff-checklist)

[Read the guide](/docs/v0.2/components/skills)

Package reference: `@zack/incident-handoff-checklist@0.1.1`

2026-12-18; CLI 0.1.48: @zack/incident-handoff-checklist@0.1.1 passed strict standalone/packaged source lint and packaging; exact public manifest, README and installed files match preparation. Fresh signed/attested install, frozen replay and published Python SDK 0.1.18 inspection passed. Definition inspection only; no execution, persistence or retrieval claim.

## Define a Skill that inherits a Tool

See how reusable issue-triage instructions declare a GitHub Tool dependency.

**Goals:** Components & composition

**Difficulty:** Starter

**Example type:** Source definition or development example

**Credentials:** No API key to inspect

Inspect SKILL.md and the exact inherited Tool declaration; installing the Skill does not perform a GitHub action.

fixture-verified · definition-inspection · agentpm-dev

- AgentPM CLI
- Read/inspect only; no Agent execution
- GitHub token only for separately authorized live Tool actions

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/skill-packages/issue-triage-playbook)

[Read the guide](/docs/v0.2/components/skills)

Package reference: `@zack/issue-triage-playbook@0.1.1`

[Composition](/docs/v0.2/concepts/composition)

2026-12-18; CLI 0.1.48: @zack/issue-triage-playbook@0.1.1 installed with signature/attestation requirements and loaded with Python SDK 0.1.18; definition metadata inspected, with no execution claim.

## Compose a multi-Tool research Skill

Inspect how a single procedure combines crawling, extraction, conversion, chunking and summarization.

**Goals:** Components & composition

**Difficulty:** Intermediate

**Example type:** Source definition or development example

**Credentials:** No API key to inspect

Inspect the six pinned Tool dependencies and the research instructions.

fixture-verified · definition-inspection · agentpm-dev

- AgentPM CLI
- Read/inspect only; no Agent execution
- Model credentials and network access only for relevant execution steps

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/skill-packages/research-brief-playbook)

[Read the guide](/docs/v0.2/components/skills)

Package reference: `@zack/research-brief-playbook@0.1.1`

[Node integration](/docs/v0.2/run/node)

2026-12-18; CLI 0.1.48: @zack/research-brief-playbook@0.1.1 installed with signature/attestation requirements and loaded with Python SDK 0.1.18; definition metadata inspected, with no execution claim.

## Author a confirmation-aware status update Skill

Study a Skill that drafts updates and requires attention to message destination and user confirmation.

**Goals:** Components & composition, Integrations

**Difficulty:** Starter

**Example type:** Source definition or development example

**Credentials:** No API key to inspect

Inspect instructions and the inherited Slack Tool; nothing is posted by inspection.

fixture-verified · definition-inspection · agentpm-dev

- AgentPM CLI
- Read/inspect only; no Agent execution
- Slack credentials and explicit authorization only for live messaging

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/skill-packages/slack-status-update)

[Read the guide](/docs/v0.2/components/skills)

Package reference: `@zack/slack-status-update@0.1.1`

2026-12-18; CLI 0.1.48: @zack/slack-status-update@0.1.1 installed with signature/attestation requirements and loaded with Python SDK 0.1.18; definition metadata inspected, with no execution claim.

## Package support guidance as context Knowledge

Learn how to bundle multiple reusable documents without an embedding model or vector service.

**Goals:** Components & composition

**Difficulty:** Starter

**Example type:** Source definition or development example

**Credentials:** No API key

Inspect the context Knowledge definition and source documents.

fixture-verified · definition-inspection · agentpm-dev

- AgentPM CLI
- Read/inspect only; no Agent execution

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/knowledge-packages/support-response-handbook)

[Read the guide](/docs/v0.2/components/knowledge/context)

Package reference: `@zack/support-response-handbook@0.1.1`

2026-12-18; CLI 0.1.48: @zack/support-response-handbook@0.1.1 passed strict standalone/packaged source lint and packaging; exact public manifest, README and installed files match preparation. Fresh signed/attested install, frozen replay and published Python SDK 0.1.18 inspection passed. Definition inspection only; no execution, persistence or retrieval claim.

## Inspect a vector Knowledge package

Explore a small corpus with illustrative normalized four-dimensional vectors and explicit retrieval metadata.

**Goals:** Components & composition

**Difficulty:** Intermediate

**Example type:** Source definition or development example

**Credentials:** No API key for supplied vectors

Inspect installed vector corpus metadata and packaged files; retrieval requires a compatible supplied query vector and runtime.

fixture-verified · knowledge-inspection · agentpm-dev

- AgentPM CLI
- Compatible illustrative query vector; no text-embedding service is configured

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/knowledge-packages/devwork-maintainer-guide)

[Read the guide](/docs/v0.2/components/knowledge/vector)

Package reference: `@zack/devwork-maintainer-guide@0.1.1`

2026-12-18; CLI 0.1.48: @zack/devwork-maintainer-guide@0.1.1 installed with signature/attestation requirements and loaded with Python SDK 0.1.18; definition metadata inspected, with no execution claim.

## Define a single-document Memory Blueprint

Inspect a narrow durable support state contract before adding lifecycle complexity.

**Goals:** Components & composition

**Difficulty:** Starter

**Example type:** Source definition or development example

**Credentials:** No API key to inspect

Read the authored space and record contract; no records are created by installation.

fixture-verified · definition-inspection · agentpm-dev

- AgentPM CLI
- Read/inspect only; no Agent execution

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/memory-packages/support-customer-state)

[Read the guide](/docs/v0.2/components/memory)

Package reference: `@zack/support-customer-state@0.1.1`

2026-12-18; CLI 0.1.48: @zack/support-customer-state@0.1.1 passed strict standalone/packaged source lint and packaging; exact public manifest, README and installed files match preparation. Fresh signed/attested install, frozen replay and published Python SDK 0.1.18 inspection passed. Definition inspection only; no execution, persistence or retrieval claim.

## Design multi-space conversation Memory

Combine ordered conversation history, a summary document and saved notes in a reusable contract.

**Goals:** Components & composition

**Difficulty:** Intermediate

**Example type:** Source definition or development example

**Credentials:** No API key to inspect

Inspect spaces, record types, retrieval and lifecycle declarations without implying runtime persistence.

fixture-verified · definition-inspection · agentpm-dev

- AgentPM CLI
- Read/inspect only; no Agent execution

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/memory-packages/conversation-continuity)

[Read the guide](/docs/v0.2/components/memory/lifecycle)

Package reference: `@zack/conversation-continuity@0.1.2`

2026-12-18; CLI 0.1.48: @zack/conversation-continuity@0.1.2 passed strict standalone/packaged source lint and packaging; exact public manifest, README and installed files match preparation. Fresh signed/attested install, frozen replay and published Python SDK 0.1.18 inspection passed. Definition inspection only; no execution, persistence or retrieval claim.

## Define maintainer workflow Memory

Inspect stable preferences, active work threads and follow-up notes as a portable Blueprint.

**Goals:** Components & composition

**Difficulty:** Intermediate

**Example type:** Source definition or development example

**Credentials:** No API key to inspect

Read the three spaces and record contracts; runtime operations require a compatible consuming Runner.

fixture-verified · definition-inspection · agentpm-dev

- AgentPM CLI
- Read/inspect only; no Agent execution

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/memory-packages/devwork-maintainer-state)

[Read the guide](/docs/v0.2/components/memory)

Package reference: `@zack/devwork-maintainer-state@0.1.1`

2026-12-18; CLI 0.1.48: @zack/devwork-maintainer-state@0.1.1 installed with signature/attestation requirements and loaded with Python SDK 0.1.18; definition metadata inspected, with no execution claim.

## Define a maintainer Instruction Profile

Package a role, objectives, communication guidance and approval-minded constraints separately from execution code.

**Goals:** Components & composition

**Difficulty:** Starter

**Example type:** Source definition or development example

**Credentials:** No API key to inspect

Inspect authored behavioral guidance without treating it as an enforced authorization policy.

fixture-verified · definition-inspection · agentpm-dev

- AgentPM CLI
- Read/inspect only; no Agent execution

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/profile-packages/devwork-maintainer-style)

[Read the guide](/docs/v0.2/components/profiles)

Package reference: `@zack/devwork-maintainer-style@0.1.1`

2026-12-18; CLI 0.1.48: @zack/devwork-maintainer-style@0.1.1 installed with signature/attestation requirements and loaded with Python SDK 0.1.18; definition metadata inspected, with no execution claim.

## Define a customer-support Instruction Profile

Keep customer-facing communication style and boundaries reusable across compositions.

**Goals:** Components & composition

**Difficulty:** Starter

**Example type:** Source definition or development example

**Credentials:** No API key to inspect

Inspect the authored role, objectives and interaction guidance.

fixture-verified · definition-inspection · agentpm-dev

- AgentPM CLI
- Read/inspect only; no Agent execution

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/profile-packages/support-response-style)

[Read the guide](/docs/v0.2/components/profiles)

Package reference: `@zack/support-response-style@0.1.1`

2026-12-18; CLI 0.1.48: @zack/support-response-style@0.1.1 passed strict standalone/packaged source lint and packaging; exact public manifest, README and installed files match preparation. Fresh signed/attested install, frozen replay and published Python SDK 0.1.18 inspection passed. Definition inspection only; no execution, persistence or retrieval claim.

## Design a branching support Loop

Inspect a triage, response and escalation workflow with explicit control-flow decisions.

**Goals:** Components & composition

**Difficulty:** Intermediate

**Example type:** Source definition or development example

**Credentials:** No API key to inspect

Trace authored phases and possible outcomes without executing an Agent.

fixture-verified · definition-inspection · agentpm-dev

- AgentPM CLI
- Read/inspect only; no Agent execution

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/loop-packages/support-escalation-loop)

[Read the guide](/docs/v0.2/components/loops/author)

Package reference: `@zack/support-escalation-loop@0.1.1`

2026-12-18; CLI 0.1.48: @zack/support-escalation-loop@0.1.1 passed strict standalone/packaged source lint and packaging; exact public manifest, README and installed files match preparation. Fresh signed/attested install, frozen replay and published Python SDK 0.1.18 inspection passed. Definition inspection only; no execution, persistence or retrieval claim.

## Design a reason–act–reflect Loop

Inspect iterative control flow and the explicit approval checkpoint before an action pass.

**Goals:** Components & composition

**Difficulty:** Intermediate

**Example type:** Source definition or development example

**Credentials:** No API key to inspect

Inspect the declared graph and its continuation/terminal outcomes without executing an Agent Package.

fixture-verified · definition-inspection · agentpm-dev

- AgentPM CLI
- Read/inspect only; no Agent execution

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/loop-packages/react-loop)

[Read the guide](/docs/v0.2/components/loops)

Package reference: `@zack/react-loop@0.1.1`

[Understand a Run](/docs/v0.2/run/understand-runs)

2026-12-18; CLI 0.1.48: @zack/react-loop@0.1.1 passed strict standalone/packaged source lint and packaging; exact public manifest, README and installed files match preparation. Fresh signed/attested install, frozen replay and published Python SDK 0.1.18 inspection passed. Definition inspection only; no execution, persistence or retrieval claim.

## Inspect a maintainer review-and-revise Loop

See how phase outcomes, access boundaries and bounded revisits express a reusable workflow.

**Goals:** Components & composition

**Difficulty:** Intermediate

**Example type:** Source definition or development example

**Credentials:** No API key to inspect

Inspect the authored graph; Agent bindings and Runner readiness are separate.

fixture-verified · definition-inspection · agentpm-dev

- AgentPM CLI
- Read/inspect only; no Agent execution

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/loop-packages/devwork-triage-loop)

[Read the guide](/docs/v0.2/components/loops/author)

Package reference: `@zack/devwork-triage-loop@0.1.1`

2026-12-18; CLI 0.1.48: @zack/devwork-triage-loop@0.1.1 installed with signature/attestation requirements and loaded with Python SDK 0.1.18; definition metadata inspected, with no execution claim.

## Compose an Agent Package without a Loop

Inspect a valid research system that combines a multi-Tool Skill with a direct translation Tool.

**Goals:** Components & composition, Integrations

**Difficulty:** Intermediate

**Example type:** Source definition or development example

**Credentials:** No API key to inspect

Resolve the composition for a custom consumer; the built-in Harness cannot run this no-Loop definition.

fixture-verified · definition-inspection · agentpm-dev

- AgentPM CLI
- Read/inspect only; no Agent execution
- A separate orchestrator and applicable credentials are needed for execution

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/agent-packages/research-node)

[Read the guide](/docs/v0.2/concepts/composition)

Package reference: `@zack/research-console@0.1.3`

[Choose an integration approach](/docs/v0.2/run/choose-integration)

2026-12-18; CLI 0.1.48: @zack/research-console@0.1.3 installed with signature/attestation requirements and loaded with Python SDK 0.1.18; definition metadata inspected, with no execution claim.

## Compose an incident-response Agent Package

Inspect how incident workflow behavior, continuity and reusable capabilities are composed.

**Goals:** Components & composition

**Difficulty:** Intermediate

**Example type:** Source definition or development example

**Credentials:** No API key to inspect

Resolve the Agent Package and inspect its assess/execute/review Loop and capabilities for an independent consumer.

fixture-verified · definition-inspection · agentpm-dev

- AgentPM CLI
- Read/inspect only; no Agent execution
- Runner/provider setup and applicable credentials only for execution

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/agent-packages/ops-python)

[Read the guide](/docs/v0.2/concepts/composition)

Package reference: `@zack/ops-console@0.1.7`

2026-12-18; @zack/ops-console@0.1.7 exact public manifest/README and installed files match source. Fresh signed/attested install and published Python SDK 0.1.18 load confirm declared incident-response-loop 0.1.1, incident-operator-style 0.1.1, checklist 0.1.1 and continuity 0.1.2. Full inspection graph is conformant; no model-backed Run claim.

## Generate a daily brief workflow

Turn local documents and notes into a daily brief with a shell-first generated workspace.

**Goals:** Templates

**Difficulty:** Starter

**Example type:** Workflow

**Credentials:** Model API key

Produce a brief from the documented local inputs.

fixture-verified · agentpm-run · agentpm-dev

- AgentPM CLI
- Python 3.11+ (compatible interpreter)
- Bash or WSL
- OPENAI\_API\_KEY for real model requests (usage may be billed)
- Released CLI 0.1.48 requires a follow-up agentpm install after generation to provision Python Tools; the corrected CLI is pending release.

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/app-cli-automation-worker)

[Read the guide](/docs/v0.2/start/from-a-template)

Template reference: `@zack/cli-automation-worker@0.1.1`

[View authored Template source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/template-packages/cli-automation-worker)

[Using a Template](/docs/v0.2/templates/use)

[Generated workspace anatomy](/docs/v0.2/templates/workspace)

2026-12-18; CLI 0.1.48: fresh source dependency setup and local tests passed. @zack/cli-automation-worker@0.1.1 generated with required variables; generated source lint/setup/tests passed. Actual shell workflow wrote daily-brief.md from local input using installed Tools and a loopback model-response fixture. Released new/setup defect reproduced; the existing corrected local CLI candidate passed the same no-key Tool check.

## Generate a Node research assistant

Create a Node application with its own model/tool-calling orchestration, using installed AgentPM dependencies.

**Goals:** Templates, Integrations

**Difficulty:** Intermediate

**Example type:** Source definition or development example

**Credentials:** Model API key

Inspect the research application, run its tests and the documented no-model managed-Tool smoke; full research needs model credentials.

fixture-verified · node-sdk · agentpm-dev

- AgentPM CLI
- Node.js 20+
- pnpm
- Python 3.11+ (compatible interpreter)
- OPENAI\_API\_KEY for real model requests (usage may be billed)
- Network access for live public research
- Released CLI 0.1.48 requires a follow-up agentpm install after generation to provision Python Tools; the corrected CLI is pending release.

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/agent-app-research-node)

[Read the guide](/docs/v0.2/run/node)

Template reference: `@zack/research-assistant-node@0.1.2`

[View authored Template source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/template-packages/research-assistant-node)

[Generated workspace anatomy](/docs/v0.2/templates/workspace)

2026-12-18; CLI 0.1.48: fresh source dependency setup and local tests passed. @zack/research-assistant-node@0.1.2 generated with required variables; generated source lint/setup/tests passed. Documented SDK smoke reached the installed Python Tool and asserted INPUT_MISSING_API_KEY; this is not a successful model-backed task. Released new/setup defect reproduced; the existing corrected local CLI candidate passed the same no-key Tool check.

## Generate a Python incident triage worker

Generate a LangChain consumer that combines a published Agent root and a direct local Tool.

**Goals:** Templates, Integrations

**Difficulty:** Intermediate

**Example type:** Source definition or development example

**Credentials:** Model API key

Inspect the incident-triage consumer and exercise its local tests; full agent orchestration needs its configured model.

fixture-verified · python-sdk · agentpm-dev

- AgentPM CLI
- Python 3.11+ (compatible interpreter)
- uv
- Node.js 20+
- OPENAI\_API\_KEY for real model requests (usage may be billed)
- GitHub/Slack credentials only for authorized live actions
- Released CLI 0.1.48 requires a follow-up agentpm install after generation to provision Python Tools; the corrected CLI is pending release.

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/agent-app-ops-python)

[Read the guide](/docs/v0.2/run/python)

Template reference: `@zack/triage-worker-python@0.1.6`

[View authored Template source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/template-packages/triage-worker-python)

[Generated workspace anatomy](/docs/v0.2/templates/workspace)

2026-12-18; @zack/triage-worker-python@0.1.6: exact public manifest/README and payload verified against source; real AgentPM generation, signed/attested frozen replay and native generated tests passed. Updated source-app dependencies installed by CLI; clean source checks passed. Exact published 0.1.6 generation passes eight tests and a real SDK/LangChain JSON Tool call with Slack/GitHub credentials absent; the refreshed source app passes eight tests and the same local adapter check. Missing-required-environment Tools are skipped; other loader errors remain fatal. Generation uses the existing corrected local CLI candidate for the known Python setup issue, not a claimed released fix. No model request or messaging action.

## Generate a multi-Agent support workspace

Inspect how one generated project can contain local Agent manifests alongside published Agent and Component dependencies.

**Goals:** Templates, Integrations

**Difficulty:** Intermediate

**Example type:** Source definition or development example

**Credentials:** Model API key

Inspect the generated multi-Agent workspace and run its local tests; live support orchestration needs configured services.

fixture-verified · python-sdk · agentpm-dev

- AgentPM CLI
- Python 3.11+ (compatible interpreter)
- uv
- Node.js 20+
- OPENAI\_API\_KEY for real model requests (usage may be billed)
- Released CLI 0.1.48 requires a follow-up agentpm install after generation to provision Python Tools; the corrected CLI is pending release.

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/agent-app-support-assistant-workspace)

[Read the guide](/docs/v0.2/templates/workspace)

Template reference: `@zack/support-assistant-workspace@0.1.10`

[View authored Template source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/template-packages/support-assistant-workspace)

[Using a Template](/docs/v0.2/templates/use)

[Python integration](/docs/v0.2/run/python)

2026-12-18; @zack/support-assistant-workspace@0.1.10: exact public manifest/README and payload verified against source; real AgentPM generation, signed/attested frozen replay and native generated tests passed. Updated source-app dependencies installed by CLI; clean source checks passed. Source/generated tests pass with Ops Console 0.1.7 and all four support Components 0.1.1. Source smoke loads exact metadata; no full model-backed support workflow. Generation uses the existing corrected local CLI candidate for the known Python setup issue, not a claimed released fix.

## Expose a curated Tool set over MCP

Generate a local HTTP MCP server backed by installed AgentPM Tools.

**Goals:** Templates, Integrations

**Difficulty:** Intermediate

**Example type:** Workflow

**Credentials:** Model key for model-backed Tools

Initialize a client, list Tools and call document conversion; model-backed Tools require their own key.

fixture-verified · mcp · agentpm-dev

- AgentPM CLI
- Python 3.11+ (compatible interpreter)
- Node.js 20+
- Local HTTP client
- OPENAI\_API\_KEY for real model requests (usage may be billed)
- Released CLI 0.1.48 requires a follow-up agentpm install after generation to provision Python Tools; the corrected CLI is pending release.

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/app-mcp-tool-server)

[Read the guide](/docs/v0.2/run/mcp)

Template reference: `@zack/mcp-tool-server@0.1.1`

[View authored Template source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/template-packages/mcp-tool-server)

[Using a Template](/docs/v0.2/templates/use)

2026-12-18; CLI 0.1.48: fresh source dependency setup and local tests passed. @zack/mcp-tool-server@0.1.1 generated with required variables; generated source lint/setup/tests passed. Actual source HTTP MCP initialize/list/call returned local document content; no model request. Released new/setup defect reproduced; the existing corrected local CLI candidate passed the same no-key Tool check.

## Host Harness in TypeScript

Let a Node host register a deterministic model, approvals and events while Harness executes an installed Loop.

**Goals:** Templates, Integrations

**Difficulty:** Intermediate

**Example type:** Workflow

**Credentials:** No API key

Complete a local Run with its report and trace, without a paid model request.

fixture-verified · node-sdk-harness · agentpm-dev

- AgentPM CLI
- Node.js 20+
- pnpm

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/app-harness-sdk-host-node)

[Read the guide](/docs/v0.2/run/node)

Template reference: `@zack/harness-sdk-host-node@0.1.3`

[View authored Template source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/template-packages/harness-sdk-host-node)

[Understand a Run](/docs/v0.2/run/understand-runs)

[Configure Harness](/docs/v0.2/run/configure-harness)

2026-12-18; @zack/harness-sdk-host-node@0.1.3: exact public manifest/README and payload verified against source; real AgentPM generation, signed/attested frozen replay and native generated tests passed. Updated source-app dependencies installed by CLI; clean source checks passed. Source and generated Node host complete deterministic Runs, three model callbacks, reports and traces; .env.local loading and terminal override tests pass. Published SDK 0.1.18; no paid model request.

## Host Harness in Python

Let a Python host register a deterministic model, approvals and events while Harness owns Loop execution.

**Goals:** Templates, Integrations

**Difficulty:** Intermediate

**Example type:** Workflow

**Credentials:** No API key

Complete a local Run with its report and trace, without a paid model request.

fixture-verified · python-sdk-harness · agentpm-dev

- AgentPM CLI
- Python 3.11+ (compatible interpreter)
- uv

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/app-harness-sdk-host-python)

[Read the guide](/docs/v0.2/run/python)

Template reference: `@zack/harness-sdk-host-python@0.1.3`

[View authored Template source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/template-packages/harness-sdk-host-python)

[Understand a Run](/docs/v0.2/run/understand-runs)

[Configure Harness](/docs/v0.2/run/configure-harness)

2026-12-18; @zack/harness-sdk-host-python@0.1.3: exact public manifest/README and payload verified against source; real AgentPM generation, signed/attested frozen replay and native generated tests passed. Updated source-app dependencies installed by CLI; clean source checks passed. Source and generated Python host complete deterministic Runs, three model callbacks, reports and traces using published SDK 0.1.18. No paid model request.

## Consume Devwork with LangGraph

Load an installed Agent Package in a Python application with its own stateful orchestration and approval gating.

**Goals:** Integrations

**Difficulty:** Intermediate

**Example type:** Source definition or development example

**Credentials:** Model and GitHub credentials for live use

Inspect Component metadata, run local tests and the no-model Skill-transitive Tool smoke; full LangGraph execution needs credentials.

fixture-verified · python-sdk · agentpm-dev

- AgentPM CLI
- Python 3.11+ (compatible interpreter)
- uv
- Node.js 20+
- OPENAI\_API\_KEY for real model requests (usage may be billed)
- GITHUB\_TOKEN for authorized live issue access; smoke uses an intentionally empty model key

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/agent-app-devwork-python)

[Read the guide](/docs/v0.2/run/python)

Package reference: `@zack/devwork-copilot@0.1.11`

[Choose an integration approach](/docs/v0.2/run/choose-integration)

[Composition](/docs/v0.2/concepts/composition)

2026-12-18; CLI 0.1.48: fresh source dependency setup and local tests passed. Documented SDK smoke reached the installed Python Tool and asserted INPUT_MISSING_API_KEY; this is not a successful model-backed task.

## Import and export MCP capabilities with Harness

Use a local external MCP server and an Agent-authored export group to learn both directions.

**Goals:** Templates, Integrations

**Difficulty:** Intermediate

**Example type:** Workflow

**Credentials:** Local fixture credentials

Exercise a scoped local import and an external call to an exported installed Tool.

fixture-verified · harness-mcp · agentpm-dev

- AgentPM CLI
- Python 3.11+ (compatible interpreter)
- Node.js 20+
- Local HTTP server and client; sample auth, not production secrets

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/app-harness-mcp-bridge)

[Read the guide](/docs/v0.2/run/mcp)

Template reference: `@zack/harness-mcp-bridge@0.1.2`

[View authored Template source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/template-packages/harness-mcp-bridge)

[Configure Harness](/docs/v0.2/run/configure-harness)

2026-12-18; @zack/harness-mcp-bridge@0.1.2: exact public manifest/README and payload verified against source; real AgentPM generation, signed/attested frozen replay and native generated tests passed. Updated source-app dependencies installed by CLI; clean source checks passed. Updated source/generated MCP import Runs complete. Earlier managed-export evidence remains scoped to the unchanged bridge server and json-transform 0.1.2 call. No real external service action.

## Export a starter Skill from an installed Tool

Generate SKILL.md, references and an invocation script that delegates to AgentPM.

**Goals:** Components & composition, Integrations

**Difficulty:** Intermediate

**Example type:** Workflow

**Credentials:** No API key to export

Inspect the generated scaffold without sending a Slack message; use a mock or separately approved live action to test messaging.

fixture-verified · skill-export · agentpm-dev

- AgentPM CLI
- Node.js 20+
- Installed Slack Tool; live messaging requires authorized Slack credentials

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/skill-workflow-slack-post-message)

[Read the guide](/docs/v0.2/reference/cli/export)

[Skills](/docs/v0.2/components/skills)

[MCP integration](/docs/v0.2/run/mcp)

2026-12-18; CLI 0.1.48: source lint, signed/attested install and frozen replay passed; export of @zack/slack-post-message@0.1.3 created a new Skill scaffold while preserving the tracked tailored sample; no Slack action.

## Host an embedding provider for Harness

Use a focused SDK-owned embedding callback with an installed vector Knowledge package.

**Goals:** Templates, Integrations, Advanced

**Difficulty:** Advanced

**Example type:** Source definition or development example

**Credentials:** Model API key

Develop the embedding callback and run local contract tests; live retrieval requires matching corpus/model configuration and credentials.

fixture-verified · node-sdk-harness · agentpm-dev

- AgentPM CLI
- Node.js 20+
- pnpm
- OPENAI\_API\_KEY for real model requests (usage may be billed)
- Matching embedding metadata and installed corpus

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/app-harness-embedding-provider)

[Read the guide](/docs/v0.2/run/providers)

Template reference: `@zack/harness-embedding-provider@0.1.3`

[View authored Template source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/template-packages/harness-embedding-provider)

[Vector Knowledge](/docs/v0.2/components/knowledge/vector)

2026-12-18; @zack/harness-embedding-provider@0.1.3: exact public manifest/README and payload verified against source; real AgentPM generation, signed/attested frozen replay and native generated tests passed. Updated source-app dependencies installed by CLI; clean source checks passed. Source/generated embedding callback tests and build pass; missing-model-key preflight observed. .env.local loading and terminal overrides are held by regression tests. No live model/embedding retrieval.

## Build process-backed runtime providers

Explore a lab with model, embedding, KnowledgeRuntime, MemoryRuntime and approval services.

**Goals:** Templates, Integrations, Advanced

**Difficulty:** Advanced

**Example type:** Source definition or development example

**Credentials:** Model API key for full lab

Develop and test local provider contracts, inspect readiness and follow the generated Template’s controlled model/embedding/Knowledge/Memory example.

fixture-verified · process-providers · agentpm-dev

- AgentPM CLI
- Node.js 20+
- Python 3.11+ (compatible interpreter)
- OPENAI\_API\_KEY for real model requests (usage may be billed)
- Local provider processes and the selected installed packages

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/app-harness-provider-lab)

[Read the guide](/docs/v0.2/run/providers)

Template reference: `@zack/harness-provider-lab@0.1.3`

[View authored Template source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/template-packages/harness-provider-lab)

[Configure Harness](/docs/v0.2/run/configure-harness)

[Machine and provider protocols](/docs/v0.2/reference/harness-protocols)

2026-12-18; @zack/harness-provider-lab@0.1.3: exact public manifest/README and payload verified against source; real AgentPM generation, signed/attested frozen replay and native generated tests passed. Updated source-app dependencies installed by CLI; clean source checks passed. Source provider contract tests/setup/preflight pass with Memory 0.1.1. Generated published Template completes a local fixture Run: six deterministic model callbacks, one loopback embedding, two Knowledge requests and one Memory write. No paid provider/backend.

## Integrate Pinecone or pgvector Knowledge retrieval

Inspect Node and Python KnowledgeRuntime services, corpus attestation and external backend setup.

**Goals:** Integrations, Advanced

**Difficulty:** Advanced

**Example type:** Source definition or development example

**Credentials:** Backend and embedding credentials for live use

Exercise local provider contract tests or, with configured services, retrieve normalized chunks and citations.

fixture-verified · knowledge-runtime · agentpm-dev

- AgentPM CLI
- Node.js 20+
- Python 3.11+ (compatible interpreter)
- Pinecone or PostgreSQL/pgvector setup for live retrieval
- Matching corpus preparation and embedding service; mocks do not prove live backend readiness

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/knowledge-packages/m13-reference-providers)

[Read the guide](/docs/v0.2/run/providers)

[Vector Knowledge](/docs/v0.2/components/knowledge/vector)

[Knowledge formats](/docs/v0.2/reference/knowledge-formats)

2026-12-18; CLI 0.1.48: fresh source dependency setup and local tests passed. Node: 11 passed, one live-backend check skipped; Python: 13 passed. No live Pinecone/pgvector or embedding service exercised.

## Integrate PostgreSQL or Redis Memory storage

Compare the Node/Python reference provider implementations and their advertised lifecycle capabilities.

**Goals:** Integrations, Advanced

**Difficulty:** Advanced

**Example type:** Source definition or development example

**Credentials:** Backend setup for live use

Exercise local provider contracts; live storage needs a configured backend, and supported capabilities differ.

fixture-verified · memory-runtime · agentpm-dev

- AgentPM CLI
- Node.js 20+
- Python 3.11+ (compatible interpreter)
- PostgreSQL/pgvector or Redis instance for live storage
- Reference Memory Blueprint; verify transactional/capability boundaries
- Python 3.13 for the README test command (runtime declaration is broader).

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/memory-packages/m16-reference-providers)

[Read the guide](/docs/v0.2/run/providers)

[Memory lifecycle operations](/docs/v0.2/components/memory/lifecycle)

[Memory contracts](/docs/v0.2/reference/memory-contracts)

2026-12-18; CLI 0.1.48: fresh source dependency setup and local tests passed. Node: seven passed, one live-backend check skipped; Python: five passed. No live PostgreSQL/Redis storage exercised.

## Automate publishing from GitHub Actions

Study the maintained native build, release verification and signing/publishing workflow.

**Goals:** Advanced

**Difficulty:** Advanced

**Example type:** Source definition or development example

**Credentials:** Registry credentials for publication

Inspect and exercise non-publishing build/verification jobs; authorized maintainers may publish through a protected release environment.

fixture-verified · github-actions · agentpm-dev

- AgentPM CLI
- GitHub Actions runners and repository setup
- Authorized namespace and signing credentials only for real publication
- Model key only for permitted model-backed post-release check

Source revision: 90ad39a6e481cc86ba66e6bd921abcc72fbb35f0

[View source](https://github.com/agentpm-dev/agentpm-examples/tree/90ad39a6e481cc86ba66e6bd921abcc72fbb35f0/publishing)

[Read the guide](/docs/v0.2/workflows/publish-from-ci)

[Publish your first package](/docs/v0.2/workflows/publish)

[Release integrity](/docs/v0.2/reference/release-integrity)

2026-12-18; CLI 0.1.48: 11 source publishing-helper contract tests passed; source/workflow inspected. No upload, release, signing-key export or hosted four-platform build was performed here.
