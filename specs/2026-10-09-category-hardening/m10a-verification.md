# M10A builder handoff

**2026-11-28 — M10A complete. Builder verification, visual acceptance, independent review and hosted CI passed.**
The owner visually accepted Tool, Skill, Knowledge, Memory Blueprint, Instruction
Profile, Loop and Template in sequence. Agent Overview/Examples were accepted in
M9A/M9B. The final Agent Bindings inspector is implemented and builder-verified.
The user confirmed independent Claude review passed with no further findings after
the action-gate regression coverage was added. The owner also confirmed final Bindings visual acceptance. The user confirmed all hosted CI passed.

## Delivered scope

All eight kinds use the existing identity/Get Started/At a Glance/docked tabs
hierarchy without flattening their specialized inspection. See the
[D17 decisions](m10a-design-decision.md) and checkpoint records linked below.
The accepted package-kind pages were preserved during final preparation.
Agent Bindings was the remaining explicit M10A design-adoption item.

The only backend code change in M10A is the owner-requested, read-only selected
Tool Python-resolution projection. It validates recorded snapshots and returns
null for unavailable/invalid records. No schema, migration, manifest, CLI/SDK
contract, publication, runtime, deployment or release change was introduced.
Full Health & Security/per-artifact trust and scan presentation remains **M10B**;
existing Security routes remain reachable. Overview Evidence reuses version-bound
Health projections with qualified Registry attribution.

## Approved references and cross-kind audit

References are `assets/mocks/chatpgt-updates/03-agent-package-detail-approved.html`
(including BINDINGS notes/markup), `04-tool-detail-approved.html` (including shared
shell, I/O variants, density/action notes and primary-inspection questions),
`02-explore-approved.html` (owner-approved Template identity only), and
`AgentPM_Stage2_Web_Design_Decisions_Handoff.md` §§3.2–3.3, 6–7.
The HTML is reference material, not production mock data or navigation code.
Production tokens, prose floor and authored semantics govern adaptations.

| Kind                | Primary inspection and retained tabs                                                                               | Evidence / deliberate adaptation                                                                                                                                                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Agent Package       | Overview composition/execution; Examples, Readme, Bindings, Health & Security retained                             | M9A/M9B accepted; [Bindings verification](m10a-bindings-verification.md) implements the compact authored reference rather than repeating effective capabilities.                                                                                               |
| Tool                | Interface; Runtime & execution; Readme and Security retained                                                       | [Tool checkpoint](m10a-tool-verification.md): actual input/output variants, all environment rows, recorded Python distributions, exact selected-version actions. Complex schemas disclose instead of forcing tiny field cards.                                 |
| Skill               | Instructions & resources; optional Tools/Compatibility; Instructions on stable `/manual`, distinct Readme/Security | [Skill checkpoint](m10a-skill-verification.md): no duplicate matching dependency rows; absent optional panels disappear and instructions take full width. No automatic script execution.                                                                       |
| Knowledge           | Context documents/usage; Vector prepared corpus/content/retrieval; full technical/build disclosure                 | [Knowledge checkpoint](m10a-knowledge-verification.md): different concepts get different layouts, optional index omitted, all docs accessible. File metadata/unavailable content is truthful; a generic packaged-file browser is not invented.                 |
| Memory Blueprint    | Spaces/record contracts; lifecycle summary; Record contracts and Lifecycle tabs                                    | [Memory checkpoint](m10a-memory-verification.md): content before standard envelope, compact field governance, all raw contracts/build data collapsed. This describes structure, not live user memories or scheduled execution.                                 |
| Instruction Profile | Identity/guidance; constraints/compatibility; Readme/Security                                                      | [Profile checkpoint](m10a-profile-verification.md): Principles precede Communication; unasserted compatibility rows omitted. Required/Preferred remain authored intent.                                                                                        |
| Loop                | Compact phase/transition summary; policies; detailed Phases, Readme/Security                                       | [Loop checkpoint](m10a-loop-verification.md): outcome description and destination combined in detail, nonlinear and terminal transitions preserved, no invented execution order.                                                                               |
| Template            | Scaffold overview; variables/suggested commands; Readme/Security                                                   | [Template checkpoint](m10a-template-verification.md): `agentpm new`, first next step only, complete commands disclosure, matching declaration/resolution one row. Destination-derived variable precedence is explained; commands are not executed by the page. |

Shared-shell tests cover all eight kinds, exact selected version/prerelease versus
latest, namespace attribution, identity/stars, applicable actions and preserved
tabs. Per-kind route/fetch tests cover legacy, unsupported, empty and unavailable
source, selected-release Health and exact source/README. Source links distinguish
the manifest from the frozen standard; inference is not conformance and a
declaration is not a validation result. Shared minimum CLI guidance remains
**0.1.36**, separately explaining installation and Runner readiness. Author README
prose is preserved through the existing safe renderer, not rewritten.

## Final verification

The [summary](assets/m10a/summary.json) and
[source checksums](assets/m10a/source-checksums.json) identify this final handoff.
Earlier per-kind counts/checksums are historical checkpoints, not current totals.

