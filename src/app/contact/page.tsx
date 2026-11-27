import { Mail, MapPin, Phone, MessagesSquare } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { Timeline } from "@/components/sections/cards";
import { FaqList } from "@/components/sections/faq";
import { Heading, PageHero, Section } from "@/components/sections/primitives";
import { afterContact } from "@/data/company";
import { faqs } from "@/data/home";
import { company } from "@/data/site";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Contact", "Book a free AI consultation with Centumlogics.", "/contact");

const details = [
  { icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}` },
  { icon: Phone, label: "Phone", value: company.phone, href: company.phoneHref },
  { icon: MapPin, label: "Office (view map)", value: company.address, href: company.mapHref },
];

export default function Contact() {
  return (
    <>
      <PageHero icon={MessagesSquare} eyebrow="Contact" title="Tell us what slows you down" text="Book a free AI consultation or ask a question. We read every message." />
      <Section>
        <h2 className="sr-only">Contact details and form</h2>
        <div className="grid gap-8 lg:grid-cols-[20rem_1fr]">
          <ul className="space-y-4">
            {details.map((d) => (
              <li key={d.label}>
                <a href={d.href} className="card-hover flex gap-4 rounded-2xl border bg-card p-5">
                  <d.icon aria-hidden className="size-5 shrink-0 text-accent" />
                  <span className="min-w-0"><span className="block text-sm text-muted-foreground">{d.label}</span><span className="break-words">{d.value}</span></span>
                </a>
              </li>
            ))}
          </ul>
          <ContactForm />
        </div>
      </Section>
      <Section className="bg-surface">
        <Heading eyebrow="Next steps" title="What happens after you write" />
        <Timeline steps={afterContact} />
      </Section>
      <Section>
        <Heading center eyebrow="FAQ" title="Before you send it" />
        <FaqList faqs={faqs.slice(0, 4)} />
      </Section>
    </>
  );
}
