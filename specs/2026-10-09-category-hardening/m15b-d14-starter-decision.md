# D14: first-run Agent selection

Use the existing public `@zack/devwork-copilot@0.1.11` as the initial starter, with a short supplied-note maintainer handoff. The owner can replace its exact UUID/version and recipe in `agentpm-api/config/first-run-agent.json`; this is independent of `featured-agent.json`. No new package release is needed and no published bytes are changed.

The [candidate inventory](assets/m15b/candidate-inventory.json) checks the three maintained source Agents against their exact anonymously readable public Registry releases. Research has no Loop. Ops has a larger operations/external-action surface. Devwork has eight installed packages, more composition than an ideal minimal demo, but its supplied-note path needs only the model key and ordinary CLI/Python/Node setup. It reuses a genuine maintainer composition rather than relabeling a Tool as an Agent. Its authored review Loop and Profile remain meaningful even when a short note does not need a Tool.

## Natural task and actual behavior

The final prompt asks for a concise maintainer handoff describing a search-filter bug, workaround and next action. It does not name a Tool, prescribe execution phases or force an outcome. The consumer context limits the task to supplied text and disallows repository writes and Memory changes; it does not secretly force a summarizer call.

Two natural-task probes succeeded with `handed_off`, one Harness model call and no Tool call, in about 2–3 seconds. A further clean first-user run using the installed CLI 0.1.47 and the exact generated configuration also succeeded: one model call, 3,268 input tokens and 75 output tokens, about 3 seconds, with eight real locked packages. An illustrative problem/workaround/next-action handoff is labeled as an example, not guaranteed wording. [Final clean run](assets/m15b/final-first-user.json).

Two separate, explicitly directed capability checks did call the real installed summarizer once and then handed off, with two Harness model calls and one model-backed Tool call, about 5 seconds. Those prove the Component bridge works; they are not presented as the natural starter task's behavior. The earlier evaluator-only probe hit its model-call limit and is retained as failed evidence, not counted as successful completion. Corrected checks removed an inappropriate provider base-URL override and used the clients' normal defaults. [Capability checks](assets/m15b/devwork-retries.json), [natural probes](assets/m15b/natural-prompt-evaluation.json).

## Credentials, readiness and costs

- Main task: OpenAI model key, Python 3.11+, Node 20+ and AgentPM CLI 0.1.47+. No GitHub or Slack token. Missing model credentials produce `model_provider_not_ready`; setup instructions provide the environment variable and preflight command.
- Optional GitHub follow-up: set `GITHUB_TOKEN`, select the user's repository scope and change consumer context to authorize read-only repository access before requesting an issue review. No GitHub follow-up was executed by the builder. A token alone is not authorization.
- The illustrative 4-D Knowledge package lacks a compatible local embedding provider. Preflight correctly reports limited support, but the supplied-note task completes without Knowledge retrieval. This limitation is explicit; no fake provider or fake vectors were added. No Memory changes were made by the test Runs.
- Natural-run Harness usage estimates about US$0.00054 at the observed GPT-4o mini input/output rates. The guide conservatively suggests budgeting under US$0.01 for this short task, with variability. This is not a measured invoice or a cost cap, and model-backed Tool costs are additional to Harness token totals. Prices were checked against the [OpenAI model page](https://developers.openai.com/api/docs/models/gpt-4o-mini), which lists US$0.15 input and US$0.60 output per million tokens. [Price reference](assets/m15b/pricing-reference.json).

## Constraints and follow-up

Live execution was verified on macOS arm64, CLI 0.1.47, Node 20.20.2 and uv-managed Python 3.11. Windows credential syntax and browser copy paths are provided, but Windows/Linux live-provider execution was not performed. The TUI command opens the selected installed Agent in a real PTY and exits without starting a Run; successful task execution was verified headlessly.

Existing Harness Run reports label the Agent `synthetic-agent/0.0.0`. The command, preflight and genuine locked graph identify the actual selected release; the report's Tool/action/status evidence is real. This pre-existing report-label issue is recorded rather than silently rewriting CLI behavior outside M15B. See `harness_engine/lifecycle.rs` and [clean-run record](assets/m15b/final-first-user.json).

No publication, broad candidate-corpus rewrite, new CMS, model proxy or ranking fallback is introduced. Full cross-product Try/Build/Template wiring stays M16A. Claude’s independent newcomer walkthrough and owner visual acceptance have passed. The owner confirms all hosted CI passed. M15B is complete; production rechecks remain Release Band 5.
