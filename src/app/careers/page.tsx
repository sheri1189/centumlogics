import { Users, Mail, Send } from "lucide-react";
import { FeatureGrid, Timeline } from "@/components/sections/cards";
import { CtaBanner, Heading, PageHero, Section } from "@/components/sections/primitives";
import { Button } from "@/components/ui/button";
import { hiringSteps, openRoles, values } from "@/data/company";
import { servicesIn } from "@/data/services";
import { company } from "@/data/site";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Careers", "Join Centumlogics and build AI that does real work.", "/careers");

const mail = (subject: string) => `mailto:${company.email}?subject=${encodeURIComponent(subject)}`;

export default function Careers() {
  return (
    <>
      <PageHero icon={Users} eyebrow="Careers" title={<>Build AI that <span className="text-gradient">does real work</span></>} text="Solve practical problems for businesses, ship often and keep learning as the tools change.">
        <Button asChild size="xl"><a href={mail("Open application")}><Mail aria-hidden /> Email your application</a></Button>
      </PageHero>
      <Section>
        <Heading eyebrow="Why join us" title="How we like to work" />
        <FeatureGrid items={values} />
      </Section>
      <Section className="bg-surface">
        <Heading eyebrow="What you could work on" title="The kind of problems we take on" />
        <FeatureGrid items={servicesIn("ai").map((s) => ({ title: s.title, text: s.short }))} />
      </Section>
      <Section>
        <Heading eyebrow="Applying" title="What to expect" />
        <Timeline steps={hiringSteps} />
      </Section>
      <Section className="bg-surface">
        <Heading eyebrow="Open roles" title="Current openings" />
        {openRoles.length === 0 ? (
          <div className="max-w-xl rounded-2xl border bg-card p-8">
            <p className="text-muted-foreground">There are no advertised roles right now. If you think you would fit, we are still happy to hear from you.</p>
            <Button asChild size="xl" className="mt-6"><a href={mail("Open application")}><Send aria-hidden /> Introduce yourself</a></Button>
          </div>
        ) : (
          <ul className="divide-y border-y">
            {openRoles.map((r) => (
              <li key={r.title} className="flex flex-wrap items-center justify-between gap-4 py-5">
                <span><span className="block font-semibold">{r.title}</span><span className="text-sm text-muted-foreground">{r.type} · {r.location}</span></span>
                <Button asChild><a href={mail(`Application: ${r.title}`)}><Send aria-hidden /> Apply</a></Button>
              </li>
            ))}
          </ul>
        )}
      </Section>
      <CtaBanner />
    </>
  );
}
