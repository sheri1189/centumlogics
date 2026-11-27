import { TriangleAlert } from "lucide-react";
import { notFound } from "next/navigation";
import { FeatureGrid, Flow, ServiceCard } from "@/components/sections/cards";
import { CtaBanner, CtaButtons, Heading, PageHero, Section } from "@/components/sections/primitives";
import { getIndustry, industries } from "@/data/industries";
import { getService } from "@/data/services";
import { pageMeta } from "@/lib/metadata";

export const dynamicParams = false;
export const generateStaticParams = () => industries.map((i) => ({ slug: i.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const i = getIndustry((await params).slug);
  return i ? pageMeta(`AI for ${i.name}`, `${i.headline}. ${i.teaser}`, `/industries/${i.slug}`) : {};
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const industry = getIndustry((await params).slug);
  if (!industry) notFound();

  return (
    <>
      <PageHero icon={industry.icon} eyebrow={industry.name} title={industry.headline} text={industry.teaser}>
        <CtaButtons />
      </PageHero>
      <Section className="bg-surface">
        <Heading eyebrow="Challenges" title="What slows teams down" />
        <ul className="grid gap-4 md:grid-cols-3">
          {industry.challenges.map((c) => <li key={c} className="rounded-2xl border bg-card p-6"><TriangleAlert aria-hidden className="mb-4 size-6 text-accent" />{c}</li>)}
        </ul>
      </Section>
      <Section>
        <Heading eyebrow="AI use cases" title="Where AI can help" />
        <FeatureGrid items={industry.useCases} />
      </Section>
      <Section className="bg-surface">
        <Heading eyebrow="Example workflow" title="How it flows" />
        <Flow steps={industry.workflow} />
      </Section>
      <Section>
        <Heading eyebrow="Services" title="What we would use" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industry.services.map((slug, i) => <ServiceCard key={slug} service={getService(slug)!} index={i} />)}
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
