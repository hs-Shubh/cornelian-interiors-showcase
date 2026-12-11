// Every page of the site in one list, so the build can render each one to real HTML that search engines
// and AI assistants can read. Pages load on demand through "lazy", which also works during the build.
import type { RouteRecord } from "vite-react-ssg";
import { Layout } from "./App";
import { AnimatedRoutes } from "./components/AnimatedRoutes";

type Loader = () => Promise<{ default: React.ComponentType }>;
const page = (load: Loader) => async () => ({ Component: (await load()).default });

export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        element: <AnimatedRoutes />,
        children: [
          { index: true, lazy: page(() => import("./pages/Home")), entry: "src/pages/Home.tsx" },
          { path: "showcase", lazy: page(() => import("./pages/Showcase")) },
          { path: "design-studio", lazy: page(() => import("./pages/DesignStudio")) },
          { path: "projects", lazy: page(() => import("./pages/Projects")) },
          {
            path: "projects/:slug",
            lazy: page(() => import("./pages/ProjectDetail")),
            getStaticPaths: async () =>
              (await import("./data/projects")).projects.map((p) => `/projects/${p.slug}`),
          },
          { path: "services", lazy: page(() => import("./pages/Services")) },
          { path: "faridabad", lazy: page(() => import("./pages/Faridabad")) },
          { path: "blog", lazy: page(() => import("./pages/Blog")) },
          {
            path: "blog/page/:page",
            lazy: page(() => import("./pages/Blog")),
            getStaticPaths: async () => {
              const { posts, POSTS_PER_PAGE } = await import("./data/blog/index");
              // Page one is the blog index itself, so only later pages get their own address.
              const pages = Math.ceil(posts.length / POSTS_PER_PAGE);
              return Array.from({ length: Math.max(0, pages - 1) }, (_, i) => `/blog/page/${i + 2}`);
            },
          },
          {
            path: "blog/category/:slug",
            lazy: page(() => import("./pages/BlogCategory")),
            getStaticPaths: async () =>
              (await import("./data/blog/categories")).categories.map((c) => `/blog/category/${c.slug}`),
          },
          {
            path: "blog/author/:slug",
            lazy: page(() => import("./pages/BlogAuthor")),
            getStaticPaths: async () =>
              (await import("./data/blog/author")).authors.map((a) => `/blog/author/${a.slug}`),
          },
          {
            path: "blog/:slug",
            lazy: page(() => import("./pages/BlogDetail")),
            getStaticPaths: async () =>
              (await import("./data/blog/index")).posts.map((p) => `/blog/${p.slug}`),
          },
          { path: "custom-order", lazy: page(() => import("./pages/CustomOrder")) },
          { path: "custom-furniture", lazy: page(() => import("./pages/CustomFurniture")) },
          { path: "chiitra", lazy: page(() => import("./pages/Chiitra")) },
          { path: "about", lazy: page(() => import("./pages/About")) },
          { path: "contact", lazy: page(() => import("./pages/Contact")) },
          { path: "privacy", lazy: page(() => import("./pages/Privacy")) },
          { path: "thank-you", lazy: page(() => import("./pages/ThankYou")) },
          // Built as a page of its own, so the host can answer a missing address with it and a 404.
          { path: "404", lazy: page(() => import("./pages/NotFound")) },
          { path: "*", lazy: page(() => import("./pages/NotFound")) },
        ],
      },
    ],
  },
];
