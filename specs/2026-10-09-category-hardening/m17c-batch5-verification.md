# M17C Batch 5: Workflow integration and Checkpoint C

Builder verification: **2026-12-17**. Verification used CLI PR #145 and Registry PR #154 on `docs/m17c-batch5-workflows`. The owner confirmed both PRs merged; local CLI/Registry checkouts have returned to updated `feature/category-hardening`. Web and Examples are also on that branch. All three checkpoints have the owner's visual/editorial approval; C was approved on 2026-12-17. **Full independent Claude review passed with no findings, owner-confirmed on 2026-12-17. All hosted CI passed, owner-confirmed on 2026-12-17. Batch 5 acceptance is complete; the owner confirmed the paired PRs merged.**

## Review

- [Publish from CI](http://localhost:3000/docs-preview/v0.2/workflows/publish-from-ci)
- [Private packages](http://localhost:3000/docs-preview/v0.2/workflows/private-packages)

The existing staged-edition reconciliation command refreshed the local preview. Public latest remains v0.1. The 85-page v0.2 edition includes all seven Workflow guides with their existing IDs and guide type; 52 unrelated scaffolds remain unfinished. This report closes builder integration for this batch, not all M17C or the docs publication gate.

## CI publication

The guide teaches source/tag selection, actual native builds, archive/descriptor transport, successful build fan-in, one publish and an exact fresh consumer. It links the complete maintained YAML and setup instructions rather than presenting a partial outline as runnable automation. It distinguishes portable `any` payloads from native binaries and avoids suggesting only particular non-Tool kinds can use one archive.

The inspected Examples revision is `c7bad6c4525cd46c94fd2e11c0047a37b296dd2c`, plus the authorized source correction below. The native workflow's Git blob is `32580881bd2298e52fb532c1aba0be79a6e8996a`; a read-only GitHub fetch of public `main` matched the local workflow exactly. It selects package-specific tags, checks manifest identity/version, builds on four actual runners, uploads complete bundles, waits for **all** required builds, publishes once in a protected environment and verifies the exact release on four clean consumers with signature/attestation requirements. The setup action checks released CLI checksums. This was source/fixture verification; no new hosted matrix, tag or public publication was run.

Publishing uses an authorized PAT and an encrypted author key with a separate passphrase; the namespace must trust its public signer. Build jobs receive no publication secrets. Untrusted PR builds must not receive them. The PAT authorizes publication while the author key signs it; current OIDC/keyless publication is not advertised. Source inspection confirms the summarizer's model credential belongs only to its actual verification call. At the owner's request, that tangential credential note was removed from reader copy.

### Authorized native example correction

The native example source still declared 0.1.0 without `standard` and used the moving schema URL. Released CLI 0.1.48 rejected strict lint. With explicit owner approval, editable source now prepares **0.1.1**, declares APDS 1.0.0 and pins the immutable schema URL. The two publishing READMEs explain the pending version; a maintained test guards declarations/schema URLs across all three publishing examples. No runtime implementation changed.

Read-only resolution found published 0.1.0 and returned `no_satisfying_version` for 0.1.1. On an isolated source copy of the actual new version, native C compilation, strict lint and `agentpm package --strict --machine --output package-build` passed. Its Python wrapper returned `{"value": 8}` for `{"value": 7}`. This proves the current macOS build only; the other native platforms remain covered by inspected workflow contracts, not a newly executed matrix.

**0.1.1 is unpublished.** No published 0.1.0 bytes, historical tags or receipts were changed. Merge/push the corrected Examples source before public docs cutover; any actual publication remains an explicit future owner action.

After Claude review, an owner follow-up corrected `publishing/README.md` to recommend the tested CLI **0.1.48** in current setup/variable/authoring instructions. Historical 0.1.46 publication evidence is retained. Stale native-source wording now consistently describes prepared, unpublished 0.1.1 and already-published 0.1.0. This is a README-only clarification; formatting/whitespace checks pass and the source inventory hash is refreshed.

## Private access

The guide was checked against namespace authorization, billing, PAT/install and route tests, the configured 14-day trial duration, Pricing and Profile controls. It now explains namespace-owner entitlement: Pro/Team/grant or an eligible first personal trial for a private user namespace; Team/qualifying grant for an organization. Invited organization members need appropriate roles, not their own subscriptions. Organization namespaces have no personal free-trial path.

Owner feedback adds the actual prerequisite before creation: sign in, activate the appropriate plan through **Profile → Billing**, or use an existing qualifying grant/eligible personal trial, then create through **Profile → Namespaces**. Visibility is fixed at namespace creation. Expired trials block further private publishing/installation without eligible backing; the namespace stays private. Detailed past-due/canceled states, permission matrices, key management and PAT handling retain separate Security reference owners.

Released CLI 0.1.48 also exercised eight synthetic HTTP cases: no-write login, environment-token whoami, revoked login, unauthorized private install, authorized exact install, frozen replay, entitlement-expired frozen replay despite cached bytes/lock, and private namespace dry-run syntax. No real private namespace, account credential, trial, billing change or upload was used. These fixtures prove CLI transport; real Registry policy is held separately by backend tests.

## Retention, links and rendering

The [source inventory](assets/m17c-batch5-c/source-verification.json) records exact HEADs, compiled page hashes and source hashes. Approved A/B page hashes are unchanged. Approved Batches 1–4, historical v0.1, guide recipes and recordings have no changes.

All 58 source rows match the actual historical files and primary destinations. The combined [retention matrix](assets/m17c-batch5-c/historical-retention-matrix.json) records 132 section dispositions across all nine named predecessor sources. A/B matrices retain their historical checkpoint wording; the current report supersedes their pending-C status. Scenario summaries are migrated while exhaustive CLI flags/descriptors/outputs, signing and rotation, roles/billing edge states, Registry image contracts and release-integrity details remain explicitly assigned to their unfinished Reference/Security pages. Redirect validity is not treated as proof those references are complete.

All 59 historical routes and 715 fragment targets resolve, including misspelled `publish-a-tool/pubilsh`. All 309 compiled-edition links were inventoried and internal v0.2/fragment targets checked. Existing website publishing/sharing/install links were inventoried; public v0.1 content and navigation remain unchanged. Raw MDX, compiled Markdown and SSR preserve complete code fences, diagrams and the real pinned Devwork Card example.

## Verification

| Check                                                            | Result                                                                                                                                                                                                                                                            |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Registry full suite, with docs/search/Explore PostgreSQL opt-ins | **1,392 passed, 755 subtests, 4 skipped**; 69 existing SQLAlchemy legacy-query warnings.                                                                                                                                                                          |
| Rust workspace                                                   | **1,371 passed, 7 ignored** across unit/integration/doc-test binaries. Rust formatting check passes; no Rust runtime changes in this batch.                                                                                                                       |
| Web full suite                                                   | **1,244 passed / 153 files**. Final billing-copy/fixture refresh: **35 focused docs tests passed**.                                                                                                                                                               |
| Website checks                                                   | Typecheck, production build and native lint pass; five existing unused-variable warnings. Build ran in an isolated copy with dummy credentials, preserving the live local dev server.                                                                             |
| Maintained Examples contracts                                    | **12 passed**, including supported-standard/pinned-schema regression coverage. Native 0.1.1 strict lint, actual local build/package and wrapper execution pass.                                                                                                   |
| Private authorization subset                                     | **97 passed, 71 subtests, 1 skipped**; eight synthetic released-CLI cases also pass.                                                                                                                                                                              |
| Browser matrix                                                   | All seven guides: **168 page visits**, Chromium/WebKit/Firefox, 1440/768/390/320px, JS on/off; keyboard, responsive, horizontal scrolling and code/image/text checks pass. Final C billing wording: **48 additional visits**.                                     |
| Automated accessibility                                          | Earlier shared diagrams/Card: eight clean scoped audits. Final two C articles: eight audits with **zero violations**, each retaining a `color-contrast` incomplete result; those are not claimed as complete contrast certification or manual AT approval.        |
| Quality                                                          | API touched Python passes Black, isort, flake8, Pylint, mypy, Bandit and pyupgrade equivalents. Examples Python passes Black/isort; touched JSON/Markdown/TS/JS pass Prettier, focused ESLint uses explicit browser/Node globals, and diffs are whitespace-clean. |

Full logs, source/retention/link inventories, native/version availability, private CLI receipts, browser results and selected screenshots are in [assets/m17c-batch5-c](assets/m17c-batch5-c). API and Rust full runs preceded the final billing prose clarification; final compile/SSR/Markdown and browser checks cover that wording. No runtime behavior changed after those runs.

## Remaining gates

Owner visual/editorial acceptance for A/B/C is complete. Independent Claude review passed with no findings, owner-confirmed on 2026-12-17. All hosted CI passed, owner-confirmed on 2026-12-17. Batch 5 acceptance is complete; the owner confirmed both PRs merged, and local CLI/Registry checkouts are synchronized with origin on `feature/category-hardening`, preserving uncommitted acceptance records. The Examples source patch must reach its upstream branch before public docs links depend on the correction; publishing that new version is separate. Detailed Reference/Security migrations, final editorial relevance/completeness audits, manual assistive-technology/release checks, Knowledge source freeze and explicit v0.2 promotion remain assigned to later batches/milestones and Release Band 6.
