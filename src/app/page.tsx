import { PageIcon, TextIcon } from "@/components/sections/icons";
import { ArrowRight, Check, X, Bot, Code2 } from "lucide-react";
import Link from "next/link";
import { IndustryCard, PromiseCards, ServiceCard, Timeline } from "@/components/sections/cards";
import { FaqList } from "@/components/sections/faq";
import { CountUp, Reveal } from "@/components/sections/motion";
import { Orbit } from "@/components/sections/orbit";
import { Hero } from "@/components/sections/hero";
import { CtaBanner, Eyebrow, Heading, JsonLd, Section } from "@/components/sections/primitives";
import { AssistantButton } from "@/components/site/assistant-button";
import { StatusBadge } from "@/components/sections/status-badge";
import { LaptopThumb } from "@/components/sections/laptop-mockup";
import { PhoneThumb } from "@/components/sections/phone-mockup";
import { WorkflowArt } from "@/components/sections/workflow-art";
import { QuestionChips } from "@/components/site/question-chips";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { beforeAfter, faqs, processSteps, stats, techStack, testimonials, whyUs } from "@/data/home";
import { industries } from "@/data/industries";
import { categoryLabels, servicesIn, type Category } from "@/data/services";
import { company } from "@/data/site";
import { getEntries } from "@/lib/content";

const categories: Category[] = ["ai", "software"];

