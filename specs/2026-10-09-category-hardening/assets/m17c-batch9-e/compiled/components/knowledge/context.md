# Create Context Knowledge

Package two small reference documents that an agent or application can consult. You need the AgentPM CLI (this example was tested with **0.1.48**) and a text editor. No model or embedding provider is needed.

## 1. Scaffold a context package

```bash
mkdir team-guide
cd team-guide
agentpm init --kind knowledge --mode context --name team-guide --description "Team reference documents"
```

The CLI creates `agent.json`, `README.md` and `knowledge/docs/context.md`. Keep the generated README; it describes the package rather than supplying its Knowledge content.

## 2. Add the authored documents

Replace the contents of `knowledge/docs/context.md` with:

```markdown
# Team overview

We maintain a small internal service. Keep handoffs factual and concise.
```

Create `knowledge/docs/review-checklist.md` alongside it:

```markdown
# Review checklist

- Identify the reported issue.
- Separate observed evidence from hypotheses.
- Name the next action or the reason for escalation.
```

These are illustrative documents, not AgentPM product policies. Include only content you have permission to distribute.

## 3. Declare the document paths

Replace `agent.json` with this complete manifest:

```json
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "knowledge",
  "name": "team-guide",
  "version": "0.1.0",
  "description": "Team reference documents",
  "readme": "README.md",
  "knowledge": {
    "mode": "context",
    "content_type": "documentation",
    "documents": [
      {
        "path": "knowledge/docs/context.md",
        "content_type": "text/markdown",
        "role": "context",
        "description": "Team overview."
      },
      {
        "path": "knowledge/docs/review-checklist.md",
        "content_type": "text/markdown",
        "role": "reference",
        "description": "Handoff review checklist."
      }
    ],
    "retrieval": {
      "strategy": "full_context"
    }
  }
}
```

Each document requires a safe package-relative `path`. MIME type, role and description are optional author metadata.

The package-level `content_type: "documentation"` classifies the whole bundle; each document's `content_type: "text/markdown"` describes that file. Optional `retrieval.strategy: "full_context"` is a consumer hint, not a request for vector search or a guarantee of automatic prompt insertion.

## 4. Build and inspect

```bash
agentpm lint --strict
agentpm knowledge build
agentpm knowledge inspect . --json
agentpm publish --dry-run
```

The build reports **2 documents** and updates `agent.json` with per-document `bytes`/`sha256` and aggregate `knowledge.context` counts, byte total and content hash. Inspection should report `manifest_metadata_fresh: true`. Context mode creates no vectors or retrieval index. Dry-run builds a local archive containing the declared documents and README without publishing it.

If a declared document is missing, `knowledge build` fails with a declared-path error. Restore the file and rebuild. Lint checks the definition; it does not substitute for reading the packaged content. Rebuild after editing documents so the recorded metadata matches their bytes.

## 5. Make the Knowledge available

After [publishing](/docs/v0.2/workflows/publish), an Agent Package can depend on the pinned Knowledge release and bind it globally or to a Loop phase. The Runner determines whether and how the documents enter context. A binding does not automatically insert every document, and a phase whose Loop policy prohibits Knowledge cannot use it.

See [Composition](/docs/v0.2/concepts/composition), [Vector Knowledge](/docs/v0.2/components/knowledge/vector) and the [APDS Knowledge rules](/standards/agentpm/1.0.0#8-knowledge).
