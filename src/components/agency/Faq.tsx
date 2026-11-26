// Visible questions and answers. The same text goes into FAQPage structured data, which Google
// requires to match what's on the page. Answers stay in the HTML even when collapsed, so search
// engines and AI crawlers read them.
export function Faq({ id = "faq", title = "Questions", faqs }: { id?: string; title?: string; faqs: { q: string; a: string }[] }) {
  return (
    <section aria-labelledby={`${id}-h`} className="wrap pb-16">
      <h2 id={`${id}-h`} className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold">
        {title}
      </h2>
      <div className="mt-6 max-w-3xl border-t-2 border-ink">
        {faqs.map((f, i) => (
          <details key={f.q} className="group border-b border-line py-5" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em]">{f.q}</h3>
              <span aria-hidden className="text-2xl text-red transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Answer-first block: a question as the heading and a short, quotable answer under it. */
export function Definition({ q, a }: { q: string; a: string }) {
  return (
    <section aria-labelledby="definition-h" className="glass max-w-4xl rounded-3xl border-l-4 border-l-red p-6 sm:p-8">
      <h2 id="definition-h" className="font-display text-xl font-bold tracking-[-0.02em] sm:text-2xl">
        {q}
      </h2>
      <p className="mt-3 text-lg leading-relaxed">{a}</p>
    </section>
  );
}
