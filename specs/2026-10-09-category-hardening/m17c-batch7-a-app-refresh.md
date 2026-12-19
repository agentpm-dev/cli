# Batch 7 Checkpoint A: source app refresh and triage follow-up

Verified 2026-12-18. Work remains within Checkpoint A.

All seventeen owner-published patches from the first two groups are confirmed by
exact public manifest/README and clean consumer checks. The separately approved
triage-worker-python 0.1.6 follow-up is now owner-published and confirmed, bringing
the total to eighteen new releases. Existing immutable versions remain unchanged.

## Seven maintained source apps

Updated current dependency pins, affected runtime constants and narrow README
instructions in Ops, Support, Node/Python SDK hosts, embedding provider, MCP bridge
and provider lab. Preserved app identities, original generation provenance and
unrelated customizations. Every lock was written by actual AgentPM installation;
all seven pass strict lint and signed/attested frozen replay.

Clean authored-source copies recreated installed state through the CLI and pass
26 unit tests plus relevant builds and scoped runtime checks. Node/Python hosts
complete deterministic Runs. MCP import works. Support loads its new metadata
and selected Ops package. Ops invokes JSON-transform through the real published
SDK and LangChain adapter. Embedding verifies build/tests and expected missing-key
preflight; provider-lab source verifies setup/tests/preflight, with its full local
fixture Run recorded for the matching published Template in earlier evidence.
These scopes do not claim paid-provider or production-backend execution.

## Triage credential startup correction

The real Ops adapter check exposed eager loading of Slack/GitHub Tools without
their required environment. Corrected the unpublished source app and, with owner
approval, prepared triage-worker-python 0.1.6. Missing-required-environment loader
errors skip the unavailable Tool with an actionable message; unrelated loader
errors remain fatal and configured Tools retain normal SDK validation.

Strict standalone/packaged lint, dry-run and archive/source comparison pass.
A real local Template generation passes eight tests and a credential-free local
JSON Tool invocation. After owner publication, anonymous exact-release manifest
and README checks match source; fresh generation from the public 0.1.6 release
matches every authored payload file and passes signed/attested frozen replay,
eight tests and the real SDK/LangChain local Tool call with Slack/GitHub variables
absent. This verifies the consumer path rather than only mocking the SDK loader.

`agentpm new` uses the existing corrected local CLI candidate for the already-known
managed-Python setup issue; frozen replay uses released CLI 0.1.48. This does not
claim the CLI correction has shipped. No paid requests, real messaging actions,
builder publication, commit, push or PR were performed.

## Evidence and remaining gates

- [Actual app installs and locks](assets/m17c-batch7-a-app-refresh/source-installs.json)
- [Clean source checks](assets/m17c-batch7-a-app-refresh/source-checks.json)
- [Triage preparation](assets/m17c-batch7-a-app-refresh/triage-preparation.json)
- [Exact published triage consumer](assets/m17c-batch7-a-app-refresh/triage-publication.json)
- [Verification summary](assets/m17c-batch7-a-app-refresh/verification-summary.json)

Owner-managed source commit/push is still needed before advancing catalog source
pins to these changes. The existing accessible source revision remains historical;
no inaccessible or invented SHA is substituted. Final catalog metadata/source-pin
reconciliation and owner Checkpoint A approval remain open. B/C have not started.
Root README overhaul remains M17D. No new hosted CI or Claude acceptance is claimed.

## Subsequent source delivery and owner acceptance

The owner pushed Examples commit `90ad39a6e481cc86ba66e6bd921abcc72fbb35f0` and approved the current
batch work. [Final source reconciliation](m17c-batch7-a-source-reconciliation.md)
closes the source-pin and Checkpoint A approval gates stated above. B/C remain
unstarted; no new hosted CI or independent review is inferred.
