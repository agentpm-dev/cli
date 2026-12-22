# Memory contracts

A **Memory Blueprint** defines record content, logical spaces and policies. Follow one fictional reading app from its Blueprint definition to a generated contract, then a record storing a reader's preferred color.

This example uses a `preferences` document space with one current record per user. The author names the scope `user`; the consuming application later supplies `reader-42` and the preference `blue`. Those live values are not part of the published Blueprint.

The [APDS Memory rules](/standards/agentpm/1.0.0#9-memory-blueprints-spaces-and-lifecycle-operations) define portable semantics. A compatible backend may store records differently while preserving the logical contract. The generated files below are AgentPM's validation format; building them does not create a database. See [Memory Blueprints](/docs/v0.2/components/memory) for the broader authoring guide.

## 1. Define the Blueprint

Start with these two authored files in a `user-preferences` directory. The next section supplies the schema file's contents.

```text title="Authored source files" wrap=false
user-preferences/
  agent.json
  schemas/
    user-preference.schema.json
```

Save this complete definition as `agent.json`:

```json title="agent.json: user-preferences Blueprint"
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "memory",
  "name": "user-preferences",
  "version": "0.1.0",
  "description": "Remember a reader's preferred color.",
  "memory": {
    "scopes": {
      "user": {
        "description": "The reader whose preferences are retained."
      }
    },
    "record_types": {
      "user_preference": {
        "version": "1.0.0",
        "description": "A reader preference.",
        "schema": "schemas/user-preference.schema.json"
      }
    },
    "spaces": {
      "preferences": {
        "description": "The current preferences for one reader.",
        "model": "document",
        "record_types": [
          "user_preference"
        ],
        "scope": [
          "user"
        ],
        "retrieval": {
          "modes": [
            "key"
          ]
        }
      }
    }
  }
}
```

### Blueprint and runtime data

The declarations in `agent.json` connect the space to its content schema:

| Field in `agent.json`                 | This example                                                                     | Meaning                                                                                |
| ------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `memory.scopes.user`                  | Names the user partition                                                         | The author declares the key; the application supplies its value.                       |
| `memory.record_types.user_preference` | Version `1.0.0`, schema `schemas/user-preference.schema.json`                    | Identifies the content contract and the file to read.                                  |
| `memory.spaces.preferences`           | `document`, record type `user_preference`, scope `["user"]`, retrieval `["key"]` | One current preferences record for each user.                                          |
| `memory.operations`                   | Omitted                                                                          | Optional lifecycle transformations/deletion have their own bindings and authorization. |

The Blueprint package is version `0.1.0`, while this record type is version `1.0.0`. These versions have different roles; neither is the APDS version. A space can permit multiple record types, with a generated contract for each allowed pairing.

## 2. Add the content schema

### Source content schemas

The manifest points to `schemas/user-preference.schema.json`. This file describes the **content value**, such as `{"favorite_color": "blue"}`, rather than the full stored record.

```json title="schemas/user-preference.schema.json"
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "favorite_color": {
      "type": "string",
      "x-agentpm-data-class": "personal",
      "x-agentpm-sensitivity": "low",
      "x-agentpm-persist": true,
      "x-agentpm-shareable": false
    }
  },
  "required": ["favorite_color"],
  "additionalProperties": false
}
```

The schema requires a string `favorite_color` and rejects unknown content properties. A record's ID, scope and timestamps are outside this content object; the build combines those envelope fields with this schema.

Source files must be valid Draft 2020-12 JSON Schemas at the Blueprint's declared paths. Paths stay inside the artifact, including resolved links. Source `$ref` values must be in-document `#...` references; remote/file fetching is not supported by this contract.

A source schema cannot directly require a property that it marks non-persistable: removing that value for durable storage would violate the same schema. In-document references and nested requirements still need validation; annotations do not bypass JSON Schema constraints.

### Governance annotations

| Keyword                 | Accepted values                                                                                            | Meaning                                                                                                      |
| ----------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `x-agentpm-data-class`  | `public`, `internal`, `personal`, `authentication`, `financial`, `health`, `legal`, `operational`, `other` | Classification, not an access grant.                                                                         |
| `x-agentpm-sensitivity` | `low`, `moderate`, `high`, `critical`                                                                      | Severity label, not an encryption policy.                                                                    |
| `x-agentpm-persist`     | Boolean                                                                                                    | `false` prohibits durable persistence of that value by a supporting consumer.                                |
| `x-agentpm-shareable`   | Boolean                                                                                                    | `false` prohibits disclosure across Agent, user, tenant, organization, export or synchronization boundaries. |

Unknown `x-agentpm-*` names and invalid value types are rejected. `true` does not override other restrictions. A consumer unable to honor a restriction must report its capability limit. These declarations are not a privacy/compliance certification.

In this example, the preferred color is classified as personal data with low sensitivity. It may be persisted, but a supporting consumer must not share it across the boundaries covered by `x-agentpm-shareable: false`.

## 3. Build the contracts

From the directory containing the two authored files, run:

```bash title="Validate, build and inspect the Blueprint"
agentpm lint --strict
agentpm memory build
agentpm memory inspect . --json
```

The commands were checked with CLI 0.1.48. Build reads `agent.json` and the declared source schema, then creates these files:

```text title="Generated files" wrap=false
memory/
  build.json
  contracts/
    index.json
    preferences.user_preference.schema.json
```

It creates contracts, not a `reader-42` record or a backing store. Inspection compares the generated files with the current sources and reports freshness.

### Generated files and format versions

| Generated file                                             | Format / contents                                                                                                    |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `memory/contracts/index.json`                              | `type: "agentpm-memory-contract-index"`, `format_version: 1`; lists the generated space/type contracts.              |
| `memory/contracts/preferences.user_preference.schema.json` | Draft 2020-12 schema combining the `preferences` record envelope with the authored content schema.                   |
| `memory/build.json`                                        | `type: "agentpm-memory-contracts"`, `format_version: 1`; records source/output hashes, count and generator metadata. |

The generated index connects the declared source schema to the resolved record contract:

```json title="memory/contracts/index.json"
{
  "contracts": [
    {
      "model": "document",
      "path": "memory/contracts/preferences.user_preference.schema.json",
      "record_type": "user_preference",
      "schema_version": "1.0.0",
      "sha256": "sha256:36c53f3c2410a604d4c06117b6a6cf9af6b6e577061d1145a2bc192102399a25",
      "source_schema": "schemas/user-preference.schema.json",
      "space": "preferences"
    }
  ],
  "format_version": 1,
  "type": "agentpm-memory-contract-index"
}
```

Each index entry has `space`, `record_type`, `schema_version`, `model`, `source_schema`, generated `path` and exact-byte `sha256`. For other pairings the contract filename is `memory/contracts/<space>.<record_type>.schema.json`.

The generated contract fixes the allowed space, record type, scope keys and record-type version. Here are selected fields from `memory/contracts/preferences.user_preference.schema.json`; its full file also defines the ID, timestamps, provenance and content constraints:

```json title="memory/contracts/preferences.user_preference.schema.json (selected fields)"
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "agentpm://memory/user-preferences/0.1.0/preferences/user_preference/1.0.0",
  "type": "object",
  "properties": {
    "record_type": {
      "const": "user_preference"
    },
    "space": {
      "const": "preferences"
    },
    "schema_version": {
      "const": "1.0.0"
    },
    "scope": {
      "additionalProperties": false,
      "properties": {
        "user": {
          "minLength": 1,
          "type": "string"
        }
      },
      "required": [
        "user"
      ],
      "type": "object"
    }
  }
}
```

Its `agentpm://memory/...` `$id` identifies the contract; it is not an HTTP endpoint. The complete generated schema requires the envelope and content, rejects unknown envelope properties, and permits `ordinal` only for a sequence.

Build metadata identifies the inputs used to produce those files. This excerpt from `memory/build.json` shows the format, source schema and contract count:

```json title="memory/build.json (selected fields)"
{
  "type": "agentpm-memory-contracts",
  "format_version": 1,
  "source_schemas": [
    {
      "path": "schemas/user-preference.schema.json",
      "sha256": "sha256:3b29d8e40b4a2d09c9f573bb9722c8e80772ffe0ff4db08eb505261309dba908"
    }
  ],
  "contract_count": 1
}
```

The remaining metadata fields let inspection compare source and generated content:

| Fields in `memory/build.json`                              | Meaning                                                            |
| ---------------------------------------------------------- | ------------------------------------------------------------------ |
| `built_at`, `agentpm_version`, `manifest_path`             | Generator timestamp/version and source manifest path.              |
| `source_manifest_hash`                                     | Recorded Blueprint source identity.                                |
| `source_schemas`, `source_schemas_hash`                    | Individual source schema paths/hashes and their combined identity. |
| `source_contract_inputs_hash`                              | Identity of the inputs used to derive the contracts.               |
| `contracts_index_hash`, `contracts_hash`, `contract_count` | Generated index/contracts identity and count.                      |

Use the builder to compute these fields. A timestamp alone does not establish that a contract matches its source; editing the Blueprint or a content schema requires rebuilding and inspecting again.

## 4. Follow a stored record

An application using this Blueprint can now store the fictional reader's preferred color. The following is illustrative runtime data, not a file generated by `memory build` or content published inside the Blueprint:

```json title="A document record matching the generated contract"
{
  "id": "preference-1",
  "record_type": "user_preference",
  "space": "preferences",
  "scope": {
    "user": "reader-42"
  },
  "schema_version": "1.0.0",
  "created_at": "2026-12-20T12:00:00Z",
  "content": {
    "favorite_color": "blue"
  }
}
```

The `content` matches `schemas/user-preference.schema.json`. The rest matches the envelope in `memory/contracts/preferences.user_preference.schema.json`: the fixed space/type/version, the required `user` scope and the record identity/timestamp.

The scope value `reader-42` comes from the consumer, not the Blueprint. Another user has a separate document. `schema_version: "1.0.0"` comes from the record type, not the package's `0.1.0` version.

### Logical record envelope

| Field                      | Required / type     | Constraint                                                                                                      |
| -------------------------- | ------------------- | --------------------------------------------------------------------------------------------------------------- |
| `id`                       | Required string     | Nonempty record identity.                                                                                       |
| `record_type`              | Required string     | A type allowed by the declared space.                                                                           |
| `space`                    | Required string     | Declared space key.                                                                                             |
| `scope`                    | Required object     | Exactly that space's declared keys, with nonempty string values. No missing or extra keys.                      |
| `schema_version`           | Required string     | The selected **record type's** version.                                                                         |
| `created_at`               | Required timestamp  | RFC 3339 creation time.                                                                                         |
| `content`                  | Required JSON       | Must satisfy the selected source content schema.                                                                |
| `ordinal`                  | Sequence only       | Required nonnegative integer; absent on document/collection records. Increasing within a space/scope partition. |
| `updated_at`, `expires_at` | Optional timestamps | RFC 3339 update/expiration times.                                                                               |
| `provenance`               | Optional object     | Unique nonempty `source_record_ids`; optional `operation` must identify a declared Blueprint operation.         |

Blueprint package/version identity comes from the containing composition or store binding; it need not be repeated in every envelope. Source IDs can remain in provenance after their source records have been deleted.

### Space identity and retrieval

| Model        | Partition                   | Records / key lookup                                                                                             |
| ------------ | --------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `document`   | Space plus all scope values | One current record. Key lookup can select it without a record ID. Must declare `key`.                            |
| `collection` | Space plus all scope values | Unordered records distinguished by `id`; key lookup requires an ID. At least one retrieval mode.                 |
| `sequence`   | Space plus all scope values | Records distinguished by `id` and ordered by `ordinal`. Must declare `chronological`; key lookup requires an ID. |

`filter`, `full_text` and `semantic` remain distinct capabilities. Declaring a mode does not configure a query backend or embedding model. The reference Harness's semantic configuration is in [Harness configuration](harness-config); see [custom providers](/docs/v0.2/run/providers) for external stores.

For this document, key lookup identifies the current record by `preferences` plus `user=reader-42`; the record still has an `id`. Live records and operation state belong to the consumer's store, not the published package.

## 5. Check additional policies and failures

The example stops at one document contract. Blueprints with capacity, retention or lifecycle operations have the additional rules below; use [Lifecycle operations](/docs/v0.2/components/memory/lifecycle) for a complete operation example.

### Lifecycle contract checks

Operations reference declared space/type pairings. `consolidate` reads one or more sources; `transform` reads exactly one; `delete` targets spaces. Valid output must be established before success-dependent source handling. `retain_until_expiration` requires source retention metadata; `delete_after_success` does not authorize deleting sources after failure.

Transform `output_mode` defaults to `create`. `replace_input` must target the same space/type as its single input and use `source_handling: "retain"`. Explicit operation authority is separate from ordinary direct writes, including on append-only spaces. A provider must support atomic lifecycle commit where required; supporting separate writes does not establish atomic-batch support.

Count/capacity triggers fire on an eligible edge, rearm only after observing a below-threshold count, and do not repeat successful work merely because the count stays high. An interval starts with relevant scoped state and advances from successful completion. Binding/eligibility alone does not guarantee scheduling or success. See [Lifecycle operations](/docs/v0.2/components/memory/lifecycle#triggers-mean-eligible-not-scheduled) and [Memory runtime messages](harness-protocols#memory-runtime).

### Capacity, retention and append-only

`capacity.max_records` is a positive active-record bound per complete partition. `retention` requires positive elapsed `ttl` and `on_expire` (`delete` or `archive`). Supported durations use integer weeks, or integer days/hours/minutes/seconds, such as `P1W`, `P7D` and `PT30M`; calendar months/years, fractional and zero components are not supported. Archive removes active retrieval eligibility; it does not promise physical erasure.

`constraints.append_only: true` is valid on collections/sequences, not documents. It prohibits ordinary direct update/delete. Declared retention and separately authorized lifecycle operations retain their own authority.

### Validation failures

| Failure                                             | Rejected contract                                                 |
| --------------------------------------------------- | ----------------------------------------------------------------- |
| Unknown scope/type/space                            | Reference does not match a declared Blueprint pairing.            |
| Missing or extra record scope                       | Record does not identify the exact required partition.            |
| Missing sequence ordinal / ordinal on another model | Envelope disagrees with the space model.                          |
| Content schema or version mismatch                  | Record content/type version does not match the selected contract. |
| Missing/unsafe schema or external `$ref`            | Packaged source cannot be inspected under the supported boundary. |
| Invalid governance / required non-persistable field | Content cannot satisfy the declared durable policy.               |
| Stale generated contracts                           | Rebuild from the current Blueprint and source schemas.            |

See [Memory CLI](cli/memory) for build/inspection commands and [APDS packaged validation](cli/lint) for validation with complete supplied content.
