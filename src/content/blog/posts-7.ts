// Post bodies, batch 7: measurement (31–35).
export const BODIES_7: Record<string, string> = {
  "incrementality-testing": `
Incrementality testing answers the most important question in advertising: **would these sales have happened without the ads?** Platform reports show what happened after people saw ads. Incrementality tests show what happened **because** of them.

## Why platform reports aren't enough

Ad platforms take credit for conversions by people who saw or clicked an ad. But many of those people would have bought anyway: loyal customers, people who already searched your brand, or shoppers who were retargeted after deciding to buy. Without a control group, you can't separate cause from coincidence.

## The core idea: test vs control

Split your audience or markets into:

- **Test group**: sees the ads.
- **Control group**: doesn't see the ads, or sees a neutral ad.

**Incremental lift = (test result − control result) ÷ control result.**

If the test group converts at 2.4% and control at 2.0%, lift is 20%. Only that extra 0.4 percentage points was caused by the ads.

## Types of incrementality test

### Conversion lift studies

Offered by Meta, Google and other platforms. The platform randomly holds out a share of your target audience from seeing ads and compares conversions. Easy to run, but limited to that platform.

### Geo tests

Run ads in some regions and not in matched others, then compare sales. Geo tests work for any channel, including CTV, DOOH and audio, and use your own sales data. They need regions that behave similarly and enough volume to detect differences.

### Holdout tests

Keep a random share of your customer list or audience out of all campaigns for a period, then compare.

### PSA or ghost-ad tests

The control group sees an unrelated ad, such as a public service message, or the platform logs when your ad would have been shown. This controls for the act of being targeted.

## How to design a good test

1. **One clear question**, such as "Does CTV drive incremental site visits in Saudi Arabia?"
2. **A primary metric** decided in advance: sales, sign-ups or visits.
3. **Enough sample size** to detect the effect you care about.
4. **Long enough duration** to capture delayed effects, often four to eight weeks.
5. **Clean separation**, so control areas don't receive the same campaign through other channels.
6. **A decision rule set in advance**: what result will change budget?

## Using results

- Compute **incremental ROAS** and **incremental CPA**, and compare with platform-reported figures. The gap shows how much platform reporting over-credits.
- Feed results into your **marketing mix model** to calibrate it. See [MMM explained](/blog/marketing-mix-modeling-explained).
- Re-test periodically, because effects change with creative, season and competition.

Calculate the numbers with our [ROAS calculator](/buy-side/calculators/roas) and [CPA calculator](/buy-side/calculators/cpa).

## Common mistakes

- Tests too small or too short to give a clear answer.
- Changing creative or budgets mid-test.
- Matching regions badly, so differences reflect the market, not the ads.

## FAQs

### How often should we test?

Test your biggest channels at least once or twice a year, and test new channels before scaling.

### Can small advertisers run incrementality tests?

Yes. Platform lift studies and simple geo tests work with moderate budgets, though results may be less precise.

## Measure what's real

Read [attribution vs MMM vs incrementality](/blog/attribution-vs-mmm-vs-incrementality), see our [media investment approach](/media-investment), or [request a proposal](/contact).
`,

  "attribution-vs-mmm-vs-incrementality": `
Marketers have three main ways to measure what advertising achieves: **attribution**, **marketing mix modelling (MMM)** and **incrementality testing**. Each answers a different question. Trusting only one leads to bad budget decisions; using them together gives a reliable picture.

## Attribution

Attribution assigns credit for a conversion to the touchpoints a person interacted with before converting.

- **Last-click** gives all credit to the final click.
- **Multi-touch** spreads credit across several touchpoints using rules or data-driven models.

**Answers**: which ads, keywords and audiences are associated with conversions, day to day.

**Strengths**: fast, granular, useful for in-platform optimisation.

**Weaknesses**: struggles with privacy limits, cross-device journeys and offline channels; over-credits retargeting and branded search; shows correlation, not cause.

## Marketing mix modelling

MMM uses statistics on aggregate historical data to estimate how each channel contributed to sales, controlling for price, seasonality and other factors. See [MMM explained](/blog/marketing-mix-modeling-explained).

**Answers**: how should we split budget across channels, and where does each channel saturate?

**Strengths**: privacy-safe, covers online and offline channels, strategic.

**Weaknesses**: needs history and spend variation, not granular, can confuse correlation with cause without calibration.

## Incrementality testing

Controlled experiments compare people or regions exposed to ads with a control group that isn't. See [incrementality testing](/blog/incrementality-testing).

**Answers**: did this campaign cause extra sales, and how many?

**Strengths**: the closest thing to proof of cause and effect.

**Weaknesses**: takes time and budget, measures one thing at a time, results apply to the conditions tested.

## Side by side

| | Attribution | MMM | Incrementality |
|---|---|---|---|
| Main question | What's associated with conversions? | How to allocate budget? | What did the ads cause? |
| Speed | Real time | Monthly or quarterly | Weeks per test |
| Granularity | Ad and keyword | Channel | Campaign or channel |
| Offline channels | Weak | Strong | Strong with geo tests |
| Privacy resilience | Weak | Strong | Strong |
| Proves cause | No | Not on its own | Yes |

## How to use them together

1. **Use incrementality tests as the ground truth** for your biggest channels.
2. **Calibrate MMM with those test results**, so channel estimates reflect real cause and effect.
3. **Use MMM for budget allocation** across channels each quarter.
4. **Use attribution for daily optimisation** within channels, adjusted by the incrementality factors you have measured.

For example, if tests show retargeting is only 30% incremental, discount its attributed conversions accordingly when comparing it with prospecting.

## Signs your measurement is off

- Retargeting and brand search always look like your best channels.
- Platform-reported conversions add up to more than your actual sales.
- Cutting a "high ROAS" channel doesn't reduce sales.

## FAQs

### Which is most accurate?

Incrementality testing is the most reliable for cause and effect, but it can't measure everything at once. The combination is most accurate overall.

### Do small businesses need all three?

Start with sensible attribution and simple holdout or geo tests. Add MMM as spend and channel count grow.

## Build a measurement framework

Try our free [Media Mix Model tool](/media-mix-model), use the [ROI calculator](/buy-side/calculators/roi), or [request a proposal](/contact) for a measurement plan.
`,

  "viewability-and-invalid-traffic": `
Not every impression you pay for is seen by a real person. Some ads load below the fold and are never scrolled to. Some are served to bots. **Viewability** and **invalid traffic (IVT)** measure these problems, and verification tools help you avoid paying for them.

## What viewability means

An impression is **viewable** when the ad had a reasonable chance to be seen. The widely used industry standards are:

- **Display**: at least 50% of the ad's pixels on screen for at least one continuous second.
- **Video**: at least 50% of the player on screen for at least two continuous seconds.

Larger display formats have a stricter standard of 30% of pixels for one second.

**Viewability rate = viewable impressions ÷ measured impressions × 100.** Try the [viewability rate calculator](/buy-side/calculators/viewability-rate).

## What good viewability looks like

Rates vary by format and supply. Many buyers aim for 70% or more on display and higher on video, and treat low-viewability placements as a reason to exclude or renegotiate. Remember that viewable doesn't mean viewed; it means the opportunity existed.

## Pay for viewable impressions: vCPM

If you buy on CPM, low viewability means the real price per viewable impression is much higher. A $3 CPM at 40% viewability is a $7.50 viewable CPM. Compare deals on vCPM with our [vCPM calculator](/buy-side/calculators/vcpm).

## What invalid traffic means

Invalid traffic covers impressions and clicks not from genuine human interest:

- **General invalid traffic (GIVT)**: known bots, crawlers and data-centre traffic, filtered using lists.
- **Sophisticated invalid traffic (SIVT)**: deliberate fraud, such as bot networks mimicking humans, hidden ads, ad stacking, domain spoofing and hijacked devices.

**IVT rate = invalid impressions ÷ total impressions × 100.** Try the [IVT rate calculator](/buy-side/calculators/ivt-rate).

## How verification works

Verification partners such as DoubleVerify and Integral Ad Science measure viewability, IVT and brand safety. They can:

- **Pre-bid**: avoid buying impressions likely to be fraudulent, unviewable or unsafe.
- **Post-bid**: monitor and block ads from serving in bad environments, and report.

Most DSPs integrate these tools directly.

## How to improve viewability and cut IVT

1. **Use inclusion lists** of quality publishers, not just exclusion lists.
2. **Buy through private deals** and authorised sellers; check ads.txt and sellers.json.
3. **Apply pre-bid viewability and IVT filters** in your DSP.
4. **Prefer above-the-fold and in-view formats**, such as in-article video.
5. **Review placement reports** regularly and exclude poor sites and apps.
6. **Practise supply path optimisation** to avoid low-quality resellers.

## Brand safety and suitability

Verification also checks the content around your ads, blocking unsafe categories and matching your brand's own suitability standards. Overly broad keyword blocking can, however, block good news content and reduce reach, so tune it carefully.

## FAQs

### Is 100% viewability possible?

Rarely across scale. Very high viewability often means fewer available impressions and higher prices.

### Do I get refunds for invalid traffic?

Many platforms credit general invalid traffic automatically. For sophisticated fraud, terms vary; make IVT standards part of your agreements.

## Protect your media budget

Read [what is programmatic advertising](/blog/what-is-programmatic-advertising), see our [programmatic service](/services/programmatic), or [request a proposal](/contact).
`,

  "brand-lift-studies": `
Awareness campaigns rarely produce clicks, so how do you know they worked? **Brand lift studies** measure changes in how people think about your brand after seeing your ads, by comparing people who were exposed with people who weren't.

## How brand lift studies work

1. During a campaign, a sample of people who **saw your ads** and a matched **control group** who didn't are shown a short survey.
2. Both groups answer the same questions.
3. The difference in answers is the **lift** caused by the campaign.

**Lift = exposed result − control result.** If 32% of the exposed group recall your brand versus 25% of control, absolute lift is 7 points, a relative lift of 28%.

## What brand lift measures

- **Ad recall**: do people remember seeing an ad for your brand?
- **Awareness**: have they heard of your brand?
- **Consideration**: would they consider buying from you?
- **Favourability**: do they have a positive view?
- **Purchase intent**: do they plan to buy?
- **Message association**: do they link your key message to your brand?

Choose one or two primary metrics that match your campaign goal.

## Where to run studies

- **Platform studies**: Google, YouTube, Meta, TikTok, LinkedIn and others offer built-in brand lift, sometimes free above a spend threshold.
- **Independent studies**: research providers run cross-channel studies, useful for CTV, DOOH, audio and multi-platform campaigns.

## Sample size matters

Brand lift needs enough survey responses in both groups to detect a real difference. Small campaigns may not qualify for platform studies or may produce inconclusive results. As a rule, bigger reach and longer flights give clearer results.

## Turn results into decisions

- **Compare creative**: which version drove more recall or consideration?
- **Compare channels**: which gave the most lift per dollar? Calculate **cost per lifted person**: spend divided by the number of people whose answer changed.
- **Check frequency**: does lift keep rising with more exposures, or plateau? Use the [frequency calculator](/buy-side/calculators/frequency).
- **Check audiences**: which groups moved most?

## Brand lift and sales

Brand lift shows changes in attitudes, which tend to lead sales over time. Combine it with incrementality tests and MMM to connect awareness to revenue. See [attribution vs MMM vs incrementality](/blog/attribution-vs-mmm-vs-incrementality).

## Common mistakes

- Measuring too many questions, which weakens each result.
- Testing campaigns too small to reach significance.
- Treating platform studies as directly comparable across platforms; methods differ.

## FAQs

### How long should a brand lift study run?

Usually the length of the campaign, with a minimum of a few weeks to collect enough responses.

### What is a good lift?

It depends on category, brand maturity and metric. Ad recall typically lifts more than purchase intent. Compare against your own benchmarks over time.

## Measure your awareness campaigns

See our [connected TV](/services/ctv) and [DOOH](/services/dooh) services, which are often measured with brand lift, or [request a proposal](/contact).
`,

  "how-to-set-a-marketing-budget": `
How much should you spend on marketing? There is no single right number, but there are sound ways to work it out. This guide covers three practical methods, the percentage of revenue, CAC payback and lifetime value, with worked examples.

## Method 1: percentage of revenue

Many companies set marketing as a share of revenue. Benchmarks vary widely by industry and stage:

- **Established companies** often spend a single-digit to low double-digit percentage of revenue.
- **Growth-stage companies**, especially in software and D2C, often spend much more to win market share.

**Example**: a company with $10 million in revenue budgeting 8% spends $800,000 a year, including media, people, tools and agencies.

**Pros**: simple, easy to defend.
**Cons**: backward-looking; it cuts spend when growth is needed and doesn't link spend to returns.

## Method 2: CAC payback

**Customer acquisition cost (CAC)** is total sales and marketing cost divided by new customers won. **Payback** is how many months of gross margin it takes to recover CAC.

**Payback months = CAC ÷ (monthly revenue per customer × gross margin).**

**Example**: CAC is $600, a customer pays $100 a month at 75% margin. Monthly margin is $75, so payback is 8 months.

Set your budget by deciding the payback you can afford, often 6–18 months for subscription businesses, then work out how many customers you can buy at that CAC. Use our [CPA calculator](/buy-side/calculators/cpa) to model acquisition costs.

## Method 3: lifetime value

**Lifetime value (LTV)** is the total gross profit a customer brings over their relationship. A common guide is an **LTV to CAC ratio of about 3 to 1**.

**Example**: customers stay 24 months on average at $75 monthly margin, so LTV is $1,800. At a 3:1 ratio, you can afford a CAC of up to $600.

Estimate LTV with our [LTV calculator](/buy-side/calculators/ltv) and cohort returns with the [cohort ROI calculator](/buy-side/calculators/cohort-roi).

## Combine the methods

1. **Start from unit economics**: what can you afford to pay for a customer?
2. **Estimate how many customers** each channel can deliver at that cost.
3. **Sense-check against a percentage of revenue** and cash flow.
4. **Reserve 10–20% for testing** new channels and creative.

## Split the budget

- **Working media**: the money that buys ads. Track how much reaches real impressions with the [working media calculator](/buy-side/calculators/working-media).
- **Creative and production.**
- **Tools, data and measurement.**
- **People and agency fees.**

Within media, balance demand capture and demand creation. See [lead generation vs demand generation](/blog/lead-generation-vs-demand-generation).

## Review and re-allocate

Budgets shouldn't be set once a year and forgotten:

- **Monthly**: shift spend between campaigns based on cost per result.
- **Quarterly**: re-allocate between channels using MMM and test results. See [MMM explained](/blog/marketing-mix-modeling-explained).
- **Annually**: reset targets based on margins, LTV and growth goals.

## FAQs

### What if we can't measure LTV yet?

Use conservative assumptions, such as first-year margin only, and update as data builds.

### Should we cut marketing in a downturn?

Cutting demand creation too deeply often raises acquisition costs later. Protect efficient channels and keep a base level of brand investment.

## Plan your media investment

See our [media investment approach](/media-investment) or [request a proposal](/contact) for a budget plan built on your unit economics.
`,
};
