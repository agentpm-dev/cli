# Working candidate: optional exact bindings

Unpublished M2A contract slice. All unchanged rules derive from [APDS 1.0.0 semantics](../1.0.0/semantics.md); the amendments below apply only to artifacts explicitly declaring this candidate. This does not freeze the remaining APDS 1.1 contract or prescribe a Runner architecture.

## Package selectors — APDS-BIND-001 / APDS-BIND-005

A package binding MAY use a versionless identity (`@namespace/name`) or append an exact SemVer (`@namespace/name@2.0.0`). Exact selection is optional. A versionless binding remains valid when the declaring Agent's matching selected dependency collection identifies one target. Bindings do not accept dependency ranges or partial versions. Pre-release/build identifiers follow SemVer syntax; the exact selected version, including build metadata, MUST match.

Skill, Knowledge, Profile and Memory bindings MUST match dependencies declared by that Agent in the matching top-level collection. A Tool binding MUST select a direct Tool dependency, or, for an exact selector, a Tool dependency supplied by a Skill bound globally or in that same phase. An inherited exact selector does not require a duplicate Agent Tool declaration. An unbound Skill or another phase cannot provide that membership; global selection requires a globally bound Skill. Authored MCP Tool export membership remains restricted to direct Agent Tool declarations. Memory uses this selector in `package`; authored MCP Tool surfaces use it in their `tools` collection. A selector does not introduce, resolve or install a dependency. Standalone validation establishes direct membership and rejects inconsistent selectors. An exact inherited selector whose membership depends on inspecting a bound Skill MUST remain incomplete without selected-graph evidence. Resolved validation must prove its exact selected dependency edge, kind, version and scope; selected-version agreement and uniqueness cannot be inferred from an installed-name search. Missing context remains unevaluated, not conformant evidence.

A resolved binding MUST identify exactly one eligible selected artifact of the intended kind. If no target matches or more than one target remains, validation MUST fail with the offending binding and relevant candidates. A consumer MUST NOT ignore an explicit version, choose first/latest, or use unrelated installed artifacts. If name/version cannot distinguish sources, a consumer MUST report the ambiguity or unsupported source selection; this candidate defines no additional source-selection syntax.

## Repeated dependency names — APDS-GRAPH-003

A dependency collection MAY declare the same namespace/name more than once only when every occurrence requests a distinct exact SemVer. Equivalent string/object requests for the same version remain duplicates. A repeated identity combined with a versionless, partial or overlapping request is invalid. Repeated requests for distinct versions preserve separate selected nodes and owning edges. A versionless binding over those multiple direct selections is ambiguous and MUST fail; explicit bindings can choose either or both.

Dependency constraints still belong to the declaring artifact. An Agent exact binding into a uniquely selected compatible dependency may constrain the target further; it MUST NOT change the selected version or cause re-resolution. For example, a dependency request `@namespace/name@2.0` selected at `2.0.3` may be bound explicitly as `@namespace/name@2.0.3`; a binding at `2.0.4` does not match that graph.

## Scope, inheritance and execution

APDS-BIND-003/004 and APDS-SKILL-002 remain in force. Global and active-phase bindings combine additively. A bound Skill contributes its own selected Tool dependency edges in that Skill's scope without duplicate Agent Tool declarations. A direct binding to one version cannot remove another globally bound or inherited version. Deduplication applies only to the same exact artifact; identical display names are insufficient.

The reference Runner also checks effective-phase version collisions after combining direct, global, phase and Skill-inherited candidates. Two versions of one Tool in a phase require explicit applicable Tool bindings for every version intentionally exposed together. Owning edges, dependency versions, a pinned Skill and generated callable names do not count as this explicit selection. Otherwise the Runner MUST reject ambiguity before model or Tool execution, naming the phase and competing identities. A single explicit pin does not remove another still-applicable version. This is a Runner selection policy, not a change to immutable APDS 1.0 conformance: valid 1.0 definitions can be refused for an ambiguous runtime selection.

Loop access, consumer authorization and actual runtime readiness still restrict eligibility. Bindings do not authorize execution. Another phase or Agent's graph does not provide a fallback target. The selected identity MUST survive capability mapping, invocation and execution evidence; human-readable names or model-facing aliases cannot replace its authority.

## Version ownership and compatibility

Each authored artifact retains its own APDS contract. APDS 1.0 artifacts retain versionless binding syntax and duplicate-name restrictions. New optional selectors require the candidate on the artifact owning that binding; they do not require every referenced Tool or Skill to declare 1.1. Supporting consumers MUST preserve valid unambiguous versionless bindings. Consumers without candidate support MUST reject the unsupported standard rather than apply 1.0 semantics or discard selector information.

M6A/B must consolidate these decisions, shared positive/negative fixtures and independent validator results. Formal freeze, wider consumer compatibility and reader-first release gates remain open under Stage 3 D18.
