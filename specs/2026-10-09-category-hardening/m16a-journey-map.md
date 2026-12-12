# M16A journey map and UI change inventory

D15: use the existing homepage **Start from where you are** section and the Docs
**Guides** sidebar as the visible entrances. No separate hub or wizard is needed.
The owner requested this direction and an exact change inventory before UI edits;
the inventory was shared in chat before implementation and refined when the
existing Explore next-step panel was inspected.

## Exact UI changes

| Page/state and location                                        | Before                                                                     | Delivered change and destination                                                                                                                                                                                                                              |
| -------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`, Start from where you are → Try one                        | Independently selected Agent install/preflight; Runner setup link          | Keep commands and `/docs/latest/getting-started/try-an-agent`. Align with neighboring cards.                                                                                                                                                                  |
| `/`, same section → Build one                                  | `agentpm init`; link to older initialization reference                     | Keep init; **Build an Agent Package →** now opens `/docs/latest/getting-started/build-an-agent`.                                                                                                                                                              |
| `/`, same section → Start from a Template                      | Feed-selected Template and detail link, or browse fallback                 | Independently selected exact Template `agentpm new … my-project --var …`, then `cd my-project`; **Use this Template →** opens `/docs/latest/getting-started/start-from-a-template`. Missing selection shows an honest unavailable state and Browse Templates. |
| `/`, all three desktop cards                                   | Content-dependent positions                                                | Shared grid rows align headings, descriptions, command-block starts and action links; mobile stacks naturally.                                                                                                                                                |
| Docs sidebar → Guides                                          | Try guide                                                                  | Add Build and Template guides, orders 2 and 3. Retain existing URL structure and introductory Getting started pages.                                                                                                                                          |
| Try guide → What next?                                         | Reference links only                                                       | Add Build and Template guide links; unavailable Try's manual alternative now points to the Build guide instead of the Tool Quickstart.                                                                                                                        |
| `/agents/{id}/v{version}/…`, shared Get started                | Selected-version actions and setup                                         | Add **Try a guided example →**, linking to the curated Try guide. It does not substitute starter instructions for the inspected Agent.                                                                                                                        |
| `/templates/{id}/v{version}/…`, shared Get started             | Selected-version new command and authored next steps                       | Add **Follow a Template walkthrough →**, linking to the curated Template guide; selected package commands/entrypoints remain intact.                                                                                                                          |
| `/explore`, existing Can’t find what you’re looking for? panel | Create a package → CLI init reference; Browse Templates → filtered Explore | **Build an Agent Package** → Build guide; **Start from a Template** → Template guide. Keep recovery controls inside the empty state, without duplicate guide actions there.                                                                                   |
| `/namespaces/{id}`, shared catalog no-results state            | Query/filter recovery                                                      | Add Build and Template guide links below the existing controls. Namespace authorization and scoped search do not change.                                                                                                                                      |
| Build guide → completion                                       | New page                                                                   | Optional publishing instructions, Registry receipt/page inspection, existing sharing guide and Template/Components links.                                                                                                                                     |
| Template guide → completion                                    | New page                                                                   | Edit/test the reader-owned generated project; Build, publishing and existing Agent sharing links.                                                                                                                                                             |

No global navigation destination, forced signup, assistant-launch CTA, new
analytics event, ranking rule, permission rule or schema is introduced. Existing
landing/docs analytics stay within their existing privacy controls.

## Journeys and first meaningful success

| Journey  | Actual route and commands                                                                                                                                                                                                                                     | Success and next step                                                                                                                                                                                                    |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Try      | Homepage or Agent detail → `/docs/latest/getting-started/try-an-agent`; configured exact `agentpm install`, provider/config files, `agentpm harness … --json`, then headless Run or TUI                                                                       | A successful Run and understandable handoff/report, not merely installation. M15B's measured real execution remains evidence; M16A verifies transitions and adds Build/Template next steps.                              |
| Build    | Homepage/Explore/namespace guidance → `/docs/latest/getting-started/build-an-agent`; init → edit definition/context/README → lint → install/frozen → configure → preflight → headless Run → optional dry-run/login/publish                                    | The reader-owned definition completes a task. Publishing requires namespace authorization and yields the exact Registry URL; sharing is optional. No selector: explicit Component/Loop pins are maintained in the guide. |
| Template | Homepage/Explore/Template detail → `/docs/latest/getting-started/start-from-a-template`; exact configured `agentpm new … my-project --var …`, cd → lint/scaffold tests → edit supplied input → runtime environment setup → authored entrypoint → inspect file | The generated workflow writes a useful Markdown brief. It uses two Tools through a shell script, not Harness execution of an Agent Package. Customize and test the generated project; optionally author packages later.  |

## Production Template decision

The owner selected **CLI Automation Worker**, `@zack/cli-automation-worker@0.1.1`,
UUID `8b738be0-596e-404f-b053-086ff4d7cfea`. It is smaller than the Python Triage
Worker and demonstrates usage beyond Agent Packages, unlike another Harness
starter. Requires Python 3.11+, a Bash-compatible shell (WSL on Windows) and an
OpenAI key for summarize-text. Its two exact dependencies are document-convert
0.1.1 and summarize-text 0.1.11. No package publication is needed for selection.

`agentpm-api/config/first-run-template.json` owns the exact version and tested
recipe. The API validates live anonymous publication/visibility and recipe
applicability. The guide derives its run command from the selected authored
entrypoint and generates the complete setup/run/output sequence. Runtime
environment variables are a list of names, descriptions and placeholders, so
future recipes can declare several or none. Local overrides cannot affect
production or either Agent selection. API config README documents swap/disable
and deployment order.

The ignored local override selects a currently available local scaffold-inspection
Template. It is explicitly a local preview, with no model/Agent Run claim. The
real CLI new/inspection checks use a loopback anonymous install proxy to avoid
sending or replacing cached production credentials. Production workflow evidence
uses the actual published CLI Automation Worker separately.

## CLI scope spelling observed in this checkout

The supplied checkout and its rebuilt CLI expose `lint --apds` for scope, not
`--scope`. The guide uses plain `agentpm lint`, which is sufficient for the
standalone step and works in this release. No parser/help change is made in M16A.
A resolved lint invocation without its required explicit graph reports incomplete;
that probe is not counted as successful resolved validation. Installation,
Registry publication checks and execution are evidenced separately.
