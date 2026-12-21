# CLI historical content dispositions

Date: 2026-12-19. Checkpoint A only. The sibling
`historical-cli-sections.json` preserves the exact text, source hash and actual
destination of all 253 headings from the 17 historical CLI articles. All 58
historical MDX source files remain byte-for-byte unchanged. Heading coverage and
passing links are not a substitute for the final M17F factual-retention audit.

This register assigns the substantive command material and the detailed contracts
that deliberately remain in later Reference checkpoints. It does not mark B/C/D
or an unfinished linked page complete. Source paths below are relative to the
Registry repository; v0.2 destinations preserve their approved routes.

| Historical source under `docs/v0.1/cli/` | Sections | Retained command facts and current destination                                                                                                                                                                                                                                                       | Detailed ownership / replacement                                                                                                                                                                                                                                                                                                       |
| ---------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `export.mdx`                             | 11       | `reference/cli/export`: required source, installed-first/Registry fallback, output directory, manifest generation, force collision behavior, validation before replacement and stderr completion.                                                                                                    | Procedural editing stays in `components/skills`; shared installed selection is B `reference/sdk/discovery`. Generic old package placeholders replaced by verified JSON Transform 0.1.2 or explicit input placeholders.                                                                                                                 |
| `harness.mdx`                            | 17       | `reference/cli/harness`: TUI/headless/machine/preflight, flag conflicts, scopes/state, discovery, preflight classifications, Session/Run boundary, limits, terminal statuses, report/trace, context and cancellation.                                                                                | Exact config sources/defaults and nested fields: B `reference/harness-config`; wire messages/events/limits: B `reference/harness-protocols`; Node/Python clients: B `reference/sdk/harness`. Existing practical guides remain `run/harness`, `run/configure-harness`, `run/understand-runs`.                                           |
| `init.mdx`                               | 15       | `reference/cli/init`: all eight kinds, kind-dependent names/descriptions, Knowledge mode, files, non-overwrite behavior and lack of resolution.                                                                                                                                                      | Full manifest field/schema detail: C `reference/manifest`; authoring tasks remain the Start Here/Component/Template guides. No new required six-piece checklist.                                                                                                                                                                       |
| `install-cmd.mdx`                        | 27       | `reference/cli/install`: direct/manifest/workspace modes, kind checks, exact locked selection, refresh vs frozen, update-range constraints, v4 fields and local-file separation, standard origin, legacy migration, streaming/network boundaries and current authorization for private dependencies. | Exact Python target/distribution/bootstrap/provisioning rules: D `reference/python-dependencies`; digest/author/Registry verification formats: D `reference/release-integrity`. End-to-end task remains `workflows/install-and-update`; private access remains `security/private-packages`.                                            |
| `install.mdx`                            | 11       | `reference/cli/install-cli`: Homebrew/Scoop install, upgrade, removal, lookup, release assets and platform scope. Explicit Homebrew trust and `brew doctor` recovery retained in Troubleshooting at owner request.                                                                                   | Homebrew trust spelling checked against the primary manpage. Native package-manager mutation and fresh Windows installation are not claimed executed.                                                                                                                                                                                  |
| `keys.mdx`                               | 6        | `reference/cli/keys`: generate/list/public export, local file/passphrase, local ID vs Registry UUID, stdout/file behavior, no Registry login and actionable unknown-ID error.                                                                                                                        | Existing practical registration/publication workflow remains `security/signing` and `workflows/publish-from-ci`; exact statement/keyset contracts: D `reference/release-integrity`. No private key output implied.                                                                                                                     |
| `knowledge.mdx`                          | 25       | `reference/cli/knowledge`: build/inspect/query paths/options, both modes, generated metadata, JSON output fields, stale inspection, explicit vector/adapter selection, compatibility/error cases.                                                                                                    | Complete source/chunk/vector/index/hash layouts: C `reference/knowledge-formats`; embedding adapter request/response/bounds: B `reference/harness-protocols`. Corpus preparation remains `components/knowledge/context` and `components/knowledge/vector`.                                                                             |
| `lint.mdx`                               | 18       | `reference/cli/lint`: supported declaration, explicit files/directories/globs, strict/fix/legacy/schema boundaries, all scopes, complete graph example and packaged Tool example, report/issue/APDS fields, evaluated vs unevaluated rules and exits.                                                | Complete normative rule interpretation and unsupported representations: C `reference/apds`, `reference/manifest`, `reference/knowledge-formats`, `reference/memory-contracts` and `reference/loop-contract`. No runtime readiness claim. Registry publication constructs its own graph; local lint does not read a lock automatically. |
| `login.mdx`                              | 12       | `reference/cli/login`: token/paste/stdin/device selection, polling/browser controls, scope requests, validated save/no-write, auth precedence, success and unsuccessful-device-flow exits.                                                                                                           | Platform credential locations and full config/env precedence: D `reference/environment`; exact path printed after login remains authoritative. Legacy sample paths are not blindly copied from old prose. PAT creation/rotation remains `security/pats`.                                                                               |
| `memory.mdx`                             | 16       | `reference/cli/memory`: build/inspect, schema resolution, generated contracts/index/build metadata, identity/paths, JSON fields, freshness/mismatch states, fresh-build publication and read-only inspection.                                                                                        | Exact generated envelope/schema/hash/index formats: C `reference/memory-contracts`; SDK loading boundary: B Node/Python API pages. No store provisioning or automatic lifecycle execution implied.                                                                                                                                     |
| `namespace.mdx`                          | 7        | `reference/cli/namespace`: required namespace/label/signer ID, public-key file/stdin, token precedence, role authorization, Registry UUID, historical revocation and no-token informational exit.                                                                                                    | Namespace creation, billing and signing-mode UI stay in `security/namespaces`, `security/private-packages` and `security/signing`; these CLI commands do not implement those features.                                                                                                                                                 |
| `new.mdx`                                | 16       | `reference/cli/new`: published/local input, variables/defaults/prompts, ownership and outputs, multi-root workspace/topology/provenance, initial install, later manifest-driven updates, extra authored declarations, safety and cleanup.                                                            | Exact workspace manifest variants: C manifest and existing `templates/workspace`; installed graph detail: A install. Prior redundant install workaround is replaced by the already-authorized candidate fix, not presented as shipped in CLI 0.1.48. Release Band 6 must ship it.                                                      |
| `package.mdx`                            | 3        | `reference/cli/package`: existing structured command preserved; prepared-source validation, output bundles/descriptors, stdout/stderr/machine envelope, failures and saved-build use.                                                                                                                | Exact descriptor/digest/fan-in format: D `reference/release-integrity`; matrix workflow remains `workflows/publish-from-ci`. Bundle building is not publication.                                                                                                                                                                       |
| `publish.mdx`                            | 31       | `reference/cli/publish`: source/dry-run/build modes and conflicts, token/namespace/signing, Python resolution refresh, validation/content/freshness, immutable finalization and errors. Kind-specific source collections remain the authoring guides.                                                | Archive/target/attestation/signature/structural limits: D `reference/release-integrity`; precise evidence API/status bounds: D `reference/package-health-api`; Python distributions: D Python dependencies. No upload, new release, permission or account mutation is executed for this audit.                                         |
| `run.mdx`                                | 16       | `reference/cli/run`: lock/exact/latest/range selection, no download, prepared runtime requirement, JSON inline/file/stdin and conflicts, timeout, env/interpreter resolution, process vs application result, machine envelope/error.                                                                 | Full stdin/stdout/schema/environment/typed-error contract: C `reference/tool-execution`; exact interpreter/environment precedence: D `reference/environment`; SDK request internals: B protocol/API.                                                                                                                                   |
| `serve.mdx`                              | 16       | `reference/cli/serve`: mandatory MCP flag, host/port/filter defaults and combined filters, locked Tool inventory, HTTP endpoints, readiness, JSONL lifecycle/calls and process vs Tool-call error.                                                                                                   | Exact initialization/list/call wire payloads and machine event fields: B `reference/harness-protocols`; maintained practical bridge stays `run/mcp`. No invented stdio transport.                                                                                                                                                      |
| `whoami.mdx`                             | 6        | `reference/cli/whoami` plus index `#registry-connection-failures`: auth resolution, informational missing-token result, effective identity/scopes and failures.                                                                                                                                      | Full supported environment precedence: D environment; actual human identity output verified against a local service fixture, not a production account.                                                                                                                                                                                 |

