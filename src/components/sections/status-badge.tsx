import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";

/** Cards show the short label ("Pilot-ready"); `full` adds the rest of the status text. */
export function StatusBadge({ status, full, className }: { status: string; full?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex w-fit items-center gap-2 rounded-full border border-highlight/60 bg-background/70 px-3 py-1 text-xs font-semibold text-highlight", full && "rounded-xl", className)}>
      <FlaskConical aria-hidden className="size-3.5 shrink-0" />
      {full ? status : status.split(".")[0]}
    </span>
  );
}
