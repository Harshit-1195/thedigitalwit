// Agency content: services, approach, sectors and regions. Edit wording here; every agency page,
// the header, footer, sitemap, search and llms.txt read from these lists.
// Keep claims factual: no client names, logos or results until they can be shown with permission.

export type KpiLink = { label: string; href: string };

export type Service = {
  slug: string;
  name: string;
  /** One line for menus and cards. */
  short: string;
  /** Page H1. */
  headline: string;
  intro: string;
  buy: { title: string; points: string[] };
  target: { title: string; points: string[] };
  measure: { title: string; intro: string; kpis: KpiLink[] };
  /** A free tool on this site that fits the channel. */
  tool?: { label: string; href: string; blurb: string };
  faqs: { q: string; a: string }[];
};

const calc = (id: string) => `/buy-side/calculators/${id}`;

export const SERVICES: Service[] = [
  {
    slug: "programmatic",
    name: "Programmatic",
    short: "Display, video, native and audio bought in real time, on the supply that performs.",
    headline: "Programmatic media, bought on evidence.",
    intro:
      "We plan and run programmatic campaigns across display, video, native and audio, choosing supply on quality and outcome, not just price. Every impression is checked for viewability, brand safety and invalid traffic before it counts.",
    buy: {
      title: "What we buy",
      points: [
        "Open exchange, private marketplaces (PMPs) and programmatic guaranteed deals",
        "Curated deals that package premium, relevant inventory for a specific audience",
        "Display, native, online video, in-app and digital audio",
        "Supply path optimisation to cut fees between the buyer and the publisher",
      ],
    },
    target: {
      title: "How we target",
      points: [
        "Your first-party data, onboarded and matched in a privacy-safe way",
        "Contextual and semantic targeting that works without cookies",
        "Modelled and lookalike audiences built from people who already convert",
        "Account-based targeting for B2B: reach the buying committee at named companies",
        "Geo, device, time-of-day and frequency controls",
      ],
    },
    measure: {
      title: "How we measure",
      intro: "We report on what you paid for ads that could be seen, by real people, and what they did next.",
      kpis: [
        { label: "CPM", href: calc("cpm") },
        { label: "vCPM", href: calc("vcpm") },
        { label: "Viewability rate", href: calc("viewability-rate") },
        { label: "IVT rate", href: calc("ivt-rate") },
        { label: "CPA", href: calc("cpa") },
        { label: "ROAS", href: calc("roas") },
      ],
    },
    tool: { label: "Media Plan Generator", href: "/media-plan-generator", blurb: "Draft a channel plan with budgets and targets." },
    faqs: [
      {
        q: "Which DSPs do you use?",
        a: "We're platform-agnostic and choose the DSP that fits the market, the inventory and the audience data available. That can differ between, say, the US and the GCC.",
      },
      {
        q: "How do you keep ads brand-safe?",
        a: "Pre-bid brand safety and invalid-traffic filtering, inclusion lists for sensitive categories, and post-campaign verification. Viewability and IVT are reported alongside cost.",
      },
    ],
  },
  {
    slug: "social",
    name: "Paid social",
    short: "Meta, LinkedIn, TikTok, Snapchat, X and Pinterest, run as one performance plan.",
    headline: "Paid social that earns the scroll-stop.",
    intro:
      "We run paid social across the platforms your buyers actually use, with creative built for each feed and audiences built from data rather than guesswork. Spend moves to whatever is working, week by week.",
    buy: {
      title: "Where we run",
      points: [
        "Meta (Facebook and Instagram), TikTok, Snapchat, X and Pinterest",
        "LinkedIn for B2B: lead generation, thought leadership and account-based campaigns",
        "Regional platforms where they lead the market",
        "Creator and partnership ads that run through brand and creator handles",
      ],
    },
    target: {
      title: "How we target",
      points: [
        "Customer lists and conversion-based lookalikes",
        "Interest, behaviour and life-event signals from each platform",
        "Job title, seniority, industry and company targeting for B2B",
        "Server-side conversion tracking (Conversions API) so the algorithms optimise on real results",
        "Structured creative testing: hooks, formats and messages tested against each other",
      ],
    },
    measure: {
      title: "How we measure",
      intro: "Cost and attention at the top, leads and sales at the bottom, and the line between them.",
      kpis: [
        { label: "CPM", href: calc("cpm") },
        { label: "CTR", href: calc("ctr") },
        { label: "Thumb-stop rate", href: calc("thumb-stop-rate") },
        { label: "Engagement rate", href: calc("engagement-rate") },
        { label: "CPL", href: calc("cpl") },
        { label: "CPA", href: calc("cpa") },
      ],
    },
    tool: { label: "Creative Studio", href: "/creative-studio", blurb: "Preview creative in 50+ ad formats before it runs." },
    faqs: [
      {
        q: "Do you make the creative?",
        a: "We brief, adapt and test creative for each platform, and can work with your in-house or agency team on production.",
      },
      {
        q: "Can you run social for B2B?",
        a: "Yes. LinkedIn targeting by role, seniority and company, combined with retargeting on other platforms, is a core part of our B2B work.",
      },
    ],
  },
  {
    slug: "ctv",
    name: "Connected TV",
    short: "Streaming and smart-TV ads with TV impact and digital targeting.",
    headline: "Connected TV with the precision of digital.",
    intro:
      "Connected TV puts your ad on the biggest screen in the home, inside streaming apps and free ad-supported channels, and lets you choose the households that see it. We plan CTV to add reach that linear TV and social miss, then prove what it drove.",
    buy: {
      title: "What we buy",
      points: [
        "Streaming apps and broadcaster video-on-demand",
        "Free ad-supported streaming TV (FAST) channels",
        "Smart-TV and streaming-device home screens",
        "Programmatic and direct deals, with frequency managed across apps",
      ],
    },
    target: {
      title: "How we target",
      points: [
        "Household-level audiences from first-party and partner data",
        "Content, genre and daypart targeting",
        "Geo targeting down to region or city",
        "Retargeting the same households on mobile and desktop afterwards",
      ],
    },
    measure: {
      title: "How we measure",
      intro: "Completed views and new households reached, then site visits and conversions from the homes that saw the ad.",
      kpis: [
        { label: "CPCV", href: calc("cpcv") },
        { label: "Video completion rate", href: calc("vcr") },
        { label: "Household reach", href: calc("household-reach") },
        { label: "Cost per household", href: calc("cost-per-household") },
        { label: "CTV visit rate", href: calc("ctv-visit-rate") },
      ],
    },
    tool: { label: "Media Mix Model", href: "/media-mix-model", blurb: "Estimate what each channel, CTV included, really returns." },
    faqs: [
      {
        q: "Is CTV only for big budgets?",
        a: "No. Programmatic CTV can be bought with tight geo and audience targeting, so test budgets can be modest and scaled once results are clear.",
      },
      {
        q: "How do you know CTV worked?",
        a: "We match exposed households to later site visits and conversions, and compare them with similar households that weren't exposed where the setup allows.",
      },
    ],
  },
  {
    slug: "retail-media",
    name: "E-commerce & retail media",
    short: "Amazon, marketplaces and retailer networks, managed for profit, not just sales.",
    headline: "Retail media that sells at a profit.",
    intro:
      "Shoppers decide on marketplaces and retailer sites. We run search, display and video on Amazon, regional marketplaces and retailer media networks, and judge it on total sales and margin, not just attributed revenue.",
    buy: {
      title: "What we run",
      points: [
        "Sponsored products, sponsored brands and sponsored display",
        "Off-site retail media through retailer DSPs",
        "Regional marketplaces and retailer media networks",
        "Product page, keyword and catalogue improvements that make ads convert",
      ],
    },
    target: {
      title: "How we target",
      points: [
        "Keyword and product targeting, including competitor pages",
        "Shopper audiences based on what people searched, viewed and bought",
        "New-to-brand versus repeat-customer strategies",
        "Bids and budgets shaped by stock, margin and seasonality",
      ],
    },
    measure: {
      title: "How we measure",
      intro: "Ad efficiency and its effect on total sales, so growth doesn't hide rising costs.",
      kpis: [
        { label: "ROAS", href: calc("roas") },
        { label: "ACoS", href: calc("acos") },
        { label: "TACoS", href: calc("tacos") },
        { label: "AOV", href: calc("aov") },
        { label: "Add-to-cart rate", href: calc("add-to-cart-rate") },
      ],
    },
    faqs: [
      {
        q: "ACoS or TACoS: which matters?",
        a: "Both. ACoS shows how efficient the ads are; TACoS shows ad spend against all sales, so it reveals whether ads are growing the business or just buying sales you'd have made anyway.",
      },
      {
        q: "Do you work with D2C brands that also sell on marketplaces?",
        a: "Yes. We plan marketplace and own-site spend together so they support each other rather than compete for the same shopper.",
      },
    ],
  },
  {
    slug: "dooh",
    name: "Digital out-of-home",
    short: "Programmatic DOOH screens in malls, airports, roads and transit, triggered by data.",
    headline: "Out-of-home, made addressable.",
    intro:
      "Digital out-of-home reaches people in the real world, in malls, airports, transit and on the roadside, at moments that matter. Bought programmatically, it can switch on by time, weather, location or live events and be measured beyond impressions.",
    buy: {
      title: "What we buy",
      points: [
        "Roadside, mall, airport, transit and retail screens",
        "Programmatic DOOH (pDOOH) and direct bookings",
        "Dayparted and event-triggered plays: weather, traffic, sports and more",
        "DOOH paired with mobile to retarget people who passed the screens",
      ],
    },
    target: {
      title: "How we target",
      points: [
        "Screens chosen by audience profile from location data, not just venue type",
        "Time of day and day of week when your buyers are present",
        "Proximity to stores, events and points of interest",
        "Creative that changes with the context in real time",
      ],
    },
    measure: {
      title: "How we measure",
      intro: "Plays and audience delivered, then footfall, lift and return where data allows.",
      kpis: [
        { label: "Cost per play", href: calc("cost-per-play") },
        { label: "Total plays", href: calc("total-plays") },
        { label: "Audience multiplier", href: calc("audience-multiplier") },
        { label: "Share of voice", href: calc("share-of-voice") },
      ],
    },
    tool: { label: "DoohSight", href: "/doohsight", blurb: "Measure DOOH on attention, footfall, ROI and lift." },
    faqs: [
      {
        q: "Can DOOH be measured?",
        a: "Yes. Beyond plays and audience estimates, we use location data to measure footfall to stores and compare exposed and unexposed audiences where the data supports it.",
      },
      {
        q: "Which markets do you buy DOOH in?",
        a: "Across our regions, including the GCC, where premium DOOH in malls, airports and on major roads is a strong channel.",
      },
    ],
  },
  {
    slug: "earned-media",
    name: "Earned media",
    short: "Creators, PR and community that build trust, amplified by paid where it works.",
    headline: "Earned media that pays its way.",
    intro:
      "The most trusted messages come from other people. We plan creator partnerships, digital PR and community activity, use social listening to find what people already care about, and put paid media behind the earned content that resonates.",
    buy: {
      title: "What we do",
      points: [
        "Creator and influencer partnerships, chosen on audience fit, not follower count",
        "Digital PR and content seeding",
        "Social listening and trend tracking to find the stories worth telling",
        "Paid amplification of the best-performing earned content",
      ],
    },
    target: {
      title: "How we choose",
      points: [
        "Creator audiences checked for location, demographics and authenticity",
        "Topics and moments drawn from search, news and social conversation",
        "Clear disclosure of paid partnerships, following platform and local rules",
        "Content rights agreed up front so it can be reused in paid media",
      ],
    },
    measure: {
      title: "How we measure",
      intro: "Reach and engagement that come from real audiences, and the share of the conversation you own.",
      kpis: [
        { label: "Share of voice", href: calc("share-of-voice") },
        { label: "Engagement rate", href: calc("engagement-rate") },
        { label: "CPE", href: calc("cpe") },
      ],
    },
    tool: { label: "Contextual Signal", href: "/contextual-signal", blurb: "Track news, sentiment and search interest for any brand or topic." },
    faqs: [
      {
        q: "How do you avoid fake followers?",
        a: "We review creator audiences for location, growth patterns and engagement quality before any partnership, and track results per creator afterwards.",
      },
      {
        q: "Do creator posts need to be labelled as ads?",
        a: "Yes. Paid partnerships must be disclosed under platform policies and many countries' advertising rules. We build disclosure into every brief.",
      },
    ],
  },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}

