# M17C v0.2 content migration and verification ledger

**Status:** Working editorial ledger. **Owner:** M17C documentation author; review and evidence owned by M17C/M17F. **Edition:** staged `v0.2`.

This file is **internal editorial metadata**, not a public documentation page. It tracks the 58 actual v0.1 MDX pages, the canonical destination chosen in the approved v0.2 manifest and the additional work needed to preserve content while simplifying the new reader experience.

## How to use this ledger

1. Keep one row per original `docs/v0.1/**/*.mdx` page. The **primary** v0.2 page is from `docs/v0.2/migrations/from-v0.1.json`; it is not a guarantee that every topic from the source belongs on that one page.
2. On each content PR, change the relevant rows to **In progress**, **Migrated (review needed)** or **Verified**. Keep critical secondary destinations in the details below or add a specific note. **Do not mark a source Verified solely because its old URL redirects.**
3. Record which examples and pinned references were retained, substituted, labeled illustrative or removed, and why. Link to verification artifacts when tests actually run. Historical unresolved package pins, including `@zack/support-agent@0.1.0`, must never survive as advertised runnable commands.
4. Record semantic changes against released CLI/APDS/SDK behavior and against approved website wording. Reuse definitions where accurate; flag meaningful definition changes for review.
5. Every substantive explanation, interactive guide, code sample and diagram must remain **completely understandable from its accessible text/Markdown export**. Visual-only content or raw JSX is not acceptable source for `agentpm-docs` or future AgentPM Developer.
6. M17F closes full historical route/fragment preservation, no-JS/accessibility, public navigation, snippet verification, Knowledge search/export and clean-run evidence. Never infer these checks from content review alone.

## Batch 1 — Docs Home + Core Concepts

| Canonical v0.2 page | Editorial state | Primary source or basis | Deferred/secondary destinations |
|---|---|---|---|
| `index.mdx` | **Minor copy touch-up** | Approved M17B Docs Home; public website definitions | UI remains M17B-owned; no new landing layout or duplicate course |
| `concepts/agent-packages.mdx` | **Batch 1 approved; milestone verification pending** | `getting-started/introduction.mdx`; approved public category explainer | CLI installation, search/Featured, stars/Health, detailed manifest and first-run instructions |
| `concepts/artifact-types.mdx` | **Batch 1 approved; milestone verification pending** | v0.1 kind summaries; website category explainer | Six individual Component pages; Template authoring; APDS shapes |
| `concepts/choose-a-component.mdx` | **Batch 1 approved; milestone verification pending** | Existing Tool/Skill/Knowledge/Memory/Profile/Loop concepts; M17B content seed | Independent Tool run examples and cross-language SDK tests in Component/Run groups |
| `concepts/composition.mdx` | **Batch 1 approved; milestone verification pending** | `agent.json/agents.mdx` | Manifest fields, direct/inherited bindings, Memory operations, MCP bindings, install/lock and multi-version edge cases |
| `concepts/lifecycle.mdx` | **Batch 1 approved; milestone verification pending** | `getting-started/introduction.mdx`; approved website management roles | Operational publishing, installing, CI and Run walkthroughs |
| `concepts/validity-and-readiness.mdx` | **Batch 1 approved; milestone verification pending** | Harness/Agent/APDS explanation; public execution-boundary copy | Harness setup/preflight details, Package Health evidence and full normative specification |

**Editorial identity:** Use the approved definition of an Agent Package from the public `/agent-package-management` page. Explain the same concept in more detail without inventing alternative definitions. Keep the maintainer handoff scenario as a **real selected source-backed example** when identifying actual declarations; clearly mark invented teaching variants as illustrative.

**Cross-language Tool contract:** Node and Python SDK consumers can invoke installed Tools authored for either runtime, through the CLI Tool execution bridge. Mention this briefly in Component choice, explain it in `components/tools`, and prove it with tested snippets in `run/node`, `run/python` and maintained examples. Required installed interpreters/CLI/runtime state are not optional.

**Baseline human/agent-readable parity:** This batch uses conventional MDX headings, prose, tables and source-backed examples without hidden JSX-only explanatory content. Any later diagrams, badges or advanced presentations must retain identical text meaning through the M17B compiled Markdown exporter.

## 58-source primary destination register

The **primary destination** below comes from the current committed M17B v0.2 migration manifest. Preserve any important source material better owned by another v0.2 page instead of forcing it under the primary destination.

| v0.1 source MDX | Primary v0.2 route | Status | Notes |
|---|---|---|---|
| `docs/v0.1/getting-started/introduction.mdx` | `concepts/agent-packages` | In progress (split) | Intro and AgentPM mental model moved to concepts; CLI install, discovery, Health and homepage curation still need owner-page migration. |
| `docs/v0.1/getting-started/quickstart.mdx` | `start/try-an-agent-package` | In progress (split) | Historical Quickstart consolidates into the canonical Try revision-002 guide; old Quickstart routes and fragments redirect to Try or their relevant Build/SDK destination. Independent Tool/SDK examples remain in run/node and run/python, illustrative pending that verification batch. Installation-depth reference remains pending. |
| `docs/v0.1/getting-started/build-an-agent.mdx` | `start/build-an-agent-package` | Builder verified; review pending | Released CLI 0.1.48: init, incremental Tool/Profile/Loop lint, final files, install, unchanged frozen replay, preflight and bounded headless handoff pass. No publication required. Text-exportable credentials include the retained historical component. |
| `docs/v0.1/getting-started/try-an-agent.mdx` | `start/try-an-agent-package` | Builder verified; review pending | Revision-002 supplies the single canonical first-run Try guide. Real pinned Run returned handed_off after two Harness model calls and one summarize-text Tool call; all 25 trace events, exact files, provenance and annotated report are captured. |
| `docs/v0.1/getting-started/start-from-a-template.mdx` | `start/from-a-template` | Builder verified; review pending | Exact cli-automation-worker@0.1.1 scaffold, lint, generated tests, Bash entrypoint and Daily Brief output verified from a fresh workspace using the corrected CLI; new prepares Python environments without a second install. No Harness Run. Bash-only credential presentation corrected. |
| `docs/v0.1/getting-started/sharing-agent-packages.mdx` | `workflows/share-an-agent-package` | Migrated (review needed) | Checkpoint B builder-verified; owner review pending. Real Devwork 0.1.11 production share controls supplied exact/latest snippets and PNG. Linked image, copyable Markdown, selected-version text, public eligibility and cache caveats verified; exact endpoint/SEO contracts remain Registry reference/maintainer work. |
| `docs/v0.1/getting-started/explore-the-registry.mdx` | `workflows/discover-packages` | Migrated (review needed) | Practical kind-aware evaluation and Devwork release case rewritten; ranking/facet/search parameter details deferred to reference/registry-discovery and UI/keyboard internals to site reference. |
| `docs/v0.1/agent.json/introduction.mdx` | `reference/manifest` | Batch 9 C builder-verified; owner review pending | Shared fields, standard/editor distinction, path and historical compatibility guidance; all-eight schema-backed kind explorer with complete Markdown and verified examples. |
| `docs/v0.1/agent.json/agents.mdx` | `concepts/composition` | In progress (split) | Introductory composition rewritten; field forms, MCP/Memory bindings, install modes and edge cases still need references. |
| `docs/v0.1/agent.json/tools.mdx` | `components/tools` | Migrated (review needed) | Tool contract, standalone CLI/SDK/Harness consumption, cross-language use and runtime/readiness boundaries rewritten. Advanced schema details retained by reference; Codex must audit field/edge-case coverage and verify callable examples. |
| `docs/v0.1/agent.json/skills.mdx` | `components/skills` | Migrated (review needed) | Skill instruction/resource/Tool inheritance semantics and SKILL.md versus README.md clarified. Detailed path/compatibility rules remain normative in APDS; verify source/examples and description consistency. |
| `docs/v0.1/agent.json/knowledge.mdx` | `components/knowledge` | Migrated (review needed; split) | Overview plus distinct context and vector guides; v0.1 corpus metadata/build topics distributed rather than copied wholesale. Check corpus fields, index/query and source/provenance facts against CLI. |
| `docs/v0.1/agent.json/memory.mdx` | `components/memory` | Migrated (review needed; split) | Record models, scopes, governance, runtime readiness and operations split into overview and lifecycle guide. Old no-runtime claim needs revalidation against active Harness MemoryRuntime; exhaustive schemas belong in Memory reference/APDS. |
| `docs/v0.1/agent.json/profiles.mdx` | `components/profiles` | Migrated (review needed) | Role/objectives/guidance, additive scope, enforcement boundary and standalone Profile example. Verify required fields, Profile-vs-Skill distinction and existing public definition. |
| `docs/v0.1/agent.json/loops.mdx` | `components/loops` | Migrated (review needed; split) | Overview plus complete branching Loop authoring guide; APDS phase/outcome/access/checkpoint limits retained by links. Real graph/JSON interactive treatment and fixture tests delegated to Codex. |
| `docs/v0.1/agent.json/templates.mdx` | `templates/author` | Batch 4 accepted; merged | Three-page split verified through actual source/consumer generation and Tool execution, both published Template pins, all dependency groups, 22 meaningful legacy fragment mappings and a full 37-section historical audit with named reference deferrals. Owner visual/editorial approval and full Claude review passed with no findings on 2026-12-16 (owner-reported); all CI passed, also owner-confirmed. |
| `docs/v0.1/agent.json/apds-reference.mdx` | `reference/apds` | Batch 9 C builder-verified; owner review pending | Normative links and precedence, evaluation levels, stored manifest versus archive, legacy/unsupported declarations, validated evidence and current-versus-historical composition boundaries. |
| `docs/v0.1/cli/export.mdx` | `reference/cli/export` | Not started | Primary route identified; substantive migration and technical verification pending. |
| `docs/v0.1/cli/harness.mdx` | `reference/cli/harness` | Not started | Primary route identified; substantive migration and technical verification pending. |
| `docs/v0.1/cli/init.mdx` | `reference/cli/init` | Not started | Primary route identified; substantive migration and technical verification pending. |
| `docs/v0.1/cli/install-cmd.mdx` | `reference/cli/install` | Not started | Primary route identified; substantive migration and technical verification pending. |
| `docs/v0.1/cli/install.mdx` | `reference/cli/install-cli` | Not started | Primary route identified; substantive migration and technical verification pending. |
| `docs/v0.1/cli/keys.mdx` | `reference/cli/keys` | Not started | Primary route identified; substantive migration and technical verification pending. |
| `docs/v0.1/cli/knowledge.mdx` | `reference/cli/knowledge` | Batch 9 A pilot draft; verification pending | Pilot source draft: nested build/inspect/query; defaults, arguments/options, read-only freshness, vector-input precedence and output fields. Exact file/hash/index fields and adapter wire payload/limits assigned to Knowledge formats and Harness protocols in C/B; preserve old examples via verified guide links; proof pending. |
| `docs/v0.1/cli/lint.mdx` | `reference/cli/lint` | Not started | Primary route identified; substantive migration and technical verification pending. |
| `docs/v0.1/cli/login.mdx` | `reference/cli/login` | Not started | Primary route identified; substantive migration and technical verification pending. |
| `docs/v0.1/cli/memory.mdx` | `reference/cli/memory` | Not started | Primary route identified; substantive migration and technical verification pending. |
| `docs/v0.1/cli/namespace.mdx` | `reference/cli/namespace` | Not started | Primary route identified; substantive migration and technical verification pending. |
| `docs/v0.1/cli/new.mdx` | `reference/cli/new` | Not started | Primary route identified; substantive migration and technical verification pending. |
| `docs/v0.1/cli/package.mdx` | `reference/cli/package` | Batch 9 A pilot draft; verification pending | Pilot expands earlier compiled snippet with actual public flags, preflight/hidden schema restrictions, descriptor fields and machine output. Saved-build fan-in, target restrictions and Python archive details assigned to Publish, CI, Python dependencies and Release integrity; actual help/parser/build receipts pending. |
| `docs/v0.1/cli/publish.mdx` | `reference/cli/publish` | Not started | Primary route identified; substantive migration and technical verification pending. |
| `docs/v0.1/cli/run.mdx` | `reference/cli/run` | Not started | Primary route identified; substantive migration and technical verification pending. |
| `docs/v0.1/cli/serve.mdx` | `reference/cli/serve` | Practical integration verified; Reference pending | Batch 6 C verifies real HTTP initialization/discovery/calls, exact Tool naming and a real Codex client in `run/mcp`. Exhaustive CLI/HTTP errors/options remain Reference-owned. |
| `docs/v0.1/cli/whoami.mdx` | `reference/cli/whoami` | Batch 9 A pilot draft; verification pending | Pilot source draft: exact option, resolution, identity, no-token success vs error, shared connection guidance. Actual help/parser/output/exit receipts pending; no auth-state claim. |
| `docs/v0.1/publish-a-tool/agent.json.mdx` | `components/tools/author` | Migrated (review needed) | New independent deterministic Python Tool authored and complete illustrative manifest; field syntax/runnable CLI gates pending Codex. Historical publish steps remain Workflow owner. |
| `docs/v0.1/publish-a-tool/init.mdx` | `components/tools/author` | Migrated (review needed) | Tool init and local implementation moved to authoring guide; preserve optional publish link, verify CLI behavior and source files. |
| `docs/v0.1/publish-a-tool/pubilsh.mdx` | `workflows/publish` | Migrated (review needed; split) | Replaced Tool-only first release with kind-neutral publishing, namespace/auth, dry-run versus package/publish, and selected-release checks; CI specifics, new version lifecycle and execution contract relocated to named pages/references. Preserve misspelled historical route/fragment redirects. |
| `docs/v0.1/publish-a-tool/signing.mdx` | `security/signing` | Batch 8 A builder-verified; owner review / Reference pending | Generation/list/public export, isolated authorized signing and revocation, strict positive/negative consumer verification checked. Complete statement/keyset/JCS/flag contracts remain Batch 9; see the A receipts. |
| `docs/v0.1/publish-a-tool/vulnerability-scanning.mdx` | `security/malware-scanning` | Batch 8 A builder-verified; owner review / Reference pending | Asynchronous scan progress/result/coverage and infected whole-release yank verified through isolated fixtures. No test scanner or vulnerability guarantee; exact codes and structural limits remain Reference. |
| `docs/v0.1/sdks/harness.mdx` | `reference/sdk/harness` | Batch 9 B builder verified; owner review pending | Node/Python SDK 0.1.18 client signatures, Session/Run/event/result/error lifecycle, registration/provider/hook/approval/cancellation/process helpers and public types are verified against published artifacts, deterministic fixtures and real local CLI hosts. Detailed wire contracts remain in Harness protocols; practical hosts remain in Run guides. |
| `docs/v0.1/sdks/node.mdx` | `reference/sdk/node` | Batch 9 B builder verified; owner review pending | Exact published 0.1.18 loader overloads/options/return types, all six Component loaders, Agent Package and Memory contract loading, environment/CLI/error boundaries and installed discovery are retained in the API reference. All authored executable examples and strict TypeScript declarations pass. Adapter guidance is omitted at the owner's explicit request and deferred to the future adapters stage; no adapter feature added. |
| `docs/v0.1/sdks/python.mdx` | `reference/sdk/python` | Batch 9 B builder verified; owner review pending | Exact published 0.1.18 synchronous loader signatures/options/returned dictionaries and public types, all six Component loaders, Agent Package and Memory contract loading, environment/CLI/error/timeout boundaries and language-specific discovery are retained. Authored examples execute and pass strict mypy. The reader-facing requirement is Python 3.11 or later, verified on 3.11; the package-metadata discrepancy remains in internal verification evidence. |
| `docs/v0.1/sdks/tool-discovery.mdx` | `reference/sdk/discovery` | Batch 9 B builder verified; owner review pending | Nearest workspace-marker rules, kind-specific function/env/project/home bases, relative overrides, directory layouts, exact/latest/range/prerelease differences, lock v2/v3/v4/root/package matching and nullable paths are verified in both SDKs. No remote lookup/download or implicit selector is claimed. |
| `docs/v0.1/examples/example-project.mdx` | `examples` | Batch 7 builder verified; owner/Claude passed, CI pending | Owner-approved A/B catalog preserves all eleven Template/app pairs, exact source/published pins, requirements and scoped evidence. Old Python Devwork/Node Research SDK smokes map to exact catalog cards and unchanged tested source. C records 19 substantive sections across both historical Examples pages; M17D contribution instructions and M17F final source retention remain distinct. |
| `docs/v0.1/examples/interoperability-flow.mdx` | `run/mcp` | Batch 6/7 practical paths verified; Reference pending | All historical steps have a recorded disposition: current deterministic Tool/Install/MCP guides and tested Skill-export source replace the unversioned capitalize teaching commands. Exact export flags/default paths/manifest behavior remain owned by `reference/cli/export` in Batch 9; M17F retains final all-source factual acceptance. |
| `docs/v0.1/security/mfa.mdx` | `security` | Batch 8 A retirement checked; owner review pending | Historical Coming Soon placeholder retired without a feature claim; original route/fragment resolves to overview. No MFA implementation inferred. |
| `docs/v0.1/security/namespaces.mdx` | `security/namespaces` | Batch 8 B builder-verified; owner review pending | Roles/signers, last-owner safeguards, owner-backed entitlements and public/private metadata/discovery/indexing checked. Private workflow stays canonical. Reserved-handle detail omitted from guide at owner request; exact constraints retained in Reference disposition. |
| `docs/v0.1/security/pats.mdx` | `security/pats` | Batch 8 B builder-verified; owner review pending | Actual profile create/reveal/copy/revoke UI; temporary-database PAT/device lifecycle; eight-kind publish scopes; CLI flag/env/cache precedence and device/stdin/no-write verified. Exact option contracts remain CLI Reference. |
| `docs/v0.1/security/package-health.mdx` | `reference/package-health-api` | Batch 8 A practical guide verified; exact API Reference pending | Dated exact public Devwork 0.1.11 observation and released-CLI strict success; actual isolated optional unsigned publication and strict rejection. All old API fields/reason codes/bounds retain their separate Reference owner. |
| `docs/v0.1/advanced/analytics-and-feedback.mdx` | `security/telemetry` | Batch 8 B builder-verified; owner review pending | All browser/Registry/CLI data boundaries and opt-out tested using collectors/mocks. Per-Run semantics, no SDK duplicate, DNT/GPC, feedback and privacy distinction retained. Exact event/state/endpoint contracts are captured in the B contract receipt and retained for Reference. |
| `docs/v0.1/advanced/ci-publishing.mdx` | `workflows/publish-from-ci` | Verified for Batch 5; owner, Claude and CI passed | Complete maintained four-runner YAML, saved build/descriptor transport, success fan-in, protected signing credentials and exact trusted consumer checked against source and local fixtures. Exact CLI/security contracts retain their named reference owners. |
| `docs/v0.1/advanced/environment-variables.mdx` | `reference/environment` | Not started | Primary route identified; substantive migration and technical verification pending. |
| `docs/v0.1/advanced/harness-config.mdx` | `reference/harness-config` | Batch 9 B builder verified; owner review pending | Complete version-1 schema property tables and nested variants cover runtime defaults/precedence, models/providers/scopes/limits, implementation descriptors/restarts, Hooks, Knowledge/Memory/MCP, approvals and tracing/UI. All schema sections are covered; released/candidate config positive and negative cases are executed. |
| `docs/v0.1/advanced/harness-protocols.mdx` | `reference/harness-protocols` | Batch 9 B builder verified; owner review pending | Harness machine and process-service envelopes, methods, role payloads/capabilities, semantic action variants, event/result/error/timeouts/concurrency/restart and cancellation are source-verified. Tool machine, local Knowledge query/embedding adapter and HTTP MCP messages/lifecycle retain their exact separate contracts. Fixture/native checks qualify parsed examples versus runtime proof; no streaming or unsupported protocol claimed. |
| `docs/v0.1/advanced/harness-providers.mdx` | `run/providers` | Practical integration verified; owner C approved | Batch 6 C verifies a complete deterministic process model, actual wire/callbacks, reference-provider mocked conformance and explicit runtime mappings. Exhaustive schemas/protocols remain later Reference work; deployment is tracked separately in D. |
| `docs/v0.1/advanced/mixed-runtimes-with-docker.mdx` | `run/deploy` | Verified; owner, Claude and native CI passed | Batch 6 D replaces the old outline with an edition-owned Dockerfile, exact SDK app, declarations/locks and build/run commands. Native host app/frozen replay pass; local amd64 emulation fails Registry TLS. The native Linux container CI job passed, owner-confirmed on 2026-12-18, closing deployment acceptance. Detailed install/runtime reference remains reserved. |
| `docs/v0.1/advanced/python-dependencies.mdx` | `reference/python-dependencies` | Not started | Primary route identified; substantive migration and technical verification pending. |
| `docs/v0.1/advanced/release-integrity.mdx` | `reference/release-integrity` | Scenario summarized; reference pending | Native/portable archives, immutable versions and fresh consumer verification summarized in Batch 5 CI guide. Canonical release document, digest/signature/trust, local receipts and advanced storage remain explicitly deferred to this unfinished reference. |

