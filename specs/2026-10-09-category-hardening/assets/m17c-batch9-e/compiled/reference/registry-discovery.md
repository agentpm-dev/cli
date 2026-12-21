# Registry discovery

Use [Explore](/explore) to find **Agent Packages**, reusable **Components** and **Templates**, or search within a publisher's namespace. This reference describes the Registry's supported filters, ordering, result metadata and pagination. For choosing and installing a package, use [Discover packages](/docs/v0.2/workflows/discover-packages).

## Search requests

The public API origin is `https://api.agentpackagemanager.com`.

```http title="Search the accessible catalog"
GET /search?type=tools&q=json-transform&sort=Relevance&limit=2
```

```bash title="Find a deterministic Tool"
curl -fsS 'https://api.agentpackagemanager.com/search?type=tools&q=json-transform&sort=Relevance&limit=2'
```

Public results permit anonymous access. Authenticated results can include namespaces/packages visible to that reader; authentication does not grant access to every private namespace. Omitted or invalid credentials never make private data public.

| Parameter | Accepted values / default                                                                                                                      |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `q`       | Trimmed search text; empty for browsing.                                                                                                       |
| `type`    | `all` (default), `agents`, `tools`, `skills`, `knowledge`, `memory`, `profiles`, `loops`, `templates`, `namespaces`. Invalid type returns 400. |
| `sort`    | Exact labels `Relevance` (API default), `Trending`, `Most downloaded`, `Newest`. Unknown values fall back to Relevance.                        |
| `limit`   | Default 20, clamped to 1–50. Non-integers use the default.                                                                                     |
| `cursor`  | Opaque continuation supplied by the preceding response; omit for page one.                                                                     |

### Filters

List-valued filters accept repeated query parameters or comma-separated values; duplicates are removed. Unknown enumerated values are ignored. An unselected facet adds no restriction.

| Parameter          | Values                                                                                                   | Applies to                                                                                   |
| ------------------ | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `kind`             | Plural kind names from `type`, excluding `all`                                                           | Selected result kinds, including namespaces.                                                 |
| `license`          | SPDX identifiers, such as `MIT`                                                                          | Package results. Multiple licenses are OR.                                                   |
| `signed`           | `1`, `true` or `yes` (case-insensitive)                                                                  | Package results with a recorded author signature; not an independent signature verification. |
| `updated`          | `30`, `90`, `365` days                                                                                   | Package publication recency; multiple values use the widest window.                          |
| `runtime`          | `python`, `node`                                                                                         | **Tool** only.                                                                               |
| `includes`         | `tools`, `skills`, `knowledge`, `memory`, `profiles`, `loop`, `mcp`                                      | **Agent Package** only; **all** selected component/capability types must be included.        |
| `stack`            | `python`, `node`, `shell`, `mcp`, `workspace`                                                            | **Template** only.                                                                           |
| `surface`          | `python-sdk`, `node-sdk`, `agentpm-run`, `agentpm-harness`, `agentpm-serve-mcp`, `multi-agent-workspace` | **Template** only.                                                                           |
| `skill_runtime`    | `agentpm-run`, `shell`, `python-sdk`, `node-sdk`, `markdown`                                             | **Skill** only.                                                                              |
| `knowledge_mode`   | `context`, `vector`                                                                                      | **Knowledge** only.                                                                          |
| `memory_retrieval` | `key`, `filter`, `chronological`, `full_text`, `semantic`                                                | **Memory Blueprint** only.                                                                   |

Selections within a facet are OR, except Agent includes, which is AND. Different active facets combine with AND, each within its applicable kind. A Python Tool-runtime filter does not remove Skills, Agent Packages or namespaces; Template facets do not remove namespace matches. Package-wide license/signature/recency filters do not test namespace records as if they were packages.

Explore may retain inactive selections in the URL so returning to that kind restores them. The applied-filter pills show only filters relevant to the current result selection.

## Sorts and ranking

The following describes current behavior, not a permanent ranking formula or a quality/safety guarantee:

