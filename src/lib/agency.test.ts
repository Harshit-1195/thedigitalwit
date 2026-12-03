import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CLIENT_BRANDS, HOME_FAQS, MEDIA_OWNERS, PLATFORMS, SERVICE_PLATFORMS, platformsFor, INVESTMENT, MORE_METRICS, SERVICES, TARGETING, TRACK_RECORD } from "./agency";
import { SIDES } from "./calculators/data";
import { COUNTRIES, countryFromLocale, formatPhone } from "./countries";
import { validateLead, type LeadInput } from "./leads";
import { llmsFullTxt, llmsTxt } from "./llms";
import { agencyJsonLd, investmentJsonLd, serviceJsonLd, targetingJsonLd } from "./seo";
import { ALL_PAGES } from "./site";

const ok: LeadInput = {
  name: "Sam Buyer",
  email: "Sam@Example.com ",
  phoneCountry: "AE",
  phone: "050 123 4567",
  company: "Example Co",
  website: "",
  region: "GCC",
  services: ["ctv", "not-a-service", "ctv"],
  budget: "$10k–$50k",
  message: "We want to launch CTV in Saudi Arabia next quarter.",
  consent: true,
};

describe("agency content", () => {
  it("has unique service slugs and every KPI link points at a real calculator", () => {
    expect(new Set(SERVICES.map((s) => s.slug)).size).toBe(SERVICES.length);
    const ids = new Set(SIDES.buy.calculators.map((c) => c.id));
    for (const s of SERVICES)
      for (const k of s.measure.kpis) expect(ids.has(k.href.replace("/buy-side/calculators/", "")), `${s.slug}: ${k.href}`).toBe(true);
    for (const k of INVESTMENT.kpis) expect(ids.has(k.href.replace("/buy-side/calculators/", "")), k.href).toBe(true);
  });

  it("only lists client logos that exist, and fills every proof entry", () => {
    for (const b of CLIENT_BRANDS) {
      expect(b.name.trim(), "brand name").not.toBe("");
      if (b.logo) expect(existsSync(join(process.cwd(), "public", b.logo)), b.logo).toBe(true);
    }
    for (const s of SERVICES) {
      expect(platformsFor(s.slug).length, `${s.slug} platforms`).toBe((SERVICE_PLATFORMS[s.slug] ?? []).length);
      expect(platformsFor(s.slug).length, `${s.slug} has logos`).toBeGreaterThan(0);
      for (const p of platformsFor(s.slug)) expect(existsSync(join(process.cwd(), "public", p.logo)), p.logo).toBe(true);
    }
    for (const g of MEDIA_OWNERS) {
      expect(SERVICES.some((s) => s.slug === g.slug), g.slug).toBe(true);
      for (const o of g.items) expect(existsSync(join(process.cwd(), "public", o.logo)), o.logo).toBe(true);
    }
    for (const p of PLATFORMS.flatMap((g) => g.items)) expect(existsSync(join(process.cwd(), "public", p.logo)), p.logo).toBe(true);
    for (const m of [...TRACK_RECORD, ...MORE_METRICS]) expect(m.value.trim() && m.label.trim(), JSON.stringify(m)).toBeTruthy();
  });

  it("lists services, contact and the tools hub in the page index and llms.txt", () => {
    const hrefs = ALL_PAGES.map((p) => p.href);
    for (const h of ["/services", "/contact", "/tools", "/targeting", "/media-investment", ...SERVICES.map((s) => `/services/${s.slug}`)]) {
      expect(hrefs).toContain(h);
      expect(llmsTxt()).toContain(`${h})`);
    }
  });
});

