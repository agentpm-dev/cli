# AgentPM Developer: future implementation handoff

**Planning brief, 2026-12-11. Implementation is deferred to a subsequent AgentPM
Developer stage.** This document can be copied into a new planning conversation
without the category-hardening spec or its chat history. It describes the current
foundation, a proposed future journey and decisions that still require planning.
It does not authorize implementing an assistant, wizard, publication flow or new
telemetry during the current work.

## Purpose and audience

AgentPM is an Agent Package Manager: a definition standard, Registry, CLI and SDKs
for versioning, distributing and reusing agent-system artifacts. Experienced agent
builders and engineers often have useful systems whose Tools, instructions,
context and workflow are scattered across application code and repositories.
AgentPM makes that authored system identifiable and reusable while preserving a
choice of compatible execution environments.

AgentPM Developer would help someone turn **their own workflow idea** into useful
AgentPM artifacts. Its domain is AgentPM definitions, their necessary Component
implementations and consuming workspace setup. An executable Tool may need code;
that code is part of its declared capability. Unrelated application development
and general repository maintenance are outside this proposed assistant's domain.

The Registry faces a supply/cold-start problem: discovery becomes more useful
when it contains independently useful, reusable packages. Help users solve their
own problems and reuse appropriate existing Components. Do not manufacture many
near-identical tutorial copies or require publication to inflate catalog counts.
This is a product hypothesis, not evidence of developer demand or category-market fit.

The owner's intended first surface is **AgentPM Harness, primarily its TUI**.
Other hosts/interfaces may be considered later; a separate web assistant is not
the assumed starting point. The continuity prerequisite below must be assessed
before promising an iterative authoring experience on that surface.

## Working model

| Term                | Meaning and boundary                                                                                                                                                                                     |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Agent Package       | `kind: agent`: the complete authored composition. Dependencies may remain separate. It can be valid with no Components or Loop; that does not make it executable.                                        |
| Tool                | `kind: tool`: an executable capability with an input/output contract. `agentpm run` executes an installed Tool.                                                                                          |
| Skill               | `kind: skill`: procedural instructions/resources; it can depend on Tools.                                                                                                                                |
| Knowledge           | `kind: knowledge`: prepared contextual documents or vector-retrieval material. A declared index is not a provisioned retrieval service.                                                                  |
| Memory Blueprint    | `kind: memory`: spaces, record contracts and lifecycle policy, not someone's live stored memories.                                                                                                       |
| Instruction Profile | `kind: profile`: identity, guidance and behavioral constraints; these are authored expectations.                                                                                                         |
| Loop                | `kind: loop`: phases, outcomes, transitions and access policy. Display order need not be execution order.                                                                                                |
| Template            | `kind: template`: scaffolds a reader-owned project/workspace, possibly including application code and package dependencies. Its authored commands are not executed merely by scaffolding.                |
| APDS                | Agent Package Definition Standard: versioned structure and semantics. The manifest's `standard` selects the definition contract. Conformance does not establish provenance, safety or runtime readiness. |
| Registry            | Authorized discovery, versioned distribution, publication and recorded evidence. Acceptance into a Registry is not the definition of conformance.                                                        |
| Runner / Harness    | A Runner interprets supported Agent Packages. AgentPM Harness is the built-in reference Runner; it is not APDS or a requirement for every consuming application.                                         |
| CLI / SDKs          | The CLI manages the lifecycle and execution surfaces; SDKs load installed definitions and can integrate with supported execution. Loading is not starting a Run.                                         |

Six reusable Components are Tool, Skill, Knowledge, Memory Blueprint, Instruction
Profile and Loop. Templates form a separate artifact group. An acting **Agent**
and its versioned **Agent Package** are related concepts, not interchangeable names.

A conformant definition, a supported Runner contract and a ready local machine
are separate claims. Installation also needs to be distinguished from execution.
Signed/scanned results only describe their actual observer, scope and coverage;
unknown or incomplete evidence must remain visible as such. Support for external
frameworks, hosts, MCP and future standards must be grounded in actual adapters,
not inferred from portable packaging.

## What exists now

The following is the implementation baseline, not a future-feature promise:

