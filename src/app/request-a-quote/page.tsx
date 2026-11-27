import { ClipboardList } from "lucide-react";
import { QuoteForm } from "@/components/forms/quote-form";
import { PageHero, Section } from "@/components/sections/primitives";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Request a Quote", "Tell us about your AI or software project and get a scoped quote.", "/request-a-quote");

export default function Quote() {
  return (
    <>
      <PageHero icon={ClipboardList} eyebrow="Request a quote" title="Scope your project in four short steps" text="The more you share, the more useful our reply will be." />
      <Section><div className="mx-auto max-w-2xl"><QuoteForm /></div></Section>
    </>
  );
}
