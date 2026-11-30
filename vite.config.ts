import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  // Each page is rendered to real HTML during the build. The addresses that carry a slug, such as a
  // project or an article, are listed by getStaticPaths in src/routes.tsx from the site's own data.
  ssgOptions: {
    script: "async",
    dirStyle: "nested",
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
