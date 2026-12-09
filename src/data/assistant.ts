import { company } from "./site";

export type Topic = {
  id: string;
  question: string;
  answer: string;
  link?: { label: string; href: string };
  keywords: RegExp;
};

// Preset answers for the guided assistant. Keep them in line with the site's FAQs.
export const topics: Topic[] = [
  {
    id: "services", question: "What does Centumlogics do?",
    answer: "We build AI agents, chatbots, workflow automation and knowledge assistants, plus the websites, apps and business software around them.",
    link: { label: "See all services", href: "/services" }, keywords: /service|what do you|offer|build|company|about/i,
  },
  {
    id: "automate", question: "What can AI automate for me?",
    answer: "Good candidates are frequent, rule-based tasks: replying to inquiries, booking appointments, entering data from documents, sending status updates and sorting email.",
    link: { label: "See our work", href: "/work" }, keywords: /automat|ai (can|do)|agent|task|chatbot|whatsapp/i,
  },
  {
    id: "price", question: "How much does a project cost?",
    answer: "It depends on scope: how many steps the task has, which systems it connects to and how much it may do unsupervised. Share the details and we will send a quote.",
    link: { label: "Request a quote", href: "/request-a-quote" }, keywords: /price|cost|quote|budget|charge|fee|rate|kitn/i,
  },
  {
    id: "time", question: "How long does it take?",
    answer: "We aim to show a prototype early and give you a dated plan once we understand the task. Narrow workflows move fastest.",
    keywords: /long|time|timeline|deadline|week|month|duration/i,
  },
  {
    id: "data", question: "How is my data protected?",
    answer: "We list the data the system needs, limit access to that list and name every provider that will process it before launch. Sensitive actions wait for human approval.",
    link: { label: "Our approach to AI", href: "/ai-ecosystem" }, keywords: /data|privacy|secur|safe|confidential/i,
  },
  {
    id: "support", question: "Do you support it after launch?",
    answer: "Yes. A support plan covers monitoring, fixes and improvements, and you choose the level.",
    keywords: /support|maintain|after|fix|update/i,
  },
  {
    id: "experience", question: "How experienced are you?",
    answer: `${company.years} years of building software, with ${company.clients}+ clients served.`,
    link: { label: "About us", href: "/about" }, keywords: /experience|years|clients|portfolio|trust/i,
  },
  {
    id: "contact", question: "Where are you and how can I reach you?",
    answer: `Our office is at ${company.address}. Phone: ${company.phone}. Email: ${company.email}.`,
    link: { label: "Contact page", href: "/contact" }, keywords: /where|address|office|location|phone|email|contact|reach/i,
  },
];

export const quickStart = ["services", "automate", "price", "data"];
