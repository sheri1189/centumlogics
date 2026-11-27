import { RefreshCw } from "lucide-react";
import { FeatureGrid } from "@/components/sections/cards";
import { Reveal } from "@/components/sections/motion";
import { Orbit } from "@/components/sections/orbit";
import { CtaBanner, CtaButtons, Heading, PageHero, Section } from "@/components/sections/primitives";
import { buildingBlocks, responsibleAi } from "@/data/ecosystem";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("The Centum AI Ecosystem", "How Centumlogics discovers, designs, builds, deploys and scales AI for businesses.", "/ai-ecosystem");

export default function Ecosystem() {
  return (
    <>
      <PageHero icon={RefreshCw} eyebrow="The Centum AI Ecosystem" title={<>Launch day is <span className="text-gradient">where the real work starts</span></>} text="An AI system meets new questions every week. Our five-stage cycle keeps checking its answers, watching its cost and extending it to the next task.">
        <CtaButtons />
      </PageHero>
      <Section>
        <Heading center eyebrow="The cycle" title="Five stages around your business" />
        <Orbit />
      </Section>
      <Section className="bg-surface">
        <Heading eyebrow="What runs inside" title="The building blocks" />
        <FeatureGrid items={buildingBlocks} />
      </Section>
      <Section>
        <Heading eyebrow="Responsible AI" title="Useful, supervised and accountable" />
        <div className="grid gap-4 sm:grid-cols-2">
          {responsibleAi.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08} className="card-hover flex gap-5 rounded-2xl border bg-card p-6">
              <r.icon aria-hidden className="size-7 shrink-0 text-accent" />
              <div>
                <h3 className="text-lg font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
      <CtaBanner title="Let's build your AI ecosystem" />
    </>
  );
}
