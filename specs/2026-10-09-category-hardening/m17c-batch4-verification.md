# M17C Batch 4: Template integration and verification

**Builder verification: 2026-12-16.** All three Template pages are implemented and locally verified. Owner visual/editorial approval passed on 2026-12-16; full Claude review passed with no findings (owner-reported 2026-12-16). All hosted CI passed (owner-reported 2026-12-16); Batch 4 acceptance is complete. The owner confirmed CLI PR #144 and Registry PR #153 merged into `feature/category-hardening`. CLI, Registry and web local checkouts are on that branch and synchronized with origin. Codex performed no remote push/merge, Template publication or v0.2 promotion.

## Review

- [Use a Template](http://localhost:3000/docs-preview/v0.2/templates/use)
- [Generated workspace anatomy](http://localhost:3000/docs-preview/v0.2/templates/workspace)
- [Author a Template](http://localhost:3000/docs-preview/v0.2/templates/author)

The protected local preview is refreshed through the existing Registry docs reconciliation command. Public latest remains v0.1. The edition retains 85 pages, with these three substantive pages replacing scaffolds; 59 unrelated scaffolds remain for later batches.

## Result and ownership

Use a Template introduces the starter before CLI/manifest terminology, distinguishes published source from an independently owned project, and leaves the canonical Start from a Template recipe as the complete first-use walkthrough. The generated project may or may not contain an Agent Package. The existing Use → Workspace → Author navigation and Start from a Template → Workspace → Author journey are preserved.

The source-owned illustration now has three readable steps. It reuses the existing semantic flow renderer, with distinct title/description styling and shared CSS subgrid rows. Browser checks force a much longer title and verify descriptions remain aligned. Meaning stays available in raw MDX prose and sidecar data, compiled Markdown, SSR, search and no-JavaScript rendering. There is no image-only content or new diagram dependency. Package links are ordinary readable links with versions on their own row.

The authoring guide contains complete Template and source-file examples, both README roles, actual output, dependency-group mapping and non-secret variable precedence. Internal editorial/Codex notes were removed after execution. The workspace page separates local Agent manifests, published Agent roots, origin metadata and lock data. Its optional Support Assistant JSON exactly matches the checked-in workspace with two extra local Agents and `@zack/ops-console@0.1.6`; it does not imply inter-Agent orchestration.

## Actual execution

The source-owned `review-notes-starter` was scaffolded, strict-linted, generated into a fresh directory and executed against published `@zack/document-convert@0.1.1`. Its Python script printed the supplied normalized note without a model credential or a second install. The released CLI and local source CLI both report 0.1.48; both strict-lint/archive dry-run the final authored package, and released-CLI generation/direct execution also passes. The one Python Tool in this guide has no third-party Python dependencies. The separate real pinned-wheel matrix proves dependency provisioning for Tools that do require prepared environments. Release Band 6 still owns shipping the previously corrected CLI and reconciling its release/minimum-version gates; these local results do not claim that an unshipped fix has been released.

Both exact published Templates were generated using the source CLI. Generated files match the maintained scaffold after rendering, their tests and strict root lint pass, and original publication artifact hashes remain unchanged:

| Selected Template | Verified behavior |
|---|---|
| `@zack/cli-automation-worker@0.1.1` | Installs document-convert 0.1.1 and summarize-text 0.1.11; actual model-free conversion succeeds. The full summarization workflow needs a model key and was not rerun with a paid provider in this batch. |
| `@zack/harness-minimal-agent@0.1.2` | Installs devwork-copilot 0.1.11 and its graph. Credential-free preflight correctly reports missing OpenAI credentials and unavailable compatible vector Knowledge provider; it is not represented as a successful Agent Run. Source configs provide OpenAI/Ollama alternatives and TUI/headless entrypoints. |

Thirteen actual failure/ownership/install checks cover unresolved required variables, unsafe/missing files roots, path-traversal substitutions, nonempty destinations, missing dependencies/interpreter, copied root manifests and invalid variable syntax. Failed generation cleans up its target while preserving existing owner data. Explicit project_name overrides the destination-derived name; that inferred name precedes the authored project_name default. Suggested commands do not execute. Project edits do not rewrite the source Template, source changes do not overwrite generated files, positional package installation is rejected in a generated workspace, and no-argument install rebuilds from declarations.

## Verification

| Area | Result |
|---|---|
| API full suite | 1,152 passed, 238 environment-gated skips, 627 subtests. |
| Real PostgreSQL docs integration | 91 passed, 401 subtests, including staged authorization/publication behavior. |
| Web full suite | 1,240 tests passed across 153 files. Final focused docs checks also pass. |
| CLI generation | 30 existing `commands::new` tests; 3 Python failure/cleanup tests; the explicit native wheel provisioning test passes all 8 local/published, direct/transitive and good/bad-hash cases. |
| Browser | Chromium, Firefox and WebKit at 1440/768/390/320px, JS on/off: 72 Template page visits plus 48 regression visits for existing Tool/Knowledge flows, repeated after copy refinements. Table focus/scroll, no-JS, source parity, reduced motion and deliberately wrapped-title alignment pass. |
| Accessibility | Four scoped Chromium Template-diagram axe checks and eight existing Tool/Knowledge flow checks have zero violations and zero incomplete checks. This is automated semantic/keyboard evidence, not a manual screen-reader or native-device signoff. |
| Quality | Typecheck, lint, native formatter, applicable seven Python hook equivalents and isolated production build pass. Five pre-existing unrelated web lint warnings remain. |

The parity test now matches exact Markdown fence delimiters, so the scaffold README containing its own Bash fence is compared in full rather than truncated by the test extractor. Four API tests hold Template conformance/unsafe-root rejection, canonical page/journey ownership, full semantic export, and the authored Python script's working-directory and Tool-error behavior.

## Migration and links

The retention matrix accounts for all 37 historical H2/H3 sections from v0.1 Templates, CLI new and Start from a Template. Twenty internal links, the exact rendered APDS Template chapter, all 59 legacy routes and 715 fragment destinations resolve. Twenty-two old Template anchors now point at relevant authored sections; generation values, dependency groups and suggested commands have their own destinations. Complete CLI options/completion/error reference details, exhaustive manifest fields and full legacy remediation remain explicitly owned by the later reference batch; those references are not claimed complete.

Current website entry links still reach the canonical first-use guide through its existing historical latest alias. That path remains valid in v0.1 and maps to the frozen guide in staged v0.2. No new public link points at a protected preview. Homepage/Registry/explainer definitions agree with the Template concept. Historical generic variable-precedence prose is corrected for project_name using source and execution evidence. Concrete v0.1 bytes remain unchanged.

All eleven approved Component-page hashes, Batch 1 concepts, Batch 2 recipes and recordings are unchanged. No normative schema, SDK, Registry install contract, runtime behavior or installed/published example source was changed.

## Mobile comparison-table follow-up

The owner identified first-column prose starving other columns on mobile. The shared MDX table renderer now allows prose cells to wrap and gives each column a 10rem minimum width inside the existing keyboard-focusable horizontal scroll region. Standalone first-column code/strong labels retain their no-wrap treatment. The browser guard measures actual cell width and checks that the authoring comparison's prose cells wrap normally, replacing the overly broad universal first-column no-wrap assertion.

After this CSS change, 31 docs SSR/navigation tests, typecheck, scoped lint and native formatting pass. A further 120 browser visits cover all three Template pages plus Artifact types and Knowledge across three engines, four widths and JS on/off. The document stays within the viewport and columns do not collapse into character-wide strips. Earlier full-suite/build receipts precede this final CSS refinement. [Table browser evidence](assets/m17c-batch4/table-browser-results.json).

## Annotated source-tree follow-up

The source tree now labels init-created files, files to add and files to replace, with aligned comments. Its `text wrap=false` fence uses a small extension of the existing code-fence metadata renderer to preserve each tree line and the existing horizontal code scroller. Ordinary text examples retain wrapping. Both complete source/text export and no-JS rendering remain intact.

Thirty-two focused docs tests, typecheck, scoped lint and formatting pass after this change. The browser check verifies computed no-wrap styling and actual horizontal overflow at 320/390px across Chromium, Firefox and WebKit, with JavaScript on/off: 24 additional page visits. [Tree browser evidence](assets/m17c-batch4/tree-browser-results.json). Earlier full-suite/build receipts precede this follow-up.

## Useful conversion and dependency-contract follow-up

The owner correctly identified that Markdown-to-Markdown normalization did not demonstrate useful conversion. The guide now supplies `notes.html` and prints converted Markdown. Both the released CLI 0.1.48 and source CLI were used to generate fresh workspaces, strict-lint source/output, perform local archive dry-runs and execute the exact authored script with the real published document-convert 0.1.1 Tool. Both actual outputs exactly match the guide, including heading and newline placement. No second install, model credential or paid provider was used. The current `authored/` evidence contains the HTML revision; earlier baseline receipts remain historical. [Latest execution receipts](assets/m17c-batch4/html-authoring.json).

The HTML input, file paths, source README, Python script and expected output were updated together. Four authored-example API tests and 32 focused web tests passed, plus 24 author-page browser visits and all seven Python quality checks. Two additional omission cases then brought the focused API suite to six passing tests. Schema and released CLI both reject omission of either tools or agents from a declared Template dependency group, so the empty agents array is retained and explained. [Array requirements](assets/m17c-batch4/dependency-array-requirements.json).

The direct loop field accepts at most one reference; an array is rejected. This is a generated-root dependency limit, not a workspace-wide Loop limit. The guide now explicitly says other Agent Packages may have their own Loops. The existing generation fixture with different root/local Loops was rerun successfully. [Cardinality check](assets/m17c-batch4/loop-cardinality.json), [workspace fixture](assets/m17c-batch4/multiple-workspace-loops.log). Required project_name plus a default remains intentional: required means a value must resolve, while explicit input, destination inference or a default can supply it.

## Remaining gates and limits

The owner approved all three pages visually and editorially on 2026-12-16, including the final copy, working HTML example and mobile refinements. Full independent Claude review passed with no findings, as confirmed by the owner on 2026-12-16. All hosted CI passed, as confirmed by the owner on 2026-12-16; run IDs/SHAs were not independently fetched. The owner confirmed both PRs merged; CLI, Registry and web local checkouts are on `feature/category-hardening` and synchronized with origin. Manual assistive technology, native Windows, real-device checks and a paid model Run are not inferred. Final owner prose edits were recompiled/SSR-checked and included in the last browser capture. The subsequent owner-requested exact-version document-convert hyperlink and source-tree annotations were recompiled and preview-refreshed; they do not change the tested authoring files or commands. The annotations distinguish init-created files from the files the reader adds or replaces. Later reference batches, M17E/F and explicit public promotion remain separate.

Evidence: [source identity](assets/m17c-batch4/source-verification.json), [actual authoring](assets/m17c-batch4/cli-execution.json), [final source package](assets/m17c-batch4/final-authored-package.json), [published comparisons](assets/m17c-batch4/published-comparisons.json), [selected-release reads](assets/m17c-batch4/published/verification.json), [failure and ownership checks](assets/m17c-batch4/failure-and-ownership-checks.json), [retention matrix](assets/m17c-batch4/historical-retention-matrix.json), [canonical definitions](assets/m17c-batch4/definition-and-ownership-audit.json), [links](assets/m17c-batch4/internal-links.json), [APDS anchor](assets/m17c-batch4/apds-link-audit.json), [browser evidence](assets/m17c-batch4/final-browser-results.json), [Python quality](assets/m17c-batch4/quality.json).
