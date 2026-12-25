# AgentPM — Proposed Stage 3 / Stage 5 Sequencing

**Date:** 2026-12-24  
**Status:** Agreed planning direction, proposed implementation ordering to refine during Stage 5 planning. Neither the Stage 5 milestones nor their exact dependencies have been finalized.

## Purpose

This is a self-contained planning handoff for the next Stage 5 discussion. Stage 3 (Proof & Flagship Experiences) and Stage 5 (prospecting, marketing and ecosystem/network development) are intended to run in parallel. Stage 3 has a finalized planning handoff with 101 implementation slices and 20 planned release opportunities. Its length is not itself a reason to reduce scope: incremental useful releases should inform ongoing market work, and Stage 5 should increasingly direct demand-informed ecosystem work.

The recommendation is to **begin selected Stage 5 work before implementing Stage 3**, alternate between the stages around a few early shared dependencies, then operate the two streams largely independently with continuous feedback. Do not wait for AgentPM Developer, the fully polished Harness, APDS 1.1.0 or the GitHub flagship before starting market learning.

This document supplements, rather than supersedes, the Stage 3 `spec.md`, `tasks.md`, `test-plan.md` and `review-checklist.md`. The existing Stage 3 milestone IDs and dependency graph remain unchanged. References to possible early Stage 5 work are proposals, not new binding Stage 5 milestone IDs.

## 1. Early Stage 3 milestones and their relationship to Stage 5

| Milestone | Purpose | Existing Stage 3 implementation prerequisites | Relationship to Stage 5 |
|---|---|---|---|
| M1A | Current-source and contract baseline | None | Useful early input: actual shipped capabilities, setup friction, limits and supported workflows. |
| M1B | Product proof and behavioral evaluation conventions | M1A | Important early handoff: repeatable proof records, evidence categories, behavioral rubric and cost/privacy boundaries. |
| M1C | First-party inventory and quality conventions | M1A | Important early handoff: supply inventory, existing package identity/status, namespace and production-quality conventions. |
| M1D | Continuous ecosystem work process | M1B, M1C | Critical shared dependency: approved opportunity-to-package work item, lifecycle, qualification and handoff. |
| M1E | Internal inventory classification and measurement plan | M1A, M1C | Critical shared dependency: private package-purpose tags, event dictionary, coverage and privacy decisions. |
| M1F | Third-party execution trust review | M1A | Can proceed in parallel with Stage 5. Findings inform honest execution/security claims and safe recommendations. |
| M1G | APDS/local development contract preflight | M1A, M1F | Can proceed in parallel with Stage 5. It informs future technical capabilities and authored contract decisions. |

M1A–M1E are the principal early coordination points. M1F and M1G should not gate Stage 5 prospecting, though Stage 3 must still complete required trust and contract work before releasing affected capabilities.

## 2. Proposed sequence of early handoffs

```text
Stage 5: Initial prospecting foundations + a small manual research sample
    |
    v
Stage 3: M1A -> M1B and M1C (product baseline, proof method, inventory)
    |
    v
Stage 5: Refine qualification, demand clusters and evidence/measurement needs
    |
    v
Stage 3: M1D and M1E (shared work item and measurement contracts)
    |
    +-----------------------------+
    |                             |
Stage 3: M1F/G and product work    Stage 5: Prospecting, demand, marketing
    |                             |
    +------ continuous feedback --+
```

This diagram shows intentional handoff points, not an exclusive waterfall. Independent work can continue while a shared deliverable is being prepared. For example, M1E does not require M1D to be complete, and M1F can start after M1A. Stage 5's manual research does not need to stop while an agreed format is being finalized. The full early Stage 3 enablement gate still applies to Stage 3.

### Step A — Stage 5 begins first

Before designing extensive prospecting automation, establish preliminary audiences, likely sources of useful signals, ways of identifying relevant conversations/repositories/requests, initial evidence classifications and how to distinguish observation from inference. Collect a small manual sample of actual findings, preferably covering different source types and consumer jobs. This is a learning exercise, not a numeric discovery quota or a requirement to contact anyone.

The reason for starting here is that M1D should be informed by real opportunities rather than an imagined intake form. Candidate classifications, source fields, qualification criteria and cluster definitions will be more useful if they can be exercised against real evidence. Stage 5 planning must also respect human approval, source privacy, community norms and contact permissions from the outset.

**Handoff to Stage 3:** A small collection of representative findings, initial evidence classifications, source constraints, candidate consumer jobs and unresolved research/measurement questions. Do not assert that these signals establish market fit.

### Step B — Stage 3 completes M1A, M1B and M1C

