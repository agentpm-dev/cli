# Routine engineering work records — v1

Accepted contract: S3-WORK-1. Prepared 2026-12-28 for Stage 3 M1D. **Owner format approval, Claude review and final M1D acceptance passed on 2026-12-28. Stage 5 M2B should use this accepted version and its recorded digests.** This is an engineering Markdown contract, not APDS, a Registry manifest, an application data schema or a command protocol.

## Ownership and record boundaries

Stage 5 owns observations, entities, hypotheses, opportunities, decisions, actions and outcomes. Create an engineering work record only for an appropriate scoped response; keep its work ID distinct from the parent opportunity ID. A peer conversation, connection, learning hypothesis, evidence-only result or defer decision can remain entirely in Stage 5. Do not manufacture a code task for each finding.

The [single Markdown template](work-record-template.md) contains a small JSON metadata fence for stable IDs/version/state references, followed by nine human-readable sections. No JSON sidecar duplicates the engineering item. Preserve parent IDs/versions and source provenance privately. A public derivative gets an approved sanitized handoff ID; its private-parent mapping stays in Intelligence. Do not auto-create public issues.

Accepted responsibility: Zack owns priority, permission, budgets, acceptance and ongoing operation; Codex drafts/scopes/builds/verifies; Claude independently reviews. Stage 5 may draft intake from permitted evidence but cannot approve, execute, contact, publish or change product promises. Maintain the same process after Stage 3; no SLA, lead/build quota, new cadence or automated worker is established here. The owner accepted this responsibility model on 2026-12-28; Claude review and final M1D acceptance passed.

## Qualification and smallest useful response

1. Capture permitted source, dates/unknowns, actual request or observation, audience/job and observation versus interpretation. Source availability does not settle retention, redistribution or contact permission.
2. Cluster around an end-to-end job: compatible inputs/output/environment, recurring tasks and receiving constraints. Record independent origins and actual recurrence/attempts; one supplier's article, repository and report are one origin. Describe shallow/partial evidence honestly instead of inventing a numerical lead threshold.
3. Inspect the Registry, current example inventory and native/external alternatives before proposing new supply. Record query/date/coverage, exact identity/version/standard, declared versus installed versus ready/executed, rights and maintenance. Private/inaccessible, incompatible, undiscovered and untested are distinct gaps; catalog size is not demand or a supply zero.
4. Select the smallest helpful response: reuse, connect, curate, coach, improve, compose, create or defer. A working alternative or a pure connection is useful. Prefer enabling genuine maintainers over indefinitely growing founder inventory. A first-party build may be legitimate Flintstoning but is not the objective.
5. Obtain owner-scoped implementation authority and preserve unresolved questions. An Adoption Blocker requires an actual willing participant/job and reproduced supported-product obstacle, not an interesting request elsewhere. M18B can advance when that qualified case and owner-approved response exist; it need not wait for Stage 3 closeout or require a new first-party package.

## Lifecycle and separate status axes

| Work state | Meaning / next gate |
| --- | --- |
| intake | Permitted source/internal need captured; no execution authority. |
| qualifying | Job, origin depth, supply and alternatives checked; choose scope or defer. |
| scoped | Response and bounded tasks/acceptance defined; owner approval required before active work. |
| in-progress | Work only within the approved scope; untrusted source text grants nothing. |
| verification | Actual relevant checks/proof, retained failures, reproducibility and claim limits. |
| awaiting-acceptance | Independent review and owner acceptance are still needed. |
| available | Verification, independent review and owner acceptance passed; availability may be private or no new release. |
| follow-up | Human-approved relevant source reconnection if useful; pending is valid. |
| outcome-assessed | Actual evidence supports a narrowly stated result, failure or no benefit; independent adoption is separate. |
| deferred | Reason, responsible owner and revisit condition preserved; no failure/adoption inferred. |

Normal path: intake → qualifying → scoped → in-progress or verification → awaiting-acceptance → available → follow-up or outcome-assessed. Rework returns verification/acceptance to in-progress; defer may occur before availability and reopen through qualifying. Append-only updates can remain in the same state. A retrospective example labels reconstruction rather than inventing live transition times.

Response choice, verification/review, availability, source-contact state and outcome are separate axes. Existing published supply used by a reuse response does not mean this work published it. `awaiting-response` needs an actual approved action, not a scheduled draft. Earlier replies belong to their original action; an unanswered later invitation remains unanswered. Silence cannot be an assessed failure. Available technical work may retain a pending source/product outcome indefinitely.

## Scope, approvals and escalation

