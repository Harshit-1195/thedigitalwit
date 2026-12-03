// Post bodies, batch 1: programmatic (1–3) and paid social (4–5).
export const BODIES_1: Record<string, string> = {
  "what-is-programmatic-advertising": `
Programmatic advertising is the automated buying and selling of digital ad space. Instead of a media buyer emailing a publisher, agreeing a price and sending creative, software does it: an advertiser sets the audience, budget and rules in a platform, and that platform bids for individual ad impressions in real time, across thousands of websites, apps, streaming services and digital screens.

Today most display, online video, connected TV and digital out-of-home inventory can be bought this way. If you have ever seen an ad for something you looked at yesterday, you have seen programmatic at work. This guide explains how it works, what it costs and how to buy it well.

## How programmatic advertising works

Every time a page or app with ad space loads, a tiny auction can take place in roughly the time it takes the page to appear:

1. **The publisher's ad server** offers the impression for sale, with information about the page, the device, the approximate location and, where consent allows, the user.
2. **A supply-side platform (SSP)** packages that impression and sends a bid request to many buyers at once.
3. **Demand-side platforms (DSPs)**, used by advertisers and agencies, decide whether the impression matches a campaign's audience and rules, and how much it is worth.
4. **The highest valid bid wins**, the ad is served and the impression is logged for reporting.

Because each impression is judged on its own, you pay for the people and contexts you want instead of a whole website's audience. We explain the roles of each platform in our guide to [DSPs, SSPs and ad exchanges](/blog/dsp-vs-ssp-vs-ad-exchange).

## What you can buy programmatically

- **Display and native**: banners and in-feed ads on websites and apps.
- **Online video**: pre-roll and outstream video on publishers and platforms.
- **Connected TV (CTV)**: ads inside streaming apps on smart TVs. See our [CTV advertising guide](/blog/what-is-ctv-advertising).
- **Digital audio**: music streaming, podcasts and digital radio.
- **Digital out-of-home (DOOH)**: screens in malls, airports, transit and roadsides, bought by the impression.

## Ways to buy: open exchange and private deals

Programmatic is not one marketplace. You can buy on the **open exchange**, where any buyer can bid, or through **private marketplaces (PMPs)**, **preferred deals** and **programmatic guaranteed** arrangements with specific publishers. Private deals usually cost more per thousand impressions but give better quality, brand safety and access to premium inventory. Our comparison of [PMP vs open exchange vs programmatic guaranteed](/blog/pmp-vs-open-exchange-vs-programmatic-guaranteed) covers when to use each.

## How targeting works

Programmatic targeting combines several signals:

- **First-party data**: your customer lists and site visitors, matched in a privacy-safe way.
- **Contextual targeting**: the content of the page or video, which works without cookies.
- **Audience segments**: interest and in-market groups from data providers.
- **Location**: from country down to a radius around a store. See [geofencing explained](/blog/geofencing-marketing).
- **Device, time and frequency controls**, so the same person isn't shown the same ad twenty times.

The best results usually come from combining a few strong signals rather than stacking many weak ones, which shrinks the audience and raises prices.

## What programmatic advertising costs

Programmatic is usually priced on **CPM**, the cost per thousand impressions. As a rough guide, open-exchange display often runs from about $1 to $5 CPM, premium display and native from $5 to $15, online video from $10 to $30 and CTV from $20 to $50 or more, depending on market, audience and deal type. Use our [CPM calculator](/buy-side/calculators/cpm) to work out costs for your own budget.

Remember that the media price is not the whole cost. Platform fees, data costs and verification can take a meaningful share of spend, which is why buyers track the **working media** share of the budget. Our [working media calculator](/buy-side/calculators/working-media) shows how much of each dollar reaches real impressions.

## Quality: viewability, fraud and brand safety

Cheap impressions are only cheap if people see them. Strong programmatic buying checks three things on every campaign:

- **Viewability**: whether the ad had a real chance to be seen. Track it with the [viewability rate calculator](/buy-side/calculators/viewability-rate).
- **Invalid traffic (IVT)**: bots and fraudulent placements. See the [IVT rate calculator](/buy-side/calculators/ivt-rate).
- **Brand safety and suitability**: keeping ads away from content that doesn't fit your brand.

We cover these in depth in [viewability and invalid traffic explained](/blog/viewability-and-invalid-traffic).

## How to measure programmatic campaigns

Match the metric to the goal. Awareness campaigns are judged on reach, frequency, viewable CPM and brand lift. Performance campaigns are judged on cost per acquisition and return on ad spend; use the [CPA calculator](/buy-side/calculators/cpa) and [ROAS calculator](/buy-side/calculators/roas) to set targets. Wherever possible, test incrementality, because last-click reports tend to over-credit retargeting.

## Common mistakes to avoid

- **Chasing the lowest CPM**, which often means low viewability and more fraud.
- **Too many targeting layers**, which starves campaigns of scale.
- **No frequency cap**, which annoys people and wastes budget.
- **Judging on clicks alone**, when many display and video conversions happen later, through other channels.
- **Ignoring supply paths**, so the same impression is bought through several resellers with extra fees.

## FAQs

### Is programmatic advertising the same as display advertising?

No. Display is a format; programmatic is a buying method. You can buy display programmatically, and you can also buy video, audio, CTV and DOOH programmatically.

### How much budget do I need to start?

Many DSPs work with modest budgets, but you need enough impressions for the algorithms to learn and for results to be meaningful. For most brands that means at least a few thousand dollars a month per campaign.

### Is programmatic advertising safe for my brand?

It can be, with the right controls: verification partners, inclusion and exclusion lists, private deals with trusted publishers and regular placement reviews.

## Get help with programmatic

Programmatic rewards careful setup and constant optimisation. If you want an expert plan, see our [programmatic advertising service](/services/programmatic) or [request a proposal](/contact).
`,

  "dsp-vs-ssp-vs-ad-exchange": `
Programmatic advertising runs on three kinds of platform: the **demand-side platform (DSP)**, the **supply-side platform (SSP)** and the **ad exchange** between them. Knowing what each one does helps you choose partners, read your reports and understand where your money goes before it reaches a publisher.

## The short version

- A **DSP** is software advertisers and agencies use to buy ad impressions.
- An **SSP** is software publishers use to sell their ad space.
- An **ad exchange** is the marketplace where bids from DSPs meet impressions from SSPs.

In practice, most large SSPs now run their own exchange, so the line between "SSP" and "exchange" has blurred.

## What a DSP does

A demand-side platform lets a buyer manage campaigns across many sources of inventory from one place. In a DSP you:

- Set budgets, flight dates and bidding strategies.
- Define audiences, contexts, locations and devices.
- Upload creative and set frequency caps.
- Choose which exchanges, deals and publishers to buy from.
- Read reporting and optimise in flight.

Well-known DSPs include Google Display & Video 360, The Trade Desk and Amazon DSP. Each has strengths: The Trade Desk is independent and strong in CTV, DV360 connects to Google's ecosystem and YouTube, and Amazon DSP brings Amazon's shopping data. Our [platforms page](/services/programmatic) shows which ones we use.

## What an SSP does

A supply-side platform helps publishers earn as much as possible from their ad space. It:

- Connects the publisher's ad server to many buyers at once.
- Runs or feeds auctions and applies price floors.
- Packages private deals for specific buyers.
- Blocks unwanted advertisers or categories.

Common SSPs include Magnite, PubMatic and Index Exchange. Publishers often connect to several SSPs at once through **header bidding**, so different SSPs compete for each impression.

## What an ad exchange does

An ad exchange is the auction house. It receives impressions from publishers or SSPs, sends bid requests to DSPs and returns the winning bid. Exchanges set the auction rules, such as first-price auctions, and check basic quality.

## How a programmatic impression is bought

1. A person opens a web page or app.
2. The publisher's ad server and header bidding wrapper send the impression to several SSPs and exchanges.
3. Each exchange sends a bid request to connected DSPs, describing the page, device and context.
4. Each DSP decides if the impression fits a live campaign and how much to bid.
5. The highest valid bid wins, the creative loads and the impression is recorded.

All of this happens in a fraction of a second.

## Where your money goes: fees in the supply chain

Between an advertiser's budget and the publisher's revenue sit several fees: the DSP fee, any data and verification costs, the exchange or SSP fee and sometimes reseller margins. Industry studies have repeatedly found that a significant share of programmatic spend never reaches the publisher. That is why buyers measure **working media**, the share of budget that buys real, viewable impressions. Try our [working media calculator](/buy-side/calculators/working-media) to see how fees change your effective spend.

## Supply path optimisation (SPO)

The same impression is often offered by several SSPs and resellers. **Supply path optimisation** means buying through the shortest, cleanest routes: direct publisher relationships and authorised sellers listed in the publisher's ads.txt file. SPO usually cuts fees, reduces duplicate bidding and lowers fraud.

## Which do you need?

If you are an advertiser, you need access to a **DSP**, either directly or through an agency. You won't usually choose SSPs yourself, but you can choose which supply sources and deals your DSP buys from. If you are a publisher, you need one or more **SSPs**. See our [sell-side calculators](/sell-side) for fill rate, eCPM and header bidding metrics.

## Managed or self-serve DSP?

- **Self-serve** gives you full control and transparency, but needs skilled people and enough spend to justify platform minimums.
- **Managed service** through an agency gives you experienced traders, existing deals and verification setups without running the platform yourself.

## FAQs

### Is Google Ads a DSP?

Not exactly. Google Ads buys Google's own inventory and the Google Display Network. Display & Video 360 is Google's enterprise DSP for buying across many exchanges.

### What is the difference between an ad network and an ad exchange?

An ad network bundles inventory from many publishers and resells it, often with a margin. An exchange is an open auction where buyers bid on individual impressions.

### Can I buy from one publisher only?

Yes, through a private marketplace deal or programmatic guaranteed deal set up between your DSP and that publisher's SSP.

## Next steps

Understanding the plumbing makes it easier to ask the right questions about fees, quality and transparency. For a deeper introduction, read [what is programmatic advertising](/blog/what-is-programmatic-advertising), or [talk to us](/contact) about running your programmatic buying.
`,

  "pmp-vs-open-exchange-vs-programmatic-guaranteed": `
Programmatic buying offers four main deal types: the **open exchange**, **private marketplaces (PMPs)**, **preferred deals** and **programmatic guaranteed**. They differ in price, quality, control and certainty. Choosing the right mix is one of the biggest levers on programmatic performance.

## Open exchange

The open exchange, also called open auction or RTB, is a public auction where any approved buyer can bid on impressions offered by any publisher connected to the exchange.

**Pros**

- The largest scale and reach.
- Usually the lowest CPMs.
- Flexible: no commitments, start and stop any time.

**Cons**

- Variable quality: more low-viewability placements and more risk of invalid traffic.
- Less control over exactly where ads appear.
- More competition from other buyers on the same audience.

**Best for**: broad reach, performance campaigns with strong verification, and testing new audiences.

## Private marketplace (PMP)

A PMP is an invitation-only auction. A publisher, or a curator, offers selected inventory to a small group of buyers, usually with a **floor price**.

**Pros**

- Higher-quality, often premium inventory.
- Better brand safety and viewability.
- Access to publisher first-party data in some deals.

**Cons**

- Higher CPMs than the open exchange.
- Smaller scale.
- Deals can under-deliver if your bids or targeting are too restrictive.

**Best for**: brand campaigns, premium video and CTV, and categories where context matters.

### Curated deals

A growing share of PMPs are **curated deals**, where a curator packages inventory from many publishers around an audience or context. They combine the scale of the open market with some of the quality controls of a PMP.

## Preferred deal

A preferred deal gives one buyer a first look at inventory at a **fixed price**, before it goes to auction. There is no volume guarantee on either side.

**Best for**: buyers who want priority access to a publisher's inventory without committing to a fixed volume.

## Programmatic guaranteed (PG)

Programmatic guaranteed is a direct deal: a set volume of impressions at a fixed price, delivered and reported through programmatic pipes.

**Pros**

- Guaranteed delivery and price.
- Premium placements, such as homepage takeovers or high-profile streaming inventory.
- Easier reporting than traditional insertion orders.

**Cons**

- Commitment: you pay for the agreed volume.
- Less flexibility to shift budget in flight.

**Best for**: launches, tentpole moments and premium CTV where you need certainty.

## Side-by-side comparison

| Deal type | Price | Quality | Scale | Commitment |
|---|---|---|---|---|
| Open exchange | Lowest | Variable | Largest | None |
| PMP / curated | Medium to high | High | Medium | None |
| Preferred deal | Fixed | High | Medium | None |
| Programmatic guaranteed | Fixed, highest | Highest | Agreed volume | Yes |

## How to choose the right mix

A practical starting point for many brands:

1. **Use PG or PMPs for premium reach**, especially in CTV and high-profile video.
2. **Use curated deals for audience-led scale** with quality controls.
3. **Use the open exchange for performance and retargeting**, with strict verification and inclusion lists.
4. **Re-balance monthly** based on viewable CPM, cost per acquisition and incrementality.

Judge deals on **effective cost**, not the CPM on the rate card. A $10 CPM with 80% viewability is cheaper per viewable impression than a $4 CPM with 25% viewability. Our [vCPM calculator](/buy-side/calculators/vcpm) does the maths.

## Common deal problems and fixes

- **The deal doesn't spend**: the floor is above your bid, or targeting is too narrow. Check bid requests and win rate.
- **Duplicate impressions**: the same inventory arrives through several paths. Use supply path optimisation.
- **Poor performance**: premium context doesn't always mean conversions. Test against the open exchange with a holdout.

## FAQs

### Are PMPs always better than the open exchange?

No. They are usually safer and higher quality, but for some performance goals the open exchange with good verification delivers a better cost per result.

### Who sets up a PMP?

The publisher or curator creates the deal in their SSP and shares a deal ID, which the buyer adds to their DSP.

### Is programmatic guaranteed the same as a direct buy?

It is a direct buy, but delivered through programmatic systems, so you get programmatic targeting, frequency control and reporting.

## Learn more

Read our introduction to [programmatic advertising](/blog/what-is-programmatic-advertising) or see how we plan deals in our [programmatic service](/services/programmatic). Ready to build a deal strategy? [Request a proposal](/contact).
`,

  "meta-vs-tiktok-vs-linkedin-ads": `
Meta, TikTok and LinkedIn are three of the most important paid social platforms, but they reach different people in different moods. Choosing between them, or deciding how to split budget, starts with your audience and your goal, not with the platform that is trending.

## Meta (Facebook and Instagram)

Meta's ad platform reaches billions of people across Facebook, Instagram, Messenger and Threads.

**Strengths**

- Huge reach across almost every age group and country.
- Mature targeting, lookalike audiences and Advantage+ automation.
- Strong for e-commerce, apps and lead generation, with native lead forms and catalogue ads.

**Watch-outs**

- Creative fatigue sets in fast; you need fresh assets regularly.
- Automation can hide where results come from, so measurement needs care.

**Typical costs**: CPMs vary widely by market, from low single digits in parts of Asia to $10–$20 or more in the US, UK and GCC for competitive audiences. See [Facebook and Instagram ad costs](/blog/facebook-instagram-ads-cost).

## TikTok

TikTok is built on short, sound-on vertical video and a recommendation feed that can make content travel fast.

**Strengths**

- Strong reach among Gen Z and younger millennials, and growing with older users.
- Creative that feels native can achieve very low cost per view.
- Spark Ads let you boost creator posts with the creator's handle.

**Watch-outs**

- Creative must look like TikTok, not a TV ad cut down.
- Conversion tracking needs the TikTok pixel and events API set up properly.

**Best for**: consumer brands, apps, entertainment, fashion, beauty and food, and any brand willing to work with creators.

## LinkedIn

LinkedIn is the professional network, with targeting by job title, seniority, company, industry and skills.

**Strengths**

- Precise B2B targeting no other platform matches.
- Lead gen forms that pre-fill professional details.
- Account-based targeting by company list.

**Watch-outs**

- CPCs and CPMs are higher than consumer platforms.
- Audiences can be small, so creative fatigue and frequency need watching.

**Best for**: B2B, professional services, recruitment, education and high-value considered purchases. See our [LinkedIn ads for B2B guide](/blog/linkedin-ads-for-b2b).

## Comparison at a glance

| | Meta | TikTok | LinkedIn |
|---|---|---|---|
| Best for | B2C, e-commerce, apps, local | Youth reach, creators, entertainment | B2B, high-value services |
| Targeting | Interests, behaviour, lookalikes | Interests, behaviour, lookalikes | Job title, company, seniority |
| Formats | Image, video, carousel, catalogue, lead forms | Vertical video, Spark Ads | Single image, video, document, lead forms |
| Relative cost | Medium | Low to medium | High |

## How to choose

- **Selling to consumers online?** Start with Meta, add TikTok if your audience is under 35 or your product is visual.
- **Selling to businesses?** Start with LinkedIn for targeting, then use Meta for cheaper retargeting of the same audience.
- **Launching an app?** Test Meta and TikTok app install campaigns side by side, judged on cost per retained user, not just cost per install.
- **Limited budget?** Pick one platform and do it well before spreading thinly.

## How to split budget between platforms

Start with a test: for example 60% on your primary platform and 20% each on two others, with the same objective and comparable creative. After four to six weeks, move budget toward the platform with the best cost per qualified result, then retest quarterly. Use our [CPA calculator](/buy-side/calculators/cpa) and [CPL calculator](/buy-side/calculators/cpl) to compare fairly.

## Creative that works on each platform

- **Meta**: a clear hook in the first two seconds, product in frame, captions on.
- **TikTok**: creator-led, native-looking, trend-aware and sound-on.
- **LinkedIn**: a specific insight, data or proof point, with a clear professional benefit.

## FAQs

### Is TikTok cheaper than Meta?

Often per view, but not always per sale. Compare cost per qualified result, not CPM.

### Can B2B brands use Meta and TikTok?

Yes. Decision-makers use consumer platforms too. Many B2B brands use LinkedIn for precise prospecting and Meta for cost-efficient retargeting.

### Should I run all three at once?

Only if you have the budget and creative capacity to do each one properly.

## Get a paid social plan

We plan and run campaigns across Meta, TikTok, LinkedIn, Snapchat and more. See our [paid social service](/services/social) or [request a proposal](/contact).
`,

  "facebook-instagram-ads-cost": `
There is no single price for Facebook and Instagram ads. Meta sells ads in an auction, so what you pay depends on your audience, objective, creative, timing and competition. This guide gives typical ranges, explains what moves them and shows how to budget your first campaigns.

## How Meta ad pricing works

You set a budget and an objective, such as awareness, traffic, leads or sales. Meta's auction then decides which ad to show each person, based on three things:

1. **Your bid** or bid strategy.
2. **Estimated action rate**: how likely the person is to take the action you want.
3. **Ad quality**: feedback and engagement signals.

A more relevant ad can win cheaper than a higher bid with weak creative. That is why creative is one of the biggest cost levers on Meta.

## Typical CPMs and CPCs

These are broad ranges we see across campaigns; your results will vary.

| Region | Typical CPM | Typical CPC (traffic) |
|---|---|---|
| United States, UK | $8–$20 | $0.60–$2.00 |
| Western Europe | $5–$15 | $0.40–$1.50 |
| GCC (UAE, Saudi Arabia) | $4–$12 | $0.30–$1.20 |
| India, South and Southeast Asia | $1–$5 | $0.05–$0.40 |
| Latin America | $2–$6 | $0.10–$0.60 |

Lead and purchase campaigns cost more per result. A cost per lead of $5–$50 is common for consumer offers, while B2B and finance leads can cost far more. Use our [CPM calculator](/buy-side/calculators/cpm), [CPC calculator](/buy-side/calculators/cpc) and [CPL calculator](/buy-side/calculators/cpl) to plan.

## What drives costs up or down

- **Audience competition**: narrow, high-value audiences cost more.
- **Seasonality**: Q4, Black Friday, White Friday and Ramadan push CPMs up sharply.
- **Objective**: conversion campaigns usually have higher CPMs than reach campaigns.
- **Placement**: Instagram Reels and Stories, Facebook Feed and Audience Network price differently. Advantage+ placements usually lower costs.
- **Creative quality**: thumb-stopping, relevant creative lowers cost per result.
- **Learning phase**: new ad sets are less efficient until they gather enough conversions.

## How much should you spend?

A useful rule: give each ad set enough budget to get around 50 optimisation events a week, so it can exit the learning phase. If your expected cost per purchase is $20, that suggests about $1,000 a week for that ad set. If the budget can't support that, optimise for an earlier event, such as add to cart or landing page view.

For a first test, many brands spend $1,500–$5,000 over four weeks across two or three ad sets, then scale what works.

## Facebook vs Instagram costs

Instagram often has slightly higher CPMs than Facebook in many markets, but strong engagement for visual products. In most cases it is better to let Meta place ads across both and judge on cost per result, rather than forcing one platform.

## How to lower your Meta ad costs

1. **Refresh creative** every few weeks, and test new hooks, not just new colours.
2. **Use broad targeting with strong creative**; Meta's delivery often finds buyers better than narrow interest stacks.
3. **Feed the algorithm good data** with the Meta pixel and Conversions API.
4. **Consolidate ad sets** so each gets enough conversions to learn.
5. **Use frequency controls** on awareness campaigns.
6. **Measure incrementality**, so you don't keep paying to reach people who would buy anyway. See [incrementality testing](/blog/incrementality-testing).

## Track the right metrics

Optimise on business outcomes: cost per acquisition, return on ad spend and, for apps, cost per retained user. Our [ROAS calculator](/buy-side/calculators/roas) and [break-even ROAS calculator](/buy-side/calculators/break-even-roas) show what return you need to be profitable.

## FAQs

### Is there a minimum budget for Meta ads?

Meta allows small daily budgets, but very low budgets rarely produce enough data to optimise. Plan around the cost of the result you want.

### Why did my costs suddenly go up?

Common causes are seasonal competition, creative fatigue, audience saturation or a change in tracking quality.

### Do I pay per click or per impression?

Most campaigns are charged per impression, even when the goal is clicks or conversions. Some objectives allow paying per link click.

## Plan your Meta budget with us

We plan and optimise Meta campaigns across the GCC, Europe, the Americas and Asia. See our [paid social service](/services/social) or [request a proposal](/contact).
`,
};