| Capability               | Current behavior and useful entry                                                                                                                                                                                                             |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Discovery and inspection | Homepage, `/explore`, namespace catalogs and kind-specific detail pages. Agent detail includes Composition, Execution Architecture, source manifest and Health & Security. Use the exact selected version.                                    |
| Definition standard      | APDS `agentpm / 1.0.0`; an explicit `standard: {"id":"agentpm","version":"1.0.0"}` is required for current authoring/publication. The editor `$schema` hint does not override the authoritative declaration.                                  |
| Manual authoring         | `agentpm init` defaults to an Agent Package. Explicit `--kind` supports all eight kinds. `agentpm lint` checks definitions; valid no-Loop Agents remain valid.                                                                                |
| Dependencies             | `agentpm install` resolves/installs and writes `agent.lock`; `--frozen` replays a real lock. Never synthesize installed records, digests or a lockfile as a substitute for those commands.                                                    |
| Execution                | `agentpm harness … --json` is readiness preflight. Headless mode runs one task; the default Harness surface is an interactive TUI. Both require supported composition and configured runtime/model credentials. `agentpm run` is Tool-scoped. |
| Templates                | `agentpm new` uses a selected Template and generation-time variables to scaffold/install. Follow the generated project's actual supported surface, such as a Tool script or SDK application.                                                  |
| Publishing               | `agentpm publish --dry-run` prepares a local artifact. Real publication requires account/namespace authorization and Registry validation, and returns the exact version's detail URL. Published versions are immutable.                       |
| Sharing                  | Public Agent detail already offers **Share this Agent Package**, with generated Markdown, HTML and BBCode and a PNG preview. This is working infrastructure to reuse.                                                                         |

Public browsing and installation do not require an AgentPM account. Model-backed
execution may need a separate provider credential and incur cost. Public package
distribution is free; private namespace access and team authorization follow the
existing plans and permission model. Do not turn consuming or local authoring
into a forced account wizard.

### Existing first-use paths

The homepage's **Start from where you are** section links directly to three
**Guides**. A separate Get Started hub was considered and not introduced.

| Path     | Current guide                                                                     | First meaningful success                                                                                                                                                                                                                            |
| -------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Try      | https://agentpackagemanager.com/docs/latest/getting-started/try-an-agent          | Install the selected published Agent, configure the disclosed model/context, run through Harness and understand the result. A successful handoff can be `handed_off`; a limit/provider failure is not success. A short task need not invoke a Tool. |
| Build    | https://agentpackagemanager.com/docs/latest/getting-started/build-an-agent        | Create a reader-owned definition, compose/bind Components and a Loop when execution is intended, lint/install, test a task, then optionally publish and inspect/share.                                                                              |
| Template | https://agentpackagemanager.com/docs/latest/getting-started/start-from-a-template | Scaffold, enter the destination directory, inspect/test, customize, configure and run the advertised surface; inspect a useful output.                                                                                                              |

Current example data, deliberately replaceable by the owner:

- Try: `@zack/devwork-copilot@0.1.11`, a supplied-note maintainer handoff using a
  configured model. The short default task requires no repository access. The
  guide discloses its requirements, estimate and optional capabilities.
- Template: `@zack/cli-automation-worker@0.1.1`, a Bash/WSL workflow using
  document-convert and summarize-text to write a local Markdown brief. It
  demonstrates AgentPM usage beyond Harness-run Agent Packages.
- Build has no selected-package configuration: its explicit, tested Component
  version pins are documentation examples for the reader's own package.

The Registry deployment owns independent `featured-agent.json`,
`first-run-agent.json` and `first-run-template.json` files. The first-use files
include their exact release and tested guide recipe. Public read endpoints
`/stats/first-run-agent` and `/stats/first-run-template` expose eligible selections.
These slots do not follow Trending, publisher pins or automatic newness. Local
workstation overrides do not control production. Missing, private, withdrawn,
unsupported or incompatible guide selections must not silently substitute the
featured Agent or a ranked package.

Re-read current selection and requirements before implementation or screenshots.
The guide changes are implementation-complete and reviewed; production activation
is a separate release check. A planning brief is not proof that every linked
route is deployed on the public host yet.

## Proposed future creation journey

1. **Start with the user's idea.** Ask for the intended outcome, inputs, local or
   external data, execution environment and practical constraints. Keep a concise
   success task that reflects that idea. The user may arrive after Try, from an
   Explore search or directly with an existing project; completing a tutorial is
   not a prerequisite.
2. **Inspect and reuse.** Find suitable accessible Components and Templates.
   Explain which contracts fit and which implementation work is still necessary.
   Inspect actual selected manifests and declared standards; do not assume that
   matching a package name establishes runtime support or authorization.
3. **Create user-owned artifacts.** Choose the relevant kinds and create/edit
   their real definitions and required payloads. Dependencies, bindings and Loop
   access policy must express the intended capability scope. There is no required
   six-Component checklist. Preserve existing files and distinguish the authored
   package from consumer context, credentials and runtime state.
