import { BUDGETS, LEAD_REGIONS, SERVICES } from "./agency";
import { isValidEmail } from "./auth/helpers";

// Contact-form validation, shared by the form (instant feedback) and the server action (the real check).

export type LeadInput = {
  name: string;
  email: string;
  company: string;
  website: string;
  region: string;
  services: string[];
  budget: string;
  message: string;
  consent: boolean;
};

export type Lead = Omit<LeadInput, "consent">;
export type LeadErrors = Partial<Record<keyof LeadInput, string>>;

const SERVICE_SLUGS = new Set(SERVICES.map((s) => s.slug));

export function validateLead(input: LeadInput): { ok: true; lead: Lead } | { ok: false; errors: LeadErrors } {
  const t = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const lead: Lead = {
    name: t(input.name, 120),
    email: t(input.email, 254).toLowerCase(),
    company: t(input.company, 160),
    website: t(input.website, 300),
    region: (LEAD_REGIONS as readonly string[]).includes(input.region) ? input.region : "",
    services: Array.isArray(input.services) ? [...new Set(input.services.filter((s) => SERVICE_SLUGS.has(s)))] : [],
    budget: (BUDGETS as readonly string[]).includes(input.budget) ? input.budget : "",
    message: t(input.message, 5000),
  };

  const errors: LeadErrors = {};
  if (!lead.name) errors.name = "Tell us your name.";
  if (!isValidEmail(lead.email)) errors.email = "Enter a valid work email.";
  if (!lead.company) errors.company = "Which company is this for?";
  if (lead.message.length < 10) errors.message = "A sentence or two about your goals helps us reply usefully.";
  if (!input.consent) errors.consent = "Please agree so we can reply to you.";
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, lead };
}
