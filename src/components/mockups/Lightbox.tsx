"use client";

import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { Dialog } from "radix-ui";
import { Button } from "@/components/ui/button";

export type Picture = { src: string; width: number; height: number };

/** Covers its parent with a button that opens the full capture (all parts) in a scrollable dialog. */
export function Lightbox({ full, alt, crisp, left }: { full: Picture[]; alt: string; /** Put the button in the lower left corner (when a phone covers the right one). */ left?: boolean; /** Serve the files as they are, without re-compression. */ crisp?: boolean }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button type="button" aria-label={`View full screen: ${alt}`} className={`group @container absolute inset-0 z-10 flex cursor-pointer items-end p-2 ${left ? "justify-start" : "justify-end"}`}>
          {/* Same button as the PhonaticAgent gallery. On very small frames (the little hero phones) only the icon fits. */}
          <span className="flex items-center gap-2 rounded-lg bg-background p-1.5 text-xs font-semibold text-foreground shadow-lg transition group-hover:bg-accent group-hover:text-accent-foreground @[9rem]:px-3 @[9rem]:py-1.5">
            <Maximize2 aria-hidden className="size-3.5" /> <span className="hidden @[9rem]:inline">View full screen</span>
          </span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[95] bg-background/90 backdrop-blur-sm" />
        <Dialog.Content aria-describedby={undefined} className="fixed inset-3 z-[96] flex flex-col overflow-hidden rounded-2xl border bg-surface md:inset-8">
          <div className="flex items-center justify-between gap-4 border-b px-4 py-3">
            <Dialog.Title className="text-sm font-semibold">{alt}</Dialog.Title>
            <Dialog.Close asChild><Button variant="outline" size="icon-lg" aria-label="Close"><X aria-hidden /></Button></Dialog.Close>
          </div>
          <div tabIndex={0} className="flex-1 overflow-auto">
            {full.map((part, i) => (
              <Image key={part.src} src={part.src} alt={i ? "" : alt} width={part.width} height={part.height} sizes="(min-width: 1440px) 1440px, 100vw" unoptimized={crisp} className="mx-auto h-auto" style={{ maxWidth: `min(100%, ${part.width}px)` }} />
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
