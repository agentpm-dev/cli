# M13B builder evidence

Start with [the verification record](../../m13b-verification.md) and `summary.json`.
Source pins identify the final runtime/test/doc files and approved design references.
Checksums cover these local evidence artifacts; they are not Registry trust claims.

The browser runner uses the existing temporary Playwright installation, with no
application dependency or test-only route:

```sh
node browser.mjs /private/tmp/agentpm-m13b/browser http://localhost:3305
```

Run the isolated Next production server on `localhost` with the repository's local
origin convention. Flask is read over IPv4. `M13B_BROWSERS` and `M13B_REPEATS` can
narrow a replay. The runner rejects non-local origins and aborts non-GET/HEAD browser
requests. It never signs in, changes pins, publishes or uses a paid model.

Earlier probes are retained separately from final reports: initial geometry checks
used an overly narrow global-header selector; another probe treated exact `scrollY=0`
as the only valid header landing (the actual clear landing was four pixels down).
Destination-query markers now prevent stale mounted results being scored as ready
on Back. Two temporary production-server attempts failed from a localhost/IPv4 proxy
binding mismatch; the final run uses a matching localhost origin. None of those
attempts count as passing final cases.

Synthetic pinned-card stress changes only browser DOM clones of actual shared card
markup. Permission/PUT behavior is covered separately by component and API tests.
The unpaced production attempt passed 52 cases and timed out on two no-results
probes. A targeted replay passed in all three engines; the final paced matrix
passes all 54 cases. The original timeout cause is not asserted as a product defect
or silently counted as a pass. Final records are `namespace-browser.json`,
`explore-browser.json` and `frame-analysis.json`.

```sh
node verify-frames.mjs namespace-browser.json frame-analysis.json
```

Zack confirmed real signed-in pinning/moving/removing smoke acceptance on
2026-12-01. Automated tests separately cover Owner/Admin permissions; native-device
swipe remains an explicit release check. Source code and API state are not changed by the browser runner.
