"use client";

import { Search, ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { LaptopThumb } from "./laptop-mockup";
import { PhoneThumb } from "./phone-mockup";
import { StatusBadge } from "./status-badge";
import { WorkflowArt, type ArtNode } from "./workflow-art";

export type ListItem = { href: string; title: string; summary: string; meta: string; tags: string[]; category?: string; visual?: ArtNode[]; phone?: string; laptop?: string; status?: string };

export function FilterList({ items, search, categories }: { items: ListItem[]; search?: boolean; categories?: string[] }) {
  // With search on (the blog), the first result is shown large.
  const [tag, setTag] = useState("All");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const tags = ["All", ...new Set(items.flatMap((i) => i.tags))];
  const shown = items.filter(
    (i) => (category === "All" || i.category === category) && (tag === "All" || i.tags.includes(tag)) && `${i.title} ${i.summary}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <div className="mb-8 flex flex-col gap-4">
        {search && (
          <div className="relative max-w-md">
            <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="search" aria-label="Search articles" placeholder="Search articles" value={query} onChange={(e) => setQuery(e.target.value)} className="h-11 pl-10" />
          </div>
        )}
        {categories && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Category">
            {["All", ...categories].map((c) => (
              <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className="cursor-pointer rounded-xl border bg-card px-5 py-2.5 text-sm font-semibold transition aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-foreground">{c}</button>
            ))}
          </div>
        )}
        <div className="flex flex-wrap gap-2" role="group" aria-label={categories ? "Industry and service" : "Filter"}>
          {tags.map((t) => (
            <button key={t} type="button" aria-pressed={tag === t} onClick={() => setTag(t)} className="cursor-pointer rounded-full border px-4 py-1.5 text-sm transition aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-foreground">{t}</button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">{shown.length} results</p>
      {shown.length === 0 && <p className="text-muted-foreground">Nothing matches yet. Try another filter.</p>}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((i, n) => (
          <li key={i.href} className={search && n === 0 ? "sm:col-span-2 lg:col-span-3" : undefined}>
            <Link href={i.href} className={`card-hover flex h-full flex-col overflow-hidden rounded-2xl border bg-card ${search && n === 0 ? "lg:flex-row" : ""}`}>
              {i.laptop ? (
                <LaptopThumb src={i.laptop} alt={`${i.title} website`} className="shrink-0 border-b" />
              ) : i.phone ? (
                <PhoneThumb src={i.phone} alt={`${i.title} app screen`} className="shrink-0 border-b" />
              ) : i.visual ? (
                <WorkflowArt nodes={i.visual} title={i.title} className="shrink-0 border-b" />
              ) : (
              <span aria-hidden className={`relative block shrink-0 overflow-hidden border-b bg-surface bg-glow ${search && n === 0 ? "h-48 lg:h-auto lg:w-1/2 lg:border-b-0 lg:border-r" : "h-32"}`}>
                <span className="absolute -right-8 -top-8 size-32 rounded-full border border-accent/40" />
                <span className="absolute -right-2 -top-2 size-20 rounded-full border border-highlight/40" />
                <span className="absolute bottom-3 left-5 font-heading text-4xl font-bold text-foreground/15">{i.tags[0]}</span>
              </span>
              )}
              <div className="flex flex-1 flex-col p-6">
                {i.category && (
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">{i.category}</span>
                    {i.status && <StatusBadge status={i.status} />}
                  </div>
                )}
                <span className="font-mono text-xs text-accent">{i.meta}</span>
                <h2 className={`mt-4 font-semibold ${search && n === 0 ? "text-2xl md:text-3xl" : "text-xl"}`}>{i.title}</h2>
                <span className="mt-3 flex-1 text-sm text-muted-foreground">{i.summary}</span>
                <span className="mt-5 flex items-center gap-1.5 text-sm text-accent"><BookOpen aria-hidden className="size-4" /> {search ? "Read article" : "View case study"} <ArrowRight aria-hidden className="size-4" /></span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
