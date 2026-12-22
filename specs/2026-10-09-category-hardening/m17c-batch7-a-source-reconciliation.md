# Batch 7 Checkpoint A: final source-pin reconciliation

Owner approval and Examples push confirmed 2026-12-18. This closeout supersedes
the pending source/publication/owner gates in the earlier dated audit snapshots;
those original receipts remain unchanged.

## What changed

All 46 catalog source links now point to the owner-pushed Examples commit
`90ad39a6e481cc86ba66e6bd921abcc72fbb35f0`. Each of the 46 source README links and eleven Template source README
links was fetched anonymously at that exact commit and compared byte-for-byte
with committed source: 57 matches. Unchanged entry subtrees are identical to the
previous pinned source, so their exact earlier scoped receipts remain applicable.
Changed source apps and package directories use the new preparation/publication
and app-refresh receipts. No branch-head URLs or invented source revisions.

Seven corrected Component entries now reference their confirmed published
versions and are fixture-verified for strict authoring validation and installed
SDK inspection. Removed obsolete missing-standard warnings. Ops Console now
references 0.1.7. Seven Template references advance to their tested releases,
including triage-worker-python 0.1.6; the two repaired .env.local warnings are
removed. App identities and original generation history are preserved.

Current status counts are 45 fixture-verified and one previously authorized,
reused live-executed first run. Fixture verification remains explicitly scoped:
no live paid model/backend execution is inferred from unit tests, preflight,
metadata loading or controlled local provider fixtures. Known released CLI
managed-Python setup limitations remain disclosed. The provider-lab fixture Run
is distinct from production credentialed embedding; source-app preflight is not
claimed as that full Run.

The staged edition revision is `m17c-batch7-examples-003`. Compiler, Markdown,
normalized search and staged-preview checks are recorded with this reconciliation.
Public latest stays v0.1. No Checkpoint B/C presentation work, builder publication,
commit/push/PR, hosted CI or independent Claude review is claimed.

## Evidence

- [Per-entry old/new pins and scope](assets/m17c-batch7-a-source-reconciliation/entry-reconciliation.json)
- [Public source README comparisons](assets/m17c-batch7-a-source-reconciliation/source-links.json)
- [Current summary and approval](assets/m17c-batch7-a-source-reconciliation/verification-summary.json)
- [Initial package confirmations](m17c-batch7-a-release-confirmation.md)
- [Dependent package confirmations](m17c-batch7-a-dependent-confirmation.md)
- [Seven app updates and triage follow-up](m17c-batch7-a-app-refresh.md)

Checkpoint A owner editorial/content approval is recorded. Checkpoints B and C
remain separate and have not started.

## Final regression result

All 119 docs tests and 422 subtests pass against local PostgreSQL. Compilation
is deterministic; current release/source references occur in both generated
Markdown and normalized search text, and obsolete warnings are absent. See
[compiler verification](assets/m17c-batch7-a-source-reconciliation/compiler-verification.json)
and [test output](assets/m17c-batch7-a-source-reconciliation/registry-docs-tests.txt).
