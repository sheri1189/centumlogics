import { Activity, Bot, Brain, ClipboardCheck, Compass, Database, Gauge, Hammer, Lock, PenTool, Plug, Rocket, TrendingUp, UserCheck, Workflow } from "lucide-react";

// [TODO: confirm typical durations]
export const stages = [
  { name: "Discover", icon: Compass, title: "Find where AI pays off", text: "We map your workflows and pick the ones where AI saves the most time with the least risk.", deliver: ["Workflow map", "Opportunity ranking", "Success metrics"], tools: ["Workshops", "Process review"], duration: "1 to 2 weeks" },
  { name: "Design", icon: PenTool, title: "Shape the solution", text: "We define what the AI can see and do, where people approve, and how it will be judged.", deliver: ["Solution blueprint", "Prototype", "Guardrails"], tools: ["Figma", "Prompt prototypes"], duration: "1 to 3 weeks" },
  { name: "Build", icon: Hammer, title: "Build and connect", text: "We develop the agents, knowledge base and integrations, testing on your real examples.", deliver: ["Working system", "Integrations", "Test set"], tools: ["Claude", "OpenAI", "Gemini", "n8n", "Python"], duration: "3 to 8 weeks" },
  { name: "Deploy", icon: Rocket, title: "Launch with supervision", text: "We go live with approvals switched on, train your team and watch early results closely.", deliver: ["Production release", "Team training", "Runbook"], tools: ["AWS", "Vercel", "Logging"], duration: "1 to 2 weeks" },
  { name: "Scale", icon: TrendingUp, title: "Improve and extend", text: "We review quality and cost, tighten weak spots and move on to the next workflow.", deliver: ["Quality reviews", "Cost reports", "New automations"], tools: ["Evaluation sets", "Dashboards"], duration: "Ongoing" },
];

export const buildingBlocks = [
  { icon: Brain, title: "Language models", text: "The reasoning layer, chosen per task for quality, speed and cost." },
  { icon: Database, title: "RAG knowledge base", text: "Your documents, retrieved at answer time so replies stay grounded." },
  { icon: Bot, title: "Agents with tools", text: "Software workers that can look things up and take approved actions." },
  { icon: Workflow, title: "Automation workflows", text: "The reliable steps that move data and trigger work." },
  { icon: Plug, title: "Integrations", text: "Connections to your CRM, messaging, store and databases." },
  { icon: Activity, title: "Monitoring and evaluation", text: "Logs and test sets that show whether it is still doing its job." },
];

export const responsibleAi = [
  { icon: Lock, title: "Data privacy", text: "Access is limited to what the task needs, and you approve which providers see data." },
  { icon: UserCheck, title: "Human approval", text: "Sensitive actions wait for a person to confirm." },
  { icon: ClipboardCheck, title: "Evaluation and logging", text: "We test on real examples and keep a record of what the system did." },
  { icon: Gauge, title: "Cost control", text: "Usage limits, caching and right-sized models keep running costs visible." },
];
