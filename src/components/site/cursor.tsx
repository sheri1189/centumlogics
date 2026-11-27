"use client";

import { motion, useScroll } from "framer-motion";
import { useEffect, useRef } from "react";

/** Dot that tracks the mouse, a ring that follows with a delay, and a spotlight on cards. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    // Touch screens and reduced-motion users keep the normal cursor.
    const allowed = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!allowed.matches) return;

    const root = document.documentElement;
    const target = { x: 0, y: 0 };
    const trail = { x: 0, y: 0 };
    let frame = 0;
    let seen = false;

    const tick = () => {
      trail.x += (target.x - trail.x) * 0.16;
      trail.y += (target.y - trail.y) * 0.16;
      if (ring.current) ring.current.style.translate = `${trail.x}px ${trail.y}px`;
      frame = Math.abs(target.x - trail.x) + Math.abs(target.y - trail.y) > 0.2 ? requestAnimationFrame(tick) : 0;
    };

    const move = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!seen) {
        seen = true;
        Object.assign(trail, target);
        root.classList.add("has-cursor");
      }
      if (dot.current) dot.current.style.translate = `${e.clientX}px ${e.clientY}px`;
      const el = e.target as Element;
      ring.current?.toggleAttribute("data-active", !!el.closest("a, button, label, summary, [role=tab]"));
      const card = el.closest<HTMLElement>(".spotlight, .card-hover");
      if (card) {
        const box = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - box.left}px`);
        card.style.setProperty("--my", `${e.clientY - box.top}px`);
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => {
      seen = false;
      root.classList.remove("has-cursor");
    };

    window.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      root.classList.remove("has-cursor");
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[90] h-0.5 origin-left bg-brand-gradient" style={{ scaleX: scrollYProgress }} />
      <div ref={ring} aria-hidden className="cursor-ring" />
      <div ref={dot} aria-hidden className="cursor-dot" />
    </>
  );
}
