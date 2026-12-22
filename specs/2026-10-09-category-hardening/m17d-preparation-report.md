# M17D preparation: repository inventory and preliminary source audit

Recorded 2026-12-21. **Inventory/handoff only, ready for owner review.** No README,
package, policy, published artifact or runtime was changed. ChatGPT and the owner
lead the preliminary editorial work; the remaining M17D checklist is not complete.

## Binding scope and evidence

The owner's latest direction excludes **every examples-repository README inside a
published package**, including its checked-in source copy and READMEs embedded in
published Templates. A new version is not a workaround for this exclusion. Other
examples READMEs may change only to correct a concrete necessary issue. This
direction supersedes the milestone's earlier broad nested-example rewrite text.

Hosted author-controlled Registry READMEs, published APDS files and vendored
copies, historical fixtures/captures and prior verification reports are excluded.
Package sources whose publication status is not established are conservatively
held unchanged. Nothing in this audit authorizes publication or a version bump.

The [complete inventory](assets/m17d-preparation/surface-inventory.json) records
**172 source/evidence surfaces, including 145 README/template surfaces**, each with
its source revision, SHA-256, visibility, audience, disposition and reason. The
[readable disposition index](assets/m17d-preparation/readme-dispositions.md)
lists the non-excluded READMEs. Private README bodies, configuration values and
private operational identifiers are deliberately not copied into this public
handoff. Private findings below identify paths and work needed, not configuration.

## Repository identity, ownership and visibility

All six local checkouts are on `feature/category-hardening`. GitHub connector
metadata confirms organization ownership by **agentpm-dev**, four public and two
private repositories. No repository-local CODEOWNERS assigns individual ownership;
the organization name does not establish a support or review assignee.

| Local repository / GitHub repository                | Visibility / audience                 | Audited HEAD                               |
| --------------------------------------------------- | ------------------------------------- | ------------------------------------------ |
| `agentpm` / `agentpm-dev/cli`                       | Public; users and CLI contributors    | `b1d30fa816711d76a957d70f190b2a1cee1d8740` |
| `agentpm-api` / `agentpm-dev/registry`              | Private; Registry maintainers         | `990ad7822e8c755db31cc564e7a116f9707e93f9` |
| `agentpm-web` / `agentpm-dev/website`               | Private; website maintainers          | `4622e1ecd3915e50c5db415812d5dbb307bfa6ef` |
| `agentpm-examples` / `agentpm-dev/agentpm-examples` | Public; example users/authors         | `d5e2da8dc6022bccfb82cfaaa14cf225cbe5bb05` |
| `agentpm-sdk-node` / `agentpm-dev/sdk-node`         | Public; Node consumers/contributors   | `4bcdb13ecaef09659b76de29760ea2a2c4fa3b77` |
| `agentpm-sdk-python` / `agentpm-dev/sdk-python`     | Public; Python consumers/contributors | `b5d88bf62a0e80a724f93a7cc1c12ddfeaec8437` |

The [GitHub metadata receipt](assets/m17d-preparation/repository-visibility.json)
also records the separately verified default `main` heads. These feature-branch
sources are not all on public `main` yet. Source links must use an accessible exact
revision or wait for the corresponding merge; a feature checkout is not evidence
that a default-branch URL serves the same content.

## Repo-by-repo editorial handoff

### CLI

**Recommend rewrite:** [root README](../../README.md). It has useful installation,
contributor and compatibility information, but a long reference-style introduction
and eight-kind list precede a clear Agent Package/Component/Template starting path.
Keep accurate telemetry disclosure and existing contributor checks; move detailed
contracts behind canonical documentation links rather than deleting their guidance.

Concrete source corrections for the later draft:

- `README.md:412–418`: Template authoring runs `init --name my-template`, then
  `cd my-template`. `--name` names the package; it does not select an output
  directory. `commands/init.rs:87` uses the current directory unless `--out-dir`
  is supplied. The later draft must use `--out-dir my-template` or create/enter
  the directory first. Do not run the existing sequence in a repository root.
- `README.md:239` uses `@zack/research-template`; other examples use the historical
  `support-agent` name. These are not current verified starting selections. The
  earlier [GAP-05a audit](assets/docs-audit/M17A_documentation_content_audit_2026-12-12.md)
  recorded unresolvable historical identities. This audit does not claim a fresh
  Registry lookup for every old name; replace copyable first-use examples with
  the exact M17C-tested selections rather than assuming those names now work.