## Migration and verification follow-ups

- **Historical fragments:** `docs/v0.2/migrations/from-v0.1.json` initially maps many former `getting-started/introduction` and `agent.json/agents` anchors to now-rewritten concept headings or to advanced topics no longer hosted there. Codex must reconcile the redirects to real canonical headings after M17C edits, preserving meaningful old inbound anchors; do not create empty heading stubs just for compatibility.
- **CLI, SDK and package pins:** M17C's verification system must extract and resolve every copyable released package pin and validate associated prose, not swap names without checking the manifest. **No new real-service execution is claimed by this ledger.**
- **Diagrams and kind labels:** Use established AgentPM kind tones. Visuals are supplemental, with visible captions and complete text-equivalent content suitable for text-only consumption.
- **Current release status:** These are **draft content edits on a PR branch**, not an assertion that the staged edition has passed ingest, docs compilation, browser testing, Knowledge export/retrieval or Claude review. Implementer evidence and owner acceptance must be recorded before moving the status to Verified.

## PR history

- **Batch 1 — Docs Home + Core Concepts:** six concept drafts and one minimal Docs Home link adjustment; initial 58-source ledger; source-based cross-language explanation. PR number and acceptance/verification results to be added after review.


## Batch 1 integration checkpoint — 2026-12-13

Registry PR #150 (`86783baf5cc339f277375fb570a9593625fe8c01`) and CLI PR #141
(`eb3c2e1ff56fb1bb9e1cb16a850273f9db411763`) were checked out together on local
`integration/m17c-batch1` branches. The website retains its established shared
shell and adds shared kind badges/readable semantic diagrams and contained tables.
The source edition revision is `m17c-batch1-001`; all six concepts are authored,
with 75 other pages still explicitly unfinished. No public promotion occurred.

The real compiler validates all 86 routes, all 58 migration routes and the 38
Introduction/Agent aliases (36 changed targets, two retained). Exact published
Devwork0.1.11 and its four named Tool/Skill/Knowledge/Loop references were checked
read-only. The illustrative Tool/Skill excerpt matches its authored declarations.
Diagram element labels are now included in text exports, not only the visual UI.
The owner requested shared Trending-card badges instead of colored kind text and
removal of the supplied-text/GitHub sentence; both changes are integrated.

Builder verification: 1,201 web tests, 1,106 API tests (236 environment-gated
skips), 51 real PostgreSQL docs tests, typecheck/lint/build and 168 isolated
cross-browser/viewport/JS page visits pass. After the final sentence-only edit,
compilation and all 36 docs component tests were repeated successfully. The
browser audit substitutes the Next/Clerk boundary; real-device assistive-technology
and final visual/editorial acceptance are not inferred. Headless WebKit table
focus/wheel scrolling is verified; native ArrowRight also fails in its minimal
control and remains a manual Safari check rather than a custom behavior change.

Detailed evidence and the seven-page generated Markdown diff are in the paired
CLI spec's `m17c-batch1-verification.md` and `assets/m17c-batch1/`. Owner
visual and editorial review are now approved, and the owner confirms Batch 1
review passed with no findings on 2026-12-13. Final M17C technical acceptance
remains open. Do not
mark the two partial historical-source splits or the entire milestone Verified.


**Owner visual acceptance (2026-12-13):** The owner approves the visual presentation
of Batch 1 after the shared kind badges, table spacing, nested composition
diagrams and copy refinements. This is not separate editorial or final milestone
technical/CI acceptance; historical-source splits remain partially migrated.


**Batch 1 review/editorial acceptance (2026-12-13):** The owner confirms the review
is complete with no findings and the editorial pass is approved. Visual acceptance
was already recorded. CI is not yet confirmed. The six concept articles are
approved for this batch; the two historical-source splits and remaining milestone
coverage are still incomplete. No public promotion or PR merge is implied.


**Batch 1 CI and merge closeout (2026-12-13):** The owner confirms all CI passed
and Registry #150 / CLI #141 were merged into `feature/category-hardening`. Local
feature checkouts were synchronized to the observed merge commits. Batch 1 is
complete; no new CI run details are inferred. The two partial historical-source
splits and remaining M17C coverage remain open. No public edition was promoted
by this closeout, and Batch 2 has not started.

## Batch 2 — Start Here (editorial PR draft)

**Source branch:** `docs/m17c-batch2-start-here` based on `feature/category-hardening`. **Status:** editorially authored, integration/test evidence pending. Do not promote the public docs edition from this branch.

