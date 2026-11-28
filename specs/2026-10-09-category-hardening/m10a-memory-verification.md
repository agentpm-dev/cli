# M10A — Memory Blueprint visual checkpoint

**2026-11-28: Memory visually accepted by the owner; Instruction Profile authorized next.**
Tool, Skill, Knowledge and Memory Blueprint are visually accepted. Instruction
Profile is the current authorized checkpoint; Loop, Template and Agent Bindings remain held. M10A, independent Claude
review and hosted CI are not complete.

## Design and delivered behavior

[D17 mapping](m10a-design-decision.md) records the choice before implementation.
Reference: approved handoff §3.2–3.3, Tool HTML’s shared shell/primary-inspection/density
notes, and the accepted Knowledge principle: explain the concept first, expose the
complete technical contract second. Existing real Memory mark and teal tone are retained.

- Shared identity header, At a Glance, independent compact identity/tabs, source/standard
  links and CLI floor adopt the accepted shell. Selected Health publication time is used;
  latest publication metadata never substitutes for the selected release date.
- Install → Inspect → SDK loading uses the selected response version. Memory is a
  declarative Blueprint; inspection/loading does not provision storage or execute policy.
- Overview leads with Spaces & record contracts and declared Lifecycle operations.
  Space model, descriptions, scope, record types and retrieval modes are visible.
  Capacity/retention/append-only rules disclose when declared; missing optional rows do
  not fill the primary view. Small blueprints sit side by side; dense data stacks.
  Beyond six spaces/four operations, native disclosure retains all remaining declarations.
- Exact space/record-type links target a unique packaged contract in this selected
  version. Missing or ambiguous subjects do not produce arbitrary links. Overview
  Lifecycle links focus the corresponding operation on the specialized tab below both docks.
  The initial cramped lifecycle glyph was replaced with a cycle-arrows icon after owner feedback.
- Lifecycle retains full input/output/target subjects, output mode, trigger type/space/
  threshold/interval, source handling, preserve-provenance and cascade-derived-records,
  including explicit false values. Complete declaration JSON remains inspectable.
  No default output mode or running trigger/schedule is invented.
- Record contracts retains contract selection, selected model/version/schema paths,
  envelope/content fields, authored field governance and complete packaged schema.
  Unknown/duplicate requested subjects do not silently choose a different contract.
  An embedded conflicting subject does not project another contract’s governance.
- Technical details & build metadata is secondary. Scope descriptions, record schema
  paths/versions, recorded build fields/hashes/source-schema inventory and full contract
  index remain available. Shared icon/checkmark/reset hash controls copy exact values.
  Build metadata is distinct from Registry verification and local readiness.
- Author README and safe Markdown are preserved with shared sticky-aware heading anchors.
  Layout, Overview, Lifecycle, contracts and README share request-scoped resolved identity;
  the same release stays selected when the URL says latest. Full Health redesign stays
  M10B; the existing Security body is retained.
- Raw Memory data uses the existing parser without its empty-map failure fallback.
  Missing/malformed required structures stay unavailable, not an inferred empty Blueprint.
  Unsupported standards preserve complete source without current-standard interpretation.

No schema, migration, backend code, CLI or SDK contract changes in this Memory checkpoint.
The earlier Tool serialization work remains separate in this uncommitted M10A changeset.

## Owner visual refinements

Keep Overview’s adaptive two-panel layout. Record contracts now puts Blueprint content
fields first in a compact type/required table. Selected contract identity/model/schema
version remains light; source/generated paths are collapsed. Standard record envelope
and complete packaged schema also start closed. All information remains inspectable.

Field-level governance is one compact table, with classifications/sensitivity combined
and persistence/sharing adjacent. All four columns fit on mobile; classifications stack
within their cell. False sharing is Restricted, false persistence is No, and missing
annotations remain Not declared. Positive Yes annotations explicitly do not override
other restrictions. Each field can reveal its exact JSON Schema pointer, including
escaped property names and array items. No red warning treatment or enforcement claim.

Lifecycle trigger eligibility is more prominent. Literal supported durations such as
P14D are shown as Every 14 days with their exact original value. Calendar-dependent,
zero or unfamiliar durations are not guessed. Authored eligibility still requires a
configured compatible runtime; it is not a running schedule. All raw operation,
schema, build/index and file-path disclosures are verified closed initially.

