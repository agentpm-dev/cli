# M2A: exact Tool versions and optional publisher bindings

**Corrected after Test 3 feedback.** Unpinned same-phase direct/inherited versions now fail; all intentionally coexisting versions require explicit Tool bindings. The previous revision's Claude/CI/acceptance do not cover this correction. Local builder verification passed; obtain correction review before a fresh owner run. Existing timestamped runs are preserved and must not be reused after changed-source guards fire.

Use **one macOS/zsh terminal**. Setup creates visible fixtures under gitignored
`agentpm/s3-m2a-test/<your-run>/`. Run one block at a time; open the case files in
your editor before executing their commands.

There are **16 command checks**, plus an optional interactive Run. They focus on
the changed binding/dispatch boundary. No Registry, database, publication, API key
or paid model is involved. The local process model requests actual Python Tools.
It does not manufacture their outputs: v1 and v2 return different markers, write
an independent invocation log, and appear with exact versions in the real trace.
This checks execution correctness, not the quality of an LLM's decisions.

Like Stage 2 M6B, setup creates **synthetic installed state** in `.agentpm` and
`agent.lock`, with explicitly fake integrity strings. This permits side-by-side
versions and invalid bindings without publishing bad packages. It is not an
installation/signature test or a normal consumer workflow; use `agentpm install`
in real applications. Setup also runs real `agentpm init` and `agentpm lint`
commands, saved in `evidence/preparation.json`, and starts **no Agent Runs**.

`m2a` calls a snapshot of the **default** CLI. `m2ac` calls a snapshot of the
**opt-in APDS 1.1 development candidate**. Both use isolated child configuration,
disable telemetry and select a non-listening loopback Registry URL. Your shell's
credentials are unchanged. Binary snapshots prevent a later Cargo build from
replacing your test executable. Changed source/helper/prepared input bytes cause
the helper to stop and request a fresh run.

`m2a_expect LABEL EXPECTED_EXIT m2a|m2ac ...` executes exactly the command shown,
prints the actual command and output, saves both streams, and checks its actual
result against the stated expectation. It does not select the version itself or
run the remaining cases. A negative case must fail for the expected reason.

## 1. Build and prepare

Prerequisites: the repository's Rust toolchain and Python 3.11+. SDK builds are
unnecessary here; Manager/SDK parity belongs to M2B. Use separate Cargo target
directories for the default and candidate builds. The candidate is unpublished
and requires the explicit feature; nothing changes the immutable APDS 1.0 schema.

```bash
cd /Users/zackhine/projects/agentpm-project/agentpm
cargo build --locked -p agentpm-cli
cargo build --locked -p agentpm-cli --target-dir target/apds-1-1-candidate --features apds-1-1-candidate
export M2A_REPO="$PWD"
export M2A_PYTHON="$(command -v python3)"
export M2A_HELPER="$M2A_REPO/specs/2026-12-24-proof-and-flagship/manual-tests/fixtures/m2a/fixture.py"
export M2A_ROOT="$M2A_REPO/s3-m2a-test/$(date -u +%Y%m%dT%H%M%SZ)-$$"
umask 077
"$M2A_PYTHON" --version
"$M2A_PYTHON" -B "$M2A_HELPER" prepare "$M2A_ROOT" --cli "$M2A_REPO/target/debug/agentpm" --candidate "$M2A_REPO/target/apds-1-1-candidate/debug/agentpm"
source "$M2A_ROOT/paths.sh"
cd "$M2A_ROOT"
pwd
git -C "$M2A_REPO" check-ignore "$M2A_ROOT/session.json"
ls bin
ls cases
cat runtime/model_service.py
```

Expected: **13 visible cases / 16 command checks / no Agent Runs started**.
`templates/` contains real CLI scaffold baselines. `cases/` contains completed
synthetic workspaces. `session.json` identifies the source revision, actual
binary/input/helper hashes and deterministic model; open it in your editor if
you want to inspect the full hash inventory. `expectations.json` lists
the commands. No application credentials are written to `paths.sh`.

Keep this terminal open. If it closes, return to **your timestamp directory** and
run `source ./paths.sh`. Never source an automated `builder-*` run. Existing runs
and attempted checks are never overwritten; choose a new timestamp to retry.

## 2. Direct v1, Skill-inherited v2, separate phases

The Agent directly requests Tool v1. Its Skill independently requests Tool v2.
Both bindings remain **versionless APDS 1.0**. The owner edges distinguish the
versions; the phase bindings determine when each participates.

```bash
cd "$M2A_ROOT/cases/legacy-phases"
cat agent.json
cat .agentpm/skills/fixture/instructions/1.0.0/agent.json
cat .agentpm/loops/fixture/workflow/1.0.0/agent.json
cat agent.lock
m2a_expect owner-preflight 0 m2a harness --json
m2a_expect owner-run 0 m2a harness --headless --input 'Check exact Tool versions.' --report "$M2A_ROOT/evidence/owner-run.report.json"
cat tool-invocations.jsonl
```

