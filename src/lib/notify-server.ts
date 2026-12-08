/**
 * Lead capture and notification, server side only.
 *
 * Why this exists: the contact form used to build a WhatsApp message and open
 * wa.me in a new tab, then mark itself as sent regardless of what happened
 * next. If the popup was blocked, if the visitor was on desktop without
 * WhatsApp Web, or if they changed their mind before pressing send, the lead
 * was lost and nobody ever knew. Everything here runs on the server so the
 * Resend key never reaches the browser, and the lead is persisted BEFORE the
 * email is attempted, so a Resend outage cannot lose it.
 *
 * Environment variables (set in Lovable, never in the repo):
 *   RESEND_API_KEY     — from the Resend dashboard
 *   RESEND_FROM        — e.g. "Aphelion <leads@aphelion.mx>", verified domain
 *   LEADS_TO_EMAIL     — where notifications land
 *   LEADS_ALERT_PHONE  — optional, mobile that gets an SMS per lead
 *                        (defaults to the WhatsApp number on the site)
 *   TWILIO_*           — same Twilio account the SMS demo uses
 * Supabase reuses the same variables the chat demo already reads.
 */

import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";
import { syncLeadToHubSpot } from "./hubspot-sync.server";

export type LeadSource = "contact-form" | "chat-widget" | "diagnostic";

export type LeadPayload = {
  source: LeadSource;
  name: string;
  /** Email, phone or WhatsApp — whatever the visitor actually gave us. */
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  /** Business type chosen in the contact form (replaced the budget question). */
  industry?: string;
  budget?: string;
  message?: string;
  /** Chat transcript, when the lead came from the widget. */
  transcript?: string;
  /** Page the lead came from, for attribution. */
  path?: string;
  /** How the visitor wants to be contacted: WhatsApp, llamada or email. */
  contactPref?: string;
  /** Traffic channel in plain words (Google Ads, Meta Ads, ChatGPT, directo…). */
  channel?: string;
  /** utm / click / referrer detail behind that channel. */
  channelDetail?: string;
  /**
   * Diagnostic attempt id. Stored in leads.session_id, whose unique index makes
   * a double submit harmless, and which joins the lead to its row in
   * diagnosticos (attempt_id) without copying answers into the lead.
   */
  sessionId?: string;
  /** Stable across retries of the same contact/diagnostic submission. */
  captureId?: string;
};

const MAX_FIELD = 2000;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX_TRANSCRIPT = 12000;

const clean = (v: unknown, max = MAX_FIELD) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export type SupabaseConfig = { url: string; key: string };

export function supabaseConfig(): SupabaseConfig | null {
  const env = process.env;
  const url = env.SUPABASE_URL || env.VITE_SUPABASE_URL || env.SUPABASE_PROJECT_URL;
  const key = env.SUPABASE_SERVICE_ROLE_KEY || env.SUPABASE_SERVICE_KEY || env.SUPABASE_SECRET_KEY;
  if (!url || !key) return null;
  return { url: url.replace(/\/+$/, ""), key };
}

export const supabaseHeaders = (cfg: SupabaseConfig) => ({
  apikey: cfg.key,
  Authorization: `Bearer ${cfg.key}`,
  "Content-Type": "application/json",
});

export async function hashIp(ip: string): Promise<string> {
  try {
    const data = new TextEncoder().encode(`aphelion-lead:${ip}`);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")
      .slice(0, 32);
  } catch {
    return "unknown";
  }
}

