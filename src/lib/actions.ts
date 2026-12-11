"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { Resend } from "resend";
import { contactSchema, leadSchema, newsletterSchema, quoteSchema } from "./schemas";

export type ActionResult = { ok: boolean; message: string };

// In-memory limit: resets on redeploy and is per server instance.
const hits = new Map<string, number[]>();
async function limited() {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const failure: ActionResult = { ok: false, message: "We could not send your message. Please email contact@centumlogics.com instead." };
const invalid: ActionResult = { ok: false, message: "Please check the form and try again." };

async function send(subject: string, data: Record<string, unknown>, replyTo: string, honeypot: string): Promise<ActionResult> {
  const success = { ok: true, message: "Thank you. We received your message and will reply soon." };
  if (honeypot) return success; // bots get no hint
  if (await limited()) return { ok: false, message: "Too many attempts. Please try again in a few minutes." };

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  const smtp = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASSWORD);
  if (!CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL || (!smtp && !RESEND_API_KEY)) {
    console.error("Email is not configured. See .env.example.");
    return failure;
  }

  const text = Object.entries(data)
    .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v || "-"}`)
    .join("\n");
  try {
    if (smtp) {
      const port = Number(SMTP_PORT) || 465;
      const transport = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASSWORD } });
      await transport.sendMail({ from: CONTACT_FROM_EMAIL, to: CONTACT_TO_EMAIL, replyTo, subject, text });
    } else {
      const { error } = await new Resend(RESEND_API_KEY).emails.send({ from: CONTACT_FROM_EMAIL, to: CONTACT_TO_EMAIL, replyTo, subject, text });
      if (error) throw new Error(error.message);
    }
    return success;
  } catch (e) {
    console.error("Email send failed", e);
    return failure;
  }
}

export async function sendContact(values: unknown, honeypot: string) {
  const parsed = contactSchema.safeParse(values);
  return parsed.success ? send("Website contact form", parsed.data, parsed.data.email, honeypot) : invalid;
}

export async function sendQuote(values: unknown, honeypot: string) {
  const parsed = quoteSchema.safeParse(values);
  return parsed.success ? send("Website quote request", parsed.data, parsed.data.email, honeypot) : invalid;
}

export async function sendLead(values: unknown, honeypot: string) {
  const parsed = leadSchema.safeParse(values);
  if (!parsed.success) return invalid;
  const subject = parsed.data.kind === "booking" ? "Chat: consultation request" : "Chat: website question";
  return send(subject, parsed.data, parsed.data.email, honeypot);
}

export async function subscribe(values: unknown, honeypot: string) {
  const parsed = newsletterSchema.safeParse(values);
  return parsed.success ? send("Newsletter signup", parsed.data, parsed.data.email, honeypot) : invalid;
}