Expected preflight: **conformant, supported, ready**, without calling the model.
Expected Run: terminal status **`ended`**, exactly **two Tool calls**:

| Phase | Actual implementation | Returned marker |
| --- | --- | --- |
| `inspect` | `@fixture/marker@1.0.0` | `MARKER-V1` |
| `build` | `@fixture/marker@2.0.0` | `MARKER-V2` |

The checker prints these rows from the trace and verifies the package's canonical
root, exact action identity, returned marker and independent Tool-process log.
The first phase must not expose v2; the second must not expose v1.

## 3. Unpinned same-phase versions must fail

This is the realistic collision: the Agent directly binds marker v1 globally,
and a globally bound Skill contributes marker v2. Although their dependency
edges identify both versions, the bare bindings do not explicitly choose to
expose both to the model. Preflight must report ambiguity, before any model or
Tool execution.

```bash
cd "$M2A_ROOT/cases/legacy-together"
cat agent.json
cat .agentpm/skills/fixture/instructions/1.0.0/agent.json
m2a_expect together-block 1 m2a harness --headless --input 'Check exact Tool versions.' --report "$M2A_ROOT/evidence/together-block.report.json"
```

Expected: **exit 1**, `ambiguous_locked_component`, naming both versions and
phase `inspect`. There is no model traffic, Tool invocation log or Run report.
Generated distinct action names do not resolve this authoring ambiguity.

Moving the Skill to a phase does not remove the global Tool. `additive` makes
both versions applicable in `build`, so it also fails preflight; `inspect` does
not run first. Global/phase additivity is preserved rather than picking a winner.

```bash
cd "$M2A_ROOT/cases/additive"
cat agent.json
m2a_expect additive-block 1 m2a harness --headless --input 'Check exact Tool versions.' --report "$M2A_ROOT/evidence/additive-block.report.json"
```

Expected: **exit 1**, the same collision diagnostic naming phase `build`, and
zero model/Tool calls. These APDS 1.0 definitions remain conformant; the Runner
refuses their ambiguous effective Tool selection. No published schema changes.

## 4. Explicitly opt into both versions in the candidate

`candidate-inherited` keeps the realistic dependency shape: the Agent declares
only marker v1 directly, and its Skill declares marker v2. The Agent's bindings
now explicitly list **both exact Tool versions**. No duplicate v2 declaration
is added to the Agent's top-level `tools` array.

```bash
cd "$M2A_ROOT/cases/candidate-inherited"
cat agent.json
cat .agentpm/skills/fixture/instructions/1.0.0/agent.json
cat selected-graph.json
m2a_expect inherited-resolved-lint 0 m2ac lint --apds resolved --graph selected-graph.json --format json agent.json
m2a_expect candidate-inherited-run 0 m2ac harness --headless --input 'Check exact Tool versions.' --report "$M2A_ROOT/evidence/candidate-inherited-run.report.json"
cat tool-invocations.jsonl
```

Expected: resolved lint is **conformant** and the Run ends with **two calls in
`inspect`**, returning both markers. The supplied graph is synthetic, matching
this fixture's manifest files and selected owner edges. Standalone lint cannot
verify an inherited exact selector without that graph; setup records it as
**incomplete**, then runs the resolved check. It does not invent conformance.

Explicit selection can also work across additive global/phase scopes. Here v1
is explicitly bound globally; `build` explicitly binds v2 from its bound Skill.

```bash
cd "$M2A_ROOT/cases/candidate-additive"
cat agent.json
m2a_expect candidate-additive-run 0 m2ac harness --headless --input 'Check exact Tool versions.' --report "$M2A_ROOT/evidence/candidate-additive-run.report.json"
```

Expected: **three calls**: v1 in `inspect`, then v1 and v2 in `build`. No inherited
dependency is replaced, and no global binding is subtracted.

Pinning only v1 does not opt into a still-applicable inherited v2:

```bash
cd "$M2A_ROOT/cases/candidate-partial-pin"
cat agent.json
m2a_expect partial-pin-block 1 m2ac harness --headless --input 'Check exact Tool versions.' --report "$M2A_ROOT/evidence/partial-pin-block.report.json"
```

Expected: **exit 1** with the collision diagnostic and zero execution. Every
version intentionally exposed together needs an explicit applicable Tool binding.
Pinning a Skill's version is not the same as explicitly binding its Tool version.

The candidate also supports explicitly selecting versions in separate phases
when both are direct dependencies:

