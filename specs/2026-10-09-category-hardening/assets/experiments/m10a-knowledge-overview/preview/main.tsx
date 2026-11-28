import "./experiment.css";
import React from "react";
import { createRoot } from "react-dom/client";
import Layout from "@/app/knowledge/[knowledgeId]/[version]/layout";
import Overview from "@/app/knowledge/[knowledgeId]/[version]/overview/page";
import Readme from "@/app/knowledge/[knowledgeId]/[version]/readme/page";
import Security from "@/app/knowledge/[knowledgeId]/[version]/security/page";
import "@/styles/globals.css";
import HeaderFrame from "@/components/HeaderFrame";
const params = Promise.resolve({
  knowledgeId: "66666666-6666-4666-8666-666666666666",
  version: location.pathname.includes("/v2.0.0/") ? "v2.0.0" : "v1.0.0",
});
const tab = location.pathname.split("/").at(-1);
const children = await (
  tab === "readme" ? Readme : tab === "security" ? Security : Overview
)({ params });
const page = await Layout({ params, children });
createRoot(document.getElementById("root")!).render(
  <>
    <ExperimentSwitcher />
    <HeaderFrame
      account={<span className="text-sm text-slate-400">Preview</span>}
    />
    <main className="mx-auto max-w-7xl px-4">{page}</main>
  </>,
);

function ExperimentSwitcher() {
  return (
    <aside className="experiment-bar">
      <span>
        <strong>Knowledge Overview experiment</strong> · local samples, not a
        release
      </span>
      <nav aria-label="Experiment variants">
        <a
          aria-current={
            !location.search.includes("vector") &&
            !location.search.includes("dense")
              ? "page"
              : undefined
          }
          href="?context"
        >
          Context
        </a>
        <a
          aria-current={location.search.includes("dense") ? "page" : undefined}
          href="?dense"
        >
          20 documents
        </a>
        <a
          aria-current={location.search.includes("vector") ? "page" : undefined}
          href="?vector"
        >
          Vector
        </a>
        <a href="#knowledge-overview">Jump to Overview ↓</a>
      </nav>
    </aside>
  );
}
