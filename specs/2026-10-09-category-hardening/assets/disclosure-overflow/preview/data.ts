import { toolFixture } from "@/test-fixtures/m10a/tool";
import {
  templateFixture,
  templateHealthFixture,
} from "@/test-fixtures/m10a/template";
import commands from "./commands.json";
export function getTemplate() {
  const t = templateFixture();
  t.manifest.template.entrypoints = commands.map((command, i) => ({
    label: "Suggested command " + i,
    command,
  }));
  if (location.search.includes("dense"))
    t.manifest.template.variables = Array.from({ length: 20 }, (_, i) => ({
      name: "var_" + i,
      description: "Generation variable " + i,
      required: false,
    }));
  return t;
}
export async function getTemplateInspection() {
  return { template: getTemplate(), health: templateHealthFixture() };
}
export function getTool() {
  const t = toolFixture();
  const text = "long-schema-value-".repeat(
    location.search.includes("complex") ? 200 : 35,
  );
  for (const field of ["inputs", "outputs"])
    t.manifest[field] = {
      type: "object",
      properties: { content: { type: "string", default: text } },
    };
  return t;
}
export const getPackageHealth = async () => undefined;
export const getTemplateVersions = () => ({ versions: [{ version: "1.0.0" }] });
export const getToolVersions = getTemplateVersions;
