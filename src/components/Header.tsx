"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { SearchEntry } from "@/lib/search";
import { INVESTMENT, SERVICES, serviceHref, TARGETING } from "@/lib/agency";
import { NAV_GROUPS, PILLARS, isActive, type NavGroup } from "@/lib/site";
import { AccountMenu, MobileAccount } from "./auth/AccountMenu";
import { HeaderSearch } from "./HeaderSearch";
import { Wordmark } from "./Wordmark";

const SERVICES_GROUP: NavGroup = {
  label: "Services",
  links: [
    ...SERVICES.map((sv) => ({ href: serviceHref(sv.slug), label: sv.name, blurb: sv.short })),
    { href: TARGETING.path, label: "Precision & geotargeting", blurb: "Geotargeting, geofencing, audience, intent and contextual targeting." },
    { href: INVESTMENT.path, label: "Media investment", blurb: "Budgets set from your margins, paced daily and reported in business terms." },
    { href: "/services", label: "All services", blurb: "How the channels work together in one plan." },
  ],
};

// Desktop: agency services first, then the free toolkit (calculators and tools in one menu), then knowledge.
const DESKTOP_GROUPS: NavGroup[] = [
  SERVICES_GROUP,
  {
    label: "Free tools",
    links: [
      { href: "/tools", label: "All free tools", blurb: "Every calculator and tool on one page." },
      { href: PILLARS.buy.href, label: "Buy-side calculators", blurb: PILLARS.buy.blurb },
      { href: PILLARS.sell.href, label: "Sell-side calculators", blurb: PILLARS.sell.blurb },
      ...NAV_GROUPS.filter((g) => g.label !== "Knowledge").flatMap((g) => g.links),
    ],
  },
  ...NAV_GROUPS.filter((g) => g.label === "Knowledge"),
];

export function Header({ searchIndex }: { searchIndex: SearchEntry[] }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const side = pathname.startsWith("/sell-side") ? "sell" : "buy";

  // Close the mobile menu on navigation.
  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header data-side={side} className="sticky top-0 z-50 border-b border-ink/10 bg-white/70 backdrop-blur-xl backdrop-saturate-150">
      <div className="wrap flex h-16 items-center gap-4 lg:h-[4.5rem] lg:gap-3 xl:gap-4">
        <Link href="/" className="shrink-0" aria-label="thedigitalwit home">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="ml-6 hidden items-center gap-1 lg:ml-1 lg:flex lg:gap-0 xl:ml-6 xl:gap-1">
          {DESKTOP_GROUPS.map((g) => (
            <NavDropdown key={g.label} group={g} pathname={pathname} />
          ))}
          <Link
            href="/contact"
            aria-current={isActive(pathname, "/contact") ? "page" : undefined}
            className="inline-flex h-10 items-center px-2 font-display text-[0.95rem] font-medium tracking-tight whitespace-nowrap hover:text-accent-strong aria-[current=page]:text-accent-strong xl:px-3"
          >
            Contact
          </Link>
        </nav>

        <div className="ml-auto hidden w-full max-w-64 min-w-40 lg:block">
          <HeaderSearch index={searchIndex} autoFocusShortcut />
        </div>

        <AccountMenu className="ml-auto hidden shrink-0 sm:block lg:ml-0" />

        <button
          type="button"
          className="ml-auto glass inline-flex h-10 items-center gap-2 rounded-full px-4 font-display text-sm font-semibold sm:ml-0 lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((o) => !o)}
        >
          <span>{mobileOpen ? "Close" : "Menu"}</span>
          <span aria-hidden className="relative block h-3 w-4">
            <span className={`absolute left-0 h-0.5 w-4 bg-ink transition-transform ${mobileOpen ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-0.5 w-4 bg-ink transition-transform ${mobileOpen ? "top-1.5 -rotate-45" : "top-2.5"}`} />
          </span>
        </button>
      </div>

      {/* Portalled to <body>: the header's backdrop-filter would otherwise trap this fixed panel inside the header's box. */}
      {mobileOpen &&
        createPortal(
          <div
            id="mobile-menu"
            className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto overscroll-contain border-t border-ink/10 bg-white/95 backdrop-blur-xl lg:hidden"
            // Any link closes the menu, including one to the page already open (no route change to trigger the effect).
            onClick={(e) => (e.target as HTMLElement).closest("a") && setMobileOpen(false)}
          >
            <div className="wrap flex flex-col gap-8 py-6">
              <HeaderSearch index={searchIndex} />
              <nav aria-label="Main" className="flex flex-col gap-8">
                <Link href="/contact" className="inline-flex h-14 items-center justify-between rounded-full bg-red px-6 font-display text-lg font-semibold text-white">
                  Request a proposal <span aria-hidden>→</span>
                </Link>
                <MobileGroup group={SERVICES_GROUP} pathname={pathname} />
                <div>
                  <p className="eyebrow mb-3 text-muted">Free calculators</p>
                  <div className="grid grid-cols-2 gap-3">
                    <MobilePillar href={PILLARS.buy.href} label={PILLARS.buy.label} sell={false} />
                    <MobilePillar href={PILLARS.sell.href} label={PILLARS.sell.label} sell />
                  </div>
                </div>
                {NAV_GROUPS.map((g) => (
                  <MobileGroup key={g.label} group={g} pathname={pathname} />
                ))}
              </nav>
              <MobileAccount />
            </div>
          </div>,
          document.body,
        )}
    </header>
  );
}

