# M10A — Skill visual checkpoint

**2026-11-28: Skill visual treatment accepted by the owner; Knowledge authorized next.** Tool visual treatment is owner-accepted. M10A, independent Claude review
and hosted CI remain incomplete.

## Design and resulting behavior

[D17 mapping](m10a-design-decision.md) records the decision before implementation.
References: handoff §3.1/§3.2/§3.3 and §6–7, plus the approved Tool HTML’s shared
identity/Get Started/primary-inspection notes and the existing Agent detail shell.
There is no invented Skill mock or generic Agent composition panel.

- Reuse the accepted frame, existing two-part Skill mark, rose kind/action tone,
  truthful declared counts, independently sticky identity/tabs and shared CLI floor.
  The selected response version supplies commands and links. Publication time comes
  only from the selected Health subject, never latest-release metadata.
- Instructions & resources shows the authored entrypoint and all reference/script
  paths, with larger lists progressively disclosed. Full instructions remain in
  Instructions (the existing `/manual` route), while a distinct README stays on Readme. Paths are text, not guessed
  download routes. Scripts are not executed. Missing metadata does not inherit the
  old fetcher’s synthetic SKILL.md default.
- Tool dependency rows preserve authored selectors and match unique versions only
  in the complete authorized current Health graph. Unavailable/private, stale,
  ambiguous or conflicting route identity states never choose arbitrary DTO matches.
  Declared versus Resolved labels explain ranges versus exact versions. Identical
  exact declared/resolved identities collapse to one linked row, per owner feedback.
- Runtime/model/environment hints remain author-declared advisory metadata. Invalid
  metadata says unavailable rather than no declarations; unsupported standards retain
  full source without a replacement interpretation.
- Install → Read & bind → SDK loading is kind-correct; no standalone Skill Run or
  automatic Tool/script execution is implied. Existing Node/Python load APIs remain.
- Shared Overview Evidence reuses the accepted Tool implementation with a kind-aware
  Security link; Tool target rows stay Tool-only. Legacy Source actions now use the
  same View APDS specification label/style, followed by the visible legacy qualifier,
  per owner feedback affecting Tools as well.
- Instructions and separate Readme preserve author content and safe Markdown rendering.
  Both now opt into prefixed heading anchors and clear both sticky surfaces. The
  browser check caught and corrected the missing Readme anchor opt-in.

No backend code, migration, manifest/lock schema, CLI or SDK contract changes in this
Skill checkpoint. The prior Tool API serialization change remains separate work in
this same uncommitted M10A changeset. Shared Evidence extraction and Source refinement
are covered by Tool regression tests. Other five non-Agent routes, Agent Bindings
and existing dedicated Security bodies remain unchanged.

## Owner visual refinements

The redundant Get Started caption is removed for Skills. Manual’s visible tab and
action labels now say Instructions, preserving the `/manual` URL and API contracts.
Compatibility hints are a technical panel beneath Tool dependencies in the same
right-hand column. Absent/empty Tool declarations omit the dependency panel;
malformed declarations retain an unavailable state. Compatibility remains visible
when no Tools are declared but compatibility hints are present. A later owner
refinement omits empty compatibility hints as well; when both optional panels are
absent, Instructions & resources uses the full width. Malformed hints still show
unavailable. This follow-up passed 15 focused tests in two files and the repeated
browser checks; it is also covered by the Knowledge checkpoint’s 584-test full
suite and production build. See `skill-empty-*` evidence for these final captures.

Follow-up verification: **55 focused tests across 7 files**, scoped ESLint,
typecheck, docs (5 tests/181 subtests) and the repeated 1440/768/390/320 browser
checks pass. The full-suite/build record below is the preceding checkpoint;
this visual refinement did not rerun the full suite or production build.

## Verification

From `agentpm-web`:

- `pnpm test`: **567 passed, 86 files**, exit 0. Skill cases cover resources,
  same-name Tool versions/selectors, ambiguous/private/stale/conflicting resolution,
  invalid/empty/legacy/unsupported states, exact selected source/actions, preserved
  Manual/Readme, minimum CLI guidance, shared shell/SEO and the unchanged prose floor.
- `pnpm typecheck`: exit 0.
- `pnpm lint`: exit 0, six pre-existing warnings.
- `pnpm build`: exit 0, including frozen-standard checks and Next production build.
- Repo Prettier applied to touched TS/TSX/MDX and new checkpoint documents.
- `git diff --check`: clean. Agent, Knowledge, Memory, Profile, Loop and Template
  route trees remain unchanged.

From `agentpm-api`, using the public synthetic zero-key fixture:
`REGISTRY_PRIVATE_KEY_B64=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= .venv/bin/python -m pytest -q tests/test_docs_content.py`:
**5 passed, 181 subtests passed**. Feature-local docs describe selected Skill
inspection, dependency selectors, source/evidence and loading versus execution.
No Python files changed in this Skill slice, so no additional Python hook run is due.

[Browser report](assets/m10a/skill-browser/report.json) and screenshots use actual
Skill route components, shared HeaderFrame and production CSS at 1440/768/390/320.
Checks cover no body overflow, keyboard Install copy, exact Tool links, Source jumps
below both docks, legacy/unsupported/empty/withheld-graph states, expanded long paths,
Manual/Readme heading focus and exact version switching. No script, Tool, SDK callback
or model was executed; requests other than GET/HEAD are blocked.

The preview substitutes only data, router/link, Clerk/analytics and RSC inspection
boundaries. It is not a live Next/API/private authorization journey. Root authorization
and Health subject validation retain their existing production paths; the isolated
fixtures are not evidence that a real Registry has these sample packages.

Preview is left running for the owner:
http://127.0.0.1:3031/skills/33333333-3333-4333-8333-333333333333/v1.0.0/overview

To recreate, copy `assets/m10a/skill-preview` to `/private/tmp/m10a-skill-preview` and,
from `agentpm-web`, run `node /private/tmp/m10a-skill-preview/server.mjs`; separately
run `node /private/tmp/m10a-skill-preview/browser.mjs <output-directory> http://127.0.0.1:3031`.

## Acceptance and remaining work

This contributes T-DETAIL-04/05, T-HEALTH-05, T-PUB-09 and S2-AC-11/12 evidence for
Skill. **Owner Skill visual acceptance is complete; Knowledge is authorized next.**
Stop after Knowledge for the next visual checkpoint. Five other non-Agent kinds, Agent Bindings, all-kind M10A
acceptance, independent review and hosted CI remain pending. Full Health detail
and per-artifact trust/scan presentation stay M10B. Current resolution does not
prove a historical installed lock or byte verification on the visitor’s machine.

[Summary](assets/m10a/skill-summary.json) and current source pins accompany this
checkpoint; the Skill pins supersede the earlier Tool checkpoint for shared source
that has moved or changed since Tool visual acceptance.
