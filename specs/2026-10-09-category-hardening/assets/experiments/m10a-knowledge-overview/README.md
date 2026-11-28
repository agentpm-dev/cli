# Knowledge Overview — semantic design experiment

**2026-11-28: direction accepted by the owner; production adoption implemented.**
The first reviewed snapshots below remain historical. Production adoption and final
checks are recorded in [Knowledge verification](../../../m10a-knowledge-verification.md).
Copy controls in these snapshots now use the accepted icon/checkmark convention.
This is an alternative to the first M10A Knowledge candidate, not an approved mock
or a production implementation. Tool/Skill remain accepted; no other kind proceeds.

## Open the experiment

- [Context](context.html) — document list and meaningful direct-context usage.
- [Vector](vector.html) — declared sources → chunks → embeddings → indexes shape,
  content summary, embedding model/metric/normalization and meaningful retrieval defaults.
- [Twenty documents](dense.html) — compact list, progressively disclosed after six.

The HTML files are exported from actual shared components/styles with synthetic
fixtures. They contain inline CSS and native disclosures; sibling links select variants.
The surrounding identity, Get Started, At a Glance, navigation, Evidence and Source
reuse the current Knowledge implementation. Exported files are static visual artifacts;
use the running preview for full shared-shell React behavior. Source links reflect
production route shapes for a fixture package, not real published resources.

Running preview:
http://127.0.0.1:3033/knowledge/66666666-6666-4666-8666-666666666666/v1.0.0/overview?context#knowledge-overview
Replace `context` with `vector` or `dense`. The top experiment bar switches variants.
To reproduce, copy `preview` to `/private/tmp/m10a-knowledge-semantic-preview`, then
from agentpm-web run `node /private/tmp/m10a-knowledge-semantic-preview/server.mjs`.
Browser command: `node /private/tmp/m10a-knowledge-semantic-preview/browser.mjs <output-directory> http://127.0.0.1:3033`.

## Design decisions

The owner agreed with ChatGPT’s critique that the first Knowledge candidate gave
similar importance to all metadata and too much space to undeclared optional values.
This experiment revises Overview only, within D17’s density/adaptation permission;
references remain the design handoff §3.2–3.3 and the Tool HTML inspection notes.

- Context centers documents and a brief Usage explanation. Optional defaults are
  shown only if declared; false and zero remain meaningful values.
- Vector uses a compact four-stage structure without four metric tiles. Aggregate
  counts remain in At a Glance, with a natural content summary rather than another
  count table. Model, provider, metric, normalization, index type and meaningful
  retrieval preferences are immediately readable. The shape is a declared organization,
  not proof of a successful build, working service or runtime availability.
- Technical details & build metadata is collapsed by default. It preserves the first
  candidate’s complete content/retrieval/provenance inspection and all raw Source data.
  Hashes shorten visually and Copy keeps the full value. Missing optional rows stay
  inside this secondary inspection rather than dominating the primary Overview.
- Missing provenance may be a short statement, not a large empty section. The experiment
  samples include provenance; actual absent values remain inspectable in technical details.
- The existing Evidence component remains separate from author/build metadata.

## Content browsing boundary

The current API has dedicated README, Skill manual and Memory contract surfaces,
but no general Knowledge file reader. This prototype demonstrates document exploration
with explicitly labelled sample text. Vector file disclosures show authored paths
and purpose; they do not pretend to fetch source/chunk records. No archive is downloaded,
no provider/query/Tool/SDK/model is executed, and no new API behavior is introduced.

**Follow-up to scope before production content browsing:** an authorized, selected-version
reader for declared Knowledge files; private visibility and unpublished denial; bounded
archive/file sizes and safe paths/link handling; safe text/JSONL rendering; explicit binary,
truncated and unavailable states. Preserve sources/chunks/provenance relationships without
inventing a vector-search playground. This is a capability gap, not a working feature
established by the document preview. Keep it distinct from the presentational revision.

## Verification and limitations

[captures/report.json](captures/report.json): Context, Vector and twenty-document
variants at 1440/768/390/320 pass (12 combinations). Checks include no body overflow,
collapsed-by-default metadata, omitted primary undeclared rows, keyboard document
inspection, all twenty long paths, retained provenance and full hash copying. Actual
screenshots are beside the report. Samples are synthetic; these are not Registry/auth,
retrieval execution or conformance tests. No production source changed, so a new full
web suite/build was not run for this experiment. Prior candidate verification remains
in m10a-knowledge-verification.md. Production adoption has its own updated tests and evidence in the Knowledge verification
record. Final Knowledge visual acceptance and the rest of M10A remain open.
