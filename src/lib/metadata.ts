import type { Metadata } from "next";
import { company } from "@/data/site";

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: company.name, type: "website" },
  };
}
