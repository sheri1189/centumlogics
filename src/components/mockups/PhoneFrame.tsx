import Image from "next/image";
import { cn } from "@/lib/utils";
import { Lightbox, type Picture } from "./Lightbox";

type Props = { src: string; alt: string; full?: Picture[]; priority?: boolean; className?: string };

/** Generic modern phone (no brand marks): thin bezel, pill camera, side buttons, 390:844 screen. */
export function PhoneFrame({ src, alt, full, priority, className }: Props) {
  return (
    <div className={cn("relative w-44 shrink-0 rounded-[2.2rem] border-[6px] border-bezel bg-bezel shadow-[0_24px_60px_var(--glow-teal)] ring-1 ring-highlight/40", className)}>
      <span aria-hidden className="absolute -left-[9px] top-20 h-8 w-[3px] rounded-l bg-secondary" />
      <span aria-hidden className="absolute -left-[9px] top-32 h-8 w-[3px] rounded-l bg-secondary" />
      <span aria-hidden className="absolute -right-[9px] top-24 h-12 w-[3px] rounded-r bg-secondary" />
      <div className="relative aspect-[390/844] overflow-hidden rounded-[1.8rem]">
        <Image src={src} alt={alt} fill sizes="(min-width: 768px) 120px, 160px" loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} className="object-cover object-top" />
        {full && <Lightbox full={full} alt={alt} />}
      </div>
      <span aria-hidden className="absolute left-1/2 top-1.5 z-20 h-3.5 w-14 -translate-x-1/2 rounded-full bg-bezel" />
    </div>
  );
}
