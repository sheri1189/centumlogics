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
- No PHP or WordPress in this website's build or in service copy (also WooCommerce). Exception (client brief, 2026-12-01): a case study of a product that really was built in PHP/Laravel says so (PrebuiltProfit).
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

## Product case study (PhonaticAgent)
`src/content/work/ai-receptionist.mdx` is the flagship. It may use screenshots (client request), always inside `LaptopMockup` (`screen-gallery.tsx`); extra sections come from `product-sections.tsx`. Never publish names, emails, IPs, prices or internal finances in its screenshots; raw captures stay in `private-screenshots/`. Do not mention PHP or Laravel.

Every product case study needs a device mockup in the hero: `showcaseHero` (image sets), `heroPhones` (mobile apps) or `heroScreen` (one screenshot in a laptop). All "View full screen" buttons come from `Lightbox` (or the same style in `screen-gallery.tsx`) and show the text, except on tiny hero phones.

## Mobile app case study (Dudu)
`src/content/work/dudu-voice-expense-app.mdx`. Screenshots are always shown inside `PhoneMockup` (`phone-mockup.tsx`); sections come from `mobile-sections.tsx`. Never name the client; blur emails in screenshots.

## Web platform case study (PDFNova)
`src/content/work/pdfnova.mdx`. Reusable frames in `src/components/mockups/` (`LaptopFrame`, `PhoneFrame`, `DeviceShowcase`, `Lightbox`). Images are generated: `node scripts/prepare-pdfnova-images.mjs` (from `private-screenshots/pdfnova`) and `node scripts/capture-pdfnova-mobile.mjs` (env `PDFNOVA_URL`).

## PrebuiltProfit
`src/content/work/prebuiltprofit.mdx`, `imageSet: "prebuilt"`. Images: `node scripts/prepare-prebuilt-images.mjs` and `capture-prebuilt-mobile.mjs` (env `PREBUILT_URL`). No earnings or income claims anywhere.

## Knowledge Assistant (RAG chatbot)
`src/content/work/knowledge-assistant.mdx`, `imageSet: "rag"`. Images: `node scripts/prepare-rag-images.mjs` (from `private-screenshots/rag_system_new`; the profile capture is never processed; laptop screens use the image's own ratio) and `node scripts/capture-rag-mobile.mjs` (needs env `RAG_WIDGET_KEY`; demo page in `scripts/rag-widget-demo/`). Never name backend, LLM or vector database on the page until confirmed. No customer counts or accuracy claims. Without a `liveUrl`, `heroCta` sets the hero button.

## Automation case study format
Template page: `src/content/work/cod-store-autopilot.mdx`. Follow it for every new automation case study.

### Rules for new pages
- Same structure, components, tone and length as the COD Store Autopilot page.
- They are working demo builds made in n8n with sample data. Say so. Never invent client names, testimonials, percentages, revenue figures or "results achieved".
- Add an "Expected impact" or "What it saves" section: realistic estimates, clearly worded as estimates.
- Never label capabilities "Results": set `resultsTitle: "What it is built to deliver"`.
- Never mention API keys, the n8n instance URL or any personal email, in text, captions or screenshots.
- Existing design tokens only. No new colors or fonts.

### Files and slugs
- Page: `src/content/work/<slug>.mdx`. The file name is the slug (kebab-case), URL `/work/<slug>`. No registration needed: route, listing, service pages, "Next" link and sitemap read the folder (`getEntries("work")` in `src/lib/content.ts`).
- Route: `src/app/work/[slug]/page.tsx`. Listing: `src/app/work/page.tsx`. Category values: `src/data/work.ts`.
- NO screenshots on case study pages or cards (the client found them blurry and uneven). Each case study has a `visual` list instead, drawn as one fixed 16:9 SVG diagram by `workflow-art.tsx`. Keep node labels short (about 13 characters) and use five nodes. Icon keys are listed in that file.
- Raw screenshots the user supplies are for checking facts only; keep them out of `public/` (`private-screenshots/` is git-ignored).

### Ordering
- `featured: true` first, then `date` ("YYYY-MM", newest first), then `order` (higher first).
- Home "Featured work" shows the first three entries with category "AI Automation". `/work` shows all, with category, industry and service filters.
- Only COD Store Autopilot is featured. A newer page pushes the third card off the home page.

### Frontmatter
| Field | Notes |
|---|---|
| `title`, `summary` | Also used as page metadata and Open Graph text |
| `client` | "Internal R&D" for demo builds |
| `category`, `subcategory` | "AI Automation"; a more specific type (e.g. "Document AI + Reminders") goes in `subcategory` |
| `industry`, `industrySlug` | Label; slug only if it matches a page in `src/data/industries.ts` (adds a link) |
| `services` | Service slugs from `src/data/services.ts`; each service page then links to the case study |
| `stack` | Tech badges |
| `date`, `order`, `featured` | See Ordering |
| `visual` | `[{ icon, label }]`, five workflow steps for the SVG diagram |
| `status` | Optional. Text before the first "." is the card badge; the page shows all of it |
| `resultsTitle`, `results`, `resultsNote` | Sidebar list and note |
| `modules` | `{ key, title, text }` small cards above the steps |
| `steps` | `[{ title?, items[] }]` for "Workflow at a glance" |
| `roadmap` | `{ title, text }` "Planned" cards |
| `stages` | `{ name, days }` (invoice chaser only) |
| `ctaTitle`, `ctaLabel` | Closing banner; button goes to /contact |

### Page order (as rendered)
1. Hero: eyebrow "category · industry", title, summary, status badge, client and industry link, "Request a Quote"
2-3. "How it connects": the SVG diagram from `visual`
4. "Workflow at a glance": `modules` cards, then the numbered step diagram
5. Escalation stages (only with `stages`)
7. MDX body beside a sidebar (results list and note, tech stack, services used). COD body headings: "## The challenge", "## What we built", "## Built to be safe". New pages put "## Expected impact" or "## What it saves" after these
8. "Next" case study link
9. Roadmap (only with `roadmap`)
10. CTA banner

### Components
- `src/components/sections/case-study.tsx`: `Shot`, `StepDiagram`, `Stages`
- `status-badge.tsx`: `StatusBadge`. `cards.tsx`: `Chips`, `Flow`. `primitives.tsx`: `PageHero`, `Section`, `Heading`, `CtaButtons`, `CtaBanner`

### Metadata and OG
- `pageMeta(title, summary, path)` in `src/lib/metadata.ts` sets title, description, canonical and Open Graph text. `src/app/work/[slug]/opengraph-image.tsx` generates the share image (colors in `src/data/og.ts`). Case studies have no JSON-LD.

### Hard-coded text to watch
- Roadmap heading is "What's next: the full COD Store Autopilot": make it configurable before another page uses `roadmap`.
- `Stages` prints "days overdue" and the heading "Three stages, one tone at a time": invoice-specific.

## Clinmora (clinic management software)
`src/content/work/clinmora-clinic-management-software.mdx`, `imageSet: "clinmora"`, live demo https://clinmora.reshortai.com. Built with Laravel (PHP), React and a Rust PDF service, and the page says so (same exception as PrebuiltProfit). Images: `node scripts/prepare-clinmora-images.mjs` (from `private-screenshots/clinmora`; the login capture is never processed, it shows an email address and an error). Laptop screens use the image's own ratio. Demo data only: fictional clinic and sample patients. No customer counts or measured results. Do not call the Agent Center AI until confirmed.

