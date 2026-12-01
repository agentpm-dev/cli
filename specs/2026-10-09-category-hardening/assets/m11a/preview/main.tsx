import React from "react";
import { createRoot } from "react-dom/client";
import "@/styles/globals.css";
import AgentHarnessSection from "@/components/landing/AgentHarnessSection";
import fixture from "@/test-fixtures/m11a/featured-agent.json";
const state = new URLSearchParams(location.search).get("state") ?? "selected";
const agent = state === "empty" ? null : structuredClone(fixture.agent);
if (state === "long" && agent) {
  agent.package_slug = "@fixture/" + "long-reviewed-agent-".repeat(10);
  agent.name = agent.package_slug.split("/")[1];
  agent.manifest.name = agent.name;
}
createRoot(document.getElementById("root")!).render(
  <main className="mx-auto max-w-7xl space-y-8 px-4 py-10">
    <p className="text-sm text-slate-400">
      Synthetic M11A data preview; actual landing section and production styles.
      Final card/hero layout is deferred.
    </p>
    <AgentHarnessSection featuredAgent={agent} />
  </main>,
);
