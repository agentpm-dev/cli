# M10A — D17 specialized inspection mapping

Builder design recorded before implementation, 2026-11-28. Independent review,
CI and owner visual acceptance are pending. This implements M10A only.

**Owner cadence update:** On 2026-11-28 the owner requested one kind at a time,
with visual feedback before the next. Tool, Skill, Knowledge and Memory Blueprint
are visually accepted. Instruction Profile is the current authorized checkpoint.
Loop, Template and Agent Bindings remain held; their rows below are planned mappings.

Authority: spec §§9–10, the owner amendments in tasks, the four approved HTML
references under `assets/mocks/chatpgt-updates`, and the adjacent handoff (§3.2,
§6–7). The HTML implementation comments are part of that reference; their
captured inventory is in `assets/m10a/mock-notes.json`. Existing D21 tokens,
identity marks, header/footer and package detail frame are reused.

| Kind                | Primary areas and layout                                                                                                                                                          | Authoritative selected-release fields                                                                 | Preserved reference tabs/actions                                                                                                                                                                                                                 |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Agent               | Existing Composition and Execution retained. Bindings becomes a narrow open authored inspector with divided field rows and native collapsed phase rows.                           | Existing authorized inspection, raw bindings, resolved identity links only when unique.               | Overview/Examples/Readme/Health & Security/Bindings; exact phase/source jumps.                                                                                                                                                                   |
| Tool                | Interface and Runtime & Execution. Rich schema trees and neutral output variants; source schemas disclosed. Stack complex content, never squeeze nested schemas into fixed cards. | `manifest.inputs`, `outputs`, `entrypoint`, `runtime`, `environment`.                                 | Install, direct `agentpm run`, SDKs, Readme, existing Security. Input candidates are validated by pinned Ajv 8.17.1 against their actual Draft 2020-12/draft-07 schema; bounded or unsupported contexts use input-file fallback. No Harness CTA. |
| Skill               | Instructions & Resources first, Tool Dependencies second; compatibility is advisory.                                                                                              | `skill.entrypoint`, references/scripts/compatibility, declared tools and exact resolved Tool DTOs.    | Manual and distinct README routes retained; no automatic script execution.                                                                                                                                                                       |
| Knowledge           | Content & Documents, Retrieval Configuration; context/vector modes retain separate meaningful facts.                                                                              | `knowledge.documents/context/corpus`, embedding/indexes/retrieval/provenance.                         | Inspect/query/SDK instructions, author README. No implied backend or local index readiness.                                                                                                                                                      |
| Memory Blueprint    | Spaces & Record Contracts, Lifecycle Operations preview; full lifecycle/governance remains reachable.                                                                             | `memory.scopes/record_types/spaces/operations`, build/index metadata.                                 | Record contracts and Lifecycle tabs retained. Direct spaces and operation targets/triggers remain distinct; no automatic execution claim.                                                                                                        |
| Instruction Profile | Identity & Guidance, Constraints & Compatibility, with existing audience/communication details.                                                                                   | `profile.identity/objectives/principles/audience/communication/boundaries/constraints/compatibility`. | Install/load/README; requirements remain authored advisory declarations.                                                                                                                                                                         |
| Loop                | Phases & Transitions using the existing validated nonlinear Loop model; Access & Execution Policies.                                                                              | `loop.entry_phase/phases/transitions/limits/checkpoints/error_policy`.                                | Phases reference tab and README retained; no standalone Runner CTA.                                                                                                                                                                              |
| Template            | Project Structure; Variables & Entrypoints; included package refs remain exact or visibly unresolved.                                                                             | `template.use_case/stack/execution_surfaces/files_root/variables/dependencies/entrypoints`.           | `agentpm new` stays primary, explicit author next steps, README; never treated as Agent or Component.                                                                                                                                            |

