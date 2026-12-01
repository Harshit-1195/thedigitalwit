import { CREDENTIALS } from "@/lib/agency";

/** Membership and certification badges. White cards so the logos read on light and dark backgrounds. */
export function Credentials({ className = "" }: { className?: string }) {
  return (
    <ul aria-label="Memberships and certifications" className={`grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 ${className}`}>
      {CREDENTIALS.map((c) => (
        <li key={c.name} className="flex h-20 flex-col items-center justify-center gap-2 rounded-2xl bg-white px-3 py-3 text-center text-ink shadow-sm">
          <img src={c.logo} alt={c.name} loading="lazy" className={`h-6 w-auto max-w-[6.5rem] object-contain ${c.darken ? "brightness-0" : ""}`} />
          <span className="text-[0.62rem] leading-tight font-semibold tracking-wide text-ink/60 uppercase">{c.label}</span>
        </li>
      ))}
    </ul>
  );
}
