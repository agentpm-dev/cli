# M16A verification reproduction

These scripts preserve the builder's local verification harnesses. They assume
this workspace path and existing development tooling; adjust the root and local
Playwright installation path for another workstation. Credentials are read from
an existing ignored example environment file and are never embedded in these
scripts. Model Runs are paid requests. Public Registry reads and actual CLI
install/new commands are used; no install records or lockfiles are fabricated.

- `build-guide.py`: extract the authored JSON/text examples, run real init/lint,
  install/frozen, no-key/ready preflight, short headless Run and publication dry-run.
- `template-setup.py`, then `template-run.py`: fetch the public candidates,
  scaffold the selected Template, test/frozen/no-key checks, then execute the
  authored workflow. The initial invalid scope/graph probes are separately
  recorded in `implementation-probes.json`, not required guide steps.
- `test_staged_build.py`: after `build-guide.py`, finalize its actual archive in a
  disposable local Registry fixture. From `agentpm-api`, use `PYTHONPATH=.:tests`,
  the test dummy Registry key, and
  `AGENTPM_M13A_TEST_DATABASE_URL=postgresql://postgres:postgres@localhost:5433/agentpm_m13a`
  with `.venv/bin/python -m pytest -q <path-to-this-script>`. Installed dependency
  copies and real lock-recorded resolution populate only the staged fixture.
- `isolated-web.py`: snapshot current web source, build it independently, serve
  actual Next routes against a bounded local fixture API on port4328. Stop the
  owned test server after checking it. Existing development servers are untouched.
- `browser.cjs`: run against that isolated server using local Chrome/Playwright.
  Verifies four widths, aligned homepage rows, copied guide commands, credential
  toggles, TUI disclosure, search recovery, selection swapping/unavailability and
  deliberately long names wrapping on both guides at320px.

The live workflow outputs are exported as JSON with the exact Markdown string and
SHA-256. Original command stdout/stderr and the native-suite logs remain alongside
these scripts. The ordinary native suites run from their own repositories, as
listed in `../native-checks.json`. The staged receipt is not a production URL that
can be visited after its temporary database schema is removed.

`review_guard_mutations.py` reproduces the review follow-up. It snapshots only the
API app into a temporary directory, applies each of the three reported mutations
there, checks module origin and requires the corresponding named regression to
fail. The delivered production file is checked unchanged. Run with the API
virtualenv; no production file reset or restore is used.
