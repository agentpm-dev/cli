# M15A.1 Tool batch: owner publication handoff

> **Current status (2026-12-09 America/Denver): published and verified through the research Skill.** This document retains the preparation/failure history and original commands; its pending gates and availability observations are superseded by the [completed-package close-out](m15a1-completed-package-batch.md). Do not rerun publication commands for versions already published.

**Prepared 2026-12-09, America/Denver.** Five final candidates are ready for owner CLI publication. Builder stopped before publishing and before changing `@zack/research-brief-playbook`, including its README/manual/pins. Earlier package and web work in the workspace was preserved.

## Final targets and scope

| Candidate                        | Bytes | Saved archive SHA-256                                              |
| -------------------------------- | ----: | ------------------------------------------------------------------ |
| `@zack/web-page-extract@0.1.4`   |  4802 | `fe8073b350dacb79ad2b5a2b0eacbd466bc954e08c0c577b57cc0dde77f20021` |
| `@zack/robots-aware-crawl@0.1.3` |  5024 | `b00da32a8a85f2fb19d544797d9e3ada17154ed0eea0bf061a1177ad78d0f48e` |
| `@zack/document-convert@0.1.1`   |  3627 | `d9121e57bed8694df819c17abbc857dc69cf3fa7ba4452da464370b6d3c507f9` |
| `@zack/table-extract@0.1.1`      |  3762 | `b294f02ccd8b25df3fbe3829f29ddd768e9284f0d5e4395562aede7abd8a253e` |
| `@zack/markdown-chunk@0.1.2`     |  5158 | `117e99306e7ad4421d05565634091951b4c1dca75bbc93853de665a2c7759176` |

`web-page-extract@0.1.3` and `robots-aware-crawl@0.1.2` were published by the owner during preparation and match the initial saved build digests. A later README correction replaces `pnpm install --frozen-lockfile` with `pnpm install`, because this repository does not track the workspace pnpm lockfile. The owner explicitly approved the follow-up versions above. Both intermediate published releases and the original historical releases remain immutable; their full attested digests are in the [baseline](assets/m15a1/tool-batch-baseline.json) and [final recheck](assets/m15a1/tool-batch-prepublication-recheck.json).

All five manifests now declare `agentpm / 1.0.0`, pin its schema URL and explicitly include `README.md`. Package/project versions are synchronized. The retained legacy npm lock changes only its owning package version; dependency versions did not change. Local uv development locks contain only the virtual project and are ignored by repository convention; no new third-party Python dependency or dependency-resolution contract was introduced.

Per owner request, the Python entrypoints match summarize-text: `python -u -m document_convert`, `python -u -m table_extract`, `python -u -m markdown_chunk`, with relative imports and no manual `sys.path` bootstrap. Their core implementation and input/output schemas are byte/semantically unchanged, and `main()` has the same AST and application-error behavior. Node source and Tool interfaces are unchanged.

Each Tool README was updated during its work, with real setup/test/build/package and exact post-publication install/run commands. Python CLI file inputs explicitly require absolute paths where appropriate; module invocation runs from the installed package directory. Normal examples use the released CLI production default, without Registry URL exports. Root README links are unversioned and remain valid; no root README edit is required. The dedicated publishing README describes separate maintained GitHub workflows and needs no change for these direct CLI releases. Consumers/Template payloads remain pinned to their current published versions until their own work items. No Tool gets an Agent Card.

## Verification

- **21 existing unit tests passed:** web extraction 2, robots-aware crawling 4, document conversion 4, table extraction 6, Markdown chunking 5. Node builds use the installed esbuild 0.24.2 with Node 20.20.2. Python tests use actual Python 3.11.16 via uv; a missing cached interpreter was installed for the test environment, not packaged.
- All five pass strict standalone/source-packaged/archive-packaged lint and real `agentpm package --strict --machine`. Final descriptors match the selected source manifest/README and archive hashes. All source members match their source bytes; Python archives also contain the CLI-generated `agentpm-artifact.json` declaring portable `any` / `tar.gz`. Incidental `__pycache__` files are correctly excluded; the resulting collector diagnostic is informational, not a strict-lint failure.
- The API's actual `validate_snapshot` accepts each final Tool archive as conformant. A disposable synthetic consumer selects all five archives through the **real `dependency_loader`**, actual object size/SHA-256 verification, `_manifest` and `_dependency_content`. All five reads and packaged checks pass. Replaying the five original malformed archives through that same loader still rejects their absent READMEs (`APDS-ID-004`), demonstrating that the formerly missed check is exercised. No production package or actual research Skill was used as a test fixture.
- Actual CLI commands install/run all five exact candidate archives from an isolated loopback fixture, validate successful outputs and the crawler's robots exclusion, preserve three Python `INPUT_INVALID` application-error responses, and frozen-replay with a byte-identical CLI-generated lock. No lock or artifact bytes were edited. **Fixture limit:** the shipping CLI trusts only the production Registry root; unsigned loopback responses cannot authenticate a new-format release. Three Python selection sidecars were therefore explicit fixture setup from actual descriptor metadata for Runner smoke testing. This proves module/CLI runtime behavior, not a production-authenticated install. Real trusted new-format installation/frozen replay remains a mandatory post-publication gate.
- Historical cached archives came from the prior trusted old-Skill installation; each full digest still matches its independently recorded Registry attestation. The final read-only API recheck confirms all five final target versions unused and all original/intermediate Node digests unchanged. This task made no new production installs and no builder publications; candidate runtime/content traffic stayed on loopback, with no live external crawl/model call.
- Black and Prettier checks pass; source/manifest invariants and relative README links are checked. Cross-platform execution, hosted CI and independent review are not claimed. Current runtime evidence is Apple Silicon macOS only; payloads remain portable Node/pure Python, with no new native extension.

