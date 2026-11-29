import {
  templateFixture,
  templateHealthFixture,
} from "@/test-fixtures/m10a/template";
export function getTemplate() {
  const template = templateFixture();
  if (location.pathname.includes("/v2.0.0/")) {
    template.version = "2.0.0";
    template.manifest.version = "2.0.0";
  }
  if (location.search.includes("legacy")) delete template.manifest.standard;
  if (location.search.includes("unsupported"))
    template.manifest.standard = { id: "agentpm", version: "9.0.0" };
  if (location.search.includes("empty"))
    template.manifest.template = { files_root: "starter" };
  if (location.search.includes("unknown"))
    template.manifest.template = { future_field: "Retained in Source" };
  if (location.search.includes("dense")) {
    template.manifest.template.variables = Array.from(
      { length: 20 },
      (_, i) => ({
        name: "var_" + i,
        required: false,
        description:
          "Variable " +
          i +
          ": " +
          "Long authored variable description. ".repeat(4),
      }),
    );
    template.manifest.template.entrypoints = Array.from(
      { length: 20 },
      (_, i) => ({ label: "Command " + i, command: "echo " + i }),
    );
  }
  return template;
}
export async function getTemplateInspection() {
  return { template: getTemplate(), health: await getPackageHealth() };
}
export async function getPackageHealth() {
  if (location.search.includes("withheld")) return undefined;
  const health = templateHealthFixture();
  health.version = getTemplate().version;
  if (location.search.includes("legacy"))
    health.signals = health.signals.filter(
      (s) => !s.signal_key.startsWith("apds_"),
    );
  if (location.search.includes("incomplete"))
    health.signals.find(
      (s) => s.signal_key === "dependency_resolution",
    ).status = "incomplete";
  return health;
}
export const getTemplateVersions = () => ({
  versions: [
    { package_version_id: 101, version: "1.0.0" },
    { package_version_id: 102, version: "2.0.0" },
  ],
});
export const getTemplateReadme = () => ({
  readme_path: "README.md",
  readme_markdown:
    "# Template documentation\n\nSynthetic author prose.\n\n## Usage\n\nCustomize your generated project.",
});
export const getTemplateSecurity = () => ({
  tool_version_id: 101,
  sha_256: "a".repeat(64),
  author_signatures: [],
  registry_attested: false,
});
