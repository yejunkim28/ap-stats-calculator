# Pain points: TI-Nspire (and Desmos) in AP Statistics

Research notes, collected 2026-12-24. Audience in mind: one high school teacher who sends a link to their own AP Stats students. The site does not need to be public or to rank in search. A later Desmos extension is possible.

## How to read this

- Text in quotation marks is copied verbatim, typos included. Everything else is my summary.
- Rubric lines from College Board PDFs came through a text extractor that scrambled the order of math symbols. I put the symbols back in order and marked those lines "(symbols re-ordered)". Check the PDF before republishing them.
- Reddit dates are post or comment dates (UTC). Students are not named; follow the link.
- **OLD** = before 2019, so before the CX II. Menus and behaviour may have changed.
- "Sources" counts separate people or organisations. The same post in two subreddits counts once.
- Forum posts are self-selected. They show that a problem exists, not how common it is.

## 1. Summary, ranked

| # | Pain point | Independent sources | Nspire-specific? | Strength |
|---|---|---|---|---|
| 1 | Losing exam credit for unlabeled calculator syntax | College Board in 4 straight years (2023-26), plus 2 people who say they are AP Readers and 1 exam table leader | No (all calculators) | **Very strong** |
| 2 | Not knowing where to start. No systematic Nspire guide the student can follow | 6 students, 2017-2026 | Yes | **Strong** |
| 3 | Teacher and materials are on another calculator, so the Nspire student translates alone | 7 people, 2011-2026 | Yes | **Strong**, but may not apply if the whole class has Nspires |
| 4 | pdf vs cdf, and off-by-one bounds for at least and fewer than | 6 students or teachers, plus the 2025 Chief Reader Report | Mostly no | **Strong** on the concept, thin on the Nspire |
| 5 | Too many menus and presses for a simple job | 3 teachers, 2 students; several people disagree | Yes | **Medium, contested** |
| 6 | Decimals vs fractions / exact answers | 8+ posters, 2017-2024 | Yes | **Medium**: common on the Nspire, rarely about stats |
| 7 | Document/page model, naming lists, choosing Data vs Stats input | 5 sources, mixed ages | Yes | **Weak to medium** |
| 8 | "Domain error" and other cryptic messages | 5 threads, only 1 after 2018 | Yes | **Weak to medium** |
| 9 | Random integers without repeats (no `randIntNoRep`) | 2 teachers, both OLD | Yes | **Weak** |

**What this means for one teacher's class.** If every student has an Nspire, #3 mostly falls on the teacher: published AP Stats material is written for the TI-84. The best-supported reasons to use this site are #1 (how to write it), #2 (one place, in order) and #4 (which function, which bounds).

## 2. Evidence for each pain point

### 2.1 Calculator syntax that loses credit

Official statements:

