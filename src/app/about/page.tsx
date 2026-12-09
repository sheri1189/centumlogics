import { ArrowRight, Building2, Check, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { PromiseCards, Timeline } from "@/components/sections/cards";
import { CountUp, Reveal } from "@/components/sections/motion";
import { CtaBanner, CtaButtons, Heading, PageHero, Section } from "@/components/sections/primitives";
import { milestones, pillars, purpose, team, values } from "@/data/company";
import { processSteps, stats } from "@/data/home";
import { industries } from "@/data/industries";
import { company } from "@/data/site";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("About", "11 years of building software, now AI-native. Meet Centumlogics in Faisalabad.", "/about");

export default function About() {
  return (
    <>
      <PageHero icon={Building2} eyebrow="About Centumlogics" title={<>{company.years} years of shipping software, <span className="text-gradient">now building digital workers</span></>} text={`We are a software company in Faisalabad that has served ${company.clients}+ clients. Today our focus is AI that takes real tasks off your team, backed by the engineering to keep it running.`}>
        <CtaButtons secondary={{ label: "See Our Services", href: "/services" }} />
      </PageHero>

      <section aria-label="Company numbers" className="border-t bg-surface py-14">
        <dl className="container-x grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">{s.label}</dt>
              <dd className="font-heading text-5xl font-semibold text-accent"><CountUp value={s.value} suffix={s.suffix} /></dd>
            </div>
          ))}
        </dl>
      </section>

      <Section>
        <Heading eyebrow="What we do" title="Two crafts, one team" text="AI is only as useful as the systems around it, so we build both." />
        <div className="grid gap-4 md:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1} className="h-full">
              <div className="card-hover flex h-full flex-col rounded-2xl border bg-card p-8">
                <p.icon aria-hidden className="size-9 text-accent" />
                <h3 className="mt-6 text-2xl font-semibold">{p.title}</h3>
                <p className="mt-3 text-muted-foreground">{p.text}</p>
                <ul className="mt-5 flex-1 space-y-2">
                  {p.points.map((point) => <li key={point} className="flex gap-3"><Check aria-hidden className="mt-0.5 size-5 shrink-0 text-highlight" /> {point}</li>)}
                </ul>
                <Link href={p.href} className="mt-6 inline-flex items-center gap-2 text-accent">{p.cta} <ArrowRight aria-hidden className="size-4" /></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-surface">
        <Heading eyebrow="Our story" title="From web pages to digital workers" />
        <Timeline steps={milestones} />
      </Section>

      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          {purpose.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1} className="h-full">
              <div className="spotlight h-full rounded-3xl border bg-card bg-glow p-8 md:p-10">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{p.title}</h2>
                <p className="mt-5 font-heading text-2xl leading-snug md:text-3xl">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-surface">
        <Heading eyebrow="Values" title={<>What working with us <span className="text-gradient">is like</span></>} />
        <PromiseCards items={values} columns={2} />
      </Section>

      <Section>
        <Heading eyebrow="How we work" title="Four stages you can follow" />
        <Timeline steps={processSteps} />
      </Section>

      <Section className="bg-surface">
        <Heading eyebrow="Who we help" title="Industries we focus on" />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <li key={i.slug}>
              <Link href={`/industries/${i.slug}`} className="card-hover flex items-center gap-4 rounded-xl border bg-card p-5">
                <i.icon aria-hidden className="size-6 text-accent" /> {i.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {team.length > 0 && (
        <Section>
          <Heading eyebrow="Team" title="The people behind the work" />
          <ul className="grid gap-4 sm:grid-cols-3">
            {team.map((t) => (
              <li key={t.name} className="rounded-2xl border p-8 text-center">
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section>
        <Heading eyebrow="Visit" title="Where to find us" />
        <address className="grid gap-4 not-italic md:grid-cols-3">
          {[
            { icon: MapPin, label: company.address, href: company.mapHref },
            { icon: Phone, label: company.phone, href: company.phoneHref },
            { icon: Mail, label: company.email, href: `mailto:${company.email}` },
          ].map((c) => (
            <a key={c.href} href={c.href} className="card-hover flex gap-4 rounded-2xl border bg-card p-6">
              <c.icon aria-hidden className="size-6 shrink-0 text-accent" /> <span className="min-w-0 break-words">{c.label}</span>
            </a>
          ))}
        </address>
      </Section>

      <CtaBanner />
    </>
  );
}
