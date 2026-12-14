# M17C Batch 1 integration and review handoff

Builder checkpoint: 2026-12-13. **Batch 1 complete: review, visual/editorial acceptance and CI passed; both PRs merged.**
This integrates [Registry PR #150](https://github.com/agentpm-dev/registry/pull/150)
and [CLI PR #141](https://github.com/agentpm-dev/cli/pull/141), without completing
M17C or promoting public documentation.

## Review locally

The running local Registry has reconciled the updated **staged v0.2** snapshot.
Use your existing authorized preview session:

- [Docs Home](http://localhost:3000/docs-preview/v0.2)
- [Agent Packages](http://localhost:3000/docs-preview/v0.2/concepts/agent-packages)
- [Artifact types](http://localhost:3000/docs-preview/v0.2/concepts/artifact-types)
- [Choose the right Component](http://localhost:3000/docs-preview/v0.2/concepts/choose-a-component)
- [Composition](http://localhost:3000/docs-preview/v0.2/concepts/composition)
- [Lifecycle](http://localhost:3000/docs-preview/v0.2/concepts/lifecycle)
- [Validity and readiness](http://localhost:3000/docs-preview/v0.2/concepts/validity-and-readiness)

The initial integration used local branches based on the exact PR heads. The
owner subsequently committed/pushed the changes, confirmed all CI passed and
merged both PRs into `feature/category-hardening`. Local Registry and CLI feature
branches are fast-forwarded to those observed merge commits. The builder did not
push or merge either remote PR. See [summary](assets/m17c-batch1/summary.json).

## Integration delivered

The actual M17B compiler accepts all six authored concepts and the small Home
update, all 86 canonical destinations and the complete 58-route migration map.
The source revision is `m17c-batch1-001`; **75 other pages remain unfinished**.
The Component chooser was already an authored representative page in M17B, so
this batch replaces six articles while reducing the scaffold count by five.

The website keeps the approved shared shell, Docs Home structure, sticky behavior
and source-owned navigation. Shared enhancements apply without content-specific
React forks:

- Exact bold kind names reuse **KindLabel/Badge**, the actual Trending card
  primitive. Full and compact labels retain their original words; badges stay on
  one line inside tables. No duplicate palette or hidden instructional JSX.
- Semantic diagrams present readable, responsive element lists plus explanatory
  text, relationships and source metadata. Elements are available to screen
  readers rather than hidden behind `aria-hidden`.
- The compiler previously exported diagram explanations/relationships but omitted
  element labels. It now preserves every element in Markdown and normalized search
  text. The edition compiler identifier advances to `agentpm-docs-edition-3`;
  guide recipes/compiler outputs and historical stored v0.1 pages are unchanged.
- Comparison tables have a focusable, labeled horizontal scroll region. Their
  first column stays on one line, other columns wrap, and shared headers have
  12px top padding. This treatment applies throughout the shared Docs renderer.
- Per owner feedback, the supplied-text/GitHub sentence was removed from Agent
  Packages. The other editorial prose is retained. The diagram's Knowledge/Loop
  labels now use the exact `devwork-maintainer-guide`/`devwork-triage-loop` names.

[Generated Markdown diff](assets/m17c-batch1/compiled-markdown.diff) compares all
seven pages against an isolated compile of the unchanged M17B source. The
baseline digest exactly matches the final M17B record. The [current source
index](assets/m17c-batch1/source-index.json) records actual headings/hashes.

## Technical and historical verification

Read-only production Registry requests verified exact `@zack/devwork-copilot@0.1.11`
and the named summarization Tool, triage Skill, maintainer Knowledge and triage
Loop releases. Its manifest equals the immutable first-run recipe capture. The
illustrative Tool/Skill JSON excerpt exactly matches the two authored dependency
arrays; it is not presented as a runnable standalone manifest. See
[published-source evidence](assets/m17c-batch1/published-source-check.json).
No installation, provider call, package publication or new runtime claim occurred.

The Node and Python SDK execution bridges both delegate to the CLI Tool protocol
(`run --machine --sdk-request`) independently of the caller language; CLI runtime
selection supports Node and Python. Source versions inspected are SDK 0.1.18 and
CLI 0.1.48. Actual local CLI help confirms Harness requires a Loop/configuration
and `--json` performs preflight without a Run. The public category explainer's
Agent Package definition matches the authored definition. Runnable cross-language
examples and the complete snippet/pin register remain later M17C work.

All 58 real historical MDX sources appear exactly once in the internal ledger.
Both historical source splits remain **In progress**, not Verified. The two
reviewed legacy routes retain all **38 aliases**: 36 targets changed and two were
already appropriate. All target IDs exist in compiled destinations. The client
fixture tests all 38 replacements with D22 anchor/history ownership. A new real
PostgreSQL test simulates switching `latest` to a synthetic complete edition in a
rollback-owned schema and proves all aliases follow that selection while concrete
v0.1 responses stay byte-equivalent. The real local latest was never switched.
See [ledger/alias evidence](assets/m17c-batch1/ledger-alias-check.json).

## Checks and boundaries

| Check                                               | Result                                                                                            |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Full website Vitest suite                           | **1,201 passed**, 151 files                                                                       |
| Full Registry suite                                 | **1,106 passed**, 236 environment-gated skips, 623 subtests                                       |
| Real PostgreSQL docs suites (psycopg)               | **51 passed**, 401 subtests                                                                       |
| Docs component suite after final sentence removal   | **36 passed**                                                                                     |
| SSR/platform checks after first-column/badge reflow | **17 passed**                                                                                     |
| Website typecheck and lint                          | Passed; five existing unused-variable warnings                                                    |
| Website production build                            | Passed in an isolated temporary copy using CI placeholders                                        |
| Python hook equivalents on four touched modules     | Black/isort/flake8/pylint (10/10)/Bandit/pyupgrade, whitespace/EOF and narrow mypy passed         |
| Changed website source/fixture formatting           | Prettier passed                                                                                   |
| Browser matrix                                      | **168 page visits**: Home plus six concepts, Chrome/Firefox/WebKit, 1440/768/390/320px, JS on/off |
| Running local services                              | Public latest remains v0.1; v0.2 public reads/search and anonymous preview rejected               |

Full suites/build ran before the final small copy/spacing refinements. The compiler
and docs SSR tests were repeated after the sentence edit and first-column/badge
changes; the browser matrix includes the final no-wrap column treatment. The last
12px header-padding addition was followed by targeted lint/typecheck, not another
full matrix. Counts above describe actual runs, not inferred CI results.

The browser fixture uses actual source-backed DocsExperience SSR and shared
interactive components, substituting Next routing/Clerk authorization boundaries.
It checks overflow, badge clipping, one-line label columns, native navigation,
keyboard focus, sticky title and no-JS reading. Chrome/Firefox native horizontal
arrow keys work. Headless WebKit ignores ArrowRight even in a minimal native
scroll control, so wheel scrolling/focus are verified there; actual Safari
keyboard/assistive-technology acceptance is not invented. Public/staged access
was checked separately on the running local services. No production cutover or
fully authenticated browser-history run is claimed.

Narrow mypy used `--follow-imports=skip --python-executable .venv/bin/python`.
M17B's broader import-following mypy limitation remains recorded; no new passing
whole-repo mypy check is claimed here. Hosted CI and final independent technical
acceptance are not inferred from these local checks.

Evidence: [browser results](assets/m17c-batch1/browser-results.json),
[desktop table](assets/m17c-batch1/concepts-artifact-types-1440-table.png),
[mobile table](assets/m17c-batch1/concepts-artifact-types-390-table.png),
[composition diagram](assets/m17c-batch1/concepts-composition-1440-diagram.png),
[mobile chooser diagram](assets/m17c-batch1/concepts-choose-a-component-390-diagram.png),
[local reconcile](assets/m17c-batch1/local-reconcile-plan.json),
[public isolation](assets/m17c-batch1/local-public-isolation.json).
Screenshots precede only the final header-padding addition. Cropped mobile figures
can include sticky-header overlays; use the live preview for full reading order.

## Acceptance still open

Owner **visual and editorial acceptance of this batch passed on 2026-12-13**.
The owner also confirms Batch 1 review completed with no findings, all hosted CI
passed and both PRs were merged. The original
M17C checklist remains open for later concept/component/reference/guide groups,
maintained examples, all runnable snippets and the complete historical migration.
Final M17C independent technical review, hosted CI and subsequent publication
acceptance remain separate gates. None is closed by the present concept batch.

## Review refinement: diagram provenance

The owner questioned the visible legacy-source path in the chooser diagram. This
is provenance from its sidecar, not a recommendation to read old docs. Shared
diagram rendering now puts that path in a collapsed **Source details** disclosure.
The authored caption, explanation, elements and relationships stay prominent;
metadata remains available in the API, SSR and the disclosure. The 11 platform
regression tests and touched-file lint/format checks pass after this change. No
new browser-matrix run is claimed for this disclosure-only refinement.

## Review refinement: Composition labels and section link

Removed the leading “A” from the Tool, Skill and Loop list items so all four
entries start with a kind badge. “Component kinds” now links directly to the
compiler-owned `components-independently-reusable-parts` heading on Artifact
types. Full edition compilation validates that target; local staged v0.2 and
the generated fixture/source-index/export diff are refreshed together. No new
runtime behavior or publication is involved.

## Review refinement: an enclosing Agent Package

The owner requested a clearer containment relationship in the composition visual.
Shared `DocsDiagram` rendering now encloses referenced Component cards inside an
amber Agent Package container, with two columns on wider screens and one on mobile.
The chooser's equivalent composition diagram uses the same primitive. Flat
non-composition diagrams remain flat: a Runner is explicitly tested not to become
a child of the Agent Package. Captions, metadata and all authored element and
relationship text remain unchanged and readable without JavaScript.

The 12 platform tests, the 17-test page/platform capture checkpoint, typecheck,
formatter and touched-file lint pass. A focused Chrome/Firefox/WebKit matrix
checks Composition at 1440/768/390/320px with JS on/off (24 visits). Updated
Composition screenshots replace the earlier flat layout; see
`assets/m17c-batch1/nested-composition-browser-results.json`. Full-suite counts
above remain historical checkpoints rather than newly inferred totals.

The same focused matrix also passed for Choose the right Component (24 more
visits), covering its six-member container. The current mobile chooser screenshot
is updated; `nested-chooser-browser-results.json` records this separate run.

## Review refinement: Loop terminology

The Composition heading now says **A Loop can further restrict access**. Its
compiler-owned ID is `a-loop-can-further-restrict-access`; the legacy
`loop-access-versus-bindings` mapping now targets that ID. Compilation, all 12
platform tests and all four fragment tests pass. Local staged preview and
generated evidence are refreshed; historical v0.1 content is unchanged.

Lifecycle now starts its roles-explanation sentence with the Agent Package
Management introduction link, omitting “The public website's”. Full compilation
passes; local staging, fixture and generated export evidence are refreshed.

## Owner visual acceptance — 2026-12-13

The owner confirms visual approval for Batch 1 after the iterative presentation
and copy refinements. This records visual acceptance only; separate editorial
acceptance, final M17C independent technical review, hosted CI and publication
gates are not inferred. No PR merge or public docs promotion occurred.

## Batch 1 review and editorial acceptance — 2026-12-13

The owner confirms review completed with no findings and approves the editorial
pass. Visual acceptance was already recorded. These are owner-reported approvals;
the reviewer was not explicitly named in this message. Hosted CI for the changeset
is not inferred. Remaining M17C batches, final milestone technical acceptance and
publication remain open. Neither remote PR was merged by this acceptance update.

## Batch 1 CI and merge closeout — 2026-12-13

The owner confirms all CI passed and both PRs were merged into
`feature/category-hardening`. Fetching the feature branches independently observed
CLI merge `b2f705c8365b3b5cfcd9796a6729f7c9d3444f07` and Registry merge
`40182bbc9dd0aaecaa2fc0456b909502088a9739`; both local checkouts were
fast-forwarded safely from clean working trees. No CI run/SHA details were fetched
and no new test totals are inferred. Batch 1 is complete. Batch 2 is not started;
remaining M17C work, final milestone review and public publication remain open.
