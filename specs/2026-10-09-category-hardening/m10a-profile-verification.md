# M10A — Instruction Profile visual checkpoint

**2026-11-28: visually accepted by the owner; Loop authorized next.**
Tool, Skill, Knowledge and Memory Blueprint are visually accepted. Loop is the current authorized checkpoint;
Template and Agent Bindings remain held. M10A, Claude review and hosted CI
are not complete.

## Design and delivered behavior

[D17 mapping](m10a-design-decision.md) records the design before implementation.
Reference: approved handoff §3.2–3.3 and Tool HTML’s embedded primary-inspection,
shared-shell and density guidance. Reuse the real Profile mark, cyan kind token,
shared identity/At a Glance/Get Started/two docks, qualified Evidence and Source.

- Identity & guidance leads with role, description, expertise, objectives, principles, tone,
  verbosity and communication guidelines. Principles now precede Communication,
  with longer lists disclosed. Writing details (formatting/vocabulary) and
  audience/adaptation are initially collapsed. All authored text is
  retained; longer lists use native Show more disclosure without truncating entries.
- Constraints & compatibility appears only when boundaries, constraints or meaningful
  hints exist. Required and Preferred retain author intent without permission or
  model-behavior guarantees. Required/recommended capability hints remain separate;
  unasserted rows are omitted, with exact false values retained in Source.
  Recommendations without asserted requirements get a concise no-required-expectations
  note; false-only compatibility does not create an empty panel. No local compatibility verdict is manufactured.
- Small guidance/constraint sets sit side by side at wide widths; dense sets stack.
  Missing optional sections disappear and a minimal Profile uses full width.
- Install and Node/Python SDK snippets use the actual selected response version.
  Loading returns guidance; applying it belongs to the consuming Runner. A lightweight Use in an Agent Package documentation link explains declaring and
  binding a Profile, without another command panel. No standalone Profile Run,
  invented inspect command or Harness CTA is introduced.
- Layout, Overview and author README share request-scoped selected identity.
  Publication time comes from selected-release evidence, never latest metadata.
  The author README remains separate, safely rendered with sticky-aware anchors.
- The existing Profile parser is extracted unchanged to a pure manifest-data module
  and its existing export is retained. The internal decoded view becomes unavailable
  for malformed/future definitions while the authorized raw root/source survives.
  No invented typed persona replaces it. Unsupported standards preserve full Source
  without current-standard guidance. Unavailable Health does not hide root content.

No schema, API, SDK, CLI, migration or runtime behavior changes. Full Health & Security
body redesign remains M10B; its existing route remains reachable.

## Verification

From agentpm-web:

- `pnpm test`: **630 passed, 95 files**. Profile tests cover raw-source preservation,
  unavailable/private/wrong-kind roots, actual selected Health/README version,
  optional empty groups, all dense instructions, Required/Preferred and explicit false,
  initial disclosure state, unsupported/legacy definitions and full Source. Shared
  all-kind shell, SEO and explanatory-prose-floor tests pass.
- Focused Profile/shared/SEO/prose-floor run: **89 passed**.
- `pnpm typecheck`: exit 0.
- `pnpm lint`: exit 0; six pre-existing warnings. Scoped checks pass.
- `pnpm build`: exit 0 in an isolated copy of the current web source with the same
  dependencies/configuration. This avoids a concurrent Next dev server overwriting
  app-paths-manifest during build collection. Native Next font networking was granted;
  no build gate was bypassed or production configuration changed.
- Repo Prettier applied/checked; `git diff --check` clean.

From agentpm-api, using only the public synthetic zero-key fixture:
`REGISTRY_PRIVATE_KEY_B64=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= .venv/bin/python -m pytest -q tests/test_docs_content.py`:
**5 passed, 183 subtests**. Feature-local Profile MDX now explains inspection,
author intent, false/omitted compatibility flags and selected-version loading.
No Python files changed.

Actual `agentpm lint` on the synthetic browser manifest: **APDS standalone conformant**,
optional missing-$schema editor warning only; Runner behavior not evaluated. No SDK,
Tool, model/provider, package publishing or runtime storage operation was invoked.

[Refinement browser report](assets/m10a/profile-refine-browser/report.json): **14 scenarios**. Overview
at 1440/768/390/320, optional-empty/dense/legacy/unsupported/unknown-definition/
withheld-Health/recommendation-only/false-only states, README anchor and exact version switching. Principles precede Communication, unasserted capability rows disappear, the Agent-use
documentation link is present, and exact false source values survive. Native keyboard
writing disclosure, icon/checkmark copy of the exact install command, Source clear
of both sticky docks and no body overflow pass. Dense data retains all 20 objectives
and 12 constraints, including long wrapping identities.

These are actual production routes/components/styles rendered with explicit synthetic
RSC, router, auth and analytics adapters. They are not live Next/private Registry
authorization or runtime/provider tests. The withheld-Health browser case does not
claim private root authorization was tested live; that boundary is covered by unit
checks. Non-GET/HEAD requests are blocked; none were attempted. No mock content enters
production.

Preview:
http://127.0.0.1:3035/profiles/88888888-8888-4888-8888-888888888888/v1.0.0/overview

Recreate by copying `assets/m10a/profile-preview` to `/private/tmp/m10a-profile-preview`,
then from agentpm-web run `node /private/tmp/m10a-profile-preview/server.mjs`.
Browser runner: `node /private/tmp/m10a-profile-preview/browser.mjs <output-directory> http://127.0.0.1:3035`.
[Summary](assets/m10a/profile-summary.json), logs, captures and SHA-256 source pins
accompany this checkpoint. The original 628-test/12-scenario Profile logs and captures
are historical baseline evidence; profile-refine-\* records cover the owner refinements.
Prior checkpoints remain historical when shared sources
or planning records have since changed.

## Acceptance and remaining work

Contributes T-DETAIL-05, T-HEALTH-05, T-PUB-09 and S2-AC-11/12. Profile owner visual
acceptance is complete. Loop, Template, Agent Bindings, full M10A acceptance, independent
review and hosted CI remain pending. Required guidance and declared compatibility
are not runtime enforcement or a guarantee of model compliance. No deployment or
publication performed.
