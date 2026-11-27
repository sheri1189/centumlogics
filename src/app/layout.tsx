import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import { MotionProvider } from "@/components/sections/motion";
import { Assistant } from "@/components/site/assistant";
import { Cursor } from "@/components/site/cursor";
import { FloatingActions } from "@/components/site/floating-actions";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { company } from "@/data/site";
import "./globals.css";

// Sora: geometric headings. Inter: very readable body. JetBrains Mono: small labels.
const sora = Sora({ variable: "--font-sora", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: { default: `${company.name} | AI Agents, Automation and Software`, template: `%s | ${company.name}` },
  description: company.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sora.variable} ${inter.variable} ${mono.variable} antialiased`}>
      <body className="flex min-h-screen flex-col overflow-x-clip">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground">Skip to content</a>
        <MotionProvider>
          <Cursor />
          <Navbar />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
          <FloatingActions />
          <Assistant />
        </MotionProvider>
      </body>
    </html>
  );
}
