import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import {
  ContactEmail,
  LegalPage,
  List,
  Section,
  Sub,
} from "@/components/LegalPage";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/gdpr", {
  title: "GDPR and data protection",
  description:
    "How thedigitalwit meets the GDPR and UK GDPR: what we process, our lawful bases, processors, transfers, retention and how to use your rights.",
});

const UPDATED = "2 December 2026";

const SECTIONS = [
  { id: "summary", label: "Our commitment" },
  { id: "controller", label: "Who is responsible" },
  { id: "data", label: "What we process and why" },
  { id: "processors", label: "Our processors" },
  { id: "transfers", label: "International transfers" },
  { id: "retention", label: "Retention" },
  { id: "rights", label: "Your GDPR rights" },
  { id: "exercise", label: "How to make a request" },
  { id: "cookies", label: "Cookies and consent" },
  { id: "clients", label: "For clients" },
  { id: "breaches", label: "Security and breaches" },
  { id: "complaints", label: "Complaints" },
];

const th =
  "border-b-2 border-ink px-3 py-2 text-left font-display font-semibold";
const td = "border-b border-line px-3 py-2 text-left align-top";

export default function GdprPage() {
  const rows: [string, string, string][] = [
    [
      "Enquiries (contact form and pop-up)",
      "Name, work email, phone, company, and optionally website, market, channels, budget, message and the page you came from",
      "Consent, and steps you ask for before a contract (Art. 6(1)(a) and (b))",
    ],
    [
      "Replying and working with you",
      "Your enquiry and our emails with you",
      "Steps before a contract, then performance of the contract (Art. 6(1)(b))",
    ],
    [
      "Accounts and saved items",
      "Email, sign-in ID, the scenarios and plans you save",
      "Performance of a contract (Art. 6(1)(b))",
    ],
    [
      "AI and lookup features",
      "Text you type into a feature, search terms",
      "Our legitimate interest in providing features you request (Art. 6(1)(f))",
    ],
    [
      "Security and abuse prevention",
      "IP address in request logs and short-lived rate limits",
      "Legitimate interests (Art. 6(1)(f))",
    ],
    [
      "Pre-filling your phone country code",
      "The country of your connection, read from our host's headers; not stored",
      "Legitimate interests (Art. 6(1)(f))",
    ],
    [
      "Legal obligations",
      "Records we must keep",
      "Legal obligation (Art. 6(1)(c))",
    ],
  ];

  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path: "/gdpr",
          name: "GDPR and data protection",
          description:
            "How thedigitalwit meets the GDPR and UK GDPR: what we process, our lawful bases, processors, transfers, retention and how to use your rights.",
          type: "WebPage",
          crumbs: [
            { name: "Home", path: "/" },
            { name: "GDPR", path: "/gdpr" },
          ],
        })}
      />
      <LegalPage
        eyebrow="Legal"
        title={
          <>
            GDPR, <span className="text-accent">in practice.</span>
          </>
        }
        intro="How we protect personal data under the EU General Data Protection Regulation and the UK GDPR, and how you can use your rights. Our full privacy policy covers visitors everywhere."
        updated={UPDATED}
        sections={SECTIONS}
      >
        <Section n={1} id="summary" title="Our commitment">
          <List>
            <li>
              We collect only what we need to answer enquiries, run accounts and
              keep the site safe.
            </li>
            <li>
              No advertising or analytics trackers on this site, and we never
              sell personal data.
            </li>
            <li>
              Every processor we use is bound by data protection terms, and
              transfers outside the EU and UK are safeguarded.
            </li>
            <li>
              You can see, correct, export or delete your data at any time, free
              of charge.
            </li>
          </List>
        </Section>

        <Section n={2} id="controller" title="Who is responsible">
          <p>
            thedigitalwit is the controller of the personal data described here.
            For anything about data protection, including your rights below,
            email <ContactEmail />.
          </p>
        </Section>

        <Section n={3} id="data" title="What we process and why">
          <p>
            Each purpose has its own lawful basis under Article 6 of the GDPR.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[40rem] border-collapse text-sm">
              <thead>
                <tr>
                  <th scope="col" className={th}>
                    Purpose
                  </th>
                  <th scope="col" className={th}>
                    Data
                  </th>
                  <th scope="col" className={th}>
                    Lawful basis
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([a, b, c]) => (
                  <tr key={a}>
                    <th
                      scope="row"
                      className={`${td} font-display font-semibold`}
                    >
                      {a}
                    </th>
                    <td className={td}>{b}</td>
                    <td className={td}>{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            We don&apos;t process special category data, and we make no
            decisions about you based solely on automated processing, including
            profiling.
          </p>
        </Section>

        <Section n={4} id="processors" title="Our processors">
          <p>
            These providers process personal data on our behalf, under contracts
            that meet Article 28 of the GDPR.
          </p>
          <List>
            <li>
              <strong>Vercel</strong>: website hosting and request logs.
            </li>
            <li>
              <strong>Supabase</strong>: sign-in, sign-in emails and the
              database for accounts, saved items and enquiries.
            </li>
            <li>
              <strong>Google (Google Workspace)</strong>: a copy of each enquiry
              in our team spreadsheet, and Google sign-in if you choose it.
            </li>
            <li>
              <strong>Microsoft</strong>: only if you choose to sign in with
              Microsoft.
            </li>
            <li>
              <strong>Anthropic</strong>: reads text typed into our AI features;
              it is not used to train models by default.
            </li>
          </List>
        </Section>

        <Section n={5} id="transfers" title="International transfers">
          <p>
            Some processors store or access data outside the EU and UK,
            including in the United States. Where that happens we rely on an
            adequacy decision (such as the EU–US Data Privacy Framework, where
            the provider is certified) or the European Commission&apos;s
            Standard Contractual Clauses with the UK International Data Transfer
            Addendum. You can ask us for a copy of the relevant safeguards.
          </p>
        </Section>

        <Section n={6} id="retention" title="Retention">
          <List>
            <li>
              <strong>Enquiries:</strong> up to 24 months after our last
              contact, unless we start working together, or sooner on request.
            </li>
            <li>
              <strong>Client records:</strong> for the length of the engagement
              and any period the law requires afterwards.
            </li>
            <li>
              <strong>Accounts and saved items:</strong> until you delete them
              or your account.
            </li>
            <li>
              <strong>Request logs:</strong> the short period set by our host,
              usually days to a few weeks.
            </li>
            <li>
              <strong>AI text and search terms:</strong> not stored by us.
            </li>
          </List>
        </Section>

        <Section n={7} id="rights" title="Your GDPR rights">
          <List>
            <li>
              <strong>Access</strong>: get a copy of the personal data we hold
              about you.
            </li>
            <li>
              <strong>Rectification</strong>: have inaccurate data corrected or
              completed.
            </li>
            <li>
              <strong>Erasure</strong>: have your data deleted (&ldquo;right to
              be forgotten&rdquo;).
            </li>
            <li>
              <strong>Restriction</strong>: ask us to limit how we use your
              data.
            </li>
            <li>
              <strong>Portability</strong>: receive your data in a common,
              machine-readable format.
            </li>
            <li>
              <strong>Objection</strong>: object to processing based on
              legitimate interests, and always to direct marketing.
            </li>
            <li>
              <strong>Withdraw consent</strong>: at any time, without affecting
              processing that happened before.
            </li>
          </List>
        </Section>

        <Section n={8} id="exercise" title="How to make a request">
          <p>
            Email <ContactEmail /> and tell us which right you want to use. We
            may ask you to confirm your identity. We reply within one month,
            which can be extended by two further months for complex requests;
            we&apos;ll tell you if that happens. Requests are free unless they
            are clearly unfounded or excessive.
          </p>
          <p>
            If you have an account you can also delete saved items yourself at{" "}
            <Link href="/saved" className="underline underline-offset-4">
              My saved items
            </Link>
            .
          </p>
        </Section>

        <Section n={9} id="cookies" title="Cookies and consent">
          <p>
            We use only storage that is strictly necessary or that you would
            expect, such as keeping you signed in or remembering that you sent
            an enquiry so we don&apos;t ask again. We set no advertising,
            analytics or cross-site tracking cookies, so no cookie consent is
            needed. Details are in our{" "}
            <Link
              href="/privacy#storage"
              className="underline underline-offset-4"
            >
              privacy policy
            </Link>
            .
          </p>
        </Section>

        <Section n={10} id="clients" title="For clients">
          <Sub title="Campaign data">
            <p>
              When we run campaigns for you, any of your customers&apos;
              personal data we handle (for example customer lists for audience
              matching, or lead and conversion data) is processed on your
              instructions as your processor. We put a data processing agreement
              in place before we receive it, use privacy-safe matching on the ad
              platforms, and delete or return the data when the work ends.
            </p>
          </Sub>
          <Sub title="Advertising in the EU and UK">
            <p>
              We plan campaigns around consent requirements in the EU and UK,
              use consent signals such as the IAB Transparency and Consent
              Framework where platforms support them, and favour contextual and
              first-party approaches that don&apos;t depend on third-party
              cookies.
            </p>
          </Sub>
        </Section>

        <Section n={11} id="breaches" title="Security and breaches">
          <p>
            Data is sent over HTTPS, database access is restricted so each
            account can read only its own items, enquiries can be read only by
            our team, and sign-in uses one-time codes or Google and Microsoft so
            we hold no passwords. If a breach is likely to put your rights at
            risk, we&apos;ll notify the relevant supervisory authority within 72
            hours of becoming aware of it, and tell you without undue delay
            where the risk is high.
          </p>
        </Section>

        <Section n={12} id="complaints" title="Complaints">
          <p>
            Please contact us first so we can try to put things right. You also
            have the right to complain to the data protection authority in the
            EU country where you live or work, or in the UK to the Information
            Commissioner&apos;s Office (ICO). See also our{" "}
            <Link href="/privacy" className="underline underline-offset-4">
              privacy policy
            </Link>
            ,{" "}
            <Link href="/terms" className="underline underline-offset-4">
              terms of use
            </Link>{" "}
            and{" "}
            <Link href="/disclaimer" className="underline underline-offset-4">
              disclaimer
            </Link>
            .
          </p>
        </Section>
      </LegalPage>
    </>
  );
}
