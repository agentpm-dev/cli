# Harness protocols readability revision

The only documentation file edited by this builder is `agentpm-api/docs/v0.2/reference/harness-protocols.mdx`. The other five approved references, prior config evidence, manifest, aliases, ledger, tasks, API and frontend were not edited. All new builder-owned artifacts use the `builder-` prefix in this directory; parent owns `capture-mcp.py` / `mcp-capture.json`, and Planck owns `sdk-consumers/`.

The initial builder freeze was SHA-256 `376dda174ee9085fdb58f18e3d861459493aee476adfe2602a771d82f511ae9d`. The parent's purpose-first introduction and moved version paragraph are retained. Subsequent parent emphasis/partial-message wording refinements are recorded by the current `builder-summary.json`, root integration source register and `sdk-consumers/authored-current-fence-check.json`; all executable fences and message values are unchanged. No further builder documentation writes are planned.

## What changed

- A short boundary map identifies who sends messages and which transport to read first. Standalone MCP serving is explicitly HTTP; Harness imports support HTTP/stdio.
- Actual request, result, error, event, Hook callback and approval exchanges are adjacent to their contracts. Concrete IDs explain which result completes a Run and which response satisfies a callback.
- Two matched Node/Python consumer pairs use Planck's verified `Control a Harness Session` and `Handle an approval request` snippets. They show ordinary result handling, buffered event handling, typed protocol errors and approval callbacks without reproducing setup guides.
- Native disclosures hold the long control operation, event vocabulary, semantic action, Hook and Memory lookup tables. All their information remains in the source and compiled Markdown.
- Actual local Tool success, schema failure and exact `--sdk-request` input show one-shot behavior. A prior released-CLI query receipt demonstrates vector output, corpus row identity and opt-in text. Knowledge/embedding provider examples are explicitly labeled checked-in contract fixtures, not claims of live backend retrieval.
- MCP examples now use the parent's real local HTTP capture, including a client requesting `2025-06-18` while CLI 0.1.48 advertises its fixed `2025-03-26`, an unknown Tool returning `-32602`, and a separate ready event on process stdout. The prior page's claim that this server advertised `2025-06-18` was incorrect. Pinned source and actual response agree on `2025-03-26`. The source-defined successful result's `structuredContent` is also stated alongside text content.

## SDK mapping and direction refinement

The new five-row SDK mapping table was replaced with five call-by-call groups: initialize, preflight, run, event wait and shutdown. JSON examples are generated from Planck's `sdk-consumers/sdk-message-map.json` and its actual Node capture. Initialization also shows queued registration and its cached acknowledgment. All five table facts remain: Session/registration behavior; nested preflight report; status/output/report and Node/Python return differences; no outgoing event-wait request and preserved event payload nesting; and shutdown acknowledgment before process cleanup.

The broader shape pass adds actual inner Hook input and approval request/decision payloads. Knowledge fixture wording is reader-facing; local evidence paths remain in the manifest rather than public captions. Every one of the 43 JSON boxes identifies sender → receiver and message role, with explicit selected-field/payload/fixture labels where applicable. No actor properties were added to wire data. All protocol/version-bearing objects retain those keys in the first two positions, including MCP stdout events; `schema_version` follows them where present.

`builder-sdk-mapping-preservation.json` proves the previous 29 JSON objects remain unchanged and in order, all four executed SDK fences remain byte-identical, and the disclosure count remains five. The original 121 lookup rows are checked within their original heading sections by the tightened `builder-audit.py`, not merely for presence elsewhere. Native heading/link compilation, source projections, negative correlation-ID checks, Black/Ruff, Prettier and whitespace checks pass. `builder-sdk-mapping-change.json` lists the five preserved mapping facts; `builder-sdk-mapping-before.mdx` preserves the exact pre-refinement page. No new application/runtime work or provider calls were needed. Parent owns the final preview/SSR/browser rerun on the latest hash.

## Retention and source proof

`builder-before.mdx` is the exact pre-rewrite source. `builder-retention.json` inventories every original section: all **121 non-separator field/header rows** and **20 original headings** remain. The native heading index confirms every original heading ID survives. The only original prose replaced is the two superseded example captions and the server-version sentence; all its transport facts remain, with the advertised version corrected. JSON examples were replaced or expanded with captured exchanges rather than treated as prose retention requirements.

