# Search keywords

Checked 24 December 2026. US, English, unless noted.

**How to read the numbers.** Volumes are Google Ads averages per month (via DataForSEO). Google rounds them into buckets and often merges close variants, so treat them as sizes, not counts. "–" means Google reports too little data. General phrases (such as "desmos histogram") include people who aren't in AP Statistics.

**Why this matters if the link comes from a teacher.** Ranking on Google isn't the goal. The keywords are still useful for three things: page titles, the words a search box on the site would need to understand, and which tasks to build first.

## What students type, by task

| Task | On the TI-Nspire | On Desmos | Any calculator / TI-84 |
|---|---|---|---|
| Standard deviation, 1-variable stats | ti nspire standard deviation 50 · how to find standard deviation on ti nspire cx ii 40 | how to find standard deviation on desmos **720** · desmos standard deviation 390 | how to find standard deviation on ti 84 1,600 · sx vs sigma x 170 |
| Linear regression | ti nspire linear regression 40 | desmos linear regression **1,900** | not checked |
| Normal probability | normal distribution 20 · normalcdf ti nspire 10 | desmos normal distribution 210 · how to do normalcdf on desmos 40 (110 in November) | normalcdf 2,900 · how to use normalcdf 170 |
| Inverse normal | invnorm ti nspire 10 | autocomplete only: "desmos inverse normal cdf" | invnorm 880 · normalcdf vs invnorm, when to use 90 |
| Binomial | binomcdf ti nspire 10 · binompdf ti nspire 10 | desmos binomial distribution 90 · binomcdf on desmos 20 | binomcdf 880 · **binompdf vs binomcdf 880** · when to use which 140 · binomcdf at least 20 |
| Boxplot | – | desmos box plot 320 | box plot ti 84 90 |
| Histogram | 10 | desmos histogram 320 | not checked |
| Confidence interval | 10 | 30 | not checked |
| t test | 10 | 30 | not checked |
| Chi-square | 20 | 30 | not checked |

All the TI-Nspire statistics phrases together come to roughly 500 searches a month. That is my own sum, and merged variants may be counted twice.

## Whole-course searches

| Phrase | Average | Peak | What the searcher wants |
|---|---|---|---|
| ap stats score calculator | 8,100 | 60,500 (May) | A score predictor |
| ap stats calculator | 4,400 | 40,500 (May) | Mostly a score predictor (checked the results page) |
| ap stats formula sheet | 22,200 | | The formula sheet |
| ap stats cheat sheet | 720 | 4,400 (May) | One page of everything |
| ap stats calculator cheat sheet | 110 | 720 (May) | Calculator commands on one page |
| ap stats calculator functions | 90 | 590 (May) | Which command does what |
| ap stats desmos | 90 | 320 (May) | A guide, and whether Desmos is allowed |
| ti nspire cx ii | 8,100 | August–September | The device |
| ti nspire vs ti 84 | 260 | 590 (August) | Buying advice |

**The name problem.** "AP stats calculator" means "predict my score" to most people. The repository and web address use `ap-stats-calculator`. A student given the link will be fine, but a student who later tries to find it by searching that phrase will not.

## How they phrase it

From Google autocomplete.

**TI-Nspire:** "how to do binomcdf on ti nspire", "inverse binomial ti nspire", "sample standard deviation on ti nspire", "ti nspire standard deviation symbol", "ti nspire fraction to decimal", "ti nspire decimal mode", "ti nspire 2 sample t test", "ti nspire normal probability plot", "ap stats ti nspire cheat sheet".

**Desmos:** "how to do normalcdf on desmos", "how to calculate normal cdf on desmos", "desmos sample standard deviation", "desmos population standard deviation", "desmos standard deviation shortcut", "desmos parallel box plot", "desmos double box plot", "desmos frequency histogram", "desmos random seed", "desmos random list", "desmos p value", "ap stats desmos guide", "ap stats desmos hacks", "does ap stats allow desmos".

Two patterns stand out:

1. **Students use TI-84 names everywhere.** They ask how to do "normalcdf" and "binomcdf" on Desmos, which calls them `normaldist` and `binomialdist`. TI-Nspire calls the first one `normCdf`.
2. **They ask "which one?" as often as "which keys?"** Sx or σx, pdf or cdf, normalcdf or invNorm, "at least" or "at most".

## Words a search box should understand

The site has no search box yet. If one is added, it should handle these.

| Student types | Send them to |
|---|---|
| normalcdf, normal cdf, normcdf, area under curve, z score to probability | Normal probability |
| invnorm, inverse normal, percentile, find z from area | Inverse normal |
| binomcdf, at least, at most, more than, fewer than, inverse binomial | Binomial, a range |
| binompdf, exactly | Binomial, one value |
| standard deviation, sx, sigma x, sample or population, 1 var stats, five number summary, mean, IQR | One-variable statistics |
| parallel box plot, double box plot, compare box plots | Side-by-side boxplots |
| fraction to decimal, float, decimals, rounding | Decimals |
| randint, random number, seed, simple random sample | Random numbers |

## When they search

- "TI-Nspire" peaks in August–October.
- "normalcdf" and similar peak in December–February and April–May, then collapse in June–August.
- "AP Stats" peaks in April–May, and the May peak has grown every year (Google Trends index 10 in 2022, 28 in 2026).

## Where the numbers come from

- Volumes and results pages: DataForSEO (Google Ads and Google Search data)
- Seasonality: DataForSEO monthly figures and Google Trends, US, five years
- Phrasing: Google autocomplete
- YouTube: vidIQ. Every TI-Nspire statistics phrase is under 750 searches a month there, against about 43,000 for "ap statistics".
