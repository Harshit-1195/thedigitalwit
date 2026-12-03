// Post bodies, batch 9: case study (41) and industry news (42–45).
const NOTE =
  "> **Illustrative example.** This case study is a composite built from typical campaign patterns and results. It does not describe a specific client, and the figures are modelled to show how the approach works. Your results will depend on your market, product, budget and creative.";

export const BODIES_9: Record<string, string> = {};

BODIES_9["case-study-b2b-linkedin-abm"] = [
  NOTE,
  `
## The challenge

A B2B information services firm sold data and research subscriptions to legal, finance and compliance teams at large enterprises. Its LinkedIn campaigns generated plenty of leads, but sales said few came from the companies it actually wanted to win, and deals took a long time to close.

**Goal**: build qualified pipeline from a defined list of 400 target accounts, and shorten the sales cycle.

## The approach

### 1. Agree the target accounts

Sales and marketing agreed 400 target accounts in three tiers, based on industry, size, region and existing relationships. Intent data highlighted accounts researching relevant topics. Read [account-based advertising](/blog/account-based-advertising).

### 2. Map the buying committee

For each tier, we mapped the roles involved: general counsel and heads of compliance as economic buyers, analysts and associates as users, and procurement and IT as reviewers. Each role got its own message.

### 3. LinkedIn for precise reach

LinkedIn company-list targeting combined with job function and seniority delivered:

- **Thought leader ads** from the firm's experts on regulatory change.
- **Document ads** offering short, useful briefings.
- **Lead gen forms** only for accounts showing engagement.

See [LinkedIn ads for B2B](/blog/linkedin-ads-for-b2b).

### 4. Programmatic and Microsoft search to surround accounts

Account-based programmatic display and video retargeted engaged accounts at lower cost, and Microsoft Advertising search used LinkedIn profile targeting to raise bids for people at target companies.

### 5. Sales and marketing in step

Weekly reports showed which accounts were engaging, so sales could follow up with relevant conversations instead of cold outreach.

## The results (illustrative)

| Metric | Before | After 2 quarters |
|---|---|---|
| Share of leads from target accounts | 14% | 61% |
| Target accounts engaged | n/a | 52% |
| Opportunities from target accounts | 9 | 31 |
| Average sales cycle | 7.5 months | 5.8 months |
| Cost per opportunity | $9,800 | $5,200 |

Lead volume fell, but pipeline from the right companies more than tripled, and deals closed faster. Use our [CPL calculator](/buy-side/calculators/cpl) as a starting point for modelling B2B funnels.

## What made the difference

- **A shared target list** agreed with sales.
- **Role-specific messages** for the whole buying committee.
- **Cheaper channels** to stay visible once LinkedIn found the right people.
- **Measuring pipeline**, not lead counts.

## Plan an ABM programme

See our [growth marketing service](/services/growth-marketing) or [request a proposal](/contact).
`,
].join("\n");

BODIES_9["ad-spend-trends-2027"] = `
Advertising budgets keep moving toward channels that combine reach, data and measurable outcomes. Here are the trends we expect to shape media plans in 2027, and what to do about each.

## 1. CTV keeps taking budget from linear TV

Viewing continues to shift from broadcast schedules to streaming, and ad-supported tiers on major streamers have added large amounts of premium inventory. Expect more brands to plan TV and CTV together, buying streaming programmatically with household targeting and outcome measurement.

**What to do**: plan video budgets across linear and streaming as one, and measure CTV on reach, completion and incremental visits. Read [what is CTV advertising](/blog/what-is-ctv-advertising).

## 2. Retail and commerce media keep growing

Retailers, marketplaces, delivery apps, travel companies and banks are all selling ads based on their customer data. Retail media budgets increasingly come from brand and shopper marketing budgets, not just e-commerce teams.

**What to do**: judge networks on incremental and new-to-brand sales, and avoid spreading thin across too many. Read [retail media networks compared](/blog/retail-media-networks-compared).

## 3. AI runs more of the buying

AI campaign types such as Google's Performance Max and Meta's Advantage+ now handle bidding, targeting and placement for many advertisers, and generative tools speed up creative production.

**What to do**: give AI good inputs, meaning clean conversion data, strong creative and sensible goals, and keep independent measurement. Read [AI in media buying](/blog/ai-in-media-buying).

## 4. Measurement shifts to experiments and modelling

With user-level tracking weaker, more advertisers rely on marketing mix modelling and incrementality tests for budget decisions.

**What to do**: run regular holdout and geo tests on your biggest channels and use MMM for quarterly allocation. Read [attribution vs MMM vs incrementality](/blog/attribution-vs-mmm-vs-incrementality).

## 5. Digital out-of-home goes programmatic

More screens are available to buy programmatically, with triggers and audience data, making out-of-home easier to test and measure.

**What to do**: add programmatic DOOH to omnichannel plans, especially around stores and travel. Read [what is programmatic DOOH](/blog/what-is-programmatic-dooh).

## 6. Creators become a core channel

Creator content now powers paid social as well as earned reach, with brands boosting creator posts and using creators to make ad creative.

**What to do**: agree usage rights up front and test creator-made ads against brand-made ones. Read [influencer marketing cost](/blog/influencer-marketing-cost).

## 7. Privacy rules keep tightening

New and maturing data protection laws in Europe, India, the GCC and US states shape how audiences can be built and measured.

**What to do**: invest in consented first-party data and contextual targeting. Read [cookieless advertising](/blog/cookieless-advertising).

## 8. Growth markets get more attention

The GCC and India stand out for young, mobile-first audiences, fast-growing digital ad markets and rising CTV and retail media. Read about [Saudi Arabia's advertising market](/blog/saudi-arabia-advertising-market) and [India's digital ad market](/blog/india-digital-advertising-market).

## How to plan for 2027

1. Move budget toward channels you can measure incrementally.
2. Protect brand-building investment; it lowers acquisition costs over time.
3. Keep a test budget, typically 10–20% of spend.
4. Review supply paths and working media share; see the [working media calculator](/buy-side/calculators/working-media).

## Plan your 2027 media

See our [services](/services) or [request a proposal](/contact) for a 2027 media plan.
`;

