import { toolFixture } from "@/test-fixtures/m10a/tool";
export function getTool() {
  const tool = toolFixture();
  if (location.pathname.includes("/v2.0.0/")) {
    tool.version = "2.0.0";
    tool.manifest.version = "2.0.0";
  }
  if (location.search.includes("node")) {
    tool.manifest.runtime = { type: "node", version: "20" };
    tool.python_resolution = null;
  }
  if (location.search.includes("legacy")) delete tool.manifest.standard;
  if (location.search.includes("unsupported"))
    tool.manifest.standard = { id: "agentpm", version: "9.0.0" };
  if (location.search.includes("empty")) {
    tool.python_resolution = null;
    delete tool.manifest.environment;
    delete tool.manifest.runtime;
    tool.manifest.inputs = {};
    tool.manifest.outputs = {};
  }
  if (location.search.includes("complex")) {
    tool.manifest.inputs = {
      type: "object",
      properties: {
        config: {
          type: "object",
          properties: {
            count: { type: "integer", minimum: 1 },
            label: { type: "string", description: "Nested label." },
          },
        },
      },
      required: ["config"],
    };
    tool.manifest.outputs = { type: "array", items: tool.manifest.outputs };
  }
  return tool;
}
export const getToolVersions = () => ({
  versions: [
    { tool_version_id: 11, version: "1.0.0" },
    { tool_version_id: 12, version: "2.0.0" },
  ],
});

export const getToolReadme = () => ({
  readme_markdown:
    "# Tool documentation\n\n## Setup\n\nSynthetic README used only for the visual check.\n\n## Usage\n\nThe author controls this content.",
});
export const getToolSecurity = () => ({
  tool_version_id: 11,
  sha_256: "a".repeat(64),
  author_signatures: [],
  registry_attested: false,
});

import { toolHealthFixture } from "@/test-fixtures/m10a/health";
export const getPackageHealth = async () => {
  const tool = getTool();
  const health = toolHealthFixture();
  health.version = tool.version;
  if (
    location.search.includes("empty") ||
    location.search.includes("unsupported")
  )
    return undefined;
  if (location.search.includes("legacy")) health.signals = [];
  return health;
};
