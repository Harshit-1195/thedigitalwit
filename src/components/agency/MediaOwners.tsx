"use client";

import Link from "next/link";
import { useState } from "react";
import { serviceHref, type MediaOwner } from "@/lib/agency";
import { LogoRow } from "./LogoRow";

type Group = { slug: string; label: string; blurb: string; items: MediaOwner[] };

/** Tabs per channel. Every panel is in the HTML (hidden ones use `hidden`), so search engines see all of them. */
export function MediaOwners({ groups }: { groups: Group[] }) {
  const [active, setActive] = useState(groups[0].slug);
  return (
    <div className="mt-8">
      <div role="tablist" aria-label="Channels" className="flex flex-wrap gap-2">
        {groups.map((g) => (
          <button
            key={g.slug}
            id={`mo-tab-${g.slug}`}
            role="tab"
            type="button"
            aria-selected={active === g.slug}
            aria-controls={`mo-panel-${g.slug}`}
            onClick={() => setActive(g.slug)}
            className="h-11 rounded-full px-5 font-display text-sm font-semibold transition-colors aria-selected:bg-ink aria-selected:text-white glass aria-selected:shadow-none"
          >
            {g.label}
          </button>
        ))}
      </div>
      {groups.map((g) => (
        <div
          key={g.slug}
          id={`mo-panel-${g.slug}`}
          role="tabpanel"
          aria-labelledby={`mo-tab-${g.slug}`}
          hidden={active !== g.slug}
          className="glass mt-4 rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="max-w-xl text-muted">{g.blurb}</p>
            <Link href={serviceHref(g.slug)} className="font-display text-sm font-semibold hover:text-red">
              {g.label} services <span aria-hidden>→</span>
            </Link>
          </div>
          <LogoRow items={g.items} className="mt-6" />
        </div>
      ))}
    </div>
  );
}
