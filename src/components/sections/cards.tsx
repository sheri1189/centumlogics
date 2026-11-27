import { TextIcon } from "@/components/sections/icons";
import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { Industry } from "@/data/industries";
import type { Service } from "@/data/services";
import { Reveal } from "./motion";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <Link href={`/services/${service.slug}`} className="card-hover group flex h-full flex-col rounded-2xl border bg-card p-6">
        <span className="flex items-center justify-between">
          <service.icon className="size-7 text-accent" aria-hidden />
          <span aria-hidden className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
        </span>
        <h3 className="mt-6 text-lg font-semibold">{service.title}</h3>
        <p className="mt-2 flex-1 text-sm text-muted-foreground">{service.short}</p>
        <span className="mt-5 flex items-center gap-1.5 text-sm text-accent">Learn more <ArrowRight aria-hidden className="size-4 transition group-hover:translate-x-1" /></span>
      </Link>
    </Reveal>
  );
}

export function IndustryCard({ industry, index }: { industry: Industry; index: number }) {
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <Link href={`/industries/${industry.slug}`} className="card-hover block h-full rounded-2xl border bg-card p-6">
        <industry.icon className="size-7 text-highlight" aria-hidden />
        <h3 className="mt-5 text-lg font-semibold">{industry.name}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{industry.teaser}</p>
      </Link>
    </Reveal>
  );
}

export function FeatureGrid({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]">
      {items.map((item, i) => (
        <li key={item.title}>
          <Reveal delay={(i % 3) * 0.08} className="card-hover h-full rounded-2xl border bg-card p-6">
            <span aria-hidden className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-xl bg-primary text-accent"><TextIcon text={item.title} className="size-5" /></span>
              <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
            </span>
            <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function Timeline({ steps }: { steps: { title: string; text: string; label?: string }[] }) {
  return (
    <ol className="grid gap-8 md:auto-cols-fr md:grid-flow-col md:gap-5">
      {steps.map((step, i) => (
        <li key={step.title} className="relative border-l pl-6 md:border-l-0 md:border-t md:pl-0 md:pt-8">
          <span aria-hidden className="absolute -left-[7px] top-1 size-3 rounded-full bg-accent shadow-[0_0_16px_var(--accent)] md:-top-[7px] md:left-0" />
          <Reveal delay={i * 0.1}>
            <span className="mb-4 grid size-11 place-items-center rounded-xl border bg-card text-accent"><TextIcon text={step.title} className="size-5" /></span>
            <p className="font-mono text-xs text-accent">{step.label ?? `Step ${i + 1}`}</p>
            <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => <li key={t} className="flex items-center gap-2 rounded-full border bg-card px-4 py-2 font-mono text-xs"><TextIcon text={t} className="size-3.5 text-accent" /> {t}</li>)}
    </ul>
  );
}

export function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-col items-stretch lg:flex-row lg:items-center">
      {steps.map((s, i) => (
        <li key={s} className="flex flex-col items-center lg:flex-1 lg:flex-row lg:last:flex-none">
          <span className="flex w-full items-center justify-center gap-2 rounded-xl border bg-card px-4 py-4 text-center text-sm lg:w-auto"><TextIcon text={s} className="size-5 shrink-0 text-accent" /> {s}</span>
          {i < steps.length - 1 && (
            <>
              <svg aria-hidden className="h-8 w-2 lg:hidden">
                <line x1="4" y1="0" x2="4" y2="32" className="animate-flow stroke-accent" strokeWidth="2" />
              </svg>
              <svg aria-hidden className="hidden h-2 w-0 min-w-0 flex-1 lg:block">
                <line x1="0" y1="4" x2="100%" y2="4" className="animate-flow stroke-accent" strokeWidth="2" />
              </svg>
            </>
          )}
        </li>
      ))}
    </ol>
  );
}

export function PromiseCards({ items, columns = 3 }: { items: { title: string; text: string; icon: LucideIcon }[]; columns?: 2 | 3 }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map((item, i) => (
        <li key={item.title}>
          <Reveal delay={(i % columns) * 0.08} className="h-full">
            <div className="card-hover card-line group h-full overflow-hidden rounded-2xl border bg-linear-to-b from-card to-surface p-7">
              <span aria-hidden className="absolute right-5 top-5 font-heading text-7xl font-bold leading-none text-foreground/20 md:text-8xl transition group-hover:text-accent/15">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="grid size-14 place-items-center rounded-2xl border border-accent/30 bg-primary text-accent shadow-[0_0_30px_var(--glow-teal)] transition group-hover:-rotate-6 group-hover:scale-110">
                <item.icon aria-hidden className="size-7" />
              </span>
              <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