export default function Home() {
  const [featured, ...rest] = servicesIn("ai");
  const work = getEntries("work").slice(0, 3);

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfessionalService", name: company.name, url: company.url, email: company.email, telephone: company.phone, address: { "@type": "PostalAddress", streetAddress: "Meezan Executive Tower", addressLocality: "Faisalabad", addressCountry: "PK" } }} />

      <Hero />

      <section aria-label="Technologies we use" className="marquee overflow-hidden border-y bg-surface py-5 motion-reduce:overflow-x-auto">
        <div className="animate-marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-14 pr-14 font-mono text-sm text-muted-foreground">
              {techStack.map((t) => <li key={t} className="flex items-center gap-2 whitespace-nowrap transition hover:text-accent"><TextIcon text={t} className="size-4 text-highlight" /> {t}</li>)}
            </ul>
          ))}
        </div>
      </section>

      <section aria-label="Company numbers" className="py-16">
        <dl className="container-x grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground"><TextIcon text={s.label} className="mx-auto mb-2 size-5 text-highlight" />{s.label}</dt>
              <dd className="font-heading text-5xl font-semibold text-accent md:text-6xl"><CountUp value={s.value} suffix={s.suffix} /></dd>
            </div>
          ))}
        </dl>
      </section>

      <Section>
        <Heading eyebrow="What our AI can do for you" title={<>Six kinds of help, <span className="text-gradient">one goal: less busywork</span></>} text="Start with a single assistant or connect several into one system." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Reveal className="md:col-span-2 lg:row-span-2">
            <Link href={`/services/${featured.slug}`} className="card-hover flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-card bg-glow p-8">
              <div>
                <featured.icon aria-hidden className="size-9 text-accent" />
                <h3 className="mt-6 text-3xl font-semibold">{featured.title}</h3>
                <p className="mt-3 max-w-md text-muted-foreground">{featured.short} They follow your rules and ask before doing anything sensitive.</p>
              </div>
              <ol className="mt-10 grid grid-cols-2 gap-2 font-mono text-xs sm:grid-cols-4">
                {["Read", "Decide", "Act", "Report"].map((s, i) => (
                  <li key={s} className="animate-float rounded-lg border bg-muted px-3 py-4 text-center" style={{ animationDelay: `${i * 0.6}s` }}>{s}</li>
                ))}
              </ol>
            </Link>
          </Reveal>
          {rest.map((s, i) => <ServiceCard key={s.slug} service={s} index={i + 1} />)}
        </div>
      </Section>

      <Section className="bg-surface">
        <Heading center eyebrow="The difference" title="The same Tuesday, two ways" text="What changes when routine steps no longer wait for a person." />
        <div className="grid gap-4 md:grid-cols-2">
          {([["Done by hand", beforeAfter.before, false], ["With digital workers", beforeAfter.after, true]] as const).map(([title, list, good]) => (
            <Reveal key={title} className="h-full">
              <div className={`spotlight h-full rounded-2xl border p-7 ${good ? "border-accent/50 bg-card" : "bg-background"}`}>
                <h3 className={`text-xl font-semibold ${good ? "text-accent" : "text-muted-foreground"}`}>{title}</h3>
                <ul className="mt-5 space-y-3">
                  {list.map((line) => (
                    <li key={line} className="flex gap-3">
                      {good ? <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" /> : <X aria-hidden className="mt-0.5 size-5 shrink-0 text-muted-foreground" />}
                      <span className={good ? "" : "text-muted-foreground"}>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <Heading center eyebrow="Services" title="Intelligence on top, dependable software below" />
        <Tabs defaultValue="ai" className="items-center gap-10">
          <TabsList className="h-11! p-1">
            {categories.map((c) => <TabsTrigger key={c} value={c} className="px-4">{c === "ai" ? <Bot aria-hidden /> : <Code2 aria-hidden />} {categoryLabels[c]}</TabsTrigger>)}
          </TabsList>
          {categories.map((c) => (
            <TabsContent key={c} value={c} className="w-full">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {servicesIn(c).map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Section>

      <Section className="bg-surface">
        <Heading eyebrow="How we work" title="How a project moves" />
        <Timeline steps={processSteps} />
      </Section>

      <Section>
        <Heading center eyebrow="The Centum AI cycle" title={<>Built to be <span className="text-gradient">improved, not abandoned</span></>} text="Select a stage to see what happens in it." />
        <Orbit />
        <p className="mt-10 text-center">
          <Link href="/ai-ecosystem" className="inline-flex items-center gap-2 text-accent"><PageIcon href="/ai-ecosystem" className="size-4" /> Explore the AI Ecosystem <ArrowRight aria-hidden className="size-4" /></Link>
        </p>
      </Section>

      <Section className="bg-surface">
        <Heading eyebrow="Why Centumlogics" title={<>What you can <span className="text-gradient">hold us to</span></>} text="Six commitments that shape every project we take on." />
        <PromiseCards items={whyUs} />
      </Section>

      <Section>
        <Heading eyebrow="Industries" title="Pick your kind of business" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => <IndustryCard key={ind.slug} industry={ind} index={i} />)}
        </div>
      </Section>

      <Section className="bg-surface">
        <Heading eyebrow="Featured work" title="What we have built" text="An AI receptionist, a document platform and a voice-first mobile app we have built." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {work.map((w) => (
            <Link key={w.slug} href={`/work/${w.slug}`} className="card-hover flex flex-col overflow-hidden rounded-2xl border bg-card">
              {w.laptopThumb ? (
                <LaptopThumb src={w.laptopThumb} alt={`${w.title} website`} className="border-b" />
              ) : w.phoneThumb ? (
                <PhoneThumb src={w.phoneThumb} alt={`${w.title} app screen`} className="border-b" />
              ) : (
                w.visual && <WorkflowArt nodes={w.visual} title={w.title} className="border-b" />
              )}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap gap-2">
                  <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">{w.category}</span>
                  {w.status && <StatusBadge status={w.status} />}
                </div>
                <h3 className="mt-4 text-xl font-semibold">{w.title}</h3>
                <p className="mt-3 flex-1 text-sm text-muted-foreground">{w.summary}</p>
                <span className="mt-5 flex items-center gap-2 text-sm text-accent">View case study <ArrowRight aria-hidden className="size-4" /></span>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-10 text-center">
          <Link href="/work" className="inline-flex items-center gap-2 text-accent">See all our work <ArrowRight aria-hidden className="size-4" /></Link>
        </p>
      </Section>

      <Section>
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold md:text-4xl">Try our AI</h2>
          <p className="my-5 text-muted-foreground">Tap a question and Centum AI answers it, or use it to book a consultation.</p>
          <QuestionChips ids={["automate", "price", "data", "time"]} />
          <AssistantButton className="mt-7" />
        </Reveal>
      </Section>

      {testimonials.length > 0 && (
        <Section>
          <Eyebrow>Testimonials</Eyebrow>
          <h2 className="mb-8 text-3xl font-semibold">What clients say</h2>
          <ul className="flex snap-x gap-4 overflow-x-auto pb-4">
            {testimonials.map((t) => (
              <li key={t.name} className="w-80 shrink-0 snap-start rounded-2xl border bg-card p-6">
                <blockquote>{t.quote}</blockquote>
                <p className="mt-4 text-sm text-muted-foreground">{t.name}, {t.role}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section className="bg-surface">
        <Heading center eyebrow="FAQ" title="Straight answers first" />
        <FaqList faqs={faqs} />
      </Section>

      <CtaBanner />
    </>
  );
}
