# M10B — D12/D17 implementation decision

Read before implementation: spec §8 and the evidence contract/kind matrix; M10B
checklist; T-HEALTH-01–05 and T-DETAIL-05; approved `chatpgt-updates` handoff
§§3.3/6/7 and both Agent/Tool HTML Health implementation comments.

D12: retain every stable `/security` route and its Health & Security tab. Replace
repeated legacy Security bodies with one shared release-evidence view inside the
existing M10A frame. Keep Overview Evidence bounded. Use the Agent mock's lighter
Definition, Integrity & provenance, Scanning, Artifacts and Metadata sections,
with a kind-specific aside and independently copyable verification guidance.
Use the exact shared scope captions; native disclosures begin collapsed. Existing
production tokens and prose floor govern typography, not tiny mock prose.

D17: one universal evidence renderer with conditional kind-specific additions.
Agent: unevaluated Harness/local readiness and an actionable local preflight.
Python Tool: recorded resolution-metadata consistency and a link to its optional Overview snapshot;
no dependency vulnerability or installed-byte verification claim. Tool targets are
shown in the common artifact inventory. Node Tools, Tools without a recorded
resolution check, Skills, Knowledge, Memory Blueprints, Profiles, Loops and
Templates get verification guidance alone in the aside. Their APDS scopes remain
in Definition and their authored inventories remain in Overview. No panel is
required merely to fill the second column. This is the owner's explicit final
sidebar refinement to the initial per-kind design mapping.

Use selected exact definition identity first, then authorized no-store Health and
Security readers; do not interpret a different kind/version response. Health is
primary for checks and artifact rows; Security preserves signer/key/statement,
attestation and license drill-down. Security's raw apds_validation never supplies
claims. No new schema, storage, verifier, scans, runtime checks or SDK/CLI changes.

The M8A safe APDS projection drops private free-text diagnostics. Extend that
shared projection additively with finding rule identifiers and counts, never raw
messages/paths/filenames that may reveal inaccessible dependencies or host paths.
Link named findings to the immutable APDS rule; explicitly explain withheld detail.
Preserve every finding count, including unrecognized legacy shapes, and make a
known violation outrank incomplete context. Keep Health/Security projections equal.

Every verified label/accessibility name retains named check and Registry observer;
missing/expired trust cannot supply verification. Retrieval time is distinct from
evaluation/verification/scanner time. Local commands are instructions, never an
observed local result. Per-target artifact rows retain independent scan states;
release scan success requires full expected coverage and no known target failures.
Public/private failures retain generic unavailable states without leaking partial
evidence. No all-green score, new badges near identity or duplicated global shell.

M10A already delivered Python resolution serialization/panel; reuse and verify it.
Full-kind routes, scope/status/privacy/observer mutations, exact version switching,
copy behavior, keyboard/narrow layouts and browser captures are required. Independent
review, owner visual acceptance and hosted CI are separate gates. The user has since confirmed visual acceptance and Claude review passed with no findings; the user subsequently confirmed all hosted CI passed. M10B is complete.

## Owner mid-flight clarifications

Health's kind-specific side panels must not become a second Overview or repeat
the common APDS results. The owner explicitly preferred verification guidance
alone over marginal Health content. Remove Skill resource/dependency panels,
Knowledge mode/retrieval panels, Memory contract-index panels, Profile instruction
panels, Loop workflow panels and Template scaffold/stack panels. Remove Tool
runtime/target duplication and absent provisioning rows; actual target records
remain under Artifacts. Retain only the actionable Agent preflight boundary and
an applicable recorded Python-resolution check. Tests assert the entire sidebar
heading list for declarative kinds and Tools without an applicable check.

Match the approved Agent introduction: every row names its check and observer;
no overall score; Registry-reported is distinct from independent verification;
results apply to the selected version, not the package identity. Use readable
emphasis and the mock's compact monospaced Retrieved line; observation/check times
remain in their evidence details. Older timestamps with no offset stay explicitly
qualified rather than acquiring UTC or blanking the entire Health feed.

## Global capability audit — owner clarification

Do not equate a wire placeholder with an implemented product check. Deprecation
and vulnerability/SBOM checks have no producer anywhere in the current pipeline;
omit those UI rows globally. Retain the existing API shape for compatibility.
Explain malware/withdrawal boundaries briefly without suggesting future results.
Also replace permanently unevaluated execution/behavior rows on declarative-kind
panels with explanatory limits. Agent/Tool local preflight/provisioning are real
CLI features, but Registry observations cannot establish their local outcome.

Show actual recorded timestamp/context fields only. Observation time exists for
Registry evidence snapshots. APDS/scan evaluation time, cryptographic verification
time and authenticated trust expiry each have real producers; an ordinary
artifact-inventory digest must not show empty verification/evaluation/expiry
fields. Keep supported evidence unknown where a release genuinely lacks it.

A read-only owner-linked local Tool inspection found an older otherwise well-formed
APDS report missing publication_policy. Preserve unknown status but distinguish
validation_policy_unrecorded from other inconsistent reports, explain the reason
in human language, and make no DB repair, backfill or revalidation. The local
Health/Security routes are `/tools/...`, separate from `/v1/tools/install`.

Owner follow-up: the Python Health check links to the exact selected-version
Overview resolved-environment disclosure. It does not repeat distribution counts,
pins or hashes in the sidebar. The shared package-frame hash handling opens and
focuses that disclosure; it remains collapsed on ordinary Overview loads.

Owner applicability follow-up: Tool target support is confined to Tool metadata.
Other kinds omit that row rather than exposing a meaningless Not applicable
check. Metadata disclosures omit empty JSON objects. Real per-artifact target
inventory remains available for every kind.

Current dependency inspection is also conditional: only Agent/Skill/Template with
nonempty resolved dependency metadata or an incomplete inspection. An empty
lookup is not a useful advisory Health signal for Knowledge or other declarative
kinds. Do not hide blocked/private inspection for kinds that do have dependencies.
Python distribution pins are distinct from AgentPM package dependencies.

Owner-approved artifact naming: original-format records display Single archive
for non-Python Tools and every other kind. Python Tools using the original format
display Legacy archive, since Python publication now supports the new artifact
workflow. Actual new-format target names remain unchanged. API target `legacy`,
digests/scans, and APDS origin semantics are not changed by display terminology.

Final owner polish: row groups own only the dividers between their entries;
there is no closing border below the last artifact/evidence row. The following
open section owns its single top separator. Boxed panels already supply their
boundary, so Scanning/Verify guidance do not add another line immediately after
one. This supersedes the earlier one-off scan-row padding workaround. The owner
also reversed the initial multi-phrase intro emphasis: only the selected version
is semibold; all other introductory copy has normal weight.

The owner confirmed final visual acceptance after the divider and introduction
refinements. The user subsequently confirmed Claude review passed with no findings. The user subsequently confirmed all hosted CI passed, completing M10B. No release/deployment is implied.