- **Targeted update:** [schemas/README.md](../../schemas/README.md), especially
  line 12, falsely says `standard` is optional, uninterpreted and not scaffolded.
  Its Tool example at line 267 has a string `entrypoint`, and the old required
  `tools` guidance conflates current Agent Package and Skill rules. Prefer a short
  explanatory index pointing to the published APDS schema/semantics. Do not edit
  the immutable standard or generated schema to match this outdated README.

**Retain:** `scripts/README.md`, the six CLI README scaffold templates and LICENSE.
The development guide's `--apds` spelling is still an accepted alias, not a broken
command; `--scope` is the clearer spelling if that guide is otherwise touched.
Retain/exclude normative, test-fixture and historical evidence READMEs as recorded
in the complete register. The existing installer script is present; its raw URL
is not classified as missing merely because it is not a package-manager command.

### Node SDK

**Recommend rewrite:** [root README](../../../agentpm-sdk-node/README.md), retaining
its useful contributor/native-integration instructions and moving API details to
canonical references. Node 20+, ESM/CJS and bundled types agree with package metadata.

- `README.md:109–124` imports `toLangChainTool` from the package root; the optional
  adapter section repeats this. `src/index.ts` does not export that helper and
  `package.json` exports only the root and `./package.json`. Batch 9 already
  verified the published package surface. Remove this unsupported onboarding
  example; an adapter implementation/export is separate, unrequested work.
- The minimal example loads historical `@zack/summarize@0.1.0` without showing the
  prior package installation. Use the deterministic json-transform receipt below.
  Other historical named examples are not suitable verified first-use commands.
- The process-boundary section says the SDK writes directly to the Tool process.
  Clarify the actual SDK → installed CLI → Tool boundary and that valid JSON can
  be an object, array, scalar or null. Its manifest sample is an excerpt, not a
  complete currently publishable authored definition.
- `package.json` declares MIT and includes `LICENSE` in its package file list,
  but this source revision has **no tracked root LICENSE**. Owner must confirm
  the intended license text/rights before adding it. This is a source-tree gap;
  this audit does not claim to have checked every published tarball's license.

