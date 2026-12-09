import { Code2, FileSignature, PlugZap, Timer, UserCheck, Users } from "lucide-react";

export const heroTasks = ["answer new leads", "book appointments", "update your records", "chase missing documents", "send status updates"];

// Illustrative hero demo, not live data or a client system.
export const workers = [
  { name: "Lead desk", job: "A new property inquiry arrives at night", steps: ["Greets the buyer on WhatsApp", "Asks budget, area and timing", "Saves the answers to your CRM", "Offers viewing slots and tells your team"] },
  { name: "Support desk", job: "A customer asks where their order is", steps: ["Finds the order in your store", "Checks the courier status", "Replies with a clear update", "Flags the case to staff if it is delayed"] },
  { name: "Operations desk", job: "A supplier emails an invoice", steps: ["Reads the totals and line items", "Matches them to the purchase order", "Prepares the accounting entry", "Waits for your approval before posting"] },
];

export const beforeAfter = {
  before: ["Inquiries wait until someone is free", "Details are copied between apps by hand", "Follow-ups depend on memory", "You learn about problems from customers"],
  after: ["Every inquiry gets an immediate first reply", "Records update as the conversation happens", "Reminders go out on schedule", "Exceptions are flagged to the right person"],
};

export const techStack = ["OpenAI", "Anthropic Claude", "Google Gemini", "n8n", "LangChain", "Next.js", "React", "Node.js", "Python", "FastAPI", "PostgreSQL", "Supabase", "AWS", "Shopify"];

// Only verified or self-evident numbers. [TODO: add real numbers here if you have them]
export const stats = [
  { value: 11, suffix: "+", label: "Years of experience" },
  { value: 132, suffix: "+", label: "Clients served" },
  { value: 12, suffix: "", label: "Services under one roof" },
  { value: 6, suffix: "", label: "Industries in focus" },
];

export const processSteps = [
  { title: "Map the work", text: "We sit with the people doing the task and write down each step, exception and delay." },
  { title: "Prototype it", text: "You try a rough working version early, while changing direction is still cheap." },
  { title: "Build and connect", text: "We develop in short cycles and plug into the tools you already pay for." },
  { title: "Launch and improve", text: "We go live under supervision, read the logs and fix what real use reveals." },
];

export const whyUs = [
  { icon: Code2, title: "Software roots", text: "More than a decade of shipping business systems sits behind every AI feature we propose." },
  { icon: Users, title: "One accountable team", text: "The same people design the agent, the integrations and the screens your staff use." },
  { icon: Timer, title: "Measured in hours", text: "We agree what should get faster before we build, then check whether it did." },
  { icon: UserCheck, title: "Approval where it counts", text: "You decide which actions run alone and which wait for a person." },
  { icon: PlugZap, title: "No forced replacement", text: "We start from your current tools and only suggest changing one when it blocks the goal." },
  { icon: FileSignature, title: "Terms in writing", text: "Scope, ownership and support are agreed before the first line of code." },
];

export const faqs = [
  { q: "What will an AI project cost?", a: "Price follows scope: how many steps the task has, which systems it touches and how much it may do unsupervised. Send us the details and we will quote it." },
  { q: "How soon could we see something working?", a: "We aim to show a prototype early and give you a dated plan once we understand the task. Narrow workflows move fastest." },
  { q: "What happens to our data?", a: "We list the data the system needs, limit access to that list and name every provider that will process it before launch." },
  { q: "Which AI models are behind your solutions?", a: "Mainly Anthropic Claude, OpenAI and Google Gemini. We compare them on your own examples and pick by quality, cost and privacy." },
  { q: "Will it work with the systems we have?", a: "Usually, through APIs, databases or automation tools. If a system cannot be connected cleanly, we tell you during discovery." },
  { q: "What support is there once it is live?", a: "A support plan covers monitoring, fixes and improvements. You choose the level." },
  { q: "Do we own what you build?", a: "Your agreement states ownership before work starts. Our standard approach is to hand over what we build for you once it is paid for." },
  { q: "What is the first step?", a: "A free AI consultation. Bring one task that eats your team's time and we will say honestly whether AI is the right fix." },
];

// Add ONLY real testimonials with permission. The section stays hidden while empty.
export const testimonials: { quote: string; name: string; role: string }[] = [];