| Sort            | Package ordering                                                                                                                                           | Namespace behavior                                                                       |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Relevance       | Identity matches outrank description, selected semantic metadata and direct dependency identities; recent installs and publication time break equal ranks. | Namespace handle/description relevance participates in the mixed list.                   |
| Trending        | Recent seven-day installs, then stars, all-time installs and publication time; stable ID breaks remaining ties.                                            | Mixed Trending results contain packages; namespace-only requests normalize to Relevance. |
| Most downloaded | All-time install count, then stable ID.                                                                                                                    | Mixed results contain packages; namespace-only requests normalize to Relevance.          |
| Newest          | Latest indexed publication time, then stable ID.                                                                                                           | Namespace creation time; mixed results merge the corresponding streams.                  |

The service uses full-text search and a relaxed similarity fallback for sparse text results. It does not force Agent Packages above other kinds. A package's dependencies can help recall without outranking a stronger identity match. The search index is a discovery snapshot, not a substitute for an exact selected-version detail/Health read.

## Result shape and pagination

```json title="Search response structure (illustrative empty result)"
{
  "total": 0,
  "current_page": 1,
  "results": [],
  "next_cursor": null,
  "prev_cursor": null
}
```

This illustrates the envelope, not the captured response to the command above. Cursor fields can be omitted when unavailable; do not require an explicit null. Results are tagged unions, with `itemType` identifying their corresponding payload key, such as `tool`, `agent`, `template` or `namespace`.

A package result includes `tool_id` (the Registry package UUID, shared by all kinds) and `namespace_id`, qualified slug/name, kind, selected indexed `latest_version`, manifest/runtime/description, publication time, declared license/signature presence and install/star counts. A namespace result includes its ID, handle, description, visibility, creation time and package count. `rank` is ranking metadata, not a universal cross-sort score. Optional `totals_by_type` provides result counts by type.

Send `next_cursor` or `prev_cursor` back with the **same query, filters, type, sort and limit**, under the same reader identity. Changing any of those resets pagination. Cursors carry seek/history; they do not freeze the entire catalog or grant authorization. Concurrent publication, withdrawal or access changes can affect later reads.

Malformed/unusable cursor input restarts from the initial state rather than being a supported cursor-editing interface. Treat cursor strings as opaque; do not construct or modify them.

## Namespace-scoped catalogs and pins

```http title="Search within an accessible namespace"
GET /namespaces/{namespace_id}/search?type=all&sort=Newest
```

The namespace route imposes its own UUID constraint; it uses the same package facets/service. Its API default is Relevance with a query and Newest without one. Missing/inaccessible namespaces return 404. Namespace results themselves are not included in a namespace's package list. The website's Agent Packages/Components/Templates shortcuts choose their appropriate kind selection and default browse behavior.

```http title="Read a publisher's ordered pins"
GET /namespaces/{namespace_id}/pins
```

A namespace can save up to six publisher-selected package identities as ordered pins, separate from search ranking. They show the latest published, non-yanked version selected by publication time; they are not exact-version installation pins. Packages outside the namespace and unavailable releases must not appear. Authorized namespace managers can replace the ordered selection; this does not change a package release or alter its ranking score.

Featured and first-run selections on the homepage are separate curated settings, not namespace pins or automatic Trending results.

## Visibility and failures

Search and namespace reads filter visibility for the current reader. A lockfile, old result or copied private link does not confer access. Withdrawn versions are not offered as ordinary installable discovery results; immutable historical details can remain inspectable where authorized.

| HTTP status | Meaning                                           |
| ----------- | ------------------------------------------------- |
| `200`       | Result page, including a valid empty page.        |
| `400`       | Invalid global `type` selection.                  |
| `401`       | Supplied authentication is invalid.               |
| `404`       | Namespace-scoped root is missing or inaccessible. |
| `429`       | Search request budget reached; retry later.       |

Use [Package Health API](package-health-api) for exact selected-release evidence and [Install](/docs/v0.2/reference/cli/install) for version resolution, locks and independent consumer checks. Search summaries do not establish execution readiness.