- **M1A** establishes the actual current product baseline: source and released versions, existing capabilities, prerequisites, friction, limitations, relevant prior evidence and supported use cases. Stage 5 can explain the category and investigate demand without promoting yet-unreleased behavior. Current real product constraints should inform outreach and recommendations.
- **M1B** establishes a repeatable proof format and evaluation plan. Distinguish technical correctness, product usefulness, category proof and market response. Capture exact artifacts/model/configuration, actual outcomes and failures, claims/limits, reproducibility, cost, refresh triggers and sanitized evidence. Zack approves concrete evaluation thresholds and attempt/spend limits early. This format can later apply to both flagship proof and demand-informed work.
- **M1C** establishes the current supply inventory and production-quality/maintenance criteria. Keep `agentpm-examples` as the source of educational and production-grade examples. Official general packages/flagships belong in `@agentpm`; integration-focused maintained packages may use `@integrations`; `@zack` remains personal/experimental. Preserve historical releases and be honest about readiness. Stage 5 needs to know what exists, not simply what we intend to build.

**Handoff to Stage 5:** Baseline report, approved proof format/rubric and worked record, supply inventory and quality conventions.

### Step C — Stage 5 refines research and qualification

Use the baseline, proof format and inventory to test how representative findings map to consumer jobs, audience segments, alternatives, missing capabilities and demand clusters. Prioritize depth: a useful end-to-end job is more important than a wide catalog of unrelated packages. Identify opportunities to connect existing supply with demand, support existing authors or improve existing artifacts before building new supply.

Clarify questions Stage 5 wants analytics to answer: discovery and installation, first successful use, reuse across agents, Template adoption, developer workflow dropoff, publication and participation. Distinguish observable events from hypotheses about user motivation. No need to wait for completed telemetry to conduct research.

**Handoff to Stage 3:** Sample qualified records and cases that do not qualify; proposed cluster criteria, evidence fields, source/recontact constraints, supply gaps/alternatives and prioritized measurement questions. These should inform M1D and M1E before their final approval. The exact Stage 5 research, prioritization and prospecting processes are still to be designed.

### Step D — Stage 3 completes M1D and M1E

These are the most important shared operating contracts. Avoid implementing separate conflicting formats or analytics in each stage.

| Shared concern | Stage 5 provides | Stage 3 produces |
|---|---|---|
| M1D — Continuous ecosystem work process | Real sources, evidence/examples, qualification needs, consumer jobs and clusters | Approved Markdown work item and worked example, lifecycle and statuses, alternatives/reuse/connect-first decision, quality and review gates, authorized publication and maintenance, original-source follow-up and outcome assessment. |
| M1E — Internal classification and measurement plan | Market learning questions, cohort hypotheses, candidate funnels and known coverage needs | Approved internal stable package identity/purpose tags, event dictionary and denominators, existing instrumentation audit, consent/retention/coverage rules, prioritization of justified M18A work. |

The opportunity Markdown record is intended to be draftable by Stage 5 tooling with a human in the loop. It should include source/date/confidence, evidence vs interpretation, consumer job and cluster, existing supply and alternatives, decision/rationale, scoped tasks and verification, independent Claude review, Zack approval, publication/maintenance as appropriate, proof, original-source feedback and observed outcome. Routine low-risk work can use this single document; significant security/API/standard or cross-repo work still requires the four-file planning/review pipeline.

Private classifications are not APDS metadata, public badges, Health/ranking inputs or fabricated popularity. Use stable identities and version history as appropriate. Never collect prompts, code, Tool arguments/results, secrets, private package contents or conversation context by default; approve any justified collection/privacy/retention decisions. Install, readiness, successful execution, reuse and publication are distinct events. Local-only activity may remain unobservable.

**Handoff back to Stage 5:** The approved formats/statuses, example, quality and escalation criteria, ownership, private classification and measurement dictionary, and known limitations. Stage 5 can now build its intake/drafting and analysis workflows against the actual shared contracts rather than inventing another process.

### Step E — Parallel operating cadence

Complete remaining Stage 3 enablement and continue product work using the existing milestone graph; advance compatible increments independently. Stage 5 continues prospecting, qualification, appropriate outreach, marketing and measurement while product work proceeds.

- Stage 3 sends actual version-linked claims, results, proof assets, constraints, failure evidence and new available capabilities as each applicable release is approved.
- Stage 5 sends qualified evidence and insights, not an undifferentiated backlog of requested features.
- Demand-informed work follows the approved M1D process, with the smallest useful response selected. This ongoing work must not turn Stage 3 into an indefinite stage.
- Share results appropriately with the original source when permitted and useful; ask for evaluation, then distinguish no reply, rejection, attempted/failed use, actual success and pending assessment. A founder demo or no response is not independent validation.
- Identify broader distribution opportunities for the same consumer job and audience. Do not auto-contact, auto-post, auto-publish or fabricate customer participation. Maintain human approval and independent quality gates.
- Keep Stage 3's finite product completion independent from whether outside users respond or the opportunity pipeline remains active.

## 3. Later Stage 3 milestones to consider advancing

Two existing milestones are especially suitable for earlier coordination rather than literal numerical ordering. They retain their existing requirements and verification gates.

### M18A — Intentional journey instrumentation

