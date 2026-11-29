# M12B builder verification — 2026-11-29

Scope: finish the approved homepage's accessibility and account-state checks,
using D08, T-WEB-01/07/10 and S2-AC-13/19. M12A's reviewed layout, existing global
shell, ranking and command semantics are retained. The approved landing HTML,
its comments and the adjacent design handoff remain the design reference.

## Owner decisions and inherited work

The owner explicitly retained the compact six-kind Components link and existing
global Trending ranking. No individual-kind navigation inventory or weighted
score is required. Populated landing-to-Agent Packages/Components/Templates
journeys, scoped Trending defaults and their end-to-end acceptance are assigned
to M13A, not implemented here. Exact release/setup links remain exact.

The [M12A verification](m12a-verification.md) retains the earlier implementation,
responsive/reduced-motion/no-script, actual clipboard and source-contract checks.
Its owner visual acceptance, independent Claude approval and hosted CI passed.
Those historical results do not constitute independent review or CI for the
changes in this milestone.

## Changes justified by the checks

- The three starter-path labels move from slate-500 to slate-400. Their original
  measured contrast was approximately 4.24:1 against the page, below the 4.5:1
  small-text threshold. The shared Card's composition caption similarly adopts
  its existing muted foreground, improving the roughly 3.85–3.98:1 result. This
  affects both the interactive Card and its PNG; identity colors and layout stay
  intact.
- Header navigation links and the search-kind selector use inset keyboard
  outlines so their scrolling/rounded parents do not clip most of the indicator.
  The search input gains its own inset sky outline, distinguishing it from the
  selector inside the shared search container. No links, query semantics or
  navigation layout change. Keyboard-focused links also scroll fully into view
  when the header's narrow link area would otherwise leave the label clipped.
- The Card PNG cache identity advances to `card-v2` so a conditional request
  carrying the old renderer's ETag gets the improved image rather than a 304.
  A regression holds this behavior; live anonymous eligibility still precedes
  rendering and conditional-cache handling.

## Automated verification

Evidence is under [assets/m12b](assets/m12b).

- Full native web suite: **870 tests passed in 115 files**. Four new integration
  cases compose the real Header/HeaderFrame, homepage and Footer with a stubbed
  server-session boundary: anonymous, signed in, unavailable profile details and
  missing featured selection. They verify profile versus sign-in destinations,
  public starter commands/search composition and honest no-feature fallback.
  These are not real Clerk-session tests.
- Native typecheck, lint and an isolated production build pass. Five existing
  unused-symbol lint warnings remain. The isolated build avoids changing the
  owner's running development `.next` output.
- Scoped Prettier checks pass. The existing Card rasterization tests cover the
  shared caption change; the new conditional-request regression covers old ETags.
  No dependencies, API/CLI/SDK/schema changes or new product routes are added.

## Browser and operator evidence

The browser helper reuses the existing local CDP/isolated-Chrome pattern, with
GET/HEAD requests only; writes are blocked. Development-service GETs may be
needed for the anonymous Clerk handshake. No real credentials or signed-in
cookies are copied into the automated browser.

The **passing 20-state matrix** covers the real anonymous local homepage plus four real-component
SSR fixtures at **320/390/768/1440px**: **4316 sampled text nodes** and
**1025 focus steps**, with no contrast/focus findings or missed visible controls. Fixture documents are fulfilled only inside
the audit browser, not registered as application routes. They use the live app's
stylesheet/root font classes and test-controlled account/featured data. Native
Tab traversal is measured on the hydrated real app. Static fixtures explicitly
scroll the Tab-selected element into view before measuring its focus styling;
they do not establish hydrated session behavior or native scrolling behavior.

Contrast uses computed foreground/alpha against sampled rendered background
pixels, including gradient endpoints, with 4.5:1 for small text and 3:1 for large
text. Focus checks inspect the indicator, viewport/sticky-header clearance and
clipping, and assert every visible control was visited. Full-page captures retain
the current root geometry and a stable scrollbar so screenshot-induced resize
events cannot move text between foreground/background sampling. Screenshots
supplement these measurements. This is a scoped check,
not a claim of complete WCAG certification.

Zack confirmed every homepage field and link is accessible using Tab. Zack also
confirmed the real signed-in homepage check on 2026-11-29: profile destination,
search, featured Card and starter commands all work. That is operator-reported
real-session acceptance, separate from the simulated-session tests.

## Acceptance and remaining work

Zack confirmed independent Claude review passed with no findings for M12B on
2026-11-29. Zack confirmed all hosted CI passed on 2026-11-29. **M12B is complete.** Production
activation/external checks remain Release Band 4. The transferred M13A group
journeys remain open there and are not claimed as working populated discovery.
The final browser report and current source checksums accompany this handoff.

## Reproduce local checks

From `agentpm-web`, run `pnpm test`, `pnpm typecheck`, `pnpm lint`, and the native
production build in an isolated copy. To export the actual component fixtures:

```sh
AGENTPM_LANDING_CAPTURE_DIR="$PWD/../agentpm/specs/2026-10-09-category-hardening/assets/m12b/after/fixtures" \
  pnpm test src/app/landing-acceptance.test.tsx
```

With the local app running, from `agentpm`:

```sh
node specs/2026-10-09-category-hardening/assets/m12b/browser.mjs \
  specs/2026-10-09-category-hardening/assets/m12b/after http://localhost:3000
```

Chrome and the existing web dependency `sharp` are reused. The helper rejects
non-loopback app URLs and returns a nonzero exit on findings. A started or failed
run leaves its report incomplete if interrupted; a completed failing matrix
reports findings. Only a completed passing matrix may report pass.
