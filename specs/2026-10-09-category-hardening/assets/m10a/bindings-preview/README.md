# Local M10A browser adapters

Builder tooling only. Production route/components/styles are imported from the
web working tree; fetch/auth/router/RSC boundaries use explicit synthetic adapters.
Never install these files as product routes or claim live private/Registry/Runner
acceptance from this preview. No package commands are executed.

To replay, copy this directory to `/private/tmp/m10a-bindings-preview`, then from
`agentpm-web` run `node /private/tmp/m10a-bindings-preview/server.mjs`.
Run `node /private/tmp/m10a-bindings-preview/browser.mjs /private/tmp/m10a-bindings-browser http://127.0.0.1:3038`
for the Agent inspector, or `commands-browser.mjs` with a different output directory
for all-eight-kind long-command checks. Chrome is required. The command-gallery
page is `/command-check`; ordinary preview pages use the Agent route shown by the
server. Use a writable temporary directory for Vite's cache.

The inspection fixture combines retained local graph identities with synthetic
scopes and a branching Loop. It is deliberately an inspection test, not a claim of
APDS conformance, real dependency provisioning or runtime readiness. Browser checks
block all non-GET/HEAD requests and use an isolated Chrome profile.
