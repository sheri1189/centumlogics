import Link from "next/link";
import { notFound } from "next/navigation";
import { Chips, FeatureGrid, ServiceCard, Timeline } from "@/components/sections/cards";
import { FaqList } from "@/components/sections/faq";
import { CtaBanner, CtaButtons, Heading, JsonLd, PageHero, Section } from "@/components/sections/primitives";
import { categoryLabels, getService, services } from "@/data/services";
import { StatusBadge } from "@/components/sections/status-badge";
import { company } from "@/data/site";
import { getEntries } from "@/lib/content";
import { pageMeta } from "@/lib/metadata";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  return s ? pageMeta(s.title, s.subheadline, `/services/${s.slug}`) : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.subheadline, provider: { "@type": "Organization", name: company.name, url: company.url } }} />
      <PageHero icon={s.icon} eyebrow={categoryLabels[s.category]} title={s.headline} text={s.subheadline}>
        <CtaButtons secondary={{ label: "Request a Quote", href: "/request-a-quote" }} />
      </PageHero>
      <Section className="bg-surface">
        <Heading eyebrow="The problem" title="Sound familiar?" />
        <FeatureGrid items={s.pains} />
      </Section>
      <Section>
        <Heading eyebrow="The solution" title="What we build" text={s.solution} />
        <FeatureGrid items={s.features} />
      </Section>
      <Section className="bg-surface">
        <Heading eyebrow="How it works" title="From idea to running system" />
        <Timeline steps={s.steps} />
      </Section>
      <Section>
        <Heading eyebrow="Use cases" title="Where it helps" />
        <FeatureGrid items={s.useCases} />
        <h2 className="mb-5 mt-16 text-xl font-semibold">Technology we use</h2>
        <Chips items={s.tech} />
        <ul className="mt-10 grid gap-4 empty:hidden md:grid-cols-2">
          {getEntries("work").filter((w) => w.services?.includes(s.slug)).map((w) => (
            <li key={w.slug}>
              <Link href={`/work/${w.slug}`} className="card-hover block h-full rounded-2xl border border-accent/40 bg-card p-6">
                <span className="font-mono text-xs uppercase tracking-widest text-accent">A project we built</span>
                {w.status && <StatusBadge status={w.status} className="ml-3" />}
                <span className="mt-2 block font-heading text-xl font-semibold">{w.title}</span>
                <span className="mt-2 block text-sm text-muted-foreground">{w.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section className="bg-surface">
        <Heading center eyebrow="FAQ" title={`${s.title} questions`} />
        <FaqList faqs={s.faqs} />
      </Section>
      <Section>
        <Heading eyebrow="Related" title="Often paired with" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.related.map((slug, i) => <ServiceCard key={slug} service={getService(slug)!} index={i} />)}
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
