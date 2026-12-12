# M17A — AgentPM documentation content audit and gap register

**Review date:** 2026-12-12  
**Status:** Read-only editorial/IA research and source inventory. **Not** the completed M17A sign-off, an approved v0.2 navigation tree, a code change or a claim that snippets have passed execution.  
**Baseline noted in Stage 2 plan:** CLI 0.1.48; Node and Python SDKs 0.1.18; APDS `agentpm / 1.0.0` is the immutable normative standard.  
**Sources:** `agentpm-dev/registry/docs/v0.1/**/*.mdx` (58 documents), the root README in all six core repos, selected AgentPM-owned examples READMEs, the published APDS source in the CLI repo, and the M17A–C planning material. No hosted package-author README is in scope for rewriting.

## 1. Overall diagnosis

The docs developed incrementally as Tool-first capabilities were added. The result mixes (a) conceptual learning, (b) task-based tutorials, (c) exact CLI/SDK contracts, (d) Registry UI behavior, (e) infrastructure internals and (f) release history. The information is valuable; the present grouping and duplication cause unnecessary cognitive load and technical drift.

**Design decisions in principle (not yet final IA):**

- Organize around **Agent Package** as authored complete system, six independently useful **Components**, and separate **Templates**. Use **Agent** for the acting/runtime entity and machine-readable `kind: agent` only where appropriate.
- Preserve technical depth, but separate concepts, procedures, exact references and contributor/maintainer information.
- Support independent paths: install/run an Agent Package; author one; generate from a Template; author/consume independent Components; integrate SDKs, Harness or MCP.
- Allow non-flat docs navigation, goal-based examples, progressive learn → do → understand transitions, visual explanations and recordings while keeping complete text/structural content for retrieval and accessibility.
- Produce a very short self-contained Quickstart (including necessary CLI install/model readiness), distinct from detailed Try/Build/Template journeys.
- Keep JSON-configured first-run experiences JSON-driven; add a complete text/Markdown export for Knowledge ingestion and reproducible version-pinned recipes.
- Prefer a staged, explicitly promoted `docs/v0.2` edition with archived v0.1, robust redirects, reconciled pruning, and canonical `/docs/latest` behavior. Do not modify immutable APDS 1.0.0 rules.
- Classify code snippets by usage **semantically** (copyable command, source file, manifest fragment, expected output, API request, illustrative pseudo-code, intentionally invalid example); optionally use subtle visual differences/labels. Color alone must never carry the distinction.
- Verify all executable snippets against shipped versions and actual outcomes (automated checks where feasible, end-to-end acceptance in M17C). Do not present illustrative snippets as verified recipes.

## 2. Complete tracked MDX content inventory

This table gives the **proposed disposition** for every existing page. Proposed roles are destinations/functions, **not final URL slugs**. Each file remains traceable for redirects/content migration. The link root is `https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/` (private source repository, accessible to authorized collaborators).

### `getting-started/` — 7 pages

