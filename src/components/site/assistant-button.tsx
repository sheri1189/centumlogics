"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openAssistant } from "@/lib/open-assistant";

export function AssistantButton({ className }: { className?: string }) {
  return (
    <Button variant="outline" size="lg" className={className} onClick={() => openAssistant()}>
      <Sparkles aria-hidden /> Ask Centum AI
    </Button>
  );
}
