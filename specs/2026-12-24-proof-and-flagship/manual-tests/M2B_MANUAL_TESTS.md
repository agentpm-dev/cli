# M2B: inspect and execute exact dependencies through both SDKs

Use one macOS/zsh terminal. These **eight checks per SDK** use readable Node and
Python programs, your local SDK code, and real default/candidate CLI executables.
The programs are generated into a fresh, gitignored `s3-m2b-test/<run>/` directory.
Open `consumer.mjs` and `consumer.py` there before running them.

The Agent directly depends on marker **v1**, while its Skill depends on marker
**v2**. Loading shows those owner dependencies; it does **not** decide whether
the phase bindings permit execution. We test that distinction explicitly.

As in M2A/Stage 2, preparation creates **synthetic installed state** and an
`agent.lock` with fake integrity values. Actual `agentpm lint` and CLI inspection
check that state; setup starts **no Agent Runs or Tool calls**. This is a focused
SDK/dispatch test, not an installation or signature test. Do not publish these
fixtures. No Registry, API key, database, paid model or external model API is used.

During Runs, a deterministic callback registered through the SDK asks Harness to
call its active Tools. The real CLI executes Python Tool processes. Their distinct
markers, independent invocation log and exact-version trace establish what ran.
This does not test LLM judgment or establish released APDS 1.1 support.

## 1. Build and prepare

Prerequisites: the existing local SDK development dependencies, Node 20+, Python
3.11+, and Rust. Use the Python SDK's existing `.venv`; no package publication or
global SDK installation is needed. Stop if either SDK environment is missing.

```bash
cd /Users/zackhine/projects/agentpm-project/agentpm
cargo build --locked -p agentpm-cli
cargo build --locked -p agentpm-cli --target-dir target/apds-1-1-candidate --features apds-1-1-candidate
pnpm --dir ../agentpm-sdk-node build
export M2B_REPO="$PWD"
export M2B_HELPER="$M2B_REPO/specs/2026-12-24-proof-and-flagship/manual-tests/fixtures/m2b/fixture.py"
export M2B_ROOT="$M2B_REPO/s3-m2b-test/$(date -u +%Y%m%dT%H%M%SZ)-$$"
umask 077
../agentpm-sdk-python/.venv/bin/python -B "$M2B_HELPER" prepare "$M2B_ROOT"
source "$M2B_ROOT/paths.sh"
cd "$M2B_ROOT"
git -C "$M2B_REPO" check-ignore "$M2B_ROOT/session.json"
cat consumer.mjs
cat consumer.py
```

Expected: **16 manual checks prepared; no Runs or Tool calls started**. The default
and opt-in candidate binaries are copied into `bin/` so another Cargo build cannot
replace them during your checks. Source, local Node build, generated inputs and
binary hashes are pinned in `session.json`; changed inputs require a fresh setup.

`m2b_node NAME` invokes the real generated Node program against the local ESM build.
`m2b_python NAME` invokes the real Python program against the local SDK source.
Both print their SDK path and the actual executed command. The small wrapper saves
stdout/stderr, checks the results and records a receipt; it does not pick a Tool
version on the SDK's behalf or run the next case.

Each check is attempted **once per run directory**. Negative checks catch and
verify their expected SDK error, so the program/wrapper still exits **0** and prints
`PASS ...: blocked`. An unrelated error or unexpected execution fails the check.
Stop on the first unexpected result and retain the directory for diagnosis.
To retry, prepare a new timestamp directory; existing results are never overwritten.

## 2. Inspect without executing

```bash
cat cases/node/inspect/.agentpm/agents/fixture/consumer/1.0.0/agent.json
cat cases/node/inspect/.agentpm/skills/fixture/instructions/1.0.0/agent.json
m2b_node inspect
m2b_python inspect
```

Expected: `direct` contains `tool:@fixture/marker@1.0.0`; `inherited` contains
`tool:@fixture/marker@2.0.0`. The authored bindings are preserved. **Zero model
callbacks and zero Tool calls.** The Python and Node cases are independent.

## 3. A selected owner edge removes lookup ambiguity

