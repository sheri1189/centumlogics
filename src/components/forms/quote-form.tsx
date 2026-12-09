"use client";

import { TextIcon } from "@/components/sections/icons";
import { ArrowLeft, ArrowRight, Send } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { sendQuote, type ActionResult } from "@/lib/actions";
import { budgets, needs, quoteSchema, timelines, type QuoteValues } from "@/lib/schemas";
import { Field, Honeypot } from "./fields";

const steps = ["What you need", "Project details", "Contact", "Review"];
const stepFields: (keyof QuoteValues)[][] = [["needs"], ["description", "timeline", "budget"], ["name", "email"], []];
const select = "h-11 w-full rounded-lg border border-input bg-card px-3 text-sm";

export function QuoteForm() {
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<ActionResult>();
  const trap = useRef<HTMLInputElement>(null);
  const honey = useRef("");
  const { register, handleSubmit, trigger, control, formState: { errors, isSubmitting } } = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { needs: [] },
  });
  const values = useWatch({ control });

  const next = async () => {
    if (await trigger(stepFields[step])) setStep(step + 1);
  };

  if (result?.ok) return <p role="status" className="rounded-2xl border bg-card p-8 text-lg">{result.message}</p>;

  return (
    <form
      noValidate
      className="rounded-2xl border bg-card p-6 md:p-8"
      onSubmit={(e) => {
        // Enter key on an earlier step advances instead of submitting.
        if (step < 3) { e.preventDefault(); void next(); return; }
        honey.current = trap.current?.value ?? "";
        void handleSubmit(async (data) => setResult(await sendQuote(data, honey.current)))(e);
      }}
    >
      <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined}>
            <span className={`block h-1 rounded-full transition-colors ${i <= step ? "bg-accent" : "bg-muted"}`} />
            <span className={`mt-2 block text-xs ${i === step ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <fieldset>
          <legend className="mb-4 font-heading text-xl font-semibold">What do you need?</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {needs.map((n) => (
              <label key={n} className="flex cursor-pointer items-center gap-3 rounded-xl border p-4 has-checked:border-accent has-checked:bg-muted">
                <input type="checkbox" value={n} className="size-4 accent-[var(--accent)]" {...register("needs")} /> <TextIcon text={n} className="size-5 text-highlight" /> {n}
              </label>
            ))}
          </div>
          {errors.needs && <p role="alert" className="mt-3 text-sm text-destructive">{errors.needs.message}</p>}
        </fieldset>
      )}

      {step === 1 && (
        <div className="space-y-5">
          <Field id="description" label="Describe your project" area placeholder="What should it do, who will use it and which tools do you use today?" error={errors.description?.message} {...register("description")} />
          {([["timeline", "Timeline", timelines], ["budget", "Budget range", budgets]] as const).map(([key, label, options]) => (
            <div key={key} className="space-y-2">
              <label htmlFor={key} className="text-sm font-medium">{label}</label>
              <select id={key} className={select} aria-invalid={!!errors[key]} defaultValue={values[key] ?? ""} {...register(key)}>
                <option value="" disabled>{key === "timeline" ? "Select a timeline" : "Select a budget range"}</option>
                {options.map((o) => <option key={o}>{o}</option>)}
              </select>
              {errors[key] && <p role="alert" className="text-sm text-destructive">{errors[key]?.message}</p>}
            </div>
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="name" label="Name" placeholder="Your full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
          <Field id="email" label="Email" placeholder="you@company.com" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
          <Field id="phone" label="Phone (optional)" placeholder="+92 300 1234567" type="tel" autoComplete="tel" {...register("phone")} />
          <Field id="company" label="Company (optional)" placeholder="Your company name" autoComplete="organization" {...register("company")} />
        </div>
      )}

      {step === 3 && (
        <dl className="divide-y">
          {([["Needs", values.needs?.join(", ")], ["Project", values.description], ["Timeline", values.timeline], ["Budget", values.budget], ["Name", values.name], ["Email", values.email], ["Phone", values.phone], ["Company", values.company]] as const).map(([k, v]) => (
            <div key={k} className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr]">
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="whitespace-pre-wrap break-words">{v || "-"}</dd>
            </div>
          ))}
        </dl>
      )}

      <Honeypot ref={trap} />
      <div className="mt-8 flex justify-between gap-3">
        <Button type="button" variant="outline" size="xl" onClick={() => setStep(step - 1)} disabled={step === 0}><ArrowLeft aria-hidden /> Back</Button>
        {step < 3
          ? <Button key="next" type="button" size="xl" onClick={next}>Next <ArrowRight aria-hidden /></Button>
          : <Button key="submit" type="submit" size="xl" disabled={isSubmitting}><Send aria-hidden /> {isSubmitting ? "Sending..." : "Submit request"}</Button>}
      </div>
      <p role="status" className="mt-4 text-destructive">{result?.message}</p>
    </form>
  );
}