- **2023 Chief Reader Report** ([PDF](https://apcentral.collegeboard.org/media/pdf/ap23-cr-report-statistics.pdf)): "Some responses used calculator syntax without labeling the lower and/or upper bounds, the mean, and/or the standard deviation, which was not sufficient communication."
- **2024 Chief Reader Report** ([PDF](https://apcentral.collegeboard.org/media/pdf/ap24-cr-report-statistics.pdf)): "If you let your students use calculator syntax, require them to label all inputs or define all the parameters and boundary values." It also calls `1-VAR STATS(L1, L2)` "unacceptable calculator syntax" when given in place of the work for a mean or standard deviation of a random variable.
- **2025 Chief Reader Report** ([PDF](https://apcentral.collegeboard.org/media/pdf/ap25-cr-report-statistics.pdf)): "Encourage students to avoid calculator syntax when calculating a p-value." It lists `1 − binomcdf(20, 0.1, 3)` without labels as a common error. Mean on that probability question: 1.55 out of 4.
- **2025 Scoring Guidelines** ([PDF](https://apcentral.collegeboard.org/media/pdf/ap25-sg-statistics.pdf)) (symbols re-ordered): `1 – binomcdf(n = 20, p = 0.10, upper bound = 3)` satisfies the component "because the boundary value is clearly labeled"; `1 – binomcdf(n = 20, p = 0.10, 3)` "does not satisfy component 2 because the boundary value is not labeled." The two-bound form that the Nspire uses, `Binomcdf(n = 20, p = 0.10, lower bound = 4, upper bound = 20)`, is accepted.
- **2026 Scoring Guidelines, Question 3** ([PDF](https://apcentral.collegeboard.org/media/pdf/ap26-sg-statistics.pdf)) (symbols re-ordered):
  - Accepted: `normalcdf(lower = 120, upper = ∞, mean = 109, standard deviation = 16)`.
  - "The minimum value for a numerical specification of an upper bound must be at least four standard deviations above the mean".
  - Using 121 instead of 120 for "more than 120" on a normal distribution loses the component.
  - `binomcdf(n = 10, p = 0.2459, 2)` "does not satisfy component 2 because the boundary value is not labeled."
- **2026 sample 3A, scored 4/4** ([PDF](https://apcentral.collegeboard.org/media/pdf/ap26-apc-statistics-q3.pdf)): the student wrote normal and binomial cdf commands with LB, UB and the parameters labeled, including a binomial with LB = 3 and UB = 10. The commentary accepts LB and UB as "lower bound" and "upper bound".

People who say they score the exam:

- 2023-04-29, [r/APStatistics](https://www.reddit.com/r/APStatistics/comments/132bois/): "I can’t tell you how many hundreds of papers at the reading that I’ve given zero points for the do portion of the problem because they failed to correctly label the calculator command. I’d say one in three who attempt to use the calculator command don’t do so correctly." (one person's estimate, not data)
- 2026-05-07, [r/APStatistics](https://www.reddit.com/r/APStatistics/comments/1t56tvh/): "although what the commenter mentioned is “tolerated”, it’s frowned upon if it’s the only work shown". Same comment: students "forget labels in the calculator command or something similar that loses them a ton of credit."
- 2025-09-21, exam table leader's blog, [mathcoachblog](https://mathcoachblog.com/2025/09/21/thoughts-on-calc-speak/): "calc speak…it’s acceptable. But it’s also a great time to take inventory of expectations and move beyond simply acceptable."

Students keep asking the same question, every spring: [2019-05-16](https://www.reddit.com/r/APStudents/comments/bp6gec/), [2021-04-27](https://www.reddit.com/r/APStatistics/comments/mzj8kh/), [2023-05-02](https://www.reddit.com/r/APStudents/comments/1358f9t/), [2024-04-20](https://www.reddit.com/r/APStatistics/comments/1c924h2/), [2025-04-28](https://www.reddit.com/r/APStudents/comments/1ka1iws/), [2026-05-06](https://www.reddit.com/r/APStatistics/comments/1t56tvh/).

**Sources disagree on how strict to be.** TI's own Nspire post (2021-05-04, [TI](https://education.ti.com/en/bulletinboard/apstatstipsfornspire.html)) says readers "will not accept “calculator speak” as justification". The rubrics accept it when labeled. Safe advice that fits both: probability statement + distribution and parameters + labeled command + answer.

**Check against this repo.** The `examLine` values I looked at (normCdf, binomCdf, binomPdf, invNorm) label every input, which fits the 2023-26 rubrics. The normCdf lines also start with a probability statement; the binomCdf and binomPdf lines do not. Adding one, for example `P(X ≥ 4) = …`, would match the official advice better. The `badLine` examples show the error the reports describe.

### 2.2 No clear starting point

- 2025-01-14, [r/nspire](https://www.reddit.com/r/nspire/comments/1i0w6na/): "doing problems effectively on the calculator is hard because I do not know how to do them and there are many methods that you can use." The same student had tried "the docs from TI and YT videos". No replies in the listing.
- 2024-10-09, [r/calculators](https://www.reddit.com/r/calculators/comments/1fziuoj/): "I kinda need a guide on how to use it or a website/youtube videos/ instructions for how to use this." A reply: "The Ti Nspire is powerful, but certainly not the easiest calculator to use."
- 2026-07-23, [r/APStudents](https://www.reddit.com/r/APStudents/comments/1v48lza/): "I’m not familiar with this kind of calculator — does anyone have tips or useful videos for learning how to use it?" (Calc BC, Physics and Statistics)
- 2026-10-09, IB student, [r/nspire](https://www.reddit.com/r/nspire/comments/1x1qfxn/): wants something "that teaches the calculator systematically".
- 2021-01-19, college calculus, [r/WGU_CompSci](https://www.reddit.com/r/WGU_CompSci/comments/l0cr2n/): "I tried googling but couldn’t really nail down search terms to find the tutorials I need."
- 2017-04-30 **OLD**, [r/APStudents](https://www.reddit.com/r/APStudents/comments/68in96/): "anyone know how? I genuinely have no clue."

That 2017 thread is the best single record of what an AP Stats student on an Nspire asks once someone offers help: "what is difference between normal cdf an pdf? how do i find confidence intervals? how do i find p value?" The helper's tips were to avoid Scratchpad, work in a document, label lists, type a decimal point to force a decimal answer, and use a very large number for infinity.

### 2.3 Taught on a different calculator

- 2024-10-09, [r/calculators](https://www.reddit.com/r/calculators/comments/1fziuoj/): "my ap stats teacher only knows how to use the TI84 and I don't know what should I start with."
- 2022-07-05, [r/APStatistics](https://www.reddit.com/r/APStatistics/comments/vrq2hy/): "I believe the teacher might teach with the ti-84 (like what my teacher did with calculus so I learned the cx features on my own)." A teacher answers: "I have a class set of the TI-84 so that’s what I use and know the best."
- 2026-04-30, IB, [r/ibresources](https://www.reddit.com/r/ibresources/comments/1t04ug5/): "I am the only one with an TI Nspire in my class (all the others have a Numworks) and my teacher only explained how everything works on the Numworks GDC..."
- **OLD:** [2013-08-19](https://talk.collegeconfidential.com/t/ti-nspire-with-ap-statistics-assistance/1484412) "most discussions of calculator usage in AP Stats involve the TI-84"; [2012-06-14](https://talk.collegeconfidential.com/t/can-you-describe-ap-statistics/1305628) "my teacher wasn’t able to teach me how to use it, so that was a big drawback"; [2011-08-25](https://groups.google.com/g/tinspire/c/mhO8xBy2EcY) "my teacher only uses the TI-84 and all of her directions are written for that calculator."
- **OLD**, a teacher with mixed calculators in one room, [2016-10-06](https://groups.google.com/g/tinspire/c/q5LRtsjxRNE). A reply there: "In most cases, where the same function is available on both calculators — it is the same. Finding it on the menus is another matter."

### 2.4 pdf vs cdf, and the bounds

- 2025 Chief Reader Report: "Some responses incorrectly calculated the probability of exactly 4 or more than 4" when the question asked for at least 4.
- 2021-03-10, [r/APStatistics](https://www.reddit.com/r/APStatistics/comments/m21tbd/): "was wondering what the difference was and when to use them."
- 2024-05-03, [r/APStatistics](https://www.reddit.com/r/APStatistics/comments/1cjgmo6/): "should i ever consider using normalpdf or ignore it?"
- 2020-05-22, [r/apstats](https://www.reddit.com/r/apstats/comments/gomi83/): post titled "Help I completely forgot binomcdf and pdf".
- 2019-04-13, intro stats on a TI-84, [r/statistics](https://www.reddit.com/r/statistics/comments/bcoq48/): typed 4 for "fewer than 4" and found that "the answer i get always seems higher than the one the homework wants."
- 2022-06-08, Nspire or TI-84, [r/TI_Calculators](https://www.reddit.com/r/TI_Calculators/comments/v7qy67/): post titled "Confused about normpdf command using a TI-NSpire CX or a TI-84 plus."
- **OLD**, a teacher, [2011-05-10](https://groups.google.com/g/tinspire/c/sFop9-5df5I): "Since the normal distribution is continuous, the probability of obtaining any specific value has to be zero. What is normPdf evaluating?"

The Nspire helps here. Its binomial cdf takes a lower and an upper bound, so "at least 4" can be entered directly with no `1 −` step. Tutorials written for the TI-84 (`1 − binomcdf(…, 3)`) hide that. This is worth saying out loud on the site.

### 2.5 Menus and number of presses (contested)

Against the Nspire:

- 2023-02-10, teacher, [r/teaching](https://www.reddit.com/r/teaching/comments/10yxley/): "They take twice as long and three times as many button presses to complete simple tasks like finding the line of best fit".
- Same thread, physics teacher: "84>>Nspire in terms of easy use."
- Undated, AP Statistics teacher, [Quora](https://www.quora.com/How-long-do-graphing-calculators-last-I-have-a-TI-84-Plus-CE): "VERY user unfriendly with a horribly steep learning curve".
- 2025-06-24, student, [r/APStudents](https://www.reddit.com/r/APStudents/comments/1lczyri/): "But I thought it’s very tough to use".

For the Nspire, specifically in statistics:

- Undated, teacher, [Quora](https://www.quora.com/What-is-the-best-calculator-of-high-school-Should-I-get-a-Casio-or-a-TI): "In AP stats I prefer the TI nspire, it does a better job of leading you through the inputs needed to run the stats “tests” and confidence intervals."
- 2023-02-11, teacher who learned on one, [r/teaching](https://www.reddit.com/r/teaching/comments/10yxley/): "I know how to find all my functions easily and the spreadsheet function is super nice."
- **OLD**, teacher, [2011-08-25](https://groups.google.com/g/tinspire/c/mhO8xBy2EcY): "For AP Stats, the Nspire is ridiculously easier to work with data."

Reading: the fill-in dialog boxes are liked. The complaint is about finding things and the number of presses. So menu paths matter more than typed syntax.

### 2.6 Decimals and fractions

A frequent Nspire complaint, but almost never raised about statistics.

- 2020-06-04, CX CAS, [r/TI_Calculators](https://www.reddit.com/r/TI_Calculators/comments/gwavsk/): "is there any way to get just as a decimal number?"
- 2021-04-06, IB practice paper, CX II CAS, [r/TI_Calculators](https://www.reddit.com/r/TI_Calculators/comments/mle1q5/): using Lists & Spreadsheet, got exact expressions instead of decimals.
- 2024-11-03, Australian VCE, [r/vce](https://www.reddit.com/r/vce/comments/1giyijv/): wants decimal to fraction and mentions ctrl+enter for the other direction.
- 2022-06-01, non-CAS CX II, [r/nspire](https://www.reddit.com/r/nspire/comments/v24eon/): the reverse problem, wants radicals and gets decimals.
- Others: [2017-04-30 tip](https://www.reddit.com/r/APStudents/comments/68in96/) **OLD**, [2018-06-20](https://www.reddit.com/r/TI_Calculators/comments/8sidkl/) **OLD**, [2020-04-15](https://www.reddit.com/r/calculators/comments/g1tsny/), [2022-10-28](https://www.reddit.com/r/nspire/comments/yfmjba/).

CAS and non-CAS students have opposite problems, so a decimals page should say which model it is about.

### 2.7 Documents, lists, data entry, Data vs Stats

- 2025-04-13, CX II, [r/TI_Calculators](https://www.reddit.com/r/TI_Calculators/comments/1jy1taa/): got p = 0.0996 one way and 0.114 the other for the same question, using the spreadsheet vs the other input method. No reply in the listing. The poster mixes up "Z test" and "t test", so the cause is unclear.
- 2025-03-11, CX II CAS, [r/TI_Calculators](https://www.reddit.com/r/TI_Calculators/comments/1j93uer/): believed standard deviation needs 5 or more data points. A reply showed that it does not.
- 2018-06-29 **OLD**, [Google Groups](https://groups.google.com/g/tinspire/c/0f2w37dC_qc): One-Variable Statistics with four columns gave wrong answers; the poster could only find two-column examples.
- 2011-08-25 **OLD**, original keypad, [Google Groups](https://groups.google.com/g/tinspire/c/mhO8xBy2EcY): "very annoying for entering in lots of data since all of the number keys are sandwiched in between the letter keys". Replies say that the CX layout fixed this. **Do not use this as a current complaint.**
- A public Nspire handbook (2021-08-09, [mathguy.us](https://mathguy.us/Handbooks/TI_nSpire_CX_CAS.pdf)) has to warn: "You must be in a document in order to use certain nSpire capabilities".

### 2.8 Error messages people ask about

| Message | What they did | Cause given in the thread | Source |
|---|---|---|---|
| Domain error | `nSolve(binomCdf(x, …) = 0.95, x)` for number of trials | nSolve tries non-integers; n must be whole | [2025-05-08](https://www.reddit.com/r/TI_Calculators/comments/1khotwy/) |
| "Error:Domain error" | `stDevSamp(x, px)` with probabilities as frequencies | This function only accepted whole-number frequencies; One-Variable Statistics in the spreadsheet worked | [2008-10-15](https://groups.google.com/g/tinspire/c/1rPZ2pJqhYk) **OLD** |
| Domain error ("ERREUR DOMAINE") | Gave `invNorm` a percent instead of a decimal | Area must be between 0 and 1 | [2015-05-14](https://tiplanet.org/forum/viewtopic.php?f=8&t=16495) **OLD**, French |
| #ERR, mismatched argument types | `binomCdf` over a whole spreadsheet column | Wrong form; use `binomPdf(n,p)` or `binomCdf(n,p)` for the full list | [2016-05-16](https://tiplanet.org/forum/viewtopic.php?f=15&t=18387) **OLD**, French |
| Domain error | Exponential regression with a y-value of 0 or less | Needs y > 0. A teacher called the message "misleading at best" | [2016-04-18](https://groups.google.com/g/tinspire/c/KVhPCFgHkjQ) **OLD** |
| Command returned unchanged | `solve(normCdf(…) = 0.1, x)` | CAS cannot solve it; use invNorm or a graph | [2012-08-22](https://groups.google.com/g/tinspire/c/mrJmU9Je6cI) **OLD**; also a [2015-03-21](https://casmusings.wordpress.com/2015/03/21/cas-and-normal-probability-distributions/) AP Stats teacher |

The probability-as-frequency error touches the site's `discrete-rv` page. The report is from 2008, so test it on a CX II before writing about it.

### 2.9 Random integers without repeats

Teachers coming from the TI-84 look for `randIntNoRep` and do not find it: [2011-11-16](https://groups.google.com/g/tinspire/c/jOvAhlIFS98) and [2016-10-06](https://groups.google.com/g/tinspire/c/q5LRtsjxRNE), both **OLD**. The answer given is `randSamp(seq(x,x,1,20),10,1)`. No recent student complaints found.

### 2.10 Classroom logistics (seen in passing)

Being stuck in Press-to-Test / exam mode came up three times in 2026: [02-16](https://www.reddit.com/r/TI_Calculators/comments/1r6hfuo/), [03-15](https://www.reddit.com/r/calculators/comments/1ru5prn/), [10-02](https://www.reddit.com/r/calculators/comments/1ww57wd/). Not a stats problem, but it stops a student cold. A teacher with a class set can unlock one.

## 3. What a teacher wants from a calculator resource

This is thinner than the student evidence. I found no survey, and little criticism of named handouts.

**What teachers say goes wrong with instructions**

- Repeating yourself. 2014-05-01, [Math = Love](https://mathequalslove.net/calculator-tutorials-for-interactive-notebooks/) **OLD**: "I get so tired of having to re-explain the steps to doing certain tasks on the graphing calculator."
- Students forget overnight, and written key lists with no pictures are hard to follow. 2017-01-14, [Algebra and Beyond](https://algebra-and-beyond.com/blog/calculators-are-as-smart-as-the-user/) **OLD**: "when my students came back the next day, they forgot the steps they used with me in class." The same post blames "not having visuals of what should be on their calculator screen." (The author sells reference sheets.)
- Class time goes to keystrokes, not statistics. 2025-02-16, [Math Medic](https://mathmedic.com/blog/graphing-calculators-are-the-new-slide-rule/), about the TI-84: "I spent half of the lesson making sure that all students learned the more than 30 keystrokes needed to make the graphs."
- Materials must be redone for a new model. Undated, teacher, [Quora](https://www.quora.com/Why-is-the-TI-84-considered-better-than-the-TI-Nspire-CX-even-though-the-Nspire-has-much-more-processing-power-and-is-more-versatile): "And all of my teaching materials that I’ve made that shows students where functions are? I have to redo them."

**What seems to make a teacher share something** (my inference from the above)

1. A picture of the screen at every step, for the exact model the class uses.
2. Students can use it alone, at home, the night they forget.
3. The exam wording agrees with the rubric. A teacher who has read the Chief Reader Report will reject a site that shows unlabeled syntax.
4. A direct link to one task, so it can go straight into an assignment.
5. It follows the course's current topics (section 5).

**What already exists for the Nspire**

- Math Medic: AP Stats flash cards in an Nspire version ([2026-03-05](https://mathmedic.com/blog/stats-medic-ap-statistics-flash-cards/)). Its calculator-function sheets come in TI-84 and NumWorks versions ([2025-04-30](https://mathmedic.com/blog/calculator-functions-for-the-ap-stats-exam/)), and it now has a Desmos guide ([2026-03-02](https://mathmedic.com/blog/the-math-medic-ultimate-desmos-guide-for-the-ap-statistics-exam/)). I found no Nspire function sheet there.
- TI: six functions with videos (2021-05-04, [TI](https://education.ti.com/en/bulletinboard/apstatstipsfornspire.html)).
- Teachers' own PDFs, for example a [2021 summer packet](https://resources.finalsite.net/images/v1623098412/evangelical/mvbklaqe52dvdbqtuice/APSTATISTICSTINSpireCalculatorPacketSUMMERWORK21.pdf) that is graded. It covers data, plots and regression, which suggests that some teachers expect setup skills before the first class.
- Paid Nspire reference sheets on [Teachers Pay Teachers](https://www.teacherspayteachers.com/Product/AP-Statistics-Sampling-Distributions-Reference-Sheet-TI-Nspire-Guide-16396137) (undated).

I found nothing that shows the Nspire screen after every key press together with rubric-style wording. That is an absence in a limited search, not proof.

## 4. Desmos in AP Statistics

### 4.1 What is official

- Desmos came to the AP Stats exam in May 2026. The 2025-26 Coordinator's Manual ([PDF](https://apcentral.collegeboard.org/media/pdf/ap-coordinators-manual-part-2.pdf)) says: "The Inference menu now includes the statistical capabilities needed for the AP Exam."
- Handhelds are still allowed, up to 2, plus Desmos ([calculator policy](https://apstudents.collegeboard.org/exam-policies-guidelines/calculator-policies), read 2026-12-24). All Nspire models, CAS included, are on the approved list.
- "Only the built-in Desmos calculator through Bluebook can be used during an AP Exam, not the web-based or app-based calculator." (same page)
- For 2026-27, the College Board version of the graphing calculator differs from desmos.com only in having images, folders and notes disabled, and log mode automatic for some regressions ([Desmos PDF](https://desmos.com/assessment-pdfs/CollegeBoard_Desmos_Calculator_AP_SAT.pdf), "Updated for SY2026-2027"). Practice link: `desmos.com/testing/collegeboard/graphing`.
- Desmos warns that "updates to the calculator on desmos.com during the school year don’t usually appear on that year’s tests" ([Help Center](https://help.desmos.com/hc/en-us/articles/30913914831757), updated 2026-12-04). So any Desmos page should be built and checked in the testing version.

### 4.2 What students and teachers struggle with

| Pain point | Evidence | Strength |
|---|---|---|
| Not finding the stats tools. They sit behind + > Inference | 2026-05-07, [exam day](https://www.reddit.com/r/APStudents/comments/1t6nsgg/): "I was clicking everywhere on that thing and couldn't figure it out". This student first thought that it was only the scientific calculator, then edited the post to say that Desmos can do the same things | 1 student |
| Inference tools missing in Bluebook in May 2026 | [2026-05-08](https://www.reddit.com/r/APStatistics/comments/1t6t3sd/): "I noticed there were no inference procedures." [2026-05-08](https://www.reddit.com/r/APStudents/comments/1t7k1ls/): "like 50% students did and 50% students didn’t." A commenter blames an out-of-date Bluebook app. A teacher, [2026-05-18](https://www.reddit.com/r/APStatistics/comments/1tg665l/), said that a student found it "highly nerfed from what he had used all year" | 3 separate reports; **no official confirmation found** |
| How to write Desmos work on an FRQ | [2026-04-29](https://www.reddit.com/r/APStatistics/comments/1sz9bpz/): "how much work am I meant to show if I'm not going through all these steps and just finding it off desmos". Also asked in the [2026-05-06 thread](https://www.reddit.com/r/APStatistics/comments/1t56tvh/), where nobody was sure | 2 students, plus teachers' questions quoted on [mathcoachblog](https://mathcoachblog.com/2025/09/21/thoughts-on-calc-speak/) |
| Finding the Desmos version of invNorm and invT | [2026-04-02](https://www.reddit.com/r/APStatistics/comments/1sams3i/): "Do you have the commands that correspond to invNorm and invT on desmos?" In the same thread: "there aren't any guides for stats" | 1-2 students |
| Which Desmos is on the exam | [2026-10-24](https://www.reddit.com/r/APStatistics/comments/1xeai6x/) and [2026-05-18](https://www.reddit.com/r/APStatistics/comments/1tg665l/) | 2 students |
| Small screen | 2025-09-19, a commenter in [r/APStatistics](https://www.reddit.com/r/APStatistics/comments/1nkg82m/): hard "to see the calculator and the question at the same time" | 1 person |
| Not real stats software | 2025-07-24, AP Stats teacher, [mrmathman](https://mrmathman.com/blog/2025/7/24/desmos-is-here): "I wish it was stats software, not graphing software with stats functions pasted in." He still calls it a big positive | 1 teacher |

### 4.3 How to write Desmos work: now answered

Before May 2026 nobody could say. The **2026 Scoring Guidelines** (Question 3, [PDF](https://apcentral.collegeboard.org/media/pdf/ap26-sg-statistics.pdf)) now name Desmos functions (symbols re-ordered):

- `normaldist(mean = 109, standard deviation = 16)` earns the distribution-and-parameters component.
- `binomialdist(n = 10, p = 0.2459)` earns it too. `binomialdist(10, 0.2459)` "does not satisfy component 1 because the binomial parameters are not labeled."
- None of the examples I read give a Desmos form for the boundary component, so the student needs a probability statement such as P(X ≥ 3) or a shaded, labeled sketch.

So the rule is the same as on the TI. It is stricter in practice, because `normaldist(109, 16)` on its own shows no boundary at all.

### 4.4 Desmos vs the Nspire for this site's tasks

From Desmos Help ([Probability Distributions](https://help.desmos.com/hc/en-us/articles/360022401451-Probability-Distributions), 2026-07-27; [Inference](https://help.desmos.com/hc/en-us/articles/36537968880141-Inference), 2026-07-27; [Statistics](https://help.desmos.com/hc/en-us/articles/4405633253389-Statistics), 2026-07-20). I have not tested these in the testing calculator.

| Task | Desmos | Trap |
|---|---|---|
| Normal probability | `normaldist(m,s)`, then Left / Right / Inner / Outer, or `.cdf(a,b)` | One number in `.cdf()` means area to the left |
| Inverse normal | Bounds option, or `.inversecdf(area)` | Area is from the left, as with invNorm |
| Binomial, exactly k | `binomialdist(n,p).pdf(k)`, or click a bar | |
| Binomial, a range | `binomialdist(n,p).cdf(a,b)` | "at least" vs "more than" still has to be turned into whole-number bounds |
| Mean, SD, five-number summary | `stats(L)`; `stdev` is sample, `stdevp` is population | Same sx vs σx choice as on the TI |
| Boxplot, histogram, dotplot | `boxplot`, `histogram`, `dotplot` | |
| Discrete random variable | `discretedist(values, weights)` | Recent addition; check that it is in the exam version. Weights that don't add to 1 are normalized silently |
| Tests | Inference menu, `ttest`, `zproptest`, `chisqtest` | Tails default to Both. The null value starts at 0, according to [MathInSite](https://mathinsite.com/how-to-find-p-value-desmos) (reviewed 2026-10) |

### 4.5 Are students leaving handhelds for Desmos?

**Evidence that they are**

- 2026-08-20, former CX II owner, [r/APStudents](https://www.reddit.com/r/APStudents/comments/1vthedj/): "For me desmos is just so much faster and easier to use than a calculator like my previous TI-Nspire CX II". Replies: "my class is taught only in desmos"; "I didn't even bring a calculator to AP Stats last year and I got a 5."; "i took the exam with desmos only and got a 4".
- 2025-07-24, AP Stats teacher's plan, [mrmathman](https://mrmathman.com/blog/2025/7/24/desmos-is-here): "A graphing calculator is optional" and "Teach all stats commands in Desmos".
- 2026-09-01, dissertation on four New York suburban districts, [CUNY](https://academicworks.cuny.edu/context/gc_etds/article/7971/viewcontent/lin_diss_final.pdf): all four replaced TI calculators with Desmos or GeoGebra. **Two had used Nspires**: one across the school, one for Precalculus, AP Calculus and AP Statistics. The districts were chosen because they switched, so this is not a rate.

**Evidence that handhelds stay**

- 2026-05-18, teacher, [r/APStatistics](https://www.reddit.com/r/APStatistics/comments/1tg665l/): "all of my students had a TI Nspire but I had one student use Desmos."
- 2025, TI-commissioned EdWeek survey, [TI](https://ti-enews-education.ti.com/ti-edweek-whitepaper-request): "91% of teachers use handheld calculators for instruction". TI paid for it and has an interest.
- 2026-10-01, [MathInSite](https://mathinsite.com/best-calculator-for-ap-statistics) says that Desmos is enough for the exam, but keeps a handheld for class tests without laptops and as an exam-day backup.
- The May 2026 reports of missing tools are themselves a reason to know a handheld.

**Counter-evidence on whether this site is needed.** Desmos is free, on the exam, and several students call it easier. Math Medic's pitch for it is "No more memorizing calculator keystrokes." For a student who can choose freely, learning Desmos may be the better use of time. The site is clearly useful when the class has Nspires and takes paper or no-laptop tests. **Ask the teacher two things: do class tests allow laptops, and which tool will students use on May 11?** If the answer is Desmos, the extension matters more than finishing every Nspire page.

## 5. The 2026-27 course and the May 11, 2027 exam

From [AP Central: exam](https://apcentral.collegeboard.org/courses/ap-statistics/exam), [revisions](https://apcentral.collegeboard.org/courses/ap-statistics/future-revisions), [calculator policy](https://apstudents.collegeboard.org/exam-policies-guidelines/calculator-policies) and the [new course description](https://apcentral.collegeboard.org/media/pdf/ap-statistics-course-and-exam-description.pdf), all read 2026-12-24:

- Tuesday, May 11, 2027. Fully digital: free-response answers are typed in Bluebook, with no paper booklet.
- 42 multiple-choice questions (4 choices each) and 4 free-response questions worth 10 points each. Each section is 90 minutes and 50% of the score.
- Removed: geometric distribution, combining random variables, analyzing departures from linearity, chi-square goodness of fit, inference for slopes.
- New for 2027: "Nongraphing calculators are not allowed, even those with the required statistics computational capabilities."
- On writing: calculations should include "identifying the distribution, labeling relevant values exacted from the problem, and indicating boundaries and direction, along with showing a correct answer." ("exacted" is in the original.) Students should practise "translating output from technology (i.e., “calculator speak”) into appropriate statistical language."
- Typing: the [Digital Response Guidelines](https://apcentral.collegeboard.org/media/pdf/ap-statistics-digital-response-guidelines.pdf) accept `mu`, `sigma`, `x-bar`, `p-hat`, `<=`, `>=`. Write an interval as "from 2.5 to 5.5", not "2.5-5.5".

**For the site:** exam lines use μ, σ, ∞ and ≥. A typed version under each one would help in 2027. The new 10-point rubrics are not public beyond the course description's samples, so the 2023-26 labeling rules are the best available guide, not a guarantee.

## 6. Who uses the Nspire

- **No figure for the Nspire's share of AP Stats students was found.** College Board publishes none that I could find.
- TI as a brand sold 93% of US graphing calculators in 2013-14 (**OLD**, [Mic, 2015-09-28](https://www.mic.com/articles/125829/your-old-texas-instruments-graphing-calculator-still-costs-a-fortune-heres-why)). This does not split TI-84 from Nspire.
- Teachers describe the TI-84 as normal and the Nspire as the exception: 2023-02-10, [r/teaching](https://www.reddit.com/r/teaching/comments/10yxley/): "Nspire was definitely not standard in the vast majority of high schools." In the same thread, one teacher had just moved to "a district that only has nspires". So use looks clustered by school or district.
- In a survey answered by 30 of 127 Long Island districts (December 2022), every district that named a model named a TI-84 (same [dissertation](https://academicworks.cuny.edu/context/gc_etds/article/7971/viewcontent/lin_diss_final.pdf)).
- Other groups seen: IB students (non-CAS CX II-T), Australian VCE students (CAS), and students who bought one for calculus and carried it into stats.
- The SAT stopped allowing CAS models from August 2025 ([archived policy](https://web.archive.org/web/20250714202613/https:/satsuite.collegeboard.org/sat/what-to-bring-do/calculator-policy)). AP exams still allow them. This may push new buyers to the non-CAS CX II, which fits the site's target model.

## 7. Suggested order of work (inference, not evidence)

1. Keep the labeled exam line on every page. Add a probability statement to the binomial lines and a typed version for Bluebook.
2. Start with choosing the right function: exactly / at most / at least / between, with the bounds.
3. Keep a short starter path: new document, enter and name a list, one-variable statistics.
4. Add a Domain error help box after testing each cause on a CX II.
5. For Desmos, reuse the same tasks and practice problems with a calculator switch, not a separate site. Start with normal, inverse normal and binomial, where the 2026 rubric gives accepted wording. Build in the College Board testing version.

## 8. Looked for and not found

- A **2026 Chief Reader Report**. AP Central listed 2026 scoring guidelines and samples but no report on the day I looked.
- Any official statement on the May 2026 missing-Desmos-tools reports, or on retests for them.
- The Nspire's share of AP Stats students, or the share of 2026 test-takers who used Desmos.
- Recent student complaints about the Nspire's **boxplots, histograms or catalogue**. These pages rest on the syllabus, not on complaints.
- A teacher criticising a named Nspire handout.
- Posts by IB **statistics** students on the Nspire. The IB posts found are about the calculator in general.

## 9. Limits

- Private spaces were not read, including the AP Stats teacher Facebook group and the AP Community. YouTube comments were not read either. Teachers probably talk most there.
- Reddit search returns the top 25 results per query and misses things. One thread (ur8fr2) came back with no comments.
- College Board PDFs were read as extracted passages, not page by page.
- Two Desmos claims about exam behaviour come from single commenters. Treat them as leads.
- Paid calls: about 47 Reddit credits and 18 Exa calls, over the 50 or so requested. The overrun came from the added Desmos and teacher questions.
