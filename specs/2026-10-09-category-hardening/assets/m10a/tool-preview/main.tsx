import React from "react";
import { createRoot } from "react-dom/client";
import Layout from "@/app/tools/[toolId]/[version]/layout";
import Overview from "@/app/tools/[toolId]/[version]/overview/page";
import BeforeLayout from "./BeforeLayout";
import BeforeOverview from "./BeforeOverview";
import "@/styles/globals.css";
import Readme from "@/app/tools/[toolId]/[version]/readme/page";
import Security from "@/app/tools/[toolId]/[version]/security/page";
import HeaderFrame from "@/components/HeaderFrame";
const params = Promise.resolve({
  toolId: "11111111-1111-4111-8111-111111111111",
  version: location.pathname.includes("/v2.0.0/") ? "v2.0.0" : "v1.0.0",
});
const before = location.search.includes("before");
const tab = location.pathname.split("/").at(-1);
const children = await (
  before
    ? BeforeOverview
    : tab === "readme"
      ? Readme
      : tab === "security"
        ? Security
        : Overview
)({ params });
const page = await (before ? BeforeLayout : Layout)({ params, children });
createRoot(document.getElementById("root")!).render(
  <>
    <HeaderFrame
      account={<span className="text-sm text-slate-400">Preview</span>}
    />
    <main className="mx-auto max-w-7xl px-4">{page}</main>
  </>,
);
