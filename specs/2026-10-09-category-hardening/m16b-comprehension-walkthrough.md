# M16B newcomer comprehension walkthrough

**Prepared script; no participant session has been conducted.** Zack will schedule
the walkthrough. Per the owner's direction, this is nonblocking for the milestone
and release. Record outcomes in [observations](m16b-observations.md). This is a
lightweight comprehension exercise, not a customer interview or market-fit study.

## Facilitator preparation

Allow about 25 minutes for the core tasks, with an optional longer Build or
Template exercise. Invite a technically experienced developer who is unfamiliar
with AgentPM; record their relevant experience without treating the founder,
builder or reviewer as a newcomer. Do not send the answer notes below beforehand.

Record the actual host, date, deployed revision if available, browser/device,
CLI version, selected package/version and guide version. Confirm the three Guides
and selection endpoints exist on that environment before the session. M16A's
implementation/CI acceptance is not proof of production activation. If deployment
is missing, use a disclosed staging environment or reschedule that task; do not
count a blank route as a participant misunderstanding.

Use a fresh workspace and participant-chosen non-sensitive input. Public browsing
and installation need no AgentPM account. Before execution, let the participant
read the selected guide's runtime/model requirements and cost estimate. Confirm
they agree to any paid model use; never request a key value, capture credentials
in notes or silently use the facilitator's configured account. No production
publication, repository write or sharing is required by this exercise.

Start at the homepage with no category explanation. Say:

> Please think aloud as you look around. We are checking the explanation and
> flow, not your skills. Use the page and documentation as you normally would.
> You can stop or skip execution. I will note where help is needed.

For every task, record the first answer/action **before** offering help, then any
assistance and recovery. Avoid teaching the terminology while asking the question.

## Participant tasks

| Task                              | Neutral prompt                                                                                                                                                       | What to record                                                                                                                                                                                              |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. First impression               | What does this product help you do? What would you expect to get from an Agent Package?                                                                              | Participant's words; whether they describe a complete authored system, a repository, a framework or a running hosted Agent.                                                                                 |
| 2. Distinguish choices            | Find something you could reuse for one capability, something defining a complete Agent, and something you could use to start your own project. Explain your choices. | Navigation and distinction between Components, Agent Packages and Templates, without supplying those labels first.                                                                                          |
| 3. Inspect a definition           | Pick an Agent Package. Find its complete definition and the exact standard it declares. What does each tell you?                                                     | Route/version, full agent.json, immutable standard; whether a compatibility-only legacy reference is mistaken for an explicit declaration. Prefer a current declared example; record if legacy is selected. |
| 4. Evaluate claims                | From this package's information, what would you need to know before running it on your computer? What do its validation and security results establish?              | First explanation of definition conformance, Runner support and machine readiness; interpretation of signatures, scans and missing/incomplete evidence.                                                     |
| 5. Find a first run               | Find the path for trying an existing Agent Package. Before running anything, tell me the prerequisites, what you expect it to do and what might cost money.          | Discovery of Try and its Guide; runtime/provider/key/config/context requirements, estimate and expected result.                                                                                             |
| 6. Try a task                     | If you are comfortable with the requirements, follow that guide in a new workspace. Inspect the result and tell me whether it did what the guide promised.           | Actual commands, prerequisite failures, installation, preflight, configured run, terminal status, useful output and help needed. A missing credential or skipped execution is not a successful Run.         |
| 7. Find creation and distribution | Suppose you want to build your own workflow instead. Where would you start? Where would you learn to publish it? Would you have to publish?                          | Unprompted discovery of Build, manual init/compose/lint/test and optional publication, namespace/account requirements, real Registry receipt and sharing. Do not require a real publish.                    |
| 8. Choose another starting point  | If you wanted an existing project scaffold, where would you go and what would you expect after creating it?                                                          | Template path, reader-owned files/destination, customization and declared command surface; whether scaffolding is mistaken for execution.                                                                   |

For the selected Try flow, use the guide's current prompt and recipe, not a copied
permanent package from this script. Have the participant identify the expected
output before seeing the actual result. Distinguish an independent completion
from one where the facilitator supplies commands. An unavailable selection is a
recorded state, not permission to silently substitute the featured package.

## Optional hands-on extensions

Choose these according to time and participant interest; do not claim them done
because the participant merely found the links.

- **Build:** choose a small personal task, follow the Build guide, inspect the
  generated manifest, lint and install with real CLI commands, configure and test
  supported execution. A valid no-Loop definition is not automatically runnable.
  Ask how they would publish after local success. A dry-run is local packaging,
  not a published result. If they independently choose a real publication, use
  an authorized namespace and record the actual receipt/version.
- **Template:** scaffold into a fresh chosen destination, enter it, inspect/test,
  edit an input, configure and run the selected Template's authored command.
  Inspect its output and confirm the customization had an effect. The current
  CLI Automation Worker uses a shell workflow and individual Tools; Harness is
  not its required execution surface.
- **Sharing:** for an eligible public Agent, find its Share control, distinguish
  latest and pinned snippets and preview one in the participant's chosen context.
  Copying a snippet is not a repository write or evidence of adoption. Private
  work may stay private/local. No AgentPM Developer CTA is required: that product
  remains deferred.

## Accessibility and recovery observations

Where practical, ask the participant to use the keyboard for one guide/copy/
disclosure task and their usual mobile/zoom or assistive technology settings.
Record actual focus, labels, copying feedback and reflow problems. Do not call a
desktop walkthrough a screen-reader or real-device test when it was not one.
Technical accessibility evidence from earlier milestones remains separately
identified, not a substitute for this participant's experience.

When stuck, first ask what they expected. Then record the exact help offered.
Allow search/filter recovery, manual Build and Template alternatives. Do not
invent an assistant, bypass a validation error, hand-generate an installation
lock or interpret unsuccessful execution as completion.

## Facilitator answer notes: use only after the first response

- An Agent Package identifies the authored system; a Component is reusable part
  of one; a Template scaffolds a project the reader owns. The six Component kinds
  are Tool, Skill, Knowledge, Memory Blueprint, Instruction Profile and Loop.
  An Agent Package is not inherently tied to one repository, framework or host.
- APDS defines the versioned structure/semantics. The Registry distributes and
  reports scoped evidence. Harness is a reference Runner with particular support.
  A supported Runner still needs the local runtime/model configuration.
- Source exposes the selected version's full agent.json and immutable declared
  standard. A standard declaration is not an evaluated conformance result.
  Signatures/scans are scoped evidence, not safety or execution guarantees.
- Try can succeed with a short handoff and `handed_off`; Tool calls are not
  mandatory for that task. Provider failure, limits and missing setup are not
  successful completion. Check the actual report and useful output.
- Build and Template remain alternatives. `agentpm run` is for a Tool;
  `agentpm harness` needs a compatible Agent composition/Loop; `agentpm new`
  scaffolds a project and does not authorize all authored commands.
- Local success is valid without an account or publication. Real publishing
  needs account/namespace authorization; a Card is an optional sharing aid.

## Recording and triage

Use the blank session template in [observations](m16b-observations.md). Keep
independent, assisted, unable, prerequisite-unavailable and not-attempted outcomes
separate. Record elapsed time only if measured, and do not turn a small convenience
sample into a population success rate.

Prioritize errors that prevent a meaningful task, cause a wrong command or teach
a materially wrong contract. Record reproduction, affected route/copy, proposed
fix, owner and retest. Fix confirmed material copy/UX blockers within an
authorized scope; route new product work to its own plan. An unresolved setup
issue should remain visible even if a later task succeeds. Record positioning
questions without declaring the category or market validated.
