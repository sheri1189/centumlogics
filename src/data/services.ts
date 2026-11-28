import {
  Bot, MessagesSquare, Workflow, BookOpenCheck, Sparkles, PhoneCall,
  Code2, Globe, Cloud, ShoppingBag, Smartphone, PenTool, type LucideIcon,
} from "lucide-react";

export type Category = "ai" | "software";
type Item = { title: string; text: string };
export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  category: Category;
  title: string;
  short: string;
  icon: LucideIcon;
  headline: string;
  subheadline: string;
  pains: Item[];
  solution: string;
  features: Item[];
  steps: Item[];
  useCases: Item[];
  tech: string[];
  faqs: Faq[];
  related: string[];
};

export const categoryLabels: Record<Category, string> = {
  ai: "AI Solutions",
  software: "Software Development",
};

/** "Title: text" pairs keep the data below compact and readable. */
const items = (...lines: string[]): Item[] =>
  lines.map((line) => {
    const i = line.indexOf(": ");
    return { title: line.slice(0, i), text: line.slice(i + 2) };
  });

const aiFaqs: Faq[] = [
  { q: "How do you keep our data private?", a: "We agree up front which data the system may read, limit access to that, and keep secrets out of prompts and code. We also tell you which model provider processes the data so you can approve it before launch." },
  { q: "Does a person stay in control?", a: "Yes. Sensitive actions such as sending money, deleting records or making commitments to customers wait for human approval, and every action is logged." },
];

const softwareFaqs: Faq[] = [
  { q: "Who owns the code?", a: "Ownership is written into your agreement before work starts. Our standard approach is to hand over the source code for what we build for you once it is paid for." },
  { q: "Do you support the product after launch?", a: "Yes. We offer a support and improvement plan covering fixes, updates, monitoring and new features. You choose the level that suits you." },
];

type Input = Omit<Service, "category" | "faqs"> & { faqs: [string, string][] };

const make = (category: Category, s: Input): Service => ({
  ...s,
  category,
  faqs: [
    ...s.faqs.map(([q, a]) => ({ q, a })),
    ...(category === "ai" ? aiFaqs : softwareFaqs),
  ],
});