All seven remaining kinds adopt the existing open identity / variable At a Glance /
full-width Get Started / independently docked identity + tabs structure. Facts are
selected-release structural data, not identity popularity or invented zeroes.
Namespace attribution uses the handle. Selected publication time is shown only
from selected-release evidence; latest stable metadata cannot stand in for it.
Source moves after primary inspection, preserving full authored JSON and separate
frozen APDS links. Unsupported definitions retain source without substitute
current-standard interpretation. Shared 0.1.36 tolerance guidance is reused.

No new manifest fields, SDK contracts, schema or execution protocol. Full
Health detail and per-artifact trust/scan UI remain M10B. Current Security remains
functional and reachable under the new frame. Owner visual feedback on 2026-11-28
pulls the read-only selected Tool `python_resolution` serialization and Overview
resolved-environment inspection into this Tool checkpoint. It reuses the frozen
resolution validator, returns null for absent/invalid records and adds no migration.

## Tool checkpoint implementation choices

- Reuse `PackageDetailFrame`, `DetailHeaderLayout`, `HeroBand`, existing identity
  marks, shared kind tones, CodeBox and 0.1.36 compatibility disclosure. Other
  kind routes retain their original code until reviewed one at a time.
- Ajv is a small explicit runtime dependency for a load-bearing validation claim;
  a bespoke incomplete JSON Schema validator was rejected. No schema fetching,
  default insertion or coercion. Schemas/candidates are bounded; refs, regexes,
  unknown drafts/keywords/formats fall back to user-supplied input-file guidance.
- Whole input-schema examples are author-provided; assembled field defaults,
  enums and description placeholders are schema-derived. CLI input syntax is
  unchanged. macOS/Linux and PowerShell 7.3+ use separate literal quoting.
- The header never substitutes latest publication time for a selected release.
  Current Tool DTOs do not supply that timestamp; it remains unavailable here.
- The Tool Overview now consumes existing version-bound Health projections for
  concise evidence, preserving unknown/legacy states and visible Registry attribution.
  The dedicated Health tab remains M10B. Recorded Python pins are available in
  Runtime & execution; declared requirements remain separate from resolved pins.
- The Run command uses an inline shell selector for macOS/Linux or PowerShell 7.3+;
  a duplicate other-shell disclosure was removed after owner feedback.

## Skill checkpoint — design before implementation

Use handoff §3.2 and the Tool HTML’s shared shell/action/primary-inspection notes.
Reuse the accepted Tool frame with the existing rose Skill token and two-part
Skill identity mark. Overview leads with Instructions & Resources (actual
`skill.entrypoint`, references and scripts) and Tool Dependencies (authored selectors
plus a unique exact match in the authorized current Health graph). Full authored
instructions stay in Manual, distinct author README stays in Readme. Neither
is rewritten. Compatibility runtimes/model families/environments remain advisory
metadata after those primary areas. Full source and concise version-bound Evidence
follow; full Health & Security redesign stays M10B.

Install → Read & bind (Manual/docs links) → optional SDK loading, never direct Skill
execution or automatic script execution. Facts count declared Tool references,
references and scripts only when those fields exist. Missing/invalid metadata
does not inherit the fetcher’s historical SKILL.md fallback. Unsupported standards
retain source without a substituted interpretation. Exact dependency links require
a complete authorized graph and a unique matching version/route identity; private,
ambiguous or inconsistent resolution stays unavailable. Layout stacks on narrow
screens; long resource paths wrap, long dependency lists remain readable.

Skill owner refinement: distinguish Declared selectors from Resolved exact versions
in dependency rows. When both identify the same exact version, render one linked
identity, labeled Declared & resolved. The shared legacy Source action uses the
normal View APDS specification label/style with an explicit legacy compatibility
qualifier, including on the accepted Tool page.

Skill visual refinement: remove the secondary Get Started caption; label the existing
Manual route Instructions; box Compatibility hints beneath Tool dependencies in the
same column. Omit the dependency panel for absent/empty declared Tool lists, retaining
unavailable feedback for malformed declarations. Keep compatibility visible without
Tools and preserve existing route/API names.

