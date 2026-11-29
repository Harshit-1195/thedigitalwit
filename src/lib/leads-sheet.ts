import { SERVICES } from "./agency";
import type { Lead } from "./leads";

// Copies each new enquiry into the "thedigitalwit enquiries" Google Sheet through a small Google Apps
// Script web app (scripts/google-sheets-leads.gs). Supabase stays the record of truth; the sheet is
// a convenience copy. Does nothing until both environment variables are set in Vercel:
//   LEADS_SHEET_WEBHOOK_URL     the Apps Script web app URL (ends in /exec)
//   LEADS_SHEET_WEBHOOK_SECRET  the same secret pasted into the script

export type SheetRow = Lead & { source: string; receivedAt: string };

export function sheetPayload(row: SheetRow, secret: string) {
  const names = row.services.map((slug) => SERVICES.find((s) => s.slug === slug)?.name ?? slug);
  return { secret, ...row, services: names.join(", ") };
}

export async function sendLeadToSheet(row: SheetRow) {
  const url = process.env.LEADS_SHEET_WEBHOOK_URL;
  const secret = process.env.LEADS_SHEET_WEBHOOK_SECRET;
  if (!url || !secret) return;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sheetPayload(row, secret)),
      signal: AbortSignal.timeout(15_000),
    });
    const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!res.ok || !body?.ok) console.error("[contact] Google Sheet copy failed:", res.status, body?.error ?? "no JSON reply");
  } catch (e) {
    console.error("[contact] Google Sheet copy failed:", e instanceof Error ? e.message : e);
  }
}
