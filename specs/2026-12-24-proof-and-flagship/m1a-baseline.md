# M1A — Current-source and contract baseline

Observed December 28, 2026. Scope: D01 / S3-AC-01 / T-01 / R-01 and the existing-version baseline portion of D18 / T-18 / R-18. Builder evidence; independent review and owner milestone acceptance pending. No runtime, SDK, Registry, schema, package or deployment change is part of this slice.

## Source and release baseline

Actual GitHub `main` was read through the authorized connector, rather than inferred from cached remote refs. Local product trees match main for Registry, website, examples and both SDKs. CLI root-tree comparison finds only `.gitignore` and `specs` different; its product source, workflows, schemas and manifests match actual main. The main commits are absent from these local object databases, so failed `git diff <main-sha> HEAD` attempts were replaced by actual remote/local tree comparisons, not interpreted as source divergence.

| Repository | Actual main revision | Observed release / source role |
| --- | --- | --- |
| cli | `ed45b887629a9bf2e01820da179853cce9e07e6b` | Latest official release v0.1.49; installed Homebrew binary reports 0.1.49. Local plan/source checkout `0fb97145d4b13155dedfece73f85c986ab3427cf`. |
| Registry, private | `0cd1291594ab60b59a3b419878a1a101d2ada512` | Exact source baseline; no claim this SHA is the deployed commit. |
| website, private | `70198364a2c6a6d2007e1b1e9148640ace6d9215` | Exact source baseline; live advertised versions checked separately. |
| sdk-node | `b49d6aea211203fe86bb616b3e5a2dec48470819` | Latest release v0.1.19; package metadata prints 0.1.19; local source-build Tool call passed. |
| sdk-python | `89f4e81a01b7096f40b2be796cd847bbc735811c` | Latest release v0.1.19; installed local environment metadata prints 0.1.19; Tool call passed. |
| agentpm-examples | `b401a88aa39790a18219f5f2109b04be89fca226` | Maintained examples source; no example edited or republished. |
| homebrew-tap | `77f9268d0ad14de44d1ad36c801c850165743581` | Formula 0.1.49; archive hashes agree with GitHub release metadata. |
| scoop-bucket | `6ca02074bc81b0c98b8b1a2156309ce5e8c2eb9b` | Manifest 0.1.49; Windows archive hash agrees after case normalization. No Windows install performed. |
| .github | `aabe5e34964f5e2b9427438e52459fba824e2f6d` | Shared contributor/support/security guidance; no administration change. |

CLI release publication was December 22, 23:31:36 UTC; both SDK releases were December 23 UTC. Distribution metadata is not a fresh install on every supported platform. The observed host is Apple Silicon macOS, Rust/Cargo 1.98.0, Node 20.20.2, Python 3.13.15 and uv 0.12.6. The supported SDK Python floor remains 3.11; this host does not establish a new floor.

The browser returned a six-month-old status snapshot and could not open `/docs/latest`; those results were rejected as current-state evidence. Two subsequent direct public reads returned HTTP 200: `/status` contains CLI 0.1.49 and SDK 0.1.19, and `/docs/latest` contains v0.2. Their individual observed request times were 0.869s and 0.749s, not a performance benchmark. Production source SHA, deployment environment, DB load and account behavior were not inspected.

## Prior work reconciled

[Stage 2 final signoff](../2026-10-09-category-hardening/m17f-final-signoff.md) closes the six release bands and docs v0.2 promotion; [the follow-on handoff](../2026-10-09-category-hardening/stage2-follow-on-handoff.md) preserves separate future work. The original Category Hardening spec, its M1A contract inventory, final tasks/signoff, Developer handoff and earlier Immediate Hardening native/SDK release records were consulted.

Carry forward, without claiming a fresh rerun: native Python target resolution/provisioning, lock v4, release/signature trust and SDK delegation were delivered previously. Do not reimplement them here. Deferred items include the Python hosted-runner allocation investigation, zero unfamiliar-user interviews, bounded Knowledge broad-query limitations, capacity/image monitoring and future reverse dependency discovery. Accepted operational deferrals are not failed Stage 3 product tasks or newly passed tests. The old Harness planning checklist is historical intended work, not the current implementation inventory.

