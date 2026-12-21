# M17C Batch 9 — Checkpoint C

Date: 2026-12-20. Builder work is complete for C only. Owner visual/editorial
acceptance passed on 2026-12-20. A/B approvals are preserved; D is unstarted. Public
latest remains v0.1, and v0.2 remains a protected staged preview. Nothing was
committed, pushed, published or promoted.

## Review surface

| Page              | Local preview                                                                            |
| ----------------- | ---------------------------------------------------------------------------------------- |
| Manifest          | [Manifest](http://localhost:3000/docs-preview/v0.2/reference/manifest)                   |
| APDS              | [APDS](http://localhost:3000/docs-preview/v0.2/reference/apds)                           |
| Tool execution    | [Tool execution](http://localhost:3000/docs-preview/v0.2/reference/tool-execution)       |
| Knowledge formats | [Knowledge formats](http://localhost:3000/docs-preview/v0.2/reference/knowledge-formats) |
| Memory contracts  | [Memory contracts](http://localhost:3000/docs-preview/v0.2/reference/memory-contracts)   |
| Loop contract     | [Loop contract](http://localhost:3000/docs-preview/v0.2/reference/loop-contract)         |

The six scaffolds now contain substantive references. The existing Component and
Run guides remain their how-to destinations. No normative APDS file, schema,
SDK contract or runtime behavior was changed.

## Manifest presentation and source ownership

The immutable APDS manifest schema supplies the field catalogs. The evidence
helper writes ordinary, complete authored MDX; it is not a product generator or
validator. The Registry still compiles that same MDX to headings, search text and
Markdown. There is no website-only field dataset or separate agent reference.

Shared identity stays visible. Eight sections show only the selected kind after
enhancement, defaulting to Agent Package. All eight kinds and complete minimal
examples remain in SSR/no-JS and Markdown. A native labeled select, live status,
exact CodeBox copying and existing disclosures use the shared docs style.

Owner-requested refinements include:

- A prominent link to the normative schema under `apds-v1.0.0`, alongside the
  `standard` versus editor `$schema` distinction.
- Environment grouped with Tools because its invocation behavior is Tool-specific,
  while explicitly acknowledging that the schema accepts it on other kinds.
- A sticky chooser with a distinct background, border and shadow. Kind changes,
  linked types and TOC targets account for the global header, compact docs header
  and measured chooser height.
- Named types linked to their actual compiler-owned heading IDs, including nested
  references. Navigation reveals the correct kind and opens ancestor disclosures
  before native fragment navigation. Hash changes also reveal their targets.
- Short kind introductions that retain semantic distinctions rather than repeating
  required fields. Missing schema descriptions have useful field explanations;
  no “See the field type below” filler remains.
- Distinct accessible names for field-table scroll regions. The initial axe
  follow-up caught repeated generic region names; the final Chromium scans pass.

The old staged scaffold remains readable during a preview/content update instead
of being passed to the complete-reference selector. Six focused selector tests
cover source/SSR parity, all kind choices, shared fields, initial fragments,
external TOC/hash navigation, malformed fragments, disclosures and sticky offsets.

## Contract content

APDS links the immutable schema, semantics, rule index, conformance corpus and
Runner observations. It preserves stored manifest versus archive bytes,
legacy/unsupported handling, validated evidence, evaluation levels and current
dependency resolution versus historical lock/integrity evidence.

Tool execution retains all seven historical JSON Schema examples as parseable
root excerpts. It defines strict process stdin/stdout/stderr/exit and schema
checks, environment precedence and managed Python isolation, interpreter/timeouts,
output limits, result versus application failure, and qualified SDK compatibility.

Knowledge formats covers documents, JSONL records/source linkage, raw little-endian
float32 rows, embedding identity, local-index version/freshness, hashes and
provenance. A source-extracted two-row synthetic corpus is actually built and
queried; it does not claim semantic retrieval quality or a paid provider call.

Memory contracts covers the logical envelope, exact scope/type/version pairing,
model/retrieval distinctions, source schemas/governance, generated schemas/index
and build metadata, retention and lifecycle authority. The source-extracted record
passes its actually generated schema; invalid variants fail.

Loop contract covers exact phases/outcomes/transitions, graph reachability,
terminals, bindings versus access, steps, checkpoints and failure policies. Source
fixtures reject invalid destinations, duplicate/missing outcome transitions and
incomplete failure policy. Runner configuration remains separate.

## Verification

See [machine-readable summary](assets/m17c-batch9-c/verification-summary.json),
[runtime receipts](assets/m17c-batch9-c/runtime-receipts.json),
[compiler/scope audit](assets/m17c-batch9-c/compiler-audit.json) and
[source register](assets/m17c-batch9-c/source-register.json).

| Check                                       | Result                                                        |
| ------------------------------------------- | ------------------------------------------------------------- |
| Registry docs/compiler/DB/integration tests | 82 passed; 592 subtests                                       |
| Final source-specific contract tests        | 10 passed                                                     |
| Full web suite                              | 1,283 passed / 156 files                                      |
| Final focused docs/selector checks          | 58 passed                                                     |
| Native Tool runner tests                    | 24 passed                                                     |
| Native Knowledge tests                      | 38 passed                                                     |
| Native Memory tests                         | 36 passed                                                     |
| Released CLI fixture commands               | 54; includes 21 expected failures                             |
| Generated Memory record validation          | One valid example; six rejected variants                      |
| Typecheck / lint                            | Pass; five pre-existing unrelated lint warnings               |
| Production build                            | Pass in isolated working-copy snapshot                        |
| New API test quality hooks                  | Black, isort, flake8, mypy, pylint, bandit and pyupgrade pass |
| Evidence helpers                            | Black and Ruff pass                                           |

The 54 CLI commands include scaffold setup, all eight exact authored standalone
strict checks, all eight supplied-content packaged checks and the recorded build,
inspection, query and negative cases. The released CLI path/version/binary hash is
recorded separately from the candidate native tests. Initial strict examples
without the optional editor hint warned; final examples include it and pass strict
lint. No Registry package installation or publication is implied by local fixtures.

Browser baseline: all six pages pass **24 engine/viewport/JavaScript combinations,
144 visits**, using Chromium, WebKit and Firefox; 1440/768/390/320 pixels; JS on/off.
The final manifest follow-up passes the same **24 combinations / 24 visits** after
linked definitions, copy and accessible-name changes, with zero Chromium axe
violations. It checks every kind's exact copied JSON, shared content, heading
clearance, open disclosures, native keyboard/focus and table scrolling. Both
language and complete-text behavior of the other references remain unchanged.

[Mobile sticky chooser](assets/m17c-batch9-c/integration/manifest-sticky-tool-390.png)
and [desktop chooser](assets/m17c-batch9-c/integration/manifest-sticky-tool-1440.png)
are source-backed screenshots. The production build runs outside the active
preview's `.next`; its initial sandbox attempt could not fetch the existing Google
font, and the permitted-network build passed. This did not add a font dependency.

Final refinements to the `agentpm lint` link label, vector-mode conditional guidance
and Tool introduction change no command/example value;
the compiler/export check and local preview are refreshed after it. Broad earlier
test receipts and final follow-ups are recorded separately, rather than claiming
all runtime checks reran for each wording edit.

## Retention, risks and pending acceptance

The source audit holds all six approved B pages byte-for-byte, 58 archived MDX
files, 59 legacy routes and 715 fragment aliases. All C links compile and their
code bodies remain in complete Markdown. Five D reference scaffolds remain. The
migration ledger records retained material and the APDS global-search/UI details
that stay in the existing shared shell rather than being repeated on this page.
The separate full-corpus factual/newcomer/relevance review remains in Release Band 6.
The owner also requested and received a planned full-doc kind-badge consistency
audit there; this does not authorize changing other approved pages now.

Native execution was on macOS. Browser automation is not native Windows/Linux
execution or manual assistive-technology acceptance. The selector is progressive
enhancement and the native no-JS reference retains every kind; explicit owner
review of its presentation remains required. Full C visual/editorial approval,
independent full-batch Claude review and hosted CI remain pending. Do not begin D
until separately authorized.

The owner subsequently requested `entrypoint.env` in the Tool execution excerpt.
The non-secret `OUTPUT_STYLE: "detailed"` addition parses and passes standalone
APDS evaluation when combined with the minimal Tool identity.
[Follow-up receipt](assets/m17c-batch9-c/tool-env-followup.json) records this
illustrative declaration check; no execution of an unspecified Tool is claimed.

## Knowledge layout follow-up

At owner request, the mode layout table is split into context and vector tables,
each linked to its matching `agent.json` excerpt. Both excerpts state
`kind: "knowledge"`; source paths match their tables. The vector excerpt includes
its complete corpus and embedding declaration. A separate generated-index excerpt
connects `indexes[].path` to its `metadata.json`; optional provenance is described
separately because either mode can declare it. Existing format/metadata details and
primary anchors remain.

The verifier now consumes both actual authored declarations for CLI builds and
compares the generated index declaration to the shown output. All 54 local CLI
commands (21 expected failures) pass, including the vector query. Eleven source
contract tests and 41 web DocsPlatform checks pass; the new layout/declaration
consistency test runs through the existing CI test module. API quality hooks and
helper Black/Ruff pass. These follow-up checks cover the revised content; no
additional browser-matrix or manual acceptance is inferred. Preview and complete
Markdown exports are refreshed.

## Memory walkthrough and Loop follow-up

The owner requested a connected Memory example rather than detached reference
tables. A fictional reading app now follows two authored files (`agent.json` and
`schemas/user-preference.schema.json`) through strict lint, contract build and
inspection, generated index/schema/build metadata, then a matching scoped record.
All existing governance, retrieval, lifecycle, retention and failure details remain
next to their relevant stage or in the final additional-policies section. The
stored record is explicitly illustrative; build does not create a backing store.

The exact two authored code fences were copied into a temporary directory and
executed with released CLI 0.1.48. Shown generated values match actual build output;
full evidence is in `memory-walkthrough-capture.json`. The repeatable verifier now
includes 55 CLI commands (21 expected failures), including generated-output and
record validation. The CI source test also holds Blueprint/schema/record linkage.

Loop's phase example now declares `ready` explicitly and transitions on it. The
`outcomes` table row explains that omission supplies implicit `complete`. Root
`phases` is an array of objects with unique IDs; phase access is nested under
Phases and outcomes in the document and TOC. The closing CLI link is `agentpm lint`.

Thirteen source contract tests, 52 docs rendering/SSR tests, the full compiler/link/
Markdown audit, API Python quality hooks and helper Black/Ruff pass. The two changed
pages pass Chromium at 1440/390 pixels with JavaScript on/off (four combinations,
eight page visits). Preview is refreshed; owner C approval remains pending and D
is unstarted. Earlier broad-suite receipts remain baseline evidence, not claims
that those suites reran for this follow-up.

**Checkpoint C owner acceptance (2026-12-20):** Owner approved all six references
and the manifest explorer. [Source-pinned acceptance](assets/m17c-batch9-c/integration/owner-approved-checkpoint-c.json).
D remains unstarted pending separate owner authorization. Independent full-batch
Claude review and hosted CI remain pending; this records approval only, with no
additional test execution or public promotion.
