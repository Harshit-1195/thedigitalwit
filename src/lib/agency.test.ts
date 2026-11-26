import { describe, expect, it } from "vitest";
import { HOME_FAQS, SERVICES, TARGETING } from "./agency";
import { SIDES } from "./calculators/data";
import { validateLead, type LeadInput } from "./leads";
import { llmsFullTxt, llmsTxt } from "./llms";
import { agencyJsonLd, serviceJsonLd, targetingJsonLd } from "./seo";
import { ALL_PAGES } from "./site";

const ok: LeadInput = {
  name: "Sam Buyer",
  email: "Sam@Example.com ",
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
  });

  it("lists services, contact and the tools hub in the page index and llms.txt", () => {
    const hrefs = ALL_PAGES.map((p) => p.href);
    for (const h of ["/services", "/contact", "/tools", "/targeting", ...SERVICES.map((s) => `/services/${s.slug}`)]) {
      expect(hrefs).toContain(h);
      expect(llmsTxt()).toContain(`${h})`);
    }
  });
});

describe("search and answer-engine content", () => {
  const words = (t: string) => t.trim().split(/\s+/).length;
  // Each page's title gets " · thedigitalwit" (16 characters) added; Google shows roughly 60.
  const pages = [...SERVICES.map((s) => ({ id: s.slug, ...s })), { id: "targeting", ...TARGETING }];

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
  });

  it("gives AI assistants the full agency detail in llms-full.txt", () => {
    const full = llmsFullTxt();
    for (const s of SERVICES) expect(full).toContain(s.definition.a);
    for (const f of HOME_FAQS) expect(full).toContain(f.a);
    expect(full).toContain(TARGETING.definition.a);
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