4. **Validate and install.** Run the real supported CLI operations. Report
   standalone, resolved and packaged checks according to what was evaluated;
   preserve incomplete/unsupported findings. Install exact dependencies and retain
   the CLI-generated lock. Do not treat lint or installation as execution proof.
5. **Configure and demonstrate.** Disclose model/runtime prerequisites, credentials,
   expected cost and external actions before requesting a run. Use actual
   preflight, tests and an appropriate execution surface. Inspect outputs and
   terminal status against the user's success task. Where a package is valid but
   not executable, explain the missing support/setup and offer manual/Template
   guidance instead of inventing a generic Run command.
6. **Let local success stand.** A useful, tested local artifact is a successful
   outcome. Explain how it can be reused or adapted; publication is optional.
7. **Offer publication separately.** If the user chooses distribution, verify
   authorized namespace, version, intended visibility and packaged content. Use
   normal Registry validation/signing policy; never bypass it to finish onboarding.
   Do not upload runtime secrets, private consumer input or test reports by default.
   Show the actual receipt URL and inspect that exact published version.
8. **Offer sharing separately.** For an anonymously eligible public Agent Package,
   reuse the existing Card/snippet behavior described below. A Registry page link
   remains useful without a README change. Writing to a repository or posting to
   another service is a separate user action, not an automatic consequence of
   publication.

This is the target sequence for later planning, not a newly available product
flow. Manual creation and Templates remain first-class alternatives. No current
website CTA should launch AgentPM Developer until a real accessible destination
exists; existing Build and Template guidance remain valid fallbacks.

### Candidate entry from Explore

Explore can connect discovery to user-owned creation when reuse alone does not
meet the reader's need. Preserve these two candidate placements for the future
stage:

- **No search results:** offer a quiet action such as “Build what you need” next
  to useful search/filter recovery. An empty filtered result does not establish
  that a capability is absent from the whole Registry. Keep widening the search
  and manual/Template guidance available.
- **After search results:** consider a low-emphasis “Didn't find what you need?”
  action after the results. Existing packages remain the primary discovery path;
  a successful search should not require assisted creation. Decide how this fits
  pagination and mobile results before implementation.

If the reader chooses creation, offer their search terms as an editable starting
point for the intended task, never an automatic assistant invocation or proof of
publication intent. Preserve the results/filter state for returning to discovery.
Do not send private search context to an assistant or model without the user's
choice. The future stage must decide the final placement, wording and context
handoff once a real accessible Developer destination exists. **M16B adds no
Explore UI or CTA.**

### Harness continuity is a prerequisite, not a small UI enhancement

The current Harness has Sessions, Run identifiers, usage/events and Memory
services. Those do **not** establish a conversational authoring session. In the
audited source, submitting from the TUI starts a fresh Run and clears its displayed
transcript; the engine initializes new Run state from the submitted input. A
follow-up such as “use the other Tool instead” cannot be assumed to inherit the
previous Run's complete conversation, decisions and pending plan. Persistent
Memory can help where explicitly declared/bound, but declaring a Blueprint does
not automatically retain or reload that context.

The future stage needs a deliberate continuity design. A starting preference to
evaluate is a **resumable authoring session** with three distinct responsibilities:

| State                            | Needed behavior to evaluate                                                                                                                                                                                                          |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Conversation and working context | Associate user follow-ups with the right project/session, retain relevant prior decisions and Tool results, and bound model context through explicit history/summary policy.                                                         |
| Project progress                 | Ground the plan and completed actions in real workspace files, selected dependency versions and actual validation/run results. Re-read changed files rather than treating an old summary as truth.                                   |
| Durable Memory                   | Optionally retain useful decisions/preferences across Runs or restarts through supported bindings, scopes, retrieval and retention. It is not automatically a transcript, an authoritative action journal or an authorization grant. |

Compare what can be achieved today with explicit per-Run context, workspace
artifacts and supported Memory against host-managed conversation/checkpoint
support or a hybrid. Do not pick a heavy Memory design just to avoid acknowledging
a Runner gap. Also do not assume a new database or APDS schema change is needed.
Conversation compaction and replay policy remain design choices, not delivered
capabilities.

**This may be a substantial Harness change.** Audit the existing Session/Run,
provider, TUI, headless/machine, cancellation and Memory contracts first. If native
cross-Run conversation or restart persistence is required, make that an explicitly
scoped prerequisite with its own spec, tests and compatibility review before
depending on it for Developer. This handoff does not authorize that refactor or
redefine a Run as an indefinitely continuing chat.

