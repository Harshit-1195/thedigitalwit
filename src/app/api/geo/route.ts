import { NextResponse, type NextRequest } from "next/server";

// The visitor's country, from Vercel's edge location headers (no third-party lookup, nothing stored).
// Used only to preselect the phone country code on the contact form.
export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  const country = req.headers.get("x-vercel-ip-country") ?? "";
  return NextResponse.json({ country: /^[A-Z]{2}$/.test(country) ? country : "" }, { headers: { "Cache-Control": "private, no-store" } });
}
