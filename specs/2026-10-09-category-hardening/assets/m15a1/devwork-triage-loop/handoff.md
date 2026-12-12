# devwork-triage-loop — Stage 2 M15A.1 preparation

**Final integration:** The final source/archive verification and current artifact digest are in [final-summary.json](final-summary.json) and the [batch handoff](../../../m15a1-batch-five-verification.md). They supersede the worker artifact snapshot below. Main completed version-availability, old trusted-install and full digest checks. Publication and post-publication gates remain pending. Normal owner commands use the released CLI production default.

Prepared local release `@zack/devwork-triage-loop@0.1.1`; stopped before owner CLI publication. Live version availability and historical-release baselines are owned by main and are not re-verified here.

## Exact package files changed

- `agentpm-examples/loop-packages/devwork-triage-loop/agent.json`: pinned the APDS v1.0.0 schema URL, declared `standard: {"id":"agentpm","version":"1.0.0"}`, changed version `0.1.0` → `0.1.1`. These are the only changed manifest keys.
- `agentpm-examples/loop-packages/devwork-triage-loop/README.md`: documents the actual graph, access policies, limits, error behavior and absent checkpoints; distinguishes Component installation from composed Agent execution; provides strict lint/package commands and a conditional post-publication install command. No Card added.

All worker evidence is under `agentpm/specs/2026-10-09-category-hardening/assets/m15a1/devwork-triage-loop/`. Existing `security-0.1.0-before.json` and `published-versions-before.json` from main were preserved. Other agents' package/shared changes were left alone.

## Commands and results

See [commands.json](commands.json) for exact absolute argv, working directories, exit codes and stdout/stderr file names. All CLI verification used `AGENTPM_TELEMETRY=0` and `AGENTPM_BASE_URL=https://api.agentpackagemanager.com`.

| Check                                                                               | Result                                               |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Installed `agentpm-web/node_modules/.bin/prettier --write` on package JSON/Markdown | exit 0                                               |
| `agentpm lint --strict --apds standalone --format json`                             | exit 0; conformant; no issues or unevaluated rules   |
| `agentpm lint --strict --apds packaged --package-root <package> --format json`      | exit 0; conformant; no issues or unevaluated rules   |
| `agentpm package --strict --machine --output <own evidence>/build`                  | exit 0; success; no diagnostics                      |
| Strict packaged lint of extracted archive                                           | exit 0; conformant; no issues or unevaluated rules   |
| Installed Prettier `--check` on package JSON/Markdown                               | exit 0                                               |
| `python3 <own evidence>/verify-preparation.py`                                      | exit 0; payload, graph and archive invariants passed |

There is no separate Loop-specific build or inspection subcommand. The real package build and archive inspection are the applicable checks. No trivial metadata tests were added. No live external action, model call, publish, push, tag, schema/runtime or consumer change occurred.

## Invariants and artifact

[verification.json](verification.json) records the complete audit. The entire `loop` JSON value is text-identical and semantically identical to the captured original. All objectives, IDs, outcome descriptions, transitions, access policies, the 10-step limit, error policies and absence of checkpoints are preserved. All three phases and both authored terminals (`$end`, `$handoff`) are reachable. All seven phase/outcome pairs have exactly their authored transitions. Tools remain disabled in `resolve-or-handoff`.

Standalone, packaged-source and unpacked-archive lint explicitly evaluated `APDS-LOOP-002` under the declared supported `agentpm/1.0.0`. No local schema override or legacy mode was used. Conformance reports truthfully say `runner_evaluated: false`.

The archive contains exactly `agent.json` and `README.md`; each is byte-identical to the final source. Source issues: none detected. Packaged issues: none detected. No dependencies are declared by this Loop, so a standalone dependency-resolution graph is unnecessary. Main owns testing this exact Loop in the republished Agent's resolved composition.

- Archive: [devwork-triage-loop-0.1.1.tar.gz](build/devwork-triage-loop-0.1.1.tar.gz), 2,545 bytes.
- SHA-256: `95e6b0cd1bbdc3ed3315d171dee1bddaf3452b83c2b1a9ea6d7c654e92653b5b`.
- Descriptor: [package-build.json](build/package-build.json).

## Root README and remaining gates

The examples root README currently contains only an unversioned link to this Loop directory, without a claim of execution readiness. No root README edit is needed for this package. Main must synchronize selected downstream Agent pins to `0.1.1` and validate the resolved composition; this worker made no consumer edits. No global docs contract changed, so no API docs edit is needed within this bounded preparation.

Locally publish-ready, conditional on main's target-version availability and historical baseline checks. Owner handoff command, from this package directory (not executed):

```bash
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/devwork-triage-loop/build/package-build.json
```

The owner must have namespace authorization, an authorized author signing key and its unlock credentials. `--sign` uses owner key selection; no key ID or credentials were guessed.

After publication, main/owner must record the receipt, independent Registry APDS results, artifact/signature/attestation/scan states, actual published README/link checks, trusted clean install and frozen replay, and old-version digest/installability comparisons. Public source/schema link destinations were preserved or set to the required pinned URL, not fetched here. This Loop receives no Agent README Card or Card/Camo checks. Publication and installation success are not claimed.
