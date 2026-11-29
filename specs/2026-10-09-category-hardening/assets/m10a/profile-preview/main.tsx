import React from "react";
import { createRoot } from "react-dom/client";
import Layout from "@/app/profiles/[profileId]/[version]/layout";
import Overview from "@/app/profiles/[profileId]/[version]/overview/page";
import Readme from "@/app/profiles/[profileId]/[version]/readme/page";
import Security from "@/app/profiles/[profileId]/[version]/security/page";
import "@/styles/globals.css";
import HeaderFrame from "@/components/HeaderFrame";
const params = Promise.resolve({
  profileId: "88888888-8888-4888-8888-888888888888",
  version: location.pathname.includes("/v2.0.0/") ? "v2.0.0" : "v1.0.0",
});
const tab = location.pathname.split("/").at(-1);
const children = await (
  tab === "readme" ? Readme : tab === "security" ? Security : Overview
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
