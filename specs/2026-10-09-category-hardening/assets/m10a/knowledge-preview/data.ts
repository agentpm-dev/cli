import {
  knowledgeFixture,
  knowledgeHealthFixture,
} from "@/test-fixtures/m10a/knowledge";
export function getKnowledge() {
  const knowledge = knowledgeFixture(
    location.search.includes("vector") ? "vector" : "context",
  );
  if (location.pathname.includes("/v2.0.0/")) {
    knowledge.version = "2.0.0";
    knowledge.manifest.version = "2.0.0";
  }
  if (location.search.includes("legacy")) delete knowledge.manifest.standard;
  if (location.search.includes("unsupported"))
    knowledge.manifest.standard = { id: "agentpm", version: "9.0.0" };
  if (location.search.includes("empty"))
    knowledge.manifest.knowledge = { mode: "context", documents: [] };
  if (location.search.includes("unknown")) knowledge.manifest.knowledge = {};
  if (location.search.includes("dense"))
    knowledge.manifest.knowledge.documents = Array.from(
      { length: 20 },
      (_, index) => ({
        path: "knowledge/docs/" + "long-reference-".repeat(7) + index + ".md",
        description: "A long declared document path.",
      }),
    );
  if (location.search.includes("no-index"))
    delete knowledge.manifest.knowledge.indexes;
  if (location.search.includes("no-provenance"))
    delete knowledge.manifest.knowledge.provenance;
  return knowledge;
}
export async function getPackageHealth() {
  const knowledge = getKnowledge();
  const health = knowledgeHealthFixture();
  health.version = knowledge.version;
  if (
    location.search.includes("private") ||
    location.search.includes("unknown")
  )
    return undefined;
  if (location.search.includes("legacy"))
    health.signals = health.signals.filter(
      (s) => !s.signal_key.startsWith("apds_"),
    );
  return health;
}
export async function getKnowledgeInspection() {
  return { knowledge: getKnowledge(), health: await getPackageHealth() };
}
export const getKnowledgeVersions = () => ({
  versions: [
    { package_version_id: 61, version: "1.0.0" },
    { package_version_id: 62, version: "2.0.0" },
  ],
});
export const getKnowledgeReadme = () => ({
  readme_path: "README.md",
  readme_markdown:
    "# Knowledge documentation\n\nSynthetic author prose.\n\n## Usage\n\nInstall and inspect this prepared content.",
});
export const getKnowledgeSecurity = () => ({
  tool_version_id: 61,
  sha_256: "a".repeat(64),
  author_signatures: [],
  registry_attested: false,
});
