import { LegalPage } from "@/components/sections/legal-page";
import { terms } from "@/data/legal";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Terms", "Terms for the Centumlogics website.", "/terms");

export default function Page() {
  return <LegalPage title="Terms" sections={terms} />;
}
