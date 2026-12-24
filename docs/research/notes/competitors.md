# Existing help for AP Statistics on the TI-Nspire CX II (and Desmos)

**Every source below was checked on 2026-12-24.** A date in brackets after a link is the page's own date.

**Focus:** the site is mainly for one teacher to send to students, so this weighs what a teacher could send today more than search ranking. Backlinks were dropped for the same reason.

**Labels:** "Saw" means it was in the page text, PDF text or search result. "Infer" means my judgment.

## 1. Short version

- **Saw:** all 10 Google queries returned an AI Overview. YouTube fills much of the rest. I saw no plain, current, English "one task on the TI-Nspire" page ranking consistently.
- **Infer:** a list of menu steps is not a gap. Google's AI Overview, TI, the textbook publisher and several free sites already give those.
- **Saw:** free interactive and per-task Nspire sites exist. Dawnbridge is the closest in content; LivePhysics and Carey Math Lab are the closest in guided key pressing. None of the three is an AP Statistics guide.
- **Infer:** what is left is the combination: AP Statistics tasks, real CX II screens, every key, a no-hints retry, and the labeled line to write on the exam, with one link per task.
- **Saw:** our site does not deliver that yet. All 14 pages are `practiceOnly` with 0 steps, covering Units 1 and 2 (`content/pages/*.json`).
- **Infer:** Desmos is already much better served than the Nspire. A second free guide there would need a narrower purpose (section 8).

## 2. Google results

**Method.** DataForSEO organic results through Firecrawl, US, English, desktop, depth 10, run 2026-12-24. Some queries were run twice, two minutes apart, and the results changed a lot, so treat the order as a snapshot. Some links came back as unresolved Google redirects; I identify those by title and site only. No query returned an item typed as a featured snippet. AI Overview text often did not load. PAA = "People also ask". Links below repeat the search; they will not reproduce the same results.