| Canonical v0.2 page | Editorial source | Status and implementation boundary |
|---|---|---|
| `start/try-an-agent-package` | Immutable `try-maintainer-handoff@revision-002` JSON | Single canonical self-contained first-run guide, including CLI install, required and optional steps, model credentials/costs, preflight, expected outcome and Try → Understand links. The separate Quickstart page is retired; compile complete IR/Markdown and preserve historical Quickstart redirects. |
| `start/understand-your-first-run.mdx` | Written MDX and **pending real headless trace fixture** | Explanatory article complete except a deliberately unclaimed real JSONL fixture, report, annotated excerpts and durable links. Codex captures real evidence and updates the article before acceptance. |
| `start/build-an-agent-package.mdx` | Incremental author-owned MDX | Full manifest, context, README, Harness config, both credential shells and runnable guide. CLI/APDS validity and clean local execution remain to be proven. No JSX-only credential instruction. |
| `start/from-a-template` | `template-daily-brief@revision-002` | Complete Template recipe for the published shell-first worker, with CLI setup and independent Tool workflow. Needs real clean-project test and exact release inspection. |

**Single-guide source rule:** the edition-pinned Try recipe revision and release are the sole canonical first-run source. Do not restore `recipe-summary` or duplicated commands. Preserve all essential steps, optional instructions, warnings and costs in the edition-owned compiled text export. The live homepage editorial pointers `config/first-run-agent.json` and `config/first-run-template.json` are independent and must not be changed implicitly by switching staged v0.2 edition references. History of revision-001 stays immutable.

**Trace fixture gate:** generate one real, bounded headless Run of selected `@zack/devwork-copilot@0.1.11`, using its exact Try revision-002 prompt. Capture full sanitized `events.jsonl`, actual `report.json`, exact input, committed source/CLI/model/provider revisions, trace level, event count, terminal output and status. Record an event-by-event human explanation covering Run start, actual observed phases, calls/actions (or their absence), phase result and terminal status. Prevent leakage of keys, tokens, personal/repository secrets and privileged metadata; don't fabricate or edit event semantics. If the first recorded Run is not useful for teaching, rerun with the same documented intent and choose a verified success, preserving that provenance.

**Human/agent parity gate:** the Markdown exports must include complete setup, commands, file contents, semantic code roles, prereqs, optional steps, outcomes and **trace file link + explanation**. The full trace should be optional for a human reader, not missing from the agent-consumable corpus. Explain the first use before technical terms, because Start Here appears before Core Concepts in the left navigation.

**Historical migration:** preserve all 58 tracked source rows. Batch 2 relocates earlier Quickstart Tool/SDK details to Run & Integrate rather than dropping them. The old Build/Quickstart anchors remap to the authored incremental guide; Try/Template recipe heading anchors stay stable. Verify with the actual M17B compiler and redirect tests.

**Original editorial draft:** no execution or review was asserted at authoring time. The builder checkpoint below records subsequent execution; independent and owner acceptance remain separate gates.


## Batch 2 builder checkpoint — 2026-12-14

CLI PR #142 (`038e6c5e88c56fe69b90b4f59e113db1a27997e9`) and Registry PR #151
(`e3b8e1f9db07ab9bda5e9c07c89f628181f6035e`) are checked out on
`docs/m17c-batch2-start-here`, tracking the actual same-name remote branches.
The saved Batch 1 closeout was preserved when resolving the ledger append overlap.

All five Start Here pages compile within the 86-page staged edition; 73 other
pages remain unfinished. Try is the sole pinned first-run guide with complete
commands/files/cost/checks; historical Quickstart destinations now redirect to Try.
Owner-directed prerequisite reductions and the preflight explanatory note remain recipe-owned.
Shell variants are explicit; the shell-first Template does not advertise native
PowerShell execution. Revision-001 source/generated bytes and live selection files
remain unchanged.

Initial released CLI 0.1.48 execution verified the supplied-text Try and incremental Build flows. That recording exposed the hardcoded agent identity in the shared Run-report builder. The owner authorized correcting it and shipping the CLI fix in Release Band 6. The report now uses the selected identity from the existing runtime snapshot; headless persisted JSON, repeated machine Runs, TUI controller reports and lower-level missing identity are covered by regression checks.

The current Try fixture uses that explicitly identified local CLI build, the exact revised natural prompt “Summarize this handoff for the next maintainer”, and the same pinned release. The first revised-prompt attempt completed handed_off in 8,200 ms with 6,915 reported Harness tokens, two Harness model calls and one completed summarize-text Tool call. The 25-event recording is complete; original recordings remain in CLI verification evidence. The selected identity is now correctly reported as @zack/devwork-copilot0.1.11. The corrected local build is not described as an already released binary.

Build uses the same natural prompt framing. Its first revised-prompt Run rejected a Tool call missing the required text argument; a same-prompt retry completed handed_off in 2,340 ms with one model call and no Tool calls. Both outcomes are retained honestly. A particular Tool decision or paragraph is not guaranteed. Template scaffolding, explicit installation, lint, generated tests, Bash entrypoint and Daily Brief output passed from a fresh project. The initial missing managed environment was repaired with agentpm install --refresh, and the final clean-project guide succeeded with its explicit install step. No repository operation or publication was performed. Installations may have used cached Registry credentials and are not claimed as anonymous fresh-identity tests. Actual monetary cost was not reported, and model-backed Tool usage is additional to Harness token counts.

The complete sanitized Try trace/report/prompt/config/context/executed recipe and
provenance are edition-owned `_fixtures/maintainer-handoff` sources. Semantic
artifact blocks retain exact bytes/digests, offer native downloads behind the same
preview gate, and export full fenced text plus standalone files for Knowledge
consumption. No public static asset route bypasses staging. The exact executed recipe snapshot and reviewed recipe digests match for the current fixture, and all file contents are compared with final compiler output. Trace redaction masks recognized content fields; it is not blanket string anonymization. The report retains structured answer fields, and local paths are sanitized separately. The obsolete identity-warning paragraph was removed after capturing the corrected Run.

Consumer context is optional in Harness: an absent file warns and execution continues without injection. This guide deliberately includes it, clearly labeled “Save as maintainer-context.md”; the file grants no capability authorization. Shared prerequisites and the Knowledge preflight explanation are consistent on Quickstart and Try. Metadata begins collapsed. All MDX, recipe and fixture code boxes share copy/scroll controls and syntax highlighting, with full uncolored SSR/no-JS text. Local v1 starter overrides were migrated to ignored compiled local recipes, preserving their selections and leaving production selectors untouched.

The 58-source ledger and all 703 historical fragment destinations are validated.
Independent Node/Python Tool examples from old Quickstart are retained in their
Run destinations, explicitly illustrative pending that later verification batch;
no stale support-agent pin is advertised. The website audit records 32 incoming
Docs links, keeping published/latest and concrete v0.1 semantics. Shared handoffs
now preserve queries and dt/doc-article/top fragments. Homepage snippets are read
by authored step, command role and shell instead of revision-specific snippet IDs.

Detailed evidence, tests, limitations and local review URLs are in the paired CLI
spec's `m17c-batch2-verification.md` and `assets/m17c-batch2/`. Builder browser
coverage is an isolated real-component SSR/hydration fixture, not a Clerk login
or native Windows/real-device/screen-reader certification. Owner confirmed the
actual authorized local preview works after signing in. Batch 2 owner visual and
editorial approval, independent review, hosted CI and remote merge are still open.
Public latest remains v0.1; no edition promotion or full M17C closeout occurred.


### Owner acceptance and Template creation correction — 2026-12-14

The owner approves Batch 2 visual/editorial content except the Template setup issue, and authorizes its correction. The earlier explicit-install workaround above is superseded: `agentpm new` now uses the same consumer-aware Python selection, runtime validation and managed environment provisioning as `install`, before dependency-session finalization. Local/published Template tests cover direct and Agent-transitive Tools, real locked-wheel execution without a second install, bad hashes, missing metadata, selected-interpreter failure and generated-project cleanup. No-dependency scaffolds require neither Python nor uv. A fresh `@zack/cli-automation-worker@0.1.1` walkthrough passed new, lint, generated tests, the declared Bash workflow and output inspection with the Python environment already present immediately after new. The shared recipe/export no longer instructs a redundant install. This uses the local corrected CLI build; Release Band 6 must ship both CLI fixes and update guide minimum-version references to the actual released version before publication. Independent review and hosted CI remain open; v0.2 is still staged.

### Owner-requested observed-trace enhancement — 2026-12-14

The observed-path table remains ordinary authored MDX. It now sits with the full
event trace and is progressively enhanced into a keyboard-accessible linked
reader. Selecting a recorded sequence reveals its exact event records under the
row and highlights the matching physical file lines. Sequence 20–21 maps to
lines 17–18; sequence 30 maps to line 25. Links keep focus, announce selection,
and scroll only the code pane. Both JSONL views remain single-line per event
with horizontal scrolling. Native links and the entire trace remain usable
without JavaScript; complete Markdown, fixture bytes and download hashes are
unchanged. The web renderer rejects stale sequence/event-name annotations.
`provenance.json` remains available under the clearer optional “How this example
was recorded” explanation. The earlier owner visual/editorial approval predates
this requested enhancement; no additional visual or assistive-technology
acceptance is inferred. Independent review and hosted CI remain pending.

### Batch 2 final owner and review acceptance — 2026-12-14

The owner approves the final experience, including the linked trace reader, and
reports Claude review passed with no findings. This supersedes the earlier
Template/viewer acceptance exceptions and pending-review notes. Specific manual
assistive-technology procedures are not inferred from the general approval.
Hosted CI is still awaiting confirmation. Public latest remains v0.1, v0.2 stays
staged, and remaining M17C batches and later publication gates remain open. No
remote merge or CI run/SHA was independently inspected.

### Canonical first-run consolidation — 2026-12-15

Owner direction: retire the separate v0.2 `start/quickstart` canonical page. Keep `start/try-an-agent-package` as the single short-enough, self-contained entry point and preserve the full immutable revision-002 recipe and observed Run fixtures. Docs Home's three primary journeys remain Try, Build and Template; the Try learning sequence proceeds directly to Understand. Both `getting-started/quickstart` and `start/quickstart` legacy destinations (with their topic-specific anchors) must redirect to the appropriate Try, Build or SDK headings. Concrete v0.1 pages, independent homepage selection, runtime fixes, actual trace data and Template workflow are unchanged. Earlier Batch 2 verification descriptions of a compact Quickstart refer to the reviewed pre-consolidation snapshot; Codex must revalidate the new staged manifest, migration aliases, incoming website links, navigation and text parity before CI/merge.

## Batch 3 — Components (editorial proposal; 2026-12-15)

**Branch:** `docs/m17c-batch3-components`. The eleven v0.2 Component destinations are authored, but **integration, independent review, owner approval and CI are not claimed**. The M17B page IDs, slugs, group navigation and `type: "component"` / `type: "guide"` boundaries already exist; do not invent a second tree. Staged v0.2 is not published.

| Checkpoint | Pages | Editorial emphasis | Codex / owner gate |
|---|---|---|---|
| A — Tools, Skills, Profiles | `components/tools`, `components/tools/author`, `components/skills`, `components/profiles` | Operational Tool contract, cross-language invocation, Skill entrypoint/README distinction, inherited Tool scope, Profile behavioral intent | Verify CLI/SDK/authored manifests, compare site definitions; real Tool authoring execution and owner review |
| B — Knowledge, Memory | `components/knowledge`, `components/knowledge/context`, `components/knowledge/vector`, `components/memory`, `components/memory/lifecycle` | Corpus-preparation boundary, source/provenance, intuitive document/collection/sequence comparison, Memory runtime and trigger truth | Complete context/vector fixtures, Memory capability evidence, accessible diagrams and owner review |
| C — Loops and whole-section integration | `components/loops`, `components/loops/author` | Graph/outcome/access/Runner semantics, simple and branching examples | Validator test, preferred graph↔JSON explorer with single authored source, navigation/legacy/text-export checks and full-section owner review |

### Editorial ownership and verification boundaries

- **No second Choose-the-right-Component:** the chooser owns selection and detailed cross-kind comparison; individual Component pages briefly define the kind then teach its specific declarations, independent use where supported and composition/runtime boundaries. Audit conceptual duplication, not just identical sentences.
- **Definitions:** compare the accepted v0.2 concepts with public site and Registry wording before approval. Reuse an existing correct definition. If inconsistent or wrong, record exact sources, discrepancy and proposed fix in CLI `tasks.md`, not an unapproved competing definition.
- **Tools:** cross-language Node↔Python execution is real via SDK-to-CLI invocation but depends on installed runtime/dependencies. Do not claim code translation or automatic ready-to-run status. The Tool authoring page intentionally uses a local deterministic program; its namespace-based `agentpm run` command is marked publication-dependent, not a published package.
- **Skills:** Harness resources are the declared entrypoint (normally `SKILL.md`) and references, rather than an implicit README manual. A README can be included if explicitly declared as a resource; do not assert that Harness can never read it or that all Skill instructions are eagerly injected. Skill scripts alone do not authorize execution. Inherited Tools remain subject to scope and Loop restrictions.
- **Knowledge:** `agentpm knowledge build` validates and prepares the packaged corpus but does not crawl/chunk/embed it. The `agentpm-examples/knowledge-packages/agentpm-docs` scripts are a concrete **separate author pipeline**, currently based on old v0.1 content; M17E must rebuild the final v0.2 Knowledge independently. Preserve compatibility and provenance limits.
- **Memory:** replace inaccurate older statements denying runtime integration with code-verified conditional support. Blueprint != storage; operation authority != direct Agent space authority. Favor a realistic research-assistant document/collection/sequence visualization and semantic text equivalence over abstract icons.
- **Loops:** a single declaration should own visual graph nodes/edges, JSON highlighting, transition table and Markdown text export where the existing M17B primitives permit. Use accessible keyboard/no-JS fallbacks. Static diagram + complete textual map is preferable to an unmaintainable visualization framework. The teaching Loop is not the recorded maintainer Run.
- **Preserve substantive v0.1 content:** these eight primary predecessors are updated in the 58-row register; each also has secondary material that belongs in future references, Runtime & Integrate or Publish workflows. Codex must produce a retained/relocated/deferred/obsolete content gap inventory rather than assuming the shorter pages preserve every old technical field. The other 50 rows are unchanged.
- **Full parity:** verify v0.2 compile and no scaffolds among these eleven; source-backed exact pins, complete manifests/commands, headings, search, mobile, SSR/no-JS and Markdown/agent-readable exports; legacy route and fragment targets remain meaningful. No immutable v0.1 changes, runtime semantics changes, published package edits or public v0.2 promotion implied.

