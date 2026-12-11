# Things to fill in or confirm

## Assets and content
- [x] Logo added (public/logo.svg). Still open: favicon from the logo mark
- [ ] Social links (src/data/site.ts) - hidden until filled
- [ ] Team members (src/data/company.ts) - section hidden while empty
- [x] Case study A: AI YouTube video automation
- [x] Case studies: lead loss watchdog, promise tracker, invoice chaser
- [ ] Promise tracker sheet shows each promise twice (test run processed twice) - retake or fix the workflow
- [x] COD Store Autopilot (flagship); there are now five AI Automation case studies
- [ ] COD: add live-store results after the pilot
- [ ] Real testimonials (src/data/home.ts) - section hidden while empty
- [ ] Extra stats, if any (src/data/home.ts)
- [ ] Client logos, only with permission

## Written by Claude - please confirm they are true for your company
- [ ] FAQ answers on code ownership, support plans, privacy and data handling
- [ ] Service descriptions, features and technology lists (src/data/services.ts)
- [ ] Typical durations for each AI cycle stage (src/data/ecosystem.ts)
- [ ] Budget ranges in the quote form (src/lib/schemas.ts)
- [ ] Company story, mission, vision and values
- [ ] "Free AI consultation" offer
- [ ] Privacy policy and terms: legal review (pages say "Draft wording, pending legal review")
- [ ] Hiring steps and "what happens after you write" (src/data/company.ts)
- [ ] Blog posts
- [ ] Industry pages describe possible use cases, not delivered projects - keep or remove?

## Chat and WhatsApp
- [ ] Confirm (+92) 343 4417145 is on WhatsApp (src/lib/whatsapp.ts)
- [ ] Check the preset answers of Centum AI (src/data/assistant.ts)

## Setup
- [ ] Copy .env.example to .env.local and fill the SMTP_* and CONTACT_* values (forms show an error until then). Local and VPS are set; Vercel still needs them if used.

## Not built yet
- [ ] Centum AI with a real language model (today it is a guided assistant with preset answers; needs an AI API key)
- [ ] Generated Open Graph images, Lighthouse pass, full accessibility review
- [ ] README

- [x] contract-renewal-trap-alert: workflow, sheet, extra added
- [ ] contract-renewal-trap-alert: the workflow also drafts a cancellation email (unsent) and reminds at 30, 14, 7, 3, 1 days - add to the page?

## Automation case studies
- [ ] Demo videos for the case studies (none yet)
- [ ] Confirm each workflow does what its page says, especially the six written from briefs without screenshots
- [ ] Contract alert: the n8n canvas also drafts a cancellation email and reminds at 30, 14, 7, 3, 1 days - add to the page?
- [ ] Data request handler: US deadlines differ from GDPR's one month - have the wording reviewed
- [ ] Connect the centumlogics.com domain: canonical links and share images point there
- [ ] Old screenshot files are still in public/work and are publicly reachable - delete if no longer wanted

## PhonaticAgent case study
- [ ] Confirm exact tech stack with Hasan (src/content/work/ai-receptionist.mdx). The brief listed Laravel (PHP); left out because of the "no PHP" rule - confirm
- [ ] Confirm SMS status: page says texting starts after US A2P 10DLC registration
- [ ] Better screenshots with sample data (current ones show zeros and test calls), taken without the support-view banner
- [ ] App is branded "AI Receptionist" while the landing page says "PhonaticAgent"
- [ ] The landing page and app show prices; screenshots with prices were cropped out

## Dudu mobile app case study
- [ ] The settings screen shows "Automatic" plus 7 languages; page says "8 language options" - confirm, or is a language missing?
- [ ] Better screenshots with realistic sample data (report shows $0, entries show very large amounts)
- [ ] Confirm the client agrees to the app name and screens being public
- [ ] App store links, once published

## PDFNova case study
- [ ] Confirm exact stack with Hasan: database, queue, storage, OCR engine, hosting
- [x] Live URL confirmed by you: https://test.reshortai.com
- [ ] The API docs on the product show pdfnova.app as base URL - check which domain is intended long term
- [ ] After changing the URL, re-run scripts/capture-pdfnova-mobile.mjs with PDFNOVA_URL
- [ ] Mobile capture: all pages captured; no failures
- [ ] Product bug seen: /developers overflows to the right on a phone
- [ ] Confirm the client label ("Centumlogics build")

## PrebuiltProfit case study
- [ ] Confirm PrebuiltProfit is happy to be shown BEFORE this goes live (client permission)
- [ ] Confirm database (page says MySQL), queue driver, AI model/provider and hosting with Hasan
- [ ] Mobile capture: home and quiz steps 1-4 captured, no failures
- [ ] Super admin overview is shown with tenant names and emails blurred (top screen only)
- [ ] Skipped screenshots: superadmin analytics, orders, support; plans; profit calculator (shows large profit and margin figures with no cost set)
- [ ] Product site: the home page video says "coming soon"
- [ ] PhonaticAgent: Laravel was left out earlier because of the no-PHP rule - add it now?

## Knowledge Assistant case study (RAG chatbot)
- [ ] Confirm backend framework, LLM provider, embedding model, vector database and hosting with Hasan (not on the page, do not guess)
- [ ] Live link is https://adminassistant.reshortai.com (login page with Register). Confirm a visitor can really sign up and try it, otherwise change the hero button text
- [ ] RAG_WIDGET_KEY: set it in `.env.local` (site key of a demo account, never commit it), then run `node scripts/capture-rag-mobile.mjs`. Mobile widget screens (closed, open, answered) are missing until then, and their gallery groups stay hidden
- [ ] Re-capture dashboard, chat insights, leads and follow-ups with a demo account that has sample data (current screens show a new account with zero counts and an empty leads list)
- [ ] Profile screenshots (personal email) are never processed or published; originals are only in `private-screenshots/rag_system/` and `private-screenshots/rag_system_new/`
- [ ] Owner name "Sheharyar Ahmed" is visible in every admin screen (kept on request): confirm it is fine to show

