"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowRight, Check, Headset, PackageCheck, UserPlus, Briefcase, CalendarCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { heroTasks, workers } from "@/data/home";
import { company } from "@/data/site";
import { cn } from "@/lib/utils";
import { FloatingCards, Pipeline } from "./hero-graphics";
import { Network } from "./network";

const icons = [UserPlus, Headset, PackageCheck];

function useCycle(length: number, ms: number, paused = false) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || paused) return;
    // Depending on index restarts the countdown after a manual pick.
    const timer = setTimeout(() => setIndex((index + 1) % length), ms);
    return () => clearTimeout(timer);
  }, [index, length, ms, reduced, paused]);
  return [index, setIndex] as const;
}

function Console() {
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useCycle(workers.length, 5200, paused);
  const worker = workers[active];
  const rotateX = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const reduced = useReducedMotion();

  return (
    <div style={{ perspective: 1200 }} className="mx-auto mt-12 max-w-4xl text-left">
      <motion.div
        style={{ rotateX, rotateY }}
        onPointerEnter={() => setPaused(true)}
        onPointerMove={(e) => {
          if (reduced || e.pointerType !== "mouse") return;
          const box = e.currentTarget.getBoundingClientRect();
          rotateY.set(((e.clientX - box.left) / box.width - 0.5) * 7);
          rotateX.set((0.5 - (e.clientY - box.top) / box.height) * 7);
        }}
        onPointerLeave={() => {
          rotateX.set(0);
          rotateY.set(0);
          setPaused(false);
        }}
        className="spotlight overflow-hidden rounded-3xl border bg-card/85 shadow-[0_30px_120px_var(--glow-teal)] backdrop-blur"
      >
        <div className="flex items-center justify-between gap-3 border-b px-5 py-3 font-mono text-xs text-muted-foreground">
          <span className="flex items-center gap-2"><span aria-hidden className="size-2 animate-pulse rounded-full bg-accent" /> Digital workers</span>
          <span>Illustrative demo</span>
        </div>
        <div className="grid md:grid-cols-[15rem_1fr]">
          <div className="flex gap-2 overflow-x-auto border-b p-3 md:flex-col md:border-b-0 md:border-r">
            {workers.map((w, i) => {
              const Icon = icons[i];
              return (
                <button key={w.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}
                  className={cn("flex shrink-0 cursor-pointer items-center gap-3 rounded-xl border border-transparent px-3 py-3 text-left text-sm transition", i === active ? "border-accent/50 bg-muted" : "hover:bg-muted/60")}>
                  <Icon aria-hidden className={cn("size-5", i === active ? "text-accent" : "text-highlight")} />
                  {w.name}
                </button>
              );
            })}
          </div>
          <div className="min-h-[19rem] p-5 md:p-6">
            <AnimatePresence mode="wait">
              <motion.div key={worker.name} exit={{ opacity: 0 }}>
                <p className="font-heading text-lg font-semibold">{worker.job}</p>
                <ul className="mt-4 space-y-2.5">
                  {worker.steps.map((step, i) => (
                    <motion.li key={step} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.45 }} className="flex items-center gap-3 rounded-lg border bg-background/60 px-4 py-2.5 text-sm">
                      <Check aria-hidden className="size-4 shrink-0 text-accent" /> {step}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function Hero() {
  const [task] = useCycle(heroTasks.length, 2600);
  const longest = heroTasks.reduce((a, b) => (a.length > b.length ? a : b));

  return (
    <section className="relative isolate overflow-hidden pb-24 pt-32 text-center md:pt-40">
      <div aria-hidden className="absolute inset-0 -z-10 bg-glow" />
      <Network />
      <FloatingCards />
      <div className="container-x">
        <div className="animate-rise">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border bg-card/70 px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-accent backdrop-blur">
            <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-accent" /> AI-native software company
          </p>
          <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-semibold leading-[1.05] text-balance sm:text-6xl lg:text-[4.25rem]">
            Put <span className="text-gradient">digital workers</span> on your most repetitive work
          </h1>
          <p className="mt-6 font-heading text-xl sm:text-2xl">
            <span className="text-muted-foreground">Built to </span>
            <span className="inline-grid overflow-hidden align-bottom text-accent sm:text-left" aria-hidden>
              {/* The longest phrase reserves the width so the line does not jump. */}
              <span className="invisible col-start-1 row-start-1">{longest}</span>
              <AnimatePresence initial={false}>
                <motion.span key={task} className="col-start-1 row-start-1" initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }}>
                  {heroTasks[task]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="sr-only">{heroTasks.join(", ")}</span>
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground sm:text-lg">
            Centumlogics designs AI agents, automations and custom software around the way your team already operates, so customers hear back sooner and staff stop retyping.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="xl"><Link href="/contact"><CalendarCheck aria-hidden /> Book a Free AI Consultation <ArrowRight aria-hidden /></Link></Button>
            <Button asChild size="xl" variant="outline"><Link href="/work"><Briefcase aria-hidden /> See Our Work</Link></Button>
          </div>
          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-muted-foreground">{company.years} years. {company.clients}+ clients.</p>
        </div>
        <Pipeline />
        <Console />
      </div>
    </section>
  );
}
