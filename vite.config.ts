import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteOrigin =
    (env.VITE_SITE_URL && String(env.VITE_SITE_URL).trim().replace(/\/$/, "")) ||
    "https://harlow-digital.vercel.app";

  return {
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    {
      name: "inject-site-origin-in-index-html",
      transformIndexHtml(html: string) {
        return html.split("__SITE_ORIGIN__").join(siteOrigin);
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
  /* No manualChunks here deliberately. Splitting node_modules by package
     produced circular imports between the generated chunks and a
     "Cannot access 'x' before initialization" crash that blanked the whole
     app in production. Route-level lazy loading in App.tsx already keeps the
     admin CMS off the public critical path, which was the actual goal;
     Rollup's own vendor chunking is correct and not worth second-guessing. */
  };
});
