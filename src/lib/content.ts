import fs from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import matter from "gray-matter";

export type Entry = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  category?: string;
  subcategory?: string;
  author?: string;
  industry?: string;
  services?: string[];
  stack?: string[];
  visual?: { icon: string; label: string }[];
  results?: string[];
  client?: string;
  order?: number;
  resultsNote?: string;
  steps?: { title?: string; items: string[] }[];
  stages?: { name: string; days: number }[];
  ctaTitle?: string;
  ctaLabel?: string;
  status?: string;
  featured?: boolean;
  industrySlug?: string;
  resultsTitle?: string;
  modules?: { key: string; title: string; text: string }[];
  roadmap?: { title: string; text: string }[];
  readingTime: number;
  toc: { id: string; text: string }[];
};

type Kind = "blog" | "work";
const dir = (kind: Kind) => path.join(process.cwd(), "src", "content", kind);

export function getEntries(kind: Kind): Entry[] {
  return fs
    .readdirSync(dir(kind))
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir(kind), file), "utf8"));
      const slugger = new GithubSlugger();
      return {
        ...(data as Omit<Entry, "slug" | "readingTime" | "toc">),
        date: String(data.date),
        slug: file.replace(/\.mdx$/, ""),
        readingTime: Math.max(1, Math.round(content.split(/\s+/).length / 200)),
        toc: [...content.matchAll(/^## (.+)$/gm)].map((m) => ({ text: m[1].trim(), id: slugger.slug(m[1].trim()) })),
      };
    })
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.date.localeCompare(a.date) || (b.order ?? 0) - (a.order ?? 0));
}

export const getEntry = (kind: Kind, slug: string) => getEntries(kind).find((e) => e.slug === slug);

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
