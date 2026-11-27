"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { stages } from "@/data/ecosystem";
import { cn } from "@/lib/utils";

// Rounded so server and client print identical style strings.
const position = (i: number) => {
  const angle = (i / stages.length) * Math.PI * 2 - Math.PI / 2;
  return { left: `${(50 + Math.cos(angle) * 39).toFixed(2)}%`, top: `${(50 + Math.sin(angle) * 39).toFixed(2)}%` };
};

export function Orbit() {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div className="relative mx-auto flex w-full max-w-[30rem] flex-col gap-2 sm:block sm:aspect-square">
        <svg viewBox="0 0 100 100" className="animate-orbit absolute inset-0 hidden h-full w-full sm:block" aria-hidden>
          <circle cx="50" cy="50" r="39" fill="none" className="stroke-accent/50" strokeWidth="0.35" strokeDasharray="2 2.5" />
        </svg>
        <div className="absolute left-1/2 top-1/2 hidden size-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border bg-primary text-center font-heading text-sm font-semibold text-primary-foreground shadow-[0_0_80px_var(--glow)] sm:grid">
          Your<br />Business
        </div>
        {stages.map((s, i) => (
          <div key={s.name} className="sm:absolute sm:-translate-x-1/2 sm:-translate-y-1/2" style={position(i)}>
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={cn(
                "flex w-full cursor-pointer items-center gap-3 rounded-xl border bg-card px-4 py-3 transition sm:size-24 sm:flex-col sm:justify-center sm:gap-1.5 sm:rounded-full sm:p-0",
                i === active ? "border-accent text-accent shadow-[0_0_40px_var(--glow)]" : "hover:border-accent/60",
              )}
            >
              <s.icon className="size-5" aria-hidden />
              <span className="font-mono text-xs uppercase tracking-wider">{s.name}</span>
            </button>
          </div>
        ))}
      </div>

      <div className="min-h-[24rem] rounded-2xl border bg-card p-7" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={stage.name} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">0{active + 1} · {stage.name}</p>
            <h3 className="mt-3 text-2xl font-semibold">{stage.title}</h3>
            <p className="mt-3 text-muted-foreground">{stage.text}</p>
            {([["What we deliver", stage.deliver], ["Tools we use", stage.tools]] as const).map(([label, list]) => (
              <div key={label} className="mt-5">
                <p className="mb-2 text-sm font-semibold">{label}</p>
                <ul className="flex flex-wrap gap-2">
                  {list.map((d) => <li key={d} className="rounded-full border bg-muted px-3 py-1 text-xs">{d}</li>)}
                </ul>
              </div>
            ))}
            <p className="mt-6 border-t pt-4 text-sm text-muted-foreground">Typical duration: <span className="text-foreground">{stage.duration}</span></p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
