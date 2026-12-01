import { Briefcase } from "lucide-react";
import { FilterList } from "@/components/sections/filter-list";
import { CtaBanner, PageHero, Section } from "@/components/sections/primitives";
import { workCategories } from "@/data/work";
import { getService } from "@/data/services";
import { getEntries } from "@/lib/content";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Our Work", "Projects Centumlogics has built and tested, including AI automation.", "/work");

export default function Work() {
  const items = getEntries("work").map((w) => ({
    href: `/work/${w.slug}`,
    title: w.title,
    summary: w.summary,
    category: w.category,
    status: w.status,
    visual: w.visual,
    phone: w.phoneThumb,
    laptop: w.laptopThumb,
    meta: w.industry ?? "",
    tags: [w.industry, ...(w.services ?? []).map((s) => getService(s)?.title)].filter((t): t is string => !!t),
  }));
  return (
    <>
      <PageHero icon={Briefcase} eyebrow="Our work" title="Projects we have built and tested" text="The problem each one solves, how it works step by step and what it delivers." />
      <Section><FilterList items={items} categories={[...workCategories]} /></Section>
      <CtaBanner />
    </>
  );
}