```bash
cat cases/node/lookup/agent.lock
cat cases/node/lookup-ambiguous/agent.lock
m2b_node lookup
m2b_python lookup
```

Both Skills declare the bare Tool name. With a dedicated Skill root selecting
v2, `loadSkill` / `load_skill` returns v2. Without that owner selection, both
installed versions match and loading must reject ambiguity rather than choose
first/latest. The expected lookup error is printed. **No execution.**

## 4. Execute different versions in separate phases

```bash
m2b_node phases
m2b_python phases
cat cases/node/phases/tool-invocations.jsonl
cat cases/python/phases/tool-invocations.jsonl
```

Expected: Run status `ended`; v1 returns `MARKER-V1` in `inspect`, then the
Skill-inherited v2 returns `MARKER-V2` in `build`. The SDK host's active Tool
catalog, standalone CLI selected graph, actual output, package root and trace
must agree. Bare APDS 1.0 bindings suffice because each phase is unambiguous.

## 5. Metadata can load while same-phase execution is ambiguous

```bash
cat cases/node/ambiguous/.agentpm/agents/fixture/consumer/1.0.0/agent.json
m2b_node ambiguous
m2b_python ambiguous
```

Expected: loaders still show direct v1 and inherited v2. The Agent binds both
globally, without explicit version selection, so Harness rejects the Run with
`preflight_not_ready` and diagnostic `ambiguous_locked_component`. **Zero model
callbacks and Tool calls.** Successful `loadAgent` is not an execution-readiness
claim; generated runtime names do not resolve this authoring ambiguity.

## 6. Explicitly allow both versions with the candidate

```bash
cat cases/node/candidate/.agentpm/agents/fixture/consumer/1.0.0/agent.json
m2b_node candidate
m2b_python candidate
```

Expected: the opt-in candidate Run ends; both versions actually run in `inspect`,
returning both markers. Only v1 is a direct Agent dependency; v2 is inherited via
the Skill. Both exact Tool bindings survive SDK loading without adding a duplicate
Agent dependency. The author explicitly selected coexistence. Candidate-only.

## 7. An exact selector cannot add an unavailable dependency

```bash
cat cases/node/unavailable/.agentpm/agents/fixture/consumer/1.0.0/agent.json
m2b_node unavailable
m2b_python unavailable
```

Expected: authored binding v9 survives loading; the dependency inspection still
shows only actual v1/v2. Harness refuses the Run with `preflight_not_ready` and a
binding/APDS diagnostic (`unresolved_capability_binding` or `apds_nonconformant`).
**Zero model callbacks and Tool calls.** No implicit dependency or scope expansion.

## 8. The default CLI must reject the candidate

```bash
m2b_node reader
m2b_python reader
```

Same authored definition as check 6, now using the default CLI. Expected:
`preflight_not_ready`, diagnostic `unsupported_standard`, zero model/Tool calls.
Metadata loading does not claim runtime support or silently strip exact selectors.

## 9. Invoke each Tool directly, without Harness

```bash
m2b_node callable
m2b_python callable
```

Expected: `load` returns a callable for each exact version, then invoking those
callables executes the real Tool processes through the CLI. The outputs and
independent log show v1/`MARKER-V1` then v2/`MARKER-V2`, each with phase label
`external-consumer`. No Harness phase evaluation or model callback is involved.

## 10. Audit and report back

```bash
m2b_audit
cat evidence/audit.json
```

Expected: **16 checks verified**, `actor: operator`, and
`owner_acceptance_inferred: false`. The audit rechecks source/input/binary hashes,
all receipts and saved results, actual Tool logs, reports, traces and phase
catalogs. It does not infer that you reviewed the code or grant acceptance.

Send the run directory and audit result, plus any unexpected output. Complete
results and preflight details are under `evidence/`; each program prints a concise
summary and the relevant paths. TUI behavior was covered separately in M2A; this
suite concentrates on the real Node/Python SDK boundary. Existing automated tests
cover the remaining wrong-kind/layout/stale-graph, cross-platform and old/new
compatibility cases; this walkthrough does not replace those gates.
