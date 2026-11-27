"use client";

import { MessageCircle } from "lucide-react";
import { topics } from "@/data/assistant";
import { openAssistant } from "@/lib/open-assistant";

export function QuestionChips({ ids }: { ids: string[] }) {
  return (
    <ul className="flex flex-wrap justify-center gap-2">
      {topics.filter((t) => ids.includes(t.id)).map((t) => (
        <li key={t.id}>
          <button type="button" onClick={() => openAssistant({ topic: t.id })} className="flex cursor-pointer items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm transition hover:border-accent hover:text-accent">
            <MessageCircle aria-hidden className="size-4 text-accent" /> {t.question}
          </button>
        </li>
      ))}
    </ul>
  );
}
