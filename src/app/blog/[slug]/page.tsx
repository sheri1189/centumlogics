import { List } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBanner, JsonLd, PageHero, Section } from "@/components/sections/primitives";
import { company } from "@/data/site";
import { formatDate, getEntries, getEntry } from "@/lib/content";
import { pageMeta } from "@/lib/metadata";

export const dynamicParams = false;
export const generateStaticParams = () => getEntries("blog").map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getEntry("blog", (await params).slug);
  return p ? pageMeta(p.title, p.summary, `/blog/${p.slug}`) : {};
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getEntry("blog", slug);
  if (!post) notFound();
  const related = getEntries("blog").filter((p) => p.slug !== slug).slice(0, 2);
  const { default: Body } = await import(`@/content/blog/${slug}.mdx`);

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: post.title, description: post.summary, datePublished: post.date, author: { "@type": "Organization", name: post.author }, publisher: { "@type": "Organization", name: company.name } }} />
      <PageHero eyebrow={post.category!} title={post.title} text={`${post.author} · ${formatDate(post.date)} · ${post.readingTime} min read`} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[14rem_1fr]">
          <nav aria-label="Table of contents" className="h-fit text-sm lg:sticky lg:top-28">
            <p className="mb-3 flex items-center gap-2 font-semibold"><List aria-hidden className="size-4 text-accent" /> On this page</p>
            <ul className="space-y-2">{post.toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="text-muted-foreground hover:text-accent">{t.text}</a></li>)}</ul>
          </nav>
          <article className="prose-brand max-w-2xl"><Body /></article>
        </div>
        <h2 className="mb-5 mt-16 text-2xl font-semibold">Related posts</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {related.map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`} className="card-hover block h-full rounded-2xl border bg-card p-6 font-medium">{p.title}</Link></li>)}
        </ul>
      </Section>
      <CtaBanner />
    </>
  );
}