function MobileGroup({ group, pathname }: { group: NavGroup; pathname: string }) {
  return (
    <div>
      <p className="eyebrow mb-3 text-muted">{group.label}</p>
      <ul className="border-t border-line">
        {group.links.map((l) => (
          <li key={l.href} className="border-b border-line">
            <Link
              href={l.href}
              aria-current={isActive(pathname, l.href) ? "page" : undefined}
              className="flex items-center justify-between py-3 font-display text-xl font-semibold tracking-tight aria-[current=page]:text-red"
            >
              {l.label}
              <span aria-hidden>→</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MobilePillar({ href, label, sell }: { href: string; label: string; sell: boolean }) {
  return (
    <Link
      href={href}
      className={`flex aspect-[4/3] flex-col rounded-2xl justify-between p-4 font-display text-2xl font-bold tracking-tight text-white focus-on-dark ${sell ? "bg-charcoal" : "bg-red"}`}
    >
      {label}
      <span aria-hidden className="self-end">→</span>
    </Link>
  );
}

function NavDropdown({ group, pathname }: { group: NavGroup; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const groupActive = group.links.some((l) => isActive(pathname, l.href));
  const wide = group.links.length > 5;

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        ref.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex h-10 items-center gap-1.5 px-2 font-display whitespace-nowrap xl:px-3 text-[0.95rem] font-medium tracking-tight hover:text-accent-strong ${groupActive ? "text-accent-strong" : ""}`}
      >
        {group.label}
        <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" className={`transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </button>
      {open && (
        // Long menus go two columns wide, and any menu scrolls if it is still taller than the window.
        <div
          id={menuId}
          className={`glass-strong absolute top-full left-0 mt-2 max-h-[calc(100dvh-10rem)] overflow-y-auto bg-white! overscroll-contain rounded-2xl ${wide ? "w-[min(40rem,calc(100vw-2rem))]" : "w-80"}`}
        >
          <ul className={wide ? "grid grid-cols-2" : undefined}>
            {group.links.map((l) => (
              <li key={l.href} className={wide ? "border-b border-line [&:nth-child(odd)]:border-r" : "border-b border-line last:border-b-0"}>
                <Link
                  href={l.href}
                  aria-current={isActive(pathname, l.href) ? "page" : undefined}
                  className="block px-4 py-3 hover:bg-accent-soft aria-[current=page]:bg-accent-soft"
                >
                  <span className="block font-display font-semibold tracking-tight">{l.label}</span>
                  <span className="mt-0.5 block text-sm text-muted">{l.blurb}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
