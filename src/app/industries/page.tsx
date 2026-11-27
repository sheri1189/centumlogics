import { Building2 } from "lucide-react";
import { IndustryCard } from "@/components/sections/cards";
import { CtaBanner, PageHero, Section } from "@/components/sections/primitives";
import { industries } from "@/data/industries";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Industries", "AI and software use cases for healthcare, real estate, retail, education, logistics and service businesses.", "/industries");

export default function Industries() {
  return (
    <>
      <PageHero icon={Building2} eyebrow="Industries" title="AI that speaks your industry's language" text="Different fields, different bottlenecks. See where automation can help yours." />
      <Section>
        <h2 className="sr-only">All industries</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i, n) => <IndustryCard key={i.slug} industry={i} index={n} />)}
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