`builder-example-sources.json` records generated examples and their originating capture/fixture. `builder-audit.py` extracts their canonical titled JSON fences, compares them with the registry and independently resolves each origin file. It verifies each shown object equals a complete captured object or a recursively checked field projection from that source. Modified correlation IDs deliberately fail source matching. `builder-source-hashes.json` pins those exact origins; `builder-source-extraction.json` pins titles, line locations and code hashes.

The **43 titled JSON examples / 43 objects** pass these source checks. The six paired JSONL examples were split into twelve pretty-printed single-frame boxes; `builder-prettyprint-proof.json` proves every JSON object is unchanged and ordered identically (29 including the retained adapter request). A shared framing note preserves JSONL serialization and distinguishes HTTP request bodies. The unchanged embedding-adapter request now has a directional title and remains a contract-shape example from the prior verified reference; it is not relabeled as a new live capture. Prior native Knowledge adapter checks remain its execution baseline.

Recorded handling assertions also check the Run response and terminal event agree on status and report Run ID; approval callback/response IDs agree; the local Tool's SDK transport returns the same output as ordinary machine invocation; invalid Tool input returns the actual schema category and nonzero exit; and MCP's requested/advertised versions, notification 204 and JSON-RPC errors match actual captured outcomes. These assertions are distinct from mere JSON parsing.

## Checks

- Source-extracted JSON/projection and recorded handling assertions: pass (`builder-summary.json`).
- Native owned-page MDX compilation and all authored links/fragments: pass (`builder-compiler.json`).
- All original heading IDs and table rows: pass (`builder-retention.json`).
- Three real released-CLI local Tool cases: pass (`builder-tool-receipts.json`), generated by `builder-capture-tool.py` in a disposable workspace.
- MDX Prettier, builder Python Black and owned MDX `git diff --check`: pass.
- Existing 243 native tests remain an unchanged-runtime baseline; they were not rerun for this editorial revision.
- Planck's draft consumer proof covers strict TypeScript and actual published Node/Python SDKs against the real CLI, with positive callbacks and negative readiness handling. Planck has executed both canonical Node/Python pairs, including strict TypeScript and real positive/negative CLI handling (`sdk-consumers/authored-summary.json`, `authored-unready-summary.json`). `builder-sdk-fence-continuity.json` proves all four final SDK code fences are byte-identical to those executed before JSON-only formatting; the runtime was not repeated for that formatting change. Parent browser/SSR/DB checks remain separate integration gates.

## Reproduce without modifying documentation

From the workspace root:

```sh
agentpm-api/.venv/bin/python agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/protocol-exchanges/builder-audit.py
python3 agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-b/protocol-exchanges/builder-capture-tool.py
```

The audit writes builder evidence only. The capture needs the installed released CLI and Python and writes only a disposable local Tool workspace plus its receipt. Re-capturing the Tool changes a temporary absolute path; keep the published evidence frozen unless regenerating its corresponding example.

`builder-rewrite.py` and `builder-finalize.py` preserve the initial assembly method for review; they are **not verification entrypoints and must not be rerun against the parent-edited final MDX**.

## Limits

No paid model/provider request, Registry publication/mutation, production write or SDK/runtime change. Parent's standalone MCP capture discovers cached metadata and rejects unknown calls; it does not execute the external GitHub Tool. Contract fixture payloads do not prove provisioning or readiness of a Knowledge/Memory backend. The SDK host uses deterministic local callbacks. Parent owns final visual/SSR/Markdown integration and owner acceptance; the initial freeze is not inferred approval.

## Final parent editorial verification

The final parent pass is recorded in `parent-newcomer-review.json`: 36 wording
edits and two relocations, with all code fences and table lines preserved. It adds
a sixth disclosure for existing process validation/timeout/restart details.
`builder-summary.json` and `../integration/source-register.json` record the final
source; the five-disclosure statements above describe the earlier assembly pass.
The final source has 43 JSON examples, two unchanged executed SDK pairs and six
disclosures. Final browser results and local docs/typecheck receipts are under
`../integration/protocols-newcomer/`; the compiler audit still pins the other five
approved pages. Full B owner acceptance remains open.
