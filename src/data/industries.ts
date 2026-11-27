import { Building2, GraduationCap, HeartPulse, ShoppingCart, Truck, Wrench, type LucideIcon } from "lucide-react";

export type Industry = {
  slug: string;
  name: string;
  icon: LucideIcon;
  headline: string;
  teaser: string;
  challenges: string[];
  useCases: { title: string; text: string }[];
  services: string[];
  workflow: string[];
};

export const industries: Industry[] = [
  {
    slug: "healthcare", name: "Healthcare", icon: HeartPulse,
    headline: "Less front-desk load, more time for patients",
    teaser: "An assistant that books, confirms and reschedules appointments.",
    challenges: ["Phones stay busy with routine questions", "No-shows leave gaps in the day", "Patient details are retyped across systems"],
    useCases: [
      { title: "Appointment agent", text: "Offers open slots, confirms and reschedules on chat or WhatsApp." },
      { title: "Reminders", text: "Sends timely reminders and records replies." },
      { title: "Intake processing", text: "Reads submitted forms and prepares records for staff review." },
      { title: "Policy assistant", text: "Helps staff find procedures with the source attached." },
    ],
    services: ["ai-voice-and-whatsapp-agents", "ai-chatbots", "rag-knowledge-assistants"],
    workflow: ["Patient message", "AI agent", "Calendar", "Confirmation"],
  },
  {
    slug: "real-estate", name: "Real Estate", icon: Building2,
    headline: "Reply to every property lead while it is still warm",
    teaser: "An agent that qualifies leads on WhatsApp 24/7.",
    challenges: ["Leads arrive from many portals and chats", "Slow replies lose buyers", "Agents spend hours on unqualified inquiries"],
    useCases: [
      { title: "Lead qualification", text: "Asks budget, area and timing before an agent steps in." },
      { title: "Viewing scheduler", text: "Books viewings against real availability." },
      { title: "Listing drafts", text: "Writes listing copy from property details for review." },
      { title: "Follow-up", text: "Keeps interested buyers informed without manual chasing." },
    ],
    services: ["ai-voice-and-whatsapp-agents", "ai-agents", "web-development"],
    workflow: ["New lead", "AI qualifies", "CRM", "Viewing booked"],
  },
  {
    slug: "ecommerce-retail", name: "Ecommerce and Retail", icon: ShoppingCart,
    headline: "Sell more with fewer support messages",
    teaser: "A shopping assistant that answers product and order questions.",
    challenges: ["Order status questions flood the inbox", "Stock figures differ between channels", "Product content takes too long to write"],
    useCases: [
      { title: "Order assistant", text: "Answers where-is-my-order questions from live data." },
      { title: "Product guide", text: "Helps shoppers pick the right item." },
      { title: "Catalog content", text: "Drafts descriptions and tags for approval." },
      { title: "Stock alerts", text: "Flags low or mismatched inventory." },
    ],
    services: ["ecommerce-development", "ai-chatbots", "ai-workflow-automation"],
    workflow: ["Shopper question", "AI assistant", "Store data", "Instant answer"],
  },
  {
    slug: "education", name: "Education", icon: GraduationCap,
    headline: "Guide every applicant and support every student",
    teaser: "An admissions assistant that answers course and fee questions.",
    challenges: ["Admission seasons overwhelm staff", "Information is spread across handbooks and notices", "Follow-up with applicants is inconsistent"],
    useCases: [
      { title: "Admissions assistant", text: "Explains programs, fees and deadlines from approved content." },
      { title: "Handbook search", text: "Students and staff get answers with sources." },
      { title: "Application tracking", text: "Chases missing documents automatically." },
      { title: "Content drafting", text: "Prepares notices and course material for review." },
    ],
    services: ["ai-chatbots", "rag-knowledge-assistants", "custom-software-development"],
    workflow: ["Applicant query", "AI assistant", "Admissions system", "Next step sent"],
  },
  {
    slug: "logistics", name: "Logistics", icon: Truck,
    headline: "Keep shipments and paperwork moving",
    teaser: "Automation that reads delivery documents and updates status.",
    challenges: ["Documents are keyed in by hand", "Customers call to ask where goods are", "Exceptions are noticed too late"],
    useCases: [
      { title: "Document reading", text: "Extracts fields from bills and proofs of delivery." },
      { title: "Tracking assistant", text: "Answers status questions from system data." },
      { title: "Exception alerts", text: "Flags delays and mismatches early." },
      { title: "Driver app", text: "Captures photos, signatures and updates in the field." },
    ],
    services: ["ai-workflow-automation", "mobile-app-development", "ai-agents"],
    workflow: ["Delivery document", "AI extraction", "System update", "Customer alert"],
  },
  {
    slug: "repair-and-service-businesses", name: "Repair and Service Businesses", icon: Wrench,
    headline: "Keep customers updated without leaving the workbench",
    teaser: "Automatic job status updates and quote approvals on WhatsApp.",
    challenges: ["Customers call repeatedly for updates", "Quotes wait on approval", "Job and parts records are incomplete"],
    useCases: [
      { title: "Status updates", text: "Messages customers when a job changes stage." },
      { title: "Quote approval", text: "Sends estimates and records the decision." },
      { title: "Booking agent", text: "Takes service requests at any hour." },
      { title: "Job tracking", text: "One system for jobs, parts and invoices." },
    ],
    services: ["ai-voice-and-whatsapp-agents", "custom-software-development", "ai-workflow-automation"],
    workflow: ["Service request", "AI agent", "Job card", "WhatsApp update"],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
