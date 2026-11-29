import {
  profileFixture,
  profileHealthFixture,
} from "@/test-fixtures/m10a/profile";
export function getProfile() {
  const profile = profileFixture();
  if (location.pathname.includes("/v2.0.0/")) {
    profile.version = "2.0.0";
    profile.manifest.version = "2.0.0";
  }
  if (location.search.includes("legacy")) delete profile.manifest.standard;
  if (location.search.includes("unsupported"))
    profile.manifest.standard = { id: "agentpm", version: "9.0.0" };
  if (location.search.includes("empty"))
    profile.manifest.profile = {
      identity: { role: "Minimal support role" },
      objectives: ["Help the reader understand the next step."],
      communication: { tone: ["direct"], verbosity: "concise" },
    };
  if (location.search.includes("unknown"))
    profile.manifest.profile = { future_field: "Retained in Source" };
  if (location.search.includes("dense")) {
    profile.manifest.profile.objectives = Array.from(
      { length: 20 },
      (_, i) =>
        "Objective " + i + ": " + "A long authored instruction. ".repeat(4),
    );
    profile.manifest.profile.constraints = Array.from(
      { length: 12 },
      (_, i) => ({
        id: "constraint-" + "long-id-".repeat(8) + i,
        strength: i % 2 ? "preferred" : "required",
        instruction:
          "Instruction " +
          i +
          ": " +
          "Preserve this authored boundary. ".repeat(4),
      }),
    );
  }
  if (location.search.includes("recommended-only"))
    profile.manifest.profile.compatibility = {
      requires: { structured_output: false },
      recommends: { tool_use: true },
    };
  if (location.search.includes("false-only")) {
    profile.manifest.profile.boundaries = [];
    profile.manifest.profile.constraints = [];
    profile.manifest.profile.compatibility = {
      requires: { structured_output: false },
      recommends: { tool_use: false },
    };
  }
  return profile;
}
export async function getProfileInspection() {
  return { profile: getProfile(), health: await getPackageHealth() };
}
export async function getPackageHealth() {
  if (location.search.includes("private")) return undefined;
  const health = profileHealthFixture();
  health.version = getProfile().version;
  if (location.search.includes("legacy"))
    health.signals = health.signals.filter(
      (s) => !s.signal_key.startsWith("apds_"),
    );
  return health;
}
export const getProfileVersions = () => ({
  versions: [
    { package_version_id: 81, version: "1.0.0" },
    { package_version_id: 82, version: "2.0.0" },
  ],
});
export const getProfileReadme = () => ({
  readme_path: "README.md",
  readme_markdown:
    "# Profile documentation\n\nSynthetic author prose.\n\n## Usage\n\nLoad authored guidance with a consuming Runner.",
});
export const getProfileSecurity = () => ({
  tool_version_id: 81,
  sha_256: "a".repeat(64),
  author_signatures: [],
  registry_attested: false,
});
