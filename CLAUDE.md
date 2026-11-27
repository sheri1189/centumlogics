# Project: Centumlogics website rebuild

## Company
- Name: Centumlogics
- Positioning: AI-native software company. We build AI agents, automations and custom software that act as digital workers for business operations.
- Current site (for brand reference only): https://centumlogics.com
- Verified facts we may use: 11 years of experience, 132+ clients served, office at Meezan Executive Tower, Faisalabad, Pakistan, phone (+92) 343 4417145, email contact@centumlogics.com.
- Do NOT invent statistics, client names, client logos, awards or testimonials. Where real data is missing, use clearly marked placeholders like "[TODO: client logo]" and list every placeholder in TODO.md.

## Goal
Rebuild the website as a premium AI agency site. AI is the hero of the brand. Software development is the second pillar.

## Tech stack
- Next.js (latest stable, App Router, TypeScript, src/ directory)
- Tailwind CSS
- shadcn/ui for base components
- Framer Motion (motion) for animations
- lucide-react icons
- MDX for blog posts and case studies
- react-hook-form + zod for forms, server actions for submission, Resend for email
- next/font for fonts, next/image for images
- Deploy target: Vercel

## Brand
- Colors: extracted from https://centumlogics.com in Prompt 1 and stored as design tokens. Never hard-code colors in components; always use the tokens.
- Look and feel (updated 2026-11-27): premium animated AI agency site, dark deep teal throughout (no white sections), orange accent; large glows are teal only. Mono eyebrow labels, large two-tone headings, orbit diagram, numbered grids.
- Colors confirmed: teal #1E5359 (primary), orange #F29C50 (accent). Dark text on orange buttons.
- No PHP or WordPress: neither in the build nor mentioned in site content (this also excludes Laravel and WooCommerce).
- Client preferences: no grid/box backgrounds, no long dashes (use "-"), placeholders on every form field, dotted particle artwork (the client liked the particle wave) behind dark sections, all floating buttons on the bottom right. Avoid anything that looks AI-generated.
- All copy must be original: never reuse wording from any other website, including the old Centumlogics site.
- Hide team, testimonials and similar sections while real data is missing; /work shows ONLY real projects the company built (never examples presented as work). Old example designs are kept in content-archive/.
- Inspiration for design and structure only (never copy text or assets): https://www.xevensolutions.com/

## Information architecture
- / (Home)
- /services (overview), /services/[slug]
  - AI Solutions: ai-agents, ai-chatbots, ai-workflow-automation, rag-knowledge-assistants, generative-ai-integration, ai-voice-and-whatsapp-agents
  - Software Development: custom-software-development, web-development, saas-development, ecommerce-development, mobile-app-development, ui-ux-and-graphic-design
- /ai-ecosystem (how we build AI: the Centum AI cycle)
- /industries, /industries/[slug]: healthcare, real-estate, ecommerce-retail, education, logistics, repair-and-service-businesses
- /work, /work/[slug] (case studies, MDX)
- /about, /careers
- /blog, /blog/[slug] (MDX)
- /contact, /request-a-quote
- /privacy-policy, /terms

## Code rules
- All page content (services, industries, FAQs, nav, footer links) lives in typed data files under src/content or src/data, not hard-coded inside components.
- Reusable section components under src/components/sections, UI primitives under src/components/ui.
- Every page: unique metadata (title, description, Open Graph), one H1, semantic HTML, keyboard accessible, WCAG AA contrast.
- Respect prefers-reduced-motion.
- Mobile first. Test at 375px, 768px, 1280px, 1536px.
- Lighthouse target: 90+ on all four scores.
- Secrets only in .env.local, with an .env.example listing every variable.
- After each task, run `npm run lint` and `npm run build` and fix all errors before saying the task is done.

## Content voice
- Confident, clear, business-focused. Talk about outcomes (hours saved, faster replies, fewer errors), not buzzwords.
- Short paragraphs, scannable headings, one idea per section.
- US English.