export const services: Service[] = [
  make("ai", {
    slug: "ai-agents", title: "AI Agents", icon: Bot,
    short: "Digital workers that complete multi-step tasks across your tools.",
    headline: "AI agents that do the work, not just talk about it",
    subheadline: "Give repetitive, multi-step work to an agent that reads, decides and acts inside your systems, with your team approving what matters.",
    pains: items(
      "Work stuck between tools: Staff copy details from email to CRM to spreadsheet, and things get lost on the way.",
      "Slow follow-up: Leads and requests wait hours or days because someone has to notice them first.",
      "Hiring to keep up: Every jump in volume means more people doing the same routine steps.",
    ),
    solution: "We build agents with a clear job description: what they can see, which tools they can use, when they must ask a person, and how success is measured.",
    features: items(
      "Tool use: The agent updates your CRM, sends messages, books slots and creates documents.",
      "Business rules: Your policies are built in, so the agent follows how you actually work.",
      "Approval steps: High-impact actions pause until a person confirms them.",
      "Memory and context: The agent sees history before it replies or acts.",
      "Activity logs: Review what was done, when and why.",
      "Evaluation: We test against real examples before and after launch.",
    ),
    steps: items(
      "Map the task: We document one workflow and its exceptions.",
      "Prototype: A working agent runs on sample data you can try.",
      "Connect: We integrate your tools with least-privilege access.",
      "Supervise and expand: It starts with approvals on, then gains autonomy as results prove out.",
    ),
    useCases: items(
      "Sales: Qualify inbound leads, update the CRM and book the first call.",
      "Operations: Turn emailed orders into system entries and flag mismatches.",
      "Support: Triage tickets, draft replies and escalate urgent cases.",
      "Finance: Match invoices to purchase orders and queue exceptions for review.",
    ),
    tech: ["Anthropic Claude", "OpenAI", "Google Gemini", "LangChain", "Python", "FastAPI", "PostgreSQL"],
    faqs: [
      ["How is an agent different from a chatbot?", "A chatbot answers questions. An agent also takes actions: it can look up a record, update it and follow up without being asked each step."],
      ["Where should we start?", "Pick one frequent, rule-heavy task with a clear finish line. It proves value quickly and keeps risk low."],
      ["What if the agent is unsure?", "It is designed to stop and hand the case to a person with the context attached, instead of guessing."],
    ],
    related: ["ai-workflow-automation", "rag-knowledge-assistants", "ai-voice-and-whatsapp-agents"],
  }),
  make("ai", {
    slug: "ai-workflow-automation", title: "AI Automation", icon: Workflow,
    short: "Any repeatable process, from data entry to content publishing, run automatically.",
    headline: "If your team repeats it, we can look at automating it",
    subheadline: "Sales follow-ups, document handling, reporting, content production and more. We connect your tools with n8n or custom code and add AI where judgment is needed.",
    pains: items(
      "Retyping: The same data is entered in several places.",
      "Dropped handoffs: Tasks stall between people and departments.",
      "No visibility: Nobody knows where a request is right now.",
    ),
    solution: "We design automations that move data, make routine decisions and alert people only when attention is needed.",
    features: items(
      "App integrations: CRM, email, sheets, accounting, messaging and APIs.",
      "Document reading: Extract fields from invoices, forms and emails.",
      "Smart routing: Classify and assign work automatically.",
      "Error handling: Retries and alerts when a step fails.",
      "Dashboards: Track volume, status and exceptions.",
      "Documentation: Your team knows what runs and how to change it.",
    ),
    steps: items(
      "Audit: We find the steps that cost the most time.",
      "Design: A clear flow with owners and exception paths.",
      "Build: Automations connected and tested on real samples.",
      "Monitor: We watch runs and improve weak steps.",
    ),
    useCases: items(
      "Real estate: Send portal leads to the CRM and assign an agent.",
      "Logistics: Read delivery documents and update shipment status.",
      "Repair shops: Create job cards and send status updates.",
      "Ecommerce: Sync orders, stock and customer notifications.",
      "Content: Turn a topic into a captioned video and publish it to YouTube.",
    ),
    tech: ["n8n", "Python", "FastAPI", "PostgreSQL", "AWS", "OpenAI", "Anthropic Claude"],
    faqs: [
      ["Do we need to replace our software?", "Usually not. We connect what you already use through APIs and integrations."],
      ["What happens when something breaks?", "Failed steps are logged and retried, and the right person is alerted."],
      ["Which workflow is worth automating first?", "Frequent, rule-based work with clear inputs. We help you rank candidates by effort and payoff."],
    ],
    related: ["ai-agents", "generative-ai-integration"],
  }),
  make("ai", {
    slug: "ai-chatbots", title: "AI Chatbots", icon: MessagesSquare,
    short: "Website and app assistants that answer instantly and capture leads.",
    headline: "Answer every customer in seconds, day or night",
    subheadline: "A chatbot trained on your own content that resolves common questions, collects leads and hands over to your team when needed.",
    pains: items(
      "Missed inquiries: Visitors ask after hours and leave before anyone replies.",
      "Repeat questions: Your team types the same answers all day.",
      "Rigid bots: Menu-style bots frustrate people and push them away.",
    ),
    solution: "We build a conversational assistant grounded in your services, policies and product data, with a clean handover to a human.",
    features: items(
      "Grounded answers: Replies come from your approved content.",
      "Lead capture: Collect name, need and contact details naturally.",
      "Human handover: Pass the full transcript to your team.",
      "Multilingual: Serve customers in the languages they use.",
      "Brand voice: Tone and boundaries match your business.",
      "Insights: See what customers ask and where answers are missing.",
    ),
    steps: items(
      "Collect content: FAQs, policies, product pages and past questions.",
      "Design the conversations: Goals, tone, limits and handover rules.",
      "Build and test: We test with real and awkward questions.",
      "Launch and tune: Review transcripts and close the gaps.",
    ),
    useCases: items(
      "Clinics: Answer timing and service questions and request appointments.",
      "Retail: Help shoppers choose products and check order status.",
      "Education: Guide applicants through courses and admission steps.",
    ),
    tech: ["Anthropic Claude", "OpenAI", "Google Gemini", "Next.js", "Supabase", "Python"],
    faqs: [
      ["Will it make things up?", "No AI system is perfect. We reduce the risk by grounding answers in your content, telling it to say when it does not know, and testing before launch."],
      ["Can it work on our existing website?", "Yes. It can be added to most websites with a small embed, whatever they are built with."],
      ["Can our team take over a chat?", "Yes. We can route conversations to your inbox, help desk or messaging tool."],
    ],
    related: ["ai-voice-and-whatsapp-agents", "rag-knowledge-assistants"],
  }),
  make("ai", {
    slug: "rag-knowledge-assistants", title: "Knowledge Assistants (RAG)", icon: BookOpenCheck,
    short: "Ask questions of your documents and get answers with sources.",
    headline: "Your company knowledge, answered in one question",
    subheadline: "A private assistant that searches your documents and replies with the source, so staff stop hunting through folders.",
    pains: items(
      "Scattered files: Answers are buried across drives, chats and inboxes.",
      "Key-person risk: A few people hold knowledge everyone needs.",
      "Slow onboarding: New staff take weeks to find their way.",
    ),
    solution: "We index your approved documents and build an assistant that retrieves the relevant passages before answering, and cites them.",
    features: items(
      "Source citations: Every answer links back to the document.",
      "Access control: People only see what they are allowed to.",
      "Fresh content: New and changed files are re-indexed.",
      "Many formats: PDFs, documents, sheets and web pages.",
      "Honest gaps: It says when the documents do not cover a question.",
      "Usage insights: Learn which knowledge is missing.",
    ),
    steps: items(
      "Choose sources: Decide what goes in and who sees it.",
      "Prepare: Clean and structure the content.",
      "Build: Retrieval, answers and permissions.",
      "Evaluate: Score answers against questions your team supplies.",
    ),
    useCases: items(
      "Healthcare: Find internal procedures and policy wording.",
      "Education: Answer staff and student handbook questions.",
      "Support teams: Surface fixes from manuals and past cases.",
    ),
    tech: ["LangChain", "PostgreSQL", "Supabase", "Python", "FastAPI", "OpenAI", "Anthropic Claude"],
    faqs: [
      ["What does RAG mean?", "Retrieval-augmented generation: the system first finds relevant passages in your content, then writes an answer based on them."],
      ["Is our content used to train public models?", "We choose provider settings and plans that match your privacy needs and show you the terms before any data is sent."],
      ["How accurate is it?", "It depends on the quality of your documents. We measure accuracy on your own questions and share the results."],
    ],
    related: ["ai-chatbots", "ai-agents"],
  }),
  make("ai", {
    slug: "generative-ai-integration", title: "Generative AI Integration", icon: Sparkles,
    short: "Add drafting, summarizing and search to software you already use.",
    headline: "Put generative AI inside the software you already run",
    subheadline: "Add practical AI features to your product or internal system without rebuilding it.",
    pains: items(
      "Copy and paste AI: Staff move sensitive text into public tools by hand.",
      "Slow content work: Drafts, summaries and descriptions take hours.",
      "Unclear starting point: You know AI could help but not where it fits.",
    ),
    solution: "We pick the features with real payoff and build them into your application with guardrails, logging and cost limits.",
    features: items(
      "Drafting: Replies, descriptions and reports from your data.",
      "Summaries: Long threads and documents made short.",
      "Smart search: Find by meaning, not just keywords.",
      "Classification: Tag and sort incoming content.",
      "Provider flexibility: Switch models without rewriting your app.",
      "Cost control: Limits, caching and usage reporting.",
    ),
    steps: items(
      "Identify: Shortlist features by value and risk.",
      "Prototype: Test prompts and models on your examples.",
      "Integrate: Build into your product with guardrails.",
      "Measure: Track quality, usage and cost.",
    ),
    useCases: items(
      "Ecommerce: Generate product descriptions for review.",
      "Real estate: Draft listings from property details.",
      "SaaS: Add in-app summaries and an assistant.",
    ),
    tech: ["OpenAI", "Anthropic Claude", "Google Gemini", "Node.js", "Python", "Next.js"],
    faqs: [
      ["Which model will you use?", "The one that fits the task, budget and privacy needs. We compare options on your own examples."],
      ["How do you control running costs?", "With usage limits, caching, smaller models for simple work and a visible usage report."],
      ["Can you add AI to software another team built?", "Often yes, after a review of the codebase or its APIs."],
    ],
    related: ["rag-knowledge-assistants", "custom-software-development"],
  }),
  make("ai", {
    slug: "ai-voice-and-whatsapp-agents", title: "Voice and WhatsApp Agents", icon: PhoneCall,
    short: "Agents that reply on WhatsApp and handle calls around the clock.",
    headline: "Meet customers on WhatsApp and the phone, around the clock",
    subheadline: "Agents that answer, qualify, book and follow up on the channels your customers already use.",
    pains: items(
      "Unanswered messages: Chats pile up faster than your team can reply.",
      "Missed calls: A missed call is often a lost customer.",
      "Forgotten follow-ups: Interested people go cold.",
    ),
    solution: "We build messaging and voice agents connected to your calendar and CRM, with a quick route to a real person.",
    features: items(
      "Instant replies: Greet and help at any hour.",
      "Qualification: Ask the right questions and score interest.",
      "Booking: Offer real slots and confirm them.",
      "Follow-ups: Reminders within messaging policy rules.",
      "Handover: Transfer to staff with a summary.",
      "Records: Conversations logged to your CRM.",
    ),
    steps: items(
      "Define: Goals, scripts, limits and consent.",
      "Set up channels: Business messaging and phone accounts.",
      "Build and test: Realistic conversations and edge cases.",
      "Go live: Start with supervision and refine.",
    ),
    useCases: items(
      "Real estate: Qualify buyers and schedule viewings.",
      "Healthcare: Confirm and reschedule appointments.",
      "Repair services: Share job status and approve quotes.",
    ),
    tech: ["WhatsApp Business Platform", "n8n", "Node.js", "Python", "OpenAI", "Google Gemini"],
    faqs: [
      ["Do we need a WhatsApp Business account?", "Yes. We help you set up the official business platform and follow its messaging rules."],
      ["Do callers know they are talking to AI?", "We recommend saying so clearly and offering a person on request."],
      ["Which languages are supported?", "Many, though quality varies by language and channel. We test your target languages first."],
    ],
    related: ["ai-agents", "ai-chatbots"],
  }),
  make("software", {
    slug: "custom-software-development", title: "Custom Software", icon: Code2,
    short: "Systems built around the way your business really works.",
    headline: "Software shaped around your business, not the other way around",
    subheadline: "Internal tools, portals and platforms that replace spreadsheets and workarounds.",
    pains: items(
      "Spreadsheet sprawl: Critical processes live in fragile files.",
      "Poor fit: Off-the-shelf tools force awkward workarounds.",
      "No single view: Reporting means stitching data by hand.",
    ),
    solution: "We design and build a system around your roles, rules and reports, ready for AI features from day one.",
    features: items(
      "Roles and permissions: The right access for each person.",
      "Dashboards: Live numbers instead of monthly guesswork.",
      "Integrations: Connected to the tools you keep.",
      "Audit trail: Know who changed what.",
      "Data migration: Bring your existing records across.",
      "Room to grow: Clean architecture you can extend.",
    ),
    steps: items(
      "Discovery: Requirements, users and priorities.",
      "Prototype: Clickable screens before code.",
      "Build: Working releases you review often.",
      "Launch and improve: Training, monitoring and updates.",
    ),
    useCases: items(
      "Repair businesses: Job tracking, parts and invoicing.",
      "Logistics: Dispatch, tracking and proof of delivery.",
      "Education: Admissions, fees and attendance.",
    ),
    tech: ["Next.js", "React", "Node.js", "Python", "FastAPI", "PostgreSQL", "AWS"],
    faqs: [
      ["Build or buy?", "If a ready product fits well, we will say so. Custom work pays off when your process is part of your advantage."],
      ["How long does it take?", "It depends on scope. We aim to release a useful first version early and build from there."],
      ["Can you take over an existing system?", "Yes, after a code and infrastructure review."],
    ],
    related: ["saas-development", "ai-workflow-automation"],
  }),
  make("software", {
    slug: "web-development", title: "Web Development", icon: Globe,
    short: "Fast, search-friendly websites and web apps that convert.",
    headline: "Websites that load fast and turn visitors into inquiries",
    subheadline: "Modern, accessible websites and web apps that are easy to find and easy to update.",
    pains: items(
      "Slow pages: Visitors leave before the page appears.",
      "Weak on mobile: Layouts break where most people browse.",
      "Hard to change: Small edits take far too long.",
    ),
    solution: "We build with a modern React stack, optimized for speed, search and accessibility.",
    features: items(
      "Performance: Optimized images, code and caching.",
      "Search ready: Clean structure, metadata and sitemaps.",
      "Accessible: Keyboard friendly with readable contrast.",
      "Easy content: Editing workflows that suit your team.",
      "Analytics: Measure what brings inquiries.",
      "AI ready: Add a chatbot or assistant any time.",
    ),
    steps: items(
      "Plan: Goals, pages and content.",
      "Design: Layouts for mobile and desktop.",
      "Develop: Build, integrate and test.",
      "Launch: Redirects, search setup and monitoring.",
    ),
    useCases: items(
      "Services firms: Lead-focused company websites.",
      "Real estate: Searchable property listings.",
      "Startups: Landing pages and web apps.",
    ),
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Supabase"],
    faqs: [
      ["Can you redesign our current site?", "Yes. We plan redirects so existing search traffic is protected."],
      ["Can we edit content ourselves?", "Yes. We choose an editing approach based on how often you publish."],
      ["Will it work on phones?", "Every page is designed mobile first and tested on several screen sizes."],
    ],
    related: ["ecommerce-development", "ui-ux-and-graphic-design"],
  }),
  make("software", {
    slug: "saas-development", title: "SaaS Development", icon: Cloud,
    short: "From idea to a subscription product with billing and accounts.",
    headline: "Take your SaaS idea from sketch to paying users",
    subheadline: "Product planning, build and launch for multi-user subscription software.",
    pains: items(
      "Too big to start: The first version keeps growing.",
      "Plumbing first: Accounts and billing delay the real feature.",
      "Scaling worries: Early shortcuts become expensive later.",
    ),
    solution: "We scope a focused first release and build it on a foundation with accounts, billing and data isolation.",
    features: items(
      "Multi-tenant: Each customer's data kept separate.",
      "Subscriptions: Plans, trials and invoices.",
      "Admin tools: Manage users and support requests.",
      "Product analytics: See which features get used.",
      "AI features: Assistants and automation where useful.",
      "Cloud delivery: Automated deploys and monitoring.",
    ),
    steps: items(
      "Shape: Define the audience and first release.",
      "Design: Core flows tested as a prototype.",
      "Build: Ship in short cycles.",
      "Grow: Use feedback and data to prioritize.",
    ),
    useCases: items(
      "Founders: An MVP to show users and investors.",
      "Agencies: A client portal sold as a product.",
      "Established firms: Turn an internal tool into SaaS.",
    ),
    tech: ["Next.js", "React", "Node.js", "Python", "PostgreSQL", "Supabase", "AWS"],
    faqs: [
      ["What should the first version include?", "Only what proves people will use and pay for the core idea."],
      ["Which payment providers can you use?", "That depends on your country and customers. We confirm availability during planning."],
      ["Can you work with our own developers?", "Yes, with shared repositories and clear handover."],
    ],
    related: ["custom-software-development", "mobile-app-development"],
  }),
  make("software", {
    slug: "ecommerce-development", title: "Ecommerce Development", icon: ShoppingBag,
    short: "Online stores with smooth checkout and connected operations.",
    headline: "Online stores that are easy to buy from and easy to run",
    subheadline: "Shopify and headless commerce builds connected to your stock, shipping and support.",
    pains: items(
      "Abandoned carts: Checkout is slow or confusing.",
      "Manual fulfilment: Orders and stock are updated by hand.",
      "Support load: Order status questions never stop.",
    ),
    solution: "We build the storefront and automate the work behind it.",
    features: items(
      "Storefront: Fast product and category pages.",
      "Checkout: Short, clear and mobile friendly.",
      "Inventory sync: One accurate stock figure.",
      "Notifications: Order updates sent automatically.",
      "Recommendations: Help shoppers find the right item.",
      "Reporting: Sales and stock at a glance.",
    ),
    steps: items(
      "Plan: Catalog, payments and shipping.",
      "Design: Shopping flows and brand styling.",
      "Build: Store, integrations and automation.",
      "Launch: Test orders, training and tracking.",
    ),
    useCases: items(
      "Retailers: Move from social selling to a real store.",
      "Wholesalers: Ordering portals with account pricing.",
      "Brands: Redesign to improve mobile checkout.",
    ),
    tech: ["Shopify", "Next.js", "React", "Node.js", "PostgreSQL"],
    faqs: [
      ["Shopify or custom?", "Shopify suits most stores. Headless or custom makes sense for unusual catalogs or workflows."],
      ["Can you migrate our products?", "Yes, including products, customers and redirects where the old platform allows export."],
      ["Can you add an AI shopping assistant?", "Yes. It can answer product questions and check order status."],
    ],
    related: ["web-development", "ai-chatbots"],
  }),
  make("software", {
    slug: "mobile-app-development", title: "Mobile Apps", icon: Smartphone,
    short: "iOS and Android apps your customers and teams actually use.",
    headline: "Mobile apps that earn their place on the home screen",
    subheadline: "Cross-platform apps for customers and field teams, with a solid backend.",
    pains: items(
      "Field work on paper: Updates reach the office late.",
      "Double cost: Separate iOS and Android builds drift apart.",
      "Low retention: Apps that are clumsy get deleted.",
    ),
    solution: "We build one well-designed app for both platforms where it fits, backed by secure APIs.",
    features: items(
      "Cross-platform: One codebase for iOS and Android.",
      "Offline support: Keep working with a weak signal.",
      "Notifications: Timely, useful alerts.",
      "Device features: Camera, location and scanning.",
      "Secure sign-in: Protected accounts and data.",
      "Store release: Help with listings and review.",
    ),
    steps: items(
      "Define: Users and the jobs they need done.",
      "Prototype: Tap through the app early.",
      "Build: Test builds on real devices.",
      "Release: Store submission and updates.",
    ),
    useCases: items(
      "Logistics: Driver apps with proof of delivery.",
      "Clinics: Patient booking and reminders.",
      "Field service: Job lists, photos and signatures.",
    ),
    tech: ["React Native", "React", "TypeScript", "Node.js", "Supabase", "PostgreSQL"],
    faqs: [
      ["Do you publish to the app stores?", "We prepare the builds and guide submission under your developer accounts."],
      ["Cross-platform or native?", "Cross-platform covers most business apps. We recommend native when performance or hardware needs demand it."],
      ["Can the app use our existing system?", "Yes, through APIs we connect or build."],
    ],
    related: ["ui-ux-and-graphic-design", "custom-software-development"],
  }),
  make("software", {
    slug: "ui-ux-and-graphic-design", title: "UI/UX and Graphic Design", icon: PenTool,
    short: "Clear interfaces and brand visuals that build trust.",
    headline: "Design that makes your product obvious to use",
    subheadline: "Research, interface design and brand assets that help people trust you and finish tasks.",
    pains: items(
      "Confused users: People cannot find the next step.",
      "Inconsistent brand: Every page and post looks different.",
      "Costly rework: Problems are discovered after development.",
    ),
    solution: "We design and test flows before they are built and give you a reusable design system.",
    features: items(
      "User flows: Remove unnecessary steps.",
      "Wireframes: Agree structure before polish.",
      "Prototypes: Test ideas by clicking through.",
      "Design system: Consistent colors, type and components.",
      "Brand assets: Logos, social and marketing graphics.",
      "Accessibility: Readable and usable for more people.",
    ),
    steps: items(
      "Understand: Goals, users and current problems.",
      "Explore: Flows and wireframes.",
      "Refine: Visual design and prototype testing.",
      "Hand over: Files and guidance for developers.",
    ),
    useCases: items(
      "SaaS: Simplify onboarding.",
      "Ecommerce: Improve product and checkout screens.",
      "New brands: Identity and launch assets.",
    ),
    tech: ["Figma", "Design tokens", "Tailwind CSS", "Prototyping"],
    faqs: [
      ["Can you design without developing?", "Yes. You receive organized files any developer can work from."],
      ["Do we get source files?", "Yes, on final delivery."],
      ["Can you improve an existing product?", "Yes. We start with a review of the main user journeys."],
    ],
    related: ["web-development", "mobile-app-development"],
  }),
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const servicesIn = (category: Category) => services.filter((s) => s.category === category);
