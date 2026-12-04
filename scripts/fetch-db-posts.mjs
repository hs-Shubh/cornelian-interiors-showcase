// Reads published posts from the database once, just before the site is built, and writes them next to
// the posts that are written in code. Doing it here keeps the words inside the built page: crawlable,
// prerendered, no loading state. When the database is not configured or cannot be read, the file is left
// as an empty list and the build carries on with the posts written in code.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "data", "blog", "generated.json");
const COLUMNS =
  "slug,title,excerpt,content,cover_image,seo_title,seo_description,published,published_at,created_at";

const url = process.env.VITE_SUPABASE_URL;
const key = process.env.VITE_SUPABASE_ANON_KEY;

async function main() {
  if (!url || !key) {
    console.log("[blog] no database configured, using the posts written in code");
    writeFileSync(OUT, "[]\n");
    return;
  }
  try {
    const res = await fetch(
      `${url}/rest/v1/blog_posts?published=eq.true&select=${COLUMNS}&order=created_at.desc`,
      { headers: { apikey: key, authorization: `Bearer ${key}` } },
    );
    if (!res.ok) throw new Error(`the database answered ${res.status}`);
    const rows = (await res.json()).filter((r) => r.slug && r.title && r.content);
    writeFileSync(OUT, `${JSON.stringify(rows, null, 2)}\n`);
    console.log(`[blog] ${rows.length} published posts read from the database`);
  } catch (err) {
    console.log(`[blog] could not read the database (${err.message}), using the posts written in code`);
    writeFileSync(OUT, "[]\n");
  }
}

await main();
