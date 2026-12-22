# M17C Batch 3, Checkpoint A

Builder checkpoint: **2026-12-16**. CLI PR #143 and Registry PR #152 are checked out on `docs/m17c-batch3-components`. Website integration remains on `feature/category-hardening`. **Checkpoint A is implemented, locally verified and visually/editorially approved by the owner on 2026-12-16. Checkpoint B may proceed; C has not started.** No merge, publication or public docs promotion occurred.

## Review the four pages

- [Tools](http://localhost:3000/docs-preview/v0.2/components/tools)
- [Author a Tool](http://localhost:3000/docs-preview/v0.2/components/tools/author)
- [Skills](http://localhost:3000/docs-preview/v0.2/components/skills)
- [Instruction Profiles](http://localhost:3000/docs-preview/v0.2/components/profiles)

Protected preview is reconciled through the existing Registry docs CLI. All eleven editorial drafts are visible, but only these four have Checkpoint A verification. The edition has **85 pages and 62 remaining scaffolds**. Public `latest` remains v0.1; v0.2 remains staged. A substantive editorial draft is not an acceptance claim.

## Definitions and content ownership

The deployed category explainer was fetched and its three definitions matched the website source. The public homepage, Registry kind labels/actions, approved chooser and artifact-types page were also checked against the drafts. The comparison is semantic, not a duplicate-string test:

| Kind | Established definition and source | Checkpoint A ownership and result |
| --- | --- | --- |
| Tool | Executable capability with defined inputs and outputs; public explainer and `agentpm-web/src/app/agent-package-management/page.tsx` | Tools covers invocation, contracts, runtime/files/environment and standalone consumption. Author a Tool covers a deterministic local implementation. Consistent with direct Tool Run/SDK actions in Registry. |
| Skill | Reusable instructions and procedures; same explainer, approved chooser and Registry Instructions action | Skills covers declared resources, README separation, packaging and scoped Tool inheritance. Tool-free Skills remain valid. Detailed cross-kind selection stays in Choose the right Component. |
| Instruction Profile | Identity, objectives and behavioral guidance; same explainer, chooser and Registry load-only action | Profiles covers the structured required core, authored constraints, additive application and compatibility hints. No executable entrypoint or permission-enforcement claim. |

**Skill optional-dependency correction during owner review:** The inherited claim that a Skill must declare `tools`, even when empty, was incorrect. APDS 1.0.0 requires `skill.entrypoint`, while `tools` is optional. Both omission and `[]` pass the published schema and released CLI strict lint; the CLI scaffold omits `tools`. The page and retention notes are corrected, with regression coverage for both forms.

**Conflicting or misleading wording resolved:** historical `docs/v0.1/agent.json/tools.mdx` calls a Tool a “self-contained skill” and describes JSON-only CLI validation. The current six-kind vocabulary and `crates/agentpm-cli/src/runner.rs` distinguish Skills from Tools and validate declared input/output schemas. v0.2 uses the approved executable-capability definition and describes the current checks. Concrete v0.1 bytes remain historical. The new draft's “generally Node or Python” was also corrected: APDS 1.0.0 permits only `node` or `python` runtime families.

All four Checkpoint A pages now link directly to the relevant APDS chapter or Tool execution section; each fragment was verified against the rendered frozen specification. Matching APDS-link audits are explicit tasks for B and C.

The approved chooser remains unchanged. Short kind definitions and brief contract distinctions stay on individual Component pages; selection scenarios and comparisons remain owned by the chooser. Detailed field/SDK/reference work is explicitly deferred rather than silently claimed complete.

## Executed examples and corrections

The actual released Homebrew CLI **0.1.48**, Python **3.13.15** and Node **20.20.2** were used on macOS. CLI binary SHA-256 and commands/results are recorded. This authoring flow does not depend on Batch 2's unreleased runtime corrections.

- Tool: ran `init --kind tool`, replaced the source and complete manifest from the page, passed strict lint/APDS standalone validation, executed JSON input with the expected word count, and built the archive with `publish --dry-run`. Empty input and malformed/missing/non-string/extra-field cases were tested. The implementation emits diagnostics on stderr and exits nonzero on bad direct input. No account, model or publication is required for these checks.
- Skill: scaffolded and strictly linted the authored manifest, created its declared resources/README and passed packaged dry-run. Absolute, parent-traversal, Windows-drive and UNC entrypoints were rejected by actual CLI lint. Harness source exposes only declared entrypoint/references. An extended real resource-dispatch test proves a README is rejected when undeclared and readable when explicitly declared as a reference. Existing real engine tests cover on-demand reads, phase-local content, inherited Tool scope and Loop restrictions without redundant direct binding.
- Profile: scaffolded the manifest/README and strictly linted the complete example. Tests reject removal of required core fields. Engine tests verify additive global/phase guidance and that capability hints do not bypass a Tool prohibition. Natural-language compliance is not promised.
- Cross-language invocation: a test-only localhost Registry supplied two deterministic, dependency-free archives. **The released CLI installed them with `agentpm install`.** A freshly built Node SDK **0.1.18** then invoked the Python Tool; Python SDK **0.1.18** invoked the Node Tool. Both calls passed after the fixture server stopped and left `agent.lock` unchanged. Real CLI invalid input was rejected as a schema failure. No installed files or lock were fabricated. This is not a public published-package, native-dependency or cross-platform portability claim. Full user-facing SDK tutorials remain with Run & Integrate.

The `@YOUR_NAMESPACE/word-count` command remains explicitly publication-dependent; no release is invented. Scaffold and required-file instructions now match executed behavior. Skill/Profile examples include the pinned editor schema so strict lint does not fail on a missing editor-hint warning.

At the owner's request, Tools now explicitly names entrypoint fields, separates `environment.vars`, explains stdin/stdout/stderr and application-level results, and shows `inputs` around the schema excerpt. The ASCII codebox is replaced by a responsive semantic invocation diagram using the existing docs primitive. An optional `flow` layout is source-owned; ordinary diagrams retain their prior projection. All labels and relationships remain complete in Markdown and no-JS HTML. No animation, new visualization dependency or Agent/Loop execution graph was introduced.

## Migration, text parity and preview

The editorial PR initially failed the real compiler on obsolete scaffold anchors. **117 legacy fragment destinations** now target actual headings, preserving all 59 aliases and 715 fragment mappings. A-specific destinations received semantic review; Knowledge/Memory/Loop repairs are only a preview prerequisite and remain explicitly pending B/C review.

All seven historical advanced JSON Schema patterns are retained byte-for-byte in `reference/tool-execution`, with their meaningful legacy anchors. Current environment precedence is retained in `reference/environment`. Both references remain marked unfinished for their later complete review. The section-level retention matrix covers all eight historical predecessor files: five assessed for A, three reserved for B/C. Deferred rich Profile examples, SDK walkthroughs, common-field references, export instructions and detailed Registry/Python/Health topics are named with destinations. Redirect validity is not substituted for substantive migration.

Four-page SSR tests compare every authored code fence to displayed code and exported Markdown. The diagram's caption, nodes and relationships are also compared. Compiler/search headings, all-page SSR, guide rendering, legacy redirects, Home journeys and public/staged isolation pass the existing integration suites. Batch 1 concepts and Batch 2 guides, recipes and recording bytes remain unchanged.

## Verification and limits

- API full suite: **1,127 passed, 238 environment-gated skips, 627 subtests**. Dedicated real PostgreSQL docs suite: **66 passed, 401 subtests**. Final focused compiler/content tests: **44 passed, 91 subtests**.
- Website full suite: **1,235 passed**. Final docs SSR/fetch/parity suite: **62 passed**. Typecheck, lint, formatter and isolated production build pass. Lint retains five pre-existing unrelated warnings. The browser checker was corrected to skip syntax-color assertions on intentional plain-text diagrams.
- Rust: **57** engine, **7** resource-dispatch, **24** runner and **7** APDS-lock tests pass. Workspace Clippy with warnings denied and Rustfmt pass. Only a test assertion was added to CLI source; no production runtime behavior changed. This is scoped verification, not a fresh full-workspace test claim.
- Node and Python SDK bridge/Skill/Profile suites: **32 tests each** pass. Node SDK build passes; SDK sources remain unchanged. All ten applicable Python hooks pass on the touched compiler/test files.
- Browser: **96 page visits**, Chromium/Firefox/WebKit at 1440/768/390/320px, JavaScript on/off, including keyboard navigation, code text/copy behavior, table containment and guide headers. The invocation diagram additionally has **zero scoped axe violations or incomplete checks** at the four Chromium widths. These are real shared-component SSR/hydration fixtures, not Clerk login, native Windows or manual screen-reader evidence. Native Windows remains unexecuted.

Per the owner's clarification on 2026-12-16, Claude review and hosted CI are deferred until all three checkpoints are done; neither blocks advancement between checkpoints. Checkpoint A received owner visual/editorial approval on 2026-12-16; Checkpoint B may proceed, as required by `tasks.md`. Continue local verification throughout. Later reference destinations remain unfinished; no universal runtime/provider compatibility is claimed.

Evidence: [exact APDS links](assets/m17c-batch3-a/apds-link-audit.json), [source/revisions](assets/m17c-batch3-a/source-verification.json), [CLI receipts](assets/m17c-batch3-a/cli-authoring-initial.json), [real cross-language calls](assets/m17c-batch3-a/cross-language-real-cli.json), [Tool negative cases](assets/m17c-batch3-a/tool-negative-cases.json), [Skill paths](assets/m17c-batch3-a/skill-safe-paths.json), [public definitions](assets/m17c-batch3-a/public-definition-check.json), [retention matrix](assets/m17c-batch3-a/historical-retention-matrix.json), [heading repairs](assets/m17c-batch3-a/heading-repairs.json), [source index](assets/m17c-batch3-a/source-index.json), [browser matrix](assets/m17c-batch3-a/browser-results.json), [native hooks](assets/m17c-batch3-a/quality.json).
