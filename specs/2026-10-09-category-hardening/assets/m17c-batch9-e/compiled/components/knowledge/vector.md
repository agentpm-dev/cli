# Create Vector Knowledge

A vector **Knowledge** package contains prepared chunks, source records and embeddings. Your pipeline creates that data; AgentPM validates it and builds its supported local retrieval metadata.

This example uses two synthetic, two-dimensional unit vectors so you can test packaging and query behavior without a model account. **They demonstrate matching and source linkage, not semantic search quality.** You need the AgentPM CLI (tested with **0.1.48**) and Python 3.11+ for the fixture script.

## 1. Prepare a corpus outside AgentPM

For real content, gather documents, split them into chunks with stable source references, and generate embeddings with your chosen model. Record its provider/model, dimensions, metric and normalization conventions.

Your preparation pipeline must write the payload formats that the CLI reads:

| Payload | Scaffold's default path | Required format |
|---|---|---|
| Chunks | `knowledge/chunks.jsonl` | UTF-8 JSONL: one object per nonempty line with nonempty `id`, `source_id` and `text`. Chunk IDs must be unique; optional `metadata` must be an object. |
| Sources | `knowledge/sources.jsonl` | UTF-8 JSONL: one object per nonempty line with a unique, nonempty `id`. Every chunk's `source_id` must match one of these IDs. Optional `title` and `uri` supply citation information. |
| Vectors | `knowledge/embeddings/default.f32` | Raw little-endian float32 values, without a header. One vector per chunk, in the same row order, with the declared number of dimensions. |

**The paths are configurable; the payload formats are required by this CLI.** `knowledge.corpus.chunks_path`, `knowledge.corpus.sources_path` and `knowledge.embedding.vectors_path` tell it where to read the files, relative to the package root. The vector payload must contain exactly `chunk_count × dimensions × 4` bytes. Record the matching embedding provider/model, dimensions, metric and normalization in `knowledge.embedding`.

Export or convert your preparation pipeline's results into these files before building. A document folder or an external vector database on its own is not this packaged format.

