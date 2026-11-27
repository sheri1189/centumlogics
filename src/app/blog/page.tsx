import { Newspaper } from "lucide-react";
import { FilterList } from "@/components/sections/filter-list";
import { CtaBanner, PageHero, Section } from "@/components/sections/primitives";
import { formatDate, getEntries } from "@/lib/content";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Blog", "Plain-language AI and automation advice for business owners.", "/blog");

export default function Blog() {
  const items = getEntries("blog").map((p) => ({
    href: `/blog/${p.slug}`,
    title: p.title,
    summary: p.summary,
    meta: `${p.category} · ${p.readingTime} min · ${formatDate(p.date)}`,
    tags: [p.category!],
  }));
  return (
    <>
      <PageHero icon={Newspaper} eyebrow="Blog" title="AI, explained for business owners" text="Practical guidance without the hype." />
      <Section><FilterList items={items} search /></Section>
      <CtaBanner title="Have a process in mind?" text="Tell us about it and we will say which of these ideas apply to you." />
    </>
  );
}
