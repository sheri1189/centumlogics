import Image from "next/image";
import { LaptopMockup } from "@/components/sections/laptop-mockup";
import { Lightbox, type Picture } from "./Lightbox";

type Props = { src: string; alt: string; full?: Picture[]; priority?: boolean; className?: string; sizes?: string; ratio?: string; crisp?: boolean; buttonLeft?: boolean };

/** Generic laptop (no brand marks) with a 16:10 screen, or the screen ratio given in `ratio`. */
export function LaptopFrame({ src, alt, full, priority, className, ratio, crisp, buttonLeft, sizes = "(min-width: 768px) 45vw, 90vw" }: Props) {
  return (
    <LaptopMockup className={className} ratio={ratio}>
      <Image src={src} alt={alt} fill sizes={sizes} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} unoptimized={crisp} className="object-cover object-top" />
      {full && <Lightbox full={full} alt={alt} crisp={crisp} left={buttonLeft} />}
    </LaptopMockup>
  );
}
