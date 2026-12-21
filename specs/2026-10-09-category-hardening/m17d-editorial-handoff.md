# M17D editorial handoff — CLI draft

Owner-approved direction, 2026-12-21. This is an editorial checkpoint, not completion evidence for M17D.

## Scope and decisions

- Public README copy uses the approved website and v0.2 docs terminology. Public roots are concise entry points to the product and canonical docs; private Registry and website guides remain maintainer-oriented.
- The install reference already exists within v0.2 (`reference/cli/install-cli`); do not create a duplicate installation guide.
- The CLI root README and schema index are rewritten here. Normative APDS files, generated schema JSON, scaffolds, package artifacts and historical docs remain unchanged.
- Use full MIT license texts for AgentPM-owned public repositories. The CLI root was only the word MIT; the Python SDK's existing full license (Copyright (c) 2025 Zack Hine) supplies the baseline. Confirm the applicable notices/years, retain existing valid notices, add the missing Node and Examples root licenses, and audit owned editable license surfaces. Do not overwrite third-party licenses or change immutable published packages or excluded package-source/embedded Template materials. Escalate any conflict with scope or rights rather than silently changing coverage.
- All new docs links point to `/docs/latest`; their intended destinations are present in the staged v0.2 manifest. Coordinate default-branch README changes, released CLI/SDKs and v0.2 promotion within Release Band 6. Do not promote docs or publish packages as part of this draft.
- Preserve the owner-directed Examples exceptions in [tasks.md](tasks.md) and the [preparation report](m17d-preparation-report.md); no general example README polish or published package changes.

## Evidence and next checkpoints

- Wording sources: website homepage Hero and SEO metadata, Agent Package Management introduction, v0.2 Agent Packages and Artifact types pages.
- CLI first use: reuse the M17C standalone `init` / `lint` flow; no account, API key or model call. Re-run against the release candidate in a clean checkout and verify the actual output.
- Confirm installation methods/platforms, source build, help, telemetry/opt-out, GitHub links and the latest docs paths against the final release. Verify the schema index's local files and canonical APDS tag, and that the generated schema and immutable standard remain byte-identical.
- Verify license files and published distribution inclusion where applicable. The Python SDK and Node SDK have separate reviewed content checkpoints, followed by private maintainer README updates and strictly necessary Examples changes.
- Preserve the existing M17D verification checklist, including clean setup evidence, repo-by-repo before/after review, policy/contact decisions and independent Claude review. No CI or clean-install test is claimed to have passed from this editorial checkpoint.