| File | Proposed action | Future job | Why / content to preserve |
|---|---|---|---|
| [`introduction.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/getting-started/introduction.mdx) | Replace + redistribute | Concept entry | Concise category-first introduction; move detailed search, curation, UI history and local selection override details. |
| [`quickstart.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/getting-started/quickstart.mdx) | Rewrite | Fastest first-use path | Shortest self-contained successful Agent Package run; keep minimal CLI install; remove Tool-first SDK material and stale pins. |
| [`try-an-agent.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/getting-started/try-an-agent.mdx) | Preserve + strengthen | Guided Try journey | JSON/React-driven steps; accessible text export, checkpoints, inspect-the-run transition; historical recipe versioning. |
| [`build-an-agent.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/getting-started/build-an-agent.mdx) | Restructure | Progressive Build journey | Add dependencies/bindings/Loop in manageable increments with full verified final manifest. |
| [`start-from-a-template.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/getting-started/start-from-a-template.mdx) | Preserve + strengthen | Template journey | Show generated workspace vs Template vs Agent Package; JSON/React guide; text export. |
| [`explore-the-registry.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/getting-started/explore-the-registry.mdx) | Relocate + split | Discovery guide + reference | Practical package evaluation separated from ranking, keyboard focus, scroll/URL internals. |
| [`sharing-agent-packages.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/getting-started/sharing-agent-packages.mdx) | Relocate + split | Publishing/sharing guide + image reference | Practical Card/share workflow separated from public image, caching and SEO internals. |

### `agent.json/` — 10 pages

| File | Proposed action | Future job | Why / content to preserve |
|---|---|---|---|
| [`introduction.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/agent.json/introduction.mdx) | Split | Manifest technical reference | Shared fields, standard selection, validity boundaries; remove eight-kind learner navigation under filename. |
| [`agents.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/agent.json/agents.mdx) | Major split + correct | Agent Package concept + composition reference | Dependencies, bindings, inheritance, Loop access, installs, locks; update v3 and old binding statements. |
| [`tools.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/agent.json/tools.mdx) | Split + correct | Tool guide + executable contract reference | Working executable example, IO/schema patterns, runtime, environment, package files; correct entrypoint and glob examples. |
| [`skills.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/agent.json/skills.mdx) | Revise + correct | Skill guide + fields | Strong distinctions and SKILL.md resources; illustrate inherited Tools; fix optional tools[] contradiction. |
| [`knowledge.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/agent.json/knowledge.mdx) | Split | Context/vector guides + corpus reference | Mode choice before JSONL, f32, indexes, build/query, provenance, runtime readiness. |
| [`memory.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/agent.json/memory.mdx) | Split | Memory concept + authored contracts + lifecycle reference | Spaces/records/scopes first; operation triggers, governance, generated envelopes and actual Harness runtime boundary later. |
| [`profiles.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/agent.json/profiles.mdx) | Focused revision | Instruction Profile guide + fields | Profile vs Skill; concise example first, full fields and advisory constraints after. |
| [`loops.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/agent.json/loops.mdx) | Split + visual | Loop guide + workflow/policy reference | Phases, branches, outcomes visual and textual; access, approvals, limits, errors; move model experiment. |
| [`templates.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/agent.json/templates.mdx) | Relocate + split | Template authoring + schema reference | Scaffold, generation-time variables, multi-agent workspace and separate published/generated READMEs. |
| [`apds-reference.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/agent.json/apds-reference.mdx) | Replace with short navigation | APDS reference gateway | Link immutable APDS schema/semantics/fixtures; remove unrelated search and detailed package UI descriptions. |

### `cli/` — 17 pages

| File | Proposed action | Future job | Why / content to preserve |
|---|---|---|---|
| [`install.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/cli/install.mdx) | Keep + shorten | CLI installation reference | Keep platforms, upgrades, PATH and troubleshooting; Quickstart repeats only essential install. |
| [`init.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/cli/init.mdx) | Condense greatly | CLI init reference | Keep supported arguments/defaults and short examples; remove 8 repeated full manifests. |
| [`login.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/cli/login.mdx) | Keep + focus | CLI login reference | Auth modes, token resolution, device flow, location, exact options. |
| [`lint.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/cli/lint.mdx) | Keep + tighten | CLI lint/APDS evaluation reference | Retain scopes and machine output, legacy read-only, errors, exit codes; link validation concepts. |
| [`install-cmd.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/cli/install-cmd.mdx) | Restructure | CLI install reference | Full flags/v4/frozen/private/target behavior; relocate long scenarios to dependency guide; verify pins. |
| [`new.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/cli/new.mdx) | Restructure | CLI new reference | Exact generation flags/behavior and workspaces; link Template guide; reconcile standard generation. |
| [`publish.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/cli/publish.mdx) | Condense + split | CLI publish reference | Precise options, Registry validation and failure behavior; move lifecycle and kind-specific preparation. |
| [`package.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/cli/package.mdx) | Clarify | CLI package/CI reference | Explicit comparison to publish --dry-run and publish --build; saved builds and target matrix. |
| [`run.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/cli/run.mdx) | Keep + minor polish | CLI Tool execution reference | Do not conflate Tool run and Harness Agent Run. |
| [`serve.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/cli/serve.mdx) | Keep + focus | CLI MCP reference | Exact HTTP MCP flags/endpoints; move interoperability walkthrough. |
| [`harness.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/cli/harness.mdx) | Keep + move tutorial | CLI Harness reference | Modes, preflight, status, reports, options; delegate first-time flow to Harness guide. |
| [`export.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/cli/export.mdx) | Keep | CLI export reference | Tool-to-Skill scaffold with manifest option; link from Skill guide. |
| [`knowledge.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/cli/knowledge.mdx) | Keep + link | CLI Knowledge reference | Build/inspect/query contracts; move author tutorial to Knowledge guides. |
| [`memory.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/cli/memory.mdx) | Keep + link | CLI Memory reference | Build/inspect and freshness semantics; move author tutorial to Memory guides. |
| [`whoami.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/cli/whoami.mdx) | Keep | CLI whoami reference | Small auth status reference. |
| [`keys.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/cli/keys.mdx) | Keep | CLI key management reference | Exact signer-key operations; link from signing guide. |
| [`namespace.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/cli/namespace.mdx) | Keep | CLI namespace signer reference | Signer management; distinguish Registry namespace administration from these subcommands. |

