# devwork-maintainer-guide

`devwork-maintainer-guide` is an AgentPM Knowledge Component for small, authored maintainer workflows. Release `0.1.1` declares APDS `agentpm` `1.0.0` and pins its editor schema to that standard's release.

It is intentionally compact: a `mode: "vector"` example with illustrative, manually chosen 4-D vectors, rather than embeddings from a configured model or retrieval service.

Use its guidance for:

- retrieving the right triage guidance for a new issue
- looking up labeling rules while reviewing repository queues
- drafting concise maintainer comments that set expectations clearly

The source checkout keeps three authored maintainer documents under `knowledge/source-docs/`. The packaged archive includes:

- three source records in `knowledge/sources.jsonl` and six chunks in `knowledge/chunks.jsonl`
- six normalized 4-D vectors in the 96-byte raw float32 payload `knowledge/embeddings/default.f32`, in chunk order
- one `agentpm-local` exact-search index declaration and its generated metadata under `knowledge/indexes/default/`

## Retrieval readiness

The corpus, vectors, source associations, hashes, and index metadata can be checked locally. The authored source Markdown files are available in the repository but are not included in the archive. Source paths in the corpus and provenance identify those originals; installed consumers can use the packaged chunk text, but cannot open those source files from the installed package. The index metadata references the supplied corpus and vectors; it is not a separate vector database or a running retrieval service.

The `bring-your-own` / `example-normalized-4d` embedding declaration identifies illustrative vectors. Text queries require a compatible query embedding supplied as a vector or through an embedding command. No embedding provider, credentials, or service is configured by installing this package. A consuming Runner must support this Knowledge representation and its retrieval needs; APDS conformance alone does not establish execution readiness or retrieval quality.

Release `0.1.1` preserves all source documents, corpus records, vectors, index metadata, and provenance bytes from `0.1.0`. The provenance manifest's `version: "0.1.0"` describes that original corpus preparation; its builder and generation timestamp are historical, not a new build claim for this packaging release.

## Local development

Use a CLI that supports APDS `agentpm` `1.0.0` and the `package` command. From this directory, validate and inspect the supplied files without rebuilding them:

```bash
agentpm lint --strict --apds standalone
agentpm lint --strict --apds packaged --package-root .
agentpm knowledge inspect . --json
agentpm package --strict --machine --output target/agentpm/build
```

The package command creates an archive and `package-build.json` without publishing. Keep them together for the publication handoff. This package has no runtime dependencies or model credentials required for these local checks.

`agentpm knowledge build` validates the same corpus and regenerates index metadata, including a build timestamp and CLI version. Run it after intentionally changing corpus or embedding inputs; this APDS metadata release does not require rebuilding or re-embedding the unchanged payload.

## Install after publication

Once the owner has published `0.1.1`, add the exact version from a consuming workspace:

```bash
agentpm install @zack/devwork-maintainer-guide@0.1.1
agentpm knowledge inspect @zack/devwork-maintainer-guide --json
```

Publication and a clean Registry install are separate release gates. The local checks above do not establish that this version is already available from the Registry.

The source for this Knowledge package can be found [here](https://github.com/agentpm-dev/agentpm-examples/tree/main/knowledge-packages/devwork-maintainer-guide).
