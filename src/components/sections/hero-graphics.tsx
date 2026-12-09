"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { BellRing, Bot, CalendarCheck, Database, FileText, Mail, MessageCircle, Phone, ReceiptText, UserPlus, type LucideIcon } from "lucide-react";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

const floating: { icon: LucideIcon; title: string; note: string; place: string; depth: number }[] = [
  { icon: MessageCircle, title: "New message", note: "Reply drafted", place: "left-4 top-36", depth: 26 },
  { icon: CalendarCheck, title: "Meeting", note: "Slot booked", place: "left-10 top-[19rem]", depth: -18 },
  { icon: ReceiptText, title: "Invoice", note: "Fields read", place: "left-3 top-[29rem]", depth: 34 },
  { icon: UserPlus, title: "New lead", note: "Qualified", place: "right-4 top-40", depth: -28 },
  { icon: Database, title: "CRM", note: "Record updated", place: "right-10 top-[20rem]", depth: 20 },
  { icon: BellRing, title: "Follow-up", note: "Reminder sent", place: "right-3 top-[30rem]", depth: -34 },
];

function FloatingCard({ item, index, x, y }: { item: (typeof floating)[number]; index: number; x: MotionValue<number>; y: MotionValue<number> }) {
  const moveX = useTransform(x, (v) => v * item.depth);
  const moveY = useTransform(y, (v) => v * item.depth);
  return (
    <motion.div
      className={cn("absolute", item.place)}
      style={{ x: moveX, y: moveY }}
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4 + index * 0.15, type: "spring", stiffness: 140 }}
    >
      <div className="animate-float flex w-40 items-center gap-3 rounded-2xl border bg-card/80 p-3 text-left shadow-[0_10px_40px_var(--glow-teal)] backdrop-blur" style={{ animationDelay: `${index * 0.7}s` }}>
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-accent"><item.icon className="size-5" /></span>
        <span>
          <span className="block text-xs font-semibold">{item.title}</span>
          <span className="block text-[0.7rem] text-muted-foreground">{item.note}</span>
        </span>
      </div>
    </motion.div>
  );
}

/** Cards in the side margins that drift with the mouse. Wide screens only. */
export function FloatingCards() {
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 60, damping: 18 });
  const y = useSpring(rawY, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduced) return;
    const move = (e: PointerEvent) => {
      rawX.set(e.clientX / window.innerWidth - 0.5);
      rawY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [rawX, rawY, reduced]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
      {floating.map((item, i) => <FloatingCard key={item.title} item={item} index={i} x={x} y={y} />)}
    </div>
  );
}

const inputs = [{ icon: MessageCircle, label: "Chats" }, { icon: Mail, label: "Emails" }, { icon: Phone, label: "Calls" }];
const outputs = [{ icon: CalendarCheck, label: "Bookings" }, { icon: Database, label: "Records" }, { icon: FileText, label: "Reports" }];
const ends = [22, 88, 154];

function Chips({ items }: { items: typeof inputs }) {
  return (
    <ul className="flex h-44 flex-col justify-between">
      {items.map((i) => (
        <li key={i.label} className="flex h-11 items-center justify-center gap-2 rounded-xl border bg-card/80 px-3 text-sm backdrop-blur sm:w-32 sm:justify-start">
          <i.icon aria-hidden className="size-5 text-highlight" /> <span className="sr-only sm:not-sr-only">{i.label}</span>
        </li>
      ))}
    </ul>
  );
}

function Beams({ reverse }: { reverse?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 100 176" preserveAspectRatio="none" className="h-44 w-full min-w-0">
      {ends.map((y, i) => {
        const path = reverse ? `M0 88 C 50 88, 50 ${y}, 100 ${y}` : `M0 ${y} C 50 ${y}, 50 88, 100 88`;
        return (
          <g key={y}>
            <path d={path} fill="none" className="stroke-highlight/25" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <path d={path} fill="none" className="animate-flow stroke-accent" strokeWidth="2" vectorEffect="non-scaling-stroke" style={{ animationDelay: `${i * -0.3}s` }} />
          </g>
        );
      })}
    </svg>
  );
}

/** Requests flow into the AI core and finished work flows out. */
export function Pipeline() {
  return (
    <figure aria-label="Chats, emails and calls go into an AI agent, which produces bookings, records and reports" className="mx-auto mt-16 grid max-w-3xl grid-cols-[auto_1fr_auto_1fr_auto] items-center">
      <Chips items={inputs} />
      <Beams />
      <div className="relative grid size-20 place-items-center sm:size-24">
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full border border-accent/50 [animation-duration:2.4s]" />
        <span aria-hidden className="animate-orbit absolute -inset-3 rounded-full border border-dashed border-highlight/40 [animation-duration:14s]" />
        <span className="grid size-full place-items-center rounded-full border border-accent bg-card shadow-[0_0_60px_var(--glow)]">
          <Bot aria-hidden className="size-9 text-accent sm:size-11" />
        </span>
      </div>
      <Beams reverse />
      <Chips items={outputs} />
    </figure>
  );
}