describe("search and answer-engine content", () => {
  const words = (t: string) => t.trim().split(/\s+/).length;
  // Each page's title gets " · thedigitalwit" (16 characters) added; Google shows roughly 60.
  const pages = [...SERVICES.map((s) => ({ id: s.slug, ...s })), { id: "targeting", ...TARGETING }, { id: "investment", ...INVESTMENT }];

  it("keeps titles and descriptions within what Google shows", () => {
    for (const p of pages) {
      expect(p.seoTitle.length + 16, p.id).toBeLessThanOrEqual(65);
      expect(p.seoDescription.length, p.id).toBeGreaterThanOrEqual(110);
      expect(p.seoDescription.length, p.id).toBeLessThanOrEqual(165);
    }
  });

  it("opens every page with a quotable 30–80 word answer", () => {
    for (const p of pages) {
      expect(p.definition.q.endsWith("?"), p.id).toBe(true);
      expect(words(p.definition.a), p.id).toBeGreaterThanOrEqual(30);
      expect(words(p.definition.a), p.id).toBeLessThanOrEqual(80);
    }
  });

  it("puts the same questions in FAQ markup as on the page", () => {
    const qs = (ld: { "@graph": object[] }) =>
      (ld["@graph"].find((n) => (n as { "@type": string })["@type"] === "FAQPage") as { mainEntity: { name: string }[] }).mainEntity.map((m) => m.name);
    expect(qs(agencyJsonLd())).toEqual(HOME_FAQS.map((f) => f.q));
    for (const s of SERVICES) expect(qs(serviceJsonLd(s))).toEqual([s.definition.q, ...s.faqs.map((f) => f.q)]);
    expect(qs(targetingJsonLd())).toEqual([TARGETING.definition.q, ...TARGETING.faqs.map((f) => f.q)]);
    expect(qs(investmentJsonLd())).toEqual([INVESTMENT.definition.q, ...INVESTMENT.faqs.map((f) => f.q)]);
  });

  it("gives AI assistants the full agency detail in llms-full.txt", () => {
    const full = llmsFullTxt();
    for (const s of SERVICES) expect(full).toContain(s.definition.a);
    for (const f of HOME_FAQS) expect(full).toContain(f.a);
    expect(full).toContain(TARGETING.definition.a);
    expect(full).toContain(INVESTMENT.definition.a);
    for (const f of INVESTMENT.faqs) expect(full).toContain(f.a);
  });
});

describe("contact form validation", () => {
  it("accepts a good enquiry and cleans it", () => {
    const r = validateLead(ok);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.lead.email).toBe("sam@example.com");
      expect(r.lead.services).toEqual(["ctv"]);
      expect(r.lead).not.toHaveProperty("consent");
    }
  });

  it("drops values that aren't on the form's lists", () => {
    const r = validateLead({ ...ok, region: "Mars", budget: "a lot" });
    expect(r.ok && r.lead.region === "" && r.lead.budget === "").toBe(true);
  });

  it("requires name, valid email, company, a real message and consent", () => {
    const r = validateLead({ ...ok, name: " ", email: "nope", company: "", message: "hi", consent: false });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["company", "consent", "email", "message", "name"]);
  });
});

describe("Google Sheet copy", () => {
  it("sends channel names, not codes, and includes the secret", async () => {
    const { sheetPayload } = await import("./leads-sheet");
    const p = sheetPayload(
      { name: "Sam", email: "sam@example.com", phone: "+971 501234567", company: "Co", website: "", region: "GCC", services: ["ctv", "audio"], budget: "", message: "Hello there team", source: "", receivedAt: "2026-11-28T07:00:00Z" },
      "s3cret",
    );
    expect(p.services).toBe("Connected TV, Digital audio");
    expect(p.secret).toBe("s3cret");
  });
});

describe("phone numbers", () => {
  it("formats numbers with the country code and drops the trunk 0", () => {
    expect(formatPhone("AE", "050 123 4567")).toBe("+971 501234567");
    expect(formatPhone("GB", "07700 900123")).toBe("+44 7700900123");
    expect(formatPhone("US", "(415) 555-0132")).toBe("+1 4155550132");
    expect(formatPhone("IN", "+91 98765 43210")).toBe("+91 9876543210");
    expect(formatPhone("SA", "00966 55 123 4567")).toBe("+966 551234567");
    expect(formatPhone("IT", "06 1234 5678")).toBe("+39 0612345678");
  });

  it("rejects numbers that are too short or too long, and unknown countries", () => {
    expect(formatPhone("AE", "123")).toBe("");
    expect(formatPhone("AE", "1234567890123456")).toBe("");
    expect(formatPhone("ZZ", "501234567")).toBe("");
  });

  it("requires a phone on the form and stores it in one string", () => {
    const r = validateLead(ok);
    expect(r.ok && r.lead.phone).toBe("+971 501234567");
    const bad = validateLead({ ...ok, phone: "12" });
    expect(!bad.ok && bad.errors.phone).toBeTruthy();
  });

  it("knows every country once, with a name and a dialling code", () => {
    expect(new Set(COUNTRIES.map((c) => c.iso)).size).toBe(COUNTRIES.length);
    expect(COUNTRIES.length).toBeGreaterThan(200);
    for (const c of COUNTRIES) {
      expect(c.dial, c.iso).toMatch(/^\d{1,4}$/);
      expect(c.name.length, c.iso).toBeGreaterThan(2);
    }
    expect(COUNTRIES.find((c) => c.iso === "AE")?.name).toBe("United Arab Emirates");
    expect(countryFromLocale("en-GB")).toBe("GB");
    expect(countryFromLocale("en")).toBeUndefined();
  });
});