## Knowledge checkpoint — design before implementation

Follow handoff §3.2/§3.3 and the approved Tool shared-shell/primary-inspection notes.
Reuse the accepted shell, actual Knowledge cylinder identity and fuchsia token.
Overview’s primary reading order is Content & Documents then Retrieval Configuration.
Context bundles show their declared documents, roles/descriptions/content types,
recorded bytes and hashes; vector bundles show chunk/source paths/counts/hash.
Retrieval preserves embedding ID/provider/model/dimensions/metric/normalization,
vector path/count/hash, indexes (including embedding ID and generator), chunking
and retrieval defaults. Build provenance stays below the primary inspection areas.
Full selected source and concise Evidence remain secondary; README stays author-owned.

Use raw selected manifest metadata rather than the fetcher’s legacy context-mode
fallback. Missing counts/normalization/strategy stay unavailable, never fake zeroes,
false or a default strategy. Unsupported or unknown modes retain source without a
substituted context/vector interpretation. Declared metadata is not local freshness,
index provisioning, successful retrieval or cryptographic verification.

Install → Inspect (plus Query only for declared vector mode) → SDK loading. Reuse
actual CLI syntax and existing SDK loaders. Query requires a compatible caller-supplied
vector; no embedding provider or backend is invoked by the website. Layout adapts
to document/index density and long paths, with progressive disclosure. Scope is
Knowledge only; preserve accepted Tool/Skill behavior and the remaining kind routes.

Knowledge density choice: compact context bundles use two primary columns. Vector
corpora and long document sets use stacked primary panels; vector metadata groups
reflow inside the full-width panels. This avoids squeezing the large embedding/index
record into the simple Tool mock’s fixed geometry. Provenance stays below primary
inspection and above Evidence, with author/build data separate from Registry checks.

Provenance visibility refinement: preserve Build provenance even when absent,
showing Not declared for the selected version. Never copy builder/timestamps from
another package or version. The owner’s inspected m5b Knowledge fixture declares
no provenance; the older manually curated example packages do.

## Knowledge hierarchy experiment — owner revision, 2026-11-28

The owner agreed with ChatGPT that the first Knowledge candidate reads too much
like a formatted manifest. Explore a document-led Context layout and semantic
corpus/retrieval Vector summary before adopting the revision. Keep shared identity,
Get Started, At a Glance, tabs, Evidence and Source. Move paths/hashes/provenance
to progressive disclosure and omit undeclared optional values from the primary view.
[HTML experiment](assets/experiments/m10a-knowledge-overview/README.md) records
the variants, responsive/keyboard checks and the current API’s file-reader gap.
Production remains at the first candidate; no experiment approval is implied.
Live content exploration is demonstrated only with labelled samples; a scoped
authorized file reader is follow-up, not a capability invented by the mock.

## Knowledge semantic direction accepted — implementation refinements

Owner supplied ChatGPT’s final acceptance of the direction and requested the minor
refinements. Adopt the experiment’s hierarchy in production: document-led Context,
semantic prepared-corpus/retrieval Vector, and complete technical metadata in one
default-collapsed disclosure. The diagram includes only actual declarations; omit
the optional Indexes stage when no index is declared. No ghost or mandatory-four-stage
interpretation. Raw source and Registry evidence remain distinct from local readiness.

File controls must state their actual capability: current Context Details gives paths,
metadata and an explicit unavailable-content state; Vector uses View corpus files for
metadata-only access. Never use representative content in production. A future authorized
reader can supply real selected-version files, with the safeguards recorded in the experiment.

**Shared copy convention — owner clarification:** ordinary copy controls use the
existing overlapping-squares icon, change to a checkmark after success and then reset.
Keep an accessible name/status. Text labels are reserved for cases that communicate a
meaningful distinction, such as Tool environment variable Copy name versus Copy default.
Knowledge hashes follow the same icon/check/reset treatment and retain exact clipboard bytes.

