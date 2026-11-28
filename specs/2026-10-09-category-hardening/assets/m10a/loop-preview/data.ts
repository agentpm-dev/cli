import { loopFixture, loopHealthFixture } from "@/test-fixtures/m10a/loop";
export function getLoop() {
  const loop = loopFixture();
  if (location.pathname.includes("/v2.0.0/")) {
    loop.version = "2.0.0";
    loop.manifest.version = "2.0.0";
  }
  if (location.search.includes("legacy")) delete loop.manifest.standard;
  if (location.search.includes("unsupported"))
    loop.manifest.standard = { id: "agentpm", version: "9.0.0" };
  if (location.search.includes("minimal"))
    loop.manifest.loop = {
      entry_phase: "one",
      phases: [
        { id: "one", objective: "One phase without explicit outcomes." },
      ],
      transitions: [{ from: "one", on: "complete", to: "$end" }],
    };
  if (location.search.includes("unknown"))
    loop.manifest.loop = { future_field: "Retained in Source" };
  if (location.search.includes("unreachable")) {
    loop.manifest.loop.phases.push({
      id: "orphan",
      objective: "Unreachable phase.",
    });
    loop.manifest.loop.transitions.push({
      from: "orphan",
      on: "complete",
      to: "$end",
    });
  }
  if (location.search.includes("no-terminal"))
    for (const t of loop.manifest.loop.transitions)
      if (t.to.startsWith("$")) t.to = "assess";
  if (location.search.includes("dense")) {
    const ids = Array.from({ length: 20 }, (_, i) => "phase-" + i);
    loop.manifest.loop = {
      entry_phase: ids[0],
      phases: ids.map((id) => ({
        id,
        objective: id + ": " + "Long authored phase objective. ".repeat(4),
      })),
      transitions: ids.map((from, i) => ({
        from,
        on: "complete",
        to: ids[i + 1] ?? "$end",
      })),
    };
  }
  return loop;
}
export async function getLoopInspection() {
  return { loop: getLoop(), health: await getPackageHealth() };
}
export async function getPackageHealth() {
  if (location.search.includes("withheld")) return undefined;
  const health = loopHealthFixture();
  health.version = getLoop().version;
  if (location.search.includes("legacy"))
    health.signals = health.signals.filter(
      (s) => !s.signal_key.startsWith("apds_"),
    );
  return health;
}
export const getLoopVersions = () => ({
  versions: [
    { package_version_id: 91, version: "1.0.0" },
    { package_version_id: 92, version: "2.0.0" },
  ],
});
export const getLoopReadme = () => ({
  readme_path: "README.md",
  readme_markdown:
    "# Loop documentation\n\nSynthetic author prose.\n\n## Usage\n\nA consuming Runner executes this authored workflow.",
});
export const getLoopSecurity = () => ({
  tool_version_id: 91,
  sha_256: "a".repeat(64),
  author_signatures: [],
  registry_attested: false,
});