### Batch 3 Checkpoint A builder integration — 2026-12-16

Tools, Author a Tool, Skills and Instruction Profiles are locally verified and
received owner visual/editorial approval on 2026-12-16. Knowledge/Memory/Loop
remain editorial drafts. The eight-predecessor section matrix distinguishes five
A-assessed sources from three B/C sources that have not been assessed.

Corrections include a real deterministic Tool walkthrough, the current CLI's
input/output schema checks, exact Node/Python runtime vocabulary, required
Profile core, safe Skill paths, declared-resource versus README handling and
scoped inherited capabilities. Released CLI 0.1.48 installed test-only packages
for real Node→Python and Python→Node SDK calls; no package was published.

The Tool invocation figure uses source-owned semantic diagram data, with full
Markdown/no-JS text. Advanced Tool JSON Schema examples are retained in
`reference/tool-execution`; environment precedence is retained in
`reference/environment`. Those references remain unfinished for their later
complete review. Deferred SDK, advanced Profile/common-field and detailed
Registry/Health material is explicitly recorded, not silently counted as migrated.

All old fragment targets resolve again after 117 editorial heading changes.
B/C mappings are only provisional preview repairs pending their substantive
checkpoint reviews. Concrete v0.1, Batch 1 concepts, Batch 2 guides/recipes and
recordings remain unchanged; latest is v0.1 and v0.2 is staged.

Verification and remaining gates are recorded in the companion CLI
`specs/2026-10-09-category-hardening/m17c-batch3-a-verification.md` and
`assets/m17c-batch3-a/`. Do not mark the eight source rows complete or start B
from this builder note alone.

Owner-review correction: Skill `tools` is optional, not required when empty.
Both omission and `[]` pass APDS and released CLI strict lint; the scaffold
omits it. The staged page and retention notes now reflect this, preserving
concrete v0.1 historical bytes.


### Checkpoint B builder integration — 2026-12-16

A is owner-approved. B’s five implemented pages received owner visual/editorial approval on 2026-12-16. C was subsequently authorized on 2026-12-16; see its builder integration below. Released CLI 0.1.48 executed the complete Context, synthetic Vector and three-model Memory examples, lifecycle declaration, builds/inspection/dry-runs and negative cases. No publication or paid model/embedding call occurred. The optional larger agentpm-docs preparation pipeline was source-inspected only; M17E still owns its separate v0.2 freeze/publication.

The source-owned preparation diagram replaces ASCII, and the Memory comparison displays actual illustrative content with a complete table and Markdown/no-JS equivalent. Ten kind-specific APDS links resolve against frozen rendered semantics. APDS optional indexes are distinguished from the local builder's generated index. Context metadata is explicitly build-derived; Memory contract generation remains separate from live records.

Real Harness tests cover SQLite persistence/models/retention, operation events and output/source transactions, global/phase/operation-only authority, trigger rearming/durable baselines and process/host capabilities. Historical v0.1 no-runtime claims are obsolete for the current reference Harness; immutable v0.1 content is unchanged. Exhaustive fields, adapter protocol, SDK walkthroughs and detailed Registry Health interactions remain later reference ownership, recorded section-by-section rather than inferred from redirects. B legacy destinations now point to their actual Context/Vector/Memory/lifecycle sections. C mappings remain provisional.

Evidence: CLI spec `m17c-batch3-b-verification.md` and `assets/m17c-batch3-b/`. B owner visual/editorial acceptance was received on 2026-12-16. C was subsequently authorized on 2026-12-16. Claude and hosted CI remain deferred to completion of all three checkpoints by owner direction.


### Checkpoint C builder integration — 2026-12-16

C is implemented and locally verified, with owner visual/editorial approval received on 2026-12-16. All three checkpoints are owner-approved. Full Batch 3 Claude review passed with no findings, and all hosted CI passed (owner-reported 2026-12-16). Batch 3 acceptance is complete. The owner confirmed both PRs merged on 2026-12-16; CLI/Registry local checkouts were returned to the updated `feature/category-hardening` branches, preserving uncommitted acceptance records. Web was already current on that branch. All eleven Component destinations are authored and verified in scope; the other 62 scaffolds and later reference work remain open. CLI spec `m17c-batch3-c-verification.md` and `assets/m17c-batch3-c/` contain source hashes, full-section retention/link evidence and actual receipts.

One complete manifest in `components/loops/author.mdx` supplies both Loop visuals. Raw MDX contains readable transitions, and the authoring guide contains the full declaration. Compiler gates hold the manifest digest, APDS conformance, transition table and inline JSON together. No-JS anchors target the complete JSON; keyboard phase/outcome selection highlights exact declarations, preserves focus and announces the selection. Output is a short summary; `$handoff` retains the distinct control-transfer meaning.

Twenty released CLI 0.1.48 checks validate scaffolding, strict lint, local archive and graph/policy positive/negative variants. Existing real engine tests hold steps, checkpoints, retry counts and terminals without fabricating a provider Run. The final audit accounts for 115 historical sections, 55 internal docs links, 18 exact rendered APDS links and all 715 legacy fragments. Detailed SDK/common-field/Health work has named later owners; historical experiments are archived rather than relabeled as new evidence. All nine A/B approved page hashes, Batch 1 concepts, Batch 2 guides/recipes/recordings and immutable v0.1 remain unchanged.

## Batch 4 — Templates (editorial proposal; 2026-12-16)

**Source branch:** `docs/m17c-batch4-templates`, based on `feature/category-hardening`. This three-page editorial draft is **not** a claim of passing compilation, real Template generation, owner acceptance or CI. Public latest remains v0.1; current v0.2 is staged.

| Canonical v0.2 page | Page type | Unique reader need | Source/evidence boundary |
|---|---|---|---|
| `templates/use` | guide | Understand why a Template helps, what `agentpm new` does, how to inspect a Template and how a generated project differs from its source | Real CLI Automation Worker and Harness Minimal Agent examples; no duplicate Batch 2 command walkthrough |
| `templates/workspace` | reference | Understand generated `agent.json`, `agentpm.workspace.json`, `agent.lock`, `.agentpm/template.json`, app files and consumer ownership | Optional real support-assistant multi-Agent workspace topology, with no invented inter-Agent orchestration |
| `templates/author` | guide | Create one source Template, declare non-secret variables, dependencies and suggested entrypoints, then validate a separate generated consumer | New proposed model-free Tool-based `review-notes-starter`; executable claims **pending Codex** |

### Editorial boundaries

- **First-time reader test:** assume no prior AgentPM vocabulary. Define Template before showing manifest fields, introduce Template *source* vs generated *consumer project*, and explain that some generated projects use standalone Tools without a Harness Agent Run.
- **No duplicated Start from a Template:** Batch 2 `start/from-a-template` remains the canonical version-pinned end-to-end `cli-automation-worker@0.1.1` example. This batch owns general selection/why, file anatomy and Template *authoring*. Link instead of copying its commands/expected output.
- **Source-owned visual with human/agent parity:** `templates/use.blocks.json` carries the full Template→`agentpm new`→owned-workspace explanation. Codex may create a polished, reusable diagram using the M17B shared renderer; MDX semantic block text, nodes and relationships must remain complete in compiled Markdown/search/no-JS. Do not replace the explanation with an image-only figure.
- **Two real contrasting starters:** `@zack/cli-automation-worker@0.1.1` declares standalone Tool usage, while `@zack/harness-minimal-agent@0.1.2` declares an Agent Package + Harness. This is purpose/usage comparison, not a second onboarding tutorial. Validate exact published releases and all prerequisite/cost language.
- **Generated ownership:** `agentpm new` renders scaffold files, resolves/installs AgentPM dependencies, prepares supported runtime environments and writes a synthesized root `agent.json`, workspace topology, lock and Template origin. It does **not** execute suggested Template entrypoints. A generated root Agent manifest is not proof of Harness readiness.
- **Authoring separation:** source Template `agent.json` differs from generated `agent.json`; root package README describes reusable Template while `template/README.md` becomes consumer-facing README. No root `agent.json` should be placed in `template.files_root`. Generation variables are non-secret and entrypoints are only suggestions. Local validation precedes optional publication.
- **Optional multi-Agent:** `templates/workspace` cites the maintained `agent-app-support-assistant-workspace/agentpm.workspace.json` with two local manifests and one separately published Agent root. Do not infer inter-Agent invocation, automatic collaboration or a new Agent `agents[]` field.
- **Migration:** all 58 source rows remain. The primary Template predecessor `docs/v0.1/agent.json/templates.mdx` is split across these three destinations. Preserve substantive fields and link former heading anchors to meaningful current sections; the CLI `new` and initial Template guide sources retain their separately owned future migrations.
- **Acceptance:** compare existing v0.2/public definitions and the v0.1 Template page, test exact APDS/CLI and generated workspaces, audit links/navigation/redirects, compile actual staged v0.2 and check SSR/Markdown/search/browser parity. Record real test receipts in companion CLI evidence. Do not mutate immutable published Templates or release artifacts.


### Batch 4 builder integration — 2026-12-16

All three Template pages compile and render through the existing M17B pipeline.
The source-owned diagram uses three steps, distinct titles/descriptions and shared
rows that keep descriptions aligned even with a wrapped title. Raw prose/semantic
data, compiled Markdown, search, SSR and no-JS preserve the explanation.

The complete model-free review-notes-starter was strict-linted, generated and run
against document-convert 0.1.1. Both README roles, rendered project_name, root
manifest, workspace/lock/origin files, Tool output, non-execution of suggestions,
variable precedence, ownership and failure cleanup have actual receipts. Both
published starter releases, source-rendered files and original archive hashes
were checked. Harness Minimal's missing-key/Knowledge preflight is an expected
readiness failure, not a claimed Agent Run. The optional Support Assistant
workspace JSON and three local manifests match maintained files.

Evidence lives in CLI `m17c-batch4-verification.md` and `assets/m17c-batch4/`.
All 37 historical sections have dispositions, with detailed CLI/manifest/legacy
reference work explicitly left to later batches. Approved earlier content and
immutable v0.1 remain unchanged. Builder verification is complete; owner
visual/editorial acceptance passed on 2026-12-16. Full independent Claude review
passed with no findings (owner-reported 2026-12-16); all hosted CI also passed,
as confirmed by the owner. Batch 4 acceptance is complete. The owner confirmed CLI PR #144 and Registry
PR #153 merged; CLI, Registry and web local checkouts are on
`feature/category-hardening` and synchronized with origin. Public latest remains v0.1 and staged v0.2
has not been promoted.

## Batch 5 — Package Workflows (editorial proposal; 2026-12-17)

**Branch:** `docs/m17c-batch5-workflows` in Registry and CLI, based on `feature/category-hardening`. This is **seven authored editorial drafts**, not completed executable verification. All M17C integration, owner reviews, independent review and CI checkboxes begin unchecked. Public `latest` remains v0.1 and v0.2 is staged.

| Checkpoint | Pages | Teaching responsibility | Main evidence gate |
|---|---|---|---|
| A — Discover and Install | `workflows/discover-packages`; `workflows/install-and-update` | Pick kinds, inspect exact releases and evidence; install direct vs authored graph, exact/range/frozen, `agent.lock` vs `.agentpm` | Real Registry selected-release checks, exact published package install, lock/frozen replay, directory/cache/runtime state |
| B — Publish and Maintain | `workflows/publish`; `workflows/publish-new-version`; `workflows/share-an-agent-package` | One kind-neutral first publication story, successor immutable versions, real Card/latest-versus-exact | APDS/CLI/dry-run, suitable authorized/test Registry publication evidence, version/yank rule checks, exact share Markdown/image sourced from Registry |
| C — CI and Private Access | `workflows/publish-from-ci`; `workflows/private-packages` | Authenticated protected CI build→fan-in→publish once, and paid private namespaces with eligible 14-day personal trial | Maintained CI workflow provenance/CLI flags, backend entitlement/auth tests, namespace visibility/permission evidence |