describe("photos and image SEO", () => {
  it("every photo exists, has alt text, a caption and descriptive file name", async () => {
    const { PHOTOS } = await import("./photos");
    for (const [k, ph] of Object.entries(PHOTOS)) {
      expect(existsSync(join(process.cwd(), "public", ph.src)), k).toBe(true);
      expect(ph.alt.split(" ").length, `${k} alt`).toBeGreaterThanOrEqual(5);
      expect(ph.caption.length, `${k} caption`).toBeGreaterThan(20);
      expect(ph.src, `${k} file name`).toMatch(/^\/photos\/[a-z0-9]+(-[a-z0-9]+){2,}\.jpg$/);
    }
  });

  it("gives every service page a hero, a banner, a share image and sitemap images", async () => {
    const { SERVICE_PHOTOS, photosForPath } = await import("./photos");
    const { pageMetadata } = await import("./seo");
    for (const s of SERVICES) {
      const ph = SERVICE_PHOTOS[s.slug];
      expect(ph, s.slug).toBeTruthy();
      expect(photosForPath(`/services/${s.slug}`).length, s.slug).toBe(2);
      const og = pageMetadata(`/services/${s.slug}`, { title: s.seoTitle }, { photo: ph.banner }).openGraph as { images: { url: string }[] };
      expect(og.images[0].url).toBe(ph.banner.src);
      const ld = JSON.stringify(serviceJsonLd(s));
      expect(ld).toContain(ph.banner.src);
    }
    expect(photosForPath("/").length).toBeGreaterThan(8);
  });
});

describe("photo uniqueness", () => {
  it("uses every photo exactly once across the site", async () => {
    const { PHOTOS, HOME_PHOTOS, HOME_GALLERY, CITIES, SERVICE_PHOTOS, TARGETING_PHOTOS, INVESTMENT_PHOTOS } = await import("./photos");
    const used = [
      ...Object.values(HOME_PHOTOS),
      ...HOME_GALLERY.map((g) => g.photo),
      ...CITIES.map((c) => c.photo),
      ...Object.values(SERVICE_PHOTOS).flatMap((x) => [x.hero, x.banner]),
      TARGETING_PHOTOS.hero,
      TARGETING_PHOTOS.banner,
      INVESTMENT_PHOTOS.hero,
      INVESTMENT_PHOTOS.banner,
    ].map((p) => p.src);
    const dupes = used.filter((s, i) => used.indexOf(s) !== i);
    expect(dupes, "photos used more than once").toEqual([]);
    const unused = Object.values(PHOTOS).map((p) => p.src).filter((s) => !used.includes(s));
    expect(unused, "photos registered but not used").toEqual([]);
  });
});

describe("lead pop-up copy", () => {
  it("has page-specific copy for every service", async () => {
    const { servicePopup } = await import("./agency");
    for (const s of SERVICES) expect(servicePopup(s.slug)?.body, s.slug).toBeTruthy();
  });
});

describe("structured data", () => {
  it("builds page breadcrumbs in order with an @id the page points to", async () => {
    const { pageJsonLd } = await import("./seo");
    const ld = pageJsonLd({ path: "/contact", name: "Contact", description: "d", type: "ContactPage", crumbs: [{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }] });
    const [page, trail] = ld["@graph"] as unknown as [Record<string, unknown>, { "@id": string; itemListElement: { position: number; name: string }[] }];
    expect(page["@type"]).toBe("ContactPage");
    expect((page.breadcrumb as { "@id": string })["@id"]).toBe(trail["@id"]);
    expect(trail.itemListElement.map((i) => [i.position, i.name])).toEqual([[1, "Home"], [2, "Contact"]]);
  });

  it("gives the organisation a PNG logo and a sales contact point", async () => {
    const { siteJsonLd } = await import("./seo");
    const org = (siteJsonLd()["@graph"] as Record<string, unknown>[]).find((n) => n["@type"] === "Organization") as { logo: { url: string }; contactPoint: { contactType: string }[] };
    expect(org.logo.url.endsWith("/logo.png")).toBe(true);
    expect(org.contactPoint[0].contactType).toBe("sales");
  });
});
