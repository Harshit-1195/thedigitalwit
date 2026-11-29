"use server";

import { createClient } from "@supabase/supabase-js";
import { headers } from "next/headers";
import { after } from "next/server";
import { sendLeadToSheet } from "@/lib/leads-sheet";
import { validateLead, type LeadErrors, type LeadInput } from "@/lib/leads";
import { isAuthConfigured, SUPABASE_KEY, SUPABASE_URL } from "@/lib/supabase/config";

export type LeadResult = { ok: true } | { ok: false; error?: string; errors?: LeadErrors };

/* Best-effort spam controls: a per-IP limit held in memory (resets when the server restarts),
   a hidden "honeypot" field people never fill in, and a minimum time on the page. */
const MAX_PER_HOUR = 5;
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.delete(hits.keys().next().value!);
  return recent.length > MAX_PER_HOUR;
}

export async function submitLead(input: LeadInput & { trap?: string; startedAt?: number; source?: string }): Promise<LeadResult> {
  // Bots: fill the hidden field or submit instantly. Report success so they don't retry.
  if (input.trap || (input.startedAt && Date.now() - input.startedAt < 3000)) return { ok: true };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return { ok: false, error: "Too many enquiries from this connection. Please email us instead." };

  const v = validateLead(input);
  if (!v.ok) return { ok: false, errors: v.errors };
  if (!isAuthConfigured) return { ok: false, error: "The form isn't connected yet. Please email us instead." };

  const db = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
  const source = typeof input.source === "string" ? input.source.slice(0, 300) : "";
  // No .select() afterwards: visitors may add enquiries but never read them back.
  let { error } = await db.from("agency_leads").insert({ ...v.lead, source });
  // Until migration 0004 adds the phone column, keep the enquiry and put the number in the message instead.
  if (error && /phone/i.test(error.message)) {
    const { phone, ...rest } = v.lead;
    ({ error } = await db.from("agency_leads").insert({ ...rest, message: `${rest.message}\n\nPhone: ${phone}`.slice(0, 5000), source }));
  }
  if (error) {
    console.error("[contact] insert failed:", error.message);
    return { ok: false, error: "Something went wrong sending your enquiry. Please email us instead." };
  }
  // Copy to the Google Sheet after replying, so the visitor never waits on Google.
  const receivedAt = new Date().toISOString();
  after(() => sendLeadToSheet({ ...v.lead, source, receivedAt }));
  return { ok: true };
}
