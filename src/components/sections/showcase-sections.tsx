import Image from "next/image";
import { DeviceShowcase, type Shot } from "@/components/mockups/DeviceShowcase";
import { LaptopFrame } from "@/components/mockups/LaptopFrame";
import { Lightbox, type Picture } from "@/components/mockups/Lightbox";
import { PhoneFrame } from "@/components/mockups/PhoneFrame";
import desktop from "@/data/pdfnova-desktop.json";
import mobile from "@/data/pdfnova-mobile.json";
import type { Entry } from "@/lib/content";
import { Chips, Flow } from "./cards";
import { Heading, Section } from "./primitives";

// Sizes written by the image scripts. A missing image is simply left out.
const images = { ...desktop, ...mobile } as unknown as Record<string, Picture | Picture[]>;

/** "desktop/tools", "mobile/tools" or "desktop/menu-tools" to an image plus its full-length version. */
function shot(key: string, alt: string): Shot | null {
  const image = images[key] as Picture | undefined;
  if (!image) return null;
  const full = key.startsWith("desktop/") ? (images[key.replace("desktop/", "full/")] as Picture[] | undefined) : undefined;
  return { src: image.src, alt, full: full ?? [image] };
}

export function ShowcaseHero({ entry }: { entry: Entry }) {
  if (!entry.showcaseHero) return null;
  const laptop = shot(entry.showcaseHero.laptop, entry.showcaseHero.laptopAlt);
  const phone = shot(entry.showcaseHero.phone, entry.showcaseHero.phoneAlt);
  return laptop ? <DeviceShowcase laptop={laptop} phones={phone ? [phone] : []} priority /> : null;
}

export function ShowcaseSections({ entry }: { entry: Entry }) {
  return (
    <>
      {entry.showcase?.map((group, n) => (
        <Section key={group.title} className={n % 2 ? "bg-surface" : undefined}>
          <Heading eyebrow={group.eyebrow} title={group.title} text={group.text} />
          <ul className={group.layout === "grid" ? "grid items-end gap-6 md:grid-cols-2" : "flex flex-col items-center gap-8 md:flex-row md:items-end md:justify-center"}>
            {group.items.map((item) => {
              const s = shot(item.image, item.alt);
              if (!s) return null;
              return (
                <li key={item.image} className={item.type === "phone" ? "shrink-0" : "w-full min-w-0 flex-1"}>
                  <figure>
                    {item.type === "phone" ? (
                      <PhoneFrame {...s} />
                    ) : item.type === "menu" ? (
                      <div className="relative overflow-hidden rounded-2xl border shadow-[0_20px_60px_var(--glow-teal)]">
                        <Image {...(images[item.image] as Picture)} alt={s.alt} sizes="(min-width: 768px) 45vw, 90vw" className="h-auto w-full" />
                        <Lightbox full={s.full} alt={s.alt} />
                      </div>
                    ) : (
                      <LaptopFrame {...s} />
                    )}
                    <figcaption className="mt-3 text-center text-sm text-muted-foreground">{item.caption}</figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </Section>
      ))}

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
