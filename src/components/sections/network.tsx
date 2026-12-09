"use client";

import { useEffect, useRef } from "react";

/** Particle network on a canvas. Points drift, link to each other and reach for the mouse. */
export function Network({ density = 1 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const css = getComputedStyle(canvas);
    const accent = css.getPropertyValue("--accent").trim();
    const highlight = css.getPropertyValue("--highlight").trim();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -999, y: -999 };
    let points: { x: number; y: number; vx: number; vy: number }[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;

    const line = (a: { x: number; y: number }, b: { x: number; y: number }, color: string, alpha: number) => {
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      points.forEach((p, i) => {
        if (!still) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const near = Math.hypot(dx, dy);
        // Points lean toward the cursor and stop short of it.
        if (near < 180 && near > 40) {
          p.x += dx * 0.012;
          p.y += dy * 0.012;
        }
        for (let j = i + 1; j < points.length; j++) {
          const d = Math.hypot(p.x - points[j].x, p.y - points[j].y);
          if (d < 120) line(p, points[j], highlight, (1 - d / 120) * 0.22);
        }
        if (near < 200) line(p, mouse, accent, (1 - near / 200) * 0.6);
        ctx.globalAlpha = 0.75;
        ctx.fillStyle = i % 5 === 0 ? accent : highlight;
        ctx.beginPath();
        ctx.arc(p.x, p.y, i % 5 === 0 ? 2 : 1.3, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const loop = () => {
      draw();
      frame = visible && !still ? requestAnimationFrame(loop) : 0;
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(110, Math.round((width * height * density) / 12000));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
      draw();
    };

    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      mouse.x = e.clientX - box.left;
      mouse.y = e.clientY - box.top;
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    // Stop drawing while scrolled out of view.
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(loop);
    });
    views.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });

    return () => {
      sizes.disconnect();
      views.disconnect();
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />;
}
