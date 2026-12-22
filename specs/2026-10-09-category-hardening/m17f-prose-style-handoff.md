# M17F prose-style handoff — v0.2 docs editorial pass

Independent Claude review, 2026-12-22. This is an **editorial handoff for Codex**, not a blocking review finding and not completion evidence for M17F. Nothing here changes product semantics, snippets, pins, routes or test expectations.

The v0.2 corpus is well edited on the usual markers. The problems that remain are **rhythmic**, not lexical: the prose is accurate and dense but falls into one repeated sentence shape often enough that a reader notices the pattern instead of the content.

## Method, so this is reproducible

Measured over all 85 compiled pages (`compile_edition(Path('docs/v0.2'))`), with code fences, tables, inline code, headings and HTML stripped before analysis. Paragraph = a prose line of 40+ characters that is not a heading, table row, list item or block marker.

## What is already clean — do not "fix" these

Confirmed absent or negligible across the corpus. Do not spend effort here, and do not let a rewrite introduce them:

| Marker | Count |
| --- | --- |
| `leverage` / `utilize` | 0 |
| `seamless` / `robust` / `powerful` / `rich` / `comprehensive` | 0 |
| `it is important to` | 0 |
| `allows you to` / `enables you to` | 0 |
| `ensure that` | 0 |
| `keep in mind` / `note that` | 0 |
| `in order to` | 1 |
| em dashes | 8 |

Two more things that look like defects and are not:

- **Repeated sentences across sibling pages are correct.** Of 68 verbatim-repeated prose sentences, 66 are between deliberately parallel pages: `reference/sdk/node` + `reference/sdk/python` (37) and `run/node` + `run/python` (29). Parallel language-specific references *should* say the same thing in the same words. Leave them identical. Only 2 incidental duplications exist (`workflows/publish` + `workflows/publish-new-version`, and a shared line across three `reference/cli/*` pages); both are harmless.
- **`reference/sdk/harness.mdx` is terse on purpose.** It averages 7.1 words per sentence over 471 sentences — the only page under 9. That is API-reference register ("Alias of [run](#run); same completion/blocking behavior."), and it is right. Do not lengthen it.

---

## Finding P1 — The "Fact. Caveat." metronome (primary issue)

**16 of 82 prose-bearing pages build 50% or more of their paragraphs as exactly two sentences**, nearly always shaped *[assertion]. [qualification that narrows it].* Corpus mean is 12.3 words per sentence with a standard deviation of 4.1–7.1, so the pairs are also near-identical in length. The result is an audible two-beat cadence that runs for whole sections.

The worst pages are the **newcomer-facing `concepts/` cluster** — exactly where this costs the most:

| Page | Paragraphs | Two-sentence paragraphs | Avg words/sentence |
| --- | --- | --- | --- |
| `workflows/publish-new-version.mdx` | 20 | 60% | 15.3 |
| `concepts/lifecycle.mdx` | 22 | 59% | 13.1 |
| `concepts/validity-and-readiness.mdx` | 22 | 59% | 12.7 |
| `start/build-an-agent-package.mdx` | 44 | 59% | 11.8 |
| `concepts/agent-packages.mdx` | 19 | 58% | 14.4 |
| `workflows/discover-packages.mdx` | 19 | 58% | 13.3 |
| `components/knowledge.mdx` | 14 | 57% | 14.0 |
| `concepts/choose-a-component.mdx` | 21 | 57% | 14.6 |
| `run/configure-harness.mdx` | 14 | 57% | 13.9 |
| `components/knowledge/vector.mdx` | 16 | 56% | 13.7 |
| `components/loops.mdx` | 17 | 53% | 13.1 |
| `components/loops/author.mdx` | 21 | 52% | 13.1 |
| `concepts/composition.mdx` | 20 | 50% | 12.6 |

### The clearest instances

`concepts/validity-and-readiness.mdx:9` — two parallel negations back to back, the second opening with "And":

> A valid Agent Package is not necessarily a runnable Agent Package.
> And a runnable definition is not necessarily ready to execute in your environment.

Suggested direction — one sentence carrying both steps, so the distinction lands once instead of twice:

> A valid Agent Package is not necessarily runnable, and a runnable definition is not necessarily ready to execute in your environment.

`concepts/lifecycle.mdx:21`:

