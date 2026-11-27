import {
  AppWindow, BarChart3, BellRing, BookOpen, Bot, Briefcase, Building2, CalendarCheck, ClipboardCheck, Code2, Compass,
  CreditCard, Database, FileSearch, FileText, Gauge, GraduationCap, HandHelping, HeartPulse, Home, Info,
  Layers, Lock, Mail, MapPin, MessageCircle, Newspaper, PenTool, Phone, PlugZap, RefreshCw, Rocket, Scale, Search,
  ShieldCheck, ShoppingCart, Smartphone, Sparkles, Target, Truck, UserCheck, Users, Wrench, Zap, type LucideIcon, type LucideProps,
} from "lucide-react";
import { createElement } from "react";
import { industries } from "@/data/industries";
import { services } from "@/data/services";

const pages: Record<string, LucideIcon> = {
  "/": Home,
  "/services": Layers,
  "/ai-ecosystem": RefreshCw,
  "/industries": Building2,
  "/work": Briefcase,
  "/about": Info,
  "/careers": Users,
  "/blog": Newspaper,
  "/contact": CalendarCheck,
  "/request-a-quote": FileText,
  "/privacy-policy": Lock,
  "/terms": Scale,
};
for (const s of services) pages[`/services/${s.slug}`] = s.icon;
for (const i of industries) pages[`/industries/${i.slug}`] = i.icon;

/** The same page gets the same icon in menus, buttons and the footer. */
export function PageIcon({ href, ...props }: { href: string } & LucideProps) {
  return createElement(pages[href.split("#")[0]] ?? Sparkles, { "aria-hidden": true, ...props });
}

// First match wins, so specific words come before general ones.
const keywords: [RegExp, LucideIcon][] = [
  [/privacy|secure|sign-in|access|permission|data safe|protect/i, Lock],
  [/approval|human|handover|control|supervis|roles/i, UserCheck],
  [/whatsapp|chat|message|conversation|reply|answer|voice|brand voice|lingual/i, MessageCircle],
  [/call|phone/i, Phone],
  [/book|appointment|schedul|viewing|reminder|calendar|timeline|slow/i, CalendarCheck],
  [/notif|alert|update|status|follow/i, BellRing],
  [/search|citation|find|discover|ready|seo/i, Search],
  [/document|invoice|file|reading|extract|paper|draft|content|summar|source/i, FileSearch],
  [/knowledge|handbook|policy|learn|education|admission|onboard/i, BookOpen],
  [/integrat|connect|app |api|sync|tool|plumb/i, PlugZap],
  [/data|memory|record|crm|inventory|stock|migrat|retyp|spreadsheet/i, Database],
  [/dashboard|report|insight|analytic|measure|visib|view|number|count/i, BarChart3],
  [/pay|billing|subscription|checkout|cost|price|finance|cart/i, CreditCard],
  [/test|evaluat|audit|log|check|accura|wrong|quality|gap/i, ClipboardCheck],
  [/perform|speed|instant|fast|quick|response/i, Zap],
  [/mobile|offline|device|cross-platform/i, Smartphone],
  [/design|prototype|wireframe|brand|storefront|explore|refine/i, PenTool],
  [/agent|assistant|ai |model|smart|bot/i, Bot],
  [/build|develop|code|software|web|architecture|prepare/i, Code2],
  [/launch|release|live|ship|deploy|publish/i, Rocket],
  [/grow|scale|expand|room|improve|tune|monitor/i, Gauge],
  [/plan|map|define|shape|goal|outcome|identify|choose|understand|decision|measured/i, Target],
  [/honest|support|help|hello|say/i, HandHelping],
  [/team|people|staff|accountab|hiring|founder|agencies|conversation|firm/i, Users],
  [/store|retail|shop|order|wholesal|ecommerce/i, ShoppingCart],
  [/clinic|health|patient/i, HeartPulse],
  [/logistic|delivery|driver|shipment/i, Truck],
  [/repair|field|technician/i, Wrench],
  [/real estate|property|office/i, MapPin],
  [/school|student|course/i, GraduationCap],
  [/mail|email|inbox/i, Mail],
  [/work|task|job|busi|sales|operations/i, Briefcase],
  [/saas|portal|platform|admin|multi/i, AppWindow],
  [/terms|writing|own/i, ShieldCheck],
  [/start|first|step/i, Compass],
];

/** Picks a fitting icon from the wording of a card title. */
export function TextIcon({ text, ...props }: { text: string } & LucideProps) {
  return createElement(keywords.find(([pattern]) => pattern.test(text))?.[1] ?? Sparkles, { "aria-hidden": true, ...props });
}
