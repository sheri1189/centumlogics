"use client";

import { Send } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { sendContact, type ActionResult } from "@/lib/actions";
import { contactSchema, type ContactValues } from "@/lib/schemas";
import { Field, Honeypot } from "./fields";

export function ContactForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });
  const [result, setResult] = useState<ActionResult>();
  const trap = useRef<HTMLInputElement>(null);

  return (
    <form
      noValidate
      className="space-y-5 rounded-2xl border bg-card p-6 md:p-8"
      onSubmit={(e) => {
        const honeypot = () => trap.current?.value ?? "";
        void handleSubmit(async (values) => {
          const res = await sendContact(values, honeypot());
          setResult(res);
          if (res.ok) reset();
        })(e);
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" placeholder="Your full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
        <Field id="email" label="Email" placeholder="you@company.com" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <Field id="phone" label="Phone (optional)" placeholder="+92 300 1234567" type="tel" autoComplete="tel" {...register("phone")} />
        <Field id="company" label="Company (optional)" placeholder="Your company name" autoComplete="organization" {...register("company")} />
      </div>
      <Field id="message" label="Message" area placeholder="Which task takes up most of your team's time?" error={errors.message?.message} {...register("message")} />
      <Honeypot ref={trap} />
      <Button type="submit" size="xl" disabled={isSubmitting}><Send aria-hidden /> {isSubmitting ? "Sending..." : "Send message"}</Button>
      <p role="status" className={result?.ok ? "text-highlight" : "text-destructive"}>{result?.message}</p>
    </form>
  );
}
