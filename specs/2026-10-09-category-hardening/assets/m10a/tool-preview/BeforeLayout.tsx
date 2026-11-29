import { Metadata } from "next";
import { notFound } from "next/navigation";
import React from "react";

import TabsNav from "@/app/tools/[toolId]/[version]/tabs-nav";
import AnalyticsView from "@/components/AnalyticsView";
import NoStableRelease from "@/components/tools/NoStableRelease";
import PackageDefinition from "@/components/tools/PackageDefinition";
import ToolDetailPanel from "@/components/tools/ToolDetailPanel";
import VersionToggle from "@/components/tools/VersionToggle";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import Breadcrumb from "@/components/ui/Breadcrumb";
import CodeBox from "@/components/ui/CodeBox";
import HeroBand from "@/components/ui/HeroBand";
import PackageStarProvider from "@/components/ui/PackageStarProvider";
import PackageStatsGrid from "@/components/ui/PackageStatsGrid";
import StarRail from "@/components/ui/StarRail";
import { ToolBox } from "@/components/ui/ToolBox";
import { getPackageMetadata } from "@/lib/get-seo";
import { getTool, getToolVersions } from "@/lib/get-tool";
import { isLatestVersion } from "@/lib/package-latest";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ toolId: string; version: string }>;
}): Promise<Metadata> {
  const { toolId, version } = await params;
  return getPackageMetadata("tool", toolId, version);
}

export default async function ToolLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ toolId: string; version: string }>;
}) {
  const { toolId, version } = await params;
  const toolPromise = getTool(toolId, version);
  const versionsPromise = getToolVersions(toolId);

  const tool = await toolPromise;
  const toolVersions = await versionsPromise;

  if (!tool && isLatestVersion(version) && toolVersions.versions.length > 0) {
    return (
      <NoStableRelease
        kind="tool"
        packageId={toolId}
        versions={toolVersions.versions}
      />
    );
  }

  if (!tool || !toolVersions) {
    notFound();
  }

  const installOptions = [
    {
      name: "Install",
      code: `agentpm install ${tool.tool_slug}@${version.replace("v", "")}`,
    },
  ];

  const loadOptions = [
    {
      name: "Node",
      code: `import { load } from '@agentpm/sdk';\nconst t = await load('${tool.tool_slug}@${version.replace("v", "")}');`,
    },
    {
      name: "Python",
      code: `from agentpm import load\nt = load("${tool.tool_slug}@${version.replace("v", "")}")`,
    },
  ];

  return (
    <section className="scroll-m-28 py-10 sm:py-16" id="t">
      <AnalyticsView
        key={`${tool.tool_id}:${version}`}
        event="package_viewed"
        properties={{ kind: "tool" }}
      />
      <Breadcrumb
        items={[
          { label: "Packages", href: "/explore" },
          {
            label: `${tool.tool_slug.split("/")[0]}`,
            href: `/namespaces/${tool.namespace_id}`,
          },
          {
            label: `${tool.tool_slug.split("/")[1]}`,
            href: "#",
            current: true,
          },
        ]}
      />

      <PackageStarProvider
        key={tool.tool_id}
        packageId={tool.tool_id}
        initialStarred={tool.starred ?? false}
        initialStarCount={tool.star_count ?? 0}
      >
        <div className="mt-4 grid gap-x-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-8">
            {/*NOTE: Not making this a Panel because I want it to remain a header element*/}
            <HeroBand variant="detail">
              <header className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
                <div className="flex items-start gap-3">
                  <ToolBox
                    seed={tool.tool_slug}
                    className="h-10 w-10 shrink-0 rounded-xl"
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap gap-2">
                      <h1 className="break-all text-lg font-semibold">
                        {tool.tool_slug}
                      </h1>
                      <VersionToggle
                        itemId={toolId}
                        version={version}
                        versions={toolVersions}
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {tool.yanked_ts && <Badge label="Yanked" tone="rose" />}
                    {/*TODO:*/}
                    {/*<Badge label="Verified" tone="emerald" />*/}
                    {/*{tool.signed && <Badge label="Signed" tone="sky" />}*/}
                    {/*<Badge label="Tool" />*/}
                  </div>
                </div>
                <p className="ms-12 mt-1.5 ps-1 text-sm text-slate-400 sm:mt-0">
                  {tool.description}
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <CodeBox
                    title="Install"
                    id="install-tool"
                    options={installOptions}
                  />
                  <CodeBox title="Load" id="load-tool" options={loadOptions} />
                </div>
                <StarRail />
              </header>
            </HeroBand>

            <PackageDefinition
              packageId={toolId}
              version={tool.version}
              kind="tool"
              manifest={tool.manifest}
            />

            {/*Show up here on smaller devices*/}
            <PackageStatsGrid
              installsAllTime={tool.installs_all_time ?? 0}
              publishedAt={tool.latest_published_ts}
              version={tool.latest_version}
              className="lg:hidden"
            />

            {/* Tabs */}
            <div className="overflow-hidden rounded-2xl border border-slate-800">
              <TabsNav toolId={toolId} version={version} />
              {/* Tab content */}
              <div className="space-y-4 p-4">{children}</div>
            </div>
          </div>
          <aside className="space-y-4 lg:col-span-4">
            <PackageStatsGrid
              installsAllTime={tool.installs_all_time ?? 0}
              publishedAt={tool.latest_published_ts}
              version={tool.latest_version}
              className="hidden lg:grid"
            />

            {/*TODO*/}
            {/*<ToolDetailPanel title="Activity heatmap">*/}
            {/*  <ComingSoonPanel layer={PANEL_LAYERS.OVERLAY} />*/}
            {/*  /!*<div className="grid grid-cols-12 gap-1">*!/*/}
            {/*  /!*  {Array.from({ length: 84 }).map((_, i) => (*!/*/}
            {/*  /!*    <div key={i}*!/*/}
            {/*  /!*         className={`h-3 rounded ${['bg-slate-800', 'bg-emerald-900', 'bg-emerald-700', 'bg-emerald-600'][Math.floor(Math.random() * 4)]}`} />*!/*/}
            {/*  /!*  ))}*!/*/}
            {/*  /!*</div>*!/*/}
            {/*</ToolDetailPanel>*/}
            <ToolDetailPanel title="Maintainers">
              {tool.owner_display_name ? (
                <div className="flex items-center gap-2 text-sm">
                  <Avatar
                    label={tool.owner_display_name.charAt(0).toUpperCase()}
                  />
                  <span>{tool?.owner_display_name?.split("@")?.[0] ?? ""}</span>
                  <span className="text-slate-500">• Author</span>
                </div>
              ) : null}
            </ToolDetailPanel>
          </aside>
        </div>
      </PackageStarProvider>
    </section>
  );
}