### Editorial ownership and boundaries

- **Newcomer-first:** explain Registry, namespace, artifact kinds, version constraints, lockfiles, local installed state, and the difference between authenticated publishing versus anonymous public installation. Do not assume the reader already knows AgentPM.
- **No duplicate task guides:** Batch 1 `concepts/lifecycle` owns the overview; Batch 2 Build/Try owns local construction and execution; Batch 3 Component guides own kind authoring; Batch 4 Template pages own `agentpm new`. The seven Workflow guides own real tasks and links, not exhaustive flag tables.
- **Discovery respects eight kinds:** the Devwork Agent Package is one source-backed example, but a concise eight-kind checklist ensures users evaluate Tool interfaces, Skill resources, Knowledge retrieval, Memory/Profiles/Loops and Template output differently. Defer exact ranking, facet machinery, browser focus and SEO internals to later Registry reference/maintainer guidance.
- **Install state distinction:** `agent.json` is authored intent; `agent.lock` is the logical resolved graph; project `.agentpm/<kind>/<namespace>/<name>/<version>/` contains installed artifacts. `.agentpm/cache` is archive cache, `.agentpm/runtimes/python` contains per-Tool environments when applicable; some resolver/package caches are user-level and target/platform state is local. Confirm against current CLI before accepting visuals. Generated multi-root workspace changes have special installation rules. Private access is linked but its complete flow belongs in `workflows/private-packages`.
- **Two semantic diagrams:** `workflows/install-and-update.blocks.json` explains declaration→resolution→lock→installed local state and frozen replay; `workflows/publish.blocks.json` contrasts lint/package/dry-run/publish/saved builds. Codex should render them via shared primitives without losing full MDX/compiled Markdown/no-JS meaning. No new diagram framework.
- **One publisher guide:** `workflows/publish` owns first kind-neutral publication. `agentpm package` is differentiated briefly and linked to CI, not taught as a separate first-run track. Local prepare/strict lint and dry-run are not proof of Registry publication or Runner readiness. Do not upload editorial teaching examples to production.
- **Versioning:** `workflows/publish-new-version` owns semantic version choice, dependency review, new immutable release and prior consumers' exact/range/frozen behavior. Confirm yank and prerelease policies from current implementation. Security/release-integrity references remain authoritative for cryptographic and target details.
- **Sharing:** retrieve the **real**, public, exact-version `@zack/devwork-copilot@0.1.11` Markdown share snippet from Registry including actual Card URL and destination. Its renderer/text export must show and explain the image; do not fabricate package UUID or URLs. Older cache and withdrawn public images are bounded caveats; Component/Template previews are separate.
- **CI:** maintainers' GitHub Actions source is the executable example; the Workflow page teaches native vs portable builds, bundle descriptors, fan-in, protected single publish and fresh-consumer checks. Detailed flags and cryptography go to later Reference/Security; do not imply keyless OIDC.
- **Private:** explicitly state public is free; private personal namespaces need Pro/Team or eligible 14-day trial/other entitlement, private org Team/qualifying grant. Trial eligibility is for first **personal** private namespace, not every org. Namespace visibility is immutable and package visibility inherited. Authenticated identity alone doesn't grant access; lockfile doesn't grant access. Exact billing/roles and token rules belong in Security.
- **Migration integrity:** all 58 predecessor rows remain; four primary workflow predecessors now marked pending review (Explore, Share, misspelled `publish-a-tool/pubilsh`, CI). `cli/install-cmd`, `cli/publish`, `cli/package`, `security/namespaces`, `security/package-health`, `advanced/release-integrity` retain their separate *primary* reference/security destinations while their scenario content is migrated or deferred to these workflow pages. Codex must prepare complete section-by-section dispositions, matching historical fragment redirects and relevant external/backlinks.
- **No silent milestone completion:** exact package pins, full executable commands, current released CLI version, Rust/Registry/website tests, text/SSR/agent-readable parity, responsive/browser accessibility, actual owner checkpoint approvals, independent Claude review and hosted CI remain gates. No immutable v0.1 mutation, production release, paid private trial activation or public v0.2 promotion implied.


### Batch 5 Checkpoint A builder integration — 2026-12-17

`workflows/discover-packages` and `workflows/install-and-update` are builder-verified;
owner visual/editorial approval is pending before Checkpoint B. CLI evidence is
recorded in `m17c-batch5-a-verification.md` and `assets/m17c-batch5-a/`.
The exact public Devwork 0.1.11 manifest, README and Health response were read
anonymously; released CLI 0.1.48 installed its eight-package graph and a separate
authored consumer. Frozen/range/update/repair checks passed. Direct frozen
installation requires repeating the spec when no local manifest exists.

Thirty historical Discover/install sections have source/body hashes and explicit
scenario-versus-reference dispositions. Exact search/facet/ranking, comprehensive
keyboard/scroll behavior, every CLI flag, lock compatibility, signing and target
edge cases remain named Registry discovery, CLI install or Security/maintainer
reference work. These references are still scaffolds; working redirects do not
claim their prose is migrated. All 715 legacy fragment targets are valid.

The incoming drafts needed minimal full-edition compilation repairs: a diagram
node contained unescaped HTML-like path placeholders; 27 legacy headings targeted
replaced scaffolds; two release-integrity links used the wrong section; and the CI
page referenced an unregistered block with no sidecar. The install diagram uses
three readable steps, fragment targets point to current sections, reference links
use their registered route, and the orphan CI tag is removed (its existing text
outline remains). Detailed B/C migration and technical verification are pending.

Earlier approved pages, recipes, recordings, concrete v0.1 and published artifacts
are unchanged. Public latest remains v0.1; v0.2 remains staged. No publication,
model call, paid trial activation or full M17C completion is claimed.

### Batch 5 Checkpoints A/B status — 2026-12-17

The owner approved Checkpoint A visually and editorially and authorized B.
Checkpoint B builder verification is complete; owner B acceptance is pending
before C. No independent review, hosted CI or full M17C closure is inferred.

The three publisher/sharing pages use the common kind-neutral publication path,
a concise three-step semantic diagram, exact output-path guidance, immutable
successor/consumer behavior and a real Devwork share example. All internal
Codex/placeholder notes are removed. Owner refinements link directly to sign-in,
Profile → Namespaces and the login reference, keep account setup separate from
lint, and explain the saved-build CI use case without expanding the first guide.

Released CLI 0.1.48 builds temporary copies of all eight kinds (both Python/Node
Tools); dry-run and explicit Python refresh behave as documented. Actual HTTP
upload/finalization paths run only against maintained isolated CLI servers and
disposable PostgreSQL/in-memory artifact storage. Existing Devwork 0.1.10/0.1.11
metadata remains readable, and the newer manifest matches recorded publication.

The source/body-hashed B retention matrix covers 59 H1/H2/H3 sections across
Sharing, the historical misspelled first-publish page and CLI publish/package.
Scenario-level instructions move into the three guides; exhaustive flags,
archive contents/limits, APDS rollout/legacy/error policy, key handling, target
fan-in, endpoint dimensions and SEO metadata retain explicit CLI/Registry/APDS/
Security/maintainer reference owners. Those references are still unfinished.
All 58 ledger rows remain, and all 715 historical fragment targets are valid.
The `publish-a-tool/pubilsh` route is preserved; technical option/error fragments
point to their reference owner and Tool invocation links to its accepted guide.

Raw MDX, compiled Markdown and SSR preserve the real pinned image, copyable
snippet and linked package/kind/version explanation. Browser checks cover real
PNG loading, 72 page visits with JS on/off and eight clean scoped accessibility
audits. Previous approved content and historical v0.1 bytes are unchanged.
CLI `m17c-batch5-b-verification.md` and `assets/m17c-batch5-b/` contain receipts.
Public latest remains v0.1; no package publication or v0.2 promotion occurred.

### Batch 5 final builder integration — 2026-12-17

The owner approved A, B and C visually/editorially; C approval was recorded on
2026-12-17. All seven Workflow guides are builder-verified. Full independent
Claude review passed with no findings, owner-confirmed on 2026-12-17. All hosted
CI passed, also owner-confirmed on 2026-12-17; Batch 5 acceptance is complete.
The owner confirmed CLI PR #145 and Registry PR #154 merged. Local CLI/Registry
checkouts are back on updated `feature/category-hardening`, preserving
uncommitted acceptance records. Public latest stays v0.1 and v0.2 stays staged.

The CI guide links complete maintained YAML: real native builders, saved
archive/descriptor bundles, all-required-build success gating, one protected
signed publication and exact trusted fresh consumers. PAT/key/passphrase and
namespace signer responsibilities were source-checked without running a public
publication or hosted native matrix. The native example lacked the supported
standard declaration; with explicit owner authorization, editable Examples
source prepares unpublished 0.1.1 with a pinned schema, updated READMEs and a
regression test. Released CLI 0.1.48 strict lint, local native compile/package
and wrapper execution pass. Historical published 0.1.0 is unchanged; the source
correction must reach public main before docs cutover.

Private guidance now correctly charges entitlement to the namespace owner,
not each invited teammate. It explicitly puts Profile → Billing plan activation
before namespace creation, except for eligible first personal trials or existing
grants. Organization namespaces need Team/qualifying grants and have no trial.
Expired-trial, role, authorization and lockfile behavior were checked using real
backend tests and eight synthetic released-CLI cases, without creating a real
private namespace, trial or billing action.

The final inventory checks all 58 source rows, 59 routes, 715 historical fragment
targets and 309 compiled-edition links. Combined A/B/C evidence records 132
section dispositions across the nine named predecessor sources; exact CLI,
Security, Registry and release-integrity reference work is still assigned and
not claimed migrated merely because redirects work. A/B approved page hashes,
Batches 1–4, historical v0.1, recipes and recordings remain unchanged.

CLI `m17c-batch5-verification.md` and `assets/m17c-batch5-c/` contain actual test,
build, source/link/retention, browser and private fixture evidence. No package
publication, real provider call, remote push or docs promotion occurred.

## Batch 6 — Run & Integrate (editorial proposal; 2026-12-17)

**Branch:** `docs/m17c-batch6-run-integrate` in Registry and CLI, based on `feature/category-hardening`. Ten existing page IDs are authored, the staged edition revision is `m17c-batch6-run-integrate-001`, and `run/understand-runs.blocks.json` provides a **conceptual** Session/Run lifecycle visual with full semantic text. This is **not** an executed verification or owner acceptance claim. Preserve public `latest` on v0.1.

| Checkpoint | Canonical pages | Distinct reader job | Verification boundary |
|---|---|---|---|
| A — Harness fundamentals | `run/choose-integration`; `run/harness`; `run/understand-runs`; `run/configure-harness` | Choose Tool/SDK/Harness/MCP; use TUI/headless/machine, configure readiness; understand Session vs Run, phases and terminal outputs | Real preflight/TUI/headless/machine paths; **new actual two-Run same-Session trace** with reports, not invented output |
| B — SDK integration | `run/node`; `run/python` | Call no-key `json-transform`, inspect all six Component kinds and Agent metadata, host Harness through SDK | Released CLI/SDK and exact Tool pins, real Node→Python and Python calls, source-owned complete host fixtures and observable results |
| C — MCP and providers | `run/mcp`; `run/providers` | Import already-used external MCP servers into Harness; expose installed Tools outward, link external host; connect own model/embedding/Knowledge/Memory service | Real MCP import and export/list/call, tested current Claude/Codex host config; deterministic process provider, maintained M13/M16 mock/live limits |
| D — Deploy and troubleshoot | `run/deploy`; `run/troubleshooting` | Reproduce supported runtime image, frozen install, app run and diagnostic recovery | Full actual image build/run on supported target, positive and negative case, problem-oriented command/trace receipts |

### Editorial ownership and important safeguards