/** Persist first. An email provider outage must not lose a lead. */
async function storeLead(
  lead: LeadPayload,
  ipHash: string,
): Promise<{ stored: boolean; duplicate: boolean; id?: string }> {
  const cfg = supabaseConfig();
  if (!cfg) {
    console.warn("[leads] Supabase not configured — lead not persisted.");
    return { stored: false, duplicate: false };
  }
  try {
    const res = await fetch(`${cfg.url}/rest/v1/leads?select=id`, {
      method: "POST",
      headers: { ...supabaseHeaders(cfg), Prefer: "return=representation" },
      body: JSON.stringify({
        source: lead.source,
        name: lead.name,
        email: lead.email || null,
        phone: lead.phone || null,
        company: lead.company || null,
        service: lead.service || null,
        budget: lead.budget || null,
        // No dedicated columns yet: business type, contact preference and
        // traffic source travel at the top of the message so they are never
        // lost in the table (or in HubSpot, which reads this row).
        message:
          [
            [
              lead.contactPref ? `Contactar por: ${lead.contactPref}` : "",
              lead.industry ? `Giro: ${lead.industry}` : "",
              lead.channel ? `Fuente: ${lead.channel}` : "",
              lead.channelDetail ? `Detalle fuente: ${lead.channelDetail}` : "",
            ]
              .filter(Boolean)
              .join("\n"),
            lead.message || "",
          ]
            .filter(Boolean)
            .join("\n\n") || null,
        transcript: lead.transcript || null,
        path: lead.path || null,
        session_id: lead.sessionId || null,
        capture_id: lead.captureId ? `${lead.source}:${lead.captureId}` : null,
        ip_hash: ipHash,
      }),
    });
    if (res.ok) {
      const rows = (await res.json()) as Array<{ id: string | number }>;
      return { stored: true, duplicate: false, id: rows[0]?.id ? String(rows[0].id) : undefined };
    }
    if (res.status === 409 && (lead.captureId || lead.sessionId)) {
      const filter = lead.captureId
        ? `capture_id=eq.${encodeURIComponent(`${lead.source}:${lead.captureId}`)}`
        : `session_id=eq.${encodeURIComponent(lead.sessionId!)}`;
      const existing = await fetch(`${cfg.url}/rest/v1/leads?${filter}&select=id&limit=1`, {
        headers: supabaseHeaders(cfg),
      });
      if (existing.ok) {
        const rows = (await existing.json()) as Array<{ id: string | number }>;
        if (rows[0]?.id) return { stored: true, duplicate: true, id: String(rows[0].id) };
      }
    }
    return { stored: false, duplicate: false };
  } catch {
    return { stored: false, duplicate: false };
  }
}

function renderEmail(lead: LeadPayload): { subject: string; html: string; text: string } {
  const rows: [string, string][] = [
    ["Origen", lead.source],
    ...(lead.channel ? ([["Fuente", lead.channel]] as [string, string][]) : []),
    ...(lead.channelDetail ? ([["Detalle fuente", lead.channelDetail]] as [string, string][]) : []),
    ...(lead.contactPref
      ? ([["Contactar por", lead.contactPref.toUpperCase()]] as [string, string][])
      : []),
    ["Nombre", lead.name],
    ["Email", lead.email || "—"],
    ["Teléfono / WhatsApp", lead.phone || "—"],
    ["Empresa", lead.company || "—"],
    ["Giro", lead.industry || "—"],
    ["Servicio", lead.service || "—"],
    ...(lead.budget ? ([["Presupuesto", lead.budget]] as [string, string][]) : []),
    ["Página", lead.path || "—"],
  ];
  const subject = [
    `Nuevo lead · ${lead.name}`,
    lead.phone || "",
    lead.contactPref ? `prefiere ${lead.contactPref}` : "",
    lead.channel ? lead.channel.replace(/ \(.*\)$/, "") : "",
  ]
    .filter(Boolean)
    .join(" · ");
  const text = [
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    lead.message ? `Mensaje:\n${lead.message}` : "",
    lead.transcript ? `\nConversación:\n${lead.transcript}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const html = `<div style="font-family:system-ui,-apple-system,sans-serif;max-width:640px">
<h2 style="margin:0 0 16px;font-size:18px">${esc(subject)}</h2>
<table style="border-collapse:collapse;width:100%;font-size:14px">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="padding:6px 12px 6px 0;color:#666;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0">${esc(v)}</td></tr>`,
  )
  .join("")}
</table>
${lead.message ? `<h3 style="font-size:14px;margin:20px 0 6px">Mensaje</h3><p style="white-space:pre-wrap;font-size:14px;margin:0">${esc(lead.message)}</p>` : ""}
${lead.transcript ? `<h3 style="font-size:14px;margin:20px 0 6px">Conversación</h3><pre style="white-space:pre-wrap;font-size:13px;background:#f6f8f9;padding:12px;border-radius:8px;margin:0">${esc(lead.transcript)}</pre>` : ""}
</div>`;
  return { subject, html, text };
}

/** Resend over fetch, no SDK: one dependency less to keep current. */
async function sendEmail(lead: LeadPayload): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  const to = process.env.LEADS_TO_EMAIL;
  if (!key || !from || !to) {
    console.warn("[leads] Resend not configured — email not sent.");
    return false;
  }
  const { subject, html, text } = renderEmail(lead);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        html,
        text,
        // So hitting reply in the inbox writes to the prospect, not to Resend.
        ...(lead.email ? { reply_to: lead.email } : {}),
      }),
    });
    if (!res.ok) {
      console.warn("[leads] Resend rejected the message:", res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.warn("[leads] Resend request failed:", err);
    return false;
  }
}

/**
 * SMS to Isaac's phone for every new lead. An email alone was not enough: a
 * real lead sat unseen in the inbox for twelve days. The recipient is fixed
 * (never visitor input), and the lead table itself is the rate limiter so a
 * flood of fake submissions cannot run up the Twilio bill.
 */
