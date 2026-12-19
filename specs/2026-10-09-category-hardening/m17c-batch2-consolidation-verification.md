# M17C Batch 2 first-run consolidation verification

Builder checkpoint: **2026-12-15**. Paired CLI PR #142 and Registry PR #151 have been pulled into the existing local branches. This report supersedes the earlier two-view Quickstart/Try verification for the current first-run design. Earlier Run recordings, runtime fixes, reviews and screenshots remain historical evidence.

**Acceptance confirmed 2026-12-15:** The owner approves the consolidated experience visually and editorially, including the shared guide headers, and reports Claude review completed with no findings. The owner also confirms all CI passed for the final integrated changeset (2026-12-15).

## Review in the protected local preview

- [Home](http://localhost:3000/docs-preview/v0.2)
- [Try an Agent Package](http://localhost:3000/docs-preview/v0.2/start/try-an-agent-package)
- [Understand your first Run](http://localhost:3000/docs-preview/v0.2/start/understand-your-first-run)
- [Build an Agent Package](http://localhost:3000/docs-preview/v0.2/start/build-an-agent-package)
- [Start from a Template](http://localhost:3000/docs-preview/v0.2/start/from-a-template)

The staged edition was reconciled through the existing Registry docs CLI. Public `latest` remains v0.1; v0.2 remains staged and protected. Existing preview authorization is still required.

## Result and integration fixes

Try is the sole canonical first-run guide, followed by Understand. The current edition compiles **85 canonical pages**, including **73 unfinished scaffolds**, across nine top-level groups. There are **59 aliases**: all **58 historical source routes** plus the retired v0.2 `start/quickstart`. All **715 mapped fragments** target real canonical headings. No orphan navigation/journey ID or duplicate Quickstart Markdown export remains. Try and Template are the two compiled guide exports; Build retains its MDX source.

The pulled Registry content was correct, but its tests, approved page-register fixture and website fixture still assumed a separate Quickstart and 86 pages. Those expectations are updated. New regressions cover removal of an existing Quickstart page and warmed search results, both former Quickstart routes, query/fragment preservation, and an isolated simulated latest switch while concrete v0.1 remains unchanged. The M17A IA register and operator notes now describe the consolidated design. Summary rendering remains supported for compatibility; no current canonical page uses it.

The owner requested a broader Quickstart-link audit and consistent guide headers during verification. Both are implemented:

- **Homepage four-part overview / shared explainer roles:** the AgentPM CLI link now uses `/docs/latest/getting-started/try-an-agent`.
- **Agent Package Management explainer:** “Get started with AgentPM” uses the same Try route.
- These latest links work against current public v0.1 and map to canonical Try after deliberate v0.2 promotion. No public navigation points into the protected preview. All **32 static incoming website links** are accounted for.
- A tracked-source inventory across the six repositories accounts for remaining Quickstart mentions: historical v0.1 content, its frozen Knowledge corpus, migration/editorial descriptions, inactive summary compatibility, and the unrelated APDS conformance quickstart. There are no remaining active website Quickstart hrefs. Published/version-pinned source bytes are retained. Old Quickstart Build, installation-depth and Node/Python SDK fragments preserve their topic-specific destinations.
- **Guide headers:** recipe and MDX guides use one shared label/title component, selected through the manifest's declared `guide` type. The label, typography and 16px title gap match. Guide H1s keep their IDs without a visible hash link; section permalinks remain. Concept/reference pages do not receive the guide label. This introduces no page-specific Build styling or source-format inference.

The fresh Markdown comparison contains only the removed Quickstart export and the changed Home/validity links. Try, Build, Template, Understand, captured recipes, recordings and runtime inputs retain their earlier content. Source and artifact hashes are recorded below; exact published Agent/Template manifests were fetched again and match their captured release digests. No paid model run was repeated for this navigation-only consolidation.

## Verification

- Registry full suite: **1,114 passed, 238 environment-gated skips, 627 subtests**. PostgreSQL checks below execute the relevant skipped docs tests.
- PostgreSQL docs/content/recipe suite with psycopg: **61 passed, 405 subtests**. CI docs platform/database suite with psycopg2: **43 passed, 179 subtests**. Both use isolated test schemas; the simulated promotion does not promote the local v0.2 preview.
- Website: **1,233 tests passed**, typecheck, lint and Prettier passed. Lint retains five unrelated existing warnings. The isolated production build passes using CI placeholder configuration, preserving the running local preview.
- All ten applicable Python hook equivalents pass on the three touched tests: Black, isort, flake8, mypy, pylint, Bandit, pyupgrade, whitespace, final newline and conflict markers. CLI/Registry release schema and signing-vector parity also passes. No Rust source changed in this consolidation, so the earlier runtime tests are preserved rather than claimed as freshly rerun.
- Browser: **120 visits** over Chromium/Firefox/WebKit, 1440/768/390/320px, JavaScript on/off. Checks include responsive containment, shared guide label/title spacing, title hash policy, code/copy controls, navigation, keyboard interactions, linked trace selection and exact downloads. These are isolated real-component SSR/hydration fixtures, not new Clerk-login, real-device or manual assistive-technology claims.
- Preview authorization, noindex/no-store responses, public/latest isolation, search pruning, aliases, previous/next, all three primary Home journeys, deterministic compiler output and IR/SSR/Markdown parity pass the source-backed and database tests.

## Revisions, hosted CI and remaining gates

Historical fetched-head CI observation before the local fixes: CLI head: `b6bdcc18f6d6c4b1ef7fd4f14f892fbc9921417b`. Its CI and Resolver Contract runs passed. Fetched Registry head: `efc0c6ef5737b9fa96283d1cd9bd718dbf0035f1`. APDS parity passed; Release Contract Parity failed on stale Quickstart/page-count tests. These are corrected locally and the corresponding suites pass. Website baseline: `b411a4fa347e41fe75cf0ba4c01f0bc517e2093f`.

**Final integration acceptance (owner-confirmed 2026-12-15): all CI passed**, alongside visual/editorial approval and Claude review with no findings. This supersedes the earlier pending-CI state and stale-test failures recorded above; the linked fetched-head CI evidence remains historical. The final hosted run/SHA has not been independently inspected. The owner will merge the paired PRs into `feature/category-hardening`; no merge is recorded yet. Remaining content batches and the Release Band 6 CLI publication/minimum-version reconciliation still apply. No production selector, recipe revision, concrete v0.1 content, runtime behavior, package publication, merge or public docs promotion changed.

Evidence: [compiler/migration checks](assets/m17c-batch2-consolidation/compiler-migration-check.json), [incoming-link inventory](assets/m17c-batch2-consolidation/incoming-link-matrix.json), [Markdown diff](assets/m17c-batch2-consolidation/compiled-markdown.diff), [source preservation and revisions](assets/m17c-batch2-consolidation/source-preservation.json), [source index](assets/m17c-batch2-consolidation/source-index.json), [published manifest checks](assets/m17c-batch2-consolidation/published-source-check.json), [browser results](assets/m17c-batch2-consolidation/browser-results.json), [native hooks](assets/m17c-batch2-consolidation/quality.json), [hosted CI](assets/m17c-batch2-consolidation/hosted-ci.json).
