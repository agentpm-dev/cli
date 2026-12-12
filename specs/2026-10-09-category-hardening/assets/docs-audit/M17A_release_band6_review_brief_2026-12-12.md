# AgentPM Stage 2 — Release Band 6 / Documentation v0.2 review brief

**Date:** 2026-12-12  
**Status:** Owner-selected v0.2 content map, visual direction and D24 §§14–15 technical architecture; **independent Claude architecture review and final M17A owner signoff remain open**. No M17B–F implementation, deployment or automated-test results are claimed.  
**Implementer:** Codex. **Independent reviewer:** Claude Code. **Final product/release approval:** Owner.

**This review instruction file:** `M17A_release_band6_review_brief_2026-12-12.md` (keep the exact filename in the project alongside the audit, IA and HTML mock).

## Documents to review together

1. `spec.md` — **Section 18**, **S2-AC-22a–22e** (under unchanged S2-AC-22), and **D24**; added explicit verification/review companion map. All earlier requirement/decision IDs remain intact.
2. `tasks.md` — Release Band 6 **M17A–F**, with the approved design/source/verification-plan checks distinguished from M17B–F implementation/evidence. All prior completed milestones and acceptance notes preserved.
3. `M17A_documentation_content_audit_2026-12-12.md` — source-informed disposition register for 58 v0.1 MDX files, six repo-root READMEs, selected source-owned examples, correctness findings and gap candidates.
4. `M17A_v0.2_information_architecture_DRAFT_2026-12-12.md` — **approved §§9–11** complete 58-page/gap disposition map and canonical routes, **§14** staged docs publication/navigation/pruning/search/TOC contracts, and **§15** immutable JSON-first recipe→IR/Markdown/SSR/TOC/source-provenance contracts. Content is a binding design proposal pending independent review, not shipped code.
5. `M17A_v0.2_docs_high_level_mock.html` — **approved high-level UI/interaction reference for M17B/C**, covering Docs home, nested navigation, guided pages, snippet roles, CLI reference, example catalog and mobile. Not pixel-perfect, verified code or deployed site.
6. Aligned `test-plan.md` (T-DOCS-01–12, M17A–F and S2-AC-22a–22e crosswalk), `review-checklist.md` (D24, new acceptance checks, Claude response expectations), `agentpm-developer-handoff.md` (deferred multi-source Knowledge inputs and precedence) plus original `m17a-starting-gates.md`, current Registry/website ingestion, first-run JSON, actual CLI/SDK source and immutable APDS 1.0.0.

**Source snapshot:** original user-supplied `spec(20261212-175750).md` and `tasks(20261212-175746).md` (2026-12-12). The updated files were created from these exact originals; there has been **no GitHub commit or direct repository mutation** in this planning pass. They must be merged with any newer local changes rather than overwriting a divergent branch.

## Applying the companion document updates before Claude review

The long-lived `test-plan.md`, `review-checklist.md` and `agentpm-developer-handoff.md` are maintained in `agentpm-dev/cli/specs/2026-10-09-category-hardening/`. This review bundle includes `M17A_apply_review_alignment.py`, a strict, idempotent **local** transformation that regenerates each complete Markdown file from the current on-disk copy without rewriting historical evidence. Its expected source anchors were checked against the repository's main branch on 2026-12-12. **It is not evidence that the user's local repository has been modified.**

From the CLI repo root, preview complete regenerated files without editing the originals:

```bash
python3 /path/to/M17A_apply_review_alignment.py . --out-dir /tmp/agentpm-m17a-review
```

Review the three regenerated full files and their sibling `.md.patch` diffs, then copy/merge the approved results into `specs/2026-10-09-category-hardening/`. Alternatively, once local source revisions are checked, apply in place with automatic `*.md.m17a-before` backups:

```bash
python3 /path/to/M17A_apply_review_alignment.py .
```

If any exact anchor is missing, the script fails rather than inventing a replacement or dropping existing content. In that case reconcile local changes before retrying. The updated `tasks.md`/`spec.md`/review brief supplied alongside this script are already full regenerated artifacts; merge rather than overwrite newer local edits. Request Claude's independent **architecture** review only after all six final documents and four named M17A source/mock inputs are present.

## Proposed milestone sequence

| Milestone | Deliverable | Main gate |
|---|---|---|
| **M17A** | Finish audit ownership/gaps, owner-approved v0.2 IA, explicit data and test contracts, Claude architecture review | No cross-repo coding before approval |
| **M17B** | Staged versioned docs infrastructure, navigation, reconciliation/pruning, redirects, TOC/dynamic headings, accessible reusable page primitives | v0.2 remains hidden; v0.1 stays accessible |
| **M17C** | Category-first v0.2 copy and learning journeys, goal-based examples, full references, verified snippets | Core docs source and examples editorially frozen |
| **M17D** | Public OSS README refactor, maintainer README accuracy, contributor/support/security paths, source-owned example guides | No hosted author-owned Registry README changes |
| **M17E** | New multi-source `agentpm-docs` Knowledge version from v0.2, full JSON-guide text and approved non-doc sources | Valid provenance/chunks/vectors/retrieval and immutable predecessor |
| **M17F** | End-to-end cross-product checks, independent release review, explicit owner-approved v0.2 promotion and deployed verification | Stage 2 signoff only after shipped evidence |

