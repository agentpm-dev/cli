import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
const web = process.cwd(),
  root = process.argv[2];
if (!root) throw new Error("Pass the absolute preview directory");
const webRequire = createRequire(web + "/package.json");
const require = createRequire(webRequire.resolve("vitest/package.json"));
const vite = await import(pathToFileURL(require.resolve("vite")));
const createServer = vite.createServer ?? vite.default.createServer;
const server = await createServer({
  configFile: web + "/vitest.config.ts",
  root,
  cacheDir: "/private/tmp/m11a-vite-cache",
  css: { postcss: web },
  resolve: {
    alias: [
      { find: "next/link", replacement: root + "/Link.tsx" },
      { find: "@", replacement: web + "/src" },
      { find: "react", replacement: web + "/node_modules/react" },
      { find: "react-dom", replacement: web + "/node_modules/react-dom" },
    ],
  },
  define: { "process.env": {} },
  esbuild: { jsx: "automatic", target: "esnext" },
  server: {
    host: "127.0.0.1",
    port: 3041,
    strictPort: true,
    fs: { allow: [web, root] },
  },
});
await server.listen();
console.log("M11A synthetic component preview at http://127.0.0.1:3041");
