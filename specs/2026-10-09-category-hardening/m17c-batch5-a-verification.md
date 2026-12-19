# M17C Batch 5: Discover and Install (Checkpoint A)

Builder verification: **2026-12-17**. CLI PR #145 and Registry PR #154 are checked out on `docs/m17c-batch5-workflows`; web remains on `feature/category-hardening`. The owner approved Checkpoint A visually and editorially on 2026-12-17 and authorized Checkpoint B. **Checkpoint B integration is in progress; C remains an unverified draft.** No package publication, paid trial, model request or v0.2 promotion was performed.

## Review the two pages

- [Discover packages](http://localhost:3000/docs-preview/v0.2/workflows/discover-packages)
- [Install and update](http://localhost:3000/docs-preview/v0.2/workflows/install-and-update)

The local staged preview was reconciled through the existing Registry docs CLI, with assertions before and after that public latest is v0.1 and v0.2 remains staged. Preview still requires the owner's existing sign-in. All seven incoming Workflow drafts compile, but only these two pages have completed builder verification. There are 85 edition pages and 52 remaining scaffolds elsewhere.

## What changed

Discover introduces public browsing, namespaces, selected-version inspection and appropriate evaluation questions for all eight artifact kinds. The actual Devwork 0.1.11 name links directly to its selected Overview. Owner feedback removed the unrelated composition/install paragraph beneath the kind table. Popularity, author declarations, conformance scopes and attributed Registry evidence remain separate from safety or local execution readiness.

Install distinguishes direct package installation from installing an authored local manifest's dependencies. The source-owned diagram uses the existing semantic renderer for three steps: authored requirements, locked graph and local installation. Its title/description rows, complete text export and Source details disclosure reuse the accepted Template treatment. The directory tree preserves lines and scrolls horizontally on narrow screens. The guide separates project archives, extracted artifacts, optional managed Python environments and user-level caches.

A real released-CLI check caught a copyable-command problem in the draft: after a direct installation in an empty directory, there is no local `agent.json`. A bare `agentpm install --frozen` fails. The guide now shows both the manifest-driven command and `agentpm install @zack/devwork-copilot@0.1.11 --frozen`. The existing CLI behavior is unchanged. Normal/refresh direct commands also repeat the spec when no local manifest exists.

## Actual installation evidence

The production-default released CLI **0.1.48** was exercised in new temporary workspaces. Model/provider/token environment variables were removed; existing cached CLI credentials were not modified, so these CLI receipts do not claim an anonymous credential context. Separate unauthenticated HTTP reads fetched the exact public Devwork manifest, README and Health response. The published manifest matches the maintained example source.

Verified commands and outcomes:

- Direct Devwork 0.1.11 installation selects eight packages: the Agent, all six Component kinds and two Tools. Its Skill contributes github-issues 0.1.2; summarize-text 0.1.11 has recorded Python dependencies.
- Frozen replay with the direct spec succeeds without changing lockfile bytes. Deliberately modified installed README content is repaired by `--frozen --refresh`, with the original lock preserved.
- A separate valid authored local Agent manifest passes strict lint, installs its declared dependencies and replays frozen. The local Agent source is not copied into the installed published-Agent directory.
- An incompatible authored requirement fails frozen replay without rewriting the lock. A conflicting direct Tool spec fails without `--update-range`; the explicit flag updates the requirement and installs successfully.
- A real Profile request at `^0.1.1` resolves to published 0.1.1 and replays frozen with that selector. It is not an invented placeholder package.
- The owner-requested concrete range example, `@zack/devwork-copilot@^0.1.11`, was also installed with the released CLI in a fresh workspace. It resolves to 0.1.11 with the eight-package graph. [Devwork range receipt](assets/m17c-batch5-a/devwork-range-verification.json). Copy-only owner refinements after the initial browser capture clarify Agent Package prerequisites, simplify the post-install explanation and distinguish local authored source from installed dependencies; the edition is recompiled and the protected preview refreshed after each edit.

The observed lock is v4. Kind-specific directories, verified archive cache and a working managed Python environment are present. Its path includes package identity, exact version, consumer target and fingerprint. Only the named resolver/distribution cache locations were observed in the user's OS cache; credential files were not inspected or changed. Model calls, Tool invocation and Agent execution are outside this install verification.

## Automated verification

| Check | Result |
|---|---|
| CLI frozen-install integration | 21 passed; isolated Registry fixtures cover all installed kinds, exact selectors, clean replay, graph failures, cached-byte reuse and refresh repair. |
| CLI install module | 60 passed, including Template kind rejection, local roots, workspace rules and dependency resolution. |
| CLI range-update module | 7 passed. |
| API selection/install and workflow docs | 69 passed, 25 subtests, including stable/prerelease/yanked behavior and the new documentation guards. |
| Real PostgreSQL docs/Explore integration | 34 passed, 123 subtests in isolated test schemas. |
| Web docs SSR/navigation/parity | 33 passed; all 85 staged routes render, including every draft. The A pages' fenced commands and dependency diagram text match compiled Markdown. |
| Browser | Chromium, Firefox and WebKit at 1440, 768, 390 and 320px, JavaScript on/off: 48 page visits. Shared table scrolling, keyboard access, viewport containment and no-JS reading checks pass. |
| Automated accessibility | Four Chromium diagram checks at those widths have zero axe violations and zero incomplete results. This is a scoped automated check, not manual assistive-technology acceptance. |
| Quality | Web typecheck, scoped ESLint and native Prettier checks pass. The new Python test passes Black, isort, flake8, pylint, mypy, Bandit and pyupgrade equivalents. No production Rust or Python code changed. |

Earlier manual/real-device approvals are not reused as evidence for these new pages. Whole-batch Claude review and hosted CI remain pending until all checkpoints are ready, following the prior batch workflow. A complete production build/full-suite rerun belongs to that final integration, rather than being claimed here.

## Migration and boundaries

The source/body-hashed retention matrix accounts for 30 H2/H3 sections from historical Explore and CLI install. Scenario-level discovery, kind evaluation, direct/authored installs, lock/range/frozen/refresh and local storage move into these two guides. Exhaustive filter/ranking/keyboard/scroll, every CLI flag, lock compatibility, target-specific errors and detailed trust policy retain named Registry discovery, CLI install or Security/maintainer reference owners. Those references are still scaffolds; working links are not a claim that their prose migration is complete. Current ranking, visibility, kind-scoped filters and namespace behavior were checked against implementations and existing PostgreSQL tests.

All 32 A-page links and all 715 legacy fragment destinations compile. The historical keyboard fragment points to the Registry discovery reference owner. The whole edition initially had build blockers in later drafts: obsolete fragment headings, two incorrectly located release-integrity links and a CI block tag without a registered sidecar. Only these build blockers were repaired; later B/C technical/editorial acceptance is still open. No new CI diagram or publication path was implemented.

Approved Batches 1–4, canonical first-run recipes, recordings, historical v0.1 bytes and published artifacts remain unchanged. Schema, SDK, install/publish runtime behavior, pricing/auth logic and public documentation selection are unchanged. Release Band 6 retains its existing corrected-CLI release and explicit docs-promotion gates.

Evidence: [source identity and installed graph](assets/m17c-batch5-a/source-verification.json), [released CLI commands](assets/m17c-batch5-a/cli-execution.json), [historical section dispositions](assets/m17c-batch5-a/historical-retention-matrix.json), [links](assets/m17c-batch5-a/internal-links.json), [cache observation](assets/m17c-batch5-a/user-cache-observation.json), [browser results](assets/m17c-batch5-a/browser-results.json), [Python quality](assets/m17c-batch5-a/python-quality.json). Full selected-release reads, lock/directory snapshots and test logs are alongside them.
