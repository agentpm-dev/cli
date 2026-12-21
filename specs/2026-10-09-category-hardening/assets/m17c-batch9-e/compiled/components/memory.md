# Memory Blueprints

A **Memory Blueprint** declares the structure and intended lifecycle of durable information: record types, logical spaces, retrieval and governance. It describes memory; it does not contain someone's live records or automatically provision a hosted database.

For the choice between prepared Knowledge and evolving Memory, see [Choose the right Component](/docs/v0.2/concepts/choose-a-component#knowledge-or-memory-blueprint).

## Three ways to organize records

Imagine a research assistant tracking a product launch:

**One project, three kinds of Memory space**

Illustrative records for project launch-alpha. These are examples of runtime content, not records included in the Blueprint.

- Diagram element: Document · status
Key: status + project=launch-alpha. Content: Planning; review next.
- Diagram element: Collection · findings
finding-1: Interviews favor a simpler setup.
finding-2: Pricing needs another review.
- Diagram element: Sequence · activity
0: Kickoff
1: Research completed
2: Draft reviewed
- Each space is partitioned by its complete scope, here project = launch-alpha.
- A document keeps one current record, identified by its space and complete scope; collection records have separate IDs; sequence records also have increasing ordinals.

| Space (model) | Example content | Record behavior |
|---|---|---|
| `status` (document) | Planning; review next. | Key lookup: `status` + `project=launch-alpha`; one current record |
| `findings` (collection) | `finding-1`: Interviews favor a simpler setup. · `finding-2`: Pricing needs another review. | Separately identified records; no implied order |
| `activity` (sequence) | `0`: Kickoff → `1`: Research completed → `2`: Draft reviewed | Separately identified records with increasing ordinals |

All three use `{"project": "launch-alpha"}` as their example scope. A different project has a separate partition. Scope keys come from the Blueprint; actual values come from the consumer. A space with `scope: ["user", "project"]` requires both values, not either one.

All three models use the space and complete scope to identify a partition. Within that partition, a document has one current record, while collection and sequence records are distinguished by `id`. Sequence records also have an `ordinal` that determines their order. Document `key` retrieval can select the current record without its ID; key retrieval for a collection or sequence requires a record ID. These are record-envelope and lookup concepts, not additional properties you need to add to `content`.

## The Blueprint's layers

- **Scopes** name the partition dimensions.
- **Record types** name versioned JSON Schema content contracts, independently of the package version.
- **Spaces** select a model, allowed record types, scope keys, retrieval modes and optional capacity/retention.
- **Lifecycle operations** declare consolidation, transformation or deletion under their own bindings and triggers.
- **Governance annotations** classify fields and constrain persistence or sharing. They do not grant access or provide encryption.

The runtime record envelope includes `id`, `record_type`, `space`, `scope`, `schema_version`, `created_at` and `content`; sequences also require `ordinal`. Timestamps, expiration and provenance have defined meanings. See [Memory contracts](/docs/v0.2/reference/memory-contracts) and the [APDS logical envelope](/standards/agentpm/1.0.0#apds-mem-013).

## Author and build a Blueprint

You need the AgentPM CLI (tested with **0.1.48**) and a text editor. These steps build contracts without a model, account or live store:

```bash
mkdir launch-memory
cd launch-memory
agentpm init --kind memory --name launch-memory --description "Status, research findings and activity for a project."
```

Keep the generated README. Replace `agent.json` with:

```json
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "memory",
  "name": "launch-memory",
  "version": "0.1.0",
  "description": "Status, research findings and activity for a project.",
  "readme": "README.md",
  "memory": {
    "scopes": {
      "project": {
        "description": "The project whose records are retained."
      }
    },
    "record_types": {
      "entry": {
        "version": "1.0.0",
        "schema": "schemas/entry.schema.json",
        "description": "A short project note."
      }
    },
    "spaces": {
      "status": {
        "model": "document",
        "record_types": [
          "entry"
        ],
        "scope": [
          "project"
        ],
        "retrieval": {
          "modes": [
            "key"
          ]
        },
        "description": "The current project status."
      },
      "findings": {
        "model": "collection",
        "record_types": [
          "entry"
        ],
        "scope": [
          "project"
        ],
        "retrieval": {
          "modes": [
            "filter",
            "full_text"
          ]
        },
        "capacity": {
          "max_records": 50
        },
        "description": "Distinct research findings for the project."
      },
      "activity": {
        "model": "sequence",
        "record_types": [
          "entry"
        ],
        "scope": [
          "project"
        ],
        "retrieval": {
          "modes": [
            "chronological"
          ]
        },
        "retention": {
          "ttl": "P30D",
          "on_expire": "delete"
        },
        "constraints": {
          "append_only": true
        },
        "description": "An ordered project activity log."
      }
    }
  }
}
```

Create `schemas/entry.schema.json`:

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "text"
  ],
  "properties": {
    "text": {
      "type": "string",
      "minLength": 1,
      "x-agentpm-data-class": "operational",
      "x-agentpm-sensitivity": "low",
      "x-agentpm-persist": true,
      "x-agentpm-shareable": false
    }
  }
}
```

The same `entry` content schema is reused in all three spaces; the generated envelopes differ by model. Source schemas use Draft 2020-12 with in-document `$ref` values, not remote schema fetching. Here, `text` is declared persistable but not shareable; a `true` annotation elsewhere would not override that restriction.

```bash
agentpm lint --strict
agentpm memory build
agentpm memory inspect . --json
agentpm publish --dry-run
```

Expect **3 contracts** and an inspection status of **`fresh`**. Build writes `memory/build.json`, `memory/contracts/index.json` and one self-contained schema for each space/record-type pairing. For example, `activity.entry.schema.json` requires `ordinal`; the document and collection contracts do not allow it. **These are schemas, not stored records.**

After changing the manifest or source schemas, rebuild. Publish preflight checks the generated hashes and files; a stale or missing contract must be repaired before publishing. An absent source schema fails build rather than generating an empty contract.

## Retrieval, retention and direct access

A document requires `key` retrieval; a sequence requires `chronological`; a collection declares at least one mode. Filtering, full-text and semantic retrieval are distinct capabilities, not interchangeable labels. See [APDS retrieval rules](/standards/agentpm/1.0.0#apds-mem-003).

`capacity.max_records` bounds active records within a space/scope tuple. TTL removes expired records from active retrieval: `delete` removes them, while `archive` permits retained archival storage.

Write TTL as a positive ISO 8601 duration. For example, `P30D` means **30 days** and `PT30M` means **30 minutes**. These are examples, not fixed choices: choose whole weeks, or a combination of positive whole-number days, hours, minutes and seconds. Calendar months/years, fractional durations and zero components are unsupported. Cleanup is not a guarantee of immediate physical erasure.

`append_only` prohibits ordinary direct updates/deletes on a collection or sequence. Explicit retention and authorized lifecycle operations keep their separate authority. Governance annotations must still be honored; declaring a policy does not prove every backend implements it.

## What the reference Harness supports

For an installed, bound and ready Blueprint, the reference Harness uses a local SQLite store by default. It supports all three models, key/filter/chronological/full-text reads, capacity, TTL delete/archive and append-only checks. State lives under `runtime.state_dir` (default `.agentpm-state/memory.sqlite3`), separate from installed package files, and survives session restarts. It is local storage, not a hosted multi-user service.

Semantic reads additionally require `memory.local.semantic` and a compatible embedding provider configured in **`agentpm.harness.json`**, separate from the Blueprint’s `agent.json`. Without one, supported non-semantic modes can remain available; a semantic-only space is unavailable. Failed embeddings are reported, not silently treated as successful semantic retrieval.

Custom process Memory Runtime services can be mapped through `memory.runtimes` and `memory.packages` in `agentpm.harness.json`. Machine/SDK hosts can register a host service instead. The service must advertise and implement compatible models, retrieval and policy capabilities; a missing or incompatible mapped service does not silently fall back to SQLite. See [Harness configuration](/docs/v0.2/run/configure-harness).

Binding exposes eligible spaces, not all records or unrestricted storage access. Actual scope values, Loop direct-read/write policy, contracts and runtime authorization still apply. The Registry's **Spaces & record contracts** and **Lifecycle** sections show the selected release's declarations, never its consumers' private stored records.

Continue to [Memory lifecycle operations](/docs/v0.2/components/memory/lifecycle), [Composition](/docs/v0.2/concepts/composition) and the [APDS Memory chapter](/standards/agentpm/1.0.0#9-memory-blueprints-spaces-and-lifecycle-operations).
