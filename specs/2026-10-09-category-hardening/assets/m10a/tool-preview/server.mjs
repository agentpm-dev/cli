import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
const web = process.cwd(),
  root = "/private/tmp/m10a-tool-preview";
const webRequire = createRequire(web + "/package.json"),
  require = createRequire(webRequire.resolve("vitest/package.json"));
const vite = await import(pathToFileURL(require.resolve("vite")));
const createServer = vite.createServer ?? vite.default.createServer;
const alias = {
  "@/lib/get-package-health": root + "/data.ts",
  "@/lib/get-tool": root + "/data.ts",
  "@/lib/get-seo": root + "/seo.ts",
  "@/lib/analytics": root + "/analytics.ts",
  "@/app/tools/[toolId]/[version]/tabs-nav":
    web + "/src/app/tools/[toolId]/[version]/tabs-nav.tsx",
  "next/navigation": root + "/navigation.ts",
  "next/link": root + "/Link.tsx",
  "@clerk/nextjs": root + "/clerk.ts",
  "@": web + "/src",
  react: web + "/node_modules/react",
  "react-dom": web + "/node_modules/react-dom",
};
const server = await createServer({
  configFile: web + "/vitest.config.ts",
  root,
  cacheDir: root + "/cache",
  css: { postcss: web },
  resolve: {
    alias: Object.entries(alias).map(([find, replacement]) => ({
      find,
      replacement,
    })),
  },
  define: { "process.env": {} },
  esbuild: { jsx: "automatic", target: "esnext" },
  server: {
    host: "127.0.0.1",
    port: 3030,
    strictPort: true,
    fs: { allow: [web, root] },
  },
});
await server.listen();
console.log(
  "Tool preview: http://127.0.0.1:3030/tools/11111111-1111-4111-8111-111111111111/v1.0.0/overview",
);
