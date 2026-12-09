import { Layers } from "lucide-react";
import { ServiceCard } from "@/components/sections/cards";
import { CtaBanner, CtaButtons, Heading, PageHero, Section } from "@/components/sections/primitives";
import { categoryLabels, servicesIn, type Category } from "@/data/services";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Services", "AI agents, chatbots, automation and custom software development from Centumlogics.", "/services");

export default function Services() {
  return (
    <>
      <PageHero icon={Layers} eyebrow="Services" title={<>Digital workers, <span className="text-gradient">and the software around them</span></>} text="Start with the problem. We will pick the right mix of AI and engineering to solve it.">
        <CtaButtons />
      </PageHero>
      {(["ai", "software"] as Category[]).map((c) => (
        <Section key={c} id={c}>
          <Heading eyebrow={c === "ai" ? "Core" : "Second pillar"} title={categoryLabels[c]} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {servicesIn(c).map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
          </div>
        </Section>
      ))}
      <CtaBanner />
    </>
  );
}
