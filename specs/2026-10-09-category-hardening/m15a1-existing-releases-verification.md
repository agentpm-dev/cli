# M15A.1: existing summarizer and triage Skill, 2026-12-09

Both work items are complete as **verify and reuse existing releases**, not new
publications. No package manifest, project version, implementation, lock, manual,
reference file or packaged README was changed. No release tag or publish command
was issued.

The original plan incorrectly assumed every selected package needed a new
version. Both already declare APDS `agentpm / 1.0.0`; the owner clarified that
README Cards apply only to Agent Packages. Neither of these packages has a
remaining content change that warrants publication. Existing-source archive
comparisons confirm this directly.

| Package                       | Retain   | Local archive SHA-256, identical to published content              |
| ----------------------------- | -------- | ------------------------------------------------------------------ |
| `@zack/summarize-text`        | `0.1.11` | `149fd0e4c9318c46d0193606ba8e733ac4cc663d0ad1729e36a42c0492dea0b5` |
| `@zack/issue-triage-playbook` | `0.1.1`  | `0e9b9665182101f6f96ffdd03c7c7977725f3cab31acd3815668832bdef66959` |

The summarizer comparison uses the full `any` release artifact digest in the
public security response. The Skill's security display SHA is abbreviated;
its full digest comes from `registry_attestation.statement_json.artifactDigest`
and matches the author-signature statement as well. Both exact releases were
then installed with required trusted author signatures and Registry attestations.
This checks current integrity/trust contracts, not model quality or safety.

## summarize-text

- `agent.json` and `pyproject.toml` both remain `0.1.11`; the existing 17-package
  Python resolution is reused without refresh. No dependency update was needed.
- From the package directory, the documented
  `uv run python -m unittest discover -s tests -p 'test_*.py' -v` passed all five
  tests, including real OpenAI-client parsing through a mock transport and an
  import/use of the compiled Pydantic extension. No provider request was made.
  The initial sandbox attempt could not access uv's existing user cache; the
  permitted rerun succeeded.
- `agentpm lint --strict --format json` and
  `agentpm lint --apds packaged --package-root . --format json` both returned 0.
- `agentpm package --strict --machine --output <evidence>/build` returned 0,
  producing one portable `any` source artifact. Its bytes match the current
  published artifact exactly, including the packaged README. Native Python
  dependencies do not require separate native source archives for this Tool.
- An isolated consumer was initialized, then installed the exact public release
  with `--require-signature --require-attestation --machine`. Frozen replay with
  the same requirements succeeded and left `agent.lock` byte-identical.
- Actual installed-Tool execution through its managed Python environment
  succeeded with one loopback OpenAI-compatible fixture response. The request
  carried the expected model and 60-word budget; output matched the existing
  `ok`/`summary` contract. No paid model call or quality assessment is claimed.
- Audited the package README and examples root README. No package-content or
  root-index change is necessary. Repository-level `publishing/README.md` is
  corrected to label these versions as already published, avoiding an instruction
  to re-push their historical release tags. That file is not in the Tool archive.

Evidence: `assets/m15a1/summarize-text/`, including strict lint/build output,
the current release security/version snapshot, trusted-install/frozen output and
`existing-release-smoke.json`. The initial frozen attempt without a consumer
manifest failed with `loading agent.json`; that fixture setup failure is retained
under `frozen-without-consumer-manifest.*`. After normal consumer initialization
and installation, the final frozen check passed. An initial shared-temp install
was preserved separately and is not used as clean-consumer evidence; the recorded
final consumer has its own isolated directory.

## issue-triage-playbook

- Retains its declared standard, pinned schema hint and exact
  `@zack/github-issues@0.1.2` dependency. README, `SKILL.md`, reference contracts
  and the shell wrapper agree on the current Skill/Tool use; no Card is needed.
- Strict standalone lint, packaged lint and strict local packaging all returned 0. The generated archive is byte-identical to the attested published artifact.
- Trusted clean install and frozen replay succeeded. The resulting exact graph
  contains Skill `0.1.1` and inherited Tool `github-issues@0.1.2`, both with
  declared standard metadata.
- `bash -n scripts/run.sh` passed. A temporary argv-recording CLI shim checked
  plain passthrough, inline JSON and `--input-file` delegation. Unsupported arity
  correctly returns 1 with usage text and no delegated command. These are wrapper
  contract checks; no real GitHub action or credential was used.
- Package/root README audit found no content change requiring a Skill release.

Evidence: `assets/m15a1/issue-triage-playbook/`, including the public release
metadata, strict lint/build output, `existing-release-smoke.json` and
`wrapper-contract.json`.

## Scope and remaining work

- The plan still covers 17 package work items, but now has **15 proposed new
  releases and two verified existing releases**. Cards apply only to the three
  Agent Package READMEs. All remaining source/publication work stays open.
- Planned consumers now target summarizer `0.1.11` and triage Skill `0.1.1`.
  Devwork's current Skill pin is already correct; Ops' older pin must advance
  when that Agent is handled. Consumer sources/locks were not edited early.
- Do not create `summarize-text/v0.1.12` or `issue-triage-playbook/v0.1.2` solely
  for M15A.1. A new version is justified only if a real scoped content, packaging
  or dependency change is identified later.
- Current-platform runtime evidence is Apple Silicon macOS, with the existing
  CLI `0.1.47`. Other native platforms and historical minimum CLI versions were
  not rerun; unchanged existing releases do not require a new release matrix.
  No whole-milestone acceptance or new publication is claimed.