For remaining kinds, explain the authored concept first and expose the full technical
contract second. This is a hierarchy principle, not a requirement to add a diagram or
force a particular panel count. Stop again at Knowledge for owner visual acceptance.

## Memory Blueprint checkpoint — design before implementation

Knowledge is visually accepted; the owner authorized Memory Blueprint next.
Reference: handoff §3.2–3.3, approved Tool HTML’s shared header/Get Started/primary
inspection notes and the accepted Knowledge semantic hierarchy principle. Reuse
the real Memory identity mark, teal kind/action tone and accepted shared shell.

Overview leads with Spaces & record contracts and Lifecycle operations: each space
teaches what it holds (model, scope, declared record types, retrieval modes), links
to exact indexed contract subjects only when unambiguous, and discloses capacity,
retention and append-only policy when declared. Scopes and record-schema declarations
remain secondary but inspectable. Lifecycle overview summarizes authored inputs,
outputs/targets and triggers; full operation policy remains on Lifecycle. Keep
small blueprints side by side; stack when actual space/operation density requires it.

Retain Lifecycle and Record contracts routes/tabs. Contracts keeps selected envelope,
content fields, field governance and complete packaged schema, with exact selected
version calls and unavailable states rather than guessed/generated contracts. Raw
manifest and recorded build metadata/hash inspection are secondary. Preserve safe
author README and existing Security body; full Health redesign stays M10B.

Use raw selected manifest and the existing supported Memory parser without inheriting
its empty-map failure fallback. Missing/malformed data is unavailable, not a zero-space
blueprint; unsupported standards retain source without current-standard interpretation.
No runtime/storage is provisioned or queried; lifecycle controls are inspection only.
Install → Inspect → SDK loading uses exact selected version. A configured compatible
Memory Runtime is independently required for storage, queries and policy enforcement.
Shared copy controls use icon/checkmark/reset; preserve exact clipboard values.

Stop after Memory Blueprint for owner visual review. Profile, Loop, Template and
Agent Bindings remain held. No schema, backend/SDK/CLI contracts or new runtime features.

### Memory visual feedback — contract and lifecycle refinement

Owner keeps the adaptive two-panel Overview, header, Get Started, Evidence and Source.
Record contracts now emphasizes Blueprint-authored content fields/type/required first.
Standard record envelope, contract file paths and complete schema begin collapsed.
Compact governance table combines classification/sensitivity and keeps persistence/
sharing alongside each field, including on mobile without horizontal scrolling.
Native per-field disclosure preserves exact escaped JSON Schema pointers for nested
properties/array items. False sharing reads Restricted, true reads Yes, absence remains
Not declared; a positive annotation does not override other restrictions. No bright
warning badges or runtime-enforcement claims.

Lifecycle gives the authored trigger greater emphasis. Conservative day/week/time
durations get a readable interval plus the exact literal (P14D → Every 14 days); do
not guess calendar lengths or invent scheduling guarantees. Complete operation JSON,
build/index JSON and schemas remain independently collapsed. No normative/schema
change or storage/runtime behavior is introduced. Memory visual acceptance is
complete; Instruction Profile was subsequently authorized.

## Instruction Profile checkpoint — design before implementation

Memory Blueprint is visually accepted; Instruction Profile is authorized next. Follow
handoff §3.2–3.3, approved Tool HTML’s kind-specific inspection/density comments and
the accepted shared shell. Keep the real Profile mark and cyan kind tone.

Overview leads with Identity & guidance: role, description, expertise, authored
objectives and communication posture. Audience, principles, detailed formatting/
vocabulary/adaptation remain inspectable through deliberate disclosure rather than
empty optional cards. Constraints & compatibility presents actual boundaries and
required/preferred instructions, plus meaningful declared compatibility hints. Keep
small sets side by side; stack for dense constraints/guidance. Omit an empty optional
second column and let identity/guidance use full width. All authored content remains
accessible; no generated persona, execution plan or prompt text is added.

