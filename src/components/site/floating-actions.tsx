"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";

/** Stacked above the chat button: WhatsApp, then scroll-to-top. */
export function FloatingActions() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
        className="fixed bottom-24 right-5 z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lg transition hover:scale-110">
        <svg viewBox="0 0 24 24" className="size-8 fill-current" aria-hidden>
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5 0a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.700-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.900 2.900 0 0 0-.9 2.200c0 1.300.9 2.500 1.100 2.700s1.900 2.900 4.600 4c1.700.7 2.300.8 3.200.7.5-.1 1.500-.6 1.700-1.200s.2-1.100.2-1.200-.3-.2-.5-.3Z" />
        </svg>
      </a>
      <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Scroll to top" tabIndex={scrolled ? 0 : -1} aria-hidden={!scrolled}
        className={cn("fixed bottom-[10.75rem] right-6 z-40 grid size-12 cursor-pointer place-items-center rounded-full border border-accent/50 bg-card/90 text-accent shadow-lg backdrop-blur transition hover:-translate-y-1 hover:bg-accent hover:text-accent-foreground",
          scrolled ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0")}>
        <ArrowUp aria-hidden className="size-5" />
      </button>
    </>
  );
}