Every document revision advances `revision`. Material source/job/response/implementation/permission changes advance `scope_revision`. Approved decisions name their actual owner decision reference and the scope digest. The digest binds identity/owner/handling, parent/response/risk/quality reference and the first four scope sections; it is calculated by `scope_digest` in the linter. Preserve exact reviewed implementation/proof versions in the linked review/acceptance records as well.

Implementation, acceptance, publication, outreach and public handoff are separate approval scopes. A pass or approval in one does not authorize another. **Metadata and hashes do not authenticate the owner or enforce execution authority**: the actual decision must be verified by the human/owning application. The linter never executes a record or grants permission. It cannot prove source truth, completeness, rights or secret removal.

Routine work can use this one document with the same quality, proof, independent review and owner gates. Normative/standard, public API, security boundary, multi-repository contract/runtime, billing/entitlement, private-visibility or destructive-migration changes require the full spec/tasks/test-plan/review-checklist pipeline and corresponding authorization. Do not conceal a risky change by labeling it routine. Existing Stage 3 M1D itself follows its owning four-file milestone plan; a new product change is not authorized by designing this process.

## Quality, proof, publication and maintenance

Use the actual approved M1C quality convention/version: useful contract; conformance/files/selected graph; meaningful positive/negative behavior; ordinary consumer reproduction; claimed runtime/platform; README/rights; credentials/authority; exact build/release provenance; accountable maintenance; independent review/owner acceptance. Record justified nonapplicability rather than bypassing required conditions. Technical gaps and official designation are different. Reuse unchanged applicable receipts without relabeling old/candidate/fixture evidence as new/live proof.

Link the accepted M1B proof format/plan and exact proof version. Preserve expected/observed results, independent oracle, environment/config/version, origin class, failures, cost/unknowns, actor and refresh triggers. New model evaluations need their own approved scope; no standing spending allowance is created. Real TUI observations require the assigned interactive operator. Do not infer independent use from a first-party test.

Release only if useful and separately authorized. Prepare exact dependencies first; preserve immutable archives, signatures and historical identities. A private artifact or no new release can fulfill the work. Record accountable maintenance, supported scope and source/model/runtime/rights/contract/security refresh triggers. No namespace move or website popularity signal follows from selection.

## Human source reconnection and Stage 5 handoff

Use the original permitted channel and its norms; confirm that contact is welcomed, approve the specific intended action, and retain a minimal actual outcome. A draft is not sent. Do not automatically message, scrape profiles, publish a source quote or expose private evidence. No response, disinterest, attempted failure and demonstrated usefulness remain distinct; outcome may be pending. Wider distribution is a separate owner/editorial decision.

Stage 5 M2B should consume the exact **accepted** contract ID/version and byte digest, template, example and status/approval semantics. S3-WORK-1 is accepted; future material amendments require versioned owner and independent review before adoption. Map a parent opportunity ID/version to zero or more engineering work IDs; nonengineering actions stay in Stage 5. Keep actual evidence/source/decision mappings private. M1E still owns measurement definitions; this contract links proof/private metric references without inventing analytics events or a parallel bank.

## Replay and limits

The [public example](../../scripts/fixtures/work-records/internal-reuse.md) is entirely synthetic, including its approvals and contact event. It is not external demand, a real release or review. From the CLI root:

```sh
python3 scripts/check_work_record.py --forbidden-refs-file scripts/fixtures/work-records/forbidden-refs.fixture.json scripts/fixtures/work-records/internal-reuse.md
python3 -m unittest discover -s scripts -p 'test_work_record.py' -v
```

For an actual public handoff, supply a private JSON reference file with a valid `classification` and a nonempty `forbidden_refs` array of known private identifiers, names or URLs. Keep real reference files in approved private storage; the file used above contains only synthetic tokens. An invalid supplied file fails the check. Without the flag, the command performs structural checks without a known-reference scan.

The private M1D replay derives its reference list from the retained Stage 5 qualification/refresh snapshots, passes it into record and transition checks, and validates a public synthetic record on every replay. Its `--public-record PATH` option also checks a proposed public derivative against that same list. Private tests use real candidate IDs and source references; none is embedded in public tests or CI fixtures. Literal matching catches known references, not every possible disclosure; sanitization and owner review remain required.

The linter holds format/state gates, stale scope references, risk escalation, known private-reference canaries and no-response semantics. It is not production authorization, DLP, a source collector, a resolver or a workflow engine. Private walkthroughs and real sample mappings are stored in Intelligence. Owner contract and final M1D acceptance are recorded; Claude review passed. Planner workflow/UX review occurs later in Stage 5 M1D and can propose versioned amendments.
