import prerender from "@prerenderer/rollup-plugin";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger(),
    prerender({
      routes: [
        "/",
        "/about",
        "/blog",
        "/chiitra",
        "/contact",
        "/custom-furniture",
        "/design-studio",
        "/privacy",
        "/projects",
        "/projects/mahagun-mezzaria-1",
        "/projects/mahagun-mezzaria-2",
        "/projects/parx-laureate",
        "/services",
        "/showcase",
      ],
      renderer: "@prerenderer/renderer-puppeteer",
      rendererOptions: {
        // Wait for the app to draw the page, then save the HTML it produced.
        renderAfterTime: 2000,
        maxConcurrentRoutes: 2,
        launchOptions: { args: ["--no-sandbox", "--disable-dev-shm-usage"] },
      },
    }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
