# Post-release fix: expanded Template commands and Tool schemas

**2026-11-29 UTC — builder verified and owner accepted.** The owner
reported production overflow when expanding Template suggested commands, then
reported the same problem with complete Tool output and input schemas.

## Cause and change

The Overview grids had an explicit two-column layout at `xl`, but their stacked
layout relied on an implicit `auto` column. Opening a long command or raw JSON
schema made that column size itself to the content, widening the entire page.
The existing inner code scrollers could not constrain the outer grid track.

Both Overview grids now explicitly use `grid-cols-1` at the base breakpoint.
Tailwind gives that column a zero minimum (`minmax(0, 1fr)`), allowing the existing
code scrollers to contain the full content. The existing `xl:grid-cols-2` branch
is retained; dense Templates and complex Tool schemas remain stacked.

Only these two production files changed in `agentpm-web`:

- `src/app/templates/[templateId]/[version]/overview/page.tsx`
- `src/app/tools/[toolId]/[version]/overview/page.tsx`

Commands, schemas, copy buttons, native disclosures and package data retain their
existing behavior. No global clipping workaround, new component API, backend,
manifest or CLI/SDK change was added. Product usage documentation is unchanged
because this restores the already-documented disclosure/scroll/copy interaction.

## Reproduction and verification

- [Production Template reproduction](assets/disclosure-overflow/production-before/report.json):
  the selected public Template route expanded a **390px** page
  to **1363px**. The report records the exact selected public URL and command
  text; no credentials were used and only GET/HEAD was allowed.
- [Local before](assets/disclosure-overflow/before/report.json): actual production
  route/layout/component/CSS with explicit fixture adapters reproduced **1363px**
  for Template commands and **4773px** for each Tool schema on a 390px viewport.
  All three affected disclosures reproduced before the fix.
- [Local after](assets/disclosure-overflow/after/report.json): **24 disclosure
  checks pass** at 320/390/768/1440, covering ordinary/dense Templates and
  ordinary/complex Tool input/output schemas. Expanded sections remain within
  the viewport; long code scrolls internally and its far end remains reachable.
  All raw text is preserved and **40 exact command clipboard comparisons pass**.
  Screenshots retain narrow/desktop examples. The adapters do not represent a
  live private Registry session, and no suggested command was executed.
- Focused native tests: **23 passed** across Template Overview, Tool Overview and
  CodeBox tests. `pnpm typecheck`, scoped ESLint and repo Prettier pass. Existing
  CodeBox tests emit React `act` warnings; all assertions pass. No unrelated test
  cleanup was included.

Commands from `agentpm-web`:

```sh
pnpm exec vitest run 'src/app/templates/[templateId]/[version]/overview/page.test.tsx' 'src/app/tools/[toolId]/[version]/overview/page.test.tsx' src/components/ui/CodeBox.test.tsx
pnpm typecheck
pnpm exec eslint 'src/app/templates/[templateId]/[version]/overview/page.tsx' 'src/app/tools/[toolId]/[version]/overview/page.tsx'
pnpm exec prettier --check 'src/app/templates/[templateId]/[version]/overview/page.tsx' 'src/app/tools/[toolId]/[version]/overview/page.tsx'
```

For the meaningful layout regression, copy `assets/disclosure-overflow/preview/`
to `/private/tmp/disclosure-overflow-preview/`. From `agentpm-web`, start
`node /private/tmp/disclosure-overflow-preview/server.mjs`, then run:

```sh
node /private/tmp/disclosure-overflow-preview/browser.mjs /private/tmp/disclosure-overflow-review http://127.0.0.1:3040
```

The browser check fails on the original implicit-column layout. Its before mode
(`--baseline`) records the three original reproductions without treating them as
passing tests. This is a browser regression because jsdom does not calculate CSS
layout; no class-name-only unit assertion is substituted for width measurements.

[Summary](assets/disclosure-overflow/summary.json) and scoped logs accompany the
record. Full application suites/build and hosted CI were not rerun for this
two-class layout patch; the focused checks above are the actual executed checks.
The already completed Release Band 3 record remains historical. This follow-up
still needs the normal web delivery checks, redeployment and a production
expanded-disclosure recheck; it has not been deployed by Codex. No later milestone
work was started.

## Owner acceptance

The user confirmed the fix looks good and the overflow is fixed. This records
acceptance of the Template/Tool disclosure correction. No additional code changes
were needed. That confirmation does not separately identify a CI run or deployed
revision; earlier delivery qualifications remain historical verification limits.
