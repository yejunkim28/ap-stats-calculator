# Market research: what the site needs to do

24 December 2026. The site is mainly for one AP Statistics teacher to send to students. It covers the TI-Nspire now and may cover Desmos later. It doesn't need to rank on Google.

## In short

1. **The strongest reason to use the site is the exam line.** Students lose credit for calculator work with unlabeled inputs, and College Board has said so every year from 2023 to 2026.
2. **The second is one clear place to start.** Students with a TI-Nspire say they can't find a guide that takes them through it in order.
3. **The guided key presses are the site's main promise, and they aren't there yet.** All 14 pages have practice only. Until walkthroughs exist, a student who doesn't know the keys still needs a video or handout.
4. **Organize it two ways:** by unit for the teacher, by plain-words task for a stuck student.
5. **Plan for Desmos as a switch on each task page, not a second site.** Desmos is built into the exam, and people search for Desmos statistics help far more than TI-Nspire help. It also has better free guides already.

## Who arrives, and what they need

| Who | When | What they need |
|---|---|---|
| The teacher | Deciding whether to share it | Correct for the 2026–27 course, exam lines that match the scoring rules, a link to each task |
| A student in class or doing homework | Following a link to one task | That page, straight away |
| A student who is stuck | The night before a test | To find the task without knowing the command's name |
| A student new to the calculator | Start of the year | A short path: new document, enter data, first statistics |

## Pain points, ranked

"Strength" is how solid the evidence is, not how many students have the problem. Forum posts show that a problem exists, not how common it is.

| # | Problem | Strength | What it means for the site |
|---|---|---|---|
| 1 | Losing credit for unlabeled calculator work | Very strong: College Board, 2023–2026 | Put the exam line on every task page, and don't hide it |
| 2 | Not knowing where to start | Strong: 6 students, 2017–2026 | A "Start here" path |
| 3 | The teacher or materials use a TI-84 | Strong, but may not apply if the whole class has TI-Nspires | Add a search box that understands TI-84 names (the site has none yet) |
| 4 | pdf or cdf? Which bounds for "at least"? | Strong on the idea, thin on the TI-Nspire | Name tasks by the question: "At least k successes" |
| 5 | Too many menus and presses | Medium: some teachers prefer the TI-Nspire for statistics | Show the whole key sequence on one line |
| 6 | Answers show as fractions, not decimals | Medium: common, but rarely about statistics | Keep the decimals page in "Start here" |
| 7 | Error messages, documents and lists | Weak to medium: mostly old posts | A small help page later, once tested on a real calculator |

I found no recent complaints about boxplots or histograms on the TI-Nspire. Those pages rest on the course content instead.

The two class handouts show problems 1, 4 and 5. Their binomial steps end with "Input the appropriate values for problem", and neither shows what to write on the exam. See [class-materials.md](notes/class-materials.md).

## What already exists

| A teacher could send | Better than the site at | Worse at |
|---|---|---|
| Textbook videos (TPS 7e page) | Coverage: about 30 TI-Nspire videos, through inference | Finding one task fast |
| The 28-page skills sheet | Covers 42 tasks and can be printed | No exam lines, no practice, old topics |
| Dawnbridge (free) | Has working guides for each task now | Written for IB, not AP |
| Stuvia PDF (paid, December 2026) | 22 tasks across all five units, on TI-84, TI-Nspire and Desmos | Static |
| TPS 8e in Achieve | The publisher promises Desmos and TI walkthroughs | Needs a login; I couldn't see inside |

Guided key pressing isn't new: Carey Math Lab does it for AP Precalculus. I found no free guide that combines all of these for AP Statistics: real screens, every key, a try without hints, the exam line and a link for each task.

## Desmos

**For adding it**
- Students can use a TI-Nspire, Bluebook's built-in Desmos, or both on the exam (May 11, 2027).
- "How to find standard deviation on Desmos" gets about 720 US searches a month, against about 40 for the TI-Nspire version. Some of those people aren't AP Statistics students.
- The 2026 scoring rules name Desmos commands. `normaldist(mean = 109, standard deviation = 16)` earns credit for the distribution. The boundary still has to be stated separately.
- Students struggle to find the statistics tools, the inverse normal, and how to write Desmos work.