M18A depends on M1E. Once the measurement/consent/coverage decisions are approved, implement the most important missing signals in the release bands where they are relevant and independently testable. This is especially useful before Stage 5 increases exposure to AgentPM. We should be able to learn from earlier users, not only from users of the final flagship.

Do not assume a new analytics platform, dashboard or mandatory telemetry. Use the current infrastructure, collect only justified data, and acknowledge blind spots rather than inventing attribution. Split implementation checkpoints by actual event/collector/affected contract as warranted.

### M18B — Initial demand-informed work cycle (conditional)

M18B depends on M1D and M1C. If a qualified opportunity is available early, execute a bounded real cycle then. It may result in recommending an existing Component, connecting a maintainer with demand, improving a reusable package, composing a Template or building something missing. The desired outcome is a useful result, not maximizing first-party package count.

Use the approved work record, real verification, independent review and authorization; reconnect with the source where appropriate and track their response honestly. If no qualified external evidence exists, validate the process using an explicitly internal example instead of fabricating market evidence. The Stage 3 closeout is not blocked on receiving an external reply. Subsequent opportunities remain ongoing work rather than a perpetual Stage 3 milestone.

## 4. Release opportunities as Stage 5 accelerators

Stage 3 now contains 20 planned release opportunities, with smaller independent increments and a preference for releasing every few days or roughly weekly when safe. These are not fixed deadlines. Stage 5 can use actual verified increments immediately, rather than waiting for the entire stage.

| Release | Potential Stage 5 value |
|---|---|
| 1A/1B | Exact composition, trust, modern provider and embedding improvements; useful technical credibility and existing-user updates. |
| 1C | Simpler configuration/readiness and first-user activation. |
| 2A/2B/2C | Continuity, output, clarification and polished interaction; demonstrate the generic Harness Magic Moment after actual acceptance. |
| 3 | APDS 1.1.0: technical credibility and ecosystem-builder conversations. Candidate work is not public support; immutable freeze must follow representative downstream probes and compatible reader rollout. |
| 4A/4B/4C | Local development, MCP and authored Templates: practical developer workflow demonstrations. |
| 5 | First released flagship, the ordinary read-only GitHub MCP-backed Template: real end-to-end product/category proof. |
| 6A–6E | Reusable secure API, discovery, workspace and lifecycle Tools: independent reuse and package/content opportunities. |
| 7A–7C | Reusable Skills, Profile, Knowledge, native Memory and authored Loop: deeper compositional proof. |
| 8 | AgentPM Developer: the major flagship onboarding and marketing opportunity, with Learn/Build/Maintain equally substantive. |

Marketing claims must match what is actually supported and available. A 1.1 candidate is not a released standard. Each band can hand over clean-consumer proof, known constraints and an honest evidence record; Stage 5 determines appropriate channels, audiences and distribution rather than forcing a campaign for every small release.

M18C and M19C consolidate proof asset conventions (quick proof, short workflow, technical walkthrough with consistent brand pattern), reproducibility/refresh ownership, demand process, privacy and measurement handoff. These are not prerequisites for all earlier Stage 5 marketing. Early M1B/M1D/M1E outputs and ongoing band handoffs should be usable immediately.

## 5. Questions to resolve while planning Stage 5

- Which actual Stage 5 milestones correspond to Steps A and C? What is a sufficient representative manual sample before automation?
- Which audience/target classifications, source channels, contact norms and qualification methods should be used? What is the distinction between evidence-only, interview, discussion, ecosystem-builder and other useful target types?
- How should clusters and priorities be selected to strengthen network depth rather than disconnected catalog breadth? How do we shift from founder-led Flintstoning toward connecting independent supply and demand?
- Which research outputs are needed before M1D and M1E are finalized, and which aspects can evolve afterward without breaking existing records or compromising privacy?
- Which small portions of M18A are required before particular exposure campaigns, and which metrics can be collected through existing instrumentation or must remain unknown?
- How do we coordinate the first qualified M18B cycle, follow-up and outcome assessment without making Stage 3 indefinite?
- Where should proof assets and records live, how should Stage 5 consume them, and who approves audience-facing claims, editing, outreach and distribution?
- What are the exact dependency/ownership checkpoints in Stage 5's `tasks.md`? Prefer a few genuine handoffs, not artificial synchronization between all milestones.

## 6. Inputs for the next planning chat

Bring this proposed sequencing document alongside:

1. Final Stage 3 spec, tasks, test plan and review checklist (third planning revision).
2. Latest post-MMP Stage Breakdown.
3. Latest AgentPM Marketing documents.
4. Conclusions from the separate discussion of *The Cold Start Problem*.

The Stage 5 documents should explicitly refer to Stage 3 milestone IDs where a genuine dependency exists, and plan their own scopes, acceptance criteria and independent review. Do not assume Stage 5 must complete before Stage 3, or vice versa. The agreed principle is to start market learning early, establish the shared operating contracts through targeted exchanges, then maintain two parallel streams: product delivery and market/ecosystem development. Both should continue to inform each other beyond these finite stages.