## Current contract and implementation anchors

| Surface | Actual owner / anchors | Baseline distinction |
| --- | --- | --- |
| APDS | `standards/agentpm/1.0.0/`, generated `schemas/agentpm.manifest.schema.json`, `manifest.rs::validate_manifest_value`, `manifest/apds/` | Declared `agentpm/1.0.0`, legacy-inferred, nonconformant, unsupported and incomplete are distinct. Only 1.0.0 is advertised by `harness_plan/standard.rs::supported_standards`. |
| Registry validation/install | `app/apds/{engine,validation,composition,content,bundle}.py`; `app/tools/application/{publish_apds,install_apds,install_release}.py` | Artifact-observed identity, source metadata, graph validation and release storage are different from Runner readiness/execution. Registry is an independent Python validator. |
| Resolver/lock | `semver/types.rs`, `workspace.rs`, `commands/install.rs` | v4 carries exact selected graph, local Agent roots, provenance and Python resolution; older lock readers retain compatibility. An install is not a Run. |
| Bootstrap/readiness | `commands/harness.rs`, `harness_config.rs`, `harness_plan.rs`, `harness_plan/standard.rs` | Config/provider readiness and supported execution surface are independent of authored conformance. `--json` does not run the model. |
| Engine | `harness_engine.rs::{HarnessSession,start_run_with_id,execute_run_with_id}`, `harness_engine/effective_phase.rs` | Session supports successive Runs, but starting a Run resets Run state and phase results. Model requests receive current Run input, prior phases in that Run and phase-local transcript; this is not a durable conversation. |
| Providers/actions | `harness_runtime/{provider,model,service,tool,mcp,memory,knowledge,approval}.rs` | OpenAI built-in default remains `/v1/chat/completions`; Responses support is later M3B. Host/process services, MCP imports and actual Tool execution have separate boundaries. |
| Reports/output | `harness_observability.rs::{RunReport,JsonlTraceSink,apply_content_policy}`, `commands/harness.rs::run_machine_surface` | Session/Run IDs, selected Agent/Loop, terminal result, usage and trace paths are real evidence. Redaction does not turn a failed task into success. |
| SDKs | Node `src/{index,cli,harness}.ts`; Python `src/agentpm/{core,harness}.py` | Tool loaders delegate invocation to CLI machine execution; metadata loaders inspect definitions. Harness clients control a machine Session and host callbacks; loading is not execution. Tool execution's documented CLI floor is 0.1.43; current tested CLI is 0.1.49. |
| Templates/local roots | `commands/new.rs`, `workspace.rs`, `commands/install.rs` | Published/local Templates scaffold an owned workspace and install dependencies. Unpublished Agent roots already work with published dependencies. That does not establish a local Component source graph. |
| MCP | `commands/serve.rs::{build_registry,build_router}`, `harness_runtime/mcp.rs`, Harness import/export setup | Standalone export is HTTP MCP, with locked installed Tool identities. Import HTTP/stdio and host registration are different paths; generic MCP support is not universal host compatibility. |

Exact source hashes and fuller command/capture records are retained in the private M1A evidence packet. No participant research or private strategy is included in this public engineering summary.

## Fresh ordinary consumer and real-model baseline

Created a new workspace through the released CLI, without copying an installed package or generating an installation by hand:

```bash
agentpm new @zack/harness-minimal-agent@0.1.3 <fresh-workspace> --quiet
```

This selects `@zack/devwork-copilot@0.1.12` and eight locked packages: its Loop, Skill, inherited GitHub Tool, summarization Tool, Knowledge, Memory and Profile. Exact versions include Loop `devwork-triage-loop@0.1.1`, summarize-text `0.1.12`, github-issues `0.1.2`, and the guide/state/style/playbook `0.1.1` releases. Package bytes, lock and redacted trace/report captures are retained; no release was modified.

Prerequisites surfaced: CLI, Python and Node runtimes; network for install; an OpenAI key for this model configuration; local Harness config and two trusted scopes supplied by the Template. No AgentPM account was needed for public installation. No GitHub credential was supplied or GitHub operation performed. The example's four-dimensional Knowledge has no compatible embedding provider here. Memory persistence is not evidence of conversation persistence.

