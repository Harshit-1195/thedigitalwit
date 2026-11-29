/** A wrapped row of partner logos. Plain <img> so SVG and PNG files of any size work without config. */
export function LogoRow({ items, className = "" }: { items: { name: string; logo: string; darken?: boolean; caption?: string }[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-8 gap-y-6 sm:gap-x-12 ${className}`}>
      {items.map((o) => (
        <li key={o.name} className="flex h-9 items-center gap-2 sm:h-10">
          <img
            src={o.logo}
            alt={o.caption ? "" : o.name}
            title={o.name}
            loading="lazy"
            className={`h-full w-auto max-w-[8rem] object-contain ${o.caption ? "max-h-7" : ""} ${o.darken ? "brightness-0" : ""}`}
          />
          {o.caption && <span className="font-display text-sm leading-tight font-semibold">{o.caption}</span>}
        </li>
      ))}
    </ul>
  );
}
