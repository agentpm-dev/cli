# M10A — Tool visual checkpoint

**2026-11-28: Tool visual treatment accepted by the owner; Skill authorized next. M10A is not
complete.** The owner requested one kind at a time; the six other non-Agent
routes and Agent Bindings are unchanged and remain pending. Shared groundwork
is not a claim that those kinds have been migrated. Claude review/CI remain pending.

## Changes and decisions

See [D17 mapping](m10a-design-decision.md), [baseline](assets/m10a/baseline.json),
[summary](assets/m10a/tool-summary.json) and the approved
`chatpgt-updates/04-tool-detail-approved.html` plus handoff §3.2/§7. Its embedded
notes are captured in `assets/m10a/mock-notes.json`. Agent/landing/Explore global
shell references were inspected, but those pages are not migrated in this slice.

- Tool adopts the existing independently docked detail frame, open identity,
  namespace attribution, meaningful At a Glance and full-width Get Started.
  Selection uses the response’s exact version, including when requested as latest.
- Interface displays real input requirements, nested structures/constraints and
  output branches, with authored or neutral variant titles. Full schemas remain
  inspectable. There are no fabricated success/error semantics from `ok` fields.
- Runtime & execution retains interpreter/version, command/args/cwd/timeout and
  declared requirements, plus required/optional environment rows. Copying the
  variable name does not read or copy a local environment value. Existing public
  defaults remain inspectable. The compact notice links to the real section.
- Starter candidates are checked with Ajv 8.17.1 against the actual schema.
  Whole examples are author-provided; assembled defaults/enums/descriptions are
  schema-derived placeholders. Unsupported/complex input that cannot be generated
  and validated uses `--input-file input.json`. Bounds avoid unbounded work;
  external refs and regex schemas are not fetched/evaluated for starter generation.
- The Run command uses an inline macOS/Linux or PowerShell 7.3+ selector with
  separate literal quoting. A duplicate other-shell disclosure was removed after
  owner feedback. These are direct Tool invocations, not Harness; purple stays the
  Tool action color. SDK loading and the shared CLI floor stay separate.
- Full source and frozen APDS links follow primary inspection; unknown and legacy
  remain qualified. A response for another kind cannot become a Tool page.
- Author README content is preserved, with safe rendering and prefixed headings
  that clear both sticky surfaces. Existing Security remains reachable under the
  new frame; its full redesign stays M10B.
- Owner visual corrections align Tool/runtime pills, compact copy/OR, schema and
  environment cards, Source buttons and CLI/tab spacing with the approved Tool
  reference and Agent shell. Overview Evidence now consumes the existing exact
  release’s validated Health projection, with unknown/legacy states preserved.
- Nullable `python_resolution` is now serialized by the authorized Tool detail
  service from the selected version, using the existing frozen validator. Missing
  or malformed stored data returns null, never invented pins or a latest snapshot.
  Recorded Python pins drive At a Glance and the resolved-environment disclosure,
  retaining full hashes and markers. Node and historical unprepared Tools omit it.

The API gains one optional read-only Tool field. No CLI, SDK, manifest/lock schema,
private auth, migration or publication change. Shared
source and display helpers are prepared for later kinds, with their routes kept
unchanged until the owner’s feedback. Selected Tool publication time is unavailable
in its current DTO; latest-release metadata is deliberately not substituted.

## Later visual refinements

Owner feedback: plain unconstrained object input/output schemas use a compact
object card, with complete JSON kept in the collapsed schema disclosure. Closed
empty objects are labeled separately; constrained objects retain inspection rather
than being described as unconstrained. The 28px sticky Tool mark now uses a 6px
radius instead of inheriting the 12px full-size mark radius.

After these refinements, focused schema/Overview/shell/prose-floor checks pass.
The full-suite/build record below is the preceding Tool checkpoint; the focused
follow-up logs are retained separately. Other kinds remain held for owner feedback.

## Checks executed

From `agentpm-web`:

- `pnpm test`: **546 passed, 83 files**, exit 0. Covers 25 starter cases,
  neutral variants/nesting, selected-version source, unsupported/legacy/empty
  states, environment-name copying, shell quoting, wrong-kind response rejection,
  README safety/anchors, shared shell/SEO/private states and the unchanged prose floor.
- `pnpm typecheck`: exit 0.
- `pnpm lint`: exit 0; six pre-existing warnings.
- `pnpm build`: exit 0, including standard-reference checks and Next production build.
- Prettier on every touched TS/TSX/feature-MDX file: clean. The generated lockfile retains pnpm’s native formatting.
- Actual local CLI `agentpm run --help` confirms the displayed input flags;
  no Tool was invoked. PowerShell quoting is unit-tested, not a Windows execution claim.

From `agentpm-api`, with the public synthetic zero-key fixture used by CI:
`REGISTRY_PRIVATE_KEY_B64=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= .venv/bin/python -m pytest -q tests/test_docs_content.py`:
**5 passed, 181 subtests passed**, exit 0. The expanded targeted API suite
(`test_tools_helpers.py`, `test_python_resolution.py`, `test_package_health.py`,
`test_package_health_security.py`, `test_docs_content.py`) passes **161 tests and
196 subtests**. Black 23.9.1, isort (Black profile), flake8, scoped mypy, pylint,
bandit and pyupgrade checks pass using the cached repo hook environments. Feature-local docs are in
`docs/v0.1/agent.json/tools.mdx`; no author README was edited.

## Visual evidence and reproduction

[Browser report](assets/m10a/tool-browser/report.json): isolated Chrome at
1440/768/390/320 with actual Tool route/components, HeaderFrame and production CSS.
Native environment-copy keys, environment/source hash focus below both sticky bars,
selected-version changes and a narrow README heading jump are checked. Legacy,
unsupported, empty, nested-schema and Node 20 cases are captured. Before captures use the
prior Tool JSX, adapting its server `use()` calls to awaited fixture data only.

The browser captures use the isolated fixture preview, rather than a live API journey. The preview explicitly replaces data,
Next navigation/link and Clerk/analytics boundaries with test-only adapters. It
is **not** evidence of a live authenticated Registry journey; the full production
build and route unit tests are separate checks. No production source was stubbed,
no private key was read, and the browser blocks non-GET/HEAD requests.

The preview is left running on **http://127.0.0.1:3030/tools/11111111-1111-4111-8111-111111111111/v1.0.0/overview**
for the owner’s review. Its package data is synthetic. To recreate it, copy
`assets/m10a/tool-preview` to `/private/tmp/m10a-tool-preview`, then from
`agentpm-web` run `node /private/tmp/m10a-tool-preview/server.mjs` and, separately,
`node /private/tmp/m10a-tool-preview/browser.mjs <output-directory> http://127.0.0.1:3030`.
Use `--before-only` for prior-UI captures.

## Acceptance and remaining work

This contributes Tool-specific T-DETAIL-04/05, T-PUB-09 and S2-AC-11/12 evidence.
It does not satisfy all-kind M10A acceptance. **Owner accepted Tool visual treatment and authorized Skill next.**
Continue only to Skill, then stop again for owner visual feedback. The owner confirmed the recorded Python pins panel
appears after selecting a Python release with a snapshot; the owner subsequently accepted the Tool visual treatment and authorized Skill. Then complete the other per-kind designs and Agent
Bindings, remaining all-kind checks and independent review/CI. Full Health tab and
per-artifact trust/scan redesign remain M10B; live signed-in private navigation and
successful runtime/provider execution are not claimed by this checkpoint.