For this path, that is **seven prerequisite categories**: CLI, Python, Node, installation network, model credential, Harness configuration and trusted scope values. The Template supplies the last two categories; it does not install the CLI/runtimes or supply a key. The credential setup existed before the audit, so its original setup time was not measured. The ordinary consumer path has four steps: create/install the workspace, supply the model credential, inspect preflight, run the prompt. Audit-only config edits, controlled failure/recovery and diagnostic retries are recorded separately rather than hidden inside that count.

The Template supplies config/context/workspace files. For the bounded audit, a separate `baseline.harness.json` retained `gpt-6-luna` with reasoning effort `none`, capped model output and phase/action/repair limits, and redacted verbose tracing. The optional context file was generated by the Template; it is not a universal requirement of every Agent Package.

```bash
agentpm harness @zack/devwork-copilot@0.1.12 --config baseline.harness.json --json
agentpm harness @zack/devwork-copilot@0.1.12 --config baseline.harness.json \
  --headless --input-file first-input.txt --report reports/first-run.json
agentpm harness @zack/devwork-copilot@0.1.12 --config baseline.harness.json \
  --headless --input-file follow-up.txt --report reports/isolated-follow-up.json
```

Without the key, preflight is `failed` with `model_provider_not_ready` while APDS is `conformant`. With the key, it is `ready_with_warnings`, retaining missing GitHub credentials, unverified Profile context capacity and suppressed Knowledge diagnostics. Readiness is scoped, not a promise all installed capabilities work.

The first input supplied a synthetic search-filter incident and release tag `amber-742`, requesting a concise maintainer summary. The actual result correctly described the issue, refresh workaround, regression-test next step and supplied-text scope. It `handed_off`, used one model call, no Tools/Knowledge/Memory, 3,544 reported tokens and 2.956s process time. No Tool use is claimed merely because a Tool was installed.

The second input asked for the earlier release tag without repeating it and explicitly prohibited guessing or external lookup. In a separate invocation it truthfully reported the previous request unavailable. It `handed_off`, used one model call, 3,461 tokens and 2.097s. Session IDs and Run IDs differ. This demonstrates isolated invocations, not a real-model same-Session continuity test. The deterministic sequential-Run test additionally confirms that Run state resets inside a reused Session.

Zack authorized at most six Run attempts and US$1. Four headless invocations occurred: two initial config failures before provider contact, followed by these two real-model Runs. The initial audit config mistakenly used trace level `debug`; current accepted values are `minimal`, `normal`, `verbose`. Those failures were retained and corrected as a test-setup error, not a product defect. Total reported model tokens are 7,005; provider currency cost is `null`, so actual billing is unknown and no provider-enforced dollar cap is claimed. No further paid attempts or paid Tool calls were made.

## Other actual baseline checks

**Missing runtime and recovery:** `agentpm run @zack/json-transform@0.1.2 --machine` with a synthetic JSON input and `AGENTPM_PYTHON=/nonexistent/s3-m1a-python` returns exit 1, category `runtime`. Removing the override yields exit 0 and `result: {"name":"Ada"}`. Node SDK source build 0.1.19 and the local Python SDK 0.1.19 environment return the same result through the CLI. These are local consumer checks, not new npm/PyPI clean-install certification.

**Local Agent support:** `agentpm init` created an unpublished Agent, then its authored definition selected published `@zack/react-loop@0.1.0` and `@zack/json-transform@0.1.2`. Lint, ordinary install, frozen replay and keyed preflight pass; the v4 root is `local:agent`. The root and Tool are declared/conformant; the old Loop has no declaration, so the combined report correctly remains `legacy_inferred`. It is not a local-root conformance failure. No paid Run was performed on that synthetic Agent.

**Local Component limitation:** a separate Tool was scaffolded locally through `agentpm init`. A valid synthetic consumer declaring the corresponding scoped dependency still asks the Registry for it and returns `install_failed: not found`; mere neighboring source is not automatically selected. This is a local-source/resolve gap, not evidence the manifest is invalid or that a dependency was executed. Initial misuse of `lint --manifest` was retained; the correct lint syntax uses positional paths and passed. M8 must specify local source identity/graph semantics rather than infer universal local support from Agent-root support.

