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
  visualText?: string;
  stepsTitle?: string;
  // Product case studies
  seoTitle?: string;
  seoDescription?: string;
  liveUrl?: string;
  liveName?: string;
  ogImage?: string;
  cover?: string;
  coverAlt?: string;
  role?: string;
  features?: { title: string; text: string }[];
  setup?: { title: string; text: string }[];
  trust?: { title: string; text: string }[];
  platform?: string;
  screens?: { group: string; src: string; alt: string; caption: string }[];
  ctaText?: string;
  liveButton?: string;
  /** Hero button label when there is no live product link (goes to /contact). */
  heroCta?: string;
  /** One screenshot shown in a laptop in the hero (for products without a showcaseHero). */
  heroScreen?: { src: string; alt: string };
  imageSet?: string;
  featuresTitle?: string;
  trustTitle?: string;
  pipelineTitle?: string;
  showcaseHero?: { laptop: string; laptopAlt: string; phone?: string; phoneAlt?: string };
  showcase?: { eyebrow: string; title: string; text?: string; layout: "row" | "grid"; items: { type: "laptop" | "phone" | "menu"; image: string; alt: string; caption: string }[] }[];
  architecture?: { flow: string[]; parts: { title: string; text: string }[] };
  // Mobile app case studies
  phoneThumb?: string;
  laptopThumb?: string;
  heroPhones?: { src: string; alt: string }[];
  pipeline?: { title: string; text: string }[];
  appFeatures?: { title: string; points: string[]; screens: { src: string; alt: string }[] }[];
  highlights?: string[];
  phoneGallery?: { src: string; alt: string; caption: string }[];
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

/** Size of a PNG in public/, or null when the file is missing or is not really a PNG. */
export function pngSize(src: string) {
  const file = path.join(process.cwd(), "public", src);
  if (!fs.existsSync(file)) return null;
  const header = fs.readFileSync(file).subarray(0, 24);
  if (header.length < 24 || header.toString("latin1", 1, 4) !== "PNG") return null;
  return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
}

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
