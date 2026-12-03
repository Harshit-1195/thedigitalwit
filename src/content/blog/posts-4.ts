// Post bodies, batch 4: retail media (16–18) and DOOH (19–20).
export const BODIES_4: Record<string, string> = {
  "what-is-retail-media": `
Retail media is advertising sold by retailers and marketplaces, using their own shopper data to target and measure ads. It started with sponsored products on Amazon and has grown into one of the fastest-growing parts of digital advertising, as more retailers, grocers, delivery apps and travel companies build ad businesses.

## Why retail media is growing so fast

- **Closed-loop measurement**: retailers can connect ad exposure to actual purchases on their platform.
- **First-party shopper data**: targeting based on what people buy, not just what they browse.
- **Ads at the point of purchase**, when shoppers are ready to buy.
- **Privacy resilience**: retailers' own logged-in data doesn't depend on third-party cookies.

## On-site and off-site retail media

**On-site** ads appear on the retailer's own website and app:

- **Sponsored products**: paid listings in search results and product pages.
- **Sponsored brands**: headline banners with a logo and several products.
- **Display ads** on the retailer's pages.

**Off-site** ads use the retailer's data to reach shoppers elsewhere: on other websites, social platforms, streaming TV and even in-store screens. Amazon DSP, for example, lets brands use Amazon audiences across the open web and Prime Video.

## The main retail media networks

- **Amazon Ads**, the largest.
- **Walmart Connect** and **Roundel** (Target) in the US.
- **Instacart** for grocery and delivery.
- **Tesco**, **Carrefour** and others in Europe and beyond.
- **noon** and **Carrefour** in the GCC.
- **Mercado Libre** in Latin America and **Flipkart** in India.

Compare them in our guide to [retail media networks](/blog/retail-media-networks-compared).

## How retail media is priced

- **Sponsored products** are usually **cost per click**, in an auction.
- **Display and off-site** ads are usually **CPM**.
- Some networks also charge for data access or require minimum spends.

## The metrics that matter

- **ROAS** and **ACoS**: ad-attributed sales relative to spend. Use our [ROAS calculator](/buy-side/calculators/roas) and [ACoS calculator](/buy-side/calculators/acos).
- **TACoS**: ad spend relative to total sales, a better sign of overall health. Try the [TACoS calculator](/buy-side/calculators/tacos).
- **New-to-brand sales**, which show whether you are winning new customers or just paying for existing ones.
- **Incrementality**: sales that wouldn't have happened without the ads.

Our [ACoS vs TACoS vs ROAS guide](/blog/acos-vs-tacos-vs-roas) explains which to manage to.

## Common pitfalls

- **Paying for sales you would have got anyway**, especially on branded search terms.
- **Judging only on ROAS**, which favours retargeting and existing customers.
- **Running out of stock** while ads are live.
- **Ignoring margin**, so high-revenue products with thin margins look better than they are.

## How to start

1. Get the basics right: product titles, images, reviews and stock.
2. Start with sponsored products on your best sellers and category keywords.
3. Separate branded and non-branded campaigns, and judge them differently.
4. Add sponsored brands and display to build visibility.
5. Expand off-site once on-site campaigns are profitable.

## FAQs

### Is retail media only for brands that sell on Amazon?

No. Any brand sold through a retailer with an ad network can use it, including grocery, beauty, electronics and FMCG brands in the GCC through noon and Carrefour.

### Does retail media help in-store sales?

Often, yes. Some retailers measure in-store sales lift using loyalty data.

## Get started with retail media

See our [e-commerce and retail media service](/services/retail-media) or [request a proposal](/contact).
`,

  "acos-vs-tacos-vs-roas": `
ACoS, TACoS and ROAS are the three numbers most Amazon and retail media advertisers live by. They look similar but tell you different things. Managing to the wrong one is one of the most common, and expensive, retail media mistakes.

## ROAS: return on ad spend

**ROAS = ad-attributed sales ÷ ad spend**

If you spend $1,000 and the platform attributes $5,000 in sales, ROAS is 5 (often written 5x or 500%). Higher is better. Try the [ROAS calculator](/buy-side/calculators/roas).

## ACoS: advertising cost of sales

**ACoS = ad spend ÷ ad-attributed sales**

Using the same example, ACoS is $1,000 ÷ $5,000 = 20%. Lower is better. ACoS is simply the inverse of ROAS: a ROAS of 5 equals an ACoS of 20%. Try the [ACoS calculator](/buy-side/calculators/acos).

## TACoS: total advertising cost of sales

**TACoS = ad spend ÷ total sales**, including organic sales that weren't attributed to ads.

If total sales were $20,000, TACoS is $1,000 ÷ $20,000 = 5%. Try the [TACoS calculator](/buy-side/calculators/tacos).

## Why TACoS matters most for long-term health

ACoS and ROAS only look at ad-attributed sales. They can look great while the business stands still, for example if ads mostly capture shoppers who would have bought anyway.

TACoS shows how much advertising you need relative to the whole business:

- **ACoS stable, TACoS falling**: ads are helping grow organic sales. Healthy.
- **ACoS falling, TACoS rising**: you may be paying for sales that used to be organic. Investigate.
- **Both rising**: efficiency is slipping; check bids, competition and listings.

## What is a good ACoS?

It depends on your margin. Your **break-even ACoS** equals your profit margin before advertising. If you make 30% margin on a product, an ACoS below 30% is profitable on that sale; above 30% loses money on the first sale, which may still be worth it if it wins a repeat customer.

The same logic applies to ROAS: break-even ROAS = 1 ÷ margin. Use our [break-even ROAS calculator](/buy-side/calculators/break-even-roas) and read [what is a good ROAS](/blog/what-is-a-good-roas).

## Set targets by goal

| Goal | What to manage to |
|---|---|
| Launch a new product | Higher ACoS accepted; track new-to-brand and ranking |
| Grow market share | Moderate ACoS; watch TACoS and organic rank |
| Maximise profit | ACoS below margin; protect TACoS |
| Defend your brand | Branded campaigns at low ACoS |

## Other metrics worth tracking

- **New-to-brand share** of attributed sales.
- **Conversion rate** from click to order; see the [conversion rate calculator](/buy-side/calculators/cvr).
- **Average order value**; see the [AOV calculator](/buy-side/calculators/aov).
- **Share of voice** on your key search terms.

## FAQs

### Is ROAS or ACoS better?

They are the same information in different forms. Use whichever your team understands, but always look at TACoS too.

### Why is my ACoS high on new products?

New listings have few reviews and low organic rank, so conversion is lower. Expect higher ACoS during launch, then watch it fall.

## Improve your retail media returns

See our [e-commerce and retail media service](/services/retail-media) or read [what is retail media](/blog/what-is-retail-media). [Request a proposal](/contact) for an account review.
`,

  "retail-media-networks-compared": `
Almost every big retailer now sells advertising. For brands, the question is no longer whether to use retail media but which networks deserve budget. This guide compares the main networks across the US, Europe, the GCC and other regions.

## How to compare retail media networks

Judge each network on six things:

1. **Reach**: how many of your shoppers it covers.
2. **Category fit**: whether your products sell well there.
3. **Formats**: sponsored products, display, video, off-site and in-store.
4. **Data and targeting**: the quality of shopper data available.
5. **Self-serve access**: whether you can run campaigns yourself or only through the retailer's team.
6. **Measurement**: closed-loop sales reporting, new-to-brand data and incrementality options.

## Amazon Ads

The largest retail media network, with sponsored products, sponsored brands and display on Amazon, plus off-site reach through Amazon DSP, Prime Video and Twitch. Self-serve tools and Amazon Marketing Cloud for deeper analysis. Essential for any brand selling on Amazon.

## Walmart Connect

Walmart's network in the US, with on-site search and display, off-site reach and in-store screens. Strong in grocery, household and general merchandise, with in-store sales measurement.

## Roundel (Target)

Target's media company, built around Target Circle loyalty data, with on-site, off-site and social extensions. Strong for beauty, home and family categories.

## Instacart

Ads inside a leading grocery delivery app, reaching shoppers at the moment they build a basket, with sales reporting across many retailers.

## Tesco and European grocers

Tesco's retail media business, with dunnhumby's data heritage, and other European grocers and marketplaces offer on-site, off-site and in-store options. Coverage and self-serve access vary by retailer and country.

## noon (GCC)

noon is one of the GCC's largest marketplaces, across the UAE, Saudi Arabia and Egypt, offering sponsored product and display ads. A key network for electronics, beauty, fashion and everyday goods in the region.

## Carrefour

Carrefour operates retail media across many markets, including the GCC through its regional operator, covering grocery and general merchandise online and in-store.

## Mercado Libre and Flipkart

Mercado Libre leads e-commerce across Latin America, and Flipkart is one of India's largest marketplaces. Both offer sponsored products and display ads for brands selling there.

## A quick comparison

| Network | Region | Strengths |
|---|---|---|
| Amazon Ads | Global | Scale, self-serve, off-site and streaming |
| Walmart Connect | US | Grocery and in-store measurement |
| Roundel | US | Loyalty data, beauty and home |
| Instacart | US, Canada | Grocery basket moments |
| noon | GCC, Egypt | Regional marketplace reach |
| Carrefour | Europe, GCC and more | Grocery, in-store |
| Mercado Libre | Latin America | Regional e-commerce leader |
| Flipkart | India | Large-scale e-commerce |

## How to choose and split budget

1. **Follow your sales**: start where your products already sell.
2. **Test with sponsored products** before buying display or off-site.
3. **Compare on incremental results**, not platform-reported ROAS alone.
4. **Watch fragmentation**: every extra network adds reporting work. Consolidate measurement where you can.

Use our [ROAS calculator](/buy-side/calculators/roas) and [TACoS calculator](/buy-side/calculators/tacos) to compare networks on the same basis.

## FAQs

### Do I need a different team for each network?

Not necessarily, but each network has its own tools and rules. An agency can manage several networks with consistent reporting.

### Which network is best in the GCC?

For most brands, noon and Carrefour, plus Amazon in the UAE and Saudi Arabia where available, depending on where your products sell.

## Plan your retail media mix

Read [what is retail media](/blog/what-is-retail-media), see our [retail media service](/services/retail-media), or [request a proposal](/contact).
`,

  "what-is-programmatic-dooh": `
Programmatic digital out-of-home (pDOOH) is the automated buying of ads on digital screens in public places: roadside billboards, malls, airports, transit, gyms and lifts. Instead of booking fixed weeks on fixed panels, you buy impressions on screens by audience, location and time, with the flexibility of digital.

## How it differs from traditional out-of-home

| | Traditional OOH | Programmatic DOOH |
|---|---|---|
| Buying | Fixed panels for fixed periods | Impressions on chosen screens and times |
| Flexibility | Booked weeks in advance | Start, stop and change creative fast |
| Targeting | Location only | Location, time, audience data and triggers |
| Measurement | Estimated audience | Impressions, plus footfall and lift studies |

## How programmatic DOOH works

1. **Media owners** connect their digital screens to supply platforms.
2. Each screen shows ads in a loop, and each ad play is sold as one or more **impressions**, based on the estimated audience in front of the screen at that time.
3. **Buyers** use DSPs or specialist DOOH platforms, such as Vistar Media, to choose screens and bid.
4. Creative plays when the conditions you set are met.

## Targeting and triggers

- **Location**: choose screens near stores, competitors or points of interest.
- **Time of day and day of week**: show breakfast offers in the morning and evening offers on the way home.
- **Audience data**: mobile location data can show which screens your audience tends to pass.
- **Triggers**: switch creative based on weather, temperature, live sport scores, traffic or stock levels.

## What it costs

DOOH is usually priced on CPM, based on estimated impressions. Prices vary by city and screen type: premium landmark screens and airports cost more, local screens less. See [billboard advertising costs](/blog/billboard-advertising-cost), and use the [cost per play calculator](/buy-side/calculators/cost-per-play) and [total plays calculator](/buy-side/calculators/total-plays) to plan.

## How impressions are counted

A single ad play on a busy screen can reach many people. Media owners apply an **audience multiplier** to turn one play into estimated impressions. Ask how each owner calculates it, and use our [audience multiplier calculator](/buy-side/calculators/audience-multiplier) to compare.

## Measuring results

- **Impressions and plays** by screen and time.
- **Footfall**: whether people exposed to screens later visited stores.
- **Brand lift** studies.
- **Online uplift**: search and site traffic in areas near the screens.

Read [how to measure DOOH](/blog/how-to-measure-dooh) for detail.

## When to use programmatic DOOH

- Retail and restaurant brands driving store visits.
- Launches needing city-wide visibility fast.
- Campaigns that benefit from context, such as weather or time.
- Multi-city campaigns needing one place to buy and report.

## Combine DOOH with mobile and CTV

DOOH works well with other channels: reach people on screens near your stores, then retarget mobile devices seen in those areas where privacy rules allow, and back it up with CTV at home.

## FAQs

### Can I buy famous landmark screens programmatically?

Some, yes, though many premium screens are still sold direct or through programmatic guaranteed deals.

### How fast can a DOOH campaign go live?

Programmatic campaigns can often launch within days, once creative is approved by media owners.

## Plan a DOOH campaign

See our [digital out-of-home service](/services/dooh) or [request a proposal](/contact).
`,

  "billboard-advertising-cost": `
Billboard prices vary enormously by city, location, size and whether the board is classic or digital. This guide gives typical ranges for Dubai, London and New York, explains what drives the price and shows how programmatic DOOH changes the maths.

## How billboards are priced

- **Classic (static) billboards** are usually sold by the **week or month** per panel, often in packages.
- **Digital billboards** show several advertisers in rotation; you buy a **share of time** or a number of plays.
- **Programmatic DOOH** is bought on **CPM**, by estimated impressions, with no fixed booking period.

## Typical costs by city

These are broad indications only. Actual rates depend on the media owner, location, season, size and negotiation.

### Dubai

- **Premium roadside on Sheikh Zayed Road and key highways**: among the most expensive boards in the region, often tens of thousands of dollars per month for large-format sites.
- **Mall and airport digital screens**: priced per week or by share of time, with Dubai International Airport and premium malls at the top.
- **Programmatic DOOH CPMs**: commonly moderate compared with Western capitals, rising for premium screens.

### London

- **Roadside 48-sheet and digital roadside**: from a few hundred pounds per panel per week for local sites to many thousands for prime positions.
- **Iconic screens, such as large landmark sites**: premium, often sold for short, high-impact bursts.
- **Transport**, such as the Underground and rail stations: packages by network and audience.

### New York

- **Times Square and other iconic screens**: some of the most expensive outdoor placements in the world, especially for short spectacular bookings.
- **Roadside and street furniture across the boroughs**: far lower per panel, bought in packages.
- **Programmatic DOOH**: CPMs vary widely by venue and audience.

## What drives the price

- **Location and traffic**: more people passing means a higher price.
- **Size and visibility**: large, unobstructed sites cost more.
- **Exclusivity**: a static board shows only your ad; a digital screen shares time.
- **Season and events**: holiday seasons, Ramadan, major sport and expos push prices up.
- **Production costs** for static boards, which can add materially to the total.

## How programmatic DOOH changes the maths

With programmatic DOOH you pay only for impressions delivered at the times and places you choose. That means:

- No need to book a whole month to test a city.
- Lower minimums, so smaller brands can access premium screens.
- Spend can follow the audience: morning commutes, weekends or weather triggers.

Plan with our [cost per play calculator](/buy-side/calculators/cost-per-play), [total plays calculator](/buy-side/calculators/total-plays) and [GRP calculator](/buy-side/calculators/grps), and read [what is programmatic DOOH](/blog/what-is-programmatic-dooh).

## How to get more for your budget

1. **Mix iconic and local**: a few hero sites for impact plus many local screens for frequency.
2. **Buy by daypart**: avoid paying for hours your audience isn't around.
3. **Use simple creative**: one message, big type, a strong brand.
4. **Measure**: footfall, brand lift and search uplift; see [how to measure DOOH](/blog/how-to-measure-dooh).

## FAQs

### Is digital cheaper than static?

Per week, often yes, because you share the screen. Per impression, it depends on the site and how many advertisers are in the loop.

### Can I run a billboard for one day?

On many digital screens, yes, especially through programmatic DOOH.

## Get an out-of-home quote

We plan classic, digital and programmatic out-of-home in Dubai, London, New York and many other cities. See our [DOOH service](/services/dooh) or [request a proposal](/contact).
`,
};