- **Do more than explain:** each page must deliver executable, copyable source, exact supported CLI/SDK/package versions, prerequisites, meaningful expected observations and a clearly checked actual result. No invented screenshots, JSONL traces, provider calls, terminal statuses, MCP host config or package pins.
- **Source parity:** all code, exact receipts, machine reports, readable diagrams and trace viewers must be owned by versioned source/fixtures and preserved in raw MDX, compiled Markdown/agent-readable export, SSR/no-JS and search. Reuse the existing Batch 2 trace reader and M17B learning blocks; no image-only state.
- **Differentiate paths:** direct Tool call, SDK Tool invocation, passive Agent Package/Component metadata loading, Harness Loop execution and MCP server/client interactions are separate. No claim that every Agent Package needs a Loop to be valid, or that a package installed/loaded by an SDK is automatically Harness-ready.
- **All kinds, not Tool-only:** the SDKs can inspect independently installable Tools, Skills, Knowledge, Memory Blueprints, Profiles and Loops; use actual exact Devwork or other verified graph refs to demonstrate them. Explicitly show a third-party framework or custom agent application consuming metadata while retaining its own orchestration/storage responsibility.
- **Credential-free first:** the selected `@zack/json-transform@0.1.2` Python Tool (source maintained under `agentpm-examples/tools-python/json-transform`) is first-use candidate; check it is actually published/compatible and capture real CLI, Node SDK and Python SDK invocations. Show reverse Python→Node with a separately verified credential-free Node Tool. Paid external model/provider paths disclose cost, keys and what was not tested.
- **Harness architecture:** explain one Session hosting successive, non-concurrent Runs; independent Run reports, transitions, structured phase outputs vs assistant content, approval, limits and terminal status. Capture **two real Runs in one Session** with actual source-hashed events, source-provenance, sanitized trace and report, meaningful text equivalents and no duplicate Batch 2 first-Run recipe. Distinguish per-Run phase output, host state and durable Memory.
- **MCP directionality:** start with `mcp.imports` for existing server users. Then show standalone `agentpm serve --mcp` and Harness-managed `mcp.exports` with actual tool names, scope, authorization, lifecycle and observed calls. External Claude or Codex client example must be tested against its **current supported transport/config** and grounded in exact real host instructions, not invented JSON.
- **Providers:** teach plain-language why/by whom, one minimal process-provider contract and then SDK-host vs process distinctions. Use maintained `knowledge-packages/m13-reference-providers` Pinecone/pgvector and `memory-packages/m16-reference-providers` PostgreSQL/Redis, plus the Provider Lab. Verify package/version/corpus attestation, explicit mappings, genuine advertised capabilities, no automatic provisioning or silent fallback, and the PostgreSQL/Redis atomic-batch disparity. Separate deterministic mock tests from paid/infrastructure-dependent live checks.
- **Deployment:** an outline is **not** a tested Dockerfile. Codex must supply a complete testable example with compatible AgentPM CLI, SDK, interpreter, lock, app inputs and exact native target; verify frozen installation and actual application execution on a supported platform. Do not suggest Alpine/musl or Linux ARM is supported without evidence; guard secrets and cleanup.
- **Reference and migration boundary:** the 58-source ledger remains complete. Historical `advanced/harness-providers` and `advanced/mixed-runtimes-with-docker` primary rows are now pending review; `cli/run`, `cli/harness`, `cli/serve`, `cli/export`, `advanced/harness-config`, `advanced/harness-protocols`, SDK and environment predecessor files retain their separately scoped *reference* primary destinations, with hands-on scenario portions relocated to this batch. Preserve substantive historical fragments/backlinks with meaningful exact destinations; no v0.1 edits.
- **Platform gates:** do not silently change released CLI/SDK semantics, normal package manifests, published versions, upstream example READMEs or M17E Knowledge corpus during editorial drafting. Codex may adapt fixtures in these paired PR branches as appropriate after verifying source, while preserving approved earlier batches and staged v0.2 protection.
- **Release/version gate:** published packages and SDK/CLI compatibility must be checked against the current released artifacts; old v0.1 and SDK README snippets may use stale placeholders. Never describe expected output as actually observed without receipts.


### Batch 6 Checkpoint A builder integration — 2026-12-17

CLI PR #146 / Registry PR #155 are checked out on
`docs/m17c-batch6-run-integrate`; Batch 5 closeout records are preserved.
A is implemented and locally verified; owner A visual/editorial approval passed
on 2026-12-17 after the final refinements. B integration may proceed; C/D remain
drafts and must wait for their checkpoint gates.
Public latest remains v0.1; v0.2 remains staged.

The integration guide now progresses from the choices table to actual
json-transform input/output, the same Tool in application code and Harness.
The exact Tool package link was checked against its public page. Released CLI
0.1.48 installed and ran published json-transform 0.1.2 without a model key,
returning Ada, ok true and no validation errors. The Harness workspace setup
links the actual Template, distinguishes the generated app, and explains model,
supplied Memory scope defaults, limited Knowledge and optional Ollama setup.

A new deterministic SDK capture records two actual successive Runs in the
same Session, each ending after three phases and explicit approval. All 74
normal/redacted events, separate reports, source, config and hashed provenance
are preserved. The capture uses released Node SDK 0.1.18 and the local CLI
candidate with the already-authorized selected-Agent report correction;
Release Band 6 still owns shipping that fix before public documentation.
No paid model request or AgentPM runtime/agent.json schema change was performed.
The docs artifact language whitelist now supports JavaScript source highlighting.
The shared trace reader links source table rows to exact events, preserves
sequence gaps, copy/download and keyboard/no-JS behavior, and exports all
observations in compiler-owned Markdown. The lifecycle visual is separately
identified as conceptual.

Actual PTY TUI approval completed; headless without a controller returned
approval_required; an explicit example controller allowed headless completion;
host-only direct CLI preflight failed until services were registered by the
SDK application. The maintained Template was generated and preflight-checked
with credentials removed; missing model/Tool credentials and limited Knowledge
were recorded as diagnostics, not claimed as a successful Agent execution.

Existing section IDs/navigation/types are preserved. Whole-edition preview
repair removed one unregistered provider block and corrected obsolete
fragments/current links; it does not complete the later providers/deployment
checkpoint. All 58 historical rows remain, all 715 fragments resolve, and A's
36-section CLI/config/protocol disposition matrix keeps exhaustive reference
work explicitly pending. Batches 1–5, v0.1, recipes and the first recording
are unchanged. The CLI A verification report/assets contain real tests,
source hashes, browser/Markdown evidence and remaining gates.


## Batch 6 Checkpoint B integration — 2026-12-17

Node/Python SDK guides now use tested source-owned scripts, actual CLI-generated
locks and the selected Devwork 0.1.11 graph. All six Component loaders, three
cross-language Tool directions, minimal custom applications and complete
Node/Python deterministic SDK hosts are verified. npm/PyPI, the actual public
Agent Package and Loop, and reserved SDK reference owners are linked.
Internal builder notes are removed; source/outputs export intact in Markdown
and use shared highlighting, badges, copying and downloads.

The CLI B report/assets record commands, actual outputs/errors/cancellation,
source hashes, the 66-section historical SDK inventory, tests and browser
checks. Exact discovery/signature/option/adapter/protocol contracts remain
Reference-owned and pending; a working redirect is not substantive migration.
Owner B visual/editorial approval passed on 2026-12-17. The owner explicitly
requested that Checkpoint C remain on hold until they say they are ready.
C/D and whole-batch independent review/CI remain open. Public v0.1 and prior accepted batches are unchanged.
Only A's Python-inspection cross-link follows the corrected B heading.


## Batch 6 Checkpoint C integration — 2026-12-18

MCP and provider guides now contain complete source-owned examples and actual
observations. MCP imports use a phase-scoped allowlist and environment-projected
authentication. Standalone HTTP initialization/list/call and a real Codex 0.157.0
client return the pinned Tool result. Authored SDK and headless exports accept
real external Tool calls and close with their owning execution.

The process-provider guide includes model source, Agent/config/host files and
the actual eight-frame service exchange. Knowledge and Memory reference-provider
labels use reader-facing names; mocked conformance, capability differences,
package/version/corpus attestation, mappings and no-fallback boundaries are
explicitly separated from unperformed live-backend checks. The final recorded
model source includes the requested comments and verified service usage fields.

The CLI C report/assets preserve 42 historical section owners, exact source
hashes, test/error/browser receipts and limits. Earlier A/B and Batches 1–5
content remains accepted and unchanged. Owner C visual/editorial acceptance passed on 2026-12-18; D is authorized. The
whole-batch review/hosted-CI gates remain open. Public latest is still v0.1.


## Batch 6 Checkpoint D integration — 2026-12-18

The deployment guide now owns its complete container inputs and Node-to-Python
application rather than linking to a private repository's old Docker outline.
The exact JSON Tool needs no third-party Python wheels. Host application,
standalone Tool invocation and real native managed-Python/wheel fixtures pass.
The amd64 Docker build verifies the released CLI checksum and starts that CLI,
but frozen install encounters TLS `DecryptError` under this arm64 host's
emulation. This is not a successful image build or native Linux result. A
source-owned native Linux container CI job builds the exact fixture, checks the
offline result and rejects invalid Tool input. The owner confirmed that hosted job passed on 2026-12-18.

Troubleshooting now names actual preflight fields/errors, local repair versus
version update, Tool/SDK/runtime/approval/provider/MCP boundaries, and the footer
Feedback button/support email. Captures and native test receipts distinguish
real executions from mocked protocol/version fixtures.

The D retention matrix reconciles all 58 source rows and all 59 old routes/715
fragments. It records 152 substantive sections across the 12 Run-related sources,
including reserved CLI/SDK/protocol/config references. It explicitly rejects the
old claim that Tool input schemas are not validated. Redirects and practical
summaries do not complete those deferred Reference pages or the final M17F
all-source factual-retention audit. Approved A/B/C and previous batches are
unchanged. Owner D visual/editorial acceptance passed on 2026-12-18, completing all four owner checkpoint approvals. Full Batch 6 independent Claude review passed with no findings, owner-confirmed on 2026-12-18. All hosted CI passed, explicitly including native Linux container verification, owner-confirmed on 2026-12-18;
public latest remains v0.1 and v0.2 remains staged.

Native CI follow-up: corrected the tracked README case to `readme.md` and included the portable `agent.lock` through a fixture-specific Git ignore exception. A clean Git-index export has every Docker input and passes artifact hashes, docs compilation and deployment tests. The first native CI attempt failed at COPY; the owner confirmed the corrected native Linux rerun and all other CI passed on 2026-12-18.

Batch 6 final acceptance: A/B/C/D owner approvals, independent Claude review (no findings) and all CI, including the native Linux container example, are passed. CLI PR #146 and Registry PR #155 are merged, owner-confirmed on 2026-12-18; local checkouts are restored to synchronized `feature/category-hardening`. Full M17C and public v0.2 promotion remain later work.

The owner confirmed CLI PR #146 and Registry PR #155 merged on 2026-12-18. Both local checkouts are restored to `feature/category-hardening` and fast-forwarded to origin: CLI `f9b23e904a86`, Registry `b2d4e0b29929`. The two uncommitted Registry acceptance records were preserved and restored without conflicts. No remote push or new merge was performed by Codex.

## Batch 7 — Examples (initial editorial draft; current closeout below)