const ALERT_PHONE_DEFAULT = "+526461293352";
const ALERTS_PER_IP_PER_DAY = 3;
const ALERTS_PER_DAY = 40;

async function countLeadsSince(cfg: SupabaseConfig, sinceIso: string, ipHash?: string) {
  const q = new URLSearchParams({ select: "id", created_at: `gte.${sinceIso}` });
  if (ipHash) q.set("ip_hash", `eq.${ipHash}`);
  const res = await fetch(`${cfg.url}/rest/v1/leads?${q}`, {
    headers: { ...supabaseHeaders(cfg), Prefer: "count=exact", Range: "0-0" },
  });
  const total = Number((res.headers.get("content-range") || "").split("/")[1]);
  return Number.isFinite(total) ? total : 0;
}

async function sendLeadAlert(lead: LeadPayload, ipHash: string): Promise<boolean> {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_FROM_NUMBER;
  const to = process.env.LEADS_ALERT_PHONE || ALERT_PHONE_DEFAULT;
  if (!sid || !token || !from) {
    console.warn("[leads] Twilio not configured — no SMS alert.");
    return false;
  }
  const cfg = supabaseConfig();
  if (cfg) {
    try {
      const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
      const [all, fromIp] = await Promise.all([
        countLeadsSince(cfg, since),
        ipHash !== "unknown" ? countLeadsSince(cfg, since, ipHash) : Promise.resolve(0),
      ]);
      if (all > ALERTS_PER_DAY || fromIp > ALERTS_PER_IP_PER_DAY) {
        console.warn("[leads] SMS alert skipped by daily limit.");
        return false;
      }
    } catch {
      // Counting is a safeguard, not a gate: if it fails, still alert.
    }
  }
  // Plain ASCII keeps it in one 160-character SMS segment.
  const ascii = (v: string) =>
    v
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\x20-\x7e]/g, "");
  const body = ascii(
    [
      `Aphelion lead (${lead.source}): ${lead.name}`,
      lead.contactPref ? `x ${lead.contactPref}` : "",
      lead.contactPref === "email" ? lead.email || "" : lead.phone || lead.email || "",
      lead.channel ? lead.channel.replace(/ \(.*\)$/, "") : "",
      lead.industry || "",
      lead.service || "",
    ]
      .filter(Boolean)
      .join(" | "),
  ).slice(0, 158);
  try {
    const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${btoa(`${sid}:${token}`)}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ To: to, From: from, Body: body }),
    });
    if (!res.ok) {
      console.warn("[leads] Twilio rejected the alert:", res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.warn("[leads] Twilio alert failed:", err);
    return false;
  }
}

export const submitLead = createServerFn({ method: "POST" })
  .validator((data: unknown): LeadPayload => {
    const d = (data ?? {}) as Record<string, unknown>;
    const source =
      d.source === "chat-widget" || d.source === "diagnostic" ? d.source : "contact-form";
    const name = clean(d.name, 200);
    if (!name) throw new Error("name required");
    return {
      source: source as LeadSource,
      name,
      email: clean(d.email, 200),
      phone: clean(d.phone, 60),
      company: clean(d.company, 200),
      service: clean(d.service, 300),
      industry: clean(d.industry, 120),
      budget: clean(d.budget, 120),
      message: clean(d.message),
      transcript: clean(d.transcript, MAX_TRANSCRIPT),
      path: clean(d.path, 300),
      contactPref: ["whatsapp", "llamada", "email"].includes(String(d.contactPref))
        ? String(d.contactPref)
        : "",
      channel: clean(d.channel, 160),
      channelDetail: clean(d.channelDetail, 400),
      // Only diagnostic leads carry an attempt id; the chat widget writes its
      // own session id through its own server function.
      sessionId:
        source === "diagnostic" && typeof d.sessionId === "string" && UUID_RE.test(d.sessionId)
          ? d.sessionId
          : undefined,
      captureId:
        typeof d.captureId === "string" && UUID_RE.test(d.captureId) ? d.captureId : undefined,
    };
  })
  .handler(async ({ data }) => {
    let ipHash = "unknown";
    try {
      const ip = getRequestIP({ xForwardedFor: true });
      if (ip) ipHash = await hashIp(ip);
    } catch {
      // Best effort. A missing IP must never block a lead.
    }

    const result = await storeLead(data, ipHash);
    const cfg = supabaseConfig();
    const [emailed, alerted] = await Promise.all([
      result.duplicate ? false : sendEmail(data),
      result.duplicate ? false : sendLeadAlert(data, ipHash),
      result.id && cfg ? syncLeadToHubSpot(cfg, result.id) : undefined,
    ]);

    // Reported back so the UI can tell the visitor the truth rather than
    // always claiming success the way the old form did.
    return { ok: result.stored || emailed, stored: result.stored, emailed, alerted };
  });
