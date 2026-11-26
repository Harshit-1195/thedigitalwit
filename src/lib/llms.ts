import { postHref, type BlogSummary } from "./blog";
import { SERVICES, serviceHref } from "./agency";
import { calculatorHref, getCategory, oneLiner, SIDES, type Side } from "./calculators/data";
import type { Calculator } from "./calculators/types";
import { NAV_GROUPS, SITE, SITE_URL } from "./site";

// Builds /llms.txt (an index of the site for AI assistants, per llmstxt.org) and
// /llms-full.txt (the same plus every calculator's formula and explanation), straight from the site data.

const url = (path: string) => `${SITE_URL}${path}`;

const INTRO = `# ${SITE.name}

> ${SITE.tagline}

${SITE.name} is a media and advertising agency. It plans and buys programmatic, paid social, connected TV, e-commerce and retail media, digital out-of-home and earned media for B2B, B2C and D2C brands across the Americas, Europe, the GCC, Asia and the CIS, using AI, data and online audience behaviour to target likely buyers. Contact: ${SITE.contactEmail} or ${SITE_URL}/contact.

The site also offers free tools with no paywall and no login: KPI calculators for media buyers and publishers, plus planning, measurement and creative tools. Each calculator solves for any one of its values from the others and shows the formula and a worked example. Benchmarks and default values are illustrative starting points, not verified industry data.`;

function sideSection(side: Side, full: boolean) {
  const meta = SIDES[side];
  const lines = [`## ${meta.label} calculators`, "", `Hub: [${meta.label} calculators](${url(meta.hub)})`];
  for (const cat of meta.categories) {
    const calcs = meta.calculators.filter((c) => c.cat === cat.code);
    if (!calcs.length) continue;
    lines.push("", `### ${cat.label}`, "");
    for (const c of calcs) lines.push(full ? calculatorDetail(side, c) : `- [${c.name} calculator](${url(calculatorHref(side, c.id))}): ${oneLiner(c)}`);
  }
  return lines.join("\n");
}

function calculatorDetail(side: Side, c: Calculator) {
  const inputs = c.vars.map((v) => `${v.label} (${v.unit})`).join(", ");
  return [
    `#### ${c.name}`,
    "",
    `- Page: ${url(calculatorHref(side, c.id))}`,
    `- Vertical: ${getCategory(side, c.cat).label}`,
    `- Formula: ${c.formulaDisplay}`,
    `- Values: ${inputs}`,
    "",
    c.about,
    "",
  ].join("\n");
}

function servicesSection() {
  return ["## Agency services", "", `- [All services](${url("/services")})`, ...SERVICES.map((sv) => `- [${sv.name}](${url(serviceHref(sv.slug))}): ${sv.short}`), `- [Contact](${url("/contact")}): request a proposal.`].join("\n");
}

function toolsSection() {
  const hub = `## Free tools\n\n- [All free tools](${url("/tools")}): every calculator and tool on one page.`;
  return hub + "\n\n" + NAV_GROUPS.map((g) => [`## ${g.label}`, "", ...g.links.map((l) => `- [${l.label}](${url(l.href)}): ${l.blurb}`)].join("\n")).join("\n\n");
}

function blogSection(posts: BlogSummary[]) {
  posts = posts.filter((p) => !p.noindex);
  if (!posts.length) return "";
  return ["## Blog", "", ...posts.map((p) => `- [${p.title}](${url(postHref(p.slug))}): ${p.description}`)].join("\n");
}

const OPTIONAL = `## Optional

- [Privacy policy](${url("/privacy")}): what data the site collects and why.
- [Terms of use](${url("/terms")}): results are estimates, not professional advice.
- [Full calculator reference](${url("/llms-full.txt")}): every formula and explanation in one file.`;

export function llmsTxt(posts: BlogSummary[] = []) {
  return [INTRO, servicesSection(), toolsSection(), sideSection("buy", false), sideSection("sell", false), blogSection(posts), OPTIONAL].filter(Boolean).join("\n\n") + "\n";
}

export function llmsFullTxt() {
  return [INTRO, toolsSection(), sideSection("buy", true), sideSection("sell", true)].join("\n\n") + "\n";
}
