import Image from "next/image";
import { LaptopMockup } from "@/components/sections/laptop-mockup";
import { Lightbox, type Picture } from "./Lightbox";

type Props = { src: string; alt: string; full?: Picture[]; priority?: boolean; className?: string; sizes?: string };

/** Generic laptop (no brand marks) with a 16:10 screen. */
export function LaptopFrame({ src, alt, full, priority, className, sizes = "(min-width: 768px) 45vw, 90vw" }: Props) {
  return (
    <LaptopMockup className={className}>
      <Image src={src} alt={alt} fill sizes={sizes} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} className="object-cover object-top" />
      {full && <Lightbox full={full} alt={alt} />}
    </LaptopMockup>
  );
}
