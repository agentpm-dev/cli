# Knowledge formats

A **Knowledge** package declares prepared content and its identity. This reference describes the files read and written by AgentPM's builder and local query implementation. For authoring steps, use [Context Knowledge](/docs/v0.2/components/knowledge/context) or [Vector Knowledge](/docs/v0.2/components/knowledge/vector).

The [APDS Knowledge rules](/standards/agentpm/1.0.0#8-knowledge) define portable meaning: complete declared content, source linkage, embedding identity and compatibility. The JSONL, raw float32 and local-index formats below are AgentPM's supported realization, not a requirement that every APDS Runner use the same storage layout.

## Modes and file layout

All declared paths are relative to the package root. Absolute paths, parent-directory escapes and links resolving outside the artifact are rejected. Each table maps files to the `agent.json` fields shown in its linked excerpt. Source paths are configurable; the examples use the paths below.

### Context mode layout

The [context declaration below](#context-documents) selects this document directly. There are no vectors or retrieval indexes in context mode.

| File                          | `agent.json` declaration     | Producer / consumer                                                                                |
| ----------------------------- | ---------------------------- | -------------------------------------------------------------------------------------------------- |
| `knowledge/docs/reference.md` | `knowledge.documents[].path` | Author supplies the document; the builder records its size/hash; consumers load supported content. |

### Vector mode layout

The [vector declaration below](#vector-corpus) selects the three prepared payloads. The local index is a separate build output, shown in [Index format and freshness](#index-format-and-freshness).

| File                                      | `agent.json` declaration                                  | Producer / consumer                                                                                           |
| ----------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `knowledge/chunks.jsonl`                  | `knowledge.corpus.chunks_path`                            | Preparation pipeline writes chunks; builder and local query read them. See [chunk records](#chunks-jsonl).    |
| `knowledge/sources.jsonl`                 | `knowledge.corpus.sources_path`                           | Preparation pipeline writes source records referenced by chunks. See [source records](#sources-jsonl).        |
| `knowledge/embeddings/default.f32`        | `knowledge.embedding.vectors_path`                        | Embedding pipeline writes vectors in chunk-row order. See [vector encoding](#embedding-identity-and-vectors). |
| `knowledge/indexes/default/metadata.json` | `knowledge.indexes[].path` names its containing directory | Builder writes local-index metadata; query checks it against the manifest and payloads.                       |

Either mode can also declare an optional, author-supplied provenance source manifest. Its [separate declaration](#hash-and-provenance-fields) records preparation history; it is not the source-record lookup file above.

AgentPM validates and packages supplied data. It does not crawl documents, split them into chunks or call an embedding model during `knowledge build`.

## Context documents

`knowledge.mode: "context"` requires a nonempty `documents` collection for a build. Each entry requires a safe `path`; `content_type`, `role` and `description` are optional authored strings. The package-level `knowledge.content_type` classifies the bundle; a document's `content_type` describes that file's media type.

This `agent.json` excerpt shows the declaration for the [context layout table](#context-mode-layout). Shared identity fields are omitted.

```json title="Context document declarations (root excerpt)"
{
  "kind": "knowledge",
  "knowledge": {
    "mode": "context",
    "content_type": "documentation",
    "documents": [
      {
        "path": "knowledge/docs/reference.md",
        "content_type": "text/markdown",
        "role": "reference"
      }
    ],
    "retrieval": { "strategy": "full_context" }
  }
}
```

The builder reads exact file bytes, adds each document's nonnegative `bytes` and `sha256`, and writes aggregate `knowledge.context.document_count`, `total_bytes` and `content_hash`. It creates no vectors or retrieval index in this mode. A retrieval hint does not itself insert content into a model prompt.

## Vector corpus

`knowledge.mode: "vector"` requires `corpus.chunks_path`, `corpus.sources_path` and a complete `embedding` declaration. Each vector row in the file named by `embedding.vectors_path` corresponds to the chunk at the same position in `corpus.chunks_path`. Records in `corpus.sources_path` can appear in any order; chunks refer to them by `source_id`.

This `agent.json` excerpt shows the declaration for the [vector layout table](#vector-mode-layout). Shared identity fields are omitted.

```json title="Vector package declaration (agent.json excerpt)"
{
  "kind": "knowledge",
  "knowledge": {
    "mode": "vector",
    "corpus": {
      "chunks_path": "knowledge/chunks.jsonl",
      "sources_path": "knowledge/sources.jsonl"
    },
    "embedding": {
      "id": "default",
      "provider": "custom",
      "model": "reference-unit",
      "dimensions": 2,
      "metric": "cosine",
      "normalized": true,
      "vectors_path": "knowledge/embeddings/default.f32"
    }
  }
}
```

The two-dimensional embedding identity above matches the synthetic payload example below. For your own corpus, use the identity from your actual embedding pipeline.

### Chunks JSONL

Use UTF-8 text with one JSON object per nonempty line. Blank lines are ignored. Chunk IDs must be unique.

| Field       | Required / type | Constraint                                                      |
| ----------- | --------------- | --------------------------------------------------------------- |
| `id`        | Required string | Nonblank; unique within the chunks payload.                     |
| `source_id` | Required string | Nonblank; must identify a record in the sources payload.        |
| `text`      | Required string | Nonblank chunk content.                                         |
| `metadata`  | Optional object | Author metadata; an explicitly supplied non-object is rejected. |

```jsonl title="knowledge/chunks.jsonl" wrap=false
{"id":"setup","source_id":"guide","text":"Install the CLI before running commands.","metadata":{"section":"Setup"}}
{"id":"review","source_id":"guide","text":"Inspect the result before publishing."}
```

### Sources JSONL

Each nonempty line is an object with a unique nonblank string `id`. Optional `title` and `uri` supply human-readable citation information; source records can carry additional author metadata. A source need not be referenced by every chunk, but every chunk's `source_id` must exist.

```jsonl title="knowledge/sources.jsonl" wrap=false
{"id":"guide","title":"Illustrative team guide","uri":"https://example.org/guide"}
```

### Embedding identity and vectors

| Manifest field                           | Required / type  | Constraint                                                                                   |
| ---------------------------------------- | ---------------- | -------------------------------------------------------------------------------------------- |
| `embedding.id`                           | Required string  | Nonempty identity linking this payload to index declarations.                                |
| `embedding.provider`, `model`            | Required strings | Nonempty labels identifying the embedding space; a matching dimension alone is insufficient. |
| `embedding.dimensions`                   | Required integer | Positive vector width.                                                                       |
| `embedding.metric`                       | Required string  | Recorded metric; AgentPM's local exact query supports `cosine`.                              |
| `embedding.normalized`                   | Required boolean | Records normalization; local exact query requires `true`.                                    |
| `embedding.vectors_path`                 | Required path    | Raw little-endian float32 values with no header.                                             |
| `embedding.vector_count`, `vectors_hash` | Build-derived    | Count and hash of the supplied vector bytes.                                                 |

The raw file must be nonempty and contain exactly `chunk_count × dimensions × 4` bytes. There is no JSON wrapper, row identifier or length header. Keep vector row order aligned with the chunks, including when rebuilding or sorting source data.

These **synthetic vectors** match the two chunks above in order; they demonstrate the file format rather than semantic search quality:

```python title="Write two two-dimensional vector rows"
import struct
from pathlib import Path

Path("knowledge/embeddings").mkdir(parents=True, exist_ok=True)
Path("knowledge/embeddings/default.f32").write_bytes(
    struct.pack("<4f", 1.0, 0.0, 0.0, 1.0)
)
```

| Bytes | Chunk    | Decoded vector |
| ----- | -------- | -------------- |
| 0–7   | `setup`  | `[1.0, 0.0]`   |
| 8–15  | `review` | `[0.0, 1.0]`   |

### Index format and freshness

An authored `indexes` collection is optional. A vector build creates/replaces the default local index and updates its declaration in `agent.json`. Other index IDs are preserved. The supported local index is an **exact scan** of the supplied vectors, not an independently populated vector database.

For the vector declaration above, the builder adds this field to `agent.json`. `path` names the directory containing the `metadata.json` file in the [layout table](#vector-mode-layout); `embedding_id` matches `knowledge.embedding.id`.

```json title="Generated local index declaration (agent.json field excerpt)"
{
  "knowledge": {
    "indexes": [
      {
        "id": "default",
        "type": "agentpm-local",
        "path": "knowledge/indexes/default",
        "embedding_id": "default",
        "generated_by": "agentpm knowledge build"
      }
    ]
  }
}
```

`metadata.json` uses these fields:

| Fields                                                             | Type / meaning                                         |
| ------------------------------------------------------------------ | ------------------------------------------------------ |
| `type`, `format_version`, `algorithm`                              | `"agentpm-local"`, `1`, `"exact"`.                     |
| `embedding_id`, `metric`, `normalized`                             | Matching embedding identity, metric and normalization. |
| `chunks_path`, `sources_path`, `vectors_path`                      | Package-relative payload locations.                    |
| `dimensions`                                                       | Declared vector width.                                 |
| `chunk_count`, `source_count`, `vector_count`                      | Counts computed from the payloads.                     |
| `source_corpus_hash`                                               | Combined chunks/source identity.                       |
| `source_chunks_hash`, `source_sources_hash`, `source_vectors_hash` | Individual exact-byte payload hashes.                  |
| `built_at`, `agentpm_version`                                      | Optional generator timestamp and version.              |

Inspection checks the index metadata against the current manifest and vector payloads. Rebuild a stale index from its source files; changing its hash manually does not repair it.

### Query compatibility and errors

Local query needs a built compatible index. It accepts either an explicit query vector or text with an explicitly configured embedding adapter. For a vector, its length must match the dimensions, values must be finite, and normalized spaces require a unit vector. Supplied provider/model/dimension metadata must agree with the package. A missing query embedding realization does not trigger a silent provider substitution.

| Failure                                | Cause / correction                                             |
| -------------------------------------- | -------------------------------------------------------------- |
| Declared path missing or unsafe        | Supply the file within the artifact and rebuild.               |
| Invalid JSONL / duplicate ID           | Correct the indicated payload line and ID.                     |
| Unknown `source_id`                    | Add the source record or correct the chunk's reference.        |
| Vector length or row-count mismatch    | Regenerate vectors in the correct dimensions and chunk order.  |
| Stale metadata                         | Rebuild from the changed source payloads and inspect again.    |
| Unsupported local metric/normalization | Use a compatible local corpus or a supported external runtime. |
| Query identity/dimension mismatch      | Use the same embedding space as the packaged corpus.           |

See [Knowledge CLI](cli/knowledge), [embedding/query wire formats](harness-protocols#knowledge-query-machine-behavior) and [custom retrieval providers](/docs/v0.2/run/providers) for their separate command and runtime contracts.

## Hash and provenance fields

Individual hashes use `sha256:` followed by the lowercase hexadecimal SHA-256 of exact file bytes. The context aggregate processes documents in declaration order: UTF-8 path, zero byte, content bytes, `0xff` byte for each document. The vector corpus aggregate applies the same named-byte framing to `chunks` then `sources`; vector bytes have their own hash. Whitespace changes in JSONL therefore change the recorded content identity.

Provenance can record the preparation method and a safe path to a source manifest. It describes origin and generation; it does not prove accuracy, license permission or retrieval quality. Preserve the provider/model identity used to generate the actual vectors.

For example, this optional field points to an author-supplied file at `knowledge/provenance/sources-manifest.json`. It can accompany either mode; `knowledge build` does not generate that preparation record for you.

```json title="Optional provenance path (agent.json field excerpt)"
{
  "knowledge": {
    "provenance": {
      "sources_manifest_path": "knowledge/provenance/sources-manifest.json"
    }
  }
}
```

### Content freshness in either mode

Inspection checks recorded metadata against current source bytes and declarations. After editing context documents or vector payloads and embedding metadata, rebuild and inspect before packaging.
