import { Bot, Code2, Eye, HeartHandshake, RefreshCw, ShieldCheck, type LucideIcon } from "lucide-react";

export const values: { title: string; text: string; icon: LucideIcon }[] = [
  { icon: HeartHandshake, title: "Honest advice", text: "If a checklist or an off-the-shelf tool solves it better than AI, we say so." },
  { icon: RefreshCw, title: "Show early, fix early", text: "You see working pieces often, so surprises happen while they are still cheap." },
  { icon: Eye, title: "Nothing hidden", text: "You can see what the system did, what it costs to run and where it struggles." },
  { icon: ShieldCheck, title: "Careful with data", text: "We ask for the least access that does the job and protect it as if it were ours." },
];

export const pillars: { title: string; icon: LucideIcon; text: string; points: string[]; href: string; cta: string }[] = [
  { icon: Bot, title: "AI that does the routine", text: "Agents, chatbots and automations that take on repetitive, multi-step work.", points: ["Customer replies and follow-ups", "Data entry and document reading", "Internal knowledge search"], href: "/services#ai", cta: "See AI solutions" },
  { icon: Code2, title: "Software that holds it together", text: "The websites, apps and internal systems that give AI somewhere reliable to work.", points: ["Custom business systems", "Web, SaaS and ecommerce", "Mobile apps and design"], href: "/services#software", cta: "See software services" },
];

export const milestones = [
  { label: "Where we began", title: "Building for the web", text: "Websites and web applications taught us to ship on real deadlines for real businesses." },
  { label: "How we grew", title: "Whole products and systems", text: "Clients asked for more: online stores, SaaS platforms, mobile apps and internal tools." },
  { label: "Where we are", title: "AI at the center", text: "We now design digital workers that run inside those systems, with people supervising them." },
];

export const purpose = [
  { title: "Our mission", text: "Hand repetitive work to software people can trust, so teams spend their day on judgment and customers." },
  { title: "Our vision", text: "A growing business of any size having capable digital workers beside its staff." },
];

// [TODO: team] Add real people (with their consent). The section stays hidden while empty.
export const team: { name: string; role: string }[] = [];

// Add open roles here; an empty list shows a friendly empty state.
export const openRoles: { title: string; type: string; location: string }[] = [];

// [TODO: confirm] Hiring steps.
export const hiringSteps = [
  { title: "Say hello", text: "Email us with your background and something you have built or designed." },
  { title: "Conversation", text: "We talk about your work, what you want to learn and how we operate." },
  { title: "Practical task", text: "A small, realistic exercise close to the work you would do." },
  { title: "Decision", text: "We share an answer and, if it is yes, the offer and start plan." },
];

export const afterContact = [
  { title: "We read your message", text: "A person reviews what you sent, not just an autoresponder." },
  { title: "We ask a few questions", text: "Enough to understand the task, the systems involved and the goal." },
  { title: "You get a recommendation", text: "What we would build, what we would leave alone and what it would take." },
];
