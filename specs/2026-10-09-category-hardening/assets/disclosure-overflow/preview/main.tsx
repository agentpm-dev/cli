import React from "react";
import { createRoot } from "react-dom/client";
import "@/styles/globals.css";
import HeaderFrame from "@/components/HeaderFrame";
import toolLayout from "@/app/tools/[toolId]/[version]/layout";
import toolOverview from "@/app/tools/[toolId]/[version]/overview/page";
import templateLayout from "@/app/templates/[templateId]/[version]/layout";
import templateOverview from "@/app/templates/[templateId]/[version]/overview/page";
const tool = location.pathname.startsWith("/tools/");
const params = Promise.resolve({
  [tool ? "toolId" : "templateId"]: tool
    ? "11111111-1111-4111-8111-111111111111"
    : "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
  version: "v1.0.0",
});
const children = await (tool ? toolOverview : templateOverview)({ params });
const page = await (tool ? toolLayout : templateLayout)({ params, children });
createRoot(document.getElementById("root")!).render(
  <>
    <HeaderFrame account={<span>Preview</span>} />
    <main className="mx-auto max-w-7xl px-4">{page}</main>
  </>,
);
