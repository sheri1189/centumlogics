import { Expand, ImageOff } from "lucide-react";
import Image from "next/image";
import { pngSize } from "@/lib/content";
import { Reveal } from "./motion";

/** A screenshot that opens full size, or a placeholder while the file is missing. */
export function Shot({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  const size = pngSize(src);
  return (
    <figure>
      {size ? (
        <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open full size: ${alt}`} className="group relative block overflow-hidden rounded-2xl border bg-white p-2 shadow-[0_30px_100px_var(--glow-teal)]">
          <Image src={src} alt={alt} {...size} sizes="(min-width: 1216px) 1200px, 100vw" className="h-auto w-full" />
          <span aria-hidden className="absolute right-3 top-3 grid size-8 place-items-center rounded-lg bg-background text-accent opacity-80 transition group-hover:opacity-100"><Expand className="size-4" /></span>
        </a>
      ) : (
        <div className="grid aspect-[2/1] place-items-center rounded-2xl border border-dashed bg-card p-6 text-center text-sm text-muted-foreground">
          <span><ImageOff aria-hidden className="mx-auto mb-3 size-8 text-highlight" />Screenshot coming soon</span>
        </div>
      )}
      {caption && <figcaption className="mt-3 text-sm text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}

/** Numbered vertical steps joined by a line. Several groups sit side by side. */
export function StepDiagram({ groups }: { groups: { title?: string; items: string[] }[] }) {
  return (
    <div className={groups.length > 1 ? "grid gap-10 lg:grid-cols-2" : "max-w-2xl"}>
      {groups.map((group) => (
        <div key={group.title ?? group.items[0]}>
          {group.title && <h3 className="mb-6 text-xl font-semibold text-accent">{group.title}</h3>}
          <ol>
            {group.items.map((item, i) => (
              <li key={item} className="relative flex gap-5 pb-5 last:pb-0">
                {i < group.items.length - 1 && <span aria-hidden className="absolute bottom-0 left-5 top-11 w-px bg-accent/40" />}
                <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full border border-accent bg-card font-heading font-semibold text-accent shadow-[0_0_20px_var(--glow)]">{i + 1}</span>
                <Reveal delay={i * 0.05} className="flex-1">
                  <p className="rounded-xl border bg-card px-5 py-3">{item}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}

/** Escalation stages as cards side by side. */
export function Stages({ stages }: { stages: { name: string; days: number }[] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-3">
      {stages.map((s, i) => (
        <li key={s.name} className="card-hover rounded-2xl border bg-card p-7 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Stage {i + 1}</p>
          <p className="mt-3 font-heading text-2xl font-semibold">{s.name}</p>
          <p className="mt-4 font-heading text-6xl font-bold text-accent">{s.days}</p>
          <p className="text-sm text-muted-foreground">days overdue</p>
          <span aria-hidden className="mx-auto mt-5 flex w-24 gap-1">
            {stages.map((_, bar) => <span key={bar} className={`h-1.5 flex-1 rounded-full ${bar <= i ? "bg-accent" : "bg-muted"}`} />)}
          </span>
        </li>
      ))}
    </ol>
  );
}
