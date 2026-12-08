# M14B: pricing/account copy, SEO and public package images

Builder evidence, 2026-12-07. Implements **M14B only**, mapping **D18** and the
remaining pricing/SEO portion of **S2-AC-17**. Zack approved visual inspection and
reported that auth looks good and works (2026-12-07). At his request, the formal
live authentication-form smoke is deferred to Release Band 4. Claude review passed
with no findings, and all hosted CI passed (user-confirmed 2026-12-07).
**M14B is complete** with the owner-approved deployed smoke retained in Release Band 4.
M14A stays complete; M14C is untouched.

## Changes and D18 rationale

Keep the approved pricing and account layouts. Prices remain Free $0, Pro $7 and
Team $19; rollout flags, account/session/provider logic, billing and namespace
entitlements are unchanged. Copy names public Agent Packages, reusable Components
and Templates, explains anonymous browsing/installing, and describes authorized
private Team sharing without implying a dedicated Registry instance.

Both `/signIn` modes use package/account language. Remove speculative SSO and
passwordless badges and the security slogan. Omit MFA marketing too: the existing
password flow explicitly reports additional factors as not configured, so a badge
would overstate what this form supports. The owner requested a single global
**Sign in** link to `/signIn`; account creation remains in the form. Existing
signed-in avatar/profile behavior is preserved.

Public package pages emit generic schema.org `CreativeWork` data, rather than
claiming every Component is an executable application, product offer or certified
system. Name, description, exact selected version, publication date, publisher
namespace and image come from the anonymous public Card projection. The namespace
has an ID/name without inventing whether its publisher is a person or organization.
Missing, private or wrong-kind projections emit no package schema. Public metadata
permits `max-image-preview:large`; account routes remain noindex and have distinct
Sign in/Create your account titles without a public canonical or social metadata.

The existing exact-version full Card remains the OG/Twitter image. The same
endpoint and React identity renderer support `?variant=thumbnail`: a high-contrast
1200-square identity without commands, badges or unreadable small text. The default
social Card stays 1200×630. The owner additionally requested that its outer dark
canvas disappear: the Card now fills the PNG bounds with no margin and transparent
rounded corners. The interactive React Card is unchanged by that export treatment.
The owner verified the actual local README embed. Chrome's raw-image viewer applies
a light image background; its white corner wedges are not opaque PNG pixels.

This supplies crawlable information, not an indexing, rich-result or thumbnail
selection promise. Relevant sources consulted:

