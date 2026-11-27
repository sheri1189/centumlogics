"use client";

import { PageIcon } from "@/components/sections/icons";
import { ArrowRight, ChevronDown, Menu, X, FileText } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { industries } from "@/data/industries";
import { categoryLabels, servicesIn, type Category } from "@/data/services";
import { companyLinks } from "@/data/site";
import { ASSISTANT_EVENT } from "@/lib/open-assistant";
import { cn } from "@/lib/utils";
import { AssistantButton } from "./assistant-button";
import { Logo } from "./logo";

const industryLinks = industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` }));
const serviceLinks = [
  { label: "All services", href: "/services" },
  ...[...servicesIn("ai"), ...servicesIn("software")].map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
];
const link = "rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:text-foreground";

type OpenMenu = "services" | "industries" | "company" | null;

export function Navbar() {
  const [open, setOpen] = useState<OpenMenu>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  const header = useRef<HTMLElement>(null);

  // Close menus when the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onPointer = (e: PointerEvent) => !header.current?.contains(e.target as Node) && setOpen(null);
    const closeDrawer = () => setMobile(false);
    onScroll();
    window.addEventListener(ASSISTANT_EVENT, closeDrawer);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener(ASSISTANT_EVENT, closeDrawer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  const trigger = (id: Exclude<OpenMenu, null>, label: string) => (
    <button type="button" className={cn(link, "flex cursor-pointer items-center gap-1")} aria-expanded={open === id} aria-controls={`menu-${id}`} onClick={() => setOpen(open === id ? null : id)}>
      {label} <ChevronDown aria-hidden className={cn("size-3.5 transition", open === id && "rotate-180")} />
    </button>
  );

  const dropdown = (id: "industries" | "company", label: string, items: { label: string; href: string }[]) => (
    <div className="relative">
      {trigger(id, label)}
      {open === id && (
        <ul id={`menu-${id}`} className="animate-in fade-in slide-in-from-top-2 absolute left-0 top-full mt-3 w-64 rounded-xl border bg-popover p-2 shadow-2xl">
          {items.map((i) => (
            <li key={i.href}><Link href={i.href} onClick={() => setOpen(null)} className={cn(link, "flex items-center gap-3 hover:bg-muted")}><PageIcon href={i.href} className="size-4 shrink-0 text-accent" /> {i.label}</Link></li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <header ref={header} className={cn("fixed inset-x-0 top-0 z-50 border-b border-transparent transition-colors", (scrolled || open) && "border-border bg-background/90 backdrop-blur-lg")}>
      <div className="container-x flex h-18 items-center justify-between gap-4">
        <Link href="/" aria-label="Centumlogics home"><Logo /></Link>

        <nav aria-label="Main" className="hidden items-center lg:flex">
          {trigger("services", "Services")}
          <Link href="/ai-ecosystem" className={cn(link, "whitespace-nowrap")}>AI Ecosystem</Link>
          {dropdown("industries", "Industries", industryLinks)}
          <Link href="/work" className={link}>Work</Link>
          {dropdown("company", "Company", companyLinks)}
          <Link href="/contact" className={link}>Contact</Link>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <AssistantButton className="hidden xl:inline-flex" />
          <Button asChild size="lg"><Link href="/request-a-quote"><FileText aria-hidden /> Request a Quote</Link></Button>
        </div>

        <Dialog.Root open={mobile} onOpenChange={setMobile}>
          <Dialog.Trigger asChild>
            <Button variant="outline" size="icon-lg" className="lg:hidden" aria-label="Open menu"><Menu aria-hidden /></Button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Content aria-describedby={undefined} className="fixed inset-0 z-[60] overflow-y-auto bg-background p-5">
              <Dialog.Title className="sr-only">Menu</Dialog.Title>
              <div className="mb-6 flex items-center justify-between">
                <Logo />
                <Dialog.Close asChild><Button variant="outline" size="icon-lg" aria-label="Close menu"><X aria-hidden /></Button></Dialog.Close>
              </div>
              {/* Any link click closes the drawer, including links to the current page. */}
              <div onClick={(e) => (e.target as HTMLElement).closest("a") && setMobile(false)}>
                <nav aria-label="Mobile" className="divide-y border-y">
                  {[
                    { label: "Services", items: serviceLinks },
                    { label: "Industries", items: industryLinks },
                    { label: "Company", items: companyLinks },
                  ].map((group) => (
                    <details key={group.label} className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-medium">
                        {group.label} <ChevronDown aria-hidden className="size-4 transition group-open:rotate-180" />
                      </summary>
                      <ul className="pb-3 pl-3">
                        {group.items.map((i) => <li key={i.href}><Link href={i.href} className="flex items-center gap-3 py-2 text-muted-foreground"><PageIcon href={i.href} className="size-4 shrink-0 text-accent" /> {i.label}</Link></li>)}
                      </ul>
                    </details>
                  ))}
                  {[["AI Ecosystem", "/ai-ecosystem"], ["Work", "/work"], ["Contact", "/contact"]].map(([l, h]) => <Link key={h} href={h} className="flex items-center gap-3 py-4 font-medium"><PageIcon href={h} className="size-4 shrink-0 text-accent"/> {l}</Link>)}
                </nav>
                <Button asChild size="xl" className="mt-6 w-full"><Link href="/request-a-quote"><FileText aria-hidden /> Request a Quote</Link></Button>
              </div>
              <AssistantButton className="mt-3 w-full" />
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>

      {open === "services" && (
        <div id="menu-services" className="animate-in fade-in slide-in-from-top-2 absolute inset-x-0 top-full hidden border-b bg-popover shadow-2xl lg:block">
          <div className="container-x grid max-h-[calc(100vh-9rem)] grid-cols-2 gap-8 overflow-y-auto py-6">
            {(["ai", "software"] as Category[]).map((category) => (
              <div key={category}>
                <p className="mb-3 flex items-center gap-2 px-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {categoryLabels[category]}
                  {category === "ai" && <span className="rounded-full bg-accent px-2 py-0.5 text-[0.65rem] font-bold text-accent-foreground">Core</span>}
                </p>
                <ul>
                  {servicesIn(category).map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} onClick={() => setOpen(null)} className="flex gap-3 rounded-lg p-3 transition hover:bg-muted">
                        <s.icon aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
                        <span><span className="block text-sm font-medium">{s.title}</span><span className="block text-xs text-muted-foreground">{s.short}</span></span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link href="/contact" onClick={() => setOpen(null)} className="flex items-center justify-center gap-2 border-t bg-surface py-4 text-sm text-accent">
            Not sure what you need? Book a free AI consultation <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
