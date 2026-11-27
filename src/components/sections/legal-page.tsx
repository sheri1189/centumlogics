import { company } from "@/data/site";
import { PageHero, Section } from "./primitives";

export function LegalPage({ title, sections }: { title: string; sections: string[][] }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} text="Draft wording, pending legal review." />
      <Section>
        <div className="prose-brand max-w-2xl">
          {sections.map(([heading, text]) => <div key={heading}><h2>{heading}</h2><p>{text}</p></div>)}
          <h2>Contact</h2>
          <p>Questions? Email <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
        </div>
      </Section>
    </>
  );
}