Required/Preferred are author-intent strength, not enforcement or safety verdicts.
Compatibility true/false values remain explicit, omitted flags stay absent, and no
flag grants/bans a capability or certifies Runner readiness. Source and bounded
Registry Evidence are secondary. Preserve safe author README and stable routes.
Install → SDK loading only, with exact resolved version shared across header/Overview/
README. No standalone Run or invented Profile inspect command.

Reuse the existing Profile parser in an isolated manifest-data module, preserving
its exported schema. The internal frontend decoded Profile view may be unavailable
for malformed/future data while the authorized raw manifest remains available; no
HTTP/SDK contract changes or invented typed fallback. Unsupported standards retain
source without current-standard interpretation. Health unavailable does not hide root.

Stop for Profile visual feedback. Loop, Template and Agent Bindings stay held; full
Health & Security redesign stays M10B. No schema, backend, CLI/SDK or model execution.

### Profile implementation checkpoint

Implements the mapping above: optional sections disappear, long lists retain all
entries through native disclosure, dense guidance/constraints stack, and Source
retains unknown raw fields. Existing Profile parser export remains compatible;
only the internal decoded view becomes optional when parsing fails. Selected
release is resolved once per request for layout, Overview and README. Profile
compatibility false is rendered Not asserted; no readiness verdict is inferred.
Local verification is recorded in [Profile checkpoint](m10a-profile-verification.md).
Owner visual feedback remains pending; stop before Loop.

### Profile owner feedback refinements

Preserve the adaptive two-column layout. Principles move directly after Objectives,
before Communication, with a visible concise list and remaining entries disclosed.
Hide unasserted capability rows, retaining exact false/omitted distinctions in Source.
Only asserted expectations or minimum-context hints create compatibility inspection;
false-only hints do not create an empty optional panel. Where recommendations or
minimum context are present without asserted required capabilities, say No required
capability expectations declared. Keep the authored-expectation/runtime distinction.
Try a lightweight Use in an Agent Package documentation link under existing Get
Started actions, with an excerpt explaining exact dependency declarations and
versionless global/phase bindings; no third command panel or activation claim.
Owner visual feedback remains pending; stop before Loop.

## Loop checkpoint — design before implementation

Instruction Profile is visually accepted; Loop is authorized next. References:
approved handoff §3.2–3.3/§6 and Tool HTML’s embedded primary-inspection/density
notes. Retain real Loop identity, lime kind tone and the accepted shared shell.

Overview leads with Phases & transitions: reuse the validated, transition-aware
LoopView as a readable adjacency view instead of the old fixed-width SVG. Preserve
all phases/objectives, entry, actual outcomes/destinations, backtracks, checkpoints
and terminals; display order is not execution order. This is a standalone Loop
contract, so do not show Agent bindings, invented bound Components or local readiness.
Keep the existing Phases route as a deeper inspector with outcome descriptions,
exact access flags, raw phase/transition declarations and selected-version source.
Use full width for workflow reading; no forced pair of equally sized metadata cards.

Access & execution policies follows the workflow. Show declared access restrictions,
limits, checkpoint rejection routes and Tool/phase failure policy without implying
execution, permissions or scheduled approvals. Per-phase access is inspectable;
absent optional policy groups disappear. False flags remain explicit prohibitions;
true is permission within the Loop, with other authorization/support still required.
Direct Memory read/write restrictions remain distinct from separately bound operations.
Limits count phase executions/revisits, not Tool retries. Full source and qualified
Registry Evidence stay secondary; full Health redesign remains M10B.

