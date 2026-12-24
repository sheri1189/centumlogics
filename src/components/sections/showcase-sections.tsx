import Image from "next/image";
import { DeviceShowcase, type Shot } from "@/components/mockups/DeviceShowcase";
import { LaptopFrame } from "@/components/mockups/LaptopFrame";
import { Lightbox, type Picture } from "@/components/mockups/Lightbox";
import { PhoneFrame } from "@/components/mockups/PhoneFrame";
import clinmoraDesktop from "@/data/clinmora-desktop.json";
import pdfnovaDesktop from "@/data/pdfnova-desktop.json";
import pdfnovaMobile from "@/data/pdfnova-mobile.json";
import prebuiltDesktop from "@/data/prebuilt-desktop.json";
import prebuiltMobile from "@/data/prebuilt-mobile.json";
import ragDesktop from "@/data/rag-desktop.json";
import ragMobile from "@/data/rag-mobile.json";
import type { Entry } from "@/lib/content";
import { Chips, Flow } from "./cards";
import { Heading, Section } from "./primitives";

// Sizes written by the image scripts. A missing image is simply left out.
type Images = Record<string, Picture | Picture[]>;
const sets: Record<string, Images> = {
  pdfnova: { ...pdfnovaDesktop, ...pdfnovaMobile } as unknown as Images,
  prebuilt: { ...prebuiltDesktop, ...prebuiltMobile } as unknown as Images,
  rag: { ...ragDesktop, ...ragMobile } as unknown as Images,
  clinmora: clinmoraDesktop as unknown as Images,
};
const imagesOf = (entry: Entry) => sets[entry.imageSet ?? "pdfnova"] ?? {};

/** "desktop/tools", "mobile/tools" or "desktop/menu-tools" to an image plus its full-length version. */
function shot(images: Images, key: string, alt: string, exactRatio?: boolean): Shot | null {
  const image = images[key] as Picture | undefined;
  if (!image) return null;
  const full = key.startsWith("desktop/") ? (images[key.replace("desktop/", "full/")] as Picture[] | undefined) : undefined;
  // Browser-window captures keep their own shape instead of being cut to 16:10.
  const ratio = exactRatio && key.startsWith("desktop/") ? `${image.width} / ${image.height}` : undefined;
  return { src: image.src, alt, full: full ?? [image], ratio, crisp: ratio ? true : undefined };
}

/** Image sets whose laptop screens follow the picture's own shape. */
const exactRatio = (entry: Entry) => entry.imageSet === "rag" || entry.imageSet === "clinmora";

export function ShowcaseHero({ entry }: { entry: Entry }) {
  if (!entry.showcaseHero) return null;
  const images = imagesOf(entry);
  const laptop = shot(images, entry.showcaseHero.laptop, entry.showcaseHero.laptopAlt, exactRatio(entry));
  const phone = entry.showcaseHero.phone ? shot(images, entry.showcaseHero.phone, entry.showcaseHero.phoneAlt ?? "") : null;
  return laptop ? <DeviceShowcase laptop={{ ...laptop, crisp: false }} phones={phone ? [phone] : []} priority /> : null;
}

export function ShowcaseSections({ entry }: { entry: Entry }) {
  const images = imagesOf(entry);
  return (
    <>
      {entry.showcase?.map((group, n) => {
        // A group whose images are not generated yet (for example phone captures waiting on a key) is left out.
        if (!group.items.some((item) => images[item.image])) return null;
        return (
        <Section key={group.title} className={n % 2 ? "bg-surface" : undefined}>
          <Heading eyebrow={group.eyebrow} title={group.title} text={group.text} />
          <ul className={group.layout === "grid" ? "grid items-end gap-6 md:grid-cols-2" : group.items.every((i) => i.type === "phone") ? "flex flex-wrap justify-center gap-8" : "flex flex-col items-center gap-8 md:flex-row md:items-end md:justify-center"}>
            {group.items.map((item) => {
              const s = shot(images, item.image, item.alt, exactRatio(entry));
              if (!s) return null;
              return (
                <li key={item.image} className={item.type === "phone" ? "shrink-0" : "w-full min-w-0 flex-1"}>
                  <figure>
                    {item.type === "phone" ? (
                      <PhoneFrame {...s} />
                    ) : item.type === "menu" ? (
                      <div className="relative overflow-hidden rounded-2xl border shadow-[0_20px_60px_var(--glow-teal)]">
                        <Image {...(images[item.image] as Picture)} alt={s.alt} sizes="(min-width: 768px) 45vw, 90vw" unoptimized={s.crisp} className="h-auto w-full" />
                        <Lightbox full={s.full} alt={s.alt} crisp={s.crisp} />
                      </div>
                    ) : (
                      <LaptopFrame {...s} className={s.crisp ? "mx-auto max-w-[56rem]" : undefined} />
                    )}
                    <figcaption className="mt-3 text-center text-sm text-muted-foreground">{item.caption}</figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </Section>
        );
      })}

      {entry.architecture && (
        <Section>
          <Heading eyebrow="Architecture" title="How the pieces fit" />
          <Flow steps={entry.architecture.flow} />
          <dl className="my-10 grid gap-4 sm:grid-cols-2">
            {entry.architecture.parts.map((p) => (
              <div key={p.title} className="card-hover rounded-2xl border bg-card p-6">
                <dt className="font-heading text-lg font-semibold text-accent">{p.title}</dt>
                <dd className="mt-2 text-sm text-muted-foreground">{p.text}</dd>
              </div>
            ))}
          </dl>
          <Chips items={entry.stack ?? []} />
        </Section>
      )}
    </>
  );
}