The prerequisite assessment should cover multiple follow-ups in one session,
restart/resume, an intentionally new conversation, user edits between Runs,
context limits/compaction, interrupted Tools and distinct concurrent projects.
Resume must not silently repeat edits, model requests or publication, or treat
an earlier approval as authorization for a changed action. Define what can be
continued versus safely started as a new Run, how stale state is detected, and
how users inspect/reset the retained context. Plan privacy, credential exclusion,
local storage and deletion along with continuity. Do not equate event/report
logging with context automatically supplied to the next model call.

### Stage 3 prerequisite: reasoning-capable model transports

**Owner decision, 2026-12-22:** plan built-in OpenAI Responses support in
Stage 3, alongside an audit of equivalent capabilities in the other built-in
providers. This is future implementation work, not part of Stage 2's model
migration or an authorization to change its Runner contracts now.

The current implementation in
`crates/agentpm-cli/src/harness_runtime/provider.rs` sends built-in OpenAI
requests to `/v1/chat/completions`, Anthropic requests to `/v1/messages` and
Ollama requests to `/api/chat`. The standalone summarization/translation Tools
and direct OpenAI research example also use Chat Completions. SDK-hosted and
process-hosted providers can implement a different transport behind the existing
AgentPM provider boundary; this does not add built-in Responses support.

Stage 2's Luna configuration uses `reasoning_effort: "none"` for Chat Completions
function calling. That tested configuration does not establish support for
reasoning-enabled Tool use or other model families. Stage 3 should support the
appropriate provider surface rather than disabling reasoning to fit the old
transport. Recheck the then-current model documentation and API availability,
including the owner's Terra/Astra use cases, before choosing test models.

Scope the work as a separately reviewed Harness prerequisite:

1. **Establish a capability matrix.** For every built-in provider, record the
   supported endpoints, model families, reasoning controls, function calling,
   streaming and usage fields. Audit Anthropic's Messages thinking/tool-use
   behavior and Ollama's chat/thinking/tool-call behavior for their supported
   models. An equivalent feature may use the existing endpoint; do not invent
   a universal Responses-style API or assume all models accept the same options.
2. **Implement OpenAI Responses as an explicit supported transport.** Translate
   AgentPM model input, instructions, function definitions, call IDs, arguments
   and Tool results into Responses items and translate returned items into the
   existing model/action boundary. This requires an adapter, not a URL change.
   Decide configuration, model selection and preflight diagnostics without
   changing authored APDS definitions. Preserve existing Chat Completions users
   and reject unsupported combinations clearly; no silent endpoint/model switch
   or fallback that turns reasoning off.
3. **Carry required provider state correctly.** Preserve provider-returned
   reasoning items or opaque continuation data required between a function call
   and its result, including multiple/parallel calls. Reconcile this with context
   limits, compaction, cancellation, restart and the Session/Run continuity design
   above. A provider response ID is not itself an AgentPM Session, authorization
   grant or durable project state. Decide provider-side storage, retention and
   replay explicitly; private context must not be retained or resent implicitly.
4. **Preserve execution and privacy boundaries.** Keep schema validation,
   bindings, phase restrictions, approvals, cancellation and Tool error handling
   in the established AgentPM path. OpenAI built-in tools such as web search or
   hosted execution are a separate capability decision, not automatically granted
   by supporting Responses function calling. Record usage and terminal outcomes
   accurately across reasoning and function-call turns while retaining trace
   redaction and avoiding exposure of credentials or private reasoning content.
5. **Reconcile consumers and verification.** Inventory affected Harness, TUI,
   headless, machine, SDK/process-host and standalone example paths. Decide which
   examples need migration rather than assuming a Harness change updates their
   own OpenAI clients. Add deterministic request/response fixtures and regressions
   for text, function call/result round trips, multiple calls, continuation data,
   refusals, incomplete/error responses, token limits, usage, cancellation and
   any supported streaming. Use bounded live checks for a reasoning-enabled model
   plus existing Luna/Chat Completions regressions, and equivalent tests for any
   other provider capability added. Update provider configuration/reference docs
   and compatibility guidance from the verified behavior.

