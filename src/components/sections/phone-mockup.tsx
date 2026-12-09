import Image from "next/image";
import { cn } from "@/lib/utils";

const sizes = { sm: "w-40", md: "w-56", lg: "w-64", xl: "w-72" } as const;

type Props = {
  src: string;
  alt: string;
  size?: keyof typeof sizes;
  /** Degrees of rotation. */
  tilt?: number;
  className?: string;
  priority?: boolean;
};

/** CSS phone frame around a portrait screenshot. */
export function PhoneMockup({ src, alt, size = "md", tilt = 0, className, priority }: Props) {
  return (
    <div className={cn("relative shrink-0 rounded-[40px] border-[10px] border-bezel bg-bezel shadow-[0_30px_80px_var(--glow-teal)] ring-1 ring-highlight/30", sizes[size], className)} style={tilt ? { rotate: `${tilt}deg` } : undefined}>
      <div className="relative aspect-[738/1600] overflow-hidden rounded-[30px]">
        <Image src={src} alt={alt} fill sizes="288px" loading={priority ? "eager" : "lazy"} className="object-cover object-top" />
      </div>
      <span aria-hidden className="absolute left-1/2 top-1.5 h-4 w-16 -translate-x-1/2 rounded-full bg-bezel" />
    </div>
  );
}

/** Card thumbnail: the same 16:9 box as the diagram cards, showing the top of a phone. */
export function PhoneThumb({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative aspect-video w-full overflow-hidden bg-surface bg-glow ${className ?? ""}`}>
      <PhoneMockup src={src} alt={alt} size="sm" className="absolute left-1/2 top-4 -translate-x-1/2" />
    </div>
  );
}