## Reviewer questions — challenge rather than redesign for its own sake

1. **Feasibility:** Can the existing MDX → Registry/Postgres → Next architecture support a single versioned navigation source, staged publication and text-capable structured guides without introducing a duplicate source of truth? Identify integration constraints and simpler alternatives.
2. **Historical content:** How do v0.1 concrete URLs, `/docs/latest` aliases, old deep links/fragments and JSON-driven historical first-run recipes remain stable when v0.2 is promoted? Is the proposed per-version transactional prune/redirect plan sufficient?
3. **Security and visibility:** Can v0.2 preview content be kept out of public sidebars, Docs search, crawlers/canonicals and sitemap **before** promotion? Is the access/promotion/rollback mechanism testable?
4. **Correctness:** Are snippet verification, real Registry pins, negative examples, SDK/CLI/API tests and real Harness Run acceptance appropriately scoped without pretending live-model calls belong in every CI run?
5. **Knowledge provenance:** Does the plan actually capture full JSON-driven Try/Template instructions and approved non-doc sources while retaining source authority, public/redistribution scope, immutable APDS semantics and existing published Knowledge bytes?
6. **Editorial/navigation:** Does the proposed v0.2 IA preserve independent Component value, non-Harness consumption paths, full technical depth and the distinction between **Agent Package definition loading** and **Agent execution via Harness**? Where are gaps/duplicates or inaccessible topics?
7. **OSS readiness:** Are all relevant AgentPM-owned README entry points in scope, and is the public/private maintainer boundary appropriate? Does the plan avoid inventing contributor/security contacts and altering user-published READMEs?
8. **Dependencies and risk:** Are M17A–F slices ordered sensibly, including source freeze before corpus rebuild and final review before promotion? Name any scope better moved to a different milestone. Check that old acceptance decisions/Stage 1 gates are preserved.

## Selected decisions and remaining architecture review gate

**Owner-selected M17A architecture:** Nine-group v0.2 IA and goal-based catalog; 58 legacy MDX routes mapped to stable canonical page IDs/slugs with 28 gap dispositions; layered Read/Do/Understand journeys without duplicate article bodies; approved high-level responsive Docs mock; versioned MDX **or** first-class JSON recipe page authority; Registry-owned navigation/ingest/search, staged/published/current state, explicit `latest` promotion/rollback, per-version reconciliation and protected historical v0.1; one recipe→normalized IR→SSR/Markdown/TOC pipeline for Try/Template; accessible snippets/diagrams with complete text; precise APDS/Agent Package/Agent distinctions.

**Approved source policy (M17A decision only):** General `agentpm-docs` includes final public v0.2 text and compiled guide exports, a pinned public `/agent-package-management` text snapshot, immutable APDS 1.0.0/schema/semantics/rule index and representative conformance guidance, plus a small *conditional* set of five checked/permissioned maintained example README guides. No historical v0.1 blend as current guidance; no unreviewed private, third-party, hosted author-owned or raw implementation sources. Scope-specific authority and complete source/version/license/transform provenance are mandatory. M17E must validate permission and omit ineligible example sources rather than guessing; generation/publication not done.

**Execution verification boundary:** M17A defines roles and high-risk defects (including nonexistent `@zack/support-agent@0.1.0`), while M17C chooses/implements the snippet register and automatic tests. M17F executes independent clean-run/release evidence. An illustrative mock or source audit is never a passed test.

**Deliberately left for M17B/C/D (not M17A manual prerequisite):** enumerate historical heading aliases and route tests after final copy, populate final snippet/linked-package fixtures, audit every maintained nested README/codebox and owner-facing contributor link, and implement the system. The M17A source ownership gate protects frozen APDS and user-published README material.

**Remaining before M17B:** Claude independently tests these decisions against source and D24 requirements, all blocker findings are reconciled, and owner approves the resulting architecture. Avoid treating agreed design as completed build or release.

## Out of scope / non-claims

- No modification to normative immutable APDS 1.0.0 rules, published package bytes or hosted author-owned READMEs.
- No AgentPM Developer implementation or new automatic background reindexer.
- No claim that the HTML mock's commands, live data or screenshots have been tested.
- No implicit Stage 2 completion, v0.2 public launch or passing suite status from this planning revision.

**Review requested:** identify blocking findings and specific amendments to `spec.md` or `tasks.md` with source evidence. Preserve earlier milestone history and settled product contracts. If acceptable, provide written independent approval for the **architecture plan**, not implementation or release.
