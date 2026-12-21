# M17C Batch 9 — Checkpoint B

Date: 2026-12-20. Scope: the six SDK/Harness reference pages. A remains
owner-approved. The owner approved Node SDK API, Python SDK API, Harness SDK API,
SDK package discovery and Harness configuration, then explicitly approved full
Checkpoint B, including the final Harness protocols refinements, on 2026-12-20.
C is unstarted and awaits separate authorization. The results below describe the
verified baseline and subsequent refinements; owner visual/editorial acceptance
is recorded separately from independent full-batch review and hosted CI.
The local edition remains protected/staged; public latest is v0.1.

## Review surface

| Sidebar page                   | Local preview                                                                                       |
| ------------------------------ | --------------------------------------------------------------------------------------------------- |
| Node SDK API                   | [/reference/sdk/node](http://localhost:3000/docs-preview/v0.2/reference/sdk/node)                   |
| Python SDK API                 | [/reference/sdk/python](http://localhost:3000/docs-preview/v0.2/reference/sdk/python)               |
| Harness SDK API                | [/reference/sdk/harness](http://localhost:3000/docs-preview/v0.2/reference/sdk/harness)             |
| SDK package discovery          | [/reference/sdk/discovery](http://localhost:3000/docs-preview/v0.2/reference/sdk/discovery)         |
| Harness configuration          | [/reference/harness-config](http://localhost:3000/docs-preview/v0.2/reference/harness-config)       |
| Machine and provider protocols | [/reference/harness-protocols](http://localhost:3000/docs-preview/v0.2/reference/harness-protocols) |

The two loader APIs group callables under Functions. Each has relevant
Parameters, Returns, Errors and Example subsections, followed by alphabetized
linked public type definitions. Return tables use one field per row and plain
linked type labels. The API sidebar includes these fourth-level subsections with
function-qualified accessible names. The reference
covers all six Component loaders, Agent Package loading, Memory contract loading,
metadata versus callable results, interpreter/environment/error behavior and
language-specific lookup. The shared discovery page owns workspace markers,
directory overrides, installed layouts, exact/range/latest/prerelease selectors,
lock roots and errors. It describes installed lookup, not remote resolution.

Harness SDK API covers both clients' initialization, preflight, Run/Session,
events/errors, registration state, typed providers, Hooks, approvals, cancellation,
cleanup and process helpers. Its alphabetized Types section provides 95 source-exact exported Node
declarations plus the client/error/Python JSON entries, with pinned Python
counterparts. Parameter and return tables link to these local entries. Constructor declarations and matched Node/Python examples
use the existing CodeBox switcher. The authored Markdown retains both
complete fences; SSR includes the alternate example in a no-JavaScript fallback.
No compiler contract or separate website-only data source was introduced.

The configuration reference replaces the large catch-all example with section
tables for all version-1 schema properties and nested variants, explicit runtime
defaults/precedence, 19 root-context JSON examples and validation limits. The
owner-requested 15 additional excerpts show where the table's fields belong in
the complete JSON structure; all 181 original table lines are preserved. Scopes
has its own section. Nineteen related definitions are nested under their parent
sections, including MCP imports/exports, Memory settings, provider descriptors,
Hooks, Knowledge, approvals and UI branding. Heading names and fragment IDs remain
unchanged by grouping, and the right navigation uses the existing indentation.
The protocols page defines the actual Harness machine/process-service envelopes,
methods, capabilities, semantic action variants, Hook/approval/provider payloads,
events/errors/timeouts/restarts, Tool machine, Knowledge query/embedding adapter
and MCP HTTP/lifecycle contracts. Practical guides remain linked destinations.

Owner-requested refinements include clearer matching compatibility and
environment/execution copy, a compact tested-version note instead of repeated
release qualifiers,
structured return descriptions and grouped callable/subsection headings in all
three APIs. Adapter documentation is explicitly deferred to the future adapters
stage at owner request; both LangChain sections are omitted. No adapter
implementation or extensive adapter work was added.

The constructor now explicitly distinguishes Node's options-object fields from
Python's keyword arguments, with a matching creation example and no constructor
Returns section. The separate `create` factory is prominently marked Node-only.
Callable signatures use language-toggle code boxes instead of long inline code;
39 original signature records and all 19 executable example pairs retain their
exact text. Node-only methods retain a single clearly labeled signature box.
Each callable begins with its short description, followed by signatures and
relevant Parameters/Returns/Errors/Example subsections.
Additional short examples cover Runs, Memory-operation errors, events,
registration, provider callbacks, Hooks, approvals, cancellation, cleanup and
process helpers; related methods link to shared examples. Harness configuration
describes omitted-field defaults without compiler/loader implementation detail.

## Source and runtime evidence

All SDK execution uses published **0.1.18** artifacts. Ten loader-source
comparisons match the npm source map and installed Python files. SDK and Harness
source pins, distribution metadata, CLI paths/hashes and runtime inputs are kept
in the evidence directories. Same printed CLI version is not used as proof of
byte parity. Schema/config/protocol source comparisons use the published CLI tag.

- [Loader/discovery verification and reproduction](assets/m17c-batch9-b/sdk/README.md):
  19 authored executable examples, strict TypeScript declarations/overloads and
  strict mypy on nine Python examples. Deterministic discovery and transport
  checks exercise precedence, prereleases, malformed metadata, missing inputs,
  environment, contract and real CLI timeout errors. Setup corrections and reused
  cached target receipts are explicitly labeled; they do not prove production
  release integrity or provenance.
- [Harness SDK verification and reproduction](assets/m17c-batch9-b/harness-sdk/VERIFICATION.md):
  62 published SDK tests pass with two optional external-workspace skips; 50 are
  machine/stream fixture tests and 12 use the actual CLI. Eighteen authored
  checks include strict typing, Python syntax, readiness, real local deterministic
  Runs, Hooks and approvals. Released-CLI cancellation passes in both languages.
  Reports and callbacks record actual execution rather than mocked success.
  The owner-requested expansion adds **16 example pairs**, each checked with
  strict TypeScript and executed in both languages: **32 runtime checks** comprise
  16 real-CLI cases, ten callback-transport fixtures, four process-helper cases
  and two constructor checks proving that creation does not spawn the CLI.
  [Expanded-example evidence](assets/m17c-batch9-b/harness-sdk/expanded-example-summary.json)
  records extracted snippet hashes and each case's boundary; it does not treat
  callback fixtures as full Knowledge/Memory backend integration.
- [Configuration/protocol verification and reproduction](assets/m17c-batch9-b/harness/README.md):
  243 focused native tests pass. Each released/candidate binary passes 45 config
  cases, seven machine requests and two real process-provider cases. The success
  case decodes the authored semantic action; the negative case rejects a version-2
  service response. Nineteen positive/26 negative schema fixtures and 13 parsed
  JSON/JSONL objects supplement runtime proof, not replace it.

The source audit corrected approval capability defaults/aliases, accepted wire
decisions, optional assistant content and all eight semantic action variants.
Python invocation timeouts are distinguished from general RuntimeError failures.
No SDK/CLI capability, schema, product dependency or production account changed;
model callbacks are deterministic and make no external/paid model requests.

## Integration verification

Final parent integration receipts are recorded in
[verification-summary.json](assets/m17c-batch9-b/verification-summary.json).
The complete web build, typecheck and modified-source lint/formatting pass.
The full web suite passes **1,277 tests / 155 files**; focused docs checks pass
**52 tests**.
Registry docs tests, including actual temporary-schema PostgreSQL, pass
**72 tests / 592 subtests**. Full SDK suites pass: Node **113 / 8 skipped**;
Python **114 / 8 skipped**. Optional/native fixture requirements are not treated
as passes for their skipped cases.

The complete six-page browser matrix passes **24 engine/viewport/JavaScript
combinations, 144 page visits**: Chrome, WebKit and Firefox; 1440, 768, 390 and
320 pixels; JavaScript on/off. It checks layout, headings/anchors, table readability,
navigation, syntax highlighting, exact selected-language copying, keyboard focus,
no-JavaScript alternatives and Chromium switcher axe checks. Final description-first
ordering and configuration excerpts additionally pass **18 combinations / 36
visits** across all three engines, 1440/390/320 pixels and JavaScript on/off.
These follow-up snapshots and refreshed SSR/Markdown receipts are separate from
the six-page matrix. The final scopes relocation passes four additional
desktop/mobile/JavaScript-on/off checks; all 19 configuration values are byte-identical
to the CLI-tested examples and pass schema validation again. Real VoiceOver and
native Windows/Linux execution are not claimed.

An early PostgreSQL idempotence check ran while draft files were still changing
and compared two source revisions. It was rerun after freezing sources; no
idempotence assertion was weakened. One sandbox-denied uv-cache access and local
socket checks were rerun with the required permission.

The expanded-example browser run caught a three-pixel horizontal overflow in
WebKit at 320 pixels: a long prose type link inherited the table's no-wrap rule.
No-wrap is now restricted to compact type labels inside scrollable tables;
ordinary prose links can wrap. A regression check and computed-style browser
assertions cover both behaviors. The original overflow assertion is retained,
with clipping-aware diagnostics. The final matrix includes the corrected page.
The production build runs in an isolated copy so verification does not interrupt
the active local preview. Existing unrelated lint/Browserslist warnings remain.

## Retention and boundaries

### Protocols readability follow-up

The five other pages are owner-approved and pinned in
[`owner-approved-five-pages.json`](assets/m17c-batch9-b/integration/owner-approved-five-pages.json).
The protocols page now opens with purpose/audience and four communication paths,
followed by concrete request, result, error, callback and event examples. Six
native disclosures retain the longer field catalogs and process-service failure rules. Both Node/Python consumer
pairs show the SDK call, corresponding machine operation and application result.
The boundary paragraph highlights all four paths, and partial-message examples
are described in plain language.

[Source and retention proof](assets/m17c-batch9-b/protocol-exchanges/builder-README.md)
retains all **121 original field/header rows and 20 original headings**.
**43 titled JSON examples** match actual captures or explicitly identified
contract fixtures. Selected-field examples are checked against their originating
messages rather than treated as complete frames. All four SDK fences pass strict
TypeScript checks and actual released-CLI execution: two successful Runs and two
typed readiness-error cases. Captures verify **14 positive control IDs and 14 host
callback IDs**; final prose changes preserve the executed fences byte-for-byte.

The MCP example corrects a factual error in the initial draft: CLI 0.1.48
advertises **2025-03-26**. The [actual local HTTP capture](assets/m17c-batch9-b/protocol-exchanges/mcp-capture.json)
confirms that response even when the client requests 2025-06-18. Metadata lookup,
notification 204, unknown-Tool/method errors and separate stdout events are
captured; the external GitHub Tool is never executed. Initial capture setup
incorrectly selected a filesystem-only Tool and then supplied a versioned filter;
the final capture uses a lock-selected identity and the actual versionless
`--tools` selector. It makes no production or model request.

The revised page passes **72 Registry tests / 592 subtests**, **1,277 web tests**,
**52 final docs checks** and **24 single-page browser combinations / 24 visits**
across all three engines and four widths with JavaScript on/off. Browser checks
open/close every disclosure with the keyboard, open hidden contract tables before
testing their focus/scroll access, verify exact SDK copying and no-JS fallback,
and retain the page-overflow assertion. The audit's initial attempt to focus a
closed disclosure's table was corrected without skipping those tables. Shared UI
code is unchanged by the protocols rewrite. Full B and protocols owner approval
are recorded; C has not started.

[Compiler audit](assets/m17c-batch9-b/compiler-audit.json),
[link inventory](assets/m17c-batch9-b/links.json) and
[78 primary historical sections](assets/m17c-batch9-b/historical-b-sections.json)
retain exact predecessor text/hashes and semantic fragment destinations. The
migration ledger records current API ownership and corrections. A's named B
deferrals for Harness configuration, machine/service payloads, Knowledge embedding
adapters and MCP messages now have substantive references. Full Knowledge/Memory
formats, environment, release and Registry contracts remain assigned to C/D.

All 58 archived MDX files, 59 routes and 715 fragment aliases remain. Starting
source hashes prove approved A and other non-B content unchanged. Eleven Reference
scaffolds remain in C/D. Existing recipe, public/latest and staged-preview
boundaries remain unchanged; no public edition promotion occurred.

Python package metadata declares 3.10 but the published eager imports use typing
names introduced in 3.11. Python 3.11 execution is verified and documented;
3.10 was not executed or fixed here. Native platform coverage and hosted CI remain
separate evidence. B owner approval is recorded; C/D/E, independent full-batch Claude review
and hosted CI remain open. Stop before C until the owner authorizes it.

## Final newcomer pass and release-band planning

The owner-requested final protocols pass makes 36 wording/definition edits and
two relocations: it defines Run/Session, action proposals and Hooks; replaces
implementation jargon; removes internal testing-process notes; and puts detailed
control errors and process-service timeout/restart rules in disclosures.
[Editorial dispositions](assets/m17c-batch9-b/protocol-exchanges/parent-newcomer-review.json)
record every change. All fenced code, JSON values and table rows remain unchanged
by this pass. The four previously executed SDK fences still match their runtime
receipts byte-for-byte. The source audit checks all 43 JSON examples and retains
all 121 original rows within their original sections, plus all 20 original headings.

Release Band 6 now explicitly includes full-documentation newcomer clarity,
editorial relevance and structured-example/message-direction audits. Findings and
proposed broad cuts go to the owner for decisions before Knowledge source freeze;
the current permission only covers this protocols page. These release-band tasks
remain unchecked, and the five other approved B pages stay byte-identical.

Final receipts: [protocols-newcomer](assets/m17c-batch9-b/integration/protocols-newcomer/)
contains the 52-check docs result, clean typecheck, prior 72/592 Registry result,
local preview reconciliation and eight visits per browser engine (24 total).
Those final browser visits cover all six disclosures at 1440/768/390/320 pixels
with JavaScript enabled/disabled. Compiler/fixture digest is
`fbb87f0e6365950ba26d99c77c2f6043acfb2a03aae82589694ffece457f0e2c`.
The prior full web/native/SDK runs remain baseline evidence; unchanged code fences
are checked against their execution hashes rather than claiming another runtime run.

## Owner-directed union-display correction — 2026-12-20

Corrected 18 inline-code pipe entities on Python SDK API and two escaped entities
in Harness SDK API links to Markdown-escaped pipes. Original B approval hashes
remain in acceptance receipts alongside explicit before/after amendments; only
union spelling and formatter whitespace/table alignment changed. All 43
DocsPlatform tests pass, including rendered union text and intact table columns.
Modified-test ESLint and native Prettier pass; fixture exports and staged preview
are refreshed. This is not a new visual acceptance claim. C approval is preserved;
D remains unstarted.
