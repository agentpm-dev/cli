import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
const web = process.cwd(),
  root = "/private/tmp/disclosure-overflow-preview";
const webRequire = createRequire(web + "/package.json"),
  require = createRequire(webRequire.resolve("vitest/package.json"));
const vite = await import(pathToFileURL(require.resolve("vite")));
const createServer = vite.createServer ?? vite.default.createServer;
const alias = {
  "@/lib/get-agent": "/private/tmp/disclosure-overflow-preview/data.ts",
  "@/lib/get-tool": "/private/tmp/disclosure-overflow-preview/data.ts",
  "@/lib/get-skill": "/private/tmp/disclosure-overflow-preview/data.ts",
  "@/lib/get-knowledge": "/private/tmp/disclosure-overflow-preview/data.ts",
  "@/lib/get-memory": "/private/tmp/disclosure-overflow-preview/data.ts",
  "@/lib/get-profile": "/private/tmp/disclosure-overflow-preview/data.ts",
  "@/lib/get-loop": "/private/tmp/disclosure-overflow-preview/data.ts",
  "@/lib/get-template": "/private/tmp/disclosure-overflow-preview/data.ts",
  "@/lib/get-agent-inspection":
    "/private/tmp/disclosure-overflow-preview/data.ts",
  "@/lib/get-skill-inspection":
    "/private/tmp/disclosure-overflow-preview/data.ts",
  "@/lib/get-knowledge-inspection":
    "/private/tmp/disclosure-overflow-preview/data.ts",
  "@/lib/get-memory-inspection":
    "/private/tmp/disclosure-overflow-preview/data.ts",
  "@/lib/get-profile-inspection":
    "/private/tmp/disclosure-overflow-preview/data.ts",
  "@/lib/get-loop-inspection":
    "/private/tmp/disclosure-overflow-preview/data.ts",
  "@/lib/get-template-inspection":
    "/private/tmp/disclosure-overflow-preview/data.ts",
  "@/lib/get-package-health":
    "/private/tmp/disclosure-overflow-preview/data.ts",
  "@/lib/get-health-detail": "/private/tmp/disclosure-overflow-preview/data.ts",
  "@/lib/get-seo": "/private/tmp/disclosure-overflow-preview/seo.ts",
  "@/lib/analytics": "/private/tmp/disclosure-overflow-preview/analytics.ts",
  "next/navigation": "/private/tmp/disclosure-overflow-preview/navigation.ts",
  "next/link": "/private/tmp/disclosure-overflow-preview/Link.tsx",
  "@clerk/nextjs": "/private/tmp/disclosure-overflow-preview/clerk.ts",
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
    port: 3040,
    strictPort: true,
    fs: { allow: [web, root] },
  },
});
await server.listen();
console.log(
  "Disclosure preview: http://127.0.0.1:3040/templates/fixture/v1.0.0/overview",
);
