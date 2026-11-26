import { describe, expect, it } from "vitest";
import { SERVICES } from "./agency";
import { SIDES } from "./calculators/data";
import { validateLead, type LeadInput } from "./leads";
import { llmsTxt } from "./llms";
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
    for (const h of ["/services", "/contact", "/tools", ...SERVICES.map((s) => `/services/${s.slug}`)]) {
      expect(hrefs).toContain(h);
      expect(llmsTxt()).toContain(`${h})`);
    }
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