### `publish-a-tool/` — 5 pages

| File | Proposed action | Future job | Why / content to preserve |
|---|---|---|---|
| [`init.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/publish-a-tool/init.mdx) | Merge + retire route | Tool authoring guide | Tool-scaffold segment; no parallel Tool-only publishing section. |
| [`agent.json.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/publish-a-tool/agent.json.mdx) | Merge + correct | Tool authoring guide | Manifest and runtime/schema examples; ensure scaffold stays Python or explicitly create Node source. |
| [`pubilsh.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/publish-a-tool/pubilsh.mdx) | Merge + redirect | Generic publishing guide | Remove typo route; cohesive publish first package flow and immutable versions. |
| [`signing.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/publish-a-tool/signing.mdx) | Relocate + split | Signing guide + cryptographic reference | Beginner workflow separate from keyset/digest/historical signature details. |
| [`vulnerability-scanning.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/publish-a-tool/vulnerability-scanning.mdx) | Relocate + correct | Scanning/Package Health guide + scan reference | Evidence/unknown/yanked distinction, per-target scans, limits; avoid safety guarantee. |

### `sdks/` — 4 pages

| File | Proposed action | Future job | Why / content to preserve |
|---|---|---|---|
| [`node.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/sdks/node.mdx) | Restructure | Node SDK reference | API/return shapes, version prerequisites, errors; move Tool-first walkthrough to integration guide. |
| [`python.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/sdks/python.mdx) | Restructure | Python SDK reference | Parallel language-specific API; move tutorial, reduce repeated inventory/CLI content. |
| [`harness.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/sdks/harness.mdx) | Keep + guide links | SDK Harness APIs reference | Host providers, events, Hooks, approvals, cancellation; use tested full host application sample. |
| [`tool-discovery.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/sdks/tool-discovery.mdx) | Relocate + correct | SDK discovery reference | Resolve exact precedence and on-disk paths; per-call overrides vs env; avoid unsupported Templates. |

### `examples/` — 2 pages

| File | Proposed action | Future job | Why / content to preserve |
|---|---|---|---|
| [`example-project.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/examples/example-project.mdx) | Replace inventory with catalog | Goal-based examples catalog | Audience, prerequisites, cost/model requirement, outcome, tested version, source and expected result. |
| [`interoperability-flow.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/examples/interoperability-flow.mdx) | Preserve + verify | Tool/MCP/Skill integration guide | Keep same Tool across CLI/MCP/export; pin/test Tool ref, expected outputs and HTTP requests. |

### `security/` — 4 pages

| File | Proposed action | Future job | Why / content to preserve |
|---|---|---|---|
| [`mfa.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/security/mfa.mdx) | Remove placeholder or replace after verification | Account security (if shipped) | Only Coming Soon; no unfinished promise in v0.2 navigation; redirect old URL. |
| [`namespaces.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/security/namespaces.mdx) | Split | Namespaces/access guide + billing/SEO reference | Separate public/private, roles/PAT/installation from plan states, reserved handles and metadata indexing. |
| [`pats.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/security/pats.mdx) | Correct + expand selectively | PAT/auth guide | Outdated three-kind publish-scope wording; verify actual scopes, creation/revocation and headless examples. |
| [`package-health.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/security/package-health.mdx) | Split | Health interpretation guide + evidence API reference | How to read unknown/partial signals vs exact endpoint schema and observer/timestamps/target rules. |

### `advanced/` — 9 pages

| File | Proposed action | Future job | Why / content to preserve |
|---|---|---|---|
| [`analytics-and-feedback.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/advanced/analytics-and-feedback.mdx) | Relocate + trim | Privacy/telemetry and feedback reference | Actual capture/opt-out and feedback; move detailed event classifications away from core learning path. |
| [`ci-publishing.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/advanced/ci-publishing.mdx) | Relocate | CI publishing guide + advanced build reference | Native build/fan-in/publish-once flow; keep signing and idempotence caveats. |
| [`environment-variables.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/advanced/environment-variables.mdx) | Keep + clarify scope | Environment/configuration reference | Tool env precedence, CLI/SDK overrides, interpreter settings; separate Harness config. |
| [`harness-config.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/advanced/harness-config.mdx) | Keep; introduce small guide | Harness configuration reference | Full version-1 shape, provider implementations, limits, Hook/MCP/trace; minimal actionable config separately. |
| [`harness-protocols.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/advanced/harness-protocols.mdx) | Keep | Runtime protocol reference | Machine, agentpm-service, Tool, Knowledge, MCP precise integration boundaries. |
| [`harness-providers.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/advanced/harness-providers.mdx) | Split | Custom runtime provider guide + internals | Provider capability contracts externally; internal SQLite migrations in maintainer/contributor details. |
| [`mixed-runtimes-with-docker.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/advanced/mixed-runtimes-with-docker.mdx) | Update + relocate | Deployment/containers guide | CLI+SDK+interpreter in runtime; glibc/target/frozen/version claims need current recheck. |
| [`python-dependencies.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/advanced/python-dependencies.mdx) | Major split | Python Tool dependencies + portability reference | Author and consumer workflows, managed resolver, target artifacts, migration, networking; preserve precise state. |
| [`release-integrity.mdx`](https://github.com/agentpm-dev/registry/blob/main/docs/v0.1/advanced/release-integrity.mdx) | Keep + relate to security | Integrity/release format reference | Immutable logical releases, target artifacts, digests, signature chains, locks and legacy paths. |

## 3. Remaining Security and Advanced: substantive findings

### Security

**MFA (`security/mfa.mdx`, 14 lines):** only a `Coming Soon` callout. Do not list this as an active feature or maintain a dead-end entry. For v0.2, either provide verified account-security guidance covering only shipped features, or retire it with an appropriate historical redirect. Authentication provider behavior must be verified before authoring specifics.

**Namespaces (`security/namespaces.mdx`, 247 lines):** genuinely useful access/permissions material, but combines namespace types, user/org roles, private billing and entitlement states, personal access tokens, immutable visibility, reserved-handle internals, and SEO/sitemap/canonical behavior. Split practical collaboration/access procedures from billing-policy reference and web indexing policy. Keep private/public and “lockfiles do not grant access” prominently in the user guide; verify commercial plan states against current product behavior.

**PATs (`security/pats.mdx`, 78 lines):** currently describes `packages:publish` as covering Tools, Agents, Templates, omitting the other five kinds and referencing older Tool-scoped compatibility. Reconcile with current token scopes, all eight kinds and actual authentication. Make create, scope, secret handling, rotation/revocation and CI use discoverable where supported; do not invent capabilities.

**Package Health (`security/package-health.mdx`, 205 lines):** leads with a versioned HTTP evidence response (`GET /tools/{package_id}/{version}/health`), and includes deep verification/evidence semantics and selected UI behavior. Separate a **How to evaluate a package** guide from the formal Health Evidence API reference. Preserve the evidence source/observer/time, non-scoring model, missing/unknown/not-evaluated status, no blanket security claim, APDS validation versus signatures/scans, target-specific Python limitations, private eligibility, and Template verification limitation. The historic `/tools` endpoint serves eight kinds; do not silently rebrand the route or promise a new one.

### Advanced

**Product Analytics and Feedback (113 lines):** privacy, opt-out and feedback deserve a visible location (possibly Help/Privacy), but raw event taxonomy, sampling and telemetry edge cases needn't dominate developer onboarding. Preserve precise privacy claims and provide a maintainers' analytics reference where relevant.

**CI Publishing (159 lines):** preserve the real “build on native runners, publish once” strategy and signing credentials. Make a beginner/experienced split: task guide for supported CI workflow, advanced reference for target descriptors, attestation and fan-in. OIDC/keyless publishing is explicitly future work, not a shipped claim.

**Environment Variables (93 lines):** useful cross-CLI/SDK reference for Tool env precedence, interpreter selection and delegated Tool execution. Distinguish model/Harness configuration and avoid redundant copies on every SDK page.

**Harness Config (323 lines), Protocols (163), Providers (136):** these are valuable detailed technical contracts. Add a small preflight-first Harness configuration guide and a runnable SDK-hosted example. Keep protocol envelopes, process/host provider interfaces and capabilities in advanced reference. Relocate local SQLite internal schema/migration detail into developer/contributor internals; do not imply Blueprint = hosted Memory store or Registry validation = readiness.

**Mixed Runtimes with Docker (115 lines):** practical deployment guide; exact Linux target/glibc, frozen direct-install and SDK minimum version statements must be checked against the supported release. Old CLI 0.1.43 observations/Apple Silicon emulation are historical diagnostics, not universal current platform statements.

**Python Dependency Resolution (520 lines):** another monolith. Distinguish author-side requirements/prepared lock, consumer target selection/managed execution, source/target artifact portability, vendored migration, and networking/CI details. Preserve all correctness/integrity caveats; create a clear prerequisite matrix and ordinary example before advanced internals.

**Releases and Integrity (181 lines):** strong reference on release-level versus artifact-level formats, portable locks, digests, signing and verification. Keep authoritative and link from signing, publishing, installation and Health. Do not collapse “recorded signed” with “locally verified.”

## 4. README and OSS entry-point audit

Repository metadata verified through GitHub repository details on review date. Root README and `.github` directory listings were inspected in each public repo. The absence findings below apply to those locations, not to every possible hidden/distributed organizational guideline.

| Repository | Visibility | Current README | Primary recommendation |
|---|---|---|---|
| [`agentpm-dev/cli`](https://github.com/agentpm-dev/cli) | Public | 533 lines: eight-kind inventory, install methods, quickstarts, Python portability, contributing | Make the first screen Agent Package-first; short verified run + mental model; split long advanced passages into docs/contributor guidance. Maintain platform install and contributor directions. |
| [`agentpm-dev/sdk-node`](https://github.com/agentpm-dev/sdk-node) | Public | 846 lines: Tool-first API examples, Component loads, Harness, discovery, Docker, development/publishing | Short capability overview + minimal Node Tool and Harness distinctions, supported compatibility, then docs links. Keep Node APIs and contributor setup but avoid duplicating full docs. |
| [`agentpm-dev/sdk-python`](https://github.com/agentpm-dev/sdk-python) | Public | 777 lines, same breadth as Node with Python-specific setup | Same treatment in Python; preserve language-specific packaging/usage, clarity about load vs execute, cross-language Tool usage, repo contribution. |
| [`agentpm-dev/agentpm-examples`](https://github.com/agentpm-dev/agentpm-examples) | Public | 381 lines, long inventory with historical Tool/agent-app emphasis | Purpose-first and goal-based “choose an example” map with difficulty, prerequisites and verified expected outcome; label educational/non-production code appropriately. |
| [`agentpm-dev/registry`](https://github.com/agentpm-dev/registry) | **Private** | 176 lines, backend startup, services, env, migrations, ingestion, tests | Maintain as internal contributor/operator setup; add/validate docs ingestion and prune/version promotion guidance. No public marketing rewrite needed. |
| [`agentpm-dev/website`](https://github.com/agentpm-dev/website) | **Private** | 148 lines, Next.js setup, API pairing, scripts, project map | Maintain as internal engineering onboarding; document data-driven docs renderer, dynamic journey rendering and TOC/redirect tests for maintainers. |

**OSS contributor discoverability:** Public root `.github` directories examined contain workflows, but no `ISSUE_TEMPLATE`, `PULL_REQUEST_TEMPLATE`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md` or `SECURITY.md` there; no such files appear in the examined repository roots either. This is a potential community-readiness gap, not proof that no guidance exists anywhere (some READMEs include contribution sections). Consider a small shared OSS contribution path, issue/PR guidance, contact/security reporting policy, and public API/docs links, with clear ownership.

**Selected AgentPM-owned nested READMEs also inspected:**

- `agentpm-examples/app-harness-minimal-agent/README.md` (191 lines): strongest first Harness package install/run anchor; good template provenance and troubleshooting.
- `app-harness-sdk-host-node/README.md` and `app-harness-sdk-host-python/README.md` (97 lines each): clear SDK-hosted machine client tutorials; check exact CLI/SDK versions and exported APIs before v0.2 linking.
- `app-harness-provider-lab/README.md` (151 lines): deterministic process-host/provider wiring; good advanced teaching reference.
- `app-harness-mcp-bridge/README.md` (138 lines): particularly clear MCP import versus export distinction; good source for integration guide.
- `agent-app-devwork-python/README.md` (177 lines): real published Agent Package composed into an independent LangGraph application; good “inspect/integrate, not Harness” example.
- `template-packages/harness-minimal-agent/README.md` (77 lines): Template author README vs generated workspace example—preserve provenance separation.
- `knowledge-packages/agentpm-docs/README.md` (76 lines): existing corpus preparation path; must change only with a new version/source snapshot.

**Boundary:** Only AgentPM-owned source READMEs are candidates for rewriting. Author-owned README data attached to published Registry packages must remain untouched. Historical published artifacts remain immutable. GitHub public/private visibility should be reviewed again before any cross-repo publication or disclosure of maintainers' operational detail.

**Future AgentPM Developer handoff:** `cli/specs/2026-10-09-category-hardening/agentpm-developer-handoff.md` already provides a substantial separate future-stage planning record. Add curated Knowledge sources/structured tutorial text/agent retrieval and doc-source provenance there when the M17A design is approved, without triggering a new assistant feature in Stage 2.

## 5. Missing-documentation and learning register

Definitions: **New** means no cohesive user-facing treatment identified in the audited pages; **Scattered** means substantial information exists in several pages; **Incomplete** means a real page/workflow exists but is missing important explanation/verification. Priority is editorial planning, not a claim about feature completeness. Verify final scope against the v0.2 IA before making new pages.

| ID | Priority | Candidate content / experience | State | Evidence / rationale | Likely location |
|---|---|---|---|---|---|
| GAP-01 | P0 | Choose your starting path | Scattered | Try/Build/Template exist; independent Component/SDK paths need visible decision support | Start/landing |
| GAP-02 | P0 | Understand your first Agent Package | New | First successful Run lacks cohesive post-run composition/lock/Runner explanation | Learn / after Try |
| GAP-03 | P0 | Choosing the right Component | New | Six definition pages describe kinds separately; limited comparison by actual use case | Concepts / Components |
| GAP-04 | P0 | Agent Package composition, bindings and inherited Tools | Scattered | Agent/Skill/Loop/Memory pages repeat scoped rules with inconsistent version wording | Concepts / composition |
| GAP-05 | P0 | Short self-contained first-use Quickstart | Incomplete | Current Quickstart is Tool/SDK-first, stale `support-agent` examples | Getting started |
| GAP-05a | P0 | Unresolvable example package references across the v0.1 corpus | Broken | **Nine** `@zack/…` packages cited in docs do not exist in the Registry, across **13 files** — not only the Quickstart. See "Unresolvable package references" below. | Corpus-wide |
| GAP-06 | P0 | Pick an integration model (SDK Tool, metadata, Harness, MCP) | New | Technical paths spread among SDKs/CLI/Harness; easy to conflate `loadAgent` and Run | Integrations |
| GAP-07 | P0 | Verified publishing lifecycle and `package` vs `publish --dry-run` | Scattered | Tool-only publish tutorial, CLI publish/package and CI docs overlap | Guides / publishing |
| GAP-08 | P0 | Documentation as retrievable Knowledge, incl dynamic guides | Incomplete | Corpus script copies raw MDX; `<FirstRunAgent />` and `<FirstRunTemplate />` don't yield instructions | Docs build/Knowledge |
| GAP-09 | P0 | Consistent, executable code example verification | Incomplete | Multiple stale exact pins, unverified snippets and runtime-switching tutorial | Authoring system/CI |
| GAP-10 | P1 | How AgentPM lifecycle pieces relate (APDS/Manager/Registry/Runner) | Scattered | Spread across intro, Agent, CLI and normative standard | Concepts |
| GAP-11 | P1 | Dependencies, locks and frozen updates by worked scenario | Scattered | Deep in install reference; newer v4 behavior needs user-friendly path | Guides / dependency management |
| GAP-12 | P1 | First-run and readiness troubleshooting | Scattered | No-Loop, missing key/provider, unsupported standard, missing runtime across different pages | Guides / troubleshooting |
| GAP-13 | P1 | Build a Tool / Skill / Knowledge / Memory independently | Scattered | Existing kind pages are part author tutorial, part reference; Tool publish tutorial incomplete | Component authoring |
| GAP-14 | P1 | Visually understand Loop phases, branches, access | Incomplete | Text and large JSON, little visual on docs pages | Concepts / Loop |
| GAP-15 | P1 | Practical Knowledge corpus source prep and provenance | Incomplete | Knowledge format reference plus `agentpm-docs` example; pipeline not core AgentPM build | Knowledge guide |
| GAP-16 | P1 | Memory Blueprint versus live MemoryRuntime | Scattered | Definition, SDK contract and SQLite/external provider behavior spread out | Memory/Harness |
| GAP-17 | P1 | How to interpret Package Health | Scattered | Existing first-class page starts with evidence endpoint, not reader decisions | Security / package evaluation |
| GAP-18 | P1 | Public/private namespace authorization and workflows | Scattered | Billing, permissions, discoverability and PATs mixed in one long page | Registry/access |
| GAP-19 | P1 | Goal-based examples catalog | Incomplete | Current example-project is list of directories, not task/difficulty selection | Examples |
| GAP-20 | P1 | Harness progressive learning (Run → Inspect → Configure → SDK → Extend) | Scattered | CLI, SDK and advanced pages lack coherent progression | Harness |
| GAP-21 | P1 | Hands-on SDK-hosted Harness and external provider integration | Incomplete | Partial API snippets; working example repos exist but fragmented | Integrations / Harness |
| GAP-22 | P1 | Update an existing version safely | Scattered | Immutability, version bump, lock/resolve, signed publish, old version coexistence across pages | Publishing guide |
| GAP-23 | P2 | Deployment checklist for an AgentPM consumer (container/CI) | Scattered | Docker, environment and Python portability provide details, but not one basic readiness matrix | Deploy |
| GAP-24 | P2 | Accessibility and media alternatives for interactive learning | New | Dynamic guide headings missing from TOC; video/diagram text transcript required for retrieval | Docs UI/system |
| GAP-25 | P2 | Community contribution and security-reporting entry points | Incomplete | Public repo README contribution fragments; no conventional root/.github templates in observed files | Public OSS repos |
| GAP-26 | P2 | Validate actual MFA/account protection behavior or remove placeholder | Incomplete | `security/mfa.mdx` says only Coming Soon | Security IA |
| GAP-27 | P2 | Format and precedence cheat sheet for manifests/Runner config | Scattered | `agent.json`, `agent.lock`, `agentpm.harness.json`, Template workspace files confuse new readers | Concepts / reference |
| GAP-28 | P2 | Visual/snippet semantics and expected-output labels | New | Distinguish executable shell, config JSON, source, observed output, invalid/pseudocode with noncolor cues | Docs design system |

## 6. Source-of-truth and example-proof requirements

| Subject | Authority / source | Verification expectation |
|---|---|---|
| APDS identity, structure and portable semantics | Immutable CLI `standards/agentpm/1.0.0` schema, `semantics.md`, conformance corpus and published standard route | Docs link; do not rewrite competing normative rules; any examples pass applicable checks |
| CLI flags and return behavior | Released CLI 0.1.48 command parser/help and tests, not a hand-copied synopsis | Help/option snapshot + executable smoke in supported environment |
| Node SDK | Published `@agentpm/sdk` version and `agentpm-dev/sdk-node` source/tests | `tsc`/build and runtime examples against pinned CLI and installed package |
| Python SDK | Published `agentpm` version and `agentpm-dev/sdk-python` source/tests | Import/type/syntax, runtime tests against pinned CLI and installed package |
| First-run Try and Template recipes | Registry versioned selected JSON plus approved guide component renderer and tested manifests | Same exact package/commands in website and exported Knowledge text; complete prerequisites and expected result |
| Run versus install/readiness | CLI Harness preflight + supported Loop and selected installed manifests | Real preflight, success/failure interpretation and report/trace checks |
| Publishing and Package Health | Registry API responses, real signed/scanned/evaluation evidence and CLI verification output | Do not turn declarations, badges or unknowns into proof; verify access and release identity |
| Examples and READMEs | AgentPM-owned source repo and exact package versions | Check source links, pins, required runtime, example script, expected output and previous-version immutability |

**Suggested snippet test taxonomy:**

- **Command:** deterministic CLI parse check, expected exit code, side effects; source-controlled workspace fixture for release tests.
- **Manifest/schema/config:** parse as JSON/JSONC as appropriate, APDS structural+semantic rules, version/required-field verification; do not silently pass fragments as full manifests.
- **Node/Python source:** compile/import/type-check plus integration tests where executable.
- **API/protocol:** validate request/response examples against implementation fixtures/protocol version; clarify redacted or illustrative values.
- **Output:** mark as sample/observed/illustrative, never as an executable input; assert results where stable.
- **Intentionally invalid example:** explicit label and test the anticipated rejection.
- **Live model/provider example:** smoke deterministically where possible and use bounded, documented real-service acceptance runs for the critical paths rather than costly nondeterministic CI tests.

**Presentation idea:** consistent code component variants with a small textual category label/icon, appropriate language syntax, copy semantics and optional subtle background differentiation; avoid relying on color alone. Text and machine-readable extraction retain the role, prerequisites and expected output.

## 7. Technical documentation-system work to scope before M17B

1. **Publication gating:** New `docs/v0.2` can be ingested/tested but must NOT auto-promote the `latest` alias before deliberate approval. Preserve historic v0.1 permalink semantics, including recipe snapshots or clearly defined living-example exceptions.
2. **Navigation manifest:** Git/version-controlled hierarchy supporting nested sections and multiple task/concept/reference entry points, resolved by Registry API and rendered by website. No independent website hard-coded parallel navigation authority.
3. **Pruning/redirects:** transactional per-version reconciliation with dry-run and logged deletions; explicit redirect mapping for renamed/merged links; account for aliases and heading fragments.
4. **TOC:** use exact rendered heading IDs (ampersands, punctuation, duplicates, dynamic React-rendered guide headings). Preserve sticky-header scroll offsets.
5. **Guide data:** version-pin JSON selections and emit full structured Markdown/text tutorials for `agentpm-docs` corpus; avoid dual independently maintained instructions.
6. **Knowledge source policy:** final v0.2 docs **plus** selected non-doc authoritative sources (Agent Package Management explainer, pinned APDS semantics/schema/fixtures, verified first-run recipes and maintained examples) with source IDs, versions, provenance and duplicate/precedence management. Decide which belong in general `agentpm-docs` vs specialized future AgentPM Developer Knowledge. New published version only; never change prior published bytes.
7. **Command examples:** source-controlled fixtures or code extraction/check tests for highest-value snippets. All high-impact first-run and integration commands executed in M17C with actual expected outcomes.
8. **Media:** diagrams/recordings optional by topic but never the sole authoritative explanation. Accessible alt/transcripts and retrievable text equivalents are mandatory for semantic content.
9. **Cross-repo README plan:** public roots emphasize OSS/onboarding; private backend/web roots stay maintainer-focused. User-authored Registry READMEs are excluded; generated/Template-owned examples require explicit source/provenance checks.

## 8. Next decisions / M17A sign-off gate

- Approve the high-level v0.2 page/landing hierarchy **after** reviewing this inventory; distinguish navigation tree from cross-cutting guided learning journeys and goal-based catalogs.
- Assign final disposition (merge/redirect/keep) and canonical source for each subject, including critical missing guide candidates.
- Decide full `v0.2` staged activation and historical first-run recipe semantics.
- Plan visual prototype (nested navigation, content pages, example catalog, quickstart, diagram/code block variants); compare against existing site shell.
- Identify all exact package refs and snippet tests to run; create version-pinned released CLI/SDK command validation matrix.
- Review the draft IA independently with Claude before cross-repo edits; M17A still needs owner/Claude approval and evidence.

**No source repositories, deployed docs, Registry package-authored READMEs, or published artifacts were modified by this audit.**

## Unresolvable package references

Added by independent Claude review, 2026-12-12. Every `@zack/<name>@<version>` pin
in `agentpm-api/docs/v0.1` (26 distinct pins) was resolved against the live
Registry search API. **Nine packages do not exist**, appearing in **13 files**.
GAP-05 originally recorded only `support-agent` in the Quickstart; the real
surface is corpus-wide, which changes M17B's scope from a single correction to a
per-example decision.

| Unresolvable pin | Files | Copyable command? |
| --- | --- | --- |
| `@zack/support-agent@0.1.0` | `agent.json/agents`, `cli/harness`, `cli/install-cmd`, `getting-started/quickstart`, `sdks/harness`, `sdks/node`, `sdks/python` | yes — `agentpm install` |
| `@zack/support-style@0.1.0` | `agent.json/agents`, `agent.json/profiles`, `cli/install-cmd`, `sdks/node`, `sdks/python` | yes — `agentpm install` |
| `@zack/profile-memory@0.1.0` | `agent.json/agents`, `agent.json/memory`, `cli/install-cmd`, `sdks/node`, `sdks/python` | yes — `agentpm install` |
| `@zack/incident-commander@0.1.0` | `agent.json/agents`, `cli/install-cmd`, `sdks/node`, `sdks/python` | yes — `agentpm install` |
| `@zack/python-docs@0.1.0` | `agent.json/agents`, `cli/install-cmd`, `sdks/node`, `sdks/python` | yes — `agentpm install` |
| `@zack/summarize@0.1.2` | `agent.json/agents`, `cli/install-cmd` | yes — `agentpm install` |
| `@zack/summarize@0.1.3` | `sdks/node`, `sdks/python` | yes — `agentpm install` |
| `@zack/echo-json@0.1.0` | `cli/run` | yes — `agentpm run` |
| `@zack/escalation-agent@0.1.0` | `agent.json/agents` | prose only |
| `@zack/research-template@0.1.0` | `cli/new` | prose only |

Seven of the nine packages appear in commands a reader is expected to copy and
run, so each one fails at the point of first use rather than reading as an
abstract example.

Three concentration points carry most of the damage: `agent.json/agents.mdx`
cites **six** unresolvable packages, and `cli/install-cmd.mdx`, `sdks/node.mdx`
and `sdks/python.mdx` cite **five** each. Those four files are the efficient place
to start rather than sweeping alphabetically.

**Each one needs a decision, not a find-and-replace.** The options differ per
example: republish the package under M15A.1, substitute an existing real package
whose shape fits the surrounding prose, or rewrite the example around a different
capability. Substituting a name without reading the surrounding explanation will
produce prose that no longer matches what the package does.

**Verification is cheap and should be repeated, not re-audited by hand.** Extract
every `@zack/…@…` pin from the rewritten corpus and resolve each against the
Registry search API; treat any unresolved pin as a build-blocking defect. The pins
that resolve today are not permanently safe — versions are republished — so the
check belongs in M17C's verification rather than only in this audit.
