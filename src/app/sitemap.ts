import type { MetadataRoute } from "next";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { company } from "@/data/site";
import { getEntries } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/services", "/ai-ecosystem", "/industries", "/work", "/about", "/careers", "/blog", "/contact", "/request-a-quote", "/privacy-policy", "/terms",
    ...services.map((s) => `/services/${s.slug}`),
    ...industries.map((i) => `/industries/${i.slug}`),
    ...getEntries("work").map((w) => `/work/${w.slug}`),
    ...getEntries("blog").map((p) => `/blog/${p.slug}`),
  ];
  return paths.map((p) => ({ url: `${company.url}${p}` }));
}