export function serviceHref(slug: string) {
  return `/services/${slug}`;
}

/** How decisions get made: the agency's approach. */
export const APPROACH = [
  {
    title: "Read the audience",
    body: "First-party data, search and social signals and online behaviour show who is in the market and what they respond to.",
  },
  {
    title: "Model the outcome",
    body: "AI and statistical models estimate which channels, audiences and budgets will move results, before money is committed.",
  },
  {
    title: "Target precisely",
    body: "Audiences are activated across channels with frequency control, so the right buyers see the right message without waste.",
  },
  {
    title: "Optimise and prove",
    body: "Spend shifts to what works in-flight, and results are measured on business outcomes, with incrementality tests where possible.",
  },
];

export const SECTORS = [
  { name: "B2B", body: "Account-based programmes that reach the people on the buying committee, from first touch to qualified pipeline." },
  { name: "B2C", body: "Reach and frequency planned across screens, tied to sales, sign-ups or store visits." },
  { name: "D2C", body: "Performance media that grows customers profitably, with retention and lifetime value in the plan." },
  { name: "Curated industries", body: "Specialist and regulated categories where audiences are narrow and ad policies strict, so targeting and compliance need extra care." },
];

export const REGIONS = [
  { name: "Americas", body: "North and Latin America, with campaigns that respect each market's privacy rules and platform mix." },
  { name: "Europe", body: "Multi-market plans built for GDPR and consent requirements, localised by language and culture." },
  { name: "GCC", body: "Saudi Arabia, the UAE and neighbouring markets, in Arabic and English, across social, programmatic and premium DOOH." },
  { name: "Asia", body: "Fast-moving, mobile-first markets, each with its own leading platforms and formats." },
  { name: "CIS", body: "Markets with their own local platforms, languages and buying routes, planned with regional expertise." },
];

/** Budget ranges offered on the contact form (USD per month). */
export const BUDGETS = ["Under $10k", "$10k–$50k", "$50k–$150k", "$150k+", "Not sure yet"] as const;
export const LEAD_REGIONS = [...REGIONS.map((r) => r.name), "Other"] as const;
