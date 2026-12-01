"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { LineArt, type LineArtIcon } from "./LineArt";

// A rounded photo that drifts gently inside its frame as the page scrolls (subtle parallax),
// with an optional line-art badge in the corner. Under reduced motion it simply sits still.

export function ScrollPhoto({
  src,
  alt,
  icon,
  className = "",
  sizes = "(min-width: 1024px) 30vw, 90vw",
  preload = false,
  caption,
  captioned = false,
}: {
  src: string;
  alt: string;
  icon?: LineArtIcon;
  className?: string;
  sizes?: string;
  preload?: boolean;
  /** Shown over the bottom of the photo, and read by search engines as the image's caption. */
  caption?: string;
  /** Show the caption over the photo (big photos only). */
  captioned?: boolean;
  width?: number;
  height?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const t = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      el.style.setProperty("--t", t.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <figure ref={ref} className={`scroll-photo ${/\b(absolute|fixed)\b/.test(className) ? "" : "relative"} overflow-hidden rounded-[1.75rem] bg-ink/5 shadow-[0_24px_60px_-28px_rgb(17_17_17/0.45)] ${className}`}>
      <div className="scroll-photo-inner absolute inset-x-0 -top-[6%] h-[112%]">
        <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
      </div>
      {captioned && caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 via-ink/40 to-transparent px-5 pt-16 pb-4 text-sm font-medium text-white sm:px-6 sm:pb-5 sm:text-base">
          {caption}
        </figcaption>
      )}
      {icon && !(captioned && caption) && (
        <span aria-hidden className="absolute bottom-3 left-3 grid size-14 place-items-center rounded-full bg-white/90 p-2.5 text-ink/70 shadow-md backdrop-blur">
          <LineArt icon={icon} still className="w-full" />
        </span>
      )}
    </figure>
  );
}
