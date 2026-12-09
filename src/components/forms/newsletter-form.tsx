"use client";

import { Send } from "lucide-react";
import { useRef, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { subscribe } from "@/lib/actions";
import { Honeypot } from "./fields";

export function NewsletterForm() {
  const [message, setMessage] = useState("");
  const [pending, start] = useTransition();
  const trap = useRef<HTMLInputElement>(null);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const email = new FormData(form).get("email");
        const honeypot = trap.current?.value ?? "";
        start(async () => {
          const result = await subscribe({ email }, honeypot);
          setMessage(result.ok ? "Thanks for subscribing." : result.message);
          if (result.ok) form.reset();
        });
      }}
    >
      <label htmlFor="newsletter-email" className="font-heading font-semibold">Practical AI ideas by email</label>
      <div className="mt-3 flex gap-2">
        <Input id="newsletter-email" name="email" type="email" required placeholder="you@company.com" className="h-10" />
        <Button type="submit" size="lg" className="h-10" disabled={pending}><Send aria-hidden /> {pending ? "Sending" : "Subscribe"}</Button>
      </div>
      <Honeypot ref={trap} />
      <p role="status" className="mt-2 text-sm text-muted-foreground">{message}</p>
    </form>
  );
}