BODIES_9["third-party-cookies-chrome-status"] = `
For years, advertisers prepared for Google Chrome to switch off third-party cookies. That switch never came: Google abandoned its plan to remove them and wound down most of the Privacy Sandbox technologies meant to replace them. But that doesn't mean cookie-based advertising is back to normal. Here is where things stand and what to do.

## Where things stand

- **Chrome** still allows third-party cookies by default.
- **Safari and Firefox** block third-party cookies by default, and have done for years.
- **In-app environments** don't use cookies, and Apple's App Tracking Transparency limits cross-app tracking on iOS.
- **Privacy laws** such as the GDPR and ePrivacy rules require consent for most tracking cookies, and many people decline.
- **Ad blockers and browser settings** further reduce cookie coverage.

The result: a large and growing share of your audience can't be reliably tracked with third-party cookies, whatever Chrome does.

## What changed for advertisers

- **Planning certainty**: brands no longer face a single cut-off date, but they still face steadily declining cookie coverage.
- **Investment in alternatives continues**: first-party data, contextual targeting, clean rooms and modelled measurement are now standard, not experimental.
- **Measurement has shifted** toward conversion APIs, marketing mix modelling and incrementality testing.

## Practical steps to future-proof targeting

1. **Grow consented first-party data**: newsletters, accounts, loyalty programmes and useful tools give people a reason to share it.
2. **Use server-side conversion tracking** on Google, Meta, LinkedIn and TikTok.
3. **Test contextual targeting** against cookie-based audiences; it often performs comparably at lower cost. Try our [Contextual Signal tool](/contextual-signal).
4. **Buy data-rich inventory** through retail media and publisher private deals.
5. **Measure with experiments and MMM**, not just cookie-based attribution. See [incrementality testing](/blog/incrementality-testing).

## What not to do

- Don't rebuild your whole strategy on Chrome cookies just because they survived.
- Don't ignore consent: non-compliant tracking risks fines and lost trust.
- Don't rely on a single identity provider; use several signals.

## FAQs

### Are third-party cookies safe to use in 2027?

In Chrome, technically yes, where people consent. But they reach a shrinking share of users, so they shouldn't be your only targeting or measurement method.

### What replaced the Privacy Sandbox?

Most of its proposals were retired. Advertisers rely instead on first-party data, contextual targeting, clean rooms, platform conversion APIs and modelled measurement.

## Get a targeting audit

Read our guide to [cookieless advertising](/blog/cookieless-advertising), see our [targeting page](/targeting), or [request a proposal](/contact).
`;

