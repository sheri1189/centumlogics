import { ArrowRight, Briefcase, CalendarCheck, CircleCheck, ExternalLink } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeviceShowcase } from "@/components/mockups/DeviceShowcase";
import { Chips } from "@/components/sections/cards";
import { Stages, StepDiagram } from "@/components/sections/case-study";
import { MobileSections, PhoneHero } from "@/components/sections/mobile-sections";
import { PageIcon } from "@/components/sections/icons";
import { CtaBanner, CtaButtons, Heading, JsonLd, PageHero, Section } from "@/components/sections/primitives";
import { ProductCover, ProductSections } from "@/components/sections/product-sections";
import { Button } from "@/components/ui/button";
import { ShowcaseHero, ShowcaseSections } from "@/components/sections/showcase-sections";
import { StatusBadge } from "@/components/sections/status-badge";
import { WorkflowArt } from "@/components/sections/workflow-art";
import { getService } from "@/data/services";
import { company } from "@/data/site";
import { getEntries, getEntry, pngSize } from "@/lib/content";
import { pageMeta } from "@/lib/metadata";

export const dynamicParams = false;
export const generateStaticParams = () => getEntries("work").map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const e = getEntry("work", (await params).slug);
  if (!e) return {};
  const meta = pageMeta(e.seoTitle ?? e.title, e.seoDescription ?? e.summary, `/work/${e.slug}`);
  // A hand-written SEO title is used as it is, without the site name appended.
  return { ...meta, title: e.seoTitle ? { absolute: e.seoTitle } : meta.title, twitter: { card: "summary_large_image" } };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = getEntries("work");
  const index = all.findIndex((e) => e.slug === slug);
  if (index < 0) notFound();
  const entry = all[index];
  const next = all.length > 1 ? all[(index + 1) % all.length] : undefined;
  const { default: Body } = await import(`@/content/work/${slug}.mdx`);
  const heroSize = entry.heroScreen ? pngSize(entry.heroScreen.src) : null;
  const heroScreen = entry.heroScreen && heroSize ? { src: entry.heroScreen.src, alt: entry.heroScreen.alt, full: [{ src: entry.heroScreen.src, ...heroSize }] } : null;

  return (
    <>
      <PageHero icon={Briefcase} aside={entry.heroPhones ? <PhoneHero screens={entry.heroPhones} /> : entry.showcaseHero ? <ShowcaseHero entry={entry} /> : heroScreen ? <DeviceShowcase laptop={heroScreen} phones={[]} priority /> : undefined} eyebrow={[entry.category, entry.subcategory, entry.industry].filter(Boolean).join(" · ")} title={entry.title} text={entry.summary}>
        {entry.status && <StatusBadge status={entry.status} full className="mb-4" />}
        <p className="mb-6 text-sm text-muted-foreground">
          Client: {entry.client}
          {entry.industrySlug && <> · <Link href={`/industries/${entry.industrySlug}`} className="text-accent underline">{entry.industry}</Link></>}
        </p>
        {entry.liveUrl ? (
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="xl"><a href={entry.liveUrl} target="_blank" rel="noopener"><ExternalLink aria-hidden /> {entry.liveButton ?? "Visit live product"}<span className="sr-only"> (opens in a new tab)</span></a></Button>
            <Button asChild size="xl" variant="outline"><Link href="/contact"><CalendarCheck aria-hidden /> {entry.ctaLabel}</Link></Button>
          </div>
        ) : (
          <CtaButtons primary={entry.heroCta ? { label: entry.heroCta, href: "/contact" } : { label: "Request a Quote", href: "/request-a-quote" }} />
        )}
      </PageHero>
      {entry.liveUrl && (
        <JsonLd data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: entry.liveName, applicationCategory: "BusinessApplication", operatingSystem: "Web", url: entry.liveUrl, description: entry.summary, creator: { "@type": "Organization", name: company.name, url: company.url } }} />
      )}
      <ProductCover entry={entry} />

      {entry.visual && (
        <Section>
          <Heading eyebrow="The workflow" title="How it connects" text={entry.visualText ?? "A simplified diagram of the n8n workflow."} />
          <WorkflowArt nodes={entry.visual} title={entry.title} className="mx-auto max-w-3xl rounded-3xl border shadow-[0_30px_100px_var(--glow-teal)]" />
        </Section>
      )}

      {entry.steps && (
        <Section>
          <Heading eyebrow="Step by step" title={entry.stepsTitle ?? "Workflow at a glance"} />
          {entry.modules && (
            <ul className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {entry.modules.map((m) => (
                <li key={m.key} className="card-hover rounded-2xl border bg-card p-6">
                  <span className="grid size-11 place-items-center rounded-xl bg-primary font-heading text-xl font-bold text-accent">{m.key}</span>
                  <h3 className="mt-4 text-lg font-semibold">{m.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{m.text}</p>
                </li>
              ))}
            </ul>
          )}
          <StepDiagram groups={entry.steps} />
        </Section>
      )}

      {entry.stages && (
        <Section className="bg-surface">
          <Heading eyebrow="Escalation" title="Three stages, one tone at a time" />
          <Stages stages={entry.stages} />
        </Section>
      )}

      <ProductSections entry={entry} />
      <MobileSections entry={entry} />
      <ShowcaseSections entry={entry} />

      <Section className="bg-surface">
        <div className="grid gap-12 lg:grid-cols-[1fr_20rem]">
          <article className="prose-brand min-w-0 max-w-2xl"><Body /></article>
          <aside className="h-fit space-y-8">
            {entry.role && (
              <div>
                <h2 className="mb-3 font-semibold">Our role</h2>
                <p className="text-sm text-muted-foreground">{entry.role}</p>
              </div>
            )}
            {entry.results && (
            <div>
              <h2 className="mb-3 font-semibold">{entry.resultsTitle ?? "Results"}</h2>
              <ul className="space-y-2">
                {entry.results?.map((r) => <li key={r} className="flex gap-3 rounded-lg border bg-card px-4 py-3 text-sm"><CircleCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" /> {r}</li>)}
              </ul>
              {entry.resultsNote && <p className="mt-3 text-sm italic text-muted-foreground">{entry.resultsNote}</p>}
            </div>
            )}
            <div>
              <h2 className="mb-3 font-semibold">Tech stack</h2>
              <Chips items={entry.stack ?? []} />
            </div>
            <div>
              <h2 className="mb-3 font-semibold">Services used</h2>
              <ul className="space-y-2 text-sm">
                {entry.services?.map((s) => (
                  <li key={s}><Link href={`/services/${s}`} className="flex items-center gap-2 hover:text-accent"><PageIcon href={`/services/${s}`} className="size-4 text-highlight" /> {getService(s)?.title}</Link></li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
        {next && <Link href={`/work/${next.slug}`} className="mt-14 inline-flex items-center gap-2 text-accent">Next: {next.title} <ArrowRight aria-hidden className="size-4" /></Link>}
      </Section>
      {entry.roadmap && (
        <Section>
          <Heading eyebrow="Roadmap" title="What's next: the full COD Store Autopilot" text="These modules are planned and not built yet." />
          <ul className="grid gap-4 sm:grid-cols-2">
            {entry.roadmap.map((r) => (
              <li key={r.title} className="card-hover rounded-2xl border border-dashed bg-card p-6">
                <span className="rounded-full border px-3 py-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">Planned</span>
                <h3 className="mt-4 text-lg font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}
      <CtaBanner
        title={entry.ctaTitle ?? "Have a task like this?"}
        text={entry.ctaText ?? "Tell us the steps you repeat today and we will say which of them can run on their own."}
        primary={entry.ctaLabel ? { label: entry.ctaLabel, href: "/contact" } : undefined}
        secondary={entry.liveUrl ? { label: `Visit ${entry.liveName}`, href: entry.liveUrl } : undefined}
      />
    </>
  );
}
