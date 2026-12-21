# Batch 9 E evidence

The verification report separates actual execution, source/format checks,
historical checkpoint receipts and remaining release gates. `starting-state.json`
and `source-register.json` identify uncommitted working-tree bytes; repository
HEADs provide context rather than claiming those bytes are committed.

Run the local audit from the Registry checkout:

```bash
PYTHONPATH=. .venv/bin/python ../agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-e/audit_batch.py
```

It checks edition compilation, approved source preservation, all archived sources,
routes/fragments, source headings, compiled snippets and incoming website links.
`compiled/` is compiler-owned output, not a second authored document set. Do not
format those exports independently or use them as an approved Knowledge freeze.

`verify_drift_gates.py` runs the actual CLI and Registry checks against temporary
copies and overrides. It never reverts or overwrites working source. The negative
logs intentionally contain nonzero results; `drift-gate-receipts.json` records
the expected failures. A local Rust build and Registry virtualenv are required.

`check_public_pins.py` records the initial anonymous exact-Health observations.
The authoritative CI check is now Registry's
`scripts/check_docs_package_pins.py`, which additionally verifies exact manifests,
non-yanked status and ranges against the Registry version inventory. Its receipts
are `ci-public-pin-receipts.json`. These are identity/availability observations,
not new runtime or security guarantees. No installation or publication occurs.

`incoming-website-links.json` lists exact source locations, previous/current
hrefs and current/staged destinations. Deployed and dynamically produced links
must still be checked at Release Band 6 cutover. `historical-sections.json` keeps
all 691 original section texts/hashes; detailed factual acceptance remains the
separate whole-text audit, with earlier batch dispositions preserved in the ledger.

`logs/` holds successful final commands. `browser/` and `home-browser/` retain
matrix results and representative screenshots. The browser harness uses isolated
source-backed SSR and real shared client controls; actual API authorization and
publication state are verified separately. Native execution is macOS, and optional
or unsupported platform cases are explicitly reported rather than counted as passes.

`owner-approved-final-batch9.json` records final owner approval. Independent
Claude review passed with no findings, owner-reported on 2026-12-21;
`claude-review-passed.json` records that confirmation. All hosted CI also passed, owner-confirmed on 2026-12-21;
`hosted-ci-passed.json` records that result. CLI #149 and Registry #158 are merged, and all three locals are restored to
`feature/category-hardening`; `merged-and-restored.json` records exact commits.
Later release-band work remains open.
