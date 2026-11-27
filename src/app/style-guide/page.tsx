import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const metadata: Metadata = { title: "Style guide", robots: { index: false, follow: false } };

const colors = ["background", "surface", "card", "primary", "secondary", "accent", "highlight", "muted", "foreground", "muted-foreground", "border"];

export default function StyleGuide() {
  return (
    <div className="container-x space-y-12 pb-20 pt-28">
      <h1 className="text-4xl font-semibold">Style guide</h1>
      <section className="space-y-8 rounded-2xl border bg-background p-6 text-foreground">
          <h2 className="text-2xl font-semibold">Brand theme</h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {colors.map((c) => (
              <li key={c} className="text-xs"><div className="mb-1 h-16 rounded-lg border" style={{ background: `var(--${c})` }} />{c}</li>
            ))}
          </ul>
          <div className="h-12 rounded-lg bg-brand-gradient" />
          <div>
            <p className="font-heading text-5xl font-semibold">Heading <span className="text-gradient">gradient</span></p>
            <p className="font-heading text-3xl font-semibold">Section heading</p>
            <p className="text-lg">Large body text in Inter.</p>
            <p className="text-sm text-muted-foreground">Small muted text.</p>
            <p className="font-mono text-xs uppercase tracking-widest text-highlight">Mono label</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="xl">Primary</Button>
            <Button variant="outline" size="xl">Outline</Button>
            <Button variant="secondary" size="xl">Secondary</Button>
            <Badge>Badge</Badge>
            <Badge variant="outline">Outline badge</Badge>
          </div>
          <Card className="max-w-sm"><CardHeader><CardTitle>Card title</CardTitle></CardHeader><CardContent>Card content.</CardContent></Card>
          <Input aria-label="Example input" placeholder="Form input" className="max-w-sm" />
      </section>
    </div>
  );
}
