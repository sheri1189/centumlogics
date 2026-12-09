import { cn } from "@/lib/utils";
import { LaptopFrame } from "./LaptopFrame";
import { PhoneFrame } from "./PhoneFrame";
import type { Picture } from "./Lightbox";

export type Shot = { src: string; alt: string; full: Picture[]; /** Screen ratio such as "1519 / 723"; 16:10 when left out. */ ratio?: string; /** Serve the image as it is (no re-compression), for screenshots with small text. */ crisp?: boolean };

/** Laptop with one or two phones over its lower right corner; stacked (phone first) on small screens. */
export function DeviceShowcase({ laptop, phones, priority }: { laptop: Shot; phones: Shot[]; priority?: boolean }) {
  return (
    <div className="relative flex w-full flex-col items-center gap-6 md:block md:pb-10">
      <div className={cn("order-2 w-full", phones.length > 0 && "md:pr-10")}>
        <LaptopFrame {...laptop} buttonLeft={phones.length > 0} priority={priority} sizes="(min-width: 1024px) 24rem, 80vw" />
      </div>
      <div className="order-1 flex justify-center gap-3 md:absolute md:bottom-0 md:right-0 md:z-20">
        {phones.slice(0, 2).map((p, i) => (
          <PhoneFrame key={p.src} {...p} priority={priority} className={cn("animate-float w-40 md:w-24", i > 0 && "hidden md:block")} />
        ))}
      </div>
    </div>
  );
}
