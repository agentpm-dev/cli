# M15A.1 shared closeout

**M15A.1 is complete.** All 28 package work items, ten selected consumers and six scoped documentation updates are closed. The owner confirms independent review and all hosted CI passed. This acceptance is owner-reported; no CI run/SHA was independently fetched. [Acceptance record](assets/m15a1/shared-owner-acceptance.json).

## Scoped docs

Updated only these API docs, preserving their frontmatter, routes, existing tutorial flows and unselected example pins:

| Page                                 | Change                                                                                                                             |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `advanced/environment-variables.mdx` | Summarizer SDK examples select0.1.11.                                                                                              |
| `advanced/harness-config.mdx`        | Process-provider example identifies provider-lab0.1.2.                                                                             |
| `advanced/harness-providers.mdx`     | Provider-lab reference selects0.1.2; provider contracts and mappings are unchanged.                                                |
| `cli/harness.mdx`                    | Minimal Template command selects0.1.2; generated README remains authoritative for model and Knowledge runtime requirements.        |
| `examples/example-project.mdx`       | Identifies all seven current Template releases; splits the now-different Python Devwork and Node Research Skill SDK smoke flows.   |
| `getting-started/quickstart.mdx`     | Both installation choices and SDK calls select summarize-text0.1.11; fixes the manual-edit alternative's mismatched Tool identity. |

Five existing docs metadata/link/content tests passed using the API virtualenv:

```bash
REGISTRY_PRIVATE_KEY_B64=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= \
  PYTHONPATH=.:tests .venv/bin/python -m unittest discover -s tests -p test_docs_content.py
```

The key above is a dummy test value. All six edited pages compile through `@mdx-js/mdx` with GFM/directives and pass Prettier. Frontmatter is unchanged, and equivalent checks for the content hooks pass: trailing whitespace, final newline and merge markers. No Python production/test source was changed, so Python formatting/static-analysis hooks do not apply.

Three newly created consumers passed actual CLI signature/attestation-required installs and byte-identical frozen replay:

- `@zack/devwork-copilot@0.1.11`: Python example's actual SDK smoke loads its graph and returns the expected summarizer missing-key result.
- `@zack/research-brief-playbook@0.1.1`: Node example's actual `pnpm sdk:smoke <consumer>` checks all six inherited Tool versions and the same missing-key result.
- `@zack/summarize-text@0.1.11`: documented Quickstart initialization, real install, strict local lint and a Python SDK no-key invocation pass.

No paid model or SaaS request and no Registry publication occurred. This is not a successful Harness Run or a new M15B starter selection. The existing Template generation/publication evidence remains unchanged.

[Summary](assets/m15a1/docs/summary.json), [content checks](assets/m15a1/docs/content-checks.json), [MDX compilation](assets/m15a1/docs/mdx-compilation.json), and [real CLI/SDK commands and results](assets/m15a1/docs/runtime-verification.json) contain the evidence. The six original MDX bodies and hashes are preserved in `assets/m15a1/docs/source-before.json`.

## Additional-example scope decision

Keep these examples outside the approved publication and ten-consumer batch:

- `template-packages/harness-mcp-bridge`
- `app-harness-mcp-bridge`
- `skill-workflow-slack-post-message`

Their original inventory manifest hashes match, and their tracked sources are unchanged. No new release, repin, archive repair or workflow migration is required here. Future updates need a separate explicit scope decision. Existing docs index references are retained; their presence does not mean these examples were refreshed or newly APDS-verified. [Recorded decision and hashes](assets/m15a1/additional-example-scope-decision.json).

## Owner-completed items

The owner reports the featured configuration update and remaining Card privacy/cache checks complete. The tracked config independently confirms the same UUID with Devwork0.1.11; the builder did not edit it in this followup. Exact private/crawler/cache measurements were not supplied, so the record does not invent them. [Owner acceptance](assets/m15a1/shared-owner-acceptance.json).

Release Band5 retains the post-deployment landing hero/explainer check and separation from the independently configured first-run selection. No new production activation observation is claimed here.

## README planning-language audit

The owner flagged the internal `M15A.1` wording in an app README. Scanned 82 tracked/unignored example READMEs for Milestone/Stage/Release Band prose and milestone identifiers. Found 13 occurrences across 11 files, all outside published package payloads:

| README                                            | Original occurrence(s) | Resolution                                                                     |
| ------------------------------------------------- | ---------------------- | ------------------------------------------------------------------------------ |
| `agent-app-devwork-python/README.md`              | line157                | Removed internal release label.                                                |
| `agent-app-node/README.md`                        | line106                | Removed internal release label.                                                |
| `agent-app-ops-python/README.md`                  | line126                | Removed internal release label.                                                |
| `agent-app-python/README.md`                      | line141                | Removed internal release label.                                                |
| `agent-app-research-node/README.md`               | line130                | Removed internal release label.                                                |
| `agent-app-support-assistant-workspace/README.md` | line144                | Removed internal release label.                                                |
| `app-cli-automation-worker/README.md`             | line85                 | Removed internal release label.                                                |
| `app-harness-minimal-agent/README.md`             | line170                | Removed internal release label.                                                |
| `app-harness-provider-lab/README.md`              | line127                | Removed internal release label.                                                |
| `app-mcp-tool-server/README.md`                   | line162                | Removed internal release label.                                                |
| `publishing/README.md`                            | lines171,173,280       | Removed milestone wording/heading and internal verification-document pointers. |

Original line numbers refer to the saved before audit. The replacement app copy says it uses the published package versions listed below. Exact package identities and historical file paths containing `m13` or `m16` were preserved; renaming identities would be a contract change, not a prose cleanup.

Also fetched all 49 latest public READMEs corresponding to Registry-matched example identities. All 49 contained README bodies, and none matched the planning-language check. This checks each current latest version, not every historical published version. No published package source or stored README was changed. [Original findings](assets/m15a1/docs/readme-language-audit-before.json), [cleanup](assets/m15a1/docs/readme-language-cleanup.json) and [public README audit](assets/m15a1/docs/published-readme-language-audit.json).

## Final acceptance

The owner confirms whole-milestone independent review and all hosted CI passed. There are no remaining M15A.1 acceptance items. Release Band5 retains its post-deployment production rechecks. Broader docs architecture/terminology work and the packaged docs Knowledge refresh remain M17; live first-run Agent selection/execution remains M15B. No additional publication is planned for this completed scope.
