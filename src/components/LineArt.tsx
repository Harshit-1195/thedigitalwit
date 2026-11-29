"use client";

import { useEffect, useRef } from "react";

// Media line drawings that sketch themselves as they scroll into view.
// JS writes three CSS variables on the wrapper; globals.css (.line-art) turns them into motion:
//   --t     0 → 1 as the drawing travels up through the viewport (drives drift and float)
//   --draw  0 → 1 how much of each stroke is drawn
//   --wave  0 → 1 oscillates with scroll (sound bars, pulsing signals, ripples)
// Decorative only (aria-hidden). Reduced motion: drawn and still.

export type LineArtIcon = "tv" | "billboard" | "headphones" | "phone" | "bag" | "pin" | "chart" | "megaphone";

const d = { pathLength: 1, className: "la-d" } as const;
const a = (extra = "") => ({ pathLength: 1, className: `la-d text-red ${extra}` });

const ICONS: Record<LineArtIcon, React.ReactNode> = {
  tv: (
    <>
      <rect x="20" y="50" width="160" height="100" rx="12" {...d} />
      <path d="M100 150v18M76 170h48" {...d} />
      <path d="M90 82l30 18-30 18z" {...a()} />
      <g className="la-pulse">
        <path d="M84 34a24 24 0 0 1 32 0" {...a()} />
        <path d="M72 22a42 42 0 0 1 56 0" {...a()} />
      </g>
      <path d="M36 66h18M36 134h12" {...d} />
    </>
  ),
  billboard: (
    <>
      <rect x="22" y="28" width="156" height="88" rx="6" {...d} />
      <path d="M68 116v58M132 116v58M40 176h120" {...d} />
      <g className="la-wave">
        <path d="M50 98V84M70 98V70M90 98V78M110 98V60M130 98V72M150 98V52" {...a()} />
      </g>
      <path d="M40 28L30 12M160 28l10-16" {...d} />
    </>
  ),
  headphones: (
    <>
      <path d="M42 112a58 58 0 0 1 116 0" {...d} />
      <rect x="32" y="108" width="26" height="50" rx="11" {...d} />
      <rect x="142" y="108" width="26" height="50" rx="11" {...d} />
      <g className="la-wave">
        <path d="M78 126v14M89 120v26M100 110v46M111 122v22M122 114v38" {...a()} />
      </g>
    </>
  ),
  phone: (
    <>
      <rect x="60" y="16" width="80" height="160" rx="16" {...d} />
      <path d="M90 30h20" {...d} />
      <rect x="72" y="46" width="56" height="38" rx="5" {...d} />
      <path d="M72 98h56M72 110h36" {...d} />
      <path d="M100 156c-9-8-17-12-17-20a8.5 8.5 0 0 1 17-2 8.5 8.5 0 0 1 17 2c0 8-8 12-17 20z" {...a("la-float")} />
    </>
  ),
  bag: (
    <>
      <path d="M48 72h104l-8 100H56z" {...d} />
      <path d="M78 72V60a22 22 0 0 1 44 0v12" {...d} />
      <g className="la-float">
        <path d="M120 98h32l12 13-12 13h-32z" {...a()} />
        <circle cx="130" cy="111" r="3" {...a()} />
      </g>
      <path d="M70 140h40" {...d} />
    </>
  ),
  pin: (
    <>
      <g className="la-ripple">
        <ellipse cx="100" cy="160" rx="62" ry="16" {...a()} />
        <ellipse cx="100" cy="160" rx="34" ry="8" {...d} />
      </g>
      <path d="M100 156s-38-42-38-72a38 38 0 0 1 76 0c0 30-38 72-38 72z" {...d} />
      <circle cx="100" cy="84" r="13" {...a()} />
    </>
  ),
  chart: (
    <>
      <path d="M28 28v144h146" {...d} />
      <path d="M40 152l34-30 30 12 36-52 32-26" {...a()} />
      <path d="M156 52l16 4-4 16" {...a()} />
      <g className="la-float">
        <circle cx="70" cy="62" r="20" {...d} />
        <path d="M75 53c-4-4-13-2-11 4s12 3 12 10-10 8-14 4M70 46v32" {...d} />
      </g>
    </>
  ),
  megaphone: (
    <>
      <path d="M36 84v32h30l74 32V52L66 84z" {...d} />
      <path d="M66 116l10 36h16l-8-32" {...d} />
      <g className="la-pulse">
        <path d="M156 82a22 22 0 0 1 0 36" {...a()} />
        <path d="M166 68a40 40 0 0 1 0 64" {...a()} />
      </g>
    </>
  ),
};

export function LineArt({ icon, className = "", still = false }: { icon: LineArtIcon; className?: string; still?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (still || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const t = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      el.style.setProperty("--t", t.toFixed(4));
      el.style.setProperty("--draw", Math.min(1, Math.max(0, (t - 0.04) / 0.36)).toFixed(4));
      el.style.setProperty("--wave", ((Math.sin(t * 12) + 1) / 2).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // First paint: start undrawn, then sketch in slowly (la-intro has a longer transition).
    el.style.setProperty("--draw", "0");
    el.classList.add("la-intro");
    const t1 = requestAnimationFrame(() => requestAnimationFrame(update));
    const t2 = window.setTimeout(() => el.classList.remove("la-intro"), 1600);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(t1);
      cancelAnimationFrame(frame);
      clearTimeout(t2);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [still]);

  return (
    <span ref={ref} aria-hidden className={`line-art pointer-events-none select-none ${className}`}>
      <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-auto w-full overflow-visible">
        {ICONS[icon]}
      </svg>
    </span>
  );
}
