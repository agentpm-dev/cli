import React from "react";
import { createRoot } from "react-dom/client";
import Layout from "@/app/memory/[memoryId]/[version]/layout";
import Overview from "@/app/memory/[memoryId]/[version]/overview/page";
import Readme from "@/app/memory/[memoryId]/[version]/readme/page";
import Lifecycle from "@/app/memory/[memoryId]/[version]/lifecycle/page";
import Contracts from "@/app/memory/[memoryId]/[version]/contracts/page";
import Security from "@/app/memory/[memoryId]/[version]/security/page";
import "@/styles/globals.css";
import HeaderFrame from "@/components/HeaderFrame";
const params = Promise.resolve({
  memoryId: "77777777-7777-4777-8777-777777777777",
  version: location.pathname.includes("/v2.0.0/") ? "v2.0.0" : "v1.0.0",
});
const tab = location.pathname.split("/").at(-1);
const children = await (
  tab === "readme"
    ? Readme
    : tab === "security"
      ? Security
      : tab === "lifecycle"
        ? Lifecycle
        : tab === "contracts"
          ? Contracts
          : Overview
)({
  params,
  searchParams: Promise.resolve({
    contract: new URLSearchParams(location.search).get("contract") ?? undefined,
  }),
});
const page = await Layout({ params, children });
createRoot(document.getElementById("root")!).render(
  <>
    <HeaderFrame
      account={<span className="text-sm text-slate-400">Preview</span>}
    />
    <main className="mx-auto max-w-7xl px-4">{page}</main>
  </>,
);
