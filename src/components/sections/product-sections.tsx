import { pngSize, type Entry } from "@/lib/content";
import { FeatureGrid, Timeline } from "./cards";
import { Heading, Section } from "./primitives";
import { ScreenGallery } from "./screen-gallery";

/** Screens of one group; missing files are left out. */
function screensOf(entry: Entry, group: string) {
  return (entry.screens ?? []).flatMap((s) => {
    const size = s.group === group ? pngSize(s.src) : null;
    return size ? [{ src: s.src, alt: s.alt, caption: s.caption, ...size }] : [];
  });
}

export function ProductCover({ entry }: { entry: Entry }) {
  const size = entry.cover ? pngSize(entry.cover) : null;
  if (!size) return null;
  return (
    <Section>
      <Heading eyebrow="The product" title="What customers see first" />
      <ScreenGallery wide screens={[{ src: entry.cover!, alt: entry.coverAlt ?? entry.title, caption: "Public landing page", ...size }]} />
    </Section>
  );
}

/** Extra sections for a full product case study, driven by frontmatter. */
export function ProductSections({ entry }: { entry: Entry }) {
  return (
    <>
      {entry.features && (
        <Section className="bg-surface">
          <Heading eyebrow="Key features" title={entry.featuresTitle ?? "What the receptionist does"} />
          <FeatureGrid items={entry.features} />
        </Section>
      )}
      {entry.screens && (
        <Section>
          <Heading eyebrow="Inside the app" title="Run the day from one place" />
          <ScreenGallery screens={screensOf(entry, "day")} />
        </Section>
      )}
      {entry.setup && (
        <Section className="bg-surface">
          <Heading eyebrow="Onboarding" title="Six steps to the first answered call" />
          <div className="space-y-12">
            <Timeline steps={entry.setup.slice(0, 3)} />
            <Timeline steps={entry.setup.slice(3).map((s, i) => ({ ...s, label: `Step ${i + 4}` }))} />
            <ScreenGallery screens={screensOf(entry, "setup")} />
          </div>
        </Section>
      )}
      {entry.trust && (
        <Section>
          <Heading eyebrow="Trust and safety" title={entry.trustTitle ?? "Safety and data, built in"} />
          <FeatureGrid items={entry.trust} />
          <div className="mt-12">
            <ScreenGallery screens={screensOf(entry, "account")} />
          </div>
        </Section>
      )}
      {entry.platform && (
        <Section className="bg-surface">
          <Heading eyebrow="Platform side" title="Running it for many businesses" text={entry.platform} />
          <div className="max-w-3xl">
            <ScreenGallery wide screens={screensOf(entry, "platform")} />
          </div>
        </Section>
      )}
    </>
  );
}
