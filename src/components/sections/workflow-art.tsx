import {
  BarChart3, BellRing, Bot, CalendarClock, CirclePlay, Clapperboard, ClipboardList, Clock, FileText, Film, Gauge, Globe,
  Lightbulb, Mail, MapPin, MessageCircle, Mic, Search, Send, ShoppingCart, Table, Tag, UserCheck, Zap, type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  alert: BellRing, bot: Bot, calendar: CalendarClock, cart: ShoppingCart, chart: BarChart3, chat: MessageCircle,
  clock: Clock, film: Film, gauge: Gauge, globe: Globe, idea: Lightbulb, list: ClipboardList, mail: Mail, pdf: FileText,
  mic: Mic, pin: MapPin, play: CirclePlay, search: Search, tag: Tag, render: Clapperboard, send: Send, table: Table, user: UserCheck,
};

export type ArtNode = { icon: string; label: string };

// One fixed canvas for every project, so all cards have exactly the same shape.
const W = 800;
const H = 450;
const SIZE = 104;

/**
 * Vector illustration of a workflow: up to five steps on a zig-zag path.
 * It is a simplified diagram, not a screenshot, and stays sharp at any size.
 */
export function WorkflowArt({ nodes, title, className }: { nodes: ArtNode[]; title: string; className?: string }) {
  const points = nodes.slice(0, 5).map((node, i, all) => ({
    ...node,
    x: all.length === 1 ? W / 2 : 90 + (i * (W - 180)) / (all.length - 1),
    y: i % 2 === 0 ? 150 : 292,
  }));
  const path = points
    .map((p, i) => {
      if (i === 0) return `M ${p.x} ${p.y}`;
      const prev = points[i - 1];
      const mid = (prev.x + p.x) / 2;
      return `C ${mid} ${prev.y}, ${mid} ${p.y}, ${p.x} ${p.y}`;
    })
    .join(" ");

  return (
    <div className={`relative aspect-video w-full overflow-hidden bg-surface bg-glow ${className ?? ""}`}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title}: ${points.map((p) => p.label).join(", then ")}`} className="absolute inset-0 h-full w-full">
        <g aria-hidden className="fill-none stroke-highlight/15">
          <circle cx="700" cy="40" r="120" />
          <circle cx="700" cy="40" r="180" />
          <circle cx="60" cy="430" r="140" />
        </g>
        <path d={path} className="fill-none stroke-highlight/25" strokeWidth="3" />
        <path d={path} className="animate-flow fill-none stroke-accent" strokeWidth="3" />
        {points.map((p, i) => {
          const Icon = icons[p.icon] ?? Zap;
          const labelY = i % 2 === 0 ? p.y - SIZE / 2 - 26 : p.y + SIZE / 2 + 44;
          const last = i === points.length - 1;
          return (
            <g key={p.label} aria-hidden>
              <rect x={p.x - SIZE / 2} y={p.y - SIZE / 2} width={SIZE} height={SIZE} rx="26" className={cn("fill-card", last ? "stroke-accent" : "stroke-highlight/40")} strokeWidth="2.5" />
              <Icon x={p.x - 24} y={p.y - 24} width={48} height={48} className={last ? "text-accent" : "text-highlight"} />
              <circle cx={p.x + SIZE / 2 - 4} cy={p.y - SIZE / 2 + 4} r="17" className="fill-accent" />
              <text x={p.x + SIZE / 2 - 4} y={p.y - SIZE / 2 + 11} textAnchor="middle" fontSize="20" fontWeight="700" className="fill-accent-foreground font-heading">{i + 1}</text>
              <text x={p.x} y={labelY} textAnchor="middle" fontSize="23" fontWeight="600" className="fill-foreground font-heading">{p.label}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