```bash
cd "$M2A_ROOT/cases/candidate-phases"
cat agent.json
m2a_expect candidate-lint 0 m2ac lint --apds standalone --format json agent.json
m2a_expect candidate-phases-run 0 m2ac harness --headless --input 'Check exact Tool versions.' --report "$M2A_ROOT/evidence/candidate-phases-run.report.json"
```

Expected: **conformant**, then v1 in `inspect` and v2 in `build`, with two calls.

Exact selectors remain optional when only one version is applicable in a phase.
This candidate Agent retains the unambiguous bare bindings from section 2:

```bash
cd "$M2A_ROOT/cases/candidate-bare"
cat agent.json
m2a_expect candidate-bare-run 0 m2ac harness --headless --input 'Check exact Tool versions.' --report "$M2A_ROOT/evidence/candidate-bare-run.report.json"
```

Expected: two successful calls, v1 in `inspect` and v2 in `build`, without new pins
in the bindings. These checks establish candidate behavior, not released 1.1 support.

## 5. Ambiguity and undeclared selection stop execution

`ambiguous` directly declares both versions but uses one bare binding. There is
no owner-edge distinction for that binding; AgentPM must not choose first/latest.
`undeclared` explicitly requests v3 in the binding, but declares only v1/v2.

```bash
cd "$M2A_ROOT/cases/ambiguous"
cat agent.json
m2a_expect ambiguous-block 1 m2ac harness --headless --input 'Check exact Tool versions.' --report "$M2A_ROOT/evidence/ambiguous-block.report.json"
cd "$M2A_ROOT/cases/undeclared"
cat agent.json
m2a_expect undeclared-block 1 m2ac harness --headless --input 'Check exact Tool versions.' --report "$M2A_ROOT/evidence/undeclared-block.report.json"
```

Expected each time: **exit 1 with a binding diagnostic**, before model or Tool
execution. No Run report, `model-requests.jsonl` or `tool-invocations.jsonl` should
be created. The helper rejects unrelated nonzero exits.

## 6. An installed version cannot bypass phase scope

`hidden` has the same valid bindings as section 2. Its local model deliberately
requests v2 while still in `inspect`, where only v1 is allowed. This is an actual
Run-time rejection, distinct from an invalid authored definition.

```bash
cd "$M2A_ROOT/cases/hidden"
cat agent.json
m2a_expect hidden-block 1 m2a harness --headless --input 'Check exact Tool versions.' --report "$M2A_ROOT/evidence/hidden-block.report.json"
cat "$M2A_ROOT/evidence/hidden-block.report.json"
```

Expected: **exit 1**, terminal status **`failed`**, a target-unavailable rejection,
and **zero actual Tool calls**. Model requests and a failure trace exist, proving
that execution was attempted; the independently written Tool log must not exist.

## 7. Published 1.0 meaning and unsupported readers stay intact

The ordinary CLI must reject a candidate Agent. Separately, a 1.0 Agent must not
accept exact binding syntax that belongs to the candidate.

```bash
cd "$M2A_ROOT/cases/candidate-phases"
m2a_expect old-reader 1 m2a lint --apds standalone --format json agent.json
cd "$M2A_ROOT/cases/old-selector"
cat agent.json
m2a_expect old-selector 1 m2a lint --apds standalone --format json agent.json
```

Expected: first **`unsupported`**, second **`nonconformant`**. Neither silently
strips an exact selector or interprets the candidate as 1.0. Setup also checked
that the default executable excludes the candidate schema URN and the candidate
executable contains it.

## 8. Optional: watch a version-separated Run in the TUI

This uses a separate case, leaving the headless evidence unchanged. Run it in
your real terminal; a captured subprocess is not an interactive observation.

```bash
cd "$M2A_ROOT/cases/interactive"
m2a harness
```

Enter `Check exact Tool versions.`. Expected: the local process model requests
v1 in `inspect` and v2 in `build`; their outputs include `MARKER-V1` and
`MARKER-V2`, and the Run ends successfully. Exit with the normal TUI quit control. Report anything
missing or confusing; the automated audit does not infer that you observed it.

## 9. Audit and report back

```bash
cd "$M2A_ROOT"
m2a_fixture audit
cat evidence/audit.json
```

Expected: **16/16 command checks verified; actor=operator**. The audit rechecks
unchanged inputs, binary snapshots, saved output, reports, traces and actual
Tool-process witnesses. It does not turn builder checks into owner results or
infer your acceptance.

Send the run directory, the audit result, any failure label/output, and whether
you tried the optional TUI Run. I can then inspect that exact run and record your
manual result. Stop on the first unexpected result; keep the files for diagnosis.

The automated M2A suite additionally covers wrong kinds, unavailable dependencies,
same-version/source ambiguity, other-Agent isolation, Loop access denial, managed
Python readiness and provider/hook mapping. This walkthrough samples the changed
product behavior without asking you to repeat every regression. SDK parity,
cross-platform support and full candidate freeze remain their separate gates.
