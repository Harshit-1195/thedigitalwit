import Link from "next/link";
import { LineArt } from "@/components/LineArt";
import { Reveal } from "@/components/Reveal";
import { SITE, whatsappHref } from "@/lib/site";

/** Closing call to action used on the agency pages. */
export function ContactCta({ title = "Let's find your buyers.", body }: { title?: string; body?: string }) {
  const wa = whatsappHref();
  return (
    <section className="wrap pb-20 sm:pb-28">
      <Reveal className="focus-on-dark relative overflow-hidden rounded-[2rem] bg-ink p-8 text-white sm:p-12 lg:p-16">
        <LineArt icon="megaphone" className="absolute top-1/2 right-[6%] hidden w-64 -translate-y-1/2 text-white/40 lg:block" />
        <p className="eyebrow text-white/60">Work with us</p>
        <h2 className="mt-4 max-w-3xl text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.95] font-extrabold tracking-[-0.05em]">{title}</h2>
        <p className="mt-5 max-w-2xl text-lg text-white/80">
          {body ?? "Tell us your market, audience and goals. We'll come back with a channel plan, targeting approach and the numbers to judge it by."}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/contact" className="inline-flex h-14 items-center justify-between gap-6 rounded-full bg-red px-6 font-display font-semibold text-white hover:bg-red-strong">
            Request a proposal <span aria-hidden>→</span>
          </Link>
          {SITE.bookingUrl && (
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center justify-center rounded-full border border-white/30 px-6 font-display font-semibold hover:bg-white/10">
              Book a meeting
            </a>
          )}
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center justify-center rounded-full border border-white/30 px-6 font-display font-semibold hover:bg-white/10">
              WhatsApp us
            </a>
          )}
          <a href={`mailto:${SITE.contactEmail}`} className="inline-flex h-14 items-center justify-center px-2 font-display font-semibold underline underline-offset-4 hover:text-white/80">
            {SITE.contactEmail}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
