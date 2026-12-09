import { Reveal } from "./motion";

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