Starting references are the provider implementations above, the
[OpenAI Responses API](https://developers.openai.com/api/reference/resources/responses/methods/create),
the [OpenAI Luna model requirements](https://developers.openai.com/api/docs/models/gpt-6-luna)
and the current provider documentation selected during Stage 3 planning.

### Plan the supporting package inventory with ChatGPT

This brief is intended for the next **ChatGPT planning session**. Developer will
require substantial supporting work, including new Tools and other AgentPM
package kinds. The planner must produce an explicit capability/package inventory
before implementation; the existing examples are foundations, not a claim that
all required authoring capabilities already exist. Package choices are not settled
by M16B, and this is not a request to implement that inventory now.

Start with each step of the user's creation journey and identify its actual
operations. For each, record:

- Existing capability/package and exact supported contract, or a concrete gap.
- Proposed Tool or other artifact kind, its responsibility, inputs/outputs and
  dependencies. Separate independently reusable packages from Developer-specific
  instructions or orchestration and from capabilities that belong in the host.
- File, namespace and external-service access it needs; supported runtimes and
  execution surfaces; errors, useful outputs and test/acceptance evidence.
- Versioning, packaging/README/documentation, publication needs, owner and delivery
  order. Mark prerequisites and reuse opportunities before creating build tasks.

The inventory should evaluate these areas without assuming one package per row
or forcing all six Component kinds into the Agent:

| Area to assess                    | Planning questions                                                                                                                                                    |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Discovery and inspection          | What Tools/contracts expose authorized package search, exact manifests, standards, dependency inspection and current support without fabricating capability?          |
| Workspace authoring               | What is needed to inspect/edit files, create definitions and necessary Tool code, preserve user changes and expose reviewable results?                                |
| Validation and execution          | How will real CLI lint/install/package/test/preflight/run operations be invoked with structured results and correct workspace/runtime boundaries?                     |
| Knowledge and instructions        | What versioned standards, CLI/SDK guidance, authoring Skills or Instruction Profiles are useful, and how will they stay aligned with supported contracts?             |
| Orchestration and continuity      | Which Loop/Agent composition, project state and optional Memory Blueprints are needed? Which gaps require the separate Harness prerequisite rather than another Tool? |
| Optional distribution and sharing | What Tools/contracts cover authorized publication, actual receipts and existing Card snippets? Which repository/README changes remain separately chosen actions?      |

The next stage should leave a traceable list of existing packages to reuse or
update, new packages to create, host changes to scope separately, dependency order
and acceptance criteria for each. A single broad “build Developer” task is not a
sufficient implementation plan. Validate the resulting composition through a
meaningful user-owned creation task, not just independent Tool happy paths.

## Card decision: reuse delivered infrastructure

The earlier Card investigation was resolved by implementation, not deferral.
Current behavior supersedes the investigation's original outer-canvas treatment:

- The reusable interactive Card and PNG share presentation/model foundations.
  The PNG fills a fixed **1200 × 630** canvas without outer margin; rounded corners
  are transparent. Export branding stays inside the PNG and is omitted from the
  interactive React Card. The image has no functioning copy controls.
- A public image has the form
  `https://agentpackagemanager.com/packages/<package-id>/<latest-or-exact-version>/card.png`.
  `latest` follows the highest eligible stable version; a concrete SemVer pins
  one version. The printed command identifies the concrete displayed version.
- An Agent detail destination has the form
  `https://agentpackagemanager.com/agents/<package-id>/v<latest-or-exact-version>/overview`.
  Thus image `latest` pairs with detail `vlatest`; exact versions pin **both**.
  Reuse the existing snippet generator rather than inventing a parallel URL format.
- Agent component pills indicate authored direct kind presence, without counts.
  They are not a resolved graph or a guarantee of execution. Installs/stars are
  package-wide totals; signature presence and declared standard are not local
  verification or safety certification. A Registry sharing Card is not an A2A
  protocol Agent Card.
- Eligibility must be anonymous and live, even for signed-in owners and warm cache
  or conditional requests. Private/missing/ineligible subjects get generic missing
  behavior. External image proxies can retain old public pixels; origin withdrawal
  does not erase earlier third-party copies. GitHub/Camo is eventually current.
- Backend images and selected-version OG previews also support other artifact
  kinds, with correct labels. The interactive **Share this Agent Package** UI and
  the proposed Developer README action concern Agents. Do not add Agent
  composition pills or Agent-only commands to declarative Components or Templates.
- `?variant=thumbnail` produces the existing simpler **1200 × 1200** identity
  thumbnail for search. It is distinct from the full README/social Card.

The existing image service already bounds rendering/cache work and uses normal
public-read limits; its exact tuning is operational configuration, not a promise
of catalog-wide crawler capacity. Do not add a second renderer, custom image
editor, authentication bypass or crawler exemption as part of assisted creation.

**What remains future work:** deciding how the Developer presents the existing
Registry link and Card snippet after optional publication, whether and how it
proposes a README edit, and how the user chooses latest versus a pinned version.
That orchestration belongs to the subsequent AgentPM Developer stage. Public
Card rendering, existing snippets and Card UI are already implemented. A broad
public docs refresh belongs to the later docs work, not this handoff.

## Documentation v0.2 and future AgentPM Developer Knowledge sources (M17A handoff)

**Planning boundary, December 12, 2026:** Stage 2 Release Band 6 M17A–F is building a general-purpose public Knowledge package, **not** the AgentPM Developer assistant or its specialized Knowledge composition. The owner-selected documentation architecture is in `M17A_v0.2_information_architecture_DRAFT_2026-12-12.md` §§9–15, with source disposition in `M17A_documentation_content_audit_2026-12-12.md`, high-level documentation UI in `M17A_v0.2_docs_high_level_mock.html`, and independent architecture review instructions in `M17A_release_band6_review_brief_2026-12-12.md`. This brief remains a **future implementation handoff**, not an instruction to modify Harness or add Developer in M17.

**General public `@zack/agentpm-docs` v0.2 corpus for M17E (approved source selection, not yet built):** final published canonical v0.2 concept/guide/reference text, including _complete normalized Markdown exports_ generated from exact version-pinned Try/Template JSON guide recipes; pinned public `/agent-package-management` explanatory text (from `agentpm-dev/website/src/app/agent-package-management/page.tsx`); unchanged APDS 1.0.0 normative `README.md`, `manifest.schema.json`, `semantics.md`, conformance rule index/guide and curated representative cases from the exact immutable release; and a **small conditional** group of tested maintained example READMEs (`app-harness-minimal-agent`, `app-harness-sdk-host-node`, `app-harness-sdk-host-python`, `agent-app-devwork-python`, `app-harness-mcp-bridge`). Include any example only after its version, exact commands, source ownership and explicit redistribution permission/license are verified. The examples repository currently has no top-level LICENSE file; absence of a clear grant is an exclusion, not presumed permission. Do not bulk-embed test fixtures, raw JSX, author/publisher-owned Registry READMEs, historical v0.1 as if current, or private implementation/runtime data.

**Source precedence by question:** APDS pinned schema/semantics are normative for portable definition and behavior; version-qualified official v0.2 docs plus tested released CLI/SDK/Registry behavior explain AgentPM's actual supported product; the edition-pinned compiled recipe is the sole source for that tutorial's commands and expectations; the category explainer supplies conceptual framing; verified example material illustrates usage without overriding normative or product contracts. Correct same-scope conflicts **before** producing chunks/embeddings. Each included source must retain canonical URI/heading, source ID/role, Git commit or immutable release, exact version/recipe/manifest digest, content hash, compiler/transform revision, visibility and permission/license. A higher vector score is not a source-authority policy.

**Developer-specific future Knowledge sources to evaluate separately:** current and version-pinned CLI command/API implementation and machine result shapes; both SDK public APIs and typed contracts; selected maintainer-reviewed AgentPM examples, Templates, Skills/Profiles and authoring guides; APDS conformance/validation fixtures and generated source contracts relevant to the assistant; targeted Registry/Runner/provider detail when safe and necessary; workspace authoring/test automation patterns; optional approved internal operational references. Each needs freshness, licensing, access scope, confidentiality and duplicate/conflict gates. General public `agentpm-docs` is a helpful baseline but **not by itself a complete Developer tool plan**. No automatic ingestion of private source, no assumption that Developer sees images or runs UI clients, and no requirement that a future assistant use a new Runner or rewrite APDS.

**Implementation boundary:** M17E compiles/publishes the general Knowledge snapshot; later AgentPM Developer planning separately chooses its Knowledge/Tool/Skill/Profile/Loop graph, retrieval hierarchy, evaluation questions, explicit permissions and schedule for maintenance. The M17A source policy does not initiate Developer implementation or imply ongoing background monitoring.

### General-purpose corpus preparation handoff (December 22, 2026)

The `agentpm-docs` 0.1.2 candidate freezes 85 complete canonical v0.2 pages,
the static category explainer, pinned APDS 1.0.0 and its curated conformance
representation, and the five approved example guides. Its source plan,
collectors, chunker, embedding adapter, tests and retrieval evidence all live in
`agentpm-examples/knowledge-packages/agentpm-docs`. Publication and verification
through a clean Registry installation remain owner-gated; a local candidate is
not a published dependency for Developer.

Keep these requirements in the future Developer plan:

- Preserve per-source owner, access/redistribution basis, immutable revision,
  content hashes, public citation targets and applicable product versions.
  Separate general public content from private/internal material and specialized
  authoring sources. Obtaining a source does not authorize redistribution.
- Apply authority within its scope: APDS defines portable contracts; versioned
  product docs and supported implementation define product usage; an edition's
  compiled recipe defines its tutorial steps. Examples and category copy are
  explanatory. A high retrieval score cannot resolve a conflict or grant access.
- Freeze and verify sources before building; source or transformation changes
  require fresh content hashes and embeddings for changed text. Retain original
  normative files and complete JSON-guide exports. Do not replace immutable
  published Knowledge bytes or let live homepage selections mutate a corpus.
- Evaluate the future assistant with realistic multi-part questions, exact CLI
  commands, source conflict/version cases, missing credentials, inherited Skill
  Tools, optional/no-Loop definitions, and loader inspection versus execution.
  The current top-five suite records two broad-question misses and successful
  focused follow-ups. Nonempty results or keyword matches alone do not establish
  a correct complete answer; preserve failed probes and inspect citations.
- Decide source federation, refresh ownership, permissions, evaluation thresholds
  and whether query decomposition/reranking is useful in that separate stage.
  Stage 2 introduces no assistant, background reindexer, authoring UI or new
  retrieval infrastructure.

## Inputs a future implementer must obtain

| Input                                                               | Why it is needed                                                                                       | Starting source                                                                                                                                                                                                                   |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Supported APDS bundle and authored declarations                     | Correct kinds, dependencies, bindings, Loop semantics and validation scopes                            | https://agentpackagemanager.com/standards/agentpm/1.0.0 and https://github.com/agentpm-dev/cli/tree/apds-v1.0.0/standards/agentpm/1.0.0                                                                                           |
| Actual CLI/parser and structured outputs                            | Correct command syntax, failures, execution surfaces and version compatibility                         | https://agentpackagemanager.com/docs/latest/cli/init , https://agentpackagemanager.com/docs/latest/cli/lint , https://agentpackagemanager.com/docs/latest/cli/harness and https://agentpackagemanager.com/docs/latest/cli/publish |
| Registry search/read/install/publish contracts and namespace policy | Authorized reuse and distribution; exact versions and real receipts                                    | Existing Registry application/API and https://agentpackagemanager.com/explore                                                                                                                                                     |
| SDK and Runner capability contracts                                 | Supported loading/execution, preflight and host responsibilities                                       | https://agentpackagemanager.com/docs/latest/sdks/node , https://agentpackagemanager.com/docs/latest/sdks/python and https://agentpackagemanager.com/docs/latest/sdks/harness                                                      |
| Harness TUI/Session/Run and Memory implementation                   | Establish the continuity gap and any separately scoped Runner prerequisite                             | Current CLI Harness engine, TUI, provider/runtime and Memory sources; https://agentpackagemanager.com/docs/latest/cli/harness                                                                                                     |
| Current Templates and first-use configuration                       | Useful starting points without a hardcoded permanent example                                           | Current public selectors and the three guide routes above                                                                                                                                                                         |
| Existing Card/snippet implementation                                | Correct public eligibility, URL pairing, copy modes and image contexts                                 | https://agentpackagemanager.com/docs/latest/getting-started/sharing-agent-packages and the detail page's Share control                                                                                                            |
| User's project and intended outcome                                 | Inputs, intended execution, access scope, local/private/public intent and acceptance task              | Ask the user; do not infer credentials, authorization or publication intent from the idea                                                                                                                                         |
| Capability/package inventory                                        | Plan the new supporting Tools and other kinds, reuse/update candidates, host gaps and dependency order | Produce during the next ChatGPT planning session using the inventory requirements above                                                                                                                                           |

These are baseline inputs and public reference locations. Inspect current source
and `--help` before turning a conceptual step into a Tool/API call; do not invent
short-form commands. Current first-use guides require CLI 0.1.47+. The audited
checkout exposes `lint --apds` for validation scope, not `--scope`; the current
guides use plain lint. The manifest declaration still selects the standard.
No new schema or SDK contract is implied by this future brief.

## Candidate future acceptance criteria

These are proposals for the next stage's spec, not completed checks:

- A technically experienced newcomer can bring an original workflow and create a
  useful local artifact, with no mandatory tutorial clone, account or publication.
- The user can reuse an accessible Component and explain the resulting composition
  and bindings. All eight kinds remain correctly distinguished.
- A valid no-Loop Agent is accepted as a definition and is not falsely offered a
  guaranteed Harness run. Tool and Template paths use their actual surfaces.
- Real lint/install/test/preflight/run results distinguish definition conformance,
  Runner support and local readiness, with actionable failures and no invented
  security or trust score.
- Credentials and external actions are disclosed before execution; user data and
  secret values do not become manifest variables, logs or published payloads by
  default. Local edits and optional distribution are separate decisions.
- The same local work can remain private/local; a decision not to publish still
  counts as completion. A publish denial is reported without bypass or fallback
  to another namespace.
- Chosen publication uses real authorization/validation, produces a real Registry
  receipt and preserves prior released versions. The exact published version can
  be inspected.
- Optional public Agent sharing reuses current latest/pinned snippets with both
  image and destination consistent. Private/ineligible output never gets a
  fabricated public Card, even from a warm cache or owner session.
- A real feature destination is required before advertising Developer. Manual and
  Template alternatives remain available with keyboard/mobile-usable actions.
- The primary Harness/TUI experience supports the agreed iterative-authoring
  continuity contract. Follow-up, resume, new-session, changed-workspace and
  interrupted-action cases are tested without duplicate side effects or retained
  approvals leaking into changed actions. Any required Harness expansion has its
  own approved prerequisite scope; it is not concealed inside the Developer package.
- Tests directly hold the guards they name, including falsey/truthy configuration
  inputs, unsupported kinds and unavailable dependencies. Validate useful outputs
  against the user's task, not raw package or Tool-call counts.
- Stage 3's approved model-transport work demonstrates reasoning-enabled function
  calling through OpenAI Responses and verifies any equivalent capability added
  to another built-in provider. Existing transports remain compatible; context,
  approvals, privacy, usage and Session/Run boundaries survive the full Tool
  call/result round trip.

## Success signals and evidence limits

Useful signals include completion of the user's local task, successful repeat
runs, reuse of independently versioned Components, deliberate upgrades and
another authorized user adopting the result. Publication counts are only activity;
they do not establish utility, reuse, safety or market fit. Tool-call frequency is
not a universal success measure either.

Use existing privacy-approved analytics only where actually available. Decide
future measurement denominators, retention and consent in that stage; do not
collect prompts, credentials, consumer context or private package contents to
manufacture adoption metrics. Local-only success may be visible only through
voluntary feedback. No participant comprehension or demand result is established
by the current technical tests.

## Decisions still open for the future stage

1. Package and host integration for the intended Harness/TUI-first experience;
   which model/provider credentials and execution costs it requires. Other hosts
   are secondary possibilities, not a reason to sidestep Harness readiness.
2. Minimum supported authoring/Runner/SDK capabilities and how the assistant learns
   those actual contracts. Additional APDS standards/adapters require explicit
   support and planning rather than a universal-portability claim.
3. Which Registry and CLI operations become accessible assistant capabilities,
   their file/workspace boundaries, error recovery and preservation of user edits.
4. How it helps choose/create a compatible Loop, appropriate bindings and meaningful
   tests without overbuilding a simple local use case.
5. How optional execution, publication and repository/README changes are presented
   as distinct user choices, including private/local outcomes.
6. How existing Card snippets are surfaced and a latest/pinned choice is preserved;
   whether a proposed README patch is useful. No new rendering system is assumed.
7. How to measure actual reuse/outcomes with the existing privacy boundaries and
   what evidence would justify surfacing a Developer CTA.
8. Whether Explore should offer creation at zero results, after every search's
   results or both; how it preserves useful discovery and carries user-approved,
   editable intent into the creation journey.
9. The continuity design and effort: what existing Runs/workspace/Memory support,
   what host-managed state is needed, and whether a separately approved Harness
   prerequisite must precede Developer implementation. Include persistence,
   compaction, privacy, resume and compatibility acceptance criteria.
10. The complete supporting package plan: exactly which Tools and other kinds
    must be created or updated, what each owns, its contracts/tests/docs/publication
    work, and the dependency order alongside any separately scoped host changes.

Before implementation, turn these into a separate approved spec and scoped tasks.
Current implementation boundaries remain: the three first-use journeys exist;
assisted Developer creation is deferred; actual unfamiliar-user walkthroughs are
owner-scheduled and nonblocking. An absence of sessions is unverified evidence,
not a positive comprehension finding.