From `agentpm-web`:

- `pnpm test`: **683 passed, 101 files** ([log](assets/m10a/final-web-tests.log)).
- `pnpm typecheck`: exit 0; `pnpm lint`: exit 0, six existing warnings.
- `pnpm build`: exit 0 in the established isolated source copy with the same
  dependencies/configuration. This avoids concurrent writes to the owner's
  Next dev build directory. Native configured font fetching was authorized; no
  type/lint/build gate was disabled ([build log](assets/m10a/final-build.log)).
- Repo Prettier check on changed/new JS/TS/TSX/JSON: pass. Feature-local MDX is
  formatted. `git diff --check` is clean in web, API and CLI spec repositories.

From `agentpm-api`, with the public synthetic zero-key test fixture only:

```sh
REGISTRY_PRIVATE_KEY_B64=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= .venv/bin/python -m pytest -q tests/test_tools_helpers.py tests/test_python_resolution.py tests/test_package_health.py tests/test_package_health_security.py tests/test_docs_content.py
```

**161 passed, 199 subtests**. After the final Agent inspector docs update,
`tests/test_docs_content.py` also passes **5 tests / 184 subtests**.
The `pre-commit` executable is unavailable in this environment. Equivalent scoped
checks used its cached native tool environments on the three touched Python files:
Black 23.9.1 check, isort Black-profile check, flake8 (120 columns), scoped mypy
(`--follow-imports=silent --ignore-missing-imports`), pylint with repo rcfile,
bandit excluding test assertions, pyupgrade `--py39-plus`, trailing whitespace,
EOF and merge-conflict hooks. All pass; individual logs are in `assets/m10a/final-*.log`.
No Python code was changed during this final inspector pass.

[Bindings browser report](assets/m10a/bindings-browser/report.json): **11 scenarios**,
including four viewport widths, dense/empty/unsupported/unknown/unavailable states,
selected version switching, native keyboard disclosure, and source/execution jumps
opening/focusing targets below both sticky bars. Production routes/components and
CSS run through explicit synthetic RSC/router/auth/inspection adapters. This is
not a live Next/Registry/private-authorization or Runner journey.

[Long-command report](assets/m10a/long-command-browser/report.json): **all eight
kinds at 1440/768/390/320px**, 20 visible copy controls per width (**80 exact
clipboard comparisons**). Nineteen blocks per width require internal horizontal
scrolling with the deliberately long synthetic name. The full text can be reached
by scrolling; copy controls remain on screen and keyboard accessible; clipboard
content matches the entire command, not its visible truncation. No page overflow
or styling fix was needed. Hidden setup controls are outside this specific check;
normal setup and format interactions remain covered by existing tests/checkpoints.
No command, Registry publication or model call was executed.

## Review follow-up: kind-specific action gates

The review identified correct but insufficiently asserted `ComponentGetStarted`
kind gates. `ToolActions.test.tsx` now has one seven-kind parameterized contract
matrix. Each case uses a deliberately selected `2.3.4` release and checks the
primary heading and actual clipboard command. Only Tools offer direct Run;
Skills link to instructions; Knowledge/Memory offer their inspection commands;
Profiles/Loops load declarative definitions; Templates offer Create project and
next-step navigation with neither Install nor SDK loading. Both Node and Python
load commands are checked for each applicable kind. Negative assertions reject
Tool Run commands/captions on every other kind.

The focused file passes **10 tests** and the full web suite passes **683 tests /
101 files**. Typecheck, lint (six existing warnings), scoped ESLint and Prettier
pass. [Mutation proof](assets/m10a/action-gates/summary.json) confirms failures for
Run on every kind, the Tool-only caption on every kind, and Template's primary
heading changed to Install. Temporary Vite transforms applied mutations only to
the test module graph; production files were never rewritten for those probes.
Failures come from contract assertions/expected missing headings, not import or
compilation errors.

No product behavior changed. The prior production build/browser/API results remain
applicable; [source comparison](assets/m10a/action-gates-production-unchanged.json)
confirms production inputs are unchanged. That build preceded the added test
matrix; the new tests were separately typechecked and run. Earlier focused logs
are historical; current full-suite/type/lint logs and source pins are refreshed.

## Acceptance and retained limitations

- Owner visual acceptance is complete for all package-kind checkpoints and the
  final Agent Bindings inspector, as explicitly confirmed by the user.
- Independent Claude review passed with no remaining findings, as confirmed by
  the user. The user also confirmed all hosted CI passed.
- Browser adapters intentionally do not establish real private access, production
  deployment behavior, local runtime readiness, file-content availability or model
  quality. Existing authorization/withholding unit tests and selected-version
  adapters are regression checks, not substitutes for production verification.
- Full Health detail redesign is M10B, not missing M10A work. Existing absent
  metadata is not manufactured; historical timestamps/Python pins/file readers
  may remain unavailable according to their actual source contracts.

No additional M10A implementation gap was found in the final cross-kind audit.
The independent-review gate is satisfied by the user's confirmation, separately
from builder verification. Visual acceptance and hosted CI are complete. **M10A is complete.**
