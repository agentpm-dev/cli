# Knowledge

A **Knowledge** package contains prepared material for a consumer to read or retrieve. It is an authored information artifact, not a Tool, a live website crawler or a memory store. AgentPM APDS 1.0.0 defines two modes: **context** and **vector**.

If you're deciding between Knowledge and Memory, start with [Choose the right Component](/docs/v0.2/concepts/choose-a-component). Here we'll explain how Knowledge is structured, prepared and made available to an Agent Package.

## Two modes, two consumption paths

| | Context Knowledge | Vector Knowledge |
|---|---|---|
| Prepared artifact | Declared source documents | Chunks, source references and embeddings; indexes are optional in APDS |
| Consumer operation | Read relevant authored context | Retrieve relevant chunks from a compatible corpus |
| Main concern | Content size and contextual relevance | Compatible embeddings, query support and retrieval quality |
| Dedicated guide | [Create Context Knowledge](/docs/v0.2/components/knowledge/context) | [Create Vector Knowledge](/docs/v0.2/components/knowledge/vector) |

AgentPM’s local builder adds an `agentpm-local` index declaration and metadata for its query command. APDS itself does not require an index or mandate that representation.

Both modes preserve versioned information and provenance. Neither mode guarantees that the content is true, current, trustworthy or available in every Runner.

## Preparing data is different from building a Knowledge package

For vector mode, **AgentPM does not automatically crawl websites, choose chunks, or call an embedding API when you run `agentpm knowledge build`**. You prepare the corpus and embeddings through your own pipeline. AgentPM then validates the prepared files and builds the supported local index metadata.

**Prepare the data, then build the package**

Your pipeline supplies the content. AgentPM builds from those prepared files.

- Diagram element: Your pipeline: documents and chunks
- Diagram element: Your pipeline: sources and embeddings
- Diagram element: AgentPM: validate and build
- Preparation determines the content, chunk boundaries and embedding model.
- knowledge build checks the declared payloads and derives counts, hashes and supported local index metadata.

An existing source-backed example is the [agentpm-docs corpus-preparation project](https://github.com/agentpm-dev/agentpm-examples/tree/main/knowledge-packages/agentpm-docs). It contains separate corpus/chunking and embedding scripts.

## Anatomy and usage

A context package declares `knowledge.mode: "context"` and documents, including their safe relative paths. A vector package declares `knowledge.mode: "vector"`, the required corpus paths and an embedding specification. Query index details are build-derived or optional, according to the schema. The entire set of declared files must be included in the package.

The Registry presents the selected release's document or corpus metadata. It does not imply arbitrary private file contents are available for preview, or that browsing a release will query a model provider.

An Agent Package can depend on Knowledge and bind it globally or within a Loop phase. **Binding establishes candidate availability, not automatic prompt injection or retrieval.** A Loop can restrict Knowledge access, and compatible Runner services still need to support the format and any required retrieval functionality.

## Build success is not retrieval readiness

A successful `agentpm knowledge build` validates and prepares the data for its supported format. Text-to-vector retrieval may additionally need a query-time embedding adapter matching the corpus's embedding dimensions/model. A selected Runner may support context Knowledge but not a specific vector index, or vice versa.

Embedding identity, vector dimensions, similarity metric, normalization and retrieval defaults are compatibility inputs. Defaults such as top-K or citation preferences are not guarantees of an identical ranking algorithm or answer quality. Distinguish declared source/provenance metadata from independently verified origin.

## Continue

Start with [Context Knowledge](/docs/v0.2/components/knowledge/context) for a small document package, or [Vector Knowledge](/docs/v0.2/components/knowledge/vector) for a prepared retrieval corpus. For normative semantics, use [APDS Knowledge rules](/standards/agentpm/1.0.0#8-knowledge); for runtime configuration, see [Harness](/docs/v0.2/run/harness).