## Verified corrections rather than blind copying

- Actual `login` chooses device flow by default in an interactive terminal;
  existing option-help commentary implies paste. The reference follows execution.
  Denied, expired and timed-out device flow can exit zero without saving a token.
- `lint --format` is a string. Only lowercase `json` and `ndjson` select structured
  output; other values currently fall back to pretty text. It is not an enum or
  case-insensitive selection. The references preserve real behavior.
- Current `publish --dry-run` still resolves credentials first. A fake fixture
  token allows local preparation but is not evidence of authenticated upload.
  `package` is the credential-free prepared-bundle operation.
- `--json` with Harness headless/machine fails at runtime (exit 1), while
  headless/machine parser conflicts exit 2. A JSON preflight can also exit 1.
- Knowledge/Memory inspection can succeed while reporting stale/not-built state;
  freshness is not equivalent to process exit.
- The actual local v4 lock uses the root key `local:agent`, not a manifest
  filename. The displayed nonempty example includes an installed Instruction
  Profile and is compared with actual CLI-generated output after frozen replay.
- Homebrew trust syntax is primary-source verified and retained. Published source
  release assets are not inferred to be supported by every package manager.
- Existing `new`/Run identity fixes are candidate behavior. The release task must
  update minimum-version claims to the first binary that actually contains them.

## Later gates

All 196 reconciled fragment targets retain their historical source aliases;
no route/fragment key is removed. The machine inventory retains the original
text for independent review. B/C/D must populate the 17 remaining Reference
scaffolds and close their exact deferred topics; E and M17F must check factual
coverage as well as route validity. Full A owner approval, independent full-batch
Claude review and hosted CI are not inferred from this builder register.

## Owner editorial follow-up

The owner approved removing the Publish paragraph advertising the rejected hidden
`--schema` option and its legacy-migration explanation. Hidden parser options
remain excluded from public reference tables; local-manifest migration has its
canonical documentation in the Lint reference. The Publish paragraph now names
`agentpm package` and `agentpm publish --dry-run` explicitly when discussing local
archive creation, with Registry validation explained in the following section.

The owner also approved removing the historical CLI 0.1.36 declaration-tolerance
floor qualification from the Publish reference. Release/version requirements
continue to be tracked at the explicit Release Band 6 delivery gate.

The owner approved the same omission of the rejected hidden `--schema`
compatibility paragraph from the Package reference.

The owner approved removing the hidden `--sdk-request` transport explanation
from the Run command page. The public machine-output contract remains there;
SDK/protocol details stay assigned to the corresponding B references.
