# M17C Batch 3, Checkpoint B

Builder checkpoint: **2026-12-16**. Checkpoint A has owner visual/editorial approval. **B is implemented, locally verified and visually/editorially approved by the owner on 2026-12-16. C implementation is on hold pending the owner’s explicit go-ahead.** Paired CLI #143 / Registry #152 branches remain local and unmerged. Public `latest` is v0.1; v0.2 remains staged.

## Review in protected preview

- [Knowledge](http://localhost:3000/docs-preview/v0.2/components/knowledge)
- [Create Context Knowledge](http://localhost:3000/docs-preview/v0.2/components/knowledge/context)
- [Create Vector Knowledge](http://localhost:3000/docs-preview/v0.2/components/knowledge/vector)
- [Memory Blueprints](http://localhost:3000/docs-preview/v0.2/components/memory)
- [Memory lifecycle operations](http://localhost:3000/docs-preview/v0.2/components/memory/lifecycle)

Existing owner sign-in is required. All five pages compile from their actual edition sources; the edition still has 85 pages and 62 unrelated remaining scaffolds. This does not claim the remaining documentation is complete or authorize promotion.

## Changes and actual examples

**Knowledge:** Context now has two complete source documents and a complete manifest, replacing the draft's implementation notes. Released CLI **0.1.48** scaffolded, strictly linted, built, inspected and dry-run packaged the example. Build writes document hashes/byte sizes and aggregate metadata into `agent.json`, with two documents and fresh inspection. A missing declared document fails build. No vectors, provider or account are required.

Vector now states the chunk/source JSONL fields, binary encoding, vector-to-chunk row order and manifest path mapping before the executable preparation script. A released-CLI recheck confirms alternate payload filenames and paths work when declared in the manifest. The guide has an executable deterministic Python preparation script and query file. The actual released CLI reports two chunks, one source and two two-dimensional unit vectors (16 bytes). Query returns `handoff`, score 1, its text/metadata and the correct source title/URI. Tests reject malformed payload bytes, changed dimensions, unknown source references, wrong query length, wrong model and non-unit normalized query values. These are synthetic vectors, not evidence of semantic retrieval quality. No paid embedding request was made.

APDS permits omitted indexes; the local builder creates its own `agentpm-local` declaration and flat-scan metadata for local query. Both the page table and guide distinguish those contracts. The optional maintained `agentpm-docs` pipeline was source-inspected: corpus/chunking and embedding scripts are separate from build. Its v0.1 source snapshot and future M17E publication are recorded internally, without burdening the reader-facing introduction with milestone history. No example repository files changed.

The ASCII preparation block is now a semantic three-step diagram using the existing docs primitive. Its complete labels/relationships remain in Markdown and no-JS HTML. The Context introduction uses generic lowercase “agent,” following owner feedback.

**Memory:** The overview now includes actual illustrative status, findings and activity content in grouped document/collection/sequence cards, plus a complete text-equivalent table. The visualization is source-owned, static, semantic and responsive, without a new visualization framework. Scope tuples, record types, envelope fields, governance, capacity/retention and direct access are explained separately from storage provisioning.

The complete three-model `launch-memory` manifest and content schema passed released CLI strict lint, build, inspection and dry-run. Three generated contracts have the correct model-specific ordinal behavior. The lifecycle transform excerpt was added to that same manifest and passed the same checks. After owner feedback, its trigger is now `interval` with `every: "P14D"`; released CLI strict lint/build/fresh inspection/dry-run passed again for that complete example. The original external-trigger receipts remain historical evidence. A missing content schema fails build. **The CLI example builds contracts; it does not claim to create live records or execute an operation.**

Current reference Harness support is grounded in real engine, SQLite and process/host service tests: persistence across restarts, document/collection/sequence behavior, TTL archive/delete, append-only, capacity, optional semantic readiness, model-driven transforms/consolidation, output/source atomicity, durable triggers and failure diagnostics. This corrects the obsolete v0.1 assertion that no Memory runtime exists while leaving immutable v0.1 bytes unchanged. Mapped service failure does not silently fall back to local storage, and direct access can remain ready when a custom backend lacks lifecycle capabilities.

Lifecycle explains initial armed count/capacity edges, rearming only below threshold, state-dependent interval baselines and successful-completion resets, external explicit invocation, phase/global participation and operation-only bindings. Direct Loop Memory denial is distinct from separately authorized operation target access. Source retention/replacement/provenance/cascade semantics follow APDS. Verified automatic check points are phase start plus related successful writes for intervals; related successful writes for record-count/capacity, with additional pre-write capacity relief; external operations require explicit invocation. Memory reads alone do not cause these checks. Harness is not a background scheduler; no paid model Run or production backend is claimed.

## Links, retention and scope

Ten kind-specific APDS links were checked against IDs in the actual frozen rendered semantics. Meaningful legacy Knowledge fragments now land on Context/Vector content and queries; Memory lifecycle/triggers land on their dedicated guide. All 59 aliases and 715 fragment destinations compile. C's mappings remain provisional until its checkpoint.

The retention matrix assesses all 43 historical Knowledge/Memory H2/H3 sections. Required concepts, examples, build artifacts and readiness boundaries are retained or corrected. Detailed optional/common-field tables, adapter/SDK protocols and Registry Health interactions have explicit later reference destinations; a redirect is not counted as substantive migration. Batch 1 concepts, Batch 2 guides/recipes/recordings and concrete v0.1 content remain unchanged. No normative schema, production CLI runtime, SDK contract or published artifact was changed for B.

## Verification and remaining gates

- Released CLI: **31 initial successful/expected-failure command receipts**, plus Context, interval-example and configurable Vector path rechecks, including strict lint, build, inspect, query and package dry-runs. No publication.
- Rust: **308 Memory unit tests + 1 integration test; 102 Knowledge unit tests + 2 integration tests** pass. These include real scripted service/model and SQLite assertions for operation events and records; they are not external provider evidence. Initial sandbox socket failures were rerun successfully with local-server access.
- API: **1,133 passed, 238 environment-gated skips, 627 subtests**. Dedicated real PostgreSQL docs tests: **72 passed, 401 subtests**. Final focused content/compiler suite: **42 passed, 87 subtests**. All ten applicable Python hook equivalents pass.
- Web: **1,236 tests** pass; docs SSR/export/navigation suite **63 tests**. Typecheck, lint, Prettier and isolated production build pass. Five existing unrelated lint warnings remain. The isolated build leaves the running preview's build directory alone.
- Browser: **120 visits** across Chromium/Firefox/WebKit, 1440/768/390/320px and JavaScript on/off, checking containment, headings, code/copy, tables and keyboard paths. Both new figures pass their eight combined scoped axe audits with zero violations/incomplete checks. Another 24 visits and four scoped audits verify the final compact Memory table. This is source-backed shared-shell SSR/hydration, not manual screen-reader, Clerk login, native Windows or real-device evidence. Final owner prose-only adjustments were recompiled and SSR-checked; browser captures precede those wording edits.

Owner visual/editorial approval of B was received on 2026-12-16. Claude review and hosted CI intentionally wait until all three checkpoints finish. Full references, corpus regeneration, final publication checks and C are not closed by this work.

Evidence: [CLI receipts](assets/m17c-batch3-b/cli-examples.json), [full Context recheck](assets/m17c-batch3-b/context-final-recheck.json), [source identity](assets/m17c-batch3-b/source-verification.json), [APDS links](assets/m17c-batch3-b/apds-link-audit.json), [real Memory test coverage](assets/m17c-batch3-b/memory-runtime-claims.json), [historical retention](assets/m17c-batch3-b/historical-retention-matrix.json), [legacy fragments](assets/m17c-batch3-b/legacy-fragments.json), [optional preparation pipeline](assets/m17c-batch3-b/corpus-pipeline-audit.json), [browser matrix](assets/m17c-batch3-b/browser-results.json), [Python hooks](assets/m17c-batch3-b/quality.json).
