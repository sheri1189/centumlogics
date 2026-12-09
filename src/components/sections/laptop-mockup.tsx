import Image from "next/image";

/** CSS laptop frame: lid with camera, then a wider base. Children fill the screen. */
export function LaptopMockup({ children, ratio = "16 / 10", className }: { children: React.ReactNode; ratio?: string; className?: string }) {
  return (
    <div className={`w-full ${className ?? ""}`}>
      <div className="relative mx-auto w-[88%] rounded-t-[18px] border-[9px] border-b-[12px] border-bezel bg-bezel shadow-[0_30px_80px_var(--glow-teal)] ring-1 ring-highlight/30">
        <span aria-hidden className="absolute -top-[6px] left-1/2 size-1 -translate-x-1/2 rounded-full bg-highlight/60" />
        <div className="relative overflow-hidden rounded-[6px] bg-screen" style={{ aspectRatio: ratio }}>
          {children}
        </div>
      </div>
      <div aria-hidden className="relative h-3.5 rounded-b-2xl rounded-t-sm border-t border-highlight/40 bg-linear-to-b from-secondary to-bezel shadow-[0_14px_30px_rgb(0_0_0/45%)]">
        <span className="absolute left-1/2 top-0 h-1.5 w-[16%] -translate-x-1/2 rounded-b-lg bg-bezel" />
      </div>
    </div>
  );
}

/** Card thumbnail: same 16:9 box as the other cards, showing a small laptop. */
export function LaptopThumb({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative flex aspect-video w-full items-center overflow-hidden bg-surface bg-glow px-6 ${className ?? ""}`}>
      <LaptopMockup ratio="1620 / 850" className="mx-auto max-w-[19rem]">
        <Image src={src} alt={alt} fill sizes="320px" className="object-cover object-top" />
      </LaptopMockup>
    </div>
  );
}