**Version collision:** existing controlled exact-version tests pass for per-Agent selected identities across all kinds, and reject ambiguous active Tool/Memory versions with fatal `ambiguous_locked_component`. The Runner does not choose an arbitrary installed version. Multiple workspace versions are not automatically a collision; the selected active graph matters. Fixture reproduction is distinguished from the fresh published consumer.

**MCP export:** a real loopback `agentpm serve --mcp --machine --port 0` emitted an HTTP endpoint and exact Tool mapping. Three local JSON-RPC requests initialized, listed and called json-transform; its structured result contained `name: Ada`. No external host compatibility or fresh Harness MCP-import certification is claimed.

## H1–H8 before-state

| Scenario | Actual comparable baseline | Status / limitation for later acceptance |
| --- | --- | --- |
| H1 first launch | Fresh published Template/install, missing-key then keyed preflight, useful real summary. | Partial: headless task works; no Tool used. TUI startup was refused as noninteractive even with requested PTY; no actual terminal UX approval. |
| H2 follow-up | Second real headless invocation lacks the earlier tag; distinct Session/Run IDs. Sequential-Run fixture resets state inside one Session. | Gap observed; no fabricated conversational continuity or real-model same-Session comparison. M4A/D. |
| H3 explicit restart | Help/source exposes runtime state, not the proposed conversation selection/resume workflow. | Not run as a successful conversation restart; durable Memory/trace files are not a substitute. M4B/D. |
| H4 working/waiting/stopping | Core fixtures exercise pending approval and terminal states; headless result observed. | No actual delayed interactive work, queued input or cancellation exercise. M3E/M5B/C. |
| H5 human/machine output | Headless stdout parses as the same canonical terminal JSON; CLI/SDK/MCP Tool envelopes verified separately. | Partial: no fresh live Harness SDK Run or complete human/machine/TUI comparison. M5A. |
| H6 context pressure | Current phase-local input/transcript and limits traced; no large context experiment. | Not run; do not spend unbounded tokens or label phase-local retention as conversation compaction. M4C. |
| H7 inspection | Selected graph, report/trace IDs and real trace files exist. | Interactive inspection not performed because TUI startup was unavailable. No screenshot or accessibility claim. M5D/E. |
| H8 failure/recovery | Missing provider separates conformance from readiness; broken interpreter produces real Tool error, then recovery returns expected JSON. | Actual bounded negative/recovery observed. Broader interactive recovery remains later proof. |

These are baseline dispositions, not claims that the later integrated H1–H8 acceptance gate has passed.

## Verification and remaining gates

Focused Rust checks passed: APDS validation 14, frozen install 21, Harness standard boundary 17, Harness plan 27, engine core 57, exact versions 2, workspace 7 (**145 tests**). A separate corpus-export run passed; the portable checker accepted 129 actual Rust results. Independent Python APDS checks passed **212 tests**, including the enabled actual CLI comparison; the independent export agrees with Rust on all 129 cases. Schema mirror/checksums pass, and `git diff apds-v1.0.0 HEAD -- standards/agentpm/1.0.0` is empty. Cargo formatting passed. Exact commands and initial failures are in private verification records.

No APDS 1.1 candidate, reader, mixed-version graph or freeze probe was created or passed. Those remain M1G/M6 and later gates. No full cross-platform matrix, full product test sweep, fresh distribution installs on other OSes, paid embedding/retrieval, production mutation or capacity test was attempted. This audit changes no product source, so existing focused tests were exercised rather than adding tests that mirror unchanged implementation.

Follow-up owners are the existing slices: M2A/B exact graph visibility; M3A/B/D/F provider, embeddings and readiness; M4A–D continuity; M5A–E presentation/interaction/inspection; M8A–F unpublished Component graphs. Reuse the successful local-root and existing native SDK behavior as baseline rather than treating them as missing.

Independent Claude review and Zack's M1A acceptance remain open. The private cross-stage handoff records Stage 5's current state, unchanged January 4 billing checkpoint and the next owner workstream choice. No M1B/C work, package release, runtime fix, Stage 4 scope or new research/outreach starts from this report alone.
