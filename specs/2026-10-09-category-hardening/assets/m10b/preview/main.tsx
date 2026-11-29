import React from "react";
import { createRoot } from "react-dom/client";
import "@/styles/globals.css";
import HeaderFrame from "@/components/HeaderFrame";
import agentLayout from "@/app/agents/[agentId]/[version]/layout";
import agentSecurity from "@/app/agents/[agentId]/[version]/security/page";
import toolOverview from "@/app/tools/[toolId]/[version]/overview/page";
import toolLayout from "@/app/tools/[toolId]/[version]/layout";
import toolSecurity from "@/app/tools/[toolId]/[version]/security/page";
import skillLayout from "@/app/skills/[skillId]/[version]/layout";
import skillSecurity from "@/app/skills/[skillId]/[version]/security/page";
import knowledgeLayout from "@/app/knowledge/[knowledgeId]/[version]/layout";
import knowledgeSecurity from "@/app/knowledge/[knowledgeId]/[version]/security/page";
import memoryLayout from "@/app/memory/[memoryId]/[version]/layout";
import memorySecurity from "@/app/memory/[memoryId]/[version]/security/page";
import profileLayout from "@/app/profiles/[profileId]/[version]/layout";
import profileSecurity from "@/app/profiles/[profileId]/[version]/security/page";
import loopLayout from "@/app/loops/[loopId]/[version]/layout";
import loopSecurity from "@/app/loops/[loopId]/[version]/security/page";
import templateLayout from "@/app/templates/[templateId]/[version]/layout";
import templateSecurity from "@/app/templates/[templateId]/[version]/security/page";
const routes = {
  agents: {
    kind: "agent",
    param: "agentId",
    layout: agentLayout,
    page: agentSecurity,
  },
  tools: {
    kind: "tool",
    param: "toolId",
    layout: toolLayout,
    page: toolSecurity,
  },
  skills: {
    kind: "skill",
    param: "skillId",
    layout: skillLayout,
    page: skillSecurity,
  },
  knowledge: {
    kind: "knowledge",
    param: "knowledgeId",
    layout: knowledgeLayout,
    page: knowledgeSecurity,
  },
  memory: {
    kind: "memory",
    param: "memoryId",
    layout: memoryLayout,
    page: memorySecurity,
  },
  profiles: {
    kind: "profile",
    param: "profileId",
    layout: profileLayout,
    page: profileSecurity,
  },
  loops: {
    kind: "loop",
    param: "loopId",
    layout: loopLayout,
    page: loopSecurity,
  },
  templates: {
    kind: "template",
    param: "templateId",
    layout: templateLayout,
    page: templateSecurity,
  },
};
const selected = routes[location.pathname.split("/")[1]] ?? routes.agents;
const params = Promise.resolve({
  [selected.param]: location.pathname.split("/")[2],
  version: location.pathname.includes("/v2.0.0/") ? "v2.0.0" : "v1.0.0",
});
const children = await (
  selected.kind === "tool" && location.pathname.endsWith("/overview")
    ? toolOverview
    : selected.page
)({ params });
const page = await selected.layout({ params, children });
createRoot(document.getElementById("root")!).render(
  <>
    <HeaderFrame account={<span>Preview</span>} />
    <main className="mx-auto max-w-7xl px-4">{page}</main>
  </>,
);
