# M10A — Loop visual checkpoint

**2026-11-28: visually accepted by the owner; Template authorized next.**
Tool, Skill, Knowledge, Memory Blueprint and Instruction Profile are visually
accepted. Template is the current authorized checkpoint; Agent Bindings remains held. Full M10A acceptance,
independent Claude review and hosted CI are not complete.

## Design and delivered behavior

[D17 mapping](m10a-design-decision.md) records the initial choice and owner corrections.
Reference: approved handoff §3.2–3.3/§6 and Tool HTML’s embedded primary-inspection and
density guidance. Reuse the real Loop mark, lime kind tone and accepted shared frame.

- Shared identity/At a Glance/Get Started, independent sticky identity/tabs and Source
  follow the accepted kind pattern. Selected Health publication time is used; latest
  stable metadata never substitutes for the selected release date.
- Install and SDK loading use the actual selected response version. Loading returns
  workflow data; it does not execute a Loop. A lightweight Agent-use documentation
  link explains the single Loop dependency and phase binding roles. No Loop Run,
  invented inspect command or Harness CTA is introduced. The owner’s correction
  makes the Loop Install border and step number lime.
- Overview leads with compact Phases & transitions: open divided rows show objectives
  and actual outcome destinations. Entry-first order is a reading aid, never a linear
  execution claim. Branches, self-loops, returns and all three terminal identities are
  preserved; terminal boxes fill the destination cell. Explicit prohibitions remain
  visible as crossed-out capability labels. Names link to exact phase contracts;
  destinations navigate locally with focus below both sticky bars.
- The first pass reused detailed phase cards on both tabs. Owner feedback identified
  excessive similarity. Overview now uses compact summary rows, while Phases retains
  full objectives, a single row pairing outcome ID/description/destination, explicit/implicit outcome distinction, exact
  true/false/undeclared access, checkpoint rejection links and complete raw declaration.
  Raw declarations/access details begin collapsed. Standalone access lists only explicit
  flags; no flags produces one qualified message instead of repeated empty rows. No Agent binding candidates are
  invented for a standalone Loop.
- Summaries show six phases before Show more. Every remaining phase and transition is
  retained. Cross-phase anchors open the appropriate disclosure and focus its target.
- Access & execution policies preserves phase-execution limits, Tool retry count and
  exhaustion action, direct failure actions, phase failure handling, approval checkpoint
  identities/targets/rejection destinations and per-phase gate ordering. Absent optional
  policy groups disappear rather than becoming inferred defaults. Direct Memory
  restrictions remain distinct from separately bound lifecycle operations. Retries are explicitly additional attempts after the first failure, with singular
  wording and explained phase-failure/abort/handoff exhaustion. No permission,
  completed approval, execution, storage provisioning or local readiness is implied.
- The existing Loop structure/graph checker is reused, including outcome completeness,
  source/destination references, phase reachability and reachable terminal guards.
  Invalid or unsupported graphs retain full raw Source without a replacement workflow.
  This presentation is not a new conformance certification or termination proof.
- Layout, Overview, Phases and safe author README share request-scoped selected identity.
  The internal frontend decoded Loop becomes optional when parsing fails, preserving
  authorized raw source. The HTTP/SDK contract and existing parser export are unchanged.
  Unavailable Health never hides root/source. Full Health body redesign remains M10B.

No schema, API/backend code, CLI/SDK contract, migration or runtime behavior changes.
Shared LoopView’s standalone-definition mode preserves Agent behavior by default;
Agent regression coverage remains green. One known-valid M9A fixture now explicitly
asserts its decoded Loop exists to accommodate the optional internal view.

## Verification

From agentpm-web:

- `pnpm test`: **650 passed, 97 files**. Includes compact graph destinations/backtracks,
  entry-first reading independent of array position, complete source, exact selected
  Health/README versions, optional policy omission, implicit complete, dense workflow
  disclosure, malformed/private/wrong-kind roots, unsupported/legacy definitions and
  unreachable/no-terminal fallbacks. Existing Agent workflow, all-kind shell/SEO and
  explanatory-prose-floor regressions pass.
