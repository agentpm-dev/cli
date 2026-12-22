# M17D: owner application of public main protections

The owner selected manual settings application on 2026-12-21. These settings
implement the approved solo-maintainer baseline; they are not evidence that
protection is already active. Private Registry/website repositories are excluded.

## Apply to these five repositories

- [CLI branch settings](https://github.com/agentpm-dev/cli/settings/branches)
- [Node SDK branch settings](https://github.com/agentpm-dev/sdk-node/settings/branches)
- [Python SDK branch settings](https://github.com/agentpm-dev/sdk-python/settings/branches)
- [Examples branch settings](https://github.com/agentpm-dev/agentpm-examples/settings/branches)
- [Community policy branch settings](https://github.com/agentpm-dev/.github/settings/branches)

The community repository's initial policy review is now merged in PR #1. Use
one classic branch protection rule for the literal branch pattern **main** in
each repository. If an equivalent active ruleset already exists when applying,
review it instead of creating overlapping rules.

## Common settings

In **Settings → Branches → Add classic branch protection rule**, enter `main`:

| Setting                                             | Value                                   |
| --------------------------------------------------- | --------------------------------------- |
| Require a pull request before merging               | On                                      |
| Require approvals                                   | Off; zero required approvals            |
| Require review from Code Owners                     | Off                                     |
| Require approval of the most recent reviewable push | Off                                     |
| Require conversation resolution before merging      | On                                      |
| Do not allow bypassing the above settings           | On, including administrators            |
| Allow force pushes                                  | Off                                     |
| Allow deletions                                     | Off                                     |
| Restrict who can push to matching branches          | Off; the PR requirement governs updates |

Do not add administrator/bot bypass actors, signed-commit, linear-history,
deployment or additional review requirements. Leave feature branches and release
tags outside this rule. A normal passing PR can merge without self-approval.

## Required checks

Enable **Require status checks to pass before merging** only for the first three
repositories below, and select these exact GitHub Actions check names. Leave
**Require branches to be up to date before merging** unchecked; strict freshness
was not part of the approved baseline.

| Repository         | Required check names                                                                                                                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| CLI                | `build`                                                                                                                                                                                                      |
| Node SDK           | `build-test-lint (ubuntu-latest)`; `build-test-lint (macos-latest)`; `build-test-lint (macos-15-intel)`; `build-test-lint (windows-latest)`                                                                  |
| Python SDK         | `test-lint-build (ubuntu-latest, 3.11)`; `test-lint-build (ubuntu-latest, 3.12)`; `test-lint-build (macos-latest, 3.11)`; `test-lint-build (macos-15-intel, 3.11)`; `test-lint-build (windows-latest, 3.11)` |
| Examples           | No required status check yet                                                                                                                                                                                 |
| Community policies | No required status check yet                                                                                                                                                                                 |

The CLI and SDK checks run on ordinary pull requests without path exclusions;
the names were read from actual PR runs. The CLI native-runtime matrix is
push-only, so requiring it would strand PRs. Examples' `contracts` check has path
filters, and the community repository has no workflow. Do not make either a
permanently pending requirement. Adding suitable always-on CI is separate work.

At inspection, the Python SDK's existing macOS ARM job was cancelled, while its
other four jobs passed. This is not a code failure or a complete hosted pass;
new implementation commits need a fresh complete CI run before merging.

## Verify after saving

1. Confirm the rule targets only `main`, includes administrators, has zero
   required approvals, and leaves force pushes/deletion disabled.
2. Check a normal PR can satisfy the listed checks and conversation resolution;
   drafts still need to be marked ready before merging.
3. Tell Codex when saved so it can re-read public `main` protection and record
   effective settings. Do not test by force-pushing, deleting or directly
   modifying `main`.

Evidence: [initial settings](assets/m17d-integration/github-admin-readonly.json).
GitHub administrative tools/CLI credentials were unavailable in the builder's
session; no authentication token was printed or stored. The owner enabled private
vulnerability reporting separately, verified in
[the reporting receipt](assets/m17d-integration/private-reporting-verified.json).

GitHub's [protected branch guide](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
explains these controls. Maintainer security-report notifications additionally
depend on repository Watch → All Activity or Custom → Security alerts and the
account's Watching email notification preference; enabling reporting alone does
not establish notification delivery.
