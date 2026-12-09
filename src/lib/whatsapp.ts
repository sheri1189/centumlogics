import { company } from "@/data/site";

// [TODO: confirm] the company phone number is registered on WhatsApp.
export const whatsappUrl = (message = `Hello ${company.name}, I would like to ask about your services.`) =>
  `https://wa.me/${company.phoneHref.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
