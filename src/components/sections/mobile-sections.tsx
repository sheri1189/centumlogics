import { CircleCheck } from "lucide-react";
import type { Entry } from "@/lib/content";
import { Timeline } from "./cards";
import { TextIcon } from "./icons";
import { Reveal } from "./motion";
import { PhoneMockup } from "./phone-mockup";
import { Heading, Section } from "./primitives";

/** Three phones fanned out; on small screens only the middle one shows. */
export function PhoneHero({ screens }: { screens: { src: string; alt: string }[] }) {
  const [left, centre, right] = screens;
  return (
    <div className="flex items-center justify-center py-4">
      <PhoneMockup {...left} size="sm" tilt={-7} className="-mr-8 hidden md:block" />
      <PhoneMockup {...centre} size="md" priority className="z-10" />
      <PhoneMockup {...right} size="sm" tilt={7} className="-ml-8 hidden md:block" />
    </div>
  );
}

export function MobileSections({ entry }: { entry: Entry }) {
  return (
    <>
      {entry.pipeline && (
        <Section className="bg-surface">
          <Heading eyebrow="How it works" title={entry.pipelineTitle ?? "From a sentence to a saved entry"} />
          <Timeline steps={entry.pipeline} />
        </Section>
      )}

      {entry.appFeatures && (
        <Section>
          <Heading eyebrow="Key features" title="What the app does" />
          <div className="space-y-24">
            {entry.appFeatures.map((f, i) => (
              <Reveal key={f.title}>
                <div className={`flex flex-col items-center gap-10 md:gap-16 ${i % 2 ? "md:flex-row-reverse" : "md:flex-row"}`}>
                  {f.screens.length > 1 ? (
                    <PhoneCluster screens={f.screens} />
                  ) : (
                    <div className="flex justify-center">
                      <PhoneMockup {...f.screens[0]} size="lg" />
                    </div>
                  )}
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold md:text-3xl">{f.title}</h3>
                    <ul className="mt-5 space-y-3">
                      {f.points.map((p) => (
                        <li key={p} className="flex gap-3 text-muted-foreground"><CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" /> {p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {entry.highlights && (
        <Section className="bg-surface">
          <Heading eyebrow="Highlights" title="What it delivers" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {entry.highlights.map((h) => (
              <li key={h} className="card-hover card-line rounded-2xl border bg-card p-7">
                <TextIcon text={h} className="size-8 text-accent" />
                <p className="mt-5 font-heading text-xl font-semibold leading-snug">{h}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {entry.phoneGallery && (
        <Section>
          <Heading eyebrow="Screens" title="Every screen" />
          <ul tabIndex={0} aria-label="App screens, scroll sideways" className="flex snap-x gap-6 overflow-x-auto pb-6">
            {entry.phoneGallery.map((s) => (
              <li key={s.src} className="shrink-0 snap-center">
                <figure>
                  <PhoneMockup src={s.src} alt={s.alt} size="md" />
                  <figcaption className="mt-3 text-center text-sm text-muted-foreground">{s.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}

type Screen = { src: string; alt: string };

/**
 * Two or three phones overlapped like a product shot: the first screen sits in
 * front in the middle, the others tilt out behind it. Scaled down on small screens.
 */
function PhoneCluster({ screens }: { screens: Screen[] }) {
  const [main, ...rest] = screens;
  const three = rest.length > 1;
  return (
    <div className="h-[360px] w-[380px] shrink-0 sm:h-[510px] sm:w-[560px]">
      <div className="relative h-[510px] w-[560px] origin-top-left scale-[0.68] sm:scale-100">
        {three ? (
          <>
            <PhoneMockup {...rest[0]} size="md" tilt={-7} className="absolute! left-0 top-14 z-10 w-44! opacity-95" />
            <PhoneMockup {...rest[1]} size="md" tilt={7} className="absolute! right-0 top-14 z-10 w-44! opacity-95" />
            <PhoneMockup {...main} size="md" className="absolute! left-1/2 top-0 z-20 -translate-x-1/2" />
          </>
        ) : (
          <>
            <PhoneMockup {...rest[0]} size="md" tilt={-6} className="absolute! left-2 top-16 z-10 w-48! opacity-95" />
            <PhoneMockup {...main} size="md" tilt={4} className="absolute! right-4 top-0 z-20" />
          </>
        )}
      </div>
    </div>
  );
}
