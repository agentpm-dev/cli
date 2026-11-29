import {
  memoryFixture,
  memoryHealthFixture,
  memoryContractFixture,
} from "@/test-fixtures/m10a/memory";
export function getMemory() {
  const memory = memoryFixture();
  if (location.pathname.includes("/v2.0.0/")) {
    memory.version = "2.0.0";
    memory.manifest.version = "2.0.0";
  }
  if (location.search.includes("legacy")) delete memory.manifest.standard;
  if (location.search.includes("unsupported"))
    memory.manifest.standard = { id: "agentpm", version: "9.0.0" };
  if (location.search.includes("empty")) {
    memory.manifest.memory = { scopes: {}, record_types: {}, spaces: {} };
    delete memory.memory_build_metadata;
    delete memory.memory_contract_index;
  }
  if (location.search.includes("unknown")) memory.manifest.memory = {};
  if (location.search.includes("dense")) {
    memory.manifest.memory.spaces = Object.fromEntries(
      Array.from({ length: 20 }, (_, index) => [
        "space_" + "long-name-".repeat(8) + index,
        { ...memory.memory.spaces.history },
      ]),
    );
    memory.manifest.memory.operations = Object.fromEntries(
      Array.from({ length: 12 }, (_, index) => [
        "operation_" + index,
        { ...memory.memory.operations!.delete_profile },
      ]),
    );
  }
  return memory;
}
export async function getMemoryInspection() {
  return { memory: getMemory(), health: await getPackageHealth() };
}
export async function getPackageHealth() {
  if (location.search.includes("private")) return undefined;
  const health = memoryHealthFixture();
  health.version = getMemory().version;
  if (location.search.includes("legacy"))
    health.signals = health.signals.filter(
      (s) => !s.signal_key.startsWith("apds_"),
    );
  return health;
}
export const getMemoryVersions = () => ({
  versions: [
    { package_version_id: 71, version: "1.0.0" },
    { package_version_id: 72, version: "2.0.0" },
  ],
});
export const getMemoryReadme = () => ({
  readme_path: "README.md",
  readme_markdown:
    "# Memory documentation\n\nSynthetic author prose.\n\n## Usage\n\nInspect this Blueprint before configuring a compatible Memory Runtime.",
});
export const getMemorySecurity = () => ({
  tool_version_id: 71,
  sha_256: "a".repeat(64),
  author_signatures: [],
  registry_attested: false,
});
export const getMemoryContract = (
  _id: string,
  version: string,
  space: string,
  type: string,
) => {
  (window as any).contractReads ??= [];
  (window as any).contractReads.push({ version, space, type });
  if (location.search.includes("broken")) return undefined;
  if (location.search.includes("mismatch"))
    return memoryContractFixture("wrong", "wrong");
  const contract = memoryContractFixture(space, type);
  if (location.search.includes("governance")) {
    const content = (contract as any).schema.properties.content;
    for (let index = 0; index < 30; index++)
      content.properties["field_" + index] = {
        type: "string",
        "x-agentpm-data-class": index % 2 ? "personal" : "operational",
        "x-agentpm-sensitivity": index % 2 ? "moderate" : "low",
        "x-agentpm-persist": true,
        "x-agentpm-shareable": index % 3 === 0,
      };
    content.properties.tags = {
      type: "array",
      items: {
        type: "string",
        "x-agentpm-data-class": "operational",
        "x-agentpm-sensitivity": "low",
        "x-agentpm-persist": true,
        "x-agentpm-shareable": true,
      },
    };
  }
  return contract;
};
