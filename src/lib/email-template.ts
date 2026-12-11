import { ogColors } from "@/data/og";

// Email clients ignore CSS variables, so the template reuses the hex tokens from src/data/og.ts.
const c = ogColors;
const card = "#ffffff";
const page = "#eef3f3";
const line = "#dbe5e6";
const ink = "#10282b";
const soft = "#5a7377";

const labels: Record<string, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  company: "Company",
  message: "Message",
  needs: "Needs",
  description: "Project description",
  timeline: "Timeline",
  budget: "Budget",
  kind: "Type",
  detail: "Details",
  when: "Preferred time",
};

// Shown first, in this order; anything else follows in the order it was submitted.
const order = ["name", "email", "phone", "company", "needs", "timeline", "budget", "kind", "when", "description", "message", "detail"];
const long = new Set(["message", "description", "detail"]);

export function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function show(v: unknown) {
  const s = Array.isArray(v) ? v.join(", ") : String(v ?? "").trim();
  return s || "-";
}

function entries(data: Record<string, unknown>) {
  const keys = [...order.filter((k) => k in data), ...Object.keys(data).filter((k) => !order.includes(k))];
  return keys.map((k) => ({ key: k, label: labels[k] ?? k, value: show(data[k]) }));
}

export function buildPlainText(title: string, data: Record<string, unknown>) {
  const rows = entries(data).map((r) => `${r.label}: ${r.value}`);
  return [title, "", ...rows, "", "Sent from the Centumlogics website. Reply to this email to answer the sender."].join("\n");
}

export function buildHtml(title: string, intro: string, data: Record<string, unknown>) {
  const rows = entries(data)
    .map((r) => {
      const isEmail = r.key === "email" && r.value !== "-";
      const value = escapeHtml(r.value).replace(/\n/g, "<br>");
      const body = isEmail ? `<a href="mailto:${escapeHtml(r.value)}" style="color:${ink};text-decoration:underline;">${value}</a>` : value;
      const block = long.has(r.key);
      return `<tr><td style="padding:14px 28px;border-top:1px solid ${line};">
<div style="font:600 11px/1.4 'Courier New',monospace;letter-spacing:1.4px;text-transform:uppercase;color:${soft};">${escapeHtml(r.label)}</div>
<div style="margin-top:4px;font:${block ? "400 15px/1.6" : "500 15px/1.5"} Arial,Helvetica,sans-serif;color:${ink};">${body}</div>
</td></tr>`;
    })
    .join("");

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;padding:0;background:${page};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${page};padding:24px 12px;"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${card};border-radius:14px;overflow:hidden;border:1px solid ${line};">
<tr><td style="background:${c.background};padding:26px 28px;">
<div style="font:600 12px/1 'Courier New',monospace;letter-spacing:2px;text-transform:uppercase;color:${c.accent};">Centumlogics</div>
<div style="margin-top:12px;font:700 22px/1.3 Arial,Helvetica,sans-serif;color:${c.foreground};">${escapeHtml(title)}</div>
<div style="margin-top:6px;font:400 14px/1.5 Arial,Helvetica,sans-serif;color:${c.muted};">${escapeHtml(intro)}</div>
</td></tr>
<tr><td style="height:4px;background:${c.accent};font-size:0;line-height:0;">&nbsp;</td></tr>
${rows}
<tr><td style="padding:18px 28px;background:${page};border-top:1px solid ${line};font:400 12px/1.6 Arial,Helvetica,sans-serif;color:${soft};">
Sent from the Centumlogics website. Press Reply to answer the sender directly.
</td></tr>
</table>
</td></tr></table>
</body></html>`;
}