- `pnpm typecheck`: exit 0.
- `pnpm lint`: exit 0; six pre-existing warnings. Scoped ESLint passes.
- `pnpm build`: exit 0 in the established isolated source copy with the same dependency
  and configuration inputs. This avoids the user’s Next dev server overwriting build
  manifests during collection. Native next/font access was granted; no gate bypassed
  and no production configuration changed.
- Repo Prettier applied; `git diff --check` clean.

From agentpm-api, with only the public synthetic zero-key fixture:
`REGISTRY_PRIVATE_KEY_B64=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= .venv/bin/python -m pytest -q tests/test_docs_content.py`:
**5 passed, 184 subtests**. Feature-local Loop MDX describes Agent use, selected-version
inspection, actual control flow, policies and declaration versus readiness. No Python
files changed.

Actual `agentpm lint` on the browser fixture: **APDS standalone conformant** with only
the optional missing-$schema editor warning; Runner behavior not evaluated. No SDK,
Tool, model/provider, package publication or runtime/storage operation was invoked.

[Refinement browser report](assets/m10a/loop-refine-browser/report.json): **18 scenarios**. Overview and
Phases at 1440/768/390/320; minimal, twenty-phase dense, legacy, unsupported, unknown,
unreachable, no-terminal and withheld-Health states; README anchor and selected version
switching. Native keyboard exact install copying, corrected lime accent, access inspection,
closed raw details, cross-phase/Source focus below both docks, automatic expansion for
hidden destination phases and no body overflow pass.

These checks render production routes/components/styles with explicit synthetic RSC,
router, auth and analytics adapters. They are not live Next/private Registry authorization
or runtime/provider tests. Root authorization boundaries are unit checked; withheld
Health in the browser does not claim a live private-root authorization test. Non-GET/HEAD
requests are blocked; none were attempted. Prototype adapters do not enter production.

Preview:
http://127.0.0.1:3036/loops/99999999-9999-4999-8999-999999999999/v1.0.0/overview

Recreate by copying `assets/m10a/loop-preview` to `/private/tmp/m10a-loop-preview`, then
from agentpm-web run `node /private/tmp/m10a-loop-preview/server.mjs`.
Browser: `node /private/tmp/m10a-loop-preview/browser.mjs <output-directory> http://127.0.0.1:3036`.
[Summary](assets/m10a/loop-summary.json), logs, captures and current SHA-256 source pins
accompany this checkpoint. Earlier kind evidence remains historical wherever shared
sources or planning records have since changed.

## Acceptance and remaining work

Contributes T-DETAIL-05, T-HEALTH-05, T-PUB-09 and S2-AC-11/12. Loop visual acceptance
is complete. Template, Agent Bindings, full M10A acceptance, independent review and
hosted CI remain pending. Full Health detail stays M10B. Runtime authorization,
provider/model configuration and actual execution are separate concerns. No deployment,
publication or version bump performed.

## Final refinement verification

Owner feedback merged outcomes with their destinations and simplified undeclared
access in standalone Phases only. Overview stays compact. Current `loop-refine-*`
logs/captures verify **650 tests**, typecheck, lint (six pre-existing warnings), native
isolated production build, **5 docs tests / 184 subtests**, and the repeated **18 browser
scenarios**. Older `loop-*` logs/captures are the 645-test baseline. Formatters were
applied, and the latest source pins supersede initial Loop pins.

The browser verifies one outcome ID beside its description and destination, initially
closed access/raw disclosures, qualified no-access message, explicit denied flags,
viewport fit, preserved keyboard anchors and all earlier graph/version cases.

Selected-release data check: the current examples checkout has 3 phases, 6 transitions,
12 steps and no checkpoints. Production detail rendering imports no examples/fixture
content: facts use the selected response manifest; both workflow views interpret that
same raw Loop; source and actions use the response’s actual version. A regression keeps
the typed decoded projection deliberately stale (8 transitions/16 steps) while supplying
selected raw values (3 phases/5 transitions/8 steps/1 checkpoint), and checks the rendered
header, destinations, limit and exact source agree. Existing selected-version Health,
README and command tests remain green. This is code/regression verification; no claim
is made about the exact historical Registry artifact shown in an unprovided screenshot.