> Validation tells you about what was checked.
> It does **not** prove that a particular Runner is configured to execute the package.

Suggested direction — subordinate the caveat rather than giving it its own beat:

> Validation tells you what was checked, not whether a particular Runner is configured to execute the package.

`concepts/lifecycle.mdx:23` — a mechanical matched pair; vary the second or fold them into one line:

> To create your own definition, see [Build an Agent Package](...).
> To inspect the exact manifest fields, use the [Manifest reference](...).

### What to do

Target roughly a third of the two-sentence paragraphs on the pages above — enough to break the pattern, not enough to flatten the content. Preferred moves, in order:

1. Fold the caveat into the assertion with a subordinate clause (`not`, `though`, `while`, `which`).
2. Join two parallel short paragraphs into one three-clause sentence.
3. Let a genuinely important caveat stand alone — the pattern is only a problem when it is the *default*.

**Do not** achieve variety by deleting the distinction. These caveats are the product's substance; the fix is prosody, not precision.

---

## Finding P2 — Runs of consecutive negation-definitions

140 negation-definitions across the corpus, in **27 runs of 3+ consecutive paragraphs** where every paragraph carries one. Most individual instances are necessary — `--frozen` really does not mean offline, unknown really is not the same as failed — so this is about *consecutive* density, not the construction itself.

Heaviest runs, each worth a pass:

| Location | Consecutive paragraphs |
| --- | --- |
| `reference/registry-discovery.mdx:57-100` | 8 |
| `security/telemetry.mdx:50-68` | 7 |
| `reference/cli/install.mdx:118-139` | 6 |
| `security/malware-scanning.mdx:33-45` | 5 |
| `components/loops.mdx:41-51` | 4 |
| `reference/apds.mdx:60-66` | 4 |
| `reference/environment.mdx:90-126` | 4 |
| `reference/manifest.mdx:23-53` | 4 |
| `reference/memory-contracts.mdx:304-312` | 4 |
| `reference/python-dependencies.mdx:360-413` | 4 |

For each run, recast one or two paragraphs **positively** — state what the thing *is* or *does*, and let the surrounding negations keep their force. `reference/manifest.mdx` is the single densest page at 9 negations.

Also note `reference/package-health-api.mdx:234` and `security/telemetry.mdx:56` are the only two paragraphs stacking 3+ negations *within one paragraph*. Both are worth splitting.

---

## Finding P3 — "rather than" overuse

69 occurrences. Concentrations: `reference/harness-protocols.mdx` (6), `workflows/install-and-update.mdx` (4), `reference/apds.mdx` (4).

Where it marks a real contrast, keep it. Where it is doing the work of a plain "not", "instead of", or a simple positive statement, vary it. Same note as P2: this phrase is load-bearing in a product built on careful distinctions, so thin it rather than purging it.

## Finding P4 — "Each X ..." sentence openers

36 occurrences. Heaviest: `reference/sdk/harness.mdx` (4), `reference/knowledge-formats.mdx` (4), `run/understand-runs.mdx` (3). Low priority — only worth touching where two land in the same section.

---

## Out of scope for this handoff

- No changes to snippets, fenced code, tables, JSON guides, captions, kind badges, pins, package identities, routes, fragments or heading text. Heading edits would move `heading_id` targets that `from-v0.1.json` fragments resolve against, and the compiler enforces those at build time.
- No changes to `reference/sdk/node` / `reference/sdk/python` or `run/node` / `run/python` parallelism (see above).
- No v0.1 edits. v0.1 is archived and its exports are byte-pinned.
- No reopening of owner-approved editorial decisions recorded in `operations/m17f-editorial-decisions.md` and the retention-decision reports.

## Verification after edits

1. `compile_edition(Path('docs/v0.2'))` compiles all 85 pages with 0 scaffolds.
2. Docs suite green, including the `test_docs_*` files now selected by `release-contract.yml`.
3. Web suite and typecheck green; re-export `docs:fixtures:export` because `source_digest` moves whenever source bytes change, and commit the regenerated `src/test-fixtures/m17b/edition.json`.
4. Re-run the P1/P2 measurements and report the new two-sentence-paragraph percentages for the 13 pages in the table.
5. Include the prose-word-count delta in the **v0.2 size report** that `tasks.md` still has open; this pass will move that number and the report should attribute it.
