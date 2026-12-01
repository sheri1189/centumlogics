"use client";

import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { Dialog } from "radix-ui";
import { Button } from "@/components/ui/button";

export type Screen = { src: string; alt: string; caption: string; width: number; height: number };

/** Screenshots in equal-height frames; tall captures open full size in a scrollable lightbox. */
export function ScreenGallery({ screens, wide }: { screens: Screen[]; wide?: boolean }) {
  return (
    <ul className={`grid gap-6 ${wide ? "" : "md:grid-cols-2"}`}>
      {screens.map((s) => (
        <li key={s.src}>
          <Dialog.Root>
            <figure>
              <div className={`group relative overflow-hidden rounded-2xl border bg-white shadow-[0_20px_60px_var(--glow-teal)] ${wide ? "aspect-[1620/850]" : "h-64 sm:h-80"}`}>
                <Image src={s.src} alt={s.alt} width={s.width} height={s.height} loading="lazy" sizes={wide ? "(min-width: 1216px) 1176px, 100vw" : "(min-width: 768px) 50vw, 100vw"} className="h-full w-full object-cover object-top" />
                <Dialog.Trigger asChild>
                  <button type="button" aria-label={`View full screen: ${s.caption}`} className="absolute inset-0 flex cursor-pointer items-end justify-end p-3">
                    <span className="flex items-center gap-2 rounded-lg bg-background px-3 py-2 text-xs font-semibold text-foreground shadow-lg transition group-hover:bg-accent group-hover:text-accent-foreground">
                      <Maximize2 aria-hidden className="size-3.5" /> View full screen
                    </span>
                  </button>
                </Dialog.Trigger>
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground">{s.caption}</figcaption>
            </figure>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[95] bg-background/90 backdrop-blur-sm" />
              <Dialog.Content aria-describedby={undefined} className="fixed inset-3 z-[96] flex flex-col overflow-hidden rounded-2xl border bg-surface md:inset-8">
                <div className="flex items-center justify-between gap-4 border-b px-4 py-3">
                  <Dialog.Title className="text-sm font-semibold">{s.caption}</Dialog.Title>
                  <Dialog.Close asChild><Button variant="outline" size="icon-lg" aria-label="Close"><X aria-hidden /></Button></Dialog.Close>
                </div>
                <div tabIndex={0} className="flex-1 overflow-auto bg-white">
                  <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="100vw" className="mx-auto h-auto w-full max-w-[1600px]" />
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </li>
      ))}
    </ul>
  );
}