## Verification

From agentpm-web:

- `pnpm test`: **615 passed, 93 files**. Covers raw/fallback distinction, optional/false
  policy values, all twenty spaces/twelve operations, exact selected contract/version,
  unavailable/ambiguous/conflicting contracts, governance and complete source/schema,
  README, shared all-kind shell/SEO and unchanged explanatory-prose floor.
- The final width-only mobile adjustment then passed both governance tests and the
  repeated four-width browser checks; it was included in the final isolated build.
- `pnpm typecheck`: exit 0.
- `pnpm lint`: exit 0; six pre-existing warnings. Scoped ESLint also passes.
- `pnpm build`: exit 0 in a temporary isolated copy of current source and the same
  dependencies/configuration. In-place builds were contending with the running Next
  dev server, which rewrote app-paths-manifest to only four development routes during
  page collection. Isolation avoids that concurrent writer; Google Fonts access was
  granted to native next/font after sandbox network denial. No formatter/lint/build
  gate was disabled and no production configuration was changed.
- Repo Prettier applied and checked; `git diff --check` clean. Other unadopted kind
  route trees remain unchanged.

From agentpm-api, with the public synthetic zero-key fixture:
`REGISTRY_PRIVATE_KEY_B64=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= .venv/bin/python -m pytest -q tests/test_docs_content.py`:
**5 passed, 182 subtests**. Feature-local docs explain selected-version inspection,
contract availability, policies and runtime requirements. No Python files changed.

Actual `agentpm lint` validates the browser fixture against its bundled declared
APDS 1.0.0 standard: standalone conformant, optional missing-$schema editor warning,
Runner behavior not evaluated. `agentpm memory inspect --help` confirms action syntax.
No memory store, lifecycle operation, Tool, SDK callback or model was invoked.

[Browser report](assets/m10a/memory-browser/report.json): **20 scenarios**. Overview
at 1440/768/390/320; Lifecycle and contracts at 1440/390/320; empty, malformed, legacy,
unsupported, withheld evidence and dense states; unavailable/conflicting contracts;
README anchors and exact version switching. Keyboard policy/technical/schema disclosure,
full hash icon/check/reset, all long paths, source and operation focus below both sticky
bars and no body overflow pass.

[Refinement browser report](assets/m10a/memory-refine-browser/report.json) repeats
contracts/governance/lifecycle at 1440/768/390/320 and checks Overview raw disclosure
independence. It covers a 32-annotation fixture, content-before-envelope, exact schema
paths, all four mobile governance columns fitting without horizontal scrolling,
keyboard opening and qualified readable intervals. The preceding 20-scenario report
remains baseline evidence. Final refinement uses `memory-refine-*` logs and captures.

These checks render actual route/components/styles with explicit synthetic fixture,
router, auth/analytics and RSC inspection adapters. They are not live Next/private
Registry authorization or runtime/provider tests. Non-GET/HEAD requests are blocked.
The samples do not claim that a real Registry has these fixtures or that its stored
record schemas establish a running backend.

Preview remains available:
http://127.0.0.1:3034/memory/77777777-7777-4777-8777-777777777777/v1.0.0/overview

To recreate, copy `assets/m10a/memory-preview` to `/private/tmp/m10a-memory-preview`,
then from agentpm-web run `node /private/tmp/m10a-memory-preview/server.mjs`.
Baseline browser runner: `node /private/tmp/m10a-memory-preview/browser.mjs <output-directory> http://127.0.0.1:3034`.
Refinement runner: `node /private/tmp/m10a-memory-preview/browser-refine.mjs <output-directory> http://127.0.0.1:3034`.
[Summary](assets/m10a/memory-summary.json), logs, screenshots and current SHA-256 source
pins accompany the checkpoint. Earlier Tool/Skill/Knowledge pins are historical where
shared source or planning documents have since changed.

## Acceptance and remaining work

Contributes T-DETAIL-05, T-HEALTH-05, T-PUB-09 and S2-AC-11/12. **Memory visual acceptance is complete. Instruction Profile is authorized next;
remaining kinds/Agent Bindings, full M10A acceptance, independent review and hosted CI
remain pending.** Memory Runtime availability, backend provisioning,
actual data persistence and policy enforcement remain separate runtime concerns.
Full selected-release Health/trust/scan detail stays M10B. No publication or deployment.
