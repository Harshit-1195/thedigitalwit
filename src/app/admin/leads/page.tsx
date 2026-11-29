import type { Metadata } from "next";
import Link from "next/link";
import { EditorGate } from "@/components/blog/admin/EditorGate";
import { SERVICES } from "@/lib/agency";
import { formatPostDate } from "@/lib/blog";
import { getEditorSession } from "@/lib/blog-admin";

export const metadata: Metadata = { title: "Enquiries" };

type Lead = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company: string;
  website: string;
  region: string;
  services: string[];
  budget: string;
  message: string;
  created_at: string;
};

const serviceName = (slug: string) => SERVICES.find((s) => s.slug === slug)?.name ?? slug;

export default async function LeadsPage() {
  const session = await getEditorSession();
  if (!session.ok) return <EditorGate reason={session.reason} next="/admin/leads" />;

  const { data, error } = await session.supabase.from("agency_leads").select("*").order("created_at", { ascending: false }).limit(200);
  const leads = (data ?? []) as Lead[];

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-accent">Agency</p>
          <h1 className="mt-3 text-[clamp(2.5rem,6vw,4rem)] font-extrabold">Enquiries</h1>
        </div>
        <Link href="/admin/blog" className="glass inline-flex h-11 items-center rounded-full px-5 font-display text-sm font-semibold">
          Blog CMS
        </Link>
      </div>

      {error && (
        <p className="mt-6 rounded-2xl bg-red-soft px-4 py-3 text-sm">
          Couldn&rsquo;t load enquiries: {error.message}. If the table is missing, run supabase/migrations/0003_agency_leads.sql.
        </p>
      )}
      {!error && leads.length === 0 && <p className="mt-10 text-muted">No enquiries yet.</p>}

      <ul className="mt-8 space-y-4">
        {leads.map((l) => (
          <li key={l.id} className="glass rounded-3xl p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-display text-xl font-bold">
                {l.name} <span className="font-normal text-muted">· {l.company}</span>
              </h2>
              <time dateTime={l.created_at} className="text-sm text-muted">
                {formatPostDate(l.created_at)}
              </time>
            </div>
            <p className="mt-1 text-sm">
              <a href={`mailto:${l.email}?subject=${encodeURIComponent("Your enquiry to thedigitalwit")}`} className="font-semibold text-accent-strong underline underline-offset-4">
                {l.email}
              </a>
              {l.phone && (
                <>
                  {" · "}
                  <a href={`tel:${l.phone.replace(/\s/g, "")}`} className="font-semibold underline underline-offset-4">
                    {l.phone}
                  </a>
                  {" · "}
                  <a href={`https://wa.me/${l.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    WhatsApp
                  </a>
                </>
              )}
              {l.website && (
                <>
                  {" · "}
                  <a href={l.website.startsWith("http") ? l.website : `https://${l.website}`} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-4">
                    {l.website}
                  </a>
                </>
              )}
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5 text-xs font-semibold">
              {l.region && <li className="rounded-full bg-ink/10 px-2.5 py-0.5">{l.region}</li>}
              {l.budget && <li className="rounded-full bg-ink/10 px-2.5 py-0.5">{l.budget}</li>}
              {l.services.map((s) => (
                <li key={s} className="rounded-full bg-accent-soft px-2.5 py-0.5">
                  {serviceName(s)}
                </li>
              ))}
            </ul>
            <p className="mt-4 whitespace-pre-line leading-relaxed">{l.message}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