The linked container scaffold exists in `examples/node-agent`; do not classify it
as a broken source path. Public package metadata is at
[@agentpm/sdk on npm](https://www.npmjs.com/package/@agentpm/sdk).

### Python SDK

**Recommend rewrite:** [root README](../../../agentpm-sdk-python/README.md), with
consumer installation/first use ahead of editable developer setup. Retain the
existing MIT LICENSE and tested contributor verification instructions.

- `README.md:16` and `pyproject.toml` advertise Python 3.10, but `types.py:4` and
  `harness.py:12` import `Required`/`NotRequired` from `typing`, and the root imports
  Harness. Those names require Python 3.11. M17C verified Python 3.11, not 3.10.
  The proposed README should state the verified 3.11 prerequisite. Reconciling
  package metadata versus runtime compatibility needs a separate owner decision;
  changing a README alone does not fix the distribution's compatibility claim.
- The current Quick Start installs `.[dev]` and runs lint/tests. Move that existing
  contributor workflow out of the consumer path; use the installed SDK example
  below. Historical package examples and process-boundary wording need the same
  corrections as Node.
- The Python adapter has a different export implementation; do not copy the Node
  export finding onto it. Keep adapter documentation deferred as already decided.

The linked container scaffold exists in `examples/python-agent`. Public package
metadata is at [agentpm on PyPI](https://pypi.org/project/agentpm/).

### Examples

**Only necessary targeted changes are proposed. No package README is in scope.**

| Editable source README                                                     | Concrete necessary correction                                                                                                                                                                                                                                                                                                                                                                                                         |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [README.md](../../../agentpm-examples/README.md)                           | Correct the blanket Python-vendoring recommendation at line 277, which contradicts its later managed-dependency guidance, and the outdated “six apps above” count. Test blocks beginning at line 295 repeatedly change directories relative to the repository root; pasting successive lines leaves later paths invalid. Make their independent-root execution clear. Preserve structure, existing pins and scope-qualified evidence. |
| `agent-app-devwork-python/README.md:57`                                    | Current provenance-bearing lock needs CLI 0.1.47+; current text says 0.1.43.                                                                                                                                                                                                                                                                                                                                                          |
| `agent-app-ops-python/README.md:12`                                        | Same prerequisite mismatch.                                                                                                                                                                                                                                                                                                                                                                                                           |
| `agent-app-research-node/README.md:108`                                    | Same prerequisite mismatch; retain its stated original generation version, which is history rather than a stale current pin.                                                                                                                                                                                                                                                                                                          |
| `agent-app-support-assistant-workspace/README.md:9`                        | Same prerequisite mismatch.                                                                                                                                                                                                                                                                                                                                                                                                           |
| `app-harness-embedding-provider/README.md:20`                              | Same prerequisite mismatch.                                                                                                                                                                                                                                                                                                                                                                                                           |
| `app-harness-sdk-host-node/README.md:15`                                   | Same prerequisite mismatch.                                                                                                                                                                                                                                                                                                                                                                                                           |
| `app-harness-sdk-host-python/README.md:15`                                 | Same prerequisite mismatch.                                                                                                                                                                                                                                                                                                                                                                                                           |
| [publishing/README.md:165](../../../agentpm-examples/publishing/README.md) | A paragraph presented as current lists ops-console 0.1.6; the confirmed source/catalog now selects 0.1.7. Clarify that paragraph without rewriting explicitly historical release evidence. Its 0.1.46 historical build reference is correctly historical, not the current CLI requirement.                                                                                                                                            |

These are recommendations for the later editorial pass, not changes performed
now. Retain the other eight maintained non-package README surfaces, including
the CLI worker, minimal Harness, provider lab, MCP bridge/server, reference
Knowledge/Memory providers and Skill-export consumer. The two legacy
`agent-app-node`/`agent-app-python` READMEs remain excluded, not newly promoted.

The complete register identifies all 40 Batch 7-confirmed published source
directories and their package identities. Both author and embedded Template
READMEs are excluded. Additional package trees outside that confirmation set are
held rather than assumed unpublished. The native-release-check identity is also
protected: its prepared 0.1.1 source does not make its published 0.1.0 history an
editable README target. [Seven excluded-package observations](assets/m17d-preparation/excluded-package-observations.json)
record historical terminology/prerequisite candidates for awareness only; no
republish or package-content cleanup is proposed.

There is no tracked root repository LICENSE. Six nested Tool license files and
manifest SPDX declarations exist, but they do not establish a blanket repository
license for every app/provider. Owner must settle the intended coverage. The
root npm `private: true` flag does not make this public GitHub repository private.

### Registry/API (private)

**Recommend targeted maintainer update:** `agentpm-api/README.md`. Retain its
local Python/services/database/migrations orientation rather than turning it
into public product marketing.

- Its clean-environment setup installs `requirements.txt`, then tells maintainers
  to run pytest. pytest is declared in `requirements-test.txt`, not that runtime
  requirements file. Include the actual test dependency setup before the checks;
  do not infer clean-checkout success from a workstation's existing packages.
- Link the existing `operations/docs-platform.md` and `config/README.md` for
  compile/reconcile/preview/explicit promotion/rollback and independent starter
  recipes. Simple restart/ingest guidance is insufficient for staged v0.2.
- Use placeholders for identity-provider configuration and keep real deployment
  values out of future public documentation. No such values are copied here.

**Retain:** `app/apds/README.md` and `config/README.md`; their current parity and
recipe/override instructions remain useful. Exclude vendored APDS material and
captured docs-fixture READMEs. No public licensing promise is inferred for this
private service.

### Website (private)

**Recommend targeted maintainer updates:** `agentpm-web/README.md` and
`src/components/packages/README.md`.

- The root environment example still sets the sign-up URL to `/signUp`, while
  the current application uses `/signIn?mode=signup` and has no `/signUp` page.
  Reconcile the README and its example-file guidance with the actual auth mode;
  do not change authentication behavior as part of a README edit.
- Explain the protected staged preview and the existing docs fixture/browser
  commands, linking the private operations source. Preview needs the signed-in
  allowlisted user and server-side token; it is not a public documentation URL.
- The package architecture README describes M12A hero adoption as future work.
  Update that maintenance statement while preserving the current privacy,
  caching, selected-version and accessibility constraints.

**Retain:** `src/content/standards/README.md` and both bundled-font license texts.
Package detail `readme/page.tsx` files render author-controlled content; they are
not AgentPM-authored README rewrite targets. No public license is inferred for
this private service.

## Verified first-use material to reuse

Use the [command/prerequisite reuse register](assets/m17d-preparation/command-reuse.md)
for exact candidate commands, expected results and original receipts. Key choices:

- CLI: package-manager install, then an empty-directory `agentpm init` and
  `agentpm lint`. A valid Agent Package does not need a Loop; do not pretend this
  authoring example has executed an agent.
- SDKs: install published `@zack/json-transform@0.1.2` through AgentPM, install
  the language SDK, then call its deterministic pluck operation. Node 20+ and a
  compatible Python 3.11+ interpreter are needed for this Python Tool. No account
  or model key is required. The observed result contains `name: "Ada"`.
- Try/Build/Template: reuse M17C's canonical guides and immutable recipes instead
  of another full README tutorial. The selected Template is
  `@zack/cli-automation-worker@0.1.1`; its required variables and optional execution
  prerequisites must remain intact.

Released CLI 0.1.48 and SDKs 0.1.18 are the retained test baseline, not a newly
asserted global minimum. Current provenance-bearing locks need CLI 0.1.47+.
The managed-Python setup correction in `agentpm new` and Run identity correction
still require the coordinated CLI release; the unchanged 0.1.48 source version
does not prove those fixes were already released.

## Batch 7 / M17C evidence reconciliation

The [new reconciliation](assets/m17d-preparation/batch7-reconciliation.json)
compares Git subtrees at each catalog-pinned revision with the current Examples
HEAD: **45 of 46 are identical**. The remaining entry is `publishing`, whose four
changed files include the prepared native-release-check source and its tests.
Those later changes are covered by Batch 9 evidence, including the owner-reported
passing native Linux container CI. Do not relabel that as a fresh native publish
matrix or re-download every example just to inventory its README.

All **20 source hashes** in Batch 9 E's source register still match; see
[source reuse checks](assets/m17d-preparation/m17c-source-reuse.json). Reuse:

- [Batch 7 final source reconciliation](m17c-batch7-a-source-reconciliation.md)
  and [C verification](m17c-batch7-c-verification.md): 46 entries, 40 exact current
  releases, 57 source/Template README comparisons and scoped app checks.
- [Batch 9 D](m17c-batch9-d-verification.md) and its
  [SDK result receipts](assets/m17c-batch9-d/sdk-example-receipts.json): actual
  published-SDK deterministic execution, not inferred results.
- [Batch 9 E](m17c-batch9-e-verification.md): compiled docs, CLI argument checks,
  public pin selection and source verification. Owner subsequently confirmed
  Claude review and all CI passed and merged both PRs.

The catalog's 45 fixture-verified / one reused live-executed statuses remain
scope-qualified. No new paid model, GitHub/Slack write, full retrieval backend,
native matrix, TUI, or clean-checkout installation was run for this inventory.
When editorial drafts change commands, selectively verify those new commands;
old evidence does not automatically validate new prose or changed snippets.

## Links and release order

The [link audit](assets/m17d-preparation/link-audit.json) contains **119 public
inline Markdown links** outside fenced examples from non-excluded READMEs. No
missing local file/directory target was found. This is not blanket HTTP or anchor
acceptance: reference-style/bare links, external availability and rendered
fragments need final draft checks. External browser retrieval was unavailable or
cached for some destinations, so it is not used as proof of a current 404 or a
current package version. Historical unresolvable package pins are identified
separately above; a deprecated identity is not automatically a broken HTTP link.

| Purpose                                 | Safe current target / sequencing                                                                                                                                                                                               |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Public documentation entrance           | `https://agentpackagemanager.com/docs/latest`; public latest remains v0.1 until explicit promotion.                                                                                                                            |
| Existing deep links                     | Existing `/docs/v0.1/...` links remain valid historical destinations. Do not mechanically substitute `latest` plus a new slug before that slug is public.                                                                      |
| New Try / Build / Template links        | After v0.2 promotion, `/docs/latest/start/try-an-agent-package`, `/start/build-an-agent-package`, `/start/from-a-template` under that same docs prefix. Before promotion use existing public routes or hold the README change. |
| New install / SDK / examples references | After promotion: `/docs/latest/reference/cli/install-cli`, `/docs/latest/run/node`, `/docs/latest/run/python`, `/docs/latest/examples`. The full API references are under `/docs/latest/reference/sdk/...`.                    |
| Local editorial preview                 | `/docs-preview/v0.2`; reviewer-only, never an OSS README destination.                                                                                                                                                          |
| Normative APDS                          | `https://agentpackagemanager.com/standards/agentpm/1.0.0` and the `apds-v1.0.0` tag's `standards/agentpm/1.0.0/manifest.schema.json`; preserve published bytes.                                                                |
| Package examples                        | Exact M17C-tested package/version detail URLs and exact accessible source commits; distinguish a real release from illustrative placeholders.                                                                                  |
| Public contribution/reporting           | Public repository Issues already exist; no generic link to private Registry/Web Issues. Security reporting needs owner confirmation below.                                                                                     |

Merge/publish runtime prerequisites first, audit the final docs and promote v0.2
explicitly, then validate new public deep links before publishing dependent README
copy. Preserve legacy redirects/fragments and archived v0.1. Existing successful
legacy routes do not prove the new canonical destinations are already public.
Updating GitHub source does not retroactively replace packaged npm/PyPI or GitHub
release README bytes. Any future distribution refresh is a separate owner release
decision; no new examples-package release is proposed.

## Contributor, support, license and security owner decisions

All six repositories have useful existing scripts/workflows and some inline
development instructions. None has a repository-local CONTRIBUTING, SECURITY,
SUPPORT, CODE_OF_CONDUCT, CODEOWNERS or issue/PR template in the audited tree.
Organization-level inherited community files/private-reporting settings have
not been established; absence here does not establish their absence on GitHub.

| Decision needed                          | Existing evidence / bounded recommendation                                                                                                                                                                                                                                                       |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Contribution entry point and maintainers | Reuse the existing CLI/SDK contributor checks and repo-native CI. Owner chooses one shared policy versus repo-local files, review assignees and whether issues/PRs need templates. No CLA, DCO, branch or review rule is invented.                                                               |
| Product support routing                  | Website Feedback and CLI Issues are existing surfaces. Published legal pages list `support@agentpackagemanager.com`; SDK metadata also has a development author address. Owner chooses which channel belongs in each README. An existing address is not a support SLA.                           |
| Private vulnerability reporting          | Confirm a monitored private channel or enabled GitHub private advisories, its owner and scope. Do not tell readers to disclose vulnerabilities in public Issues or assume the support/development mailbox is the security process. No invented response times, bounty or disclosure promise.     |
| License coverage                         | CLI and Python SDK have root MIT files. Node SDK's declared MIT has no tracked root LICENSE; Examples has only nested licenses/manifest declarations. Owner confirms text, rights and scope before any legal-file additions. Private services do not become OSS by receiving maintainer READMEs. |
| Python SDK version floor                 | Decide whether a later distribution should require 3.11 or implement/test 3.10 compatibility. This audit recommends accurate 3.11 README prerequisites and performs no runtime/metadata change.                                                                                                  |
| Editorial/release timing                 | Confirm when README drafts may link to newly promoted docs and whether later SDK distribution metadata needs a release. Published example-package READMEs remain excluded regardless.                                                                                                            |

## Preparation acceptance and stopping point

Complete for this first item: six repository identities/visibility, every tracked
README/license path and disposition, preliminary factual/setup/link findings,
tested command reuse, Batch 7 reconciliation, owner policy gaps and staged-link
sequencing. Only the inventory checklist item is marked complete.

Still open: owner review of this handoff and scope, ChatGPT/owner editorial drafts,
policy/license/security choices, implementation and selective draft verification,
Claude review of that later work, final public link/clean-checkout checks, and
coordinated release acceptance. The complete M17D milestone is **not** signed off.

The [starting snapshot](assets/m17d-preparation/starting-state.json) records the
pre-existing CLI tasks edit separately. [Preparation verification](assets/m17d-preparation/verification.json)
records source/hash preservation and confirms there were no README or policy edits.
