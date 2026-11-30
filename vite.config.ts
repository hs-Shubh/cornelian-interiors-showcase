import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import fs from "fs";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  // Each page is rendered to real HTML during the build. The addresses that carry a slug, such as a
  // project or an article, are listed by getStaticPaths in src/routes.tsx from the site's own data.
  ssgOptions: {
    script: "async",
    dirStyle: "nested",
    // The host serves dist/404.html when no page matches, and sends a real 404 code with it.
    onFinished: () => {
      const from = path.resolve(__dirname, "dist/404/index.html");
      const to = path.resolve(__dirname, "dist/404.html");
      if (!fs.existsSync(from)) throw new Error("The not found page was not built, so dist/404.html is missing.");
      fs.copyFileSync(from, to);
    },
  },

  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
