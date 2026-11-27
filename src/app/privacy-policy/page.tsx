import { LegalPage } from "@/components/sections/legal-page";
import { privacy } from "@/data/legal";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Privacy Policy", "Privacy Policy for the Centumlogics website.", "/privacy-policy");

export default function Page() {
  return <LegalPage title="Privacy Policy" sections={privacy} />;
}
