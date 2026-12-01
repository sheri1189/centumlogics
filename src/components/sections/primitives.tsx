import { PageIcon } from "@/components/sections/icons";
import { ArrowRight, ExternalLink, Sparkles, type LucideIcon, Bot, CalendarCheck, Check, MessageCircle, Workflow } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Reveal } from "./motion";
import { Network } from "./network";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p data-eyebrow className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
      <span aria-hidden className="h-0.5 w-2.5 rounded-full bg-accent" />
      {children}
    </p>
  );
}

export function Section({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("section-art border-t py-20 md:py-28", className)}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function Heading({ eyebrow, title, text, center }: { eyebrow: string; title: React.ReactNode; text?: string; center?: boolean }) {
  return (
    <Reveal className={cn("mb-12 max-w-2xl", center && "mx-auto text-center [&>p:first-child]:justify-center")}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-3xl font-semibold leading-tight text-balance md:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-lg text-muted-foreground">{text}</p>}
    </Reveal>
  );
}

export function CtaButtons({
  primary = { label: "Book a Free AI Consultation", href: "/contact" },
  secondary,
  center,
}: {
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  center?: boolean;
}) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row", center && "justify-center")}>
      <Button asChild size="xl">
        <Link href={primary.href}><PageIcon href={primary.href} /> {primary.label} <ArrowRight aria-hidden /></Link>
      </Button>
      {secondary && (
        <Button asChild size="xl" variant="outline">
          {secondary.href.startsWith("http") ? (
            <a href={secondary.href} target="_blank" rel="noopener"><ExternalLink aria-hidden /> {secondary.label}</a>
          ) : (
            <Link href={secondary.href}><PageIcon href={secondary.href} /> {secondary.label}</Link>
          )}
        </Button>
      )}
    </div>
  );
}

export function PageHero({ eyebrow, title, text, children, icon: Icon = Sparkles, aside }: { eyebrow: string; title: React.ReactNode; text: string; children?: React.ReactNode; icon?: LucideIcon; aside?: React.ReactNode }) {
  return (
    <section className="section-art pb-20 pt-36 md:pt-44">
      <div aria-hidden className="absolute inset-0 -z-10 bg-glow" />
      <Network density={0.8} />
      <div className={`container-x grid animate-rise items-center gap-12 ${aside ? "lg:grid-cols-[1fr_30rem]" : "lg:grid-cols-[1fr_18rem]"}`}>
        <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] text-balance md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{text}</p>
        {children && <div className="mt-8">{children}</div>}
        </div>
        {aside ?? (
        <div aria-hidden className="relative mx-auto hidden size-72 place-items-center lg:grid">
          <div className="animate-orbit absolute inset-0 rounded-full border border-dashed border-accent/40">
            <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-accent shadow-[0_0_20px_var(--accent)]" />
          </div>
          <div className="animate-orbit absolute inset-10 rounded-full border [animation-direction:reverse] [animation-duration:30s]">
            <span className="absolute -bottom-1 left-1/2 size-2 rounded-full bg-highlight" />
          </div>
          <div className="animate-float grid size-32 place-items-center rounded-3xl border border-accent/40 bg-card shadow-[0_0_80px_var(--glow)]">
            <Icon className="size-12 text-accent" />
          </div>
        </div>
        )}
      </div>
    </section>
  );
}

const ctaIcons = [
  { icon: Bot, place: "left-[6%] top-10" },
  { icon: MessageCircle, place: "left-[12%] bottom-12" },
  { icon: CalendarCheck, place: "right-[7%] top-14" },
  { icon: Workflow, place: "right-[13%] bottom-10" },
];

export function CtaBanner({
  title = "Let's put AI to work in your business.",
  text = "Tell us the task that eats your team's time. We will tell you honestly what can be automated.",
  primary = { label: "Request a Quote", href: "/request-a-quote" },
  secondary,
}: { title?: string; text?: string; primary?: { label: string; href: string }; secondary?: { label: string; href: string } }) {
  return (
    <Section>
      <Reveal>
        <div className="spotlight relative isolate overflow-hidden rounded-3xl border border-highlight/20 bg-linear-to-br from-primary via-surface to-background px-6 py-16 text-center shadow-[0_30px_100px_var(--glow-teal)] md:px-16 md:py-20">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[url('/art/terrain.webp')] bg-cover bg-bottom opacity-60" />
          <span aria-hidden className="absolute inset-x-16 top-0 h-px bg-linear-to-r from-transparent via-accent to-transparent" />
          {ctaIcons.map((c, i) => (
            <span key={c.place} aria-hidden className={`animate-float absolute hidden size-14 place-items-center rounded-2xl border bg-card/70 text-accent backdrop-blur lg:grid ${c.place}`} style={{ animationDelay: `${i * 0.9}s` }}>
              <c.icon className="size-6" />
            </span>
          ))}
          <p className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border bg-background/60 px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-accent">
            <Sparkles aria-hidden className="size-3.5" /> Next step
          </p>
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold text-balance md:text-5xl">{title}</h2>
          <p className="mx-auto mb-8 mt-5 max-w-xl text-muted-foreground">{text}</p>
          <CtaButtons center primary={primary} secondary={secondary ?? (primary.href === "/contact" ? { label: "Request a Quote", href: "/request-a-quote" } : { label: "Contact Us", href: "/contact" })} />
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {["Free first consultation", "Scope agreed in writing", "Human approval built in"].map((point) => (
              <li key={point} className="flex items-center gap-2"><Check aria-hidden className="size-4 text-accent" /> {point}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