**Source baseline:** [agentpm-examples at 6777a1d903e3](https://github.com/agentpm-dev/agentpm-examples/tree/6777a1d903e3c1d4ccfb1b6f3534527943ca31db). The initial catalog contains 46 unique candidate entries, not 46 claims of successful execution. All status values are illustrative until the corresponding exact revision, prerequisites, instructions and outcome have been checked. One entry may match multiple goals; do not duplicate it.

| Historical `examples/example-project.mdx` material | New owner / disposition |
|---|---|
| Goal, repository, what is inside, educational code caveat, how to read the repo | Concise `examples.mdx` introduction, full repository and published-namespace links, source/definition distinctions, ordered catalog entries. |
| Recommended apps and Harness Template family | Catalog contains all eleven maintained Template/generated-app pairs. Link the checked-in generated application separately from authored Template source and validate exact generation pins; do not substitute a source manifest version for a released artifact without checking. No blanket promise that all Harness examples need only a model key. |
| Authoring versus direct package consumption | Source-definition and workflow classifications; relevant Component/Template/Run/Publishing guides are linked instead of duplicated. |
| Python Devwork and Node Research SDK smoke with missing key | Keep source links to `agent-app-devwork-python` and `agent-app-research-node`, whose READMEs describe the no-model smoke. Verify the exact scripts, expected `INPUT_MISSING_API_KEY` value error and transitive dependency behavior at the chosen source revision; do not conflate these negative-path smokes with a successful Tool/model call. Batch 6 owns verified deterministic Tool/SDK success paths. Remap the old topic fragments to these catalog cards; account for the general smoke alias and source README deep links. |
| Older `agent-app-node` / `agent-app-python` consumers | Historical examples remain browsable in the repository; not recommended starting paths. No deletion or runtime rewrite. |
| Contributing | Repository link retained. The misleading Contribute an example → Issues link was removed at owner request; no contributor guide is invented. Broader README/contribution/security treatment remains M17D. |

**Legacy interoperability:** Keep the existing Batch 6 mapping to `run/mcp`, `run/choose-integration` and other actual destinations. Add direct discovery via the MCP server, bridge, and Skill-export examples. Preserve the reserved `reference/cli/export` owner (default paths, `--manifest`, `--force`, adapter boundary) for Batch 9; final factual-retention audit remains M17F.

**Design and data:** use the approved `M17A_v0.2_docs_high_level_mock.html` catalog grid with a short intro, full Examples GitHub link, ordered goal chips, concise source-driven cards and responsive shared docs shell. Difficulty, credential requirements, example type, summary, useful outcome, source revision and guide/Template links belong to the versioned catalog source. Registry compiler text projection includes all semantic data (including multi-goal labels and links); website must consume the same data rather than duplicate/hardcode examples. Do not display forty-plus entries as a second technical TOC or expose raw SHA/evidence noise as the primary card content. Deep links remain stable and filters must not hide their target. A simple, catalog-only text filter may be reviewed if the expanded collection warrants it; no new Explore-style facets or second docs navigation.

**Verification boundary:** A source definition is verified by appropriate validation/inspection and usable instructions, not a standalone Run. Workflows must be executed for the asserted scope. Mocked provider/Slack/GitHub tests, no-model error paths, live backend runs and actual publication have distinct evidence. Include additional maintained examples if useful and testable; do not impose a count target or advertise an untested workflow as working. Improve targeted public Example READMEs where necessary in coordinated example-repo changes, but leave root README redesign and Knowledge corpus regeneration to M17D/M17E. Preserve prior immutable package releases, approved Batches 1–6 and historical v0.1. Public latest remains v0.1; no promotion.


## Batch 7 current builder integration — 2026-12-18

The owner approved Checkpoint A source/content work and Checkpoint B visual/editorial
presentation, and authorized Checkpoint C. Current source is the owner-pushed
Examples commit `90ad39a6e481cc86ba66e6bd921abcc72fbb35f0`. The catalog retains
46 entries: 45 fixture-verified for their declared inspection/local workflow scope
and one reused authorized live first run. Both publication groups (17 releases)
and the approved triage 0.1.6 follow-up are owner-published/confirmed. Seven source
apps were refreshed through actual AgentPM installs and frozen replay. No
installed state was generated as a substitute for CLI use. Root README rewriting
and contribution guidance remain M17D; Knowledge regeneration remains M17E.

Checkpoint B keeps the approved shared shell, removes the catalog's right TOC,
uses concise cards and badges with aligned desktop tracks, and retains full
source-owned information in native disclosures. Goal filters, counts, no-JS,
back/forward and canonical/legacy/search card anchors are verified. At the owner's
request the two introductory links stack on mobile without a dot separator and
stay inline on wider screens. Public latest remains v0.1; v0.2 stays staged.

C reconciles all 58 archived source rows, 59 routes and 715 meaningful aliases
(691 recorded source headings, 12 dynamic guide fragments and 12 additional
aliases). Three historical URLs are also current canonical routes and correctly
return documents rather than redirect payloads. In particular, the Reading
Package Health guide owns `security/package-health`, while the old detailed
contract fragments still target their explicit `reference.package-health-api`
owner. Canonical URL precedence does not complete either later Security or
Reference article.

The 19 substantive sections in the two old Examples articles are registered with
source hashes/text and exact destinations. Python Devwork and Node Research
source subtrees are byte-identical to A's tested snapshots; their no-model smoke
expected `INPUT_MISSING_API_KEY` response is preserved as negative-path evidence,
not a successful model task. All eleven Template/generated-app paths are present;
source versus Template actions and exact releases remain separate. The old
unversioned capitalize snippets are not re-advertised as verified releases. The
Skill-export source is tested, but complete flags/default output contracts remain
reserved for Reference Batch 9. Legacy generic `agent-app-node`/`agent-app-python`
remain inspectable historical source and are excluded as primary starting points.

The current edition has 85 registered pages: 44 authored and 41 explicit
Security/Reference scaffolds. Examples is authored and not a scaffold. A working
redirect does not prove substantive migration of those deferred pages; the
all-source final factual-retention and release checks remain M17F. Prior accepted
Batches 1–6, guide recipes, capture fixtures and archived v0.1 bytes are unchanged.

Builder evidence is in the paired CLI spec's `m17c-batch7-c-verification.md` and
`assets/m17c-batch7-c/`: all-source register, all root/fragment destinations,
substantive Examples retention, exact source/SDK scope, current/historical public
release checks and runtime test receipts. Full-batch independent Claude review and
hosted CI remain pending before merge; no edition promotion,
builder publication, commit, push or PR is implied.

Batch 7 owner closeout (2026-12-18): Checkpoint C and the full batch are approved.
The owner-requested definition-inspection sentence is removed from the intro;
source/workflow classifications and scoped evidence remain explicit on the cards.
Independent Claude review and hosted CI remain pending. v0.2 remains staged.

Batch 7 independent review (2026-12-18): The owner confirms Claude passed with
no findings. All checkpoint/full-batch owner approvals are already passed.
Hosted CI remains the only batch acceptance gate before merge. No promotion.

Batch 7 hosted CI closeout (2026-12-18): The owner confirms all CI passed; owner
and independent review acceptance were already passed. Owner CLI/Registry/Examples
merges are pending confirmation before local branch restoration. A subsequently
requested plain package-name link in the Agent Packages concept removes only
inline-code styling; the name/destination are unchanged and checked locally.
No public edition promotion is authorized.

Batch 7 merge/local restoration (2026-12-18): The owner confirmed CLI #147,
Registry #156 and Examples #46 merged. The three local checkouts are back on
feature/category-hardening and synchronized with origin: 8aadddc4c6b8,
33de594efa19 and d5e2da8dc602. All worktrees were clean before restoration;
closeout notes were added locally afterward. No new merge commit/push or public
v0.2 promotion was performed. Batch 7 delivery is complete.

## Batch 8 — Security & Trust (initial editorial draft)

**Scope:** Seven staged security articles, no live product, published package, public v0.1 or edition promotion changes. Preserve all 58 historical-source rows, 59 routes and 715 meaningful fragments. The heading mapping consolidates old sections rather than retaining scaffold headings. Package Health remains the new practical guide; historical evidence API material remains owned by the reserved Reference page. No MFA placeholder or unimplemented feature claim.

| Historical content | New owner / disposition |
| --- | --- |
| Signing goal, modes, key generation/export/registration/revocation, errors, end-to-end flow, CI and install flags | Signing and verification; CI workflow retained; exact CLI flags and errors, v1/v2/v3 signed statements and original Tool format compatibility, 0.1.42/0.1.43 behavior, keyset/expiry/JCS, digests and release inventory in Batch 9 Release Integrity / CLI Reference. No retroactive signing. |
| Scanner workflow, status codes, yanking, structural checks, artifact coverage and dependency limits | Malware scanning; preserve precise scanner code/coverage and default 1,000,000,000-byte configured per-artifact and aggregate caps, 15,000 archive-member limit, nested archive and path rules through verified Reference disposition (do not imply scan protects against vulnerable dependencies). |
| MFA Coming Soon | Retire placeholder without feature claim; old route and heading preserved through redirect. |
| Namespace kinds, reserved handles, members, owner safeguards, immutable visibility, entitlement/trial/past-due/canceled states, private auth, lockfiles and discovery | Namespaces and access; contextual workflow stays in Batch 5; confirm exact role/signer rules, search preview and noindex/metadata behavior. Deeper canonical/sitemap/Explore URL mechanics preserved in Reference or recorded editorial disposition, not a second security tutorial. |
| PAT purposes, current and legacy scopes, device login, pasted token, env and flag, rotation | Personal Access Tokens; exact scope selection, precedence, cache and no-write flags in CLI Reference. |
| Health API schema, status and source/observer fields, timestamps, scope policy and reason codes, legacy inference, graph limits, withheld data, browser details, Template exception, Python target resolution and old formats | Practical Health guide explains the evidence in plain language, exact-version selection and a deliberately incomplete evidence scenario. Full API contract and technical details (including 256 nodes, 4,096 edges, 16 MiB metadata, 404/503/no-store, projection and compatibility) remain owned by Batch 9. No global safety or score claim. |
| Website and Registry analytics, CLI events, identifiers, opt-out and precedence, delivery/metrics interpretation, feedback and Privacy Policy | Telemetry and privacy; maintain actual payload allowlists/event definitions, opt-out and no-retroactive-deletion behavior, feedback boundaries. Exact event names/outcomes/state file names and endpoint details should be retained where useful, otherwise record reason and Reference destination. |

**Checkpoint A — package trust:** replace the two explicitly illustrative Health states with evidence-backed exact release examples or clearly labeled fixture-backed cases. Prefer a real public release for the positive walkthrough. The missing-evidence case must demonstrate a genuinely possible state and its actual consumer impact; do not manufacture a production record, publish unsigned artifacts or invent a result. If an existing unsigned release is unsuitable, create an isolated, documented valid optional-signing publication fixture, record its actual scan/attestation state, and prove strict-policy rejection. Do not assert clean or verified evidence unless recorded. Verify commands, Health/UI wording and per-signal source/check/scope/time, distinction between missing and failed, Template verification limitation, signing policy and legacy/new-format behavior, scan status/coverage and yank tests. No production mutations. Owner editorial/technical approval.

**Checkpoint B — account, access and privacy:** verify actual namespace role/entitlement/visibility matrix (including signer controls), last-owner protection, denied private metadata and billing states, PAT scopes and revocation, CLI precedence, safe credential examples, telemetry payload/opt-out/feedback and external-provider boundaries. Owner approval.

**Final acceptance:** source-evidence register, complete section dispositions, docs compiler/DB/link validation (59 routes/715 fragments; all staged references resolve; remaining Reference scaffolds explicit), no public promotion, agent-readable Markdown parity, representative accessible browser review. Record checks, exact repo revisions, fixtures and limitations; owner full-batch approval, independent Claude review and hosted CI before merge. All execution and acceptance gates are open. Batch 7 merged, and Batch 9/M17D/E/F remain separate.

## Batch 8 Checkpoint A builder verification — 2026-12-19

Four package-trust pages are builder-verified, pending owner acceptance. Current
revision `m17c-batch8-security-002`; public latest remains v0.1. Exact public
Devwork Copilot 0.1.11 Health/UI observations and strict CLI installation support
the positive example. An isolated real publication through optional-signing
preflight/finalization supports the unsigned case; author evidence is absent,
Registry attestation verifies and scan is queued/incomplete. Released CLI 0.1.48
rejects the fixture before download/lock/finalize when signing is required.

CLI spec receipts: `m17c-batch8-a-verification.md` and `assets/m17c-batch8-a/`.
The 25 source sections have text hashes and explicit practical-versus-Reference
retention dispositions. All 58 archive files, 59 routes and 715 fragment targets
are preserved. Registry 240 trust and 164 docs/publication/signer tests, Rust 23
selected checks, web 42 SSR checks, native quality and 24 browser combinations
are recorded with their scope. The three B source pages are unchanged since PR
#157; their editorial draft state is not verification or owner acceptance.
No new publication, signer registration on a real account, policy change or
public docs promotion occurred. Normal public-package strict installation was
performed solely as the documented consumer check, without executing the Agent.

Batch 8 Checkpoint A owner acceptance (2026-12-19): Visual/editorial approval passed after the documented copy refinements. B is authorized; full-batch independent review, hosted CI and later Reference/publication gates remain open.

## Batch 8 Checkpoint B builder verification — 2026-12-19

Namespaces/access, PATs and telemetry/privacy are builder-verified, pending owner
acceptance. Exact role/scope helper matrices, transport/event allowlists, OS paths,
state filenames and Reference owners are in CLI spec assets/m17c-batch8-b/
verified-contract-details.json. The 52 predecessor sections have exact text hashes
and explicit practical/Reference/editorial dispositions. Reserved handle validation
is implementation-verified but omitted from beginner prose at the owner's request.
The old Search heading now maps to Explore and detail pages; all 715 aliases remain.

Owner-approved A bytes are unchanged. Registry 415 tests / 735 subtests, web 105
checks and Rust 26 selected checks pass, with all configured touched-file quality,
workspace Clippy/typecheck and 24 browser combinations (168 seven-page visits).
Profile UI tests use actual components with mocked APIs; PAT/device lifecycle is
real in temporary PostgreSQL tables; CLI uses local fixture servers. No real
account, token, subscription, telemetry or feedback operation occurred. The browser
checker was generalized for source-authored shell options, with no product UI
change. Revision m17c-batch8-security-003 remains staged; public latest is v0.1.
Owner B/full-batch, independent Claude and hosted CI acceptance remain open.

## Batch 9 — Reference (initial CLI pilot and editorial patterns)

**Owner direction:** factual lookup, not guides; substantial contracts may be long. 35 existing reference page IDs/slugs: 18 CLI-related (16 commands + install CLI + index), 4 SDK, 13 technical. Move the CLI index into the CLI Commands group. Initial drafts are CLI index, whoami, knowledge, package; three pilots require parser/behavior verification and owner pattern review before the remaining A content. Preserve existing structured package snippet. `m17c-reference-patterns.md` is the binding editorial handoff: common CLI/API/config/protocol/data contract structures, minimal CI drift detection from actual Clap parser, language toggles with both SDK snippets present in Markdown/no-JS, and an approachable kind-selectable manifest with complete schema-backed content visible to agents and humans. No new claims about unverified releases or behavior.

| Checkpoint | Page responsibility and retention |
| --- | --- |
| A | CLI index plus installation and all 16 commands. Actual recursive help and parser contract, public options/arguments, defaults/aliases/conflicts; machine/exit details and short verified examples. Legacy 16 command articles preserve useful facts via exact command or canonical contract links rather than repeat old tutorials. New drift CI test proves missing, renamed and unsupported public options and command coverage. Install owns precise lockfile contract unless owner approves a separate page. |
| B | Node/Python SDK API, Harness SDK API (both languages), discovery, Harness config and protocols. Exact public surfaces from installed SDKs and source including Memory contract loader, optional adapters, host methods and errors. Shared resolution and protocol contracts; retain exact environment precedence in D, adapter payload/limits here, old CLI/Harness guide detail at exact owner. Verify both language snippets remain present in complete server/no-JS/agent export. |
| C | Manifest interactive kind selector (all 8 valid kinds, common/conditional field tables, minimal valid copyable examples, no browser-only information), APDS normative site linkage, Tool execution/JSON Schema, Knowledge formats, Memory contracts, Loop contract. Keep immutable source authority/semantic scope/enabled Runner distinct. Use Batches 2–3 sources and deferred details; owner reviews accessible interactive pattern. |
| D | Environment, Python dependencies, release integrity, Package Health API, Registry discovery. Exact deferred B5/B8 formats/status/control limits, authentication/visibility, signatures and keysets/legacy formats, scanner and structural constraints, release target and metadata, final technical dispositions. No unrelated all-Registry API project. |
| E | Resolve all remaining 34 Reference scaffold pages and complete partial package reference, full 58-source section-by-section ledger, 59 historical routes and 715 fragments, verify all concrete links, compiled Markdown/search/browser/no-JS parity and native applicable test suites. Owner checkpoints, independent Claude and hosted CI before merge. No public promotion; M17D/E/F distinct. |

Initial mapping changes consolidate the historical CLI whoami and knowledge heading targets into the actual new sections. No other historical routes removed and no source-row deletion. Example placeholders/prerequisites are illustrative until Codex verifies exact inputs and actual outcomes; no real user credentials, production mutations, live external provider calls or published artifacts created.

### Batch 9 A pilot verification — 2026-12-19

CLI index, Whoami, Knowledge and Package are verified against the released and
local candidate CLI 0.1.48: all 27 public help paths captured, 39 actual isolated
runtime cases per binary, and every pilot option/positional table matched to its
Clap command path. The existing Package snippet is retained. Index/sidebar
ordering matches the owner's requested workflow order, with index and CLI
installation kept first. All 58 archived files, 59 routes and 715 fragments are
preserved; nonpilot MDX remains unchanged from this PR's starting point.

The CLI spec's `assets/m17c-batch9-a-pilot/historical-pilot-sections.json` retains
the 34 predecessor sections' exact source text, hashes, mapped destinations and
remaining responsibilities. Command semantics/output remain on the command
page; detailed Knowledge layouts/hashes belong to C, exact adapter wire formats
to B, and release/display/fan-in details to their existing CI guide and A/D
contracts. This does not claim later Reference content or the final M17F factual
audit is complete. Owner pilot acceptance and the actual paired CI drift gate
remain open. No public promotion, product capability or publication.

### Batch 9 A full builder verification — 2026-12-19

The approved pilot is extended to all 18 CLI pages. Actual paired CI checks bind
the authored/compiled tables to the 27-path Clap snapshot and 61 parser-tested
argv, with immutable public source pin, exact snapshot/example digests and
negative mutation evidence. Public CLI CI does not access the private Registry.
The CLI spec `m17c-batch9-a-verification.md` and its `assets/m17c-batch9-a/`
receipts provide actual behavior, compiler, browser and native-test evidence.

All 253 predecessor CLI sections retain their exact text/hash and a mapped
destination in the historical inventory. `retention-dispositions.md` assigns
command facts to A and exact SDK/config/protocol/format/infrastructure detail to
B/C/D. All 58 historical source files are unchanged; all 59 routes and 715
fragment aliases remain, with 196 targets reconciled to real headings. All non-A
MDX sources remain unchanged; 17 Reference scaffolds remain outside A. This is
not final M17F factual-retention acceptance.

Owner-requested Homebrew recovery, consistent exit tables and actual resolved/
packaged lint examples are retained. Advanced scope examples and the Registry
publication note are collapsed in a native disclosure but fully readable in
source/Markdown and without JavaScript. Existing candidate new/install/Run
identity fixes still require Release Band 6 delivery; the shared 0.1.48 version
string must not be mistaken for proof they shipped. Full A owner acceptance,
later checkpoints, Claude and hosted CI remain open. v0.2 stays staged; public
latest remains v0.1.

### Batch 9 B builder verification — 2026-12-20

Six reference pages now replace their scaffolds: Node/Python loader APIs, shared
SDK package discovery, Harness SDK APIs in both languages, version-1 Harness
configuration and machine/provider protocols. Exact signatures and public types
follow the verified published SDK 0.1.18 artifacts and pinned CLI 0.1.48 sources.
The CLI spec `m17c-batch9-b-verification.md` and `assets/m17c-batch9-b/` retain
source hashes, actual authored examples, runtime/negative cases and native tests.

All 78 primary predecessor sections preserve exact source text/hashes and
semantic fragment targets in the historical inventory. Node/Python lookup
differences are documented as current compatibility, not new product behavior.
Both adapter sections are omitted at the owner's explicit request and deferred
to the future adapters stage; historical adapter examples are not promoted as
current supported guidance. The configuration/protocol references
also close the named A deferrals for Harness config, Tool machine, Knowledge
embedding adapters and MCP serving. Full portable Memory/Knowledge formats,
release/environment/Registry contracts remain assigned to C/D.

Owner refinements add grouped callables and nested Parameters/Returns/Errors/Example
navigation, alphabetized local type definitions and plain linked return types.
Constructor declarations and paired examples share the existing language toggle;
Markdown and no-JavaScript output retain both languages. Node's options object,
Python's keyword arguments and the Node-only factory are explicit. Sixteen
additional example pairs cover client creation, Runs, events, registrations,
providers, Hooks, approvals, cancellation, cleanup and process helpers, with
extracted-source execution receipts and explicit real-CLI versus transport-fixture
boundaries. The constructor has no Returns section. Reader-facing configuration
copy describes omitted-field defaults without implementation-language detail.
All callable entries place their descriptions before the signature code box;
signature and executable-example text is preserved. Fifteen additional root-level
configuration excerpts accompany the tables, retaining all 181 table lines.
All 19 JSON examples pass schema checks, and both released/candidate CLI loaders
pass 19 positive plus 26 negative configuration cases.

All 58 archived MDX sources, 59 routes and 715 fragment aliases remain. The
approved A and other non-B content is unchanged; eleven Reference scaffolds
remain in C/D. Owner B visual/editorial acceptance, later checkpoints,
independent full-batch Claude review and hosted CI are separate gates. No
publication, promotion, real account mutation or SDK/CLI capability change.

## Batch 9 C — Manifest, APDS and Component data contracts

Six reference scaffolds are replaced: Manifest, APDS, Tool execution, Knowledge
formats, Memory contracts and Loop contract. The existing Component/Run guides
remain the how-to destinations; their approved source is unchanged. A/B owner
approvals are preserved and all six B files remain source-pinned. C owner
visual/editorial acceptance remains open.

- Manifest retains the historical introduction's six primary headings and identity,
  standard/editor, kind, file/path, offline validation, legacy and version-stability
  distinctions. Shared identity stays visible; environment behavior is grouped with
  Tools at owner request. Complete authored Markdown contains all eight kinds and
  examples; the website filters existing sections and keeps linked definitions,
  disclosures, initial fragments and native hash history usable. Sticky chooser
  offsets cover the global header, compact docs header and chooser.
- APDS preserves stored-manifest versus archive bytes, package versus standard
  version, trusted bundled reference, legacy/unsupported handling, validated
  evidence rather than raw compatibility reports, and current resolution versus
  historical lock/verified bytes. Historical global-search shortcuts/layout are
  existing shared-shell behavior, tested by M17B and unchanged here; this reference
  does not repeat those unrelated interface instructions. Owner review can revisit
  that editorial disposition; no archived source was edited.
- Tool execution retains all seven historical JSON Schema examples as parseable
  root-field excerpts. Adds exact stdin/stdout/exit boundaries, pre-launch input
  checks, post-process output checks, runtime/managed environment precedence,
  stderr, timeout/output limits and explicitly qualified SDK log compatibility.
- Knowledge formats closes deferred chunks/source linkage, float32 row layout,
  embedding identity, local-index format/freshness, exact-byte hashes and
  provenance topics. Preparation and semantic search quality remain separate from
  building. One-record JSONL still means one line; formatter checks disable embedded
  reformatting, and a source test rejects multiline JSONL records.
- Memory contracts closes record envelope, exact scope/type/version, sequence
  ordinal, source content schema, governance, generated schema/index/build hashes,
  retention and lifecycle authority topics. Backing store and wire protocols remain
  separate references; generated contracts do not claim to provision a database.
- Loop contract closes exact phase/outcome/transition coverage, graph reachability,
  terminal meanings, access/binding distinction, step counting, checkpoints and
  retry/phase error-policy constraints. Runtime support remains separate from APDS
  validity. Python distributions, signatures/release formats, environment catalog
  and Registry API details remain Checkpoint D; no D content is changed.

Builder receipts and scope/legacy/export checks live in the CLI spec's
`assets/m17c-batch9-c/`, with the C verification report. M17F retains the separate
whole-corpus factual-retention/newcomer/editorial audit before publication. Five D
scaffolds remain. Public latest stays v0.1 and v0.2 stays staged; no publication.

Owner follow-up: Memory contracts now connects an authored reading-app Blueprint,
content schema, real CLI build outputs and an illustrative matching runtime record.
Existing technical details and primary anchors remain. Loop's example declares an
explicit outcome, its table documents implicit `complete`, and phase access is
nested under phase fields. Thirteen source tests, 55 CLI checks (21 expected
failures), 52 SSR/docs tests and focused desktop/mobile JS/no-JS browser checks
pass. C acceptance remains pending; D is unstarted.

## Batch 9 D — Package infrastructure and Registry

Environment, Python dependencies, release integrity, Package Health API and
Registry discovery replace the final five Reference scaffolds. All A/B/C sources
(including owner-requested SDK union corrections) remain pinned to D's starting
hashes; archived v0.1 stays unchanged. Public latest remains v0.1.

- Environment retains current Tool merge order, managed-Python path clearing,
  SDK overrides and supported developer host settings. The owner explicitly
  removed the obsolete SDK-configuration migration section: those historical
  settings had no external users. Its historical fragment now targets Host
  settings; no alias is dropped. No-dependency Python Tools are explicitly
  distinguished from Tools requiring managed dependency environments.
- Python dependencies retains every predecessor technical section: author lock
  preparation/freshness, portable and target payloads, collection overrides,
  binary mismatch diagnostics, wheel-only managed replay, resolver pin/cache,
  resolution shape/markers, migration and network/airgap boundaries. Invalid
  root-field JSON fragments are made valid JSON excerpts; canonical Install
  owns full lock format/frozen comparisons. No source-build support is claimed.
- Release integrity retains identity/inventory, canonicalization, signature
  versions, root-authenticated key rotation, exact-target/portable selection,
  local-versus-portable state and finalization/storage distinctions. Adds exact
  field catalogs, real published Python/Agent format examples and a matching author statement, key-set shape and bounded
  upload/archive validation deferred from Security/CI. Metadata validation,
  consumer byte checks and asynchronous malware scanning remain separate.
- Package Health API retains endpoint/visibility/no-store, statuses/time/source
  attribution, all universal signal families and kind extension fields. The
  displayed selected fields match a real anonymous pinned-release response.
  Practical UI guidance remains at Security/Package Health; unknown/placeholder
  checks are not fabricated successes or mandatory UI rows. Graph privacy/bounds,
  historical format labels and redacted APDS findings remain explicit.
- Registry discovery records actual routes, scoped OR/AND facets, explicit sorts,
  tagged results, cursor identity and namespace pin/version behavior.
  Current ranking is qualified as implementation behavior, not a quality promise.
  Private UI overrides and unrelated Registry operations are outside scope.

Owner D visual/editorial approval, batch E integration, independent full-batch
review and hosted CI remain pending. The separate release-band completeness and
newcomer/editorial audits are not claimed complete by this technical migration.

Owner D editorial follow-ups: Python dependencies now presents the main lifecycle
first and preserves advanced material in focused disclosures. Release integrity
uses real published Python/Agent examples, removes redundant introductory caveats
and places finalization retry details in its advanced disclosure. Health locates
package IDs through page URLs only and links signal_key to a scope-aware catalog.
Discovery's requested group/kind badges reuse shared primitives with group labels
opted in only on this page; approved A/B/C rendering is preserved. The owner
explicitly excluded website-driven automatic browse fallback details from this
public reference. That backend behavior and its existing tests remain unchanged;
no filter or ordering code changed.

Python disclosure-body follow-up (2026-12-21): seven expanded sections now use
short subheadings, case/result and field/location tables, ordered resolver steps,
and adjacent examples. Existing requirement bullets and migration steps remain.
Lock-version edge cases, environment identity/repair, classification/collection
rules, resolver failures and network/offline limits remain documented. The
portable-resolution example is a selected-fields projection of the actual
Pydantic authoring run, checked against its full recorded resolution. Markdown
retains every disclosure body; no JavaScript is required to read them.
