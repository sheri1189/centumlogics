import { CtaButtons, PageHero } from "@/components/sections/primitives";

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="This page wandered off" text="The link may be old or mistyped.">
      <CtaButtons primary={{ label: "Back to home", href: "/" }} secondary={{ label: "Contact us", href: "/contact" }} />
    </PageHero>
  );
}
