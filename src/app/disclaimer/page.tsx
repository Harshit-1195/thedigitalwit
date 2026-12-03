import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { ContactEmail, LegalPage, List, Section } from "@/components/LegalPage";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/disclaimer", {
  title: "Disclaimer",
  description:
    "Limits on the information, figures, calculators, logos and images on thedigitalwit: estimates are not guarantees and results vary by campaign.",
});

const UPDATED = "2 December 2026";

const SECTIONS = [
  { id: "general", label: "General information" },
  { id: "results", label: "Results and figures" },
  { id: "tools", label: "Calculators and tools" },
  { id: "ai", label: "AI-assisted features" },
  { id: "trademarks", label: "Logos and trademarks" },
  { id: "images", label: "Images" },
  { id: "links", label: "Third-party links and data" },
  { id: "liability", label: "Liability" },
  { id: "contact", label: "Contact" },
];

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path: "/disclaimer",
          name: "Disclaimer",
          description:
            "Limits on the information, figures, calculators, logos and images on thedigitalwit: estimates are not guarantees and results vary by campaign.",
          type: "WebPage",
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Disclaimer", path: "/disclaimer" },
          ],
        })}
      />
      <LegalPage
        eyebrow="Legal"
        title={
          <>
            The fine print, <span className="text-accent">upfront.</span>
          </>
        }
        intro="What the information, figures, tools and logos on this site can and can't be relied on for."
        updated={UPDATED}
        sections={SECTIONS}
      >
        <Section n={1} id="general" title="General information">
          <p>
            The content on thedigitalwit, including service pages, guides, FAQs
            and blog posts, is general information about advertising and media
            buying. It is not legal, financial, tax or other professional
            advice, and it doesn&apos;t create a client relationship.
            Advertising platforms, prices and rules change often, so check
            anything important before acting on it. Advice for your business is
            given only under a signed agreement with us.
          </p>
        </Section>

        <Section n={2} id="results" title="Results and figures">
          <List>
            <li>
              Figures such as media investment managed, average return on ad
              spend, number of brands and years of experience describe our track
              record across past campaigns. Averages hide wide variation between
              clients, markets and channels.
            </li>
            <li>
              Past performance does not guarantee future results. Outcomes
              depend on your product, pricing, budget, creative, market,
              competition, platform changes and many factors outside our
              control.
            </li>
            <li>
              Budget guides, benchmarks and examples on this site are
              illustrations, not quotes or promises. Targets for your campaigns
              are agreed in writing.
            </li>
          </List>
        </Section>

        <Section n={3} id="tools" title="Calculators and tools">
          <p>
            Our calculators, Media Mix Model, Media Plan Generator, GTM
            Generator, DoohSight, Contextual Signal and Creative Studio give
            estimates based on the inputs you provide and the public data
            available. They are planning aids, not guarantees of reach, cost or
            performance. Creative specs and platform rules are summarised and
            may lag behind changes the platforms make, so check them against
            each platform&apos;s own documentation before launch.
          </p>
        </Section>

        <Section n={4} id="ai" title="AI-assisted features">
          <p>
            Some features use AI to fill in forms or summarise information. AI
            output can be incomplete or wrong. Review every value before you
            rely on it.
          </p>
        </Section>

        <Section n={5} id="trademarks" title="Logos and trademarks">
          <p>
            Company names, logos and trademarks on this site belong to their
            owners. Client logos show brands we have worked with. Platform,
            publisher and media-owner logos show the platforms, networks and
            inventory we plan and buy on. Partner badges reflect our partner
            status with those platforms. None of these imply that the owner
            endorses thedigitalwit or any statement on this site, and buying
            access to inventory can depend on the media owner&apos;s approval
            and availability.
          </p>
        </Section>

        <Section n={6} id="images" title="Images">
          <p>
            Photographs on this site are licensed stock images used for
            illustration. The people and places shown are not our clients and
            don&apos;t endorse us, unless a caption says otherwise.
          </p>
        </Section>

        <Section n={7} id="links" title="Third-party links and data">
          <p>
            We link to and draw data from third-party websites and public
            sources. We don&apos;t control them and aren&apos;t responsible for
            their content, accuracy, availability or privacy practices.
          </p>
        </Section>

        <Section n={8} id="liability" title="Liability">
          <p>
            The site and its tools are provided &ldquo;as is&rdquo;. To the
            extent the law allows, we aren&apos;t liable for losses arising from
            reliance on the information or tools on this site. Our full terms,
            including limits of liability, are in the{" "}
            <Link href="/terms" className="underline underline-offset-4">
              terms of use
            </Link>
            . How we handle personal data is in our{" "}
            <Link href="/privacy" className="underline underline-offset-4">
              privacy policy
            </Link>{" "}
            and{" "}
            <Link href="/gdpr" className="underline underline-offset-4">
              GDPR page
            </Link>
            .
          </p>
        </Section>

        <Section n={9} id="contact" title="Contact">
          <p>
            If you think something on this site is inaccurate, or a logo or
            image should be removed, email <ContactEmail /> and we&apos;ll look
            at it promptly.
          </p>
        </Section>
      </LegalPage>
    </>
  );
}
