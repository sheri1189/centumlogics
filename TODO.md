# Things to fill in or confirm

## Assets and content
- [x] Logo added (public/logo.svg). Still open: favicon from the logo mark
- [ ] Social links (src/data/site.ts) - hidden until filled
- [ ] Team members (src/data/company.ts) - section hidden while empty
- [x] Case study A: AI YouTube video automation
- [x] Case studies: lead loss watchdog, promise tracker, invoice chaser
- [ ] public/work/watchdog-logs.png shows the website list, not the log sheet. Replace with a log sheet screenshot and update the caption
- [ ] public/work/promise-tracker-digest.png shows the test email, not the daily digest. Replace and update the caption
- [ ] Watchdog alert screenshot contains Roman Urdu text ("page par nahi mila") - retake with English text
- [ ] Promise tracker sheet shows each promise twice (test run processed twice) - retake or fix the workflow
- [x] COD Store Autopilot (flagship); there are now five AI Automation case studies
- [ ] COD screenshots: many n8n nodes show red warning triangles - configure, run and retake
- [ ] COD gallery file names do not match their content (orders = part A, alert = part B, report = parts C and D). Add real screenshots of the orders sheet, alert email and nightly report, then update captions
- [ ] COD: add live-store results after the pilot
- [ ] Confirm the screenshot and wording may be public for this confidential client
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
- [ ] Copy .env.example to .env.local and add Resend keys (forms show an error until then)

## Not built yet
- [ ] Centum AI with a real language model (today it is a guided assistant with preset answers; needs an AI API key)
- [ ] Generated Open Graph images, Lighthouse pass, full accessibility review
- [ ] README
