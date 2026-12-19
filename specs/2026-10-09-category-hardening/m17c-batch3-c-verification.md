# M17C Batch 3: Checkpoint C and Component-section verification

**Builder verification: 2026-12-16.** All eleven Batch 3 Component pages are implemented and locally verified. **A, B and C have owner visual/editorial approval (2026-12-16); full Claude review passed with no findings (owner-reported 2026-12-16). All hosted CI passed (owner-reported 2026-12-16); Batch 3 acceptance is complete.** The owner confirmed CLI PR #143 and Registry PR #152 merged into `feature/category-hardening` on 2026-12-16. Local CLI/Registry checkouts were fast-forwarded to the merged heads, preserving uncommitted acceptance records; web was already current on that branch. No artifacts were published and v0.2 was not promoted.

## Review the Loop pages

- [Loops](http://localhost:3000/docs-preview/v0.2/components/loops)
- [Author a Loop](http://localhost:3000/docs-preview/v0.2/components/loops/author)

The protected preview is refreshed through the existing Registry docs command. Public `latest` remains v0.1; v0.2 is staged. The edition contains **85 pages**, including all **11 non-scaffold Component pages** and **62 unrelated unfinished scaffolds**. This is Batch 3 completion in scope, not full M17C or publication acceptance.

## What changed

The ASCII Loop diagrams are replaced by phase/outcome cards linked to the complete JSON. Selecting a phase highlights that object. Selecting an outcome highlights its transition and the participating source/destination phase declarations. Selection preserves link focus and page position, scrolls only the code pane, and announces the result. Native fragment links still work without JavaScript. The transition table, download and complete JSON remain available.

The authoring guide's **one full manifest** is the source for both visuals. Raw MDX retains readable transition tables, and the guide retains the complete manifest. The compiler verifies the source digest, actual APDS conformance, table destinations and inline JSON before emitting the shared representation and Markdown. A mismatched table or declaration fails compilation. No separate handwritten graph data, diagram dependency or generic page-builder was introduced. Existing CodeBox line highlighting, copying, typography, kind colors and docs shell are reused.

The example branches from `investigate` to `summarize` or `$handoff`; the summary phase produces a **short summary**, keeping output terminology distinct from terminal handoff. Explicit outcomes replace implicit `complete`. Optional checkpoint and failure-policy excerpts are clearly labeled properties inside `loop`, with approval/rejection and **additional** retry semantics. Array order does not prescribe execution order; a reachable terminal does not guarantee every Run terminates.

Owner copy refinements include explicit `access.memory.read`/`write` examples, general Component access versus availability wording, and shorter scaffold instructions. At the owner's request, the Templates navigation now reads Using a Template → Generated workspace anatomy → Author a Template; previous/next navigation follows that manifest order. Loop packages declare no dependencies; Agent/Template singular Loop selection and runtime responsibilities remain distinct. All APDS links target their actual Loop rules or chapter.

## Executed verification

| Area | Evidence and result |
|---|---|
| Released CLI | **20 actual checks with CLI 0.1.48**: scaffold, strict lint, archive dry-run, missing/duplicate edges, invalid phase/entry, unreachable phase, explicit versus implicit `complete`, zero limit, checkpoint/error-policy variants, all three terminals and a bounded cycle. Expected failures are recorded. No publication or external model Run. |
| APDS / compiler | **15 new API tests** hold shared-source parity, digest checking, raw-table/JSON agreement, safe paths, non-object/wrong-kind rejection and actual APDS rule failures. The valid example uses the existing APDS evaluator, not a parallel validator. |
| Runtime claims | **8 Loop manifest tests and 57 real scripted engine tests** pass, covering ordered checkpoints, implicit outcomes, phase-step limits, extra retry attempts, exhaustion routes and terminal distinctions. These are engine fixtures, not a claimed provider Run of the new teaching example. |
| API full suite | **1,148 passed, 238 environment-gated skips, 627 subtests**. Dedicated real PostgreSQL docs suite: **87 passed, 401 subtests**. |
| Web | **1,239 tests pass**, including graph-range/keyboard/copy/no-JS tests and the shared readability guard. Docs SSR/navigation/export suite: **66 tests**. Typecheck, lint, formatter and isolated production build pass; five pre-existing unrelated lint warnings remain. |
| Browser | All **11 pages**, Chromium/Firefox/WebKit at **1440/768/390/320px**, JavaScript on/off: **264 visits**. A further **48 Loop-page visits** verify final typography/interaction. Keyboard selection retains focus and highlights exact declarations; no-JS anchors, native disclosure, full JSON download, table containment and reduced-motion configuration pass. |
| Accessibility | Both Loop pages have zero violations in their eight scoped Chromium axe checks; the final Loop recheck also has zero violations. Each Loop check leaves one rule for manual review; the stored results name it. Other Component diagrams retain their scoped audits. This is automated browser evidence, not a manual screen-reader or native-device signoff. |

The isolated build uses its own temporary build directory and does not interrupt the running preview. All applicable Python hook equivalents and whitespace/conflict checks pass. No new runtime, SDK, installation, authentication or normative `agent.json` schema behavior changed for C.

## Whole-section audit

- **18 APDS links** across all eleven pages resolve against IDs in the actual frozen rendered semantics.
- **55 internal docs links**, all **59 legacy routes** and **715 fragment destinations** resolve. Loop legacy fragments now reach the relevant authored example, identifiers, policies or chooser section instead of provisional scaffold destinations.
- The final retention matrix accounts for **115 H2/H3 sections across eight historical sources**: six v0.1 Component pages plus the two Tool-authoring predecessors. It records retained, condensed, relocated, corrected and deferred content with source/section hashes and named destinations.
- Advanced Tool schemas remain in their reference destination. SDK protocols, exhaustive common fields and detailed Registry Health interactions remain explicitly assigned to later references. Old model-specific Tool-repetition measurements are preserved in immutable v0.1; the practical access-design guidance is retained without presenting those numbers as new or universal evidence.
- All **nine owner-approved A/B page hashes are unchanged**. Batch 1 concepts, Batch 2 guides/recipes/recordings and immutable v0.1 remain unchanged. Docs Home, sidebar, related links, canonical journeys, source/heading indexes and text exports pass the existing integration checks. The only package invocation placeholder on these pages is the explicitly publication-dependent `@YOUR_NAMESPACE/word-count@0.1.0`, not an invented published release.

Sitemap compatibility was also checked read-only against the local database: all **59 published v0.1 pages** remain in the public sidebar feed, and all **85 staged v0.2 pages** are represented in the same compatibility projection. Staged v0.2 is excluded from public versions; publication makes its pages eligible automatically. The **12 sitemap tests and 8 docs-fetch tests** pass. This verifies local ingestion and sitemap integration, not a production crawler run.

## Remaining acceptance and limits

Owner visual/editorial approval of all three checkpoints and independent Claude review are complete. The owner confirmed full review passed with no findings on 2026-12-16. All hosted CI passed, as confirmed by the owner on 2026-12-16; run IDs/SHAs were not independently fetched. The owner confirmed both PRs merged; local checkouts have been returned to the updated feature branches. Manual screen-reader, native Windows and real-device evidence are not inferred from that approval or browser automation. The final owner prose edits and Template navigation order were recompiled and SSR-checked; the final 48 Loop-page browser visits use the refreshed fixture.

Later reference batches, M17E Knowledge publication, M17F integration and explicit v0.2 promotion remain separate work. No external provider Run or Registry publication is claimed. Hosted CI and remote merge acceptance are owner-reported; local remote-tracking heads were fetched and verified.

Evidence: [source identities](assets/m17c-batch3-c/source-verification.json), [CLI receipts](assets/m17c-batch3-c/cli-loop-examples.json), [APDS links](assets/m17c-batch3-c/apds-link-audit.json), [internal links](assets/m17c-batch3-c/local-docs-link-audit.json), [full retention matrix](assets/m17c-batch3-c/complete-historical-retention-matrix.json), [Loop aliases](assets/m17c-batch3-c/legacy-loop-fragments.json), [runtime tests](assets/m17c-batch3-c/runner-claim-tests.json), [full browser matrix](assets/m17c-batch3-c/browser-results.json), [final Loop matrix](assets/m17c-batch3-c/final-loop-browser-results.json), [Python hooks](assets/m17c-batch3-c/quality.json).
