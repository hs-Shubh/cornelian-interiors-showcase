// Writes public/sitemap.xml from the pages the site really has, just before it is built. The fixed pages
// are listed here; projects, articles and category hubs are read from the site's own data, including the
// posts kept in the database, so a new post is listed the moment it is published instead of waiting for
// someone to remember. Run after scripts/fetch-db-posts.mjs, which writes the database posts to disk.
import { readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
// The one address the site calls its own, taken from src/config/seo.ts, which is what every canonical
// link on the site uses. Reading it from there keeps the sitemap on the same address as the pages: the
// other spelling redirects, and a sitemap full of redirects is a sitemap search engines half trust.
const SITE = (() => {
  const seo = join(ROOT, "src", "config", "seo.ts");
  const found = existsSync(seo) ? readFileSync(seo, "utf8").match(/SITE_URL\s*=\s*"([^"]+)"/) : null;
  return (found?.[1] ?? "https://www.cornelianinteriors.com").replace(/\/$/, "");
})();
const today = new Date().toISOString().slice(0, 10);

/** Slugs written as `slug: "..."` in one of the site's data files. */
const slugsIn = (file) => {
  const full = join(ROOT, file);
  if (!existsSync(full)) return [];
  return [...readFileSync(full, "utf8").matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map((m) => m[1]);
};

/** The day a data file last changed, as a stand in for when its pages last changed. */
const changedOn = (file) => {
  const full = join(ROOT, file);
  return existsSync(full) ? statSync(full).mtime.toISOString().slice(0, 10) : today;
};

const dbPosts = (() => {
  const file = join(ROOT, "src/data/blog/generated.json");
  if (!existsSync(file)) return [];
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return [];
  }
})();

const codePosts = ["hard-water-noida-interiors", "noida-dust-air-quality-interiors"];

const pages = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/showcase", changefreq: "monthly", priority: "0.9" },
  { path: "/projects", changefreq: "weekly", priority: "0.9" },
  { path: "/services", changefreq: "monthly", priority: "0.9" },
  { path: "/design-studio", changefreq: "monthly", priority: "0.8" },
  { path: "/custom-furniture", changefreq: "monthly", priority: "0.8" },
  { path: "/chiitra", changefreq: "monthly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
  { path: "/blog", changefreq: "weekly", priority: "0.8" },
  { path: "/privacy", changefreq: "yearly", priority: "0.3" },
];

for (const slug of slugsIn("src/data/projects.ts"))
  pages.push({ path: `/projects/${slug}`, changefreq: "monthly", priority: "0.7", lastmod: changedOn("src/data/projects.ts") });

for (const slug of slugsIn("src/data/blog/categories.ts"))
  pages.push({ path: `/blog/category/${slug}`, changefreq: "weekly", priority: "0.7" });

for (const slug of slugsIn("src/data/blog/author.ts"))
  pages.push({ path: `/blog/author/${slug}`, changefreq: "monthly", priority: "0.5" });

for (const slug of codePosts)
  pages.push({
    path: `/blog/${slug}`,
    changefreq: "monthly",
    priority: "0.7",
    lastmod: changedOn(`src/data/blog/posts/${slug}.ts`),
  });

// Posts kept in the database. Their own publish date is the honest lastmod.
for (const post of dbPosts) {
  if (!post?.slug) continue;
  if (codePosts.includes(post.slug)) continue; // a post written in code wins, as on the blog itself
  pages.push({
    path: `/blog/${post.slug}`,
    changefreq: "monthly",
    priority: "0.7",
    lastmod: String(post.published_at ?? post.created_at ?? today).slice(0, 10),
  });
}

const seen = new Set();
const body = pages
  .filter((p) => (seen.has(p.path) ? false : seen.add(p.path)))
  .map(
    (p) => `  <url>
    <loc>${SITE}${p.path}</loc>
    <lastmod>${p.lastmod ?? today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`,
  )
  .join("\n");

writeFileSync(
  join(ROOT, "public", "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
);
console.log(`[sitemap] ${seen.size} pages listed, ${dbPosts.length} from the database`);
