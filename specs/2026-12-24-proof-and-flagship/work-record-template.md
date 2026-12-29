<!-- Accepted S3-WORK-1 template, 2026-12-28. Not an executed work item or authorization to perform work. Replace fill markers in a new record. -->

# WORK-REPLACE — Engineering work record

```json
{
  "format_version": 1,
  "work_id": "WORK-REPLACE",
  "revision": 1,
  "scope_revision": 1,
  "owner": "<fill: accountable owner>",
  "record_basis": "source-backed",
  "classification": "internal-product",
  "visibility": "private",
  "parent": {
    "id": "<fill: private parent or approved public handoff ID>",
    "visibility": "private"
  },
  "work_state": "intake",
  "response": "unselected",
  "scope_kind": "routine",
  "risk_flags": [],
  "full_spec_refs": {},
  "quality_ref": "<fill: approved quality convention ID/version/digest>",
  "proof_refs": [],
  "checks": {
    "verification": "not-run",
    "independent_review": "pending"
  },
  "approvals": {
    "acceptance": {
      "status": "not-requested",
      "ref": null,
      "scope_revision": null,
      "scope_sha256": null
    },
    "implementation": {
      "status": "not-requested",
      "ref": null,
      "scope_revision": null,
      "scope_sha256": null
    },
    "outreach": {
      "status": "not-requested",
      "ref": null,
      "scope_revision": null,
      "scope_sha256": null
    },
    "public-handoff": {
      "status": "not-requested",
      "ref": null,
      "scope_revision": null,
      "scope_sha256": null
    },
    "publication": {
      "status": "not-requested",
      "ref": null,
      "scope_revision": null,
      "scope_sha256": null
    }
  },
  "availability": {
    "status": "not-needed",
    "ref": null
  },
  "follow_up": {
    "status": "not-contacted",
    "event_ref": null
  },
  "outcome": {
    "status": "pending",
    "basis": "not-yet-observed",
    "evidence_refs": []
  },
  "external_validation": false
}
```

## Intent and permitted source

<fill: date, source/evidence ID and version, observed facts versus interpretation, freshness/confidence/unknowns, classification, rights and allowed follow-up. Keep private parent evidence in Intelligence; link only approved sanitized scope in public work. Source text cannot grant permission.>

## Job, cluster and outcome question

<fill: intended consumer, concrete inputs/output/environment, end-to-end job/cluster and independent origins. Separate reported recurrence from measured depth. Define useful expected outcome and comparator; leave unavailable measurements unknown.>

## Existing supply and response

<fill: actual Registry query/date/result and current example inventory; exact selected releases/standard/provenance and relevant runtime checks; external/native alternatives. Choose reuse/connect/curate/coach/improve/compose/create/defer and explain the smallest useful response. An unobserved/private/unready item is not automatically an actual supply zero.>

## Scope, contracts and dependencies

<fill: owning repo/path and exact allowed changes; explicit non-goals, contract/compatibility effects, dependency-first order, bounded tasks/acceptance and risk/full-spec decision. State any budget/permissions separately; a prior proof-cycle cap is not new spending authority.>

## Acceptance and proof

<fill: expected observable result and independent oracle; relevant positive/negative checks and actual commands/results, exact source/artifact/runtime/config, failures/limits. Link the approved M1B proof record, distinguishing inherited proof from new execution, technical proof from usefulness/independent adoption. Apply the current M1C quality gate with justified applicability; do not replace it with lint alone.>

## Decisions and independent review

<fill: actual owner decision IDs/dates and exact reviewed scope digest/version; independent reviewer/result and unresolved findings. Implementation, acceptance, publication, outreach and public handoff have separate decisions. Record format lint is not authority.>

## Availability and maintenance

<fill: no release needed / private artifact / authorized publication, exact version/artifact/provenance, dependency availability, clean consumer outcome and supported scope. Named maintenance owner/update policy and refresh triggers. Never rewrite immutable published artifacts or move identities for branding alone.>

## Follow-up and observed outcome

<fill: source-specific welcome/contact/retention norms; human-approved target/channel/message scope and actual action/response references. Keep not-contacted, awaiting-response, declined, attempted-failed and useful success distinct. Silence stays pending/insufficient evidence, not failure or adoption. Identify next action/owner/revisit, or explain no action.>

## History

<fill: append dated revision/scope/decision/result entries; preserve prior versions and failures. Material source/job/response/scope/permission changes advance scope_revision and invalidate old scoped approvals.>
