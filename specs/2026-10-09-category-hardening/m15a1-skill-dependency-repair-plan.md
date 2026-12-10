# M15A.1 research Skill dependency packaging repair plan

> **Current status (2026-12-09 America/Denver): published and verified through the research Skill.** This document retains the preparation/failure history and original commands; its pending gates and availability observations are superseded by the [completed-package close-out](m15a1-completed-package-batch.md). Do not rerun publication commands for versions already published.

**Execution update (2026-12-09):** the owner authorized Tool preparation and Python module entrypoints; all five final candidates now have passing local checks. The Node initial releases were owner-published, then the owner approved follow-up README patch releases `web-page-extract@0.1.4` and `robots-aware-crawl@0.1.3`. See the [current Tool handoff](m15a1-tool-batch-verification.md). The historical planning narrative below is retained; the actual Skill remains unchanged and blocked pending final Tool publication/verification and later owner instruction.

**Original planning boundary, superseded by the execution update above:** the five Tools initially awaited owner start; preparation is now authorized/completed, while publication remains owner-run. Their tasks are immediately before the research Skill in tasks.md.

The owner attempted to publish the Skill and received HTTP 422 `apds_nonconformant`, rule `APDS-ID-004`, because a selected dependency declares `README.md` that is absent from its archive. Local replay of the API's actual `_dependency_content` check reproduces this in all five retained historical Tools; `summarize-text@0.1.11` passes. [Exact results](assets/m15a1/research-brief-playbook/dependency-content-recheck.json).

The earlier builder replay ran root archive validation with a manifest-only dependency resolver. It skipped the real `dependency_loader` archive-content gate. Its successful result did not establish publication readiness. The previous Skill ready-to-publish claim and descriptor handoff are withdrawn. Historical missing declarations may produce incomplete evidence; missing required packaged content remains a real rejection. No validator exemption or historical archive edit is proposed.

| Additional Tool            | Current release | Proposed new release |
| -------------------------- | --------------- | -------------------- |
| `@zack/web-page-extract`   | `0.1.2`         | `0.1.4`              |
| `@zack/robots-aware-crawl` | `0.1.1`         | `0.1.3`              |
| `@zack/document-convert`   | `0.1.0`         | `0.1.1`              |
| `@zack/table-extract`      | `0.1.0`         | `0.1.1`              |
| `@zack/markdown-chunk`     | `0.1.1`         | `0.1.2`              |

The [public version recheck](assets/m15a1/research-brief-playbook/dependency-version-recheck.json) found no later corrected release, and these proposed next-patch targets are unused at observation time. Recheck before implementation/publication; these are not reservations.

For each: add the declared standard/pinned schema, synchronize manifest/project versions, preserve Tool behavior, include the actual README and required runtime files, verify existing build/tests/managed installs and actual API dependency-content validation, finish the package/root/affected README gate, and prepare owner CLI publication. After publication, verify independent Registry states, exact trusted install/frozen replay, README content and old-version immutability.

Then update all five exact Skill pins while retaining summarize-text@0.1.11, refresh its dependency list, regenerate its archive/descriptor, and replay the complete API publication path with actual verified dependency archives. Only then restore the Skill publish handoff. The five-package plan now has four independently prepared Components and one blocked Skill; owner publication receipts/checks are separate.

The owner asked to keep the public Skill README focused on purpose, pinned Tool identities/versions and normal usage, without migration-specific incomplete-dependency commentary. That paragraph is removed now; future pin-list synchronization is an explicit pending task. The earlier saved Skill archive is therefore also stale relative to its README. No Tool source, Tool version, Skill dependency pin or published bytes were changed by this planning correction.

Read-only inventory tracing finds these extra Tool identities consumed by the already-planned research Skill, cli-automation-worker/mcp-tool-server/research-assistant-node Templates and their existing consumer workspaces. Their plan entries now include the new pins; no extra consumer workspace was added. M15A.1 has 22 package identities: 20 selected for new releases plus two verified reuses; 22 new version publications including the two further Node patches. Cards remain limited to the same three Agent Package READMEs.