- [Google image guidance](https://developers.google.com/search/docs/appearance/google-images)
- [Google robots directives](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- [schema.org CreativeWork](https://schema.org/CreativeWork)

Rendered baseline pricing/account HTML contained no JSON-LD scripts. The old
`head.tsx` was therefore dead in this Next version. Remove it and emit escaped
WebSite/SearchAction JSON-LD from the active root layout. The existing `/explore?q=`
search destination remains; no search-ranking or query/cursor contract changes.

For the `pages` sitemap, isolate docs-version, per-version sidebar and blog feed
failures. Keep static routes, frozen APDS references and healthy feeds, and emit
bounded operational warnings naming the failed section/version. No fabricated
content URLs or silent success for a failed source. Registry partitions and sitemap
index failure behavior stay as before. A partial pages map can remain cached for
its existing 300-second cache period after recovery; this is an intentional tradeoff
against losing unrelated static/APDS discovery during a content API outage.

## Verification and acceptance mapping

All commands below exited 0 unless explicitly described as an earlier failed probe.
Evidence lives under [assets/m14b](assets/m14b/). Product source fingerprints and
machine-readable checks are in [summary.json](assets/m14b/summary.json).

| Area                             | Evidence and result                                                                                                                                                                                                                                                                                                                                         |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S2-AC-17 pricing/public access   | Native pricing tests cover copy, unchanged $0/$7/$19, anonymous Explore and existing signed-in/rollout CTA states. Real Chrome pricing/account shells checked at 1440, 390 and 320px with no horizontal overflow.                                                                                                                                           |
| Account behavior and navigation  | Six native tests use the actual existing forms with a mocked Clerk SDK: both modes, labels, keyboard order, provider redirect/return arguments, password error without session activation, confirmation mismatch and email-verification state. Header tests cover signed-out/signed-in variants. No actual credential submission or account/email creation. |
| Focused browser arrival/Back     | Keyboard pricing → Explore arrives at top; Back returns to pricing. Direct APDS rule links clear the desktop and two-row mobile header. Uses existing M12C navigation owner; adds no restoration effect or broad native-gesture claim.                                                                                                                      |
| SEO routes/canonicals            | Actual final-build HTML checks homepage, Explore, parameterized Explore, category and namespace. Filtered Explore remains noindex with the clean canonical; public routes remain indexed. All eight exact package overviews expose truthful schema/canonical/OG/Twitter image URLs and actual PNGs with expected dimensions/content type.                   |
| Social/search variants           | Same bounded renderer, distinct variant cache/ETag identities, local fonts, no external asset fetches. All eight thumbnail kinds rasterize and remain recognizable at 128px; see the contact sheet. PNG alpha/edge tests hold transparent corners, opaque body and no outer margin.                                                                         |
| Private/legacy/negative behavior | Existing metadata negatives remain; new layout tests suppress private/wrong-kind schema. Image tests cover private/missing after cache warmup, conditional eligibility, invalid/duplicate variants, upstream errors and renderer busy/recovery. Legacy selected packages continue through the existing public projection; no backfill or migration.         |
| Sitemap reliability              | Native tests exercise empty/thrown docs versions, empty/thrown sidebars, one failed version alongside a healthy version, failed blog feed, static/APDS retention and independent Registry partitions.                                                                                                                                                       |
| Crawl capacity                   | 132 local image requests plus 30 competing shared-policy reads. Paced catalog, warm/conditional/private cases, 48-request burst, shared-budget exhaustion and window recovery passed. Precise timings/cache counts are retained in the final probe summary.                                                                                                 |
| Docs/format/build                | Full web suite: **1,045 tests / 132 files passed**. Typecheck, lint and final isolated production build passed. Lint retains five unrelated warnings. Five existing docs-content tests and both changed MDX compilations passed. Touched web/MDX Prettier and fixture Black/isort checks passed.                                                            |

The browser harness reports **25 checks passed**. Its account screenshots intentionally
show the real shell without claiming a loaded form: blocking third-party writes
prevented Clerk bootstrap, and `formPresent: false` is recorded. The native mocked-SDK
form checks do not replace a real signed-in session, live provider redirect, visual
focus check or actual email verification. The focused deployed live form smoke is tracked as an unchecked Release Band 4
item at the owner’s request (2026-12-07); no live authentication flow was altered
to manufacture a pass. Owner visual approval and the report that auth works are
recorded separately from this formal deployed verification.

## Crawl capacity, observability and keep/tune decision

The local fixture uses the real Flask public Card route and the real `public_read`
policy with an isolated memory-backed limiter; only package service data reads are
synthetic. A second test-only route uses that same shared policy. It is not a
production endpoint or a production capacity benchmark. One controlled client
identity makes every probe request; no User-Agent exemption exists.

Keep the current **30/second; 1800/minute** policy. In the 48-request warm burst,
30 eligibility/service reads succeeded and 18 image responses returned retryable
503 `upstream-throttled`; the test asserts rejected reads never reached the Card
service. Thirty competing public reads also exhaust the next image's budget.
After a controlled 65-second fixture clock advance, requests recover to 200.
Warm cached pixels and matching ETags still perform eligibility reads. The minute
ceiling is the unchanged policy, not a separately sustained 1800-request benchmark.

Final measured timings, statuses, cache hits and retry headers are retained in
[crawl-final/summary.json](assets/m14b/crawl-final/summary.json) and its requests file.
Cold rendering cost is measured separately from warm/conditional reads. A concurrent
12-image cold probe did not observe renderer saturation: local rendering serialized
without hitting the pending limit. Do not claim a live render-busy result. The
existing controlled-promise unit test deterministically verifies concurrency two,
coalescing, rejection and recovery; the route test distinguishes render-busy 503/5s
from upstream throttling and bounds forwarded numeric retry values.

The handler now records bounded fields through existing console logging: image
variant, status, cache disposition, reason, bytes and duration. It excludes IDs,
credentials and authored content. Successful responses expose cache disposition;
503s expose a bounded reason and Retry-After and are no-store. Eligibility precedes
ETag/cache access; errors/private responses have no reusable public image response.
The same renderer cache remains limited to 32 entries, five minutes, concurrency two
and 1MiB per output. External intermediaries may retain previously public images;
server revalidation cannot retract external copies.

An earlier probe expected every real cold burst to saturate the renderer. It failed
because all twelve real requests completed successfully; the harness now records
whether saturation was actually observed and relies on the deterministic pending
window test for that guard. An earlier fixture run used the wrong internal-key env
name and failed the shared-budget assertion; corrected setup uses API
`INTERNAL_CALL_KEY` matching the test web `INTERNAL_KEY`. Neither was a product
policy change. Earlier probe artifacts are retained separately from the final run.

Release Band 4 already assigns Zack the deployed first-week log review and live
GitHub/Camo checks. Keep that follow-up: legitimate crawler traffic may come through
a few shared IPs, and this local result does not prove the ceiling is adequate for
production. No load test was sent to production and no limit increase is justified
by this fixture alone. Pixel/iOS gesture acceptance remains in its existing release
checklist; this milestone does not close it.

## Reproduction

From `agentpm-web`:

```sh
pnpm test
pnpm typecheck
pnpm lint
pnpm build
PLAYWRIGHT_PACKAGE=/private/tmp/agentpm-m14b-browser/package.json node scripts/check-m14b-browser.mjs ../agentpm/specs/2026-10-09-category-hardening/assets/m14b/browser http://localhost:3305 ../agentpm/specs/2026-10-09-category-hardening/assets/m14b/selected-packages.json
node scripts/check-image-crawl.mjs ../agentpm/specs/2026-10-09-category-hardening/assets/m14b/crawl-final http://localhost:3306 http://127.0.0.1:3311
```

The actual build ran in an independent frozen-install copy at
`/private/tmp/agentpm-m14b-web`, then served on 3305 against the existing local API
at `127.0.0.1:5000` and separately on 3306 against the synthetic API at 3311.
See the [fixture instructions](manual-tests/fixtures/m14b/README.md) for startup.
The owner's dev server on 3000 and local API were left running unchanged. Temporary
verification servers are stopped after capture. Browser tooling was installed
outside app dependencies; no app lockfile/dependency changes were needed.

Docs commands from `agentpm-api`:

```sh
REGISTRY_PRIVATE_KEY_B64=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= PYTHONPATH=.:tests .venv/bin/python -m unittest discover -s tests -p test_docs_content.py
```

The key above is an all-zero synthetic test seed, never a production signing key.
Both edited MDX files also compiled using the installed MDX/GFM/directive/rehype
pipeline packages. Formatter commands: Prettier on touched web sources/scripts and
the two MDX files; `uv tool run --from black==23.9.1 black --check` and
`uv tool run --from isort==5.12.0 isort --check-only --profile black` on the new
fixture. No Rust, SDK or backend runtime code changed, so no unrelated suite is claimed.

## Risks and deferred release checks

- Claude review passed with no findings and all hosted CI passed (user-confirmed
  2026-12-07). Zack approved visual inspection and reported auth looks good and works;
  the README embed was also accepted. Milestone acceptance is complete.
- The formal deployed Clerk form keyboard/focus-visibility/mode-switch smoke is deferred
  to Release Band 4 by the owner. Automated evidence still does not claim a live
  account/provider action or signed-in browser session.
- Google/Camo deployment behavior and native gestures stay in Release Band 4.
- Partial sitemap caching and previously public external image copies have the limits
  described above. Public eligibility outages suppress schema/images rather than
  disclosing viewer-authorized private data.

No database migration, stored-data backfill, schema/APDS/SDK contract, CLI command,
search ordering, entitlement, checkout or authentication logic changed. Documentation
updates are in the existing sharing and namespace pages. Independent review, owner
visual acceptance and hosted CI passed. M14B is complete; deployment and the deferred
Release Band 4 checks are not claimed.
