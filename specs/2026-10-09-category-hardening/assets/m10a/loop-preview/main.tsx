import React from "react";
import { createRoot } from "react-dom/client";
import Layout from "@/app/loops/[loopId]/[version]/layout";
import Overview from "@/app/loops/[loopId]/[version]/overview/page";
import Phases from "@/app/loops/[loopId]/[version]/phases/page";
import Readme from "@/app/loops/[loopId]/[version]/readme/page";
import Security from "@/app/loops/[loopId]/[version]/security/page";
import "@/styles/globals.css";
import HeaderFrame from "@/components/HeaderFrame";
const params = Promise.resolve({
  loopId: "99999999-9999-4999-8999-999999999999",
  version: location.pathname.includes("/v2.0.0/") ? "v2.0.0" : "v1.0.0",
});
const tab = location.pathname.split("/").at(-1);
const children = await (
  tab === "phases"
    ? Phases
    : tab === "readme"
      ? Readme
      : tab === "security"
        ? Security
        : Overview
)({ params });
const page = await Layout({ params, children });
createRoot(document.getElementById("root")!).render(
  <>
    <HeaderFrame
      account={<span className="text-sm text-slate-400">Preview</span>}
    />
    <main className="mx-auto max-w-7xl px-4">{page}</main>
  </>,
);