[Final summary](assets/m15a1/tool-batch-final-summary.json) · [API full dependency replay](assets/m15a1/tool-batch-api-validation.json) · [CLI fixture and limits](assets/m15a1/tool-batch-cli-smoke.json). Per-package commands, stdout/stderr and final descriptors are under `assets/m15a1/<tool>/`.

### Python README request-filter correction

The owner's plain CLI publication attempts for document/table conversion passed local packaging but received bare HTTP 403 before upload. A controlled diagnostic posted public README bodies to a **GET-only** Health route, without credentials or any publication/mutation endpoint. Baseline and correctly formatted documentation reach Flask's expected 405; inline backtick-formatted `python -u -m ...` commands receive an HTML 403 block page. The exact redirection command inside its fenced code block passes, as do the fenced unit-test commands. Removing only the redundant inline command prose makes all three complete READMEs pass; the executable fenced examples remain unchanged. This isolates a request-body filter false positive rather than APDS nonconformance. No API or SDK policy was changed.

All three Python archives/descriptors were rebuilt afterward. [Final filter checks](assets/m15a1/tool-batch-readme-filter-final.json) bind the passing complete README bodies to their actual SHA-256 hashes; [isolated controls](assets/m15a1/tool-batch-readme-filter-inline-check.json) retain the rejecting inline example. Full API dependency validation and CLI fixture runtime/frozen checks were repeated on the final saved bytes. These diagnostics do not constitute an actual publication retry or a claim that all possible production failures are resolved. Use the current descriptors below; earlier Python build hashes are superseded.

## Publish with the owner CLI

Use the released CLI and the owner's existing Registry credentials, namespace authorization and registered author key. No key ID or passphrase is guessed. `--sign` uses configured/default key selection and the unlock flow; add `--key-id` if needed. These commands reuse the exact verified saved archive beside each descriptor. Production is the released CLI default.

```bash
cd /Users/zackhine/projects/agentpm-project/agentpm-examples/tools-node/web-page-extract
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/web-page-extract/build/package-build.json

cd /Users/zackhine/projects/agentpm-project/agentpm-examples/tools-node/robots-aware-crawl
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/robots-aware-crawl/build/package-build.json

cd /Users/zackhine/projects/agentpm-project/agentpm-examples/tools-python/document-convert
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/document-convert/build/package-build.json

cd /Users/zackhine/projects/agentpm-project/agentpm-examples/tools-python/table-extract
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/table-extract/build/package-build.json

cd /Users/zackhine/projects/agentpm-project/agentpm-examples/tools-python/markdown-chunk
agentpm publish --namespace zack --strict --sign \
  --build /Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m15a1/markdown-chunk/build/package-build.json
```

Do not republish the earlier Node versions or reuse their initial descriptors. Availability is an observation, not a reservation; if a final target is taken, compare its digest and revise the plan rather than overwrite.

## Remaining gates

1. Owner publication of the five final targets, independent production Registry APDS/artifact/signature/attestation/scan results and actual published READMEs/links.
2. Genuine clean installs with `--require-signature --require-attestation` and frozen replay of every new exact version; no local fixture state may substitute for this gate.
3. Recheck old and intermediate Node release digests/installability after publication. Do not retroactively change historical declarations or artifacts.
4. Await owner instruction before advancing the research Skill: update its five pending Tool pins and README list, regenerate its descriptor and repeat complete dependency-content validation against actual published bytes. Its earlier descriptor remains withdrawn. No Skill source changed in this Tool batch.

These are publication-ready candidates, not milestone completion or a claim that all future consumers are already updated. The [milestone checklist](tasks.md#milestone-15a1-republish-example-packages-and-templates-under-apds) records completed preparation separately from publication/post-publication work.
