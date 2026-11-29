# D09 / D16 — reusable Card and public PNG distribution

Builder decision recorded before implementation, 2026-11-29. S2-AC-16.
Independent Claude review passed with no new findings (user-confirmed
2026-11-29). All hosted CI passed (user-confirmed 2026-11-29). Final owner visual acceptance is not separately recorded.

The current M11B owner additions explicitly require a dynamic, latest-by-default
shareable Card, one PNG URL across inline surfaces, detail-page copy controls and
package-specific link unfurls. Choose **implement v1 now**, within those additions.
No homepage hero redesign, new CMS, image editor or generator page is included.

There is no existing package image-generation pipeline: `lib/seo.ts` points all
packages at one static `/og.png`. Next 15 already includes `next/og`; using that
API still means building public data projection, rendering, caching and tests.
It does not mean an existing OG service can simply be switched on.

- Reuse one serializable Card view and renderer for interactive web and flat PNG.
  The approved `chatpgt-updates/01-landing-approved.html` Card is the visual source.
  Image context has no drawn copy button, link styling, hover, tabs or controls.
- Reuse existing kind tones and deterministic Agent mosaic seed/gradient rules.
  The command remains exact-version text; installs/stars explicitly say total.
  Component pills show **presence of authored direct declarations**, not counts (owner correction during implementation), a resolved graph or
  proof that private/transitive dependency bytes were inspected.
- One fixed-size 1200×630 PNG route accepts only an existing package UUID and
  `latest` or exact SemVer. No user text, remote image URL or dimension parameters.
  Public Registry projection checks live namespace/publication/yank state without
  caller authorization. Generic unavailable responses reveal no private subject.
- Latest-by-default image and destination follow the highest eligible stable
  release; optional pinned snippets bind both to one release. M11A's curated
  landing selection remains exact/pinned independently of this sharing default.
- Bound in-process render cache, TTL, concurrency and payload size; reuse Registry
  rate limiting before expensive rendering. Recheck live anonymous eligibility
  **before** returning any cached PNG or conditional response. Origin caching
  must not bypass later withdrawal or public-to-private transitions.
- Markdown, HTML and BBCode wrappers fetch the same PNG and link to the same
  destination. Detail-page copy controls are the distribution UI. No private
  package gets a share control merely because its owner can view the detail page.
- Per-package OG/Twitter metadata uses that renderer for all eight kinds while
  preserving exact canonical/detail meaning. Generic site routes retain `/og.png`.

Static snapshots are a cost comparison only: cheap hosting but stale on every
release and incompatible with the approved paste-once intent. A dynamic v1 costs
an anonymous Registry read per request, bounded server CPU for cache misses and
memory for cached PNGs. No independent rendering service or paid infrastructure
is added. Prototype measurements will establish actual latency, size and limits.

GitHub rewrites external README images through Camo; its freshness is outside our
control. The result is eventually current, not live. Previously public images may
remain in third-party caches after withdrawal even when new origin requests fail.
No signed-in/private Card is representable. A real external GitHub post/publication
is not authorized by this milestone; local Markdown/PNG checks are distinct from
claiming a live GitHub integration test.

Sources consulted: [GitHub anonymized images](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-anonymized-urls),
[Next ImageResponse](https://nextjs.org/docs/app/api-reference/functions/image-response),
and the installed Next 15.5.28 implementation/types. Findings, prototype evidence,
font/output limits and concrete follow-ups will be recorded after implementation.

## Implemented v1 and measured prototype

The shared React `PackageCardFace` is adopted by Agent listing and the existing
curated landing section, with compact listing and full featured/image densities.
M12A still owns the hero move. Original M8B composition-inspector props remain
supported; no second PNG design is maintained. Public image link previews cover
all eight kinds and retain their existing generated identity shapes/colors.

The PNG is 1200×630. The ordinary Agent prototype is 69,354 bytes and a long-name,
long-version/command stress image is 76,538 bytes. A local cold raster measured
about 0.36 seconds; this is a local sample, not production capacity certification.
The bounded image context shortens long display identity/description, wraps the
complete exact command and reduces density for extreme names. It adds
“AgentPM — Agent Package Manager” **inside** the card at bottom right; the
interactive web context omits that branding line and retains real copy/link
controls. These are owner-directed context differences, not a second card.

Inter and JetBrains Mono WOFFs are vendored with OFL licenses, exact package
versions, verified package integrity and file hashes under `public/fonts/cards`.
Fonts are loaded lazily from disk; raster tests reject all outbound fetches.
Image text uses a bounded Latin profile. Unsupported authored purpose glyphs get
“Description available on the Registry.”; the detail page keeps full UTF-8.
Native identity SVG stops are converted to equivalent hex only for image context
because the image parser mishandles decimal HSL stops. Seed algorithms and web
identity colors are unchanged.

A maximum of 32 images (each at most 1 MiB) is cached for five minutes per process;
maximum two render misses run concurrently, duplicate misses coalesce, and excess
work returns a retryable 503. A successful hit still performs a no-store anonymous
Registry check first. ETags hash all model fields, including the exact version,
live package totals, signature presence, declaration and component families.
The projection uses indexed live star rows and daily install buckets, as the
package detail page does, rather than delayed discovery materialized totals.
An observed 0→1 star change therefore changes the model/cache key on the next
request; an already-open PNG is not a polling UI. Existing Registry public-read
limits (30/second, 1800/minute) precede rendering. No new quota or renderer service
is introduced. Unauthenticated or caller-authenticated private requests share the
same generic missing result. HTTP origin responses require revalidation; neither
a warm image nor a matching ETag can skip eligibility.

[Verification](m11b-verification.md) maps real-SQL DTO generation, wrapper/clipboard
checks, private/missing/malformed subjects, warm-cache withdrawal, all-kind
metadata/rasterization and bounded-work tests. Browser captures exercise the real
local app at 320/390/768/1440 widths. They do not establish Camo behavior in a live
GitHub README or represent an authenticated privacy penetration test.

Independent Claude review passed with no new findings (user-confirmed
2026-11-29). All hosted CI passed (user-confirmed 2026-11-29). Final owner visual acceptance is not separately recorded. Release Band 4 now contains a concrete operator-owned GitHub preview
check after API/web deployment. M16A can use the detail page's generated Markdown
while republishing selected examples; M17B carries this decision into the future
Developer handoff. No external README was posted by this task.