**For keeping it small**
- Free Desmos guides are already good. MathInSite is the strongest.
- Desmos takes few steps, so key-by-key guidance adds little.
- Several students reported missing Desmos tools during the May 2026 exam. I found no official confirmation.

**What would be different:** the same problem worked on both calculators, sharing the practice questions. I found no free AP guide that does this.

## What this means for the landing page

These are recommendations, not findings.

1. **Lead with finding a task.** A search box (new) and "What do you need to do?" come before any explanation of the site.
2. **Then the units**, in course order, for students following along in class.
3. **Then "Start here"**, for students new to the calculator.
4. **Say plainly who it's for:** AP Statistics, TI-Nspire CX II, the 2026–27 course.
5. **Leave room for a calculator switch**, but don't show one until Desmos pages exist.
6. **Don't show a unit as ready when it isn't.** Pages without a walkthrough should say so on the landing page too.
7. **Rethink the web address.** Most people who search "AP stats calculator" want a score predictor. Choose the final address before the teacher shares the link.

## Draft page list for the site map

**Have** = page exists, with practice but no walkthrough. **Add** = suggested.

| Group | Pages |
|---|---|
| **Start here** | Have: new document · enter data · decimal places. Add: typing fractions, roots and parentheses |
| **Unit 1: One-variable data** | Have: summary statistics · histogram and dotplot · boxplot · compare groups · random numbers. Maybe: bar chart |
| **Unit 2: Probability** | Have: simulation · mean and SD of a random variable · binomial, exactly k · binomial, a range · normal area · inverse normal |
| **Unit 3: Proportions** | Add: one-proportion interval · one-proportion test · two-proportion interval · two-proportion test · chi-square for a two-way table |
| **Unit 4: Means** | Add: one-sample t interval · one-sample t test · matched pairs · two-sample t interval · two-sample t test |
| **Unit 5: Regression** | Add: scatterplot · regression line with r and r² · residual plot |
| **For the teacher** | Add: one printable page listing every task |

**Leave out**, because they left the course: geometric distribution, combining random variables, chi-square goodness of fit, inference for slopes.

## Small fixes to existing pages

Not made yet.

- **Binomial exam lines** should start with a probability statement, such as P(X ≥ 6). The normal ones already do.
- **Two tips mention paper**, but exam answers are now typed: "write ∞ on paper" (normal area) and "copy a graph onto paper" (histogram). Both still apply to paper class tests, so reword rather than delete.
- **Add a typed version** of each exam line, using forms College Board accepts, such as "mu" and "<=".

## Questions for the teacher

1. Which calculator will students use on May 11: TI-Nspire, Desmos or both? If it's mostly Desmos, that extension matters more than finishing every TI-Nspire page.
2. Do class tests allow laptops? If not, students need the handheld all year.
3. Does the class have Achieve with TPS 8e? It may already include walkthroughs.
4. What order are the units taught in? The summer packet covers regression before the course starts, but the site has it last.

## How far to trust this

- **Solid:** exam rules and scoring, from College Board documents. The 2027 exam uses a new 10-point scale, so its scoring may differ from 2026.
- **Reasonable:** the pain points, which come from public posts. Private teacher groups weren't readable.
- **Rough:** search volumes, which Google rounds.
- **Not tested:** nothing was tried on a real TI-Nspire or in Desmos. Videos weren't watched.
- **Not found:** how many AP Statistics students use a TI-Nspire.

## Notes

- [Pain points](notes/pain-points.md): quotes, dates and links
- [Existing guides](notes/competitors.md): what each covers, and how 13 of them are organized
- [Keywords](notes/keywords.md): search volumes, and words a search box should understand
- [2027 exam](notes/exam-2027.md): rules, scoring, removed topics
- [Class handouts](notes/class-materials.md): the two PDFs compared with the site
