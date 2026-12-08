# M13A builder evidence

Read [the verification record](../../m13a-verification.md) and `summary.json` first.
`source-pins.json` records the base commits, changed source hashes, unchanged M12C
navigation sources, approved mock/handoff hashes and isolated production build ID.
`checksums.json` covers the committed evidence files; it is a local audit manifest,
not a Registry verification claim.

`ci-driver-followup.json` records the Registry CI repair and updated API source
hashes. It supplements the original builder pins: explicit nullable SQL casts are
verified with psycopg 3 and psycopg2. The original browser evidence is unchanged.

## Final checks

- Web: `pnpm test`, `pnpm typecheck`, `pnpm lint`, scoped native Prettier and `pnpm build`.
  The build ran in a temporary copy with the same runtime source, preserving the
  owner's port-3000 dev server.
- API: `REGISTRY_PRIVATE_KEY_B64=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= .venv/bin/python -m pytest -q`,
  with `AGENTPM_SEARCH_TEST_DATABASE_URI` pointing to a separate local PostgreSQL
  fixture database. `AGENTPM_EXPLORE_PLAN_REPORT` recorded `query-plan.json`.
- API hooks: `pre-commit run --files` for the changed Python/service/test files,
  workflow and local docs. Existing Pylint/Bandit findings remain and are recorded
  alongside baseline reproductions. The new test file passes all hooks.
- Browser: `node browser.mjs <output-directory> http://localhost:3305`, using the
  existing temporary Playwright installation. `M13A_BROWSERS`,
  `M13A_REPEAT_GROUPS` and `M13A_CASE_PATTERN` scope engines, repeated groups and
  targeted follow-ups. No application dependency or test route was added.

`historical-tool-checks.json` records two anonymous public Registry search results
for the named historical Tools, confirming missing actions/environment metadata.
All browser and database verification used local services; these supplemental
public GETs made no production writes.

## Browser reports and attempts

`final-interactions.json` is the final 127-case Chrome/Firefox/WebKit run, including
90 repeated Back journeys (ten for each group in each engine), pagination,
kind-specific Namespace preservation, active-chip visibility and Home/Pricing
header-query reset. `final-responsive.json` adds ten final 320px/768px captures;
390px/1440px captures are in the interaction run. Final total: 137 cases, zero
failures. Selected captures are committed; all 20 final responsive/state captures
remain in the local run directories.

`core-before-readiness-fix.json` preserves the earlier passing 149-case run as
history. Do not substitute it for the final interaction report. Frames retain
URL, scroll coordinate, result readiness, catalog position and header height.
The assertions concern the first rendered ready results and later frames; the
raw pending frames are retained for independent inspection. Automated Back is
not a native Pixel/iOS swipe or proof of persisted bfcache.

The earlier unsuccessful/incomplete probes are retained under `attempts/`:

- `early-interrupted.json`: mobile-filter probe ran before opening the rail;
  interrupted before completing the planned run.
- `checkbox-probe.json`: Playwright's synchronous `uncheck` assertion was unsuitable
  for URL-controlled checkboxes. The corrected probe clicks, waits for the URL and
  result readiness, then checks state.
- `backend-checksum.json`: the local backend was unavailable after V1.108's
  comments-only checksum mismatch. The matching local history row was repaired
  after verifying the SQL and indexes were unchanged; see the verification record.
- `namespace-readiness.json`: the API membership fix was correct, but the browser
  could treat the replacement skeleton as ready and read stale counts. Direct
  filter/chip/group actions now mark the catalog pending until the new results
  signal readiness. The final run verifies this correction.

No failed attempt is counted as a passing final case. No native-device, independent
Claude, hosted-CI or owner-final acceptance is inferred from these artifacts.