Request-scoped inspection pins layout, Overview, Phases and author README to the
actual selected response version. The internal decoded Loop may be unavailable
when its raw shape is malformed/future; retain authorized raw source rather than
throwing away root content. Reuse the existing structural/graph checker, including
reachability and terminal guards; never infer an execution path for invalid graphs.
Install and SDK loading only; add a lightweight Agent-use docs link rather than an
invented Loop Run command. No schema, API/SDK/CLI, model or runtime changes.

Stop for Loop owner visual feedback. Template and Agent Bindings remain held.

### Loop owner feedback — summary versus contract inspection

The owner found the first Overview and Phases tab too similar. Overview now uses
open compact divided rows, phase/objective versus outcome destinations, rather than
duplicating the detailed boxed inspector. Entry, branches, self/back edges, terminal
identity and visible prohibitions remain; names link to exact phase contracts, while
destinations navigate within the summary. Long summaries disclose after six phases.
Phases retains full objective/outcome descriptions, exact access policies, approval
routes and collapsed raw declaration. The existing shared LoopView supplies that
inspector in standalone-definition mode without Agent bindings; Agent callers retain
their previous behavior. Access/execution summary stays below the workflow.

Owner also corrected the Loop Install action accent: both border and step number
now use lime. This is scoped to Loop; other accepted kinds remain unchanged.

### Loop final visual refinements

Owner feedback keeps the compact Overview and shared frame. Standalone Phases now
pairs each outcome ID, description and destination once, retaining implicit complete,
backlinks and full-width terminal destinations. Its collapsed access disclosure lists
only explicit flags; no declarations produce one qualified message, not four repeated
Not declared rows. True/false/omitted values remain distinct in raw source. Agent
LoopView behavior remains unchanged outside standalone-definition mode.

Retry copy counts additional attempts after the initial failure, uses Retry once for
one, and explains exhaustion as phase-failure policy, abort or handoff. Current examples
checkout is 3 phases/6 transitions/12 steps/no checkpoints; it is not a data source for
published detail rendering. A regression explicitly supplies a selected raw manifest
with 3/5/8/1 while leaving a stale decoded view at 3/8/16/1, then checks header facts,
actual destinations, limit and complete source agree with the raw selected manifest.
This checks rendering identity, not the historical publication contents of an unseen
screenshot. Loop owner visual acceptance remains pending; stop before Template.

## Template checkpoint — design before implementation

Loop is visually accepted; Template is authorized next. References: approved handoff
§3.2–3.3 and Tool HTML’s shared shell, primary-inspection, density and Template-specific
Get Started notes. Reuse the accepted shared frame and emerald token. Templates have
no existing generated package mark: retain their text identity, without substituting
a neutral category glyph or introducing the deferred folded-corner identity design.
Preserve display_name as authored project metadata alongside exact namespace/name.

Overview explains Project structure (use case, actual files_root, stack, intended
execution surfaces and declared included packages) then Variables & entrypoints.
No file listing/content API exists, so show the actual scaffold root, never a fabricated
project tree or preview. Variables retain description, explicit required/optional
and exact defaults including empty strings; they are generation-time non-secret
configuration, not runtime credentials. Dense lists disclose; absent optional groups
disappear. Use side-by-side on wide screens only for modest primary sections.

Retain all author entrypoint labels/commands in a secondary native disclosure with
shared icon/checkmark copy controls. Get Started uses exact selected agentpm new with
an explicit destination and author-labelled next-step commands. No Tool Run, Agent
install, SDK loadTemplate or Harness-ready claim. No commands execute in the browser.
Scaffolding, installation and successful execution remain separate states.

Included-package rows retain all seven dependency kinds and authored selectors.
Exact links require a complete authorized current Health graph and unique matching
selected identity/DTO; no arbitrary slug-only choice, hidden private graph or dropped
range. Template graphs may contain Agents and multiple transitive Loops, unlike the
Agent-only composition invariant, so do not broaden that existing checker. Keep
unknown/inconsistent/ambiguous resolution visibly unresolved, without partial details.

