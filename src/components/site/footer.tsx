import { PageIcon } from "@/components/sections/icons";
import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { industries } from "@/data/industries";
import { servicesIn } from "@/data/services";
import { company, companyLinks, legalLinks, socials } from "@/data/site";
import { Logo } from "./logo";

const columns = [
  { title: "AI Solutions", links: servicesIn("ai").map((s) => ({ label: s.title, href: `/services/${s.slug}` })) },
  { title: "Software Development", links: servicesIn("software").map((s) => ({ label: s.title, href: `/services/${s.slug}` })) },
  { title: "Company", links: [{ label: "AI Ecosystem", href: "/ai-ecosystem" }, { label: "Our Work", href: "/work" }, ...companyLinks, { label: "Contact", href: "/contact" }] },
  { title: "Industries", links: industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` })) },
];

export function Footer() {
  const links = socials.filter((s) => s.href);
  return (
    <footer className="section-art border-t bg-surface pb-16 sm:pb-0">
      <div className="container-x grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <Link href="/" aria-label="Centumlogics home" className="inline-block transition hover:opacity-80">
            <Logo />
          </Link>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">{company.tagline}</p>
          {links.length > 0 && (
            <ul className="mt-4 flex gap-4 text-sm">
              {links.map((s) => <li key={s.label}><a href={s.href} rel="noopener noreferrer" target="_blank" className="hover:text-accent">{s.label}</a></li>)}
            </ul>
          )}
        </div>
        <address className="space-y-3 text-sm not-italic">
          <a href={company.mapHref} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-accent"><MapPin aria-hidden className="size-4 shrink-0 text-accent" /> {company.address}</a>
          <a href={company.phoneHref} className="flex gap-3 hover:text-accent"><Phone aria-hidden className="size-4 shrink-0 text-accent" /> {company.phone}</a>
          <a href={`mailto:${company.email}`} className="flex gap-3 hover:text-accent"><Mail aria-hidden className="size-4 shrink-0 text-accent" /> {company.email}</a>
        </address>
        <NewsletterForm />
      </div>
      <nav aria-label="Footer" className="container-x grid grid-cols-2 gap-8 border-t py-12 lg:grid-cols-4">
        {columns.map((c) => (
          <div key={c.title}>
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">{c.title}</p>
            <ul className="space-y-2.5">
              {c.links.map((l) => <li key={l.href}><Link href={l.href} className="flex items-start gap-2 text-sm hover:text-accent"><PageIcon href={l.href} className="mt-0.5 size-4 shrink-0 text-highlight" /> {l.label}</Link></li>)}
            </ul>
          </div>
        ))}
      </nav>
      <div className="container-x flex flex-col justify-between gap-3 border-t py-6 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
        <ul className="flex gap-5">
          {legalLinks.map((l) => <li key={l.href}><Link href={l.href} className="flex items-center gap-2 hover:text-accent"><PageIcon href={l.href} className="size-4" /> {l.label}</Link></li>)}
        </ul>
      </div>
    </footer>
  );
}
