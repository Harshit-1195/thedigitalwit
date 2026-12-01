// Agency content: services, approach, sectors and regions. Edit wording here; every agency page,
// the header, footer, sitemap, search and llms.txt read from these lists.
// Keep claims factual: client names, logos and results only when real and shown with permission (see PROOF below).

export type KpiLink = { label: string; href: string };

export type Service = {
  slug: string;
  name: string;
  /** One line for menus and cards. */
  short: string;
  /** Browser-tab and Google title: the phrase people search for. */
  seoTitle: string;
  /** Meta description (aim for 120–160 characters). */
  seoDescription: string;
  /** Page H1. */
  headline: string;
  /** Answer-first definition ("What is …?"), 40–70 words, for search snippets and AI answers. */
  definition: { q: string; a: string };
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
    seoTitle: "Programmatic advertising agency",
    seoDescription: "Programmatic media buying across display, video, native and audio: PMPs, curated deals, audience and geotargeting, with viewability and brand safety built in.",
    definition: {
      q: "What is programmatic advertising?",
      a: "Programmatic advertising is the automated buying of digital ad space through software, usually in real-time auctions. Advertisers set audiences, budgets and rules in a demand-side platform (DSP), which bids on individual impressions across websites, apps, video, audio and connected TV, so each ad is bought for a specific person, place and context.",
    },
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
        "Geotargeting from country down to postcode, and geofencing around stores, venues or competitor locations",
        "Device, time-of-day and frequency controls",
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
      {
        q: "What is a private marketplace (PMP) in programmatic?",
        a: "A private marketplace is an invitation-only auction where a publisher offers selected inventory to chosen buyers, usually at a floor price. It gives more control over where ads appear and access to premium placements that are not sold on the open exchange.",
      },
      {
        q: "What is curated programmatic?",
        a: "Curation packages inventory from many publishers into one deal, built around a specific audience, context or quality standard. Buyers get the scale of the open market with the control of a private deal, often with data applied on the supply side.",
      },
      {
        q: "Is programmatic advertising effective for B2B?",
        a: "Yes, when it is targeted by account and role. Account-based programmatic reaches people at named companies, and pairing it with LinkedIn and retargeting keeps the message in front of the whole buying committee.",
      },
    ],
  },
  {
    slug: "social",
    name: "Paid social",
    short: "Meta, LinkedIn, TikTok, Snapchat, X and Pinterest, run as one performance plan.",
    seoTitle: "Paid social media advertising agency",
    seoDescription: "Paid social on Meta, TikTok, LinkedIn, Snapchat, X and Pinterest, with audience and geotargeting, creative testing and conversion tracking built in.",
    definition: {
      q: "What is paid social advertising?",
      a: "Paid social is advertising placed in social media feeds, stories and videos on platforms such as Meta, TikTok, LinkedIn and Snapchat. It uses each platform's data on interests, behaviour, job roles and location, plus the advertiser's own customer data, to show ads to defined audiences and optimise toward clicks, leads or sales.",
    },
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
        "Geotargeting by country, city or a radius around a location, with creative localised by market",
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
      {
        q: "Which social media platform is best for advertising?",
        a: "It depends on the audience and the goal. LinkedIn suits B2B decision-makers, Meta offers the broadest reach and strongest conversion tools, TikTok and Snapchat reach younger audiences (Snapchat is especially strong in the GCC), and Pinterest catches people planning purchases.",
      },
      {
        q: "How long does it take for paid social ads to work?",
        a: "Platforms need a learning phase before delivery stabilises. On Meta that means about 50 optimisation events in a week for each ad set. Plan for a few weeks of testing before judging results, and longer for B2B sales cycles.",
      },
    ],
  },
  {
    slug: "growth-marketing",
    name: "Growth marketing",
    short: "Lead generation, demand gen and app installs on Google, Bing and social, bought on CPC and CPL.",
    seoTitle: "Growth marketing and lead generation agency",
    seoDescription:
      "Lead generation and demand gen on Google Ads, Microsoft Ads, LinkedIn, Meta and TikTok, bought on CPC and CPL, plus app install campaigns run to CPI and retention.",
    definition: {
      q: "What is growth marketing?",
      a: "Growth marketing is performance media run to measurable business outcomes such as qualified leads, sales and app installs. It combines search advertising on Google and Bing, demand generation on social and B2B platforms, and app install campaigns, bought on cost per click, cost per lead or cost per install, then optimised on what those leads and users go on to do.",
    },
    headline: "Leads, demand and installs you can count.",
    intro:
      "We run paid search, lead generation and app growth as one performance engine. Google and Bing capture people already searching, social and B2B platforms create new demand, and app campaigns drive installs that stick. Everything is bought on CPC, CPL or CPI and judged on pipeline, revenue and retention.",
    buy: {
      title: "What we run",
      points: [
        "Google Ads search, Performance Max, YouTube and Demand Gen campaigns",
        "Microsoft Advertising (Bing) search and audience ads",
        "Lead-gen campaigns on LinkedIn, Meta, TikTok and Reddit, with native lead forms and landing pages",
        "App install and re-engagement campaigns on Google App campaigns, Apple Search Ads, Meta and TikTok",
        "Bidding on CPC, CPL, CPA or CPI, matched to what your sales or product team values",
      ],
    },
    target: {
      title: "How we target",
      points: [
        "Keyword intent mapped from first search to purchase, with negative lists to cut waste",
        "Customer lists, CRM audiences and lookalikes built from your best leads, not all leads",
        "Account-based and job-title targeting for B2B demand generation",
        "Offline conversions and CRM stages fed back to the platforms so bidding learns lead quality",
        "Mobile measurement partners (AppsFlyer, Adjust) for privacy-safe app attribution",
      ],
    },
    measure: {
      title: "How we measure",
      intro: "Cost per lead is only the start. We track leads through to pipeline and sales, and installs through to retained, paying users.",
      kpis: [
        { label: "CPC", href: calc("cpc") },
        { label: "CPL", href: calc("cpl") },
        { label: "Conversion rate", href: calc("cvr") },
        { label: "CPA", href: calc("cpa") },
        { label: "CPI", href: calc("cpi") },
        { label: "Day-7 retention", href: calc("d7-retention") },
        { label: "ROAS", href: calc("roas") },
      ],
    },
    tool: { label: "GTM Generator", href: "/gtm-generator", blurb: "Build a go-to-market plan with channel mix and a 26-week roadmap." },
    faqs: [
      {
        q: "What is the difference between lead generation and demand generation?",
        a: "Lead generation captures people who are ready to act now, usually through search and lead forms. Demand generation builds interest among people who are not searching yet, so there are more buyers later. We plan both, because lead gen alone runs out of people to capture.",
      },
      {
        q: "Should we advertise on Bing as well as Google?",
        a: "Usually, yes. Microsoft Advertising reaches searchers on Bing, Edge and partner sites, often with lower CPCs and an older, higher-income and B2B-heavy audience. Campaigns can be imported from Google and tuned separately.",
      },
      {
        q: "What is a good cost per lead?",
        a: "It depends on what a lead is worth to you. Work back from your close rate and customer value: if one in ten leads becomes a $5,000 customer, a lead is worth up to $500 before profit. We set CPL targets from those numbers, not industry averages.",
      },
      {
        q: "How do you make sure leads are good quality?",
        a: "We qualify on the form, exclude low-intent searches and placements, and send CRM outcomes such as qualified, opportunity and won back to the ad platforms, so bidding optimises toward leads that turn into sales.",
      },
      {
        q: "Do you run app install campaigns?",
        a: "Yes. We run Google App campaigns, Apple Search Ads, Meta and TikTok app install and re-engagement campaigns, measured through an MMP such as AppsFlyer or Adjust, and judged on cost per install, retention and in-app revenue.",
      },
      {
        q: "Should we pay per click, per lead or per install?",
        a: "Most platforms charge per click or impression, while bidding can target a cost per lead, action or install. We choose the bid strategy that matches the goal and the data available, and move to value-based bidding as conversions build up.",
      },
    ],
  },
  {
    slug: "ctv",
    name: "Connected TV",
    short: "Streaming and smart-TV ads with TV impact and digital targeting.",
    seoTitle: "Connected TV (CTV) advertising agency",
    seoDescription: "Connected TV and OTT advertising on streaming apps and FAST channels, targeted by household, location and content, measured on reach, visits and sales.",
    definition: {
      q: "What is connected TV (CTV) advertising?",
      a: "Connected TV (CTV) advertising shows video ads on internet-connected televisions, inside streaming apps, smart-TV platforms and free ad-supported channels. Unlike traditional TV, it can be bought programmatically, targeted by household audience, location and content, and measured against site visits and conversions.",
    },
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
      {
        q: "What is the difference between CTV and OTT?",
        a: "OTT (over-the-top) is video streamed over the internet instead of cable or satellite, on any device. CTV refers to that content watched on a television screen, through a smart TV, streaming stick or games console.",
      },
      {
        q: "Can people click on CTV ads?",
        a: "Usually not, because TVs have no mouse or touch screen. CTV is measured through household-level site visits and conversions, and some formats add QR codes or interactive overlays so viewers can respond from their phone.",
      },
    ],
  },
  {
    slug: "audio",
    name: "Digital audio",
    short: "Streaming music, podcasts and online radio: reach people when screens can't.",
    seoTitle: "Audio and podcast advertising agency",
    seoDescription: "Digital audio advertising on music streaming, podcasts and online radio, targeted by listener, location and moment, measured on completed listens and response.",
    definition: {
      q: "What is digital audio advertising?",
      a: "Digital audio advertising places ads in music streaming, podcasts and online radio. Ads can be bought directly or programmatically and targeted by listener audience, location, device, time of day and content genre, often with a companion banner shown on screen while the ad plays.",
    },
    headline: "Audio ads for the moments screens miss.",
    intro:
      "People listen while driving, training and working, when they aren't looking at a screen. We buy streaming audio, podcast and digital radio inventory, programmatically and direct, targeted by audience, location and moment, and measured beyond impressions.",
    buy: {
      title: "What we buy",
      points: [
        "Ad-supported music streaming services",
        "Podcast ads: host-read sponsorships and dynamically inserted spots",
        "Online and digital radio streams",
        "Companion display banners that run alongside the audio ad",
      ],
    },
    target: {
      title: "How we target",
      points: [
        "Listener demographics, interests and genres or moods",
        "Geotargeting by country, city or a radius around stores and venues",
        "Dayparts that match listening moments: commute, workout, workday",
        "Device targeting across mobile, desktop, smart speakers and connected cars where available",
        "Sequencing audio with display and social retargeting",
      ],
    },
    measure: {
      title: "How we measure",
      intro: "Completed listens and unique reach first, then the response they drive.",
      kpis: [
        { label: "Listen-through rate", href: calc("listen-through-rate") },
        { label: "Cost per completed listen", href: calc("cpcl") },
        { label: "Audio reach", href: calc("audio-reach") },
        { label: "Companion CTR", href: calc("companion-ctr") },
        { label: "CPM", href: calc("cpm") },
      ],
    },
    faqs: [
      {
        q: "Can podcast and streaming audio ads be geotargeted?",
        a: "Yes. Dynamically inserted podcast ads and streaming audio can be targeted by country, city or radius, so the same episode can carry different ads in different places.",
      },
      {
        q: "How is audio advertising measured?",
        a: "Listen-through rate and cost per completed listen show delivery. Companion clicks, brand lift studies and site-visit attribution show what the ads changed.",
      },
      {
        q: "Do audio ads work for performance goals as well as awareness?",
        a: "Yes. Audio builds reach and recall, and with companion banners, promo codes, geotargeting and site-visit attribution it can be measured against visits, sign-ups and sales, not just listens.",
      },
      {
        q: "How long should an audio ad be?",
        a: "Most digital audio ads run 15 or 30 seconds. Podcast host-read ads are often longer. Shorter spots suit frequent, targeted messages; longer ones suit explanation and storytelling.",
      },
    ],
  },
  {
    slug: "retail-media",
    name: "E-commerce & retail media",
    short: "Amazon, marketplaces and retailer networks, managed for profit, not just sales.",
    seoTitle: "Retail media and Amazon advertising agency",
    seoDescription: "Amazon, marketplace and retailer media network advertising managed for profit: sponsored products, brands and display, off-site retail media, ACoS and TACoS.",
    definition: {
      q: "What is retail media?",
      a: "Retail media is advertising sold by retailers and marketplaces, such as Amazon, on their own sites and apps and increasingly across the wider web. Brands use it to appear in search results and on product pages at the moment of purchase, targeted with the retailer's own shopper data.",
    },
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
        "Geotargeting by marketplace country and delivery region",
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
      {
        q: "What is off-site retail media?",
        a: "Off-site retail media uses a retailer's shopper data to target ads outside its own store, across the open web, video, social and connected TV, and then measures the effect on sales back in that retailer.",
      },
      {
        q: "Can you run Amazon ads in the GCC?",
        a: "Yes. Amazon runs advertising on its UAE and Saudi Arabia marketplaces, and regional marketplaces and retailers also sell ad placements. We plan them together so brands appear wherever GCC shoppers search.",
      },
    ],
  },
  {
    slug: "dooh",
    name: "Digital out-of-home",
    short: "Programmatic DOOH screens in malls, airports, roads and transit, triggered by data.",
    seoTitle: "Digital out-of-home (DOOH) advertising agency",
    seoDescription: "Programmatic DOOH on mall, airport, roadside and transit screens, targeted by location, time and audience data, with event triggers and footfall measurement.",
    definition: {
      q: "What is digital out-of-home (DOOH) advertising?",
      a: "Digital out-of-home (DOOH) advertising runs on digital screens in public places such as malls, airports, roadsides and transit. Programmatic DOOH buys those screens automatically, so ads can be scheduled by time, location, audience data or live triggers like weather, and measured with location data.",
    },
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
      {
        q: "What is the difference between DOOH and programmatic DOOH?",
        a: "DOOH is any digital screen in a public place. Programmatic DOOH is the way of buying it: automatically, through a DSP, with targeting by time, location, audience data and live triggers, instead of fixed manual bookings.",
      },
      {
        q: "How quickly can a DOOH campaign go live?",
        a: "Programmatic DOOH can usually launch faster than traditional out-of-home bookings, since screens are bought through a platform. The main dependency is creative approval by screen owners, which varies by market.",
      },
    ],
  },
  {
    slug: "earned-media",
    name: "Earned media",
    short: "Creators, PR and community that build trust, amplified by paid where it works.",
    seoTitle: "Earned media and influencer marketing agency",
    seoDescription: "Earned media that pays its way: creator and influencer partnerships, digital PR and social listening, with paid amplification of the content that resonates.",
    definition: {
      q: "What is earned media?",
      a: "Earned media is exposure a brand gains without paying for the placement itself: press coverage, creator and customer posts, reviews, shares and word of mouth. Agencies plan for it with creator partnerships, digital PR and social listening, then often amplify the best of it with paid media.",
    },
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
      {
        q: "What is the difference between paid, owned and earned media?",
        a: "Paid media is advertising you buy. Owned media is the channels you control, like your website, app and social accounts. Earned media is exposure others give you: coverage, creator posts, reviews and shares. The strongest plans make all three work together.",
      },
      {
        q: "Are micro-influencers better than big influencers?",
        a: "Not always, but they often deliver higher engagement and more trusted recommendations for a lower cost. Large creators bring reach. We choose on audience fit and results, and usually mix sizes.",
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

/* ---------------- Precision targeting (/targeting) ---------------- */

export const TARGETING = {
  path: "/targeting",
  name: "Precision targeting & geotargeting",
  seoTitle: "Geotargeting and precision ad targeting",
  seoDescription:
    "Geotargeting, geofencing, audience, intent, contextual and account-based targeting across programmatic, social, CTV, audio and DOOH, privacy-safe and measured.",
  headline: "Precise targeting, down to the postcode.",
  intro:
    "Reaching the right buyer starts with knowing who and where they are. We combine location, audience, behaviour and context signals so every impression lands with someone likely to act, in the place they can act, and nothing is wasted on people you can't serve.",
  definition: {
    q: "What is geotargeting in digital advertising?",
    a: "Geotargeting shows ads only to people in a chosen location, such as a country, region, city, postcode or a radius around a point, using signals like IP address, consented GPS data or account settings. It cuts wasted spend and lets bids, budgets and messages differ by place.",
  },
  capabilities: [
    { name: "Geotargeting", body: "Reach people by country, region, city, postcode or a radius around a point, and exclude places you don't serve. Bids and creative can change by location." },
    { name: "Geofencing & hyperlocal", body: "Draw a virtual boundary around stores, events, airports or competitor locations and reach devices seen inside it, during a visit or afterwards." },
    { name: "Audience & first-party data", body: "Your CRM and site data, matched in a privacy-safe way and expanded with lookalike and modelled audiences." },
    { name: "Behaviour & intent", body: "Signals from what people search, read, watch and buy show who is in the market now, not just who fits a profile." },
    { name: "Contextual targeting", body: "Ads placed next to relevant content using page, video and audio analysis. Works without cookies or personal data." },
    { name: "Account-based (B2B)", body: "Target named companies and the job roles on their buying committee across programmatic, LinkedIn and more." },
    { name: "Language & culture", body: "Campaigns in the audience's own language, such as Arabic in the GCC or Russian across the CIS, with creative adapted to local culture." },
    { name: "Device, time & weather", body: "Choose device, operating system and connection type, schedule by daypart, and trigger ads on weather or live events." },
    { name: "Retargeting & sequencing", body: "Follow up with people who visited, viewed or engaged, in a planned sequence across channels, with frequency caps." },
  ],
  /** Location options by channel. "Where available" because precision depends on market and platform. */
  geoByChannel: [
    { channel: "Programmatic", options: "Country, region, city, postcode, radius, geofence" },
    { channel: "Paid social", options: "Country, region, city, radius around a point" },
    { channel: "Connected TV", options: "Country, region, city; postcode where available" },
    { channel: "Digital audio", options: "Country, city, radius" },
    { channel: "Retail media", options: "Marketplace country, delivery region" },
    { channel: "Digital out-of-home", options: "Individual screens by exact location" },
  ],
  faqs: [
    {
      q: "What is the difference between geotargeting and geofencing?",
      a: "Geotargeting covers areas such as countries, regions, cities or postcodes. Geofencing draws a tight virtual boundary around a specific place, like a store, venue or event, and reaches devices inside it, often with follow-up ads after the visit.",
    },
    {
      q: "How accurate is location targeting?",
      a: "It depends on the signal. GPS from apps with location permission is accurate to metres; IP-based location is reliable at country level and usually at city level. We choose the signal and radius to suit the goal and don't promise precision the data can't support.",
    },
    {
      q: "Is precise targeting privacy-compliant?",
      a: "It can and must be. We use consented data, aggregated audiences and platform tools that support GDPR, the GCC's data protection laws and other local rules, and we don't target sensitive locations or sensitive personal categories.",
    },
    {
      q: "Can targeting work without third-party cookies?",
      a: "Yes. Contextual targeting, first-party data, platform audiences, location signals and clean-room matching all work without third-party cookies, and they are the core of how we target today.",
    },
    {
      q: "What is contextual targeting?",
      a: "Contextual targeting places ads next to content that matches the message, using analysis of the page, video or audio itself rather than data about the person. It respects privacy, works without cookies and reaches people when the topic is on their mind.",
    },
    {
      q: "What is account-based targeting?",
      a: "Account-based targeting, used in B2B, aims ads at a list of named companies and the job roles that influence the purchase inside them, across programmatic, LinkedIn and other channels, so spend goes only to real prospects.",
    },
    {
      q: "Can you exclude locations from a campaign?",
      a: "Yes. Areas you don't serve, competitor-heavy zones or sensitive places can be excluded, and budgets can be capped or raised by location so spend follows the places that convert.",
    },
  ],
};

/* ---------------- Homepage questions (answer engines and AI assistants read these) ---------------- */

export const HOME_FAQS = [
  {
    q: "What does thedigitalwit do?",
    a: "thedigitalwit is a media and advertising agency. We plan and buy digital media across programmatic, paid social, growth marketing (Google and Bing search, lead generation and app installs), connected TV, digital audio, e-commerce and retail media, digital out-of-home and earned media, using AI, data and online audience behaviour to reach the people most likely to buy.",
  },
  {
    q: "Which regions does thedigitalwit work in?",
    a: "We run campaigns for international and regional brands across the Americas, Europe, the GCC (including Saudi Arabia and the UAE), Asia and the CIS, localised by language, platform mix and privacy rules.",
  },
  {
    q: "What kinds of businesses do you work with?",
    a: "B2B, B2C and D2C brands, and curated industries: specialist and regulated categories where audiences are narrow and ad policies strict.",
  },
  {
    q: "How do you make ad targeting precise?",
    a: "We combine geotargeting and geofencing, first-party and lookalike audiences, behaviour and intent signals, contextual targeting, and account-based targeting for B2B, then shift budget in-flight toward the audiences and places that convert.",
  },
  {
    q: "How do you measure campaign results?",
    a: "On business outcomes such as leads, sales, store visits and return on ad spend, with viewability, invalid traffic and incrementality checked along the way. Our free KPI calculators show exactly how each metric is worked out.",
  },
  {
    q: "How much media budget does thedigitalwit manage?",
    a: "thedigitalwit manages more than $250 million of media investment a year for 100+ brands, with an average return on ad spend of 6x and over 20 years of media buying experience across the Americas, Europe, the GCC, Asia and the CIS.",
  },
  {
    q: "What is a media buying agency?",
    a: "A media buying agency plans where a brand's advertising should run and buys that space: on websites and apps, social platforms, streaming TV, audio, retail sites and digital screens. It negotiates price and quality, targets the right audiences and optimises spend toward results.",
  },
  {
    q: "What is the difference between media planning and media buying?",
    a: "Media planning decides the strategy: which audiences, channels, budgets and timing will reach the goal. Media buying puts it into action by purchasing the ad space, targeting, optimising and reporting. We do both, so the plan and the buying stay connected.",
  },
  {
    q: "How does AI improve media buying?",
    a: "AI models spot which audiences, placements, times and creatives are likely to convert, adjust bids in real time, and forecast results before budget is committed. People still set the strategy, check brand safety and judge whether results are real.",
  },
  {
    q: "Do you run campaigns in Saudi Arabia, the UAE and the wider GCC?",
    a: "Yes. The GCC is one of our core regions. We run campaigns in Arabic and English across social, programmatic, connected TV, retail media and premium DOOH, within each country's data protection rules.",
  },
  {
    q: "Can you run one campaign across several countries?",
    a: "Yes. We plan multi-country campaigns centrally, then localise language, creative, platforms and targeting for each market, and report on a single set of numbers so markets can be compared fairly.",
  },
  {
    q: "What budget do I need to work with you?",
    a: "It depends on your markets, channels and goals. Share your monthly budget range on the contact form and we'll recommend a plan that fits, including where a smaller test makes sense before scaling.",
  },
  {
    q: "How do I start working with thedigitalwit?",
    a: "Send an enquiry on the contact page with your market, audience and goals, or email hello@thedigitalwit.com. We reply within two working days with next steps.",
  },
];

/* ---------------- Proof: client brands and track record ---------------- */
// Only real clients you have permission to name, and only real, checkable numbers.
// Both lists render on the homepage as soon as they have entries; while empty, nothing shows.
//   Logo: save the file in public/clients/ (SVG best, or a transparent PNG) and set logo: "/clients/name.svg".
//   Without a logo the brand name is shown as text.

export type ClientBrand = { name: string; logo?: string };
export const CLIENT_BRANDS: ClientBrand[] = [
  { name: "Binance", logo: "/clients/binance.svg" },
  { name: "Pernod Ricard", logo: "/clients/pernod-ricard.svg" },
  { name: "Klarna", logo: "/clients/klarna.svg" },
  { name: "Arla Foods", logo: "/clients/arla.svg" },
  { name: "Interactive Brokers", logo: "/clients/interactive-brokers.svg" },
  { name: "Incredible India", logo: "/clients/incredible-india.svg" },
  { name: "Revolut", logo: "/clients/revolut.svg" },
  { name: "LexisNexis", logo: "/clients/lexisnexis.svg" },
  { name: "Fortinet", logo: "/clients/fortinet.svg" },
  { name: "DWF Labs", logo: "/clients/dwf-labs.svg" },
  { name: "Café Coffee Day", logo: "/clients/cafe-coffee-day.png" },
  { name: "GMG", logo: "/clients/gmg.svg" },
  { name: "Sobha Realty", logo: "/clients/sobha.svg" },
  { name: "Samana Developers", logo: "/clients/samana.png" },
];

export type ProofMetric = { value: string; label: string; detail?: string };
/** Headline figures confirmed by the agency (2026-11). Shown big on the homepage. */
export const TRACK_RECORD: ProofMetric[] = [
  { value: "$250M+", label: "media investment managed every year", detail: "Across programmatic, social, CTV, audio, retail media and DOOH." },
  { value: "6x", label: "average return on ad spend", detail: "$6 in revenue for every $1 of media we buy." },
  { value: "100+", label: "brands served", detail: "B2B, B2C, D2C and curated industries, from challengers to international names." },
  { value: "20+", label: "years buying media", detail: "From display and search to CTV, retail media and AI-led buying." },
];

/** Ad platforms we plan and buy on, grouped the way a media plan is. Logos in public/platforms/. */
export type PlatformLogo = { name: string; logo: string; caption?: string; darken?: boolean };
export const PLATFORMS: { group: string; items: PlatformLogo[] }[] = [
  {
    group: "Programmatic & DSPs",
    items: [
      { name: "Google Display & Video 360", logo: "/platforms/dv360.png", caption: "Display & Video 360" },
      { name: "The Trade Desk", logo: "/platforms/the-trade-desk.svg" },
      { name: "Amazon DSP", logo: "/platforms/amazon-ads.png", darken: true },
      { name: "Magnite", logo: "/platforms/magnite.svg" },
      { name: "PubMatic", logo: "/platforms/pubmatic.svg" },
    ],
  },
  {
    group: "Social & video",
    items: [
      { name: "Meta", logo: "/platforms/meta.svg" },
      { name: "TikTok", logo: "/platforms/tiktok.svg" },
      { name: "LinkedIn", logo: "/platforms/linkedin.svg" },
      { name: "Snapchat", logo: "/platforms/snap.svg" },
      { name: "YouTube", logo: "/platforms/youtube.svg" },
    ],
  },
  {
    group: "Search, apps, retail & audio",
    items: [
      { name: "Google Ads", logo: "/platforms/google-ads.svg" },
      { name: "Microsoft Advertising", logo: "/platforms/microsoft-advertising.png", caption: "Microsoft Advertising" },
      { name: "Apple Ads", logo: "/platforms/apple.svg", caption: "Apple Ads" },
      { name: "Criteo", logo: "/platforms/criteo.svg" },
      { name: "Spotify", logo: "/platforms/spotify.svg" },
    ],
  },
  {
    group: "DOOH, data, measurement & verification",
    items: [
      { name: "Vistar Media", logo: "/platforms/vistar-media.svg" },
      { name: "adsquare", logo: "/platforms/adsquare.svg" },
      { name: "LiveRamp", logo: "/platforms/liveramp.svg" },
      { name: "AppsFlyer", logo: "/platforms/appsflyer.svg" },
      { name: "DoubleVerify", logo: "/platforms/doubleverify.svg" },
      { name: "Integral Ad Science", logo: "/platforms/ias.svg" },
    ],
  },
];

/** Premium media owners we buy, per channel. Keyed by service slug so each service page can show its own. */
export type MediaOwner = { name: string; logo: string; darken?: boolean };
const m = (name: string, file: string, darken?: boolean): MediaOwner => ({ name, logo: `/media/${file}`, darken });
export const MEDIA_OWNERS: { slug: string; label: string; blurb: string; items: MediaOwner[] }[] = [
  {
    slug: "ctv",
    label: "CTV & streaming",
    blurb: "Premium streaming and broadcaster video across the US, UK, Europe, the GCC and India.",
    items: [
      m("Netflix", "netflix.svg"),
      m("Disney+", "disney-plus.svg"),
      m("Hulu", "hulu.svg"),
      m("Prime Video", "prime-video.svg"),
      m("HBO Max", "hbo-max.svg"),
      m("Paramount+", "paramount-plus.svg"),
      m("Peacock", "peacock.svg"),
      m("Roku", "roku.svg"),
      m("OSN+", "osn-plus.svg"),
      m("Shahid", "shahid.svg"),
      m("JioHotstar", "jiohotstar.png"),
      m("ZEE5", "zee5.svg"),
      m("ITVX", "itvx.svg", true),
      m("Channel 4", "channel-4.svg", true),
      m("Sky", "sky.svg"),
      m("RTL", "rtl.svg"),
      m("TF1", "tf1.svg"),
      m("Joyn", "joyn.svg"),
    ],
  },
  {
    slug: "dooh",
    label: "Digital out-of-home",
    blurb: "Landmark screens, roadside, transit and retail networks from the biggest media owners.",
    items: [
      m("JCDecaux", "jcdecaux.svg"),
      m("Clear Channel Outdoor", "clear-channel.svg"),
      m("Global", "global.png"),
      m("Ocean Outdoor", "ocean-outdoor.svg"),
      m("Outfront", "outfront.svg"),
      m("Lamar", "lamar.png"),
      m("Capitol Outdoor", "capitol-outdoor.png"),
      m("Ströer", "stroer.svg"),
      m("BackLite Media", "backlite-media.svg", true),
    ],
  },
  {
    slug: "audio",
    label: "Digital audio",
    blurb: "Music streaming, podcasts and digital radio, including Arabic-first audio in the GCC.",
    items: [
      { name: "Spotify", logo: "/platforms/spotify.svg" },
      m("iHeartMedia", "iheart.svg"),
      m("SiriusXM", "siriusxm.svg"),
      m("Pandora", "pandora.svg"),
      m("Anghami", "anghami.png"),
      m("Deezer", "deezer.svg"),
      m("SoundCloud", "soundcloud.svg"),
    ],
  },
  {
    slug: "retail-media",
    label: "Retail media",
    blurb: "Retailer networks with closed-loop sales data, from the US and Europe to the GCC, LatAm and India.",
    items: [
      { name: "Amazon Ads", logo: "/platforms/amazon-ads.png", darken: true },
      m("Walmart Connect", "walmart-connect.svg", true),
      m("Roundel (Target)", "roundel.svg"),
      m("Instacart", "instacart.svg"),
      m("Tesco", "tesco.svg"),
      m("Carrefour", "carrefour.svg"),
      m("noon", "noon.svg"),
      m("Mercado Libre", "mercado-libre.svg"),
      m("Flipkart", "flipkart.png"),
    ],
  },
  {
    slug: "earned-media",
    label: "News & publishers",
    blurb: "Global business and tech newsrooms, plus the GCC's leading English-language titles.",
    items: [
      m("Forbes", "forbes.svg"),
      m("Bloomberg", "bloomberg.svg"),
      m("Reuters", "reuters.svg"),
      m("CNN", "cnn.svg"),
      m("CNBC", "cnbc.svg"),
      m("Financial Times", "ft.svg"),
      m("The Guardian", "guardian.svg"),
      m("Business Insider", "business-insider.svg"),
      m("TechCrunch", "techcrunch.svg"),
      m("Gulf News", "gulf-news.svg"),
      m("Khaleej Times", "khaleej-times.svg"),
      m("Arab News", "arab-news.png"),
      m("The National", "the-national.webp"),
    ],
  },
];

/** Extra platform logos used only on service pages. */
const EXTRA_PLATFORMS: PlatformLogo[] = [
  { name: "Instagram", logo: "/platforms/instagram.svg" },
  { name: "Pinterest", logo: "/platforms/pinterest.svg" },
  { name: "Reddit", logo: "/platforms/reddit.svg" },
  { name: "X", logo: "/platforms/x.svg" },
  { name: "Taboola", logo: "/platforms/taboola.svg" },
  { name: "Outbrain", logo: "/platforms/outbrain.svg" },
];

/** Which buying platforms each service page shows, by name (from PLATFORMS or EXTRA_PLATFORMS). */
export const SERVICE_PLATFORMS: Record<string, string[]> = {
  programmatic: ["Google Display & Video 360", "The Trade Desk", "Amazon DSP", "Magnite", "PubMatic", "Taboola", "Outbrain", "LiveRamp", "DoubleVerify", "Integral Ad Science"],
  social: ["Meta", "Instagram", "TikTok", "LinkedIn", "Snapchat", "YouTube", "Pinterest", "Reddit", "X"],
  ctv: ["The Trade Desk", "Google Display & Video 360", "Amazon DSP", "Magnite", "LiveRamp", "DoubleVerify", "Integral Ad Science"],
  audio: ["Spotify", "The Trade Desk", "Google Display & Video 360", "Amazon DSP", "Magnite", "PubMatic"],
  "retail-media": ["Amazon DSP", "Criteo", "Google Ads", "LiveRamp", "The Trade Desk"],
  dooh: ["Vistar Media", "adsquare", "The Trade Desk", "Google Display & Video 360", "LiveRamp", "Magnite"],
  "growth-marketing": ["Google Ads", "Microsoft Advertising", "Meta", "LinkedIn", "TikTok", "Reddit", "Apple Ads", "AppsFlyer", "YouTube"],
  "earned-media": ["Taboola", "Outbrain", "Instagram", "TikTok", "YouTube", "LinkedIn", "X", "Reddit", "Meta"],
};

export function platformsFor(slug: string): PlatformLogo[] {
  const all = [...PLATFORMS.flatMap((g) => g.items), ...EXTRA_PLATFORMS];
  return (SERVICE_PLATFORMS[slug] ?? []).map((n) => all.find((p) => p.name === n)).filter((p): p is PlatformLogo => !!p);
}

export function mediaOwnersFor(slug: string) {
  return MEDIA_OWNERS.find((g) => g.slug === slug);
}

/** Platform partnerships and the industry standards we follow, shown in the footer and on the homepage. */
export type Credential = { name: string; logo: string; label: string; darken?: boolean };
export const CREDENTIALS: Credential[] = [
  { name: "IAB", logo: "/platforms/iab.svg", label: "Follows IAB standards" },
  { name: "Google Ads", logo: "/platforms/google-ads.svg", label: "Google Partner" },
  { name: "Meta", logo: "/platforms/meta.svg", label: "Meta Business Partner" },
  { name: "Amazon Ads", logo: "/platforms/amazon-ads.png", label: "Amazon Ads Partner", darken: true },
  { name: "LinkedIn", logo: "/platforms/linkedin.svg", label: "LinkedIn Marketing Partner" },
  { name: "TikTok", logo: "/platforms/tiktok.svg", label: "TikTok Marketing Partner" },
  { name: "The Trade Desk", logo: "/platforms/the-trade-desk.svg", label: "The Trade Desk Partner" },
];

/** Supporting figures, shown in a row under the headline numbers. Add only real numbers. */
export const MORE_METRICS: ProofMetric[] = [
  // { value: "92%", label: "client retention" },
  // { value: "35+", label: "markets activated" },
  // { value: "-32%", label: "average cost per acquisition" },
];

/* ---------------- Media investment (/media-investment) ---------------- */

export const INVESTMENT = {
  path: "/media-investment",
  name: "Media investment",
  seoTitle: "Media investment management & budget planning",
  seoDescription:
    "How we manage media budgets like an investment: targets set from your margins, working media first, test-and-scale, daily pacing and finance-ready reporting.",
  headline: "Your media budget, managed like an investment.",
  intro:
    "Media is often the biggest line in a marketing budget. We treat it the way a finance team would: every dollar has a target return, spend moves toward what pays back, and you can see where each dollar went.",
  definition: {
    q: "What is media investment management?",
    a: "Media investment management is planning, buying and governing advertising spend as an investment with an expected return. It sets targets from business economics such as margin, customer lifetime value and affordable acquisition cost, allocates budget across channels and markets, controls pacing and waste, and reports results in the terms finance teams use: cost, revenue, profit and payback.",
  },
  principles: [
    {
      title: "Start from the P&L",
      body: "Targets come from your margins and customer value, not platform benchmarks. We work out break-even ROAS and the most you can pay for a customer before a single dollar is spent.",
    },
    {
      title: "Working media first",
      body: "As much of the budget as possible should reach real people. We keep tech, data and intermediary fees in check and use supply path optimisation to cut the layers between you and the publisher.",
    },
    {
      title: "Test, then scale",
      body: "A share of every budget funds controlled tests of new channels, audiences and creative. Winners get more money; losers are cut quickly, with the evidence written down.",
    },
    {
      title: "Pacing and governance",
      body: "Spend is checked daily against plan, with caps per channel and market, so budgets don't run out early or sit unspent at month end.",
    },
    {
      title: "Quality before quantity",
      body: "Viewability, invalid traffic and brand-safety checks decide which impressions count, so cheap reach that nobody sees doesn't flatter the numbers.",
    },
    {
      title: "Results finance can sign off",
      body: "Reports tie media cost to revenue, pipeline and profit, with incrementality tests where possible, so results hold up in a budget review.",
    },
  ],
  funnel: [
    { stage: "Awareness", goal: "Reach new buyers in the right markets", channels: "CTV, DOOH, online video, digital audio", kpis: "Reach, frequency, CPM, share of voice" },
    { stage: "Consideration", goal: "Get the right people to engage and compare", channels: "Paid social, programmatic, native, earned media", kpis: "Engaged visits, CTR, cost per engagement" },
    { stage: "Conversion", goal: "Turn intent into sales and leads", channels: "Retail media, paid social, programmatic retargeting", kpis: "CPA, CPL, ROAS" },
    { stage: "Retention", goal: "Grow the value of customers you already have", channels: "First-party audiences on social, programmatic and retail media", kpis: "Repeat rate, LTV, cohort ROI" },
  ],
  bands: [
    { budget: "Under $10k a month", plan: "One or two channels with the clearest route to results, one market, and a tight test to prove the economics." },
    { budget: "$10k–$50k a month", plan: "Two or three channels working together, with an always-on core and a test budget for the next channel." },
    { budget: "$50k–$150k a month", plan: "A full-funnel plan from awareness to conversion, with several markets or audiences and regular incrementality checks." },
    { budget: "$150k+ a month", plan: "Multi-market, multi-channel investment with media mix modelling, market-level budgets and quarterly reallocation." },
  ],
  kpis: [
    { label: "Break-even ROAS", href: calc("break-even-roas"), why: "The return you must hit just to cover costs." },
    { label: "ROAS", href: calc("roas"), why: "Revenue for each dollar of media." },
    { label: "ROI", href: calc("roi"), why: "Profit after media and costs." },
    { label: "CPA", href: calc("cpa"), why: "What each sale or sign-up costs." },
    { label: "CPL", href: calc("cpl"), why: "What each lead costs, for B2B." },
    { label: "Customer LTV", href: calc("ltv"), why: "What a customer is worth over time." },
    { label: "Cohort ROI", href: calc("cohort-roi"), why: "When each month's customers pay back." },
    { label: "Frequency", href: calc("frequency"), why: "How often people see the ad, so reach isn't wasted." },
  ] as (KpiLink & { why: string })[],
  reporting: [
    { when: "Daily", what: "Spend against plan, pacing and anything that needs a fix today." },
    { when: "Weekly", what: "Performance by channel, audience and market, with the changes we made and why." },
    { when: "Monthly", what: "Business results: cost, revenue or pipeline, CPA and ROAS against target, and next month's allocation." },
    { when: "Quarterly", what: "Investment review: what to scale, what to cut, test results and the plan for the next quarter." },
  ],
  faqs: [
    {
      q: "How should I split my media budget across channels?",
      a: "Start from your goal and your economics, not a fixed formula. Fund the channels closest to sales enough to prove the return, then add awareness channels that feed them. Most brands run an always-on core, a scaling budget for proven channels and a smaller test budget for new ones, and move money monthly based on results.",
    },
    {
      q: "What is working media?",
      a: "Working media is the part of the budget that buys ad space seen by real people. Non-working costs include ad tech, data, verification, intermediary fees and production. The higher the working share, the more of your money reaches buyers, so we track it and cut fees that don't add value.",
    },
    {
      q: "What is a good ROAS?",
      a: "It depends on your margin. Break-even ROAS is 1 divided by your gross margin, so a business with a 40% margin needs a ROAS of 2.5 just to cover product costs. A good target sits above that once other costs are included, and new-customer campaigns can justify a lower ROAS if lifetime value is high.",
    },
    {
      q: "How much of the budget should go to testing?",
      a: "Usually 10–20% for brands with a proven core, and more early on when little is known. Tests need a clear question, enough budget to reach a result and a decision rule set in advance, so a winning test turns straight into scaled spend.",
    },
    {
      q: "How do you stop media budget being wasted?",
      a: "With daily pacing against plan, frequency caps, viewability and invalid-traffic filters, brand-safety controls, exclusion lists, supply path optimisation and cutting placements, audiences and creatives that don't perform. Every change is logged so you can see what was cut and why.",
    },
    {
      q: "How soon will I see results?",
      a: "Delivery data arrives within days. Conversion-focused channels usually show a reliable read in two to six weeks, depending on budget and sales cycle. Awareness and B2B programmes take longer, so we agree leading indicators up front and judge them against those.",
    },
    {
      q: "What do your media investment reports include?",
      a: "Spend against plan, results by channel, market and audience, cost per result and return against target, quality checks such as viewability and invalid traffic, what changed and why, and a recommended allocation for the next period.",
    },
  ],
};

/* ---------------- Lead pop-up (homepage and service pages) ---------------- */

export type PopupCopy = { eyebrow: string; title: string; body: string; cta: string };

export const HOME_POPUP: PopupCopy = {
  eyebrow: "Free media plan",
  title: "Get a media plan built for your market.",
  body: "Tell us your goal. Within two working days we'll send a channel mix, targeting approach and the numbers to judge it by.",
  cta: "Get my free plan",
};

const SERVICE_POPUP_BODY: Record<string, string> = {
  programmatic: "We'll show where your programmatic budget goes today and how much more could reach real, viewable audiences.",
  social: "Get a paid social plan across Meta, TikTok, LinkedIn and Snapchat, with audiences, creative angles and a target CPA.",
  "growth-marketing": "Get a lead-gen plan for Google, Bing and social with target CPC and CPL, and the lead volume your budget can buy.",
  ctv: "See which streaming apps and households your CTV budget can reach, with CPM and reach estimates for your market.",
  audio: "Get an audio plan across Spotify, podcasts and streaming radio, with reach and frequency for your market.",
  "retail-media": "Find out which retail networks fit your products, and the ROAS and TACoS worth aiming for.",
  dooh: "Get a DOOH plan with screens near your buyers, triggers like time and weather, and how footfall will be measured.",
  "earned-media": "Get a creator and digital PR plan with the outlets, creators and amplification budget that fit your goal.",
};

export function servicePopup(slug: string): PopupCopy | undefined {
  const s = getService(slug);
  const body = SERVICE_POPUP_BODY[slug];
  if (!s || !body) return undefined;
  return { eyebrow: `Free ${s.name} plan`, title: `Planning ${s.name}? Get a free plan.`, body, cta: "Get my free plan" };
}
