import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
const web = process.cwd(),
  root = "/private/tmp/m10b-preview";
const webRequire = createRequire(web + "/package.json"),
  require = createRequire(webRequire.resolve("vitest/package.json"));
const vite = await import(pathToFileURL(require.resolve("vite")));
const createServer = vite.createServer ?? vite.default.createServer;
const alias = {
  "@/lib/get-agent": "/private/tmp/m10b-preview/data.ts",
  "@/lib/get-tool": "/private/tmp/m10b-preview/data.ts",
  "@/lib/get-skill": "/private/tmp/m10b-preview/data.ts",
  "@/lib/get-knowledge": "/private/tmp/m10b-preview/data.ts",
  "@/lib/get-memory": "/private/tmp/m10b-preview/data.ts",
  "@/lib/get-profile": "/private/tmp/m10b-preview/data.ts",
  "@/lib/get-loop": "/private/tmp/m10b-preview/data.ts",
  "@/lib/get-template": "/private/tmp/m10b-preview/data.ts",
  "@/lib/get-agent-inspection": "/private/tmp/m10b-preview/data.ts",
  "@/lib/get-skill-inspection": "/private/tmp/m10b-preview/data.ts",
  "@/lib/get-knowledge-inspection": "/private/tmp/m10b-preview/data.ts",
  "@/lib/get-memory-inspection": "/private/tmp/m10b-preview/data.ts",
  "@/lib/get-profile-inspection": "/private/tmp/m10b-preview/data.ts",
  "@/lib/get-loop-inspection": "/private/tmp/m10b-preview/data.ts",
  "@/lib/get-template-inspection": "/private/tmp/m10b-preview/data.ts",
  "@/lib/get-package-health": "/private/tmp/m10b-preview/data.ts",
  "@/lib/get-health-detail": "/private/tmp/m10b-preview/data.ts",
  "@/lib/get-seo": "/private/tmp/m10b-preview/seo.ts",
  "@/lib/analytics": "/private/tmp/m10b-preview/analytics.ts",
  "next/navigation": "/private/tmp/m10b-preview/navigation.ts",
  "next/link": "/private/tmp/m10b-preview/Link.tsx",
  "@clerk/nextjs": "/private/tmp/m10b-preview/clerk.ts",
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
    port: 3039,
    strictPort: true,
    fs: { allow: [web, root] },
  },
});
await server.listen();
console.log(
  "M10B preview: http://127.0.0.1:3039/agents/fixture/v1.0.0/security",
);
