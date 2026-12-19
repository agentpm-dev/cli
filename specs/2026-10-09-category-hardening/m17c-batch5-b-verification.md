# M17C Batch 5: Publish, new versions and sharing (Checkpoint B)

Builder verification: **2026-12-17**. Checkpoint A has owner visual/editorial approval. The owner approved Checkpoint B visually and editorially on 2026-12-17 and authorized Checkpoint C; **C integration is in progress**. CLI PR #145 and Registry PR #154 remain checked out on `docs/m17c-batch5-workflows`; web remains on `feature/category-hardening`.

## Review

- [Publish your first package](http://localhost:3000/docs-preview/v0.2/workflows/publish)
- [Publish a new version](http://localhost:3000/docs-preview/v0.2/workflows/publish-new-version)
- [Share an Agent Package](http://localhost:3000/docs-preview/v0.2/workflows/share-an-agent-package)

Preview is refreshed through the existing Registry staged-edition reconciliation command. Public latest remains v0.1, v0.2 remains protected/staged, and no package was published to the public Registry.

## Reader experience

The first publisher guide uses one path for all eight artifact kinds: account/namespace and CLI authentication, strict lint, a local dry-run, publication and inspection. It links authoring details to their existing guides. A concise source-owned three-step diagram replaces the draft's seven unrelated comparison boxes; it reuses the existing flow renderer and preserves every node/relationship in Markdown and SSR. Saved builds have a short comparison table and a CI link.

Owner feedback links directly to `/signIn`, explains Profile → Namespaces → Create namespace using actual UI labels, and links `agentpm login` to its reference. The public/private note precedes account setup. The manifest-field checklist was removed from that numbered list; lint owns the next step. The saved-build explanation now names the CI use case.

Namespace selection is optional for non-Python kinds only when the account can publish to exactly one namespace. Python Tool publication requires the explicit namespace to construct the qualified release identity. This exception was checked against current source, existing namespace tests and the released CLI: an actual saved Python build without the flag fails locally with `Python release publication requires --namespace <handle>`. Dry-run can still work without it.

New-version guidance covers editable source, semantic version choice, dependency/build updates, immutable publication, and how exact/range/frozen/default consumers behave. Internal authoring notes such as “Codex must…” and warnings about testing this documentation were removed from reader copy. Detailed CLI/APDS/security/reference material remains separately owned.

## Real local builds and isolated publication

The **released CLI 0.1.48** strict-linted, dry-ran and saved bundles for nine source copies representing all eight kinds: Devwork Agent Package, Node github-issues, Python summarize-text, Skill, vector Knowledge, Memory Blueprint, Instruction Profile, Loop and Template. No maintained example source was edited. Dry-run paths and archive members were read from actual outputs; embedded manifests match their copied sources. Saved bundles contain their archive and `package-build.json` under the default `target/agentpm/build/`.

There are 38 command receipts, including two expected failures: packaging a dependency-bearing Python Tool without its author resolution, and using `--refresh-python` without `--dry-run`. An ordinary Python dry-run prepares missing resolution; explicit refresh also succeeds and records 17 distributions in that observed build. A local Profile successor passes strict lint/dry-run while both old and successor archives remain present. Neither version was uploaded.

These build calls pin the Registry endpoint to a closed local port and use a non-secret fixture credential for dry-run. Python resolution may access the public package index; it makes no model request. Actual upload/sign/finalize/immutability behavior is exercised through maintained local HTTP CLI fixtures and disposable PostgreSQL with in-memory archive storage. Those tests are not represented as a public publication.

Both actual Devwork 0.1.10 and 0.1.11 remain anonymously readable. The current manifest equals the previously recorded M15A.1 publication manifest. Exact/stable/prerelease/yanked policies are also held by the Registry tests; publishing a successor does not rewrite existing consumers or historical artifacts.

## Actual Card example

The public production Devwork 0.1.11 page was opened in Chromium. After hydration, **Share this Agent Package → This release** supplied the exact Markdown; **Latest stable** supplied its moving counterpart. The selected public projection independently confirms the Agent kind, package identity and version. The exact image returned HTTP 200 and an actual 1200 × 630 PNG, which was downloaded and visually inspected.

The guide uses that exact snippet both as copyable code and as the rendered linked image. Adjacent text names the package, kind, exact version and image meaning. Raw MDX and compiler-owned Markdown contain the same example, including its real public URLs. No UUID, image or snippet was invented. Public eligibility, exact/latest destinations, package-wide activity and external-cache limitations are preserved without claiming independent security verification. Components and Templates retain kind-correct link previews rather than an Agent composition interpretation.

## Checks

| Area | Result |
|---|---|
| Real released CLI | 38 local command receipts across all eight kinds, plus the explicit Python namespace rejection. |
| CLI saved-build modules | 2 package-module tests and 8 real-CLI build/sign/upload fixture tests passed. |
| Registry publication and Cards | 138 passed, 36 subtests, including actual disposable PostgreSQL APDS/finalization, immutable retries, authorization, signing, exact selection and public Card behavior. Existing SQLAlchemy legacy-query warnings remain. |
| Publish helpers/docs | 106 passed, 24 subtests, including kind/scope/namespace policies and both workflow diagrams plus identical copyable/rendered Markdown. |
| Web docs/Card checks | 54 passed; all 85 staged routes render, image code and text fallback agree, privacy/cache and pinned-selection tests pass. Final copy-only refresh also passes 35 focused docs tests. |
| Browsers | 72 page visits: Chromium/Firefox/WebKit at 1440/768/390/320px, JavaScript on/off. Real PNG loads; image/link/alt/source agree; code, table and viewport/keyboard/no-JS checks pass. |
| Accessibility | Four diagram and four linked-image axe checks: zero violations and zero incomplete results. This is scoped automated evidence, not a manual screen-reader signoff. |
| Quality | Typecheck, scoped ESLint, native Prettier, and all seven Python formatter/static/security hook equivalents pass. |

The last short CI/namespace copy refinements and enforced-immutability wording follow the full browser capture; their compiler/SSR checks and preview reconciliation pass. No production React renderer, CLI runtime, API route, schema or dependency changed. The browser audit gained a source-derived linked-image/load/accessibility check. Whole-batch full-suite/build, independent Claude review and hosted CI remain final Checkpoint C gates.

## Migration and remaining scope

The B retention matrix accounts for **59 H1/H2/H3 sections**, including introductory prose, across historical Sharing, misspelled `publish-a-tool/pubilsh`, CLI publish and CLI package. It records source/body hashes, destinations, retained scenarios and explicit unfinished-reference ownership. Full options/results/errors, per-kind archive limits, APDS enforcement/legacy rollout, cryptography, descriptor schemas, native target fan-in, PNG endpoint/dimension and SEO contracts are not claimed migrated merely because references resolve.

All **58 ledger rows**, **28 B-page links**, **59 legacy routes** and **715 fragment destinations** are accounted for. The misspelled publishing route is preserved. Technical option/error fragments point to their CLI reference owner; Tool protocol points to its accepted guide; link previews and search thumbnails reach the Share guide's relevant section. Approved Batches 1–4, recipes, recordings, historical v0.1 and the owner-approved A source are unchanged.

Owner B visual/editorial approval passed on 2026-12-17; C was authorized. Native Windows, manual assistive-technology/real-device acceptance, public artifact publication and live authentication changes are not inferred from these checks. Reference batches, Release Band 6 corrected CLI release, Knowledge freeze and explicit v0.2 promotion remain separate.

Evidence: [source and links](assets/m17c-batch5-b/source-verification.json), [all-kind build inventory](assets/m17c-batch5-b/all-kind-builds.json), [released CLI receipts](assets/m17c-batch5-b/packaging-execution.json), [namespace requirement](assets/m17c-batch5-b/python-namespace-required.json), [production share controls and PNG](assets/m17c-batch5-b/card-verification.json), [retention matrix](assets/m17c-batch5-b/historical-retention-matrix.json), [browser results](assets/m17c-batch5-b/browser-results.json), [Python quality](assets/m17c-batch5-b/python-quality.json). Full logs, selected manifests, actual PNG and screenshots are alongside these files.