BODIES_9["ai-in-media-buying"] = `
AI now runs a large share of media buying. Google's Performance Max and Demand Gen, Meta's Advantage+ campaigns and automated bidding across most platforms decide which people see which ads, where and at what price. Used well, AI improves results. Used blindly, it can hide where money goes. Here is how to get the best from it.

## What AI campaigns do

- **Bidding**: set bids for every auction based on the predicted chance of a conversion and its value.
- **Targeting**: find audiences beyond the ones you specify, using conversion signals.
- **Placement**: spread budget across inventory, such as search, YouTube, display and Gmail in Performance Max, or Feed, Reels and Stories on Meta.
- **Creative**: mix headlines, images and videos, and increasingly generate variations.

## Where AI helps

- **Scale**: it processes far more signals than people can.
- **Speed**: it adjusts bids in real time.
- **Efficiency**: with good data, it often lowers cost per result versus manual setups.
- **Creative testing**: it finds winning combinations faster.

## Where AI falls short

- **Transparency**: it reports less about where ads ran and which audiences converted.
- **Cannibalisation**: it may lean on brand searches and existing customers, which look efficient but add little.
- **Garbage in, garbage out**: poor conversion data teaches it the wrong lessons.
- **Brand safety and suitability**: fewer manual controls over placements.

## What media buyers still own

1. **Goals and economics**: setting targets from margins and customer value. See [what is a good ROAS](/blog/what-is-a-good-roas).
2. **Data quality**: clean conversion tracking, offline conversion imports and value signals.
3. **Creative strategy**: the ideas, messages and assets AI works with.
4. **Guardrails**: brand exclusions, negative keywords, placement and audience exclusions.
5. **Measurement**: independent incrementality tests and MMM, because platform AI grades its own homework. See [incrementality testing](/blog/incrementality-testing).
6. **Budget allocation across platforms**, which no single platform's AI will do for you.

## How to set up AI campaigns well

- **Feed real value**: optimise for purchases or qualified leads, with values, not clicks.
- **Separate brand and non-brand** demand, where the platform allows, so AI doesn't take credit for brand demand.
- **Give it enough data**: consolidate campaigns so each gets enough conversions.
- **Supply strong, varied creative**: different formats, lengths and angles.
- **Review search terms, placements and audience insights** regularly.

## Generative AI for creative

Generative tools can produce variations of copy, images and video quickly. Use them to expand testing, but keep humans in charge of brand voice, accuracy and claims, especially in regulated categories.

## FAQs

### Should we use Performance Max?

For most e-commerce and lead generation advertisers with good conversion data, yes, alongside a separate brand search campaign and with clear measurement.

### Will AI replace media agencies?

AI automates execution. Strategy, data, creative, guardrails and independent measurement still need experienced people.

## Get AI working for you

See our [growth marketing service](/services/growth-marketing) and read [Google Ads vs Microsoft Ads](/blog/google-ads-vs-microsoft-bing-ads), or [request a proposal](/contact).
`;

BODIES_9["saudi-arabia-advertising-market"] = `
Saudi Arabia is one of the most important and fastest-changing advertising markets in the Middle East. A young, highly connected population, major investment under Vision 2030 and fast growth in entertainment, tourism, retail and sport have made it a priority for regional and global brands.

## Why the market is growing

- **A young population** with very high smartphone and social media use.
- **Vision 2030** investment in entertainment, tourism, sport and new destinations.
- **Expanding retail and e-commerce**, including rapid growth in online shopping and delivery apps.
- **Major events**, from sport to music festivals and business conferences.

## The channels that matter

### Social and video

Snapchat, TikTok, Instagram, YouTube and X are central to how Saudis discover brands. Snapchat in particular has an unusually strong position in the Kingdom. Short-form, creator-led video in Arabic performs strongly. See [Meta vs TikTok vs LinkedIn ads](/blog/meta-vs-tiktok-vs-linkedin-ads).

### Search

Google search is essential for intent, with Arabic and English keywords both important.

### CTV and streaming

Streaming has grown fast, with regional platforms such as Shahid alongside global services. CTV offers big-screen reach in households. See [what is CTV advertising](/blog/what-is-ctv-advertising).

### Digital out-of-home

Riyadh, Jeddah and the Eastern Province have growing networks of digital screens on major roads and in malls, increasingly available programmatically. See [what is programmatic DOOH](/blog/what-is-programmatic-dooh).

### Retail media

Marketplaces and grocery platforms offer sponsored products and display ads. See [what is retail media](/blog/what-is-retail-media).

### Audio

Music streaming, podcasts and digital radio reach commuters in a car-heavy country. See [digital audio advertising in the GCC](/blog/digital-audio-advertising-gcc).

## Seasonality

- **Ramadan and Eid** are the biggest periods for media consumption and spending. See our [Ramadan advertising guide](/blog/ramadan-advertising-guide).
- **Saudi National Day** and **Founding Day** bring strong patriotic campaigns.
- **White Friday**, back-to-school and summer travel are key retail moments.
- **Major events** such as Riyadh Season shape entertainment and tourism advertising.

## Rules advertisers must follow

- **Content**: advertising must respect Islamic values, local culture and the Kingdom's media regulations.
- **Influencers**: paid influencers need the appropriate licence from the media regulator.
- **Data protection**: the Personal Data Protection Law (PDPL) governs the collection and use of personal data, including for marketing. See [privacy rules for advertisers](/blog/privacy-laws-for-advertisers).
- **Regulated categories**, such as finance, health and crypto, have extra restrictions.

## Creative that works

1. **Arabic first**, in natural Saudi dialect where appropriate, not translated English.
2. **Local faces, places and humour.**
3. **Family and community themes**, respectfully handled.
4. **Mobile-first, vertical video.**

## FAQs

### Should we run campaigns from Dubai for Saudi Arabia?

Many regional teams are in Dubai, but Saudi campaigns need Saudi-specific insight, creative and, increasingly, a local presence.

### Which platform is most important in Saudi Arabia?

It depends on the audience, but Snapchat, TikTok, Instagram and YouTube are all major, with Google for search.

## Plan for Saudi Arabia

We plan campaigns across the GCC in Arabic and English. See our [services](/services) or [request a proposal](/contact).
`;
