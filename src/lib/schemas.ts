import { z } from "zod";

const name = z.string().trim().min(2, "Please enter your name").max(80);
const email = z.email("Please enter a valid email").max(120);
const optional = z.string().trim().max(120).optional();

export const contactSchema = z.object({
  name,
  email,
  phone: optional,
  company: optional,
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(3000),
});

export const needs = ["AI agent", "Chatbot", "Workflow automation", "Website", "SaaS", "Ecommerce", "Mobile app", "Other"] as const;
export const timelines = ["As soon as possible", "1 to 3 months", "3 to 6 months", "Just exploring"] as const;
export const budgets = ["Not sure yet", "Under $2,000", "$2,000 to $10,000", "$10,000 to $25,000", "Over $25,000"] as const;

export const quoteSchema = z.object({
  needs: z.array(z.enum(needs)).min(1, "Choose at least one option"),
  description: z.string().trim().min(10, "Describe your project (at least 10 characters)").max(3000),
  timeline: z.enum(timelines, "Choose a timeline"),
  budget: z.enum(budgets, "Choose a budget range"),
  name,
  email,
  phone: optional,
  company: optional,
});

export const leadSchema = z.object({
  kind: z.enum(["booking", "query"]),
  name,
  email,
  detail: z.string().trim().min(3, "Please write a few more words").max(500),
  when: z.string().trim().max(500).optional(),
});

export const newsletterSchema = z.object({ email });

export type ContactValues = z.infer<typeof contactSchema>;
export type QuoteValues = z.infer<typeof quoteSchema>;
