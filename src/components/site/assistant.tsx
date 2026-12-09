"use client";

import { ArrowRight, Bot, CalendarCheck, HelpCircle, Mail, MessageCircle, RotateCcw, Send, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { quickStart, topics, type Topic } from "@/data/assistant";
import { company } from "@/data/site";
import { sendLead } from "@/lib/actions";
import { ASSISTANT_EVENT, type AssistantRequest } from "@/lib/open-assistant";
import { leadSchema } from "@/lib/schemas";
import { whatsappUrl } from "@/lib/whatsapp";

type Message = { from: "bot" | "user"; text: string; link?: Topic["link"] };
type Flow = "booking" | "query";
type Step = { key: "name" | "email" | "detail" | "when"; ask: string; hint: string; options?: string[] };

const flows: Record<Flow, { label: string; steps: Step[] }> = {
  booking: {
    label: "Book a consultation",
    steps: [
      { key: "name", ask: "Happy to set that up. What is your name?", hint: "Your full name" },
      { key: "email", ask: "Which email should we reply to?", hint: "you@company.com" },
      { key: "detail", ask: "What would you like to discuss?", hint: "Pick one or type your own", options: ["AI agent or chatbot", "Workflow automation", "Website or app", "Not sure yet"] },
      { key: "when", ask: "When suits you best? We will confirm the exact time.", hint: "Day and time", options: ["Weekday morning", "Weekday afternoon", "Weekday evening"] },
    ],
  },
  query: {
    label: "Send a question",
    steps: [
      { key: "detail", ask: "Sure. What is your question?", hint: "Type your question" },
      { key: "name", ask: "What is your name?", hint: "Your full name" },
      { key: "email", ask: "And your email, so we can reply?", hint: "you@company.com" },
    ],
  },
};

const greeting: Message = { from: "bot", text: "Hi, I am Centum AI. Pick a question below, book a free consultation or send us your query." };
const chip = "flex cursor-pointer items-center gap-1.5 rounded-full border bg-card px-3 py-1.5 text-left text-xs transition hover:border-accent hover:text-accent";

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [asked, setAsked] = useState<string[]>([]);
  const [flow, setFlow] = useState<Flow | null>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<Record<Step["key"], string>>>({});
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [sending, setSending] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const current = flow ? flows[flow].steps[step] : undefined;
  const review = flow !== null && !current;

  const say = (message: Message) => setMessages((m) => [...m, message]);
  const reply = (message: Message) => {
    setTyping(true);
    timer.current = setTimeout(() => {
      setTyping(false);
      say(message);
    }, 500);
  };

  const answerTopic = (topic: Topic) => {
    setFlow(null);
    setAsked((a) => [...a, topic.id]);
    say({ from: "user", text: topic.question });
    reply({ from: "bot", text: topic.answer, link: topic.link });
  };

  const start = (kind: Flow) => {
    setFlow(kind);
    setStep(0);
    setAnswers({});
    setInput("");
    say({ from: "user", text: flows[kind].label });
    reply({ from: "bot", text: flows[kind].steps[0].ask });
  };

  const reset = () => {
    clearTimeout(timer.current);
    setTyping(false);
    setMessages([greeting]);
    setAsked([]);
    setFlow(null);
    setInput("");
  };

  const submit = (raw: string) => {
    const value = raw.trim().slice(0, 500);
    if (!value) return;
    setInput("");

    if (current && flow) {
      say({ from: "user", text: value });
      const check = current.key === "email" ? leadSchema.shape.email : current.key === "name" ? leadSchema.shape.name : leadSchema.shape.detail;
      const result = check.safeParse(value);
      if (!result.success) return reply({ from: "bot", text: `${result.error.issues[0].message}. Please try again.` });
      const next = { ...answers, [current.key]: value };
      setAnswers(next);
      setStep(step + 1);
      const following = flows[flow].steps[step + 1];
      return reply({
        from: "bot",
        text: following ? following.ask : `Here is your ${flow === "booking" ? "booking request" : "question"}: ${next.name} (${next.email}). ${next.detail}${next.when ? `. Preferred time: ${next.when}` : ""}. How should we send it?`,
      });
    }

    const topic = topics.find((t) => t.keywords.test(value));
    say({ from: "user", text: value });
    if (/book|meeting|appointment|consult|call me|demo/i.test(value)) return start("booking");
    if (topic) {
      setAsked((a) => [...a, topic.id]);
      return reply({ from: "bot", text: topic.answer, link: topic.link });
    }
    setFlow("query");
    setStep(1);
    setAnswers({ detail: value });
    reply({ from: "bot", text: "I do not have a ready answer for that, so I will pass it to our team. What is your name?" });
  };

  const summary = () =>
    [`${flow === "booking" ? "Consultation request" : "Question"} from the website`, `Name: ${answers.name}`, `Email: ${answers.email}`, `Details: ${answers.detail}`, answers.when ? `Preferred time: ${answers.when}` : ""]
      .filter(Boolean)
      .join("\n");

  const email = async () => {
    setSending(true);
    const result = await sendLead({ kind: flow, ...answers }, "");
    setSending(false);
    if (result.ok) setFlow(null);
    say({ from: "bot", text: result.ok ? "Sent. Our team will get back to you by email." : `${result.message} You can also send it on WhatsApp.` });
  };

  useEffect(() => {
    const onOpen = (e: Event) => {
      const { topic, flow: kind } = (e as CustomEvent<AssistantRequest>).detail;
      setOpen(true);
      const found = topics.find((t) => t.id === topic);
      if (found) answerTopic(found);
      else if (kind) start(kind);
    };
    window.addEventListener(ASSISTANT_EVENT, onOpen);
    return () => window.removeEventListener(ASSISTANT_EVENT, onOpen);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    field.current?.focus({ preventScroll: true });
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="centum-assistant" aria-label={open ? "Close Centum AI chat" : "Open Centum AI chat"}
        className="fixed bottom-5 right-5 z-40 grid size-14 cursor-pointer place-items-center rounded-full bg-accent text-accent-foreground shadow-[0_8px_40px_var(--glow)] transition hover:scale-110">
        {open ? <X aria-hidden className="size-6" /> : <Bot aria-hidden className="size-7" />}
      </button>

      {open && (
        <div id="centum-assistant" role="dialog" aria-label="Centum AI chat"
          className="animate-in fade-in slide-in-from-bottom-4 fixed inset-0 z-[85] flex flex-col overflow-hidden bg-surface sm:inset-auto sm:bottom-24 sm:right-5 sm:h-[min(36rem,calc(100dvh-8rem))] sm:w-96 sm:rounded-2xl sm:border sm:shadow-2xl">
          <div className="flex items-center gap-3 border-b bg-primary px-4 py-3">
            <span className="grid size-10 place-items-center rounded-full bg-background text-accent"><Sparkles aria-hidden className="size-5" /></span>
            <p className="mr-auto leading-tight">
              <span className="block font-heading font-semibold text-primary-foreground">Centum AI</span>
              <span className="text-xs text-primary-foreground/80">Guided assistant · preset answers</span>
            </p>
            <button type="button" onClick={reset} aria-label="Clear chat" className="cursor-pointer rounded-md p-2 text-primary-foreground hover:bg-background/30"><RotateCcw aria-hidden className="size-4" /></button>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="cursor-pointer rounded-md p-2 text-primary-foreground hover:bg-background/30"><X aria-hidden className="size-5" /></button>
          </div>

          <div ref={log} role="log" aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div key={i} className={m.from === "user" ? "flex justify-end" : "flex justify-start"}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${m.from === "user" ? "rounded-br-sm bg-accent text-accent-foreground" : "rounded-bl-sm border bg-card"}`}>
                  {m.text}
                  {m.link && (
                    <Link href={m.link.href} onClick={() => setOpen(false)} className="mt-2 flex items-center gap-1 text-accent">{m.link.label} <ArrowRight aria-hidden className="size-3.5" /></Link>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <p aria-label="Centum AI is typing" className="flex w-16 justify-center gap-1 rounded-2xl border bg-card py-3.5">
                {[0, 1, 2].map((i) => <span key={i} aria-hidden className="size-1.5 animate-bounce rounded-full bg-accent" style={{ animationDelay: `${i * 0.12}s` }} />)}
              </p>
            )}
          </div>

          <div className="max-h-40 overflow-y-auto border-t p-3">
            <div className="flex flex-wrap gap-2">
              {!flow && (
                <>
                  <button type="button" className={chip} onClick={() => start("booking")}><CalendarCheck aria-hidden className="size-3.5 text-accent" /> Book a consultation</button>
                  <button type="button" className={chip} onClick={() => start("query")}><HelpCircle aria-hidden className="size-3.5 text-accent" /> Send a question</button>
                  {topics.filter((t) => !asked.includes(t.id) && (asked.length > 0 || quickStart.includes(t.id))).map((t) => (
                    <button key={t.id} type="button" className={chip} onClick={() => answerTopic(t)}>{t.question}</button>
                  ))}
                </>
              )}
              {current?.options?.map((o) => <button key={o} type="button" className={chip} onClick={() => submit(o)}>{o}</button>)}
              {review && (
                <>
                  <a href={whatsappUrl(summary())} target="_blank" rel="noopener noreferrer" className={chip}><MessageCircle aria-hidden className="size-3.5 text-accent" /> Send on WhatsApp</a>
                  <button type="button" className={chip} onClick={email} disabled={sending}><Mail aria-hidden className="size-3.5 text-accent" /> {sending ? "Sending..." : "Send by email"}</button>
                </>
              )}
              {flow && <button type="button" className={chip} onClick={() => { setFlow(null); reply({ from: "bot", text: "No problem. What else can I help with?" }); }}><X aria-hidden className="size-3.5" /> Cancel</button>}
            </div>
          </div>

          <form className="flex gap-2 border-t p-3" onSubmit={(e) => { e.preventDefault(); submit(input); }}>
            <input ref={field} value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} aria-label="Your message"
              placeholder={current?.hint ?? `Ask about ${company.name}...`}
              className="h-11 min-w-0 flex-1 rounded-lg border border-input bg-background px-3 text-sm" />
            <button type="submit" aria-label="Send message" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg bg-accent text-accent-foreground"><Send aria-hidden className="size-5" /></button>
          </form>
        </div>
      )}
    </>
  );
}
