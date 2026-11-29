import { notFound } from "next/navigation";
import React from "react";

import ToolDetailPanel from "@/components/tools/ToolDetailPanel";
import Badge from "@/components/ui/Badge";
import {
  Environment,
  EnvironmentVariableSection,
} from "@/components/ui/EnvironmentVariableSection";
import { getTool } from "@/lib/get-tool";

type Props = { params: Promise<{ toolId: string; version: string }> };

type JsonObj = Record<string, unknown>;

function reorderTopLevel(
  obj: JsonObj,
  {
    omit = [],
    order = [],
    sortRemaining = true,
  }: { omit?: string[]; order?: string[]; sortRemaining?: boolean } = {},
): JsonObj {
  const omitSet = new Set(omit);
  const orderedSet = new Set(order);

  const out: JsonObj = {};

  // 1) preferred keys in exact order
  for (const k of order) {
    if (Object.prototype.hasOwnProperty.call(obj, k) && !omitSet.has(k)) {
      out[k] = obj[k]; // value is `unknown` -> OK for JsonObj
    }
  }

  // 2) the rest, alphabetized
  const rest = Object.keys(obj).filter(
    (k) => !omitSet.has(k) && !orderedSet.has(k),
  );
  if (sortRemaining) rest.sort((a, b) => a.localeCompare(b));

  for (const k of rest) {
    out[k] = obj[k];
  }

  return out;
}

export default async function Overview({ params }: Props) {
  const { toolId, version } = await params;
  const tool = await getTool(toolId, version);

  if (!tool) {
    notFound();
  }

  const ordered = reorderTopLevel(tool.manifest, {
    omit: ["$schema", "kind"],
    order: [
      "name",
      "version",
      "description",
      "files",
      "entrypoint",
      "environment",
      "inputs",
      "outputs",
      "readme",
      "license",
    ],
    sortRemaining: true, // alphabetize everything not in order
  });

  const pretty = JSON.stringify(ordered, null, 2);

  const env: Environment | undefined = tool.manifest?.environment;
  const varsObj = env?.vars ?? {};
  const hasVars =
    varsObj && typeof varsObj === "object" && Object.values(varsObj).length > 0;

  return (
    <>
      <ToolDetailPanel title="agent.json">
        <pre className="text-xs bg-slate-950/60 border border-slate-800 rounded-xl p-3 overflow-auto">
          {pretty}
        </pre>
      </ToolDetailPanel>
      {hasVars && (
        <ToolDetailPanel title="Environment variables">
          <div className="space-y-3 text-sm">
            {/*Required*/}
            {Object.entries(varsObj).filter(([, v]) => v.required).length >
              0 && (
              <div>
                <div className="text-xs text-slate-400 mb-1">Required</div>
                <div className="flex flex-col gap-2">
                  {Object.entries(varsObj)
                    .filter(([, v]) => v.required)
                    .map(([key, v]) => (
                      <EnvironmentVariableSection
                        key={key}
                        variable={key}
                        value={v}
                      />
                    ))}
                </div>
              </div>
            )}
            {/*Optional*/}
            {Object.entries(varsObj).filter(([, v]) => !v.required).length >
              0 && (
              <div>
                <div className="text-xs text-slate-400 mb-1">Optional</div>
                <div className="flex flex-col gap-2">
                  {Object.entries(varsObj)
                    .filter(([, v]) => !v.required)
                    .map(([key, v]) => (
                      <EnvironmentVariableSection
                        key={key}
                        variable={key}
                        value={v}
                      />
                    ))}
                </div>
              </div>
            )}
          </div>
        </ToolDetailPanel>
      )}

      <ToolDetailPanel title="Compatibility">
        <div className="flex flex-wrap gap-2 text-xs">
          <Badge label="Node" />
          <Badge label="Python" />
          {/*TODO*/}
          {/*<Badge label="LangChain" />*/}
          {/*<Badge label="LlamaIndex" />*/}
          {/*<Badge label="agno" />*/}
        </div>
      </ToolDetailPanel>
    </>
  );
}
