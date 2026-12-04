/**
 * Posts written into the database (by the Autopilot agents, or by hand in the table) turned into the
 * same shape the rest of the blog uses. They are read once by scripts/fetch-db-posts.mjs just before the
 * build, so the words still ship inside the page like every other post: crawlable, prerendered, no
 * loading state.
 */
import type { BlogPost, ContentBlock, Faq } from "./types";

export interface Row {
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  cover_image: string | null;
  seo_title: string | null;
  seo_description: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
}

const DEFAULT_HERO = { src: "/images/blog/hard-water-noida-hero.webp", alt: "", width: 1600, height: 900 };
const DEFAULT_CATEGORY = "building-for-noida";
const DEFAULT_AUTHOR = "vikas-cornelian";

const stripTags = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const slugId = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

/** The post body as blocks: headings, lists and paragraphs, in the order they were written. */
export function toBlocks(html: string): ContentBlock[] {
  const out: ContentBlock[] = [];
  const parts = html.match(/<(h2|h3|ul|ol|p)\b[\s\S]*?<\/\1>/gi) ?? [];
  for (const part of parts) {
    const tag = (part.match(/^<(\w+)/) ?? [])[1]?.toLowerCase();
    if (tag === "ul" || tag === "ol") {
      const items = [...part.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => stripTags(m[1]));
      if (items.length) out.push({ type: tag, items });
      continue;
    }
    const text = stripTags(part);
    if (!text) continue;
    if (tag === "h2") out.push({ type: "h2", id: slugId(text), text });
    else if (tag === "h3") out.push({ type: "h3", id: slugId(text), text });
    else out.push({ type: "p", text });
  }
  return out;
}

/** Questions and answers written as a FAQ heading followed by question headings. */
function faqsFrom(blocks: ContentBlock[]): { faqs: Faq[]; body: ContentBlock[] } {
  const start = blocks.findIndex((b) => b.type === "h2" && /^faq|frequently asked/i.test(b.text));
  if (start === -1) return { faqs: [], body: blocks };
  const faqs: Faq[] = [];
  let current: Faq | null = null;
  for (const b of blocks.slice(start + 1)) {
    if (b.type === "h2") break;
    if (b.type === "h3") {
      if (current) faqs.push(current);
      current = { q: b.text, a: "" };
    } else if (current && b.type === "p") {
      current.a = current.a ? `${current.a} ${b.text}` : b.text;
    }
  }
  if (current) faqs.push(current);
  return faqs.length ? { faqs, body: blocks.slice(0, start) } : { faqs: [], body: blocks };
}

export function rowToPost(row: Row): BlogPost {
  const all = toBlocks(row.content);
  const { faqs, body } = faqsFrom(all);
  const paragraphs = body.filter((b): b is Extract<ContentBlock, { type: "p" }> => b.type === "p");
  const date = (row.published_at ?? row.created_at).slice(0, 10);
  const words = stripTags(row.content).split(/\s+/).filter(Boolean).length;
  const summary = row.seo_description ?? row.excerpt ?? paragraphs[0]?.text ?? row.title;
  return {
    slug: row.slug,
    title: row.title,
    seoTitle: row.seo_title ?? row.title,
    metaDescription: summary,
    categorySlug: DEFAULT_CATEGORY,
    authorSlug: DEFAULT_AUTHOR,
    datePublished: date,
    dateModified: date,
    readingTimeMin: Math.max(1, Math.round(words / 200)),
    hero: row.cover_image
      ? { ...DEFAULT_HERO, src: row.cover_image, alt: row.title }
      : { ...DEFAULT_HERO, alt: row.title },
    excerpt: row.excerpt ?? summary,
    keywords: [],
    wordCount: words,
    tldr: [],
    directAnswer: paragraphs[0]?.text ?? summary,
    body: paragraphs.length > 1 ? body.slice(body.indexOf(paragraphs[0]) + 1) : body,
    faqs,
    whatThisMeans: paragraphs[paragraphs.length - 1]?.text ?? "",
    related: [],
    sources: [],
  };
}
