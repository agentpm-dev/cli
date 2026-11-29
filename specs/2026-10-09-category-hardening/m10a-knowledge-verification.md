# M10A — Knowledge visual checkpoint

**2026-11-28: Knowledge visually accepted by the owner; Memory Blueprint authorized next.**
Tool/Skill remain visually accepted. Stop at Knowledge; Memory Blueprint, Instruction
Profile, Loop, Template and Agent Bindings are not adopted by this checkpoint.
Independent review, hosted CI and full M10A acceptance remain pending.

## Design and behavior

[D17 mapping](m10a-design-decision.md) follows the approved handoff §3.2–3.3 and Tool
HTML’s primary-inspection/density notes. The owner approved the direction from the
[semantic HTML experiment](assets/experiments/m10a-knowledge-overview/README.md), with
optional-index, truthful-file and copy-control refinements. The revised production
Overview explains the authored concept first and exposes the technical contract second.

- Context centers a compact Documents list and Usage summary. The first six appear
  initially; Show N more documents retains every remaining declaration. Each Details
  disclosure preserves path, description and available type/bytes/role. Actual content
  is unavailable through the current API, so production explicitly says so. No sample,
  generated content, invented file URL or automatic archive download is substituted.
- Vector leads with Prepared vector corpus. Sources/chunks/embedding stages follow
  actual declarations; Indexes appears only when an index representation is declared.
  Absent indexes produce no ghost stage or invented index requirement. Malformed
  indexes remain unavailable. Content and retrieval summaries show actual source/chunk
  counts, model/provider, metric/normalization, meaningful retrieval preferences and
  declared index types. False/zero values remain visible; absent preferences are omitted.
- View corpus files promises metadata only: source/chunk paths and a clear contents-
  unavailable state. The shape depicts declared preparation, not a verified build or
  working retrieval service. A compatible query vector and Runner are still required.
- Technical details & build metadata starts collapsed. It retains the first candidate’s
  complete document/context/corpus metadata, hashes, embedding identifiers/dimensions/
  vector metadata, indexes/generator, chunking (including extras), retrieval defaults,
  source-manifest/timestamp/builder/version provenance. Missing provenance is a brief
  statement inside the disclosure, not a prominent empty section.
- Hashes shorten visually but preserve full accessible/title values and exact clipboard
  bytes. Ordinary copy controls reuse the shared copy icon → checkmark → reset treatment,
  with accessible names/status and no success claim on clipboard failure. Tool environment
  Copy name/Copy default text controls retain their meaningful distinction.
- Shared identity/Get Started/At a Glance/tabs/Evidence/Source are unchanged by the
  semantic revision. Selected-version source/actions and safe author README remain.
  Raw selected manifest data drives interpretation: missing mode never inherits the
  old fetcher’s context fallback, and unavailable values never become fake defaults.
  Unsupported standards retain source without replacement interpretation.

No backend code, schema/migration, CLI or SDK contract changes in this Knowledge revision.
No query, embedding provider, Tool, model or SDK callback runs. The earlier Tool API
serialization work remains separate in this uncommitted M10A changeset.

## Verification

- `pnpm test`: **590 passed, 89 files**, including all-kind shell/SEO, source/evidence,
  author content, exact version, optional/malformed indexes, missing metadata/provenance,
  unknown/unsupported definitions, twenty documents and shared prose-floor regression.
- After tightening one test visibility assertion, focused Overview/hash checks again
  passed: **15 tests in two files**. No runtime behavior changed after the full suite.
- `pnpm typecheck`, `pnpm lint`, `pnpm build`: exit 0. Lint has six pre-existing warnings;
  import-order errors introduced during extraction were corrected before this final run.
- Repo Prettier applied/check passed for changed TS/TSX/MDX and checkpoint documents.
  `git diff --check` is clean. Other kind route trees remain untouched.
- API docs: `REGISTRY_PRIVATE_KEY_B64=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= .venv/bin/python -m pytest -q tests/test_docs_content.py`:
  **5 tests, 182 subtests passed**. No Python code changed in this revision.
- [Final browser report](assets/m10a/knowledge-revision-browser/report.json): **18 scenarios**.
  Context, Vector and twenty long-path documents at 1440/768/390/320, plus no-index,
  no-provenance, legacy, unsupported, unknown and withheld-Health states at 390. No
  body overflow, collapsed default metadata, keyboard document/technical disclosures,
  exact full-hash copy and icon/check/reset pass. Browser assertions scope the icon
  to the clicked button rather than accidentally inspecting another hash’s icon.
- A read-only check of the owner’s actual localhost selected-version page confirmed
  Documents/Usage, technical disclosure and honest unavailable-content/missing-provenance
  messages. Its manifest is still @zack/m5b-35f0b4d12a-knowledge@1.0.0, not the older
  manually curated example with its own builder/timestamp.

The browser uses actual production route/components/styles with explicit synthetic
fixture/router/auth/analytics adapters. Non-GET/HEAD requests are blocked. This is not
live private authorization, file-reader, retrieval/conformance or local readiness evidence.
Earlier Knowledge logs/captures remain first-candidate history; `knowledge-revision-*`
logs, [summary](assets/m10a/knowledge-summary.json) and current source pins describe this revision.

Preview: http://127.0.0.1:3032/knowledge/66666666-6666-4666-8666-666666666666/v1.0.0/overview
(add `?vector`, `?dense`, or `?vector-no-index`). To recreate, copy
`assets/m10a/knowledge-preview` to `/private/tmp/m10a-knowledge-preview`, then from
agentpm-web run `node /private/tmp/m10a-knowledge-preview/server.mjs`.
Final browser runner: `node /private/tmp/m10a-knowledge-preview/browser-revision.mjs <output-directory> http://127.0.0.1:3032`.

## Remaining acceptance and risks

Contributes T-DETAIL-05, T-HEALTH-05, T-PUB-09 and S2-AC-11/12. **Knowledge visual acceptance is complete. Memory Blueprint is authorized next;
remaining kinds/Agent Bindings, independent review and hosted CI remain pending.** Full selected-release Health redesign stays M10B. Real content
exploration still needs an authorized, selected-version, bounded/safe file reader;
its scope is recorded in the experiment. It is not established by sample previews.
No production requests, publication, deployment or runtime execution in this revision.