| Query | Features | Main results seen, roughly in order |
|---|---|---|
| [binomcdf ti nspire](https://www.google.com/search?q=binomcdf+ti+nspire&gl=us&hl=en) | AI Overview; video block and PAA in run 2 | Run 1: CK-12 videos, fditraglia.shinyapps.io, mathaigpt.com (TI-84), Scribd (TI-83/84), TI-84 YouTube. Run 2: pietromeloni.com, Reddit, TI-Basic Developer, a small Nspire YouTube tutorial, louis.pressbooks (TI-83), nspiretips.com (Spanish), Math StackExchange |
| [normalcdf ti nspire](https://www.google.com/search?q=normalcdf+ti+nspire&gl=us&hl=en) | AI Overview; video block and PAA in run 1 | Run 1: probability-distribution.appspot.com, TI eGuide, TI Math Nspired, meinzeit.com handout, nspiretips.com (German), CliffsNotes. Run 2: two Nspire YouTube videos (25.9K and 60.8K views), tinspireapps.com PDF, Reddit, a TI activity, scientia-education.com |
| [invnorm ti nspire](https://www.google.com/search?q=invnorm+ti+nspire&gl=us&hl=en) | AI Overview; PAA and video block (TI-84) in run 1 | Run 1: dashcalculator.com, YouTube, Reddit r/vce, arabpsychology, visionvix, gmgolem.wordpress. Run 2: YouTube (some TI-84), casmusings.wordpress, TI reference guide |
| [how to find standard deviation on ti nspire](https://www.google.com/search?q=how+to+find+standard+deviation+on+ti+nspire&gl=us&hl=en) | AI Overview, PAA | TI eGuide "Statistics Input Descriptions", an IB playlist, a TI media page, an AP Stats 1.04 Nspire video (40+ views), TI-30/36/84 videos, mathspace.co |
| [ti nspire box plot](https://www.google.com/search?q=ti+nspire+box+plot&gl=us&hl=en) | AI Overview, video block, PAA, images | TI Box Plots activity, a 14-year-old YouTube video, TI Boxplots Introduction, TI eGuide, media4math |
| [ti nspire histogram](https://www.google.com/search?q=ti+nspire+histogram&gl=us&hl=en) | AI Overview, video block, PAA | TI-84 YouTube, an AP Stats bar chart video, TI Math Nspired Histograms, media4math |
| [ap statistics ti nspire](https://www.google.com/search?q=ap+statistics+ti+nspire&gl=us&hl=en) | AI Overview in run 1; PAA in run 2 | Run 1: YouTube, a TI activity, tinspirecx.com (sells programs). Run 2: YouTube, ticalc.org, Course Hero, a TI webinar, Scribd, Reddit r/APStudents |
| [ti nspire confidence interval](https://www.google.com/search?q=ti+nspire+confidence+interval&gl=us&hl=en) | AI Overview, video block | A YouTube playlist, TI activity and media pages, tinspirecx.com, casmusings |
| [ti nspire t test](https://www.google.com/search?q=ti+nspire+t+test&gl=us&hl=en) | Video block first (MaestasMath, Angie Teaches Math, MrCroweMaths, Ken Stirrat), AI Overview, PAA | TI t Test activity, Macmillan Technology Corner 26, TI, a playlist, arnes.si, Reddit r/IBO |
| [ti nspire random integer](https://www.google.com/search?q=ti+nspire+random+integer&gl=us&hl=en) | AI Overview, video block (mostly off topic), PAA, images | z-table.com, curiocalc.org, Reddit, mhsalg1.weebly, a Facebook post in Chinese, allcalc.org (Korean) |

**Infer**
- Overall winner: AI Overview, then YouTube. TI is strongest on box plot, histogram, confidence interval and t test.
- Weakest results: random integer, then invNorm.
- A student who searches "nspire" often lands on TI-84 help. A direct link from the teacher avoids that.

## 3. What a teacher could send today

| Resource | What it is | Good for | Weak spots | Free |
|---|---|---|---|---|
| [TPS 7e resources by unit](https://www.macmillanlearning.com/studentresources/highschool/hsbridgepage/TPS7e_ResourcesbyUnit.html) | Saw: about 30 TI-Nspire Technology Corner videos listed, from histograms to slope inference | Widest AP-ordered Nspire coverage found | Old nine-unit order; Nspire links sit among hundreds of others. I did not test that each opens without a login | Listing is open |
| [TPS 6e Nspire corners](https://www.macmillanlearning.com/studentresources/highschool/hsbridgepage/tps6e.html) | Saw: one short PDF per task plus a video | One printable task | 2018 screens; no exam line in the two I read | Yes |
| [HKIS teacher PDF](https://www.mathlore.net/files/TInspireCX_Skills_for_APstats.pdf) (2012/13) | Saw: a screenshot for each menu step; data entry, plots, normal, binomial | Closest printable match to our idea | Old OS screens; no practice or exam line in the parts I read | Yes |
| [Skew The Script](https://skewthescript.org/ap-statistics/binomial-distribution) | Saw: AP lessons with extra calculator videos; [its blog](https://skewthescript.org/blog/ap-statistics-expansion) says Desmos, NumWorks, TI-84 and Nspire for some lessons | Free, updated for the revised course | Only some lessons; video | Yes |
| [TI "6 Math Functions"](https://education.ti.com/en/bulletinboard/apstatstipsfornspire.html) (2021) | Saw: regression, normal, binomial, random variables, conditions, inference | Official overview | One long page; the steps are in videos | Yes |
| [Dawnbridge](https://www.dawnbridge.education/calculator/nspire) | Saw: one task per page with key locations and self-check questions | Fast single-task lookup on a CX II | IB, not AP | Yes |
| TPS 8e in Achieve | Saw: publisher says it has ["Desmos, TI, and NumWorks walkthroughs and videos"](https://www.bfwpub.com/high-school/us/product/The-Practice-of-Statistics-for-the-AP-Course/p/1319613284) | Students who already have it | Behind a login; I could not see inside | No, [$68.75 for 12 months](https://store.bfwpub.com/hs/us/product/The-Practice-of-Statistics-for-the-AP-Course-8th-Edition/p/1319613284) |

**How one teacher does it now (saw):** [an AP Stats class page](https://sites.google.com/lvjusd.org/mrsavillasghsapstatisticsclass/resources) posts a TPS 5e Nspire PDF and tells students to Google or YouTube the commands.

**Against our site today (infer)**
- We win on one clean link per task, no login, practice, and the exam line.
- We lose on instruction. Until walkthroughs ship, a student who does not know the keys still needs one of the resources above.
- We lose on coverage: no regression and no inference.
- We have no printable sheet. Several alternatives do.

**Ask the teacher first:** does the class have Achieve with TPS 8e? If yes, it may already include Nspire and Desmos walkthroughs, and our value drops to practice, the exam line and quick access.

## 4. How the existing guides are organised

For the landing page and site map. "Order" is what I saw; the last column is my judgment.

| Guide | Order | Lesson for us |
|---|---|---|
| [TPS 7e page](https://www.macmillanlearning.com/studentresources/highschool/hsbridgepage/TPS7e_ResourcesbyUnit.html) | **By unit**, then a mixed list of videos for all calculators | Matches the class, but slow if you only know the task |
| [TPS 6e page](https://www.macmillanlearning.com/studentresources/highschool/hsbridgepage/tps6e.html) | **By numbered corner**, in textbook order | A number means nothing without the book |
| [HKIS PDF](https://www.mathlore.net/files/TInspireCX_Skills_for_APstats.pdf) | **By skill**, data entry first | Setup before statistics is sensible |
| [Dawnbridge](https://www.dawnbridge.education/calculator/nspire) | **By task**, grouped Basics, Everyone, Reference; one-line description under each title | Clearest index found. Basics (keys, screens, settings, common mistakes) sit apart from the math |
| [LivePhysics](https://livephysics.com/tools/ti-nspire-cx-ii-calculator/) | **By topic of worked example**; a link can open one example at one step | Links to an exact step suit a teacher |
| [Carey Math Lab](https://careymathlab.com/calculator-lab) | **A numbered skill path** with a progress count, all on one screen | Good for working through, weaker for lookup |
| [TI "6 Math Functions"](https://education.ti.com/en/bulletinboard/apstatstipsfornspire.html) | **By function group** on one page | Assumes you know which function you need |
| [TI reference guide](https://education.ti.com/html/eguides/discontinued/graphing/EN/TI-Nspire-Reference-Guide_EN.pdf) | **By command** | Useless if you do not know the command name |
| [Math Medic list](https://mathmedic.com/blog/calculator-functions-for-the-ap-stats-exam/) | **By function**, one page per calculator | Good shape for a printable |
| [MathInSite](https://mathinsite.com/ap-stats-desmos-ti84-guide) | **By procedure in course order**, numbered 1 to 10; rules first, write-up last; "You need / Desmos / TI-84" tables | "You need" wording works well |
| [Math Medic Desmos guide](https://mathmedic.com/blog/the-math-medic-ultimate-desmos-guide-for-the-ap-statistics-exam/) | **By procedure**: setup, output, showing work | Good order within one page |
| [Stuvia PDF](https://www.stuvia.com/en-us/doc/13463878/ap-statistics-calculator-guide-ti-84-ti-nspire-en-desmos-steps-for-every-unit-2027-exam) | Start-here page, then **by task** through the five units, calculators side by side, then a quick-reference table | Closest to a full AP site map |
| [Desmos help](https://help.desmos.com/hc/en-us/articles/360022401451-Probability-Distributions) | **By product feature** | Not how a student asks |

**Infer, for the site map**
- Nothing found is organised by the calculator's own menus as the main route. Command lists come closest. Menu order is a poor front door.
- Two routes cover the two real needs: **by unit** for a teacher assigning work, **by task in plain words** for a student who is stuck. The home and find-by-task pages already point this way.
- Put setup (new document, enter data, decimals) in its own "Start here" group.
- Label tasks by the need, with the command second: "Probability of at most k successes (binomCdf)".
- If Desmos is likely, make the calculator a switch on a task page, not a separate site. The task, practice and exam line stay the same.
- Every task needs its own stable link.

## 5. TI-Nspire competitors in detail

### Interactive or per-task sites (closest to us)

**Dawnbridge**: [index](https://www.dawnbridge.education/calculator/nspire), [binomial](https://www.dawnbridge.education/calculator/nspire/binomial-distribution), [one-variable stats](https://www.dawnbridge.education/calculator/nspire/descriptive-stats-table)
- Saw: "TI-Nspire CX II field manual for IB Math", 45 pages. Task pages have a goal, numbered steps, "Show MENU key location" buttons, calculator screens, and three "Your turn" problems with Reveal.
- Saw: one-variable stats, frequency tables, regression, normal, inverse normal, binomial, t tests, chi-square, intervals.
- Weak (saw): IB wording. No boxplot, histogram, random integer or simulation page in the index text I read. No AP write-up on the pages I read.
- Infer: it already has much of our page structure. It does not appear to make you press the keys.

**LivePhysics simulator**: [page](https://livephysics.com/tools/ti-nspire-cx-ii-calculator/)
- Saw: free on-screen CX II with highlighted next key and "Play step". Examples include list mean, median, sample SD and one binomial probability.
- Weak (saw): Lists & Spreadsheet, Data & Statistics and statistical tests are not included. So no spreadsheet data entry, no plots, no inference.

**Carey Math Lab**: [Calculator Lab](https://careymathlab.com/calculator-lab)
- Saw: AP **Precalculus**. On-screen CX II keypad, "Guided keys" and "Free practice" modes, a wrong key explained without advancing, and "What to write in the response".
- Infer: this is almost exactly our concept in another AP course. Guided keys plus a free mode plus an exam line is not a new idea, only new for AP Statistics as far as I found.

**Pietro Meloni**: [Nspire guide](https://www.pietromeloni.com/ib-gdc-guide/ti-nspire-cx-ii) (its normal distribution page is dated 2026-10-03)
- Saw: free, says keys were checked on CX II OS 6. You enter your own numbers and get the keys, a shaded picture, the answer and a "Write:" line.
- Weak (saw): five skills, IB notation.

**IB Math Revision**: [binomial page](https://ibmathrevision.com/calculator-skills/binomial-and-poisson)
- Saw: OS 6, checked September 2026. Printable keystroke card, "Show on the board", common mistakes, Desmos equivalent.
- Weak (saw): the animated key walkthrough covers Casio and TI-84. Nspire gets three text steps.

### Textbook materials

- **TPS 6e**, [Technology Corner 5](https://www.macmillanlearning.com/studentresources/highschool/statistics/tps6e/ti_nspire/ti_nspire_technology_corner_5.pdf). Saw: copyright 2018, dialog screenshots, `Menu > Statistics > Distributions > Normal Cdf`, unlabeled `normalcdf(...)`, no exam write-up (corners 5 and 6 read).
- **TPS 7e**, [primer PDF](https://go.macmillanlearning.com/rs/122-CFG-317/images/TPS-7e-SE-Primer.pdf?version=0). Saw: an exam tip telling students to label inputs, `normalcdf(lower: −1000, upper: 6, mean: 6.84, SD: 1.55)`. So the labeled-line advice is already in the textbook.
- **TPS 5e**, [appendix copy on StudyLib](https://studylib.net/doc/27282015/everything-for-ap-stat). Saw: 2013, mentions the "clickpad", long and multi-chapter.

### TI

- Saw: the [command reference](https://education.ti.com/html/eguides/discontinued/graphing/EN/TI-Nspire-Reference-Guide_EN.pdf) is syntax only. [Best Practices](https://education.ti.com/-/media/ti/files/resources/student-parent/ti-nspire-best-practices.pdf) covers one-variable stats and regression for tests in general. The [Statistics hub](https://ti-enews-education.ti.com/statistics) links out to videos, activities and webinars.
- Saw: the ["6 Math Functions" page](https://education.ti.com/en/bulletinboard/apstatstipsfornspire.html) says readers "will not accept 'calculator speak'". That holds for unlabeled syntax; the 2026 rubric accepts labeled syntax (section 6).
- Infer: official but scattered. Many TI search results are classroom activities, not how-to steps.
- I read TI pages through cached text. Our own network blocks the site, so I cannot say whether education.ti.com is up.

### Math Medic (formerly Stats Medic)

- Saw: its [function list](https://mathmedic.com/blog/calculator-functions-for-the-ap-stats-exam/) (2025-04-30) has TI-84 and NumWorks versions, no Nspire version. It advises labeling inputs.
- Saw: its [Nspire flash cards](https://cdn.mathmedic.com/image/authenticated/s--ksWgHMrl--/v1737417518/Official_Math_Medic_Flash_Cards_for_AP_Statistics_TI_Nspire_AP_Stats_Math_Medic_057a558c30.pdf) use TI-84 names such as `2-SampTTest` in the parts I read, and give function names, not keys.

### Other PDFs and text pages

- [Laura Schultz normal PDF](https://www.tinspireapps.com/resources/Normal_distributions_using_TiNspire.pdf). Saw: 2013, six clear pages, college course.
- [z-table.com](https://z-table.com/probability-distributions-on-ti-nspire.html). Saw: generic text, vague menu names, no worked numbers.
- [OpenIntro AHSS](https://openintro.org/book/ahss/). Saw: TI-83/84, Casio, NumWorks and Desmos guides, no Nspire guide.

### YouTube (listings, pages or transcripts read; nothing watched)

- [Angie Teaches Math](https://meritlearning.org/channel/UCreXTGeeXzZawOuVQaLA-sA). Saw: a 7:32 Nspire t-test video, about 2.6K views on that listing.
- [ProfRobBob](https://www.profrobbob.com/ti-nspire-tutorial-videos). Saw: about 14 Nspire stats videos.
- [MaestasMath](https://www.maestasmath.com/ap-summer-assignment-videos/ap-statistics-summer-videos). Saw: AP Stats summer videos including randInt and one-variable stats.
- [The Calculator Guide](https://www.youtube.com/watch?v=FQ9EKebcp1I) (2019). Saw: keypad, screen and question side by side; uses σx, where AP sample data normally calls for sx.
- [Mrs. Taylor histogram](https://www.youtube.com/watch?v=nnFFYl_JfVc). Saw: a thorough transcript that relies on her own class notes.
- Infer: good teaching, slow for one forgotten key, no check that you can do it alone.

### Paid

- [Stuvia guide](https://www.stuvia.com/en-us/doc/13463878/ap-statistics-calculator-guide-ti-84-ti-nspire-en-desmos-steps-for-every-unit-2027-exam) (2026-12-01). Saw: 12-page PDF, 22 tasks across all five revised units, TI-84, Nspire CX II and Desmos side by side, a try-it with answer for each, and "Write it like this". No reviews. **Closest paid match in content**, but static.
- TPT: [sampling distributions sheet with Nspire guide](https://www.teacherspayteachers.com/Product/AP-Statistics-Sampling-Distributions-Reference-Sheet-TI-Nspire-Guide-16396137). Saw: $4.00, four pages, listing only.

### Khan Academy, Quizlet, Reddit

- My searches surfaced no Khan or Quizlet help for the Nspire. That is not proof there is none.
- Reddit threads appeared in several results; I did not assess their answers.

## 6. Exam rules that shape what a page should teach

- Saw: the [2026 scoring guidelines](https://apcentral.collegeboard.org/media/pdf/ap26-sg-statistics.pdf) (Question 3) accept **labeled** syntax: `normalcdf(lower = 120, upper = ∞, mean = 109, standard deviation = 16)`, `binomcdf(n = 10, p = 0.2459, upper bound = 2)`. They also list `normaldist(mean = 109, standard deviation = 16)` and `binomialdist(n = 10, p = 0.2459)`. Unlabeled n and p lose that component even when the bound is labeled.
- Saw: naming the Desmos distribution covers the distribution and its parameters only. The boundary and direction must still be stated.
- Saw: [an AP Stats scoring leader](https://mathcoachblog.com/2025/09/21/thoughts-on-calc-speak/) calls labeled syntax a low bar and prefers standard notation. Infer: pair `P(X ≥ 5)` with the labeled line on every probability page.
- Saw: May 2027 is [fully digital](https://apcentral.collegeboard.org/help-center/what-should-i-know-about-fully-digital-ap-statistics-exam), with [handheld graphing calculators still allowed](https://apcentral.collegeboard.org/exam-administration-ordering-scores/administering-exams/exam-policies/calculator-policy). [Typing rules](https://apcentral.collegeboard.org/media/pdf/ap-statistics-digital-response-guidelines.pdf) allow forms such as "mu" and "<=". Infer: our exam lines use μ, σ and ∞, so show a typed version too.

## 7. The Nspire gap, and where we are not different

**The gap (infer).** I found no free source that puts all of this together for AP Statistics on the CX II: real current screens, every key, a no-hints retry, a labeled exam line, one link per task, and the revised course only.

**Best-supported openings**
1. Boxplots, histograms, side-by-side plots, random integers and simulation. The interactive sites above lack these in what I read. Older PDFs, TI and videos do cover some.
2. Linking the key steps to the exam line on the same page.
3. One short link per task that a teacher can drop into an assignment.

**Not different**
- Commands and menu paths: AI Overview gives them at once.
- Screenshots of each step: the HKIS PDF and TPS corners have them.
- Per-task pages with key locations and self-check: Dawnbridge.
- Pressing guided keys on a drawn CX II: LivePhysics and Carey Math Lab.
- "What to write": TPS 7e, Math Medic, Pietro Meloni, Carey, Stuvia.
- Free AP-aligned Nspire coverage: the TPS 7e videos cover more than we do.

**What to do with this (infer)**
1. Ship real walkthroughs first. Without them the main claim is not true yet.
2. Start with one-variable stats, histogram and boxplot, then normal and binomial.
3. Add a one-page printable of all tasks for the teacher.
4. Until we cover regression and inference, link the TPS 7e page for them.

## 8. Desmos

### Official syntax (saw on Desmos help pages)

| Task | What Desmos documents | Source |
|---|---|---|
| Normal | `normaldist(mean, sd)` with `.cdf(a,b)`, `.inversecdf(p)` | [Probability Distributions](https://help.desmos.com/hc/en-us/articles/360022401451-Probability-Distributions) (2026-07-27) |
| Binomial | `binomialdist(n, p)` with `.pdf(x)`, `.cdf(a,b)` | same page |
| Discrete random variable | `discretedist([values],[weights])` with `.mean`, `.stdev` | same page |
| One-variable stats | `stats(L)` for count, mean, median, both SDs and the five-number summary with a boxplot; `mean`, `stdev` (sample), `stdevp` | [Statistics](https://help.desmos.com/hc/en-us/articles/4405633253389-Statistics) (2026-07-20), [Supported Functions](https://help.desmos.com/hc/en-us/articles/212235786-Supported-Functions) (2026-12-08) |
| Plots | `boxplot(L)`, `dotplot(L)`, `histogram(L, width)`; default bin width 1, bins centered unless set to Left | [Data Visualizations](https://help.desmos.com/hc/en-us/articles/360022405991-Data-Visualizations) |
| Random | `random()`, `L.random()`, `distribution.random()`; `shuffle(L)` reorders a list | [Random](https://help.desmos.com/hc/en-us/articles/25261997911181-Random), [Supported Functions](https://help.desmos.com/hc/en-us/articles/212235786-Supported-Functions) |
| Regression | `y1 ~ m x1 + b`, with residual plot | [Regressions](https://help.desmos.com/hc/en-us/articles/4406972958733-Regressions) |
| Inference | `zproptest`, `ttest`, `chisqtest`, with `.conf(0.95).lower`, `.p`, `.pleft`, `.pright`; two-tailed by default | [Inference](https://help.desmos.com/hc/en-us/articles/36537968880141-Inference) (2026-07-27) |

The help pages are current but sorted by feature. They do not give AP tasks or exam wording.

### Traps worth teaching

- **Quartiles.** Saw: [MathInSite](https://mathinsite.com/ap-stats-desmos-ti84-guide) shows `quartile(L,1)` = 11.5 but `quantile(L,0.25)` = 11.75 for the same data, and says 11.5 matches the TI-84 and AP. [OnePrep](https://www.oneprep.com/blog/how-to-use-desmos-for-ap-statistics) recommends `quantile`, which can give a different answer.
- **Histogram bins** are centered by default, per the [plots page](https://help.desmos.com/hc/en-us/articles/360022405991-Data-Visualizations). Infer: students will expect left-edge bins.
- **Outlier checkbox.** Saw: the help page says "Exclude Outliers"; a [live Desmos graph](https://www.desmos.com/calculator/wkoov563us) says "Show Outliers as Dots". Check the label in the testing version.
- **Repeats when sampling.** The [Random page](https://help.desmos.com/hc/en-us/articles/25261997911181-Random) does not say whether a sample from a list can repeat values. For a sample without repeats, `shuffle` looks right (infer). Test both.

### Existing AP help on Desmos

| Resource | Covers | Format | Weak spots |
|---|---|---|---|
| [MathInSite guide](https://mathinsite.com/ap-stats-desmos-ti84-guide) (reviewed Oct 2026) | One-variable, normal, binomial, t, inference, regression, write-up | Free; tables; TI-84 beside Desmos; printable sheet; says tested in the College Board version | One long page; no section on one-variable plots or random sampling; no Nspire steps. **Strongest free competitor** |
| [Math Medic Ultimate Desmos Guide](https://mathmedic.com/blog/the-math-medic-ultimate-desmos-guide-for-the-ap-statistics-exam/) (2026-03-02) | Normal, binomial, geometric, t, chi-square, inference | Free PDF and video; setup, output and "Showing Work" | No one-variable stats, plots, random or regression in the parts I read. [MathInSite](https://mathinsite.com/ap-stats-desmos-ti84-guide) lists geometric as removed for 2027 |
| [OpenIntro Desmos guide](https://openintro.org/go/?id=DesmosInstructions_AHSS) | One-variable, binomial, normal, inference, regression | Free PDF | I could only read the contents list |
| [Student-made AP Desmos guide](https://ap-statisctics-desmos-guide.lovable.app/descriptive) | Lists, summaries, `shuffle` for random samples (one page read) | Free, short pages, copy buttons | One page read; the rest not checked |
| [Skew The Script post](https://skewthescript.org/blog/desmos-embedded-ap-stats) (2025-08) | Distributions and inference menus | Free, written for teachers | A tour, not student steps |
| [Bob Lochel video](https://www.youtube.com/watch?v=SQT6RuPTxGs) | Desmos statistics features | Free, 7:39, 48.7K views | Older interface |
| [Khan Academy guides](https://support.khanacademy.org/hc/en-us/community/posts/50525422705421-Content-update-New-guides-for-using-the-Desmos-calculators) (2026-11-19) | General calculator use | Free, inside courses | Statistics depth not checked |
| [TPS 8e](https://www.bfwpub.com/high-school/us/product/The-Practice-of-Statistics-for-the-AP-Course/p/1319613284) (Achieve), [Stuvia](https://www.stuvia.com/en-us/doc/13463878/ap-statistics-calculator-guide-ti-84-ti-nspire-en-desmos-steps-for-every-unit-2027-exam) | Listings promise whole-course support | Paid | Contents not seen beyond listings |

### Public Desmos and the Bluebook version

- Saw: the [College Board configuration PDF](https://www.desmos.com/static-assets/assessment-pdfs/CollegeBoard_Desmos_Calculator.pdf) (2026-27) lists images, folders and notes as disabled, and Log Mode checked automatically for some regressions.
- Saw: the [assessment FAQ](https://help.desmos.com/hc/en-us/articles/30913914831757-Assessment-Resources-FAQ) (2026-12-04) says no login, saving, sharing or imported graphs, and that features are usually fixed the summer before.
- Saw: the [2025-26 coordinator's manual](https://apcentral.collegeboard.org/media/pdf/ap-coordinators-manual-part-2.pdf) says the Inference menu "now includes the statistical capabilities needed for the AP Exam".
- **Unconfirmed:** a [student newspaper](https://phspagesbypage.com/student-life/2026/05/14/students-nationwide-raised-alarms-following-the-2026-ap-statistics-exam/) (2026-05-14) and [MathInSite](https://mathinsite.com/ap-stats-desmos-ti84-guide) both relay student claims that functions were missing in Bluebook in May 2026. MathInSite could not confirm them. I found no College Board statement.
- Infer: capture any Desmos pages in the [testing version](https://www.desmos.com/testing), and tell students to know a backup method.

### Desmos gap (infer)

- Desmos needs far fewer steps, so key-by-key walkthroughs add little.
- Useful and thinly covered: plots, bin alignment, quartile choice, sampling without repeats, "at least" bounds, and one-tail p-values, each as a short page with practice.
- The most distinct idea is **the same AP problem worked on the Nspire and on Desmos, with one shared exam line**. I found no free AP source doing this. The paid Stuvia PDF puts both side by side, and TPS 8e may too. Our practice problems could be reused; exam lines need a Desmos wording.

## 9. What I could not check

- Videos were not watched. Achieve, TPT and Stuvia contents were not opened beyond listings and previews.
- Most pages were read as extracted text, so layout and images may be better or worse than described.
- The live status of education.ti.com, Bluebook itself, mobile search results, and Google results for other days or places.
- Nothing here was tried on a physical CX II or typed into Desmos by me.
- The two calculator PDFs supplied for this project are reviewed in `class-materials.md`, not here.
- Firecrawl spend: about 16 credits charged, possibly 2 more for a call that timed out. VidIQ was not used.