Reuse the existing Template parser in a pure module. Interpret raw selected metadata
without its empty-object failure fallback; malformed/future data retains complete
Source. Request-scoped root/Health pins layout, Overview and author README to the
actual selected response release. Shared source/spec/evidence/CLI floor stay consistent;
full Health redesign remains M10B. No schema, API/backend, CLI/SDK or runtime changes.

Stop after Template owner visual feedback. Agent Bindings and full M10A acceptance,
independent review and hosted CI remain pending.

### Template owner corrections during implementation

The owner identifies the approved folded-corner identity in Explore HTML's SHAPES.template
and explicitly authorizes it here, superseding the older D21 deferral. Port its exact
three paths/fold and vertical seeded gradient to TemplateBox in the existing identity
family. Use it in full/compact detail identity; no Explore/card redesign is pulled in.
Get Started shows only the first authored next-step command. A selected-version link
opens/focuses the full entrypoints disclosure below both sticky bars. Keep all other
authored labels/commands there, without an unbounded Get Started selector or execution.

### Template final visual/command refinements

Owner feedback renames Project structure to Scaffold overview, Included packages to
Declared dependencies and the developer-facing entrypoint headings/links to Suggested
commands. Keep `template.entrypoints` and the existing anchor ID unchanged. At a Glance
uses Suggested commands too. Natural-language display does not change APDS semantics.

Get Started uses the same explicit destination constant for creation and a copyable
`cd my-project &&` followed by the first authored command. This is macOS/Linux or
PowerShell 7+ chaining; failed directory changes must not run the command elsewhere.
The full disclosure preserves raw authored command bytes and explains the generated-
project working directory. Required variables distinguish destination-derived project_name,
a declared default and a still-needed value. Source confirms CLI precedence: explicit
--var overrides, then sanitized destination name for project_name, then ordinary defaults.
Template visual feedback, Agent Bindings, cross-kind final audit and review/CI remain pending.

## Agent Bindings completion — design before implementation

All kind visual checkpoints are accepted. Owner authorizes remaining M10A work and
Claude-review preparation. Use the approved Agent HTML's BINDINGS implementation-note
block and authored-inspector markup, plus handoff §6. Keep one shared detail frame.

Bindings becomes an open max-width authored inspector: consumer context (when present),
global field rows, native collapsed phase rows with kind-only indicators, named MCP
surfaces and complete source. Fine dividers replace nested panels. Reference text stays
versionless. Link only a unique exact identity from the complete authorized composition;
ambiguous names do not arbitrarily select a version. Never add inherited Tools to the
authored list. Direct Memory spaces and lifecycle-operation selectors remain separately
labelled; no operation execution or direct-access grant is inferred.

Empty groups disappear, including MCP; known authored empty phase keys may remain as
collapsed rows with honest scope text. Empty/missing bindings get a concise state and
full source remains available. Unsupported/malformed/unknown fields keep complete raw
binding JSON with explicit unavailable/partial-interpretation copy. Existing entry-first
phase discovery, unknown phase ordering, cross-tab execution/source links and sticky-
aware opening/focus remain. No schema, API, execution or SDK changes.

After this, audit all eight kinds' tabs/actions/source/README/identity/CLI-floor and
negative states, refresh consolidated tests/build/API/docs/static checks and source
pins. Health detail remains M10B; independent Claude review and hosted CI remain pending.


### Final Agent Bindings owner refinements

Retain the mock's explicit global applicability note. Count authored globally bound
Memory operation selectors for its explanation, with correct singular/plural copy;
three selectors produce the approved “These three Memory operations participate
globally” wording. Do not imply direct-space access or automatic trigger execution.
The execution-phase link remains inside each expanded phase, matching the HTML.
Kind labels use the squarer Execution Architecture corner treatment in this
inspector only; other shared category badges retain their existing treatment.
