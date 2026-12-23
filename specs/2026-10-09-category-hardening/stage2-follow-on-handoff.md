# Stage 2 follow-on handoff

These are separate future work or operational observations, not unfinished Stage
2 product implementation. No new infrastructure, API, package, research session
or publication is authorized by this handoff.

## Reverse dependency discovery

The specification defers “Used by these Agent Packages” discovery to future
Registry planning. A future proposal should define the difference between an
exact release's declared dependency graph and an inferred current/latest view,
preserve public/private visibility, and agree indexing, freshness, pagination
and acceptance before implementation. The existing publish URL and package
pages remain the delivered Stage 2 sharing path. No reverse-lookup endpoint or
index is required for Stage 2 closure.

## AgentPM Developer and model transports

Use the [approved Developer handoff](agentpm-developer-handoff.md), including its
Harness/TUI-first intent, Session/Run continuity assessment, supporting package
inventory, optional publish/share and existing README Card integration. Its
Stage 3 prerequisite records OpenAI Responses support and a source-verified
assessment of equivalent capabilities in other built-in providers. Do not turn
this into an implicit Runner refactor or a promise of universal execution.

The published general `agentpm-docs@0.1.2` is the tested public baseline, not a
complete Developer implementation Knowledge plan. Its exact reviewed source
provenance, source rights, scope and known broad-query limitations remain
authoritative. Internal planning documents are not added to that immutable
publication by this handoff.

## First-run and customer learning

Retain the [walkthrough script](m16b-comprehension-walkthrough.md) and
[observations record](m16b-observations.md) for owner-scheduled unfamiliar-user
sessions and subsequent Stage 5 learning. There are **zero recorded participant
sessions**. Owner/editorial approvals, technical Runs, screenshot/keyboard tests
and publication counts do not establish newcomer comprehension, customer demand
or category-market fit.

## Python hosted-runner allocation

The owner explicitly asks to handle this **after** the remaining interaction and
release-evidence closeout. The SDK Python main ARM macOS job cancelled before
executing any steps; four other main jobs passed. The reviewed source's PR CI
passed and has zero file differences from the main merge. Published SDK ARM
macOS Tool/Agent-load/Harness smoke checks also pass. These are distinct evidence,
not a fabricated main-job pass.

Follow up on GitHub's allocation/scheduling behavior using
[the existing run](https://github.com/agentpm-dev/sdk-python/actions/runs/51198214178).
Do not silently drop a platform, change runner labels or claim the cancelled job
executed. Private Registry `operations/assets/m17f/python-hosted-runner-pending.json`
preserves the source comparison, job IDs and accepted deferral.

## Production capacity and image observations

The owner resized the Render database from **0.1 CPU / 256 MB** to **0.5 CPU /
1 GB** and confirmed completion before the final live interaction session.
The earlier 28% and 80% observations belong to the old allocation. No comparable
post-resize DB telemetry or load-tested capacity envelope is claimed. The
snapshot-read correction remains independently tested; ordinary-usage
monitoring should correlate CPU with latency, errors and memory pressure.

Continue the existing owner-run Card/image-path observation. Prior GitHub,
Markdown, HTML and BBCode visual approvals remain evidence of those checks,
not a guarantee of third-party cache refresh timing or catalog-wide crawl load.
Previously bounded native-emulation and high-concurrency limits keep their
existing reviewed dispositions.