The [agentpm-docs corpus-preparation example](https://github.com/agentpm-dev/agentpm-examples/tree/main/knowledge-packages/agentpm-docs) contains separate [corpus/chunking](https://github.com/agentpm-dev/agentpm-examples/blob/main/knowledge-packages/agentpm-docs/scripts/build_corpus.py) and [embedding](https://github.com/agentpm-dev/agentpm-examples/blob/main/knowledge-packages/agentpm-docs/scripts/openai_embeddings.py) scripts. That optional pipeline is separate from `agentpm knowledge build`.

## 2. Scaffold the package

```bash
mkdir team-search
cd team-search
agentpm init --kind knowledge --mode vector --name team-search --description "A tiny prepared reference corpus"
```

The starter creates `agent.json` with those default paths, empty `knowledge/chunks.jsonl` and `knowledge/sources.jsonl` files, and the `knowledge/embeddings/` directory. It does not generate `default.f32`; building it before supplying the declared vector file fails.

Save this as `prepare.py`, then run it with `python3 prepare.py` (`python prepare.py` on Windows). It replaces the starter files with two complete records and writes little-endian float32 vectors in chunk-row order:

```python
import json
import struct
from pathlib import Path

root = Path("knowledge")
chunks = [
    {"id": "handoff", "source_id": "team-guide", "text": "A handoff names the issue and next action.", "metadata": {"section": "Handoffs"}},
    {"id": "review", "source_id": "team-guide", "text": "Separate observed evidence from hypotheses.", "metadata": {"section": "Review"}},
]
sources = [{"id": "team-guide", "title": "Illustrative team guide", "uri": "https://example.org/team-guide"}]
for name, rows in [("chunks", chunks), ("sources", sources)]:
    (root / (name + ".jsonl")).write_text(
        "".join(json.dumps(row) + "\n" for row in rows), encoding="utf-8"
    )
(root / "embeddings/default.f32").write_bytes(struct.pack("<4f", 1, 0, 0, 1))
(root / "provenance").mkdir(exist_ok=True)
(root / "provenance/sources-manifest.json").write_text(
    json.dumps({"description": "Synthetic tutorial data", "source_ids": ["team-guide"]}),
    encoding="utf-8",
)
manifest_path = Path("agent.json")
manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
manifest["readme"] = "README.md"
manifest["knowledge"]["embedding"].update(
    provider="custom", model="demo-unit-vectors", dimensions=2
)
manifest["knowledge"]["provenance"] = {
    "sources_manifest_path": "knowledge/provenance/sources-manifest.json"
}
manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
Path("query.json").write_text(json.dumps({
    "vector": [1, 0], "provider": "custom", "model": "demo-unit-vectors", "dimensions": 2
}), encoding="utf-8")
```

After the script runs, the three payload files contain:

**`knowledge/chunks.jsonl`**: two chunks, one JSON object per line:

```jsonl
{"id": "handoff", "source_id": "team-guide", "text": "A handoff names the issue and next action.", "metadata": {"section": "Handoffs"}}
{"id": "review", "source_id": "team-guide", "text": "Separate observed evidence from hypotheses.", "metadata": {"section": "Review"}}
```

**`knowledge/sources.jsonl`**: one source shared by both chunks:

```jsonl
{"id": "team-guide", "title": "Illustrative team guide", "uri": "https://example.org/team-guide"}
```

**`knowledge/embeddings/default.f32`**: 16 bytes of binary data. Decoded as little-endian float32 values, its rows are:

| Bytes (zero-based) | Chunk in the same row | Decoded vector |
|---|---|---|
| 0–7 | `handoff` | `[1.0, 0.0]` |
| 8–15 | `review` | `[0.0, 1.0]` |

Each vector's position matches its chunk's position in `chunks.jsonl`. Both chunks reference the `team-guide` source record through `source_id`.

The example URI is a citation label; these commands do not fetch it. The provenance file records the fixture's origin, not independently verified source authenticity.

## 3. Build and inspect

```bash
agentpm lint --strict
agentpm knowledge build
agentpm knowledge inspect . --json
agentpm publish --dry-run
```

Expect **2 chunks, 1 source and 2 vectors**, with a **16-byte** vector payload (`2 × 2 × 4`). Build updates counts and hashes in `agent.json`, adds an `agentpm-local` index declaration and writes `knowledge/indexes/default/metadata.json`. This local index uses a flat scan over the prepared payloads. Inspection should report fresh manifest and index metadata.

**Build does not crawl, split text or call an embedding API.** A declared index is optional under APDS; this builder creates its supported local representation. Dry-run checks and packages the prepared files without publishing them.

## 4. Query with a compatible vector

```bash
agentpm knowledge query . --vector-json query.json --top-k 1 --include-text --include-metadata --json
```

The first match should be chunk **`handoff`**, score **1**, source **`team-guide`**, title **Illustrative team guide**, URI `https://example.org/team-guide`, and the Handoffs metadata. This verifies the chain from vector row to chunk to source/citation fields. It does not prove that an embedding model understands a natural-language query.

For your own corpus, generate a query vector with the same embedding model and representation. An explicit vector file needs no provider at query time. Text queries can instead use `--embedding-command` with a compatible adapter; the linked preparation example demonstrates that contract. Installing Knowledge does not provision that adapter or its credentials.

## 5. Diagnose mismatches and integrate

- A vector file with the wrong byte length or row count fails build. Each chunk needs one row of `dimensions × 4` bytes.
- A query with the wrong length, incompatible declared provider/model, or a non-unit vector when `normalized: true` fails query validation.
- An unknown chunk `source_id` fails build. Changing corpus files after build makes the recorded metadata stale; rebuild before querying or publishing.

Keep source identifiers, model identity, preparation metadata and licensing with each new immutable release. Agent bindings and Loop policy govern candidate availability; actual retrieval depends on the Runner's support. Continue to [Knowledge](/docs/v0.2/components/knowledge), [Composition](/docs/v0.2/concepts/composition) and the [APDS embedding/index rules](/standards/agentpm/1.0.0#apds-know-003).
