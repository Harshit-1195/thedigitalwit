// Post bodies, batch 6: targeting (26–27) and measurement (28–30).
export const BODIES_6: Record<string, string> = {
  "cookieless-advertising": `
Third-party cookies have powered online targeting and measurement for decades. They are now blocked by default in Safari and Firefox, limited by privacy laws, and increasingly unreliable even where they still work. Cookieless advertising means targeting and measuring without depending on them.

## Where cookies stand

- **Safari and Firefox** block third-party cookies by default.
- **Chrome** still supports them, after Google dropped its plan to remove them, but many users browse with restrictions and consent rules limit their use.
- **In apps**, there are no cookies; mobile advertising IDs are increasingly restricted, especially on iOS.
- **Privacy laws** such as GDPR require consent for most tracking. See [privacy rules for advertisers](/blog/privacy-laws-for-advertisers).

The practical result: a growing share of your audience can't be tracked with third-party cookies, whatever Chrome does.

## 1. First-party data

Data people share with you directly is the most valuable asset in cookieless advertising:

- Customer and CRM lists, with consent.
- Website and app sign-ins.
- Newsletter subscribers and loyalty members.

Platforms such as Google, Meta, LinkedIn and Amazon can match hashed first-party data to reach those people or build lookalikes, without sharing raw data.

## 2. Contextual targeting

Contextual targeting places ads next to relevant content, judged by the words, images and video on the page. It needs no personal data and works everywhere. Modern contextual tools understand meaning and sentiment, not just keywords, so they are far more precise than older keyword lists. Try our free [Contextual Signal tool](/contextual-signal) to see what people are reading about any topic.

## 3. Retail and publisher data

Retailers and big publishers have large logged-in audiences. Their data powers targeting through retail media networks and private deals. See [what is retail media](/blog/what-is-retail-media).

## 4. Identity solutions and clean rooms

- **Universal IDs** use hashed emails or other consented signals to recognise people across sites that support them.
- **Data clean rooms** let two companies, such as a brand and a publisher, match their data securely and report overlaps without exposing individuals.

## 5. Modelled and aggregate measurement

Without user-level tracking, measurement shifts to methods that don't need it:

- **Marketing mix modelling**: see [MMM explained](/blog/marketing-mix-modeling-explained).
- **Incrementality tests**: see [incrementality testing](/blog/incrementality-testing).
- **Server-side tracking** and conversion APIs, which send consented conversion data directly to ad platforms.

## A cookieless checklist

1. Collect first-party data with clear value exchange and consent.
2. Set up server-side conversion tracking on your main platforms.
3. Test contextual targeting against audience targeting.
4. Use private deals and retail media for quality, data-rich inventory.
5. Add MMM or regular incrementality tests to your measurement plan.

## FAQs

### Will targeting get worse without cookies?

Some forms of cross-site tracking get harder, but contextual, first-party and platform-native targeting often perform as well or better, with fewer privacy risks.

### Does cookieless mean no personalisation?

No. It means personalisation based on consented first-party data and context rather than covert tracking.

## Future-proof your targeting

See our [precision and geotargeting page](/targeting) or [request a proposal](/contact) for a cookieless audit.
`,

  "account-based-advertising": `
In B2B, a purchase is rarely one person's decision. Several people, from users to finance to senior leaders, weigh in before a company buys. Account-based advertising targets the specific companies you want to win, and reaches the whole buying committee inside them.

## What account-based advertising is

It is the paid media side of account-based marketing (ABM). Instead of targeting broad audiences, you:

1. Choose a list of **target accounts**.
2. Reach the **people at those accounts** across channels.
3. Measure **engagement and pipeline at account level**, not just lead counts.

## Step 1: build your target account list

- Start with your **ideal customer profile**: industry, size, region, tech used and signs of fit.
- Add **intent data**: companies researching topics related to your product.
- Include **open opportunities and key customers** for expansion.
- Group accounts into tiers: a small number of top accounts with tailored messaging, and larger tiers with industry-level messaging.

## Step 2: map the buying committee

Typical roles:

- **Economic buyer**: approves the budget.
- **Champion**: drives the purchase internally.
- **Users**: will use the product day to day.
- **Technical and security reviewers.**
- **Procurement and finance.**

Each needs a different message: return on investment for finance, ease of use for users, security and integration for IT.

## Step 3: choose your channels

- **LinkedIn**: company list targeting plus job function and seniority. See [LinkedIn ads for B2B](/blog/linkedin-ads-for-b2b).
- **Programmatic display and video**: account-based targeting through DSPs and B2B data providers, using IP and firmographic data.
- **Microsoft Advertising**: search ads with LinkedIn profile targeting.
- **CTV and audio**: for awareness among senior decision-makers, with company-level targeting where available.
- **Events and geofencing**: reach attendees at industry events. See [geofencing marketing](/blog/geofencing-marketing).

## Step 4: sequence the messages

1. **Awareness**: a clear point of view on the problem you solve.
2. **Education**: guides, case studies and comparisons.
3. **Proof**: customer results and analyst views.
4. **Action**: a demo, assessment or consultation.

Retarget engaged people with the next stage, and keep ads running to accounts with open deals so the whole committee keeps seeing you.

## Step 5: measure what matters

- **Account reach**: share of target accounts reached.
- **Account engagement**: accounts showing rising activity.
- **Pipeline from target accounts** and win rate.
- **Deal velocity and size** compared with non-targeted accounts.

Cost per lead can be misleading in ABM. Track cost per engaged account and cost per opportunity instead, using our [CPL calculator](/buy-side/calculators/cpl) as a starting point.

## Common mistakes

- Target lists that are too large to personalise, or too small to deliver.
- Generic creative that ignores the account's industry and role.
- No sales alignment, so engaged accounts get no follow-up.

## FAQs

### How many accounts should we target?

It depends on deal size and budget. Many programmes start with tiers of 25, 250 and a few thousand accounts.

### Is ABM only for big companies?

No. Smaller B2B firms often benefit most, because focus stops budget being spread too thin.

## Plan an ABM programme

See our [growth marketing service](/services/growth-marketing) and [targeting page](/targeting), or [request a proposal](/contact).
`,

  "advertising-metrics-glossary": `
Advertising has its own alphabet. This glossary explains the core metrics, with formulas and examples, so you can read reports, compare channels and set targets with confidence. Each metric links to a free calculator.

## Cost metrics

### CPM: cost per mille

The cost of 1,000 impressions. **CPM = cost ÷ impressions × 1,000.** Spend $500 for 100,000 impressions and CPM is $5. Used for awareness and to compare channel prices. [CPM calculator](/buy-side/calculators/cpm).

### vCPM: viewable CPM

The cost of 1,000 viewable impressions. A $4 CPM with 50% viewability is an $8 vCPM. [vCPM calculator](/buy-side/calculators/vcpm).

### CPC: cost per click

**CPC = cost ÷ clicks.** Spend $500 for 250 clicks and CPC is $2. [CPC calculator](/buy-side/calculators/cpc).

### CPV and CPCV: cost per view and per completed view

What you pay for each video view, or each view watched to the end. [CPCV calculator](/buy-side/calculators/cpcv).

### CPL: cost per lead

**CPL = cost ÷ leads.** Spend $2,000 for 40 leads and CPL is $50. [CPL calculator](/buy-side/calculators/cpl).

### CPA: cost per acquisition

**CPA = cost ÷ conversions**, where a conversion is the action you care about, such as a purchase or sign-up. [CPA calculator](/buy-side/calculators/cpa).

### CPI: cost per install

**CPI = cost ÷ app installs.** [CPI calculator](/buy-side/calculators/cpi).

## Engagement metrics

### CTR: click-through rate

**CTR = clicks ÷ impressions × 100.** 250 clicks from 100,000 impressions is a 0.25% CTR. [CTR calculator](/buy-side/calculators/ctr).

### Conversion rate

**Conversion rate = conversions ÷ clicks (or visits) × 100.** [Conversion rate calculator](/buy-side/calculators/cvr).

### Engagement rate

Interactions (likes, comments, shares, saves) divided by impressions or followers. [Engagement rate calculator](/buy-side/calculators/engagement-rate).

### VCR: video completion rate

The share of video starts watched to the end. [VCR calculator](/buy-side/calculators/vcr).

## Reach metrics

### Reach and frequency

**Reach** is the number of unique people or households who saw the ad. **Frequency** is the average number of times each saw it. **Impressions = reach × frequency.** [Frequency calculator](/buy-side/calculators/frequency).

### GRPs: gross rating points

**GRPs = reach (% of target audience) × frequency.** Common in TV and out-of-home planning. [GRP calculator](/buy-side/calculators/grps).

### Share of voice

Your share of all ad impressions or mentions in your category. [Share of voice calculator](/buy-side/calculators/share-of-voice).

## Return metrics

### ROAS: return on ad spend

**ROAS = revenue ÷ ad spend.** $5,000 revenue from $1,000 spend is a ROAS of 5. [ROAS calculator](/buy-side/calculators/roas). See [what is a good ROAS](/blog/what-is-a-good-roas).

### ROI: return on investment

**ROI = (profit − cost) ÷ cost × 100.** Unlike ROAS, ROI uses profit, not revenue. [ROI calculator](/buy-side/calculators/roi).

### LTV: customer lifetime value

The total profit or revenue a customer brings over their relationship with you. [LTV calculator](/buy-side/calculators/ltv).

### ACoS and TACoS

Retail media cost ratios. See [ACoS vs TACoS vs ROAS](/blog/acos-vs-tacos-vs-roas).

## Quality metrics

### Viewability

The share of impressions that met the viewability standard, such as at least half the ad on screen for one second for display. [Viewability rate calculator](/buy-side/calculators/viewability-rate).

### IVT: invalid traffic

The share of impressions from bots or fraud. [IVT rate calculator](/buy-side/calculators/ivt-rate). See [viewability and invalid traffic](/blog/viewability-and-invalid-traffic).

## Which metric should you use?

| Goal | Primary metrics |
|---|---|
| Awareness | Reach, frequency, vCPM, brand lift |
| Consideration | CTR, engagement, CPCV, site visits |
| Leads | CPL, lead quality, cost per opportunity |
| Sales | CPA, ROAS, ROI, LTV |
| Apps | CPI, retention, cost per retained user |

## Run the numbers

Every calculator mentioned here is free on our [buy-side calculators page](/buy-side). For a plan built around the right metrics, [request a proposal](/contact).
`,

  "what-is-a-good-roas": `
"What is a good ROAS?" has no universal answer. A return on ad spend of 3 is excellent for one business and a loss for another. The right target depends on your margins, your costs and whether you are buying a one-off sale or a long-term customer.

## ROAS in one line

**ROAS = revenue from ads ÷ ad spend.** Spend $1,000, earn $4,000, and ROAS is 4 (or 400%). Try the [ROAS calculator](/buy-side/calculators/roas).

## Why there is no universal good ROAS

ROAS uses **revenue**, not profit. Two businesses with the same ROAS can have very different profits:

- A software company with 85% gross margin keeps most of each dollar of revenue.
- A grocery brand with 25% margin keeps far less.

At a ROAS of 3, the first is very profitable; the second loses money.

## Work out your break-even ROAS

Your **break-even ROAS** is the point where ad-driven revenue just covers the cost of the ads and the product:

**Break-even ROAS = 1 ÷ gross margin**

| Gross margin | Break-even ROAS |
|---|---|
| 80% | 1.25 |
| 60% | 1.67 |
| 50% | 2.0 |
| 40% | 2.5 |
| 25% | 4.0 |

Use our [break-even ROAS calculator](/buy-side/calculators/break-even-roas) with your own numbers. For a fuller picture, include shipping, payment fees, returns and agency fees in your margin.

## Set a target above break-even

Your target ROAS should sit above break-even by enough to cover overheads and deliver profit. A common approach:

1. Calculate break-even ROAS from contribution margin.
2. Add your desired profit margin on ad-driven sales.
3. Adjust for strategy: lower targets for new customers, higher for retargeting.

## New customers vs repeat customers

If customers buy again, the first sale isn't the whole story. A first-order ROAS below break-even can be worth it if **lifetime value** is high. For example, a subscription with a 6-month average life might justify a first-month ROAS of 1.

Estimate lifetime value with our [LTV calculator](/buy-side/calculators/ltv), and see [how to set a marketing budget](/blog/how-to-set-a-marketing-budget) for CAC payback.

## Different targets for different campaigns

- **Brand search and retargeting**: high ROAS, but much of it would have happened anyway.
- **Prospecting**: lower ROAS, but brings new customers.
- **Awareness channels such as CTV and DOOH**: low direct ROAS; measure with lift and incrementality.

Setting one ROAS target for everything pushes budget toward retargeting and starves growth.

## Platform ROAS vs real ROAS

Platform-reported ROAS often overstates results, because each platform claims credit for sales that other channels or organic demand also drove. Check:

- **Blended ROAS**: total revenue ÷ total ad spend across all channels.
- **Incremental ROAS** from holdout tests. See [incrementality testing](/blog/incrementality-testing).

## FAQs

### Is a ROAS of 4 good?

It is profitable for businesses with gross margins above 25%, before other costs. Whether it is good depends on your margin and goals.

### Should I use ROAS or ROI?

ROAS is simpler for day-to-day optimisation. ROI, which uses profit, is better for judging whether marketing pays. See the [ROI calculator](/buy-side/calculators/roi).

## Set the right targets

We set ROAS targets from your margins and customer value. See our [media investment approach](/media-investment) or [request a proposal](/contact).
`,

  "marketing-mix-modeling-explained": `
Marketing mix modelling (MMM) uses statistics to estimate how much each marketing channel, and other factors such as price, seasonality and the economy, contributed to sales. It needs no cookies or user tracking, which is why it has made a big comeback.

## What MMM does

MMM looks at your history, usually two to three years of weekly data, and asks: when we spent more on a channel, what happened to sales, after accounting for everything else that was going on?

It produces:

- **Contribution**: how much of sales each channel drove.
- **ROI by channel**: the return on each dollar spent.
- **Response curves**: how returns change as spend rises, showing where a channel becomes saturated.
- **Budget recommendations**: how to re-allocate spend for better results.

## How it works, simply

1. **Collect data**: weekly sales, spend or impressions by channel, prices, promotions, seasonality, competitor activity and external factors.
2. **Model the effects**, including:
   - **Adstock**: the effect of advertising carries over into later weeks.
   - **Saturation**: each extra dollar in a channel delivers less than the last.
3. **Estimate** the contribution of each factor with regression or Bayesian methods.
4. **Validate** against holdout periods and experiments.
5. **Simulate** budget scenarios.

Try our free [Media Mix Model tool](/media-mix-model) to see how this works with your own data.

## What data you need

- At least **two years of weekly data**, ideally three.
- **Spend or impressions by channel**, consistently recorded.
- **Sales or conversions**, by week.
- **Control variables**: price changes, promotions, distribution, seasonality, holidays and major events.

## Strengths

- **Privacy-safe**: uses aggregate data, no user tracking.
- **All channels**: includes offline channels like TV, radio and out-of-home.
- **Strategic**: answers budget questions attribution can't.
- **Captures saturation and carryover.**

## Limitations

- **Needs history and variation**: if you always spend the same amount in a channel, the model can't learn its effect.
- **Not granular**: it guides channel budgets, not individual ads or keywords.
- **Correlation risk**: without experiments, models can mistake coincidence for cause.
- **Slow to update**: usually refreshed monthly or quarterly.

## Make MMM more reliable

- **Calibrate with experiments**: use geo or holdout tests to anchor channel estimates. See [incrementality testing](/blog/incrementality-testing).
- **Vary spend deliberately** so the model has something to learn from.
- **Keep data clean and consistent.**

## MMM vs attribution

Attribution tracks individual journeys and gives fast, detailed feedback for optimisation, but struggles with privacy limits and offline channels. MMM gives a strategic, privacy-safe view of all channels. Most mature advertisers use both, with experiments to keep them honest. Read [attribution vs MMM vs incrementality](/blog/attribution-vs-mmm-vs-incrementality).

## FAQs

### Is MMM only for big brands?

Open-source tools have made MMM much more accessible, though you still need enough history and spend variation.

### How often should MMM be updated?

Quarterly is common, with monthly refreshes for larger advertisers.

## Get an MMM-informed plan

We use MMM and experiments to guide budgets. See our [media investment approach](/media-investment) or [request a proposal](/contact).
`,
};
