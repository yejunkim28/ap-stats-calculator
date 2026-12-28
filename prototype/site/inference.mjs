// Units 3, 4 and 5: proportions, means and regression. Same shape as the topics in data.mjs.
import { calcPage, listPage, nameList, nameSecond, typeData, dotplot, step, type, menuTip } from "./data.mjs";
import { propInterval, propTest, twoPropInterval, twoPropTest, chiSquare, meanInterval, meanTest, twoMeanInterval, twoMeanTest, summary, regression } from "./stats.mjs";

export const SCREENS = {
  "calc-stat-menu": "The Statistics list on a Calculator page, just opened",
  "calc-intervals": "The Confidence Intervals list, just opened",
  "calc-tests": "The Stat Tests list, just opened",
  "prop-interval-empty": "The 1-Prop z Interval box, just opened",
  "prop-interval-ok": "The 1-Prop z Interval box with 124, 200 and 0.95 typed in, and OK highlighted",
  "prop-interval-results": "The 1-Prop z Interval results, with CLower, CUpper, p̂ and ME replaced by question marks",
  "prop-test-empty": "The 1-Prop z Test box, just opened",
  "prop-test-ha": "The 1-Prop z Test box with 0.30, 57 and 150 typed in, and the Alternate Hyp list open",
  "prop-test-ok": "The 1-Prop z Test box, all filled in, with “prop > p0” chosen and OK highlighted",
  "prop-test-results": "The 1-Prop z Test results, with z, PVal and p̂ replaced by question marks",
  "two-prop-interval-empty": "The 2-Prop z Interval box, just opened",
  "two-prop-interval-ok": "The 2-Prop z Interval box with 84, 120, 65, 130 and 0.95 typed in, and OK highlighted",
  "two-prop-interval-results": "The 2-Prop z Interval results, with CLower, CUpper, p̂Diff and ME replaced by question marks",
  "two-prop-test-empty": "The 2-Prop z Test box, just opened",
  "two-prop-test-ha": "The 2-Prop z Test box with 64, 100, 45 and 90 typed in, and the Alternate Hyp list open",
  "two-prop-test-ok": "The 2-Prop z Test box, all filled in, with “p1 > p2” chosen and OK highlighted",
  "two-prop-test-results": "The 2-Prop z Test results, with z, PVal and the three p̂ values replaced by question marks",
  "matrix-menu": "The Matrix & Vector list, just opened",
  "matrix-create": "The Create list, just opened",
  "matrix-size-empty": "The Create a Matrix box, just opened",
  "matrix-size": "The Create a Matrix box with 2 rows and 3 columns, and OK highlighted",
  "matrix-empty": "An empty table with 2 rows and 3 columns",
  "matrix-filled": "The table with all six counts typed in",
  "matrix-stored": "The table stored as obs, after pressing enter",
  "chi-square-empty": "The χ² 2-way Test box, just opened",
  "chi-square-ok": "The χ² 2-way Test box with obs chosen and OK highlighted",
  "chi-square-results": "The χ² 2-way Test results, with χ² and PVal replaced by question marks",
  "chi-square-expected": "The table of expected counts, with the numbers replaced by question marks",
  "input-method": "The t Interval box that asks for the Data Input Method, just opened",
  "input-stats": "The Data Input Method box with Stats chosen",
  "mean-interval-empty": "The t Interval box, just opened",
  "mean-interval-ok": "The t Interval box with 6.8, 1.2, 36 and 0.95 typed in, and OK highlighted",
  "mean-interval-results": "The t Interval results, with CLower, CUpper and ME replaced by question marks",
  "mean-test-empty": "The t Test box, just opened",
  "mean-test-ha": "The t Test box with 500, 497.5, 7.2 and 40 typed in, and the Alternate Hyp list open",
  "mean-test-ok": "The t Test box, all filled in, with “μ < μ0” chosen and OK highlighted",
  "mean-test-results": "The t Test results, with t and PVal replaced by question marks",
  "diff-named": "The name diff at the top of column A",
  "list-diff": "The diff list, showing the first five of its six values",
  "input-data": "The t Test box that asks for the Data Input Method, over the spreadsheet, with Data chosen",
  "pairs-test-empty": "The t Test box for a list, just opened",
  "pairs-test-list": "The t Test box with 0 typed in and the List names open on diff",
  "pairs-test-ha": "The t Test box with 0 and diff filled in, and the Alternate Hyp list open",
  "pairs-test-ok": "The t Test box with 0, diff and “μ > μ0”, and OK highlighted",
  "pairs-test-results": "The results in columns B and C, with t and PVal replaced by question marks",
  "two-mean-interval-empty": "The 2-Sample t Interval box, just opened",
  "two-mean-interval-ok": "The 2-Sample t Interval box, all filled in, with Pooled at No and OK highlighted",
  "two-mean-interval-results": "The 2-Sample t Interval results, with CLower, CUpper, x̄Diff and ME replaced by question marks",
  "two-mean-test-empty": "The 2-Sample t Test box, just opened",
  "two-mean-test-ha": "The 2-Sample t Test box with all six numbers typed in, and the Alternate Hyp list open",
  "two-mean-test-ok": "The 2-Sample t Test box, all filled in, with “μ1 > μ2” chosen, Pooled at No and OK highlighted",
  "two-mean-test-results": "The 2-Sample t Test results, with t, PVal and df replaced by question marks",
  "study-named": "The names hours and score at the top of columns A and B",
  "list-study": "The hours and score lists, showing the first five rows",
  "data-study": "A new Data & Statistics page with the hours values as scattered dots",
  "variable-study": "The list of names that opens at the bottom of the graph, showing hours and score",
  "dotplot-hours": "The dotplot of hours",
  "variable-score": "The list of names that opens at the left of the graph, showing hours and score",
  "scatter": "The scatterplot of score against hours",
  "scatter-point": "The scatterplot with the pointer on the point above 5, with its score replaced by a question mark",
  "regression-empty": "The Linear Regression (a+bx) box, just opened",
  "regression-x": "The X List names, open on hours",
  "regression-y": "The Y List names, open on score",
  "regression-ok": "The Linear Regression (a+bx) box with hours, score and OK highlighted",
  "regression-results": "The results in columns C and D, with a and b replaced by question marks",
  "regression-more": "More results, with r² and r replaced by question marks",
  "scatter-menu": "The menu, open over the scatterplot",
  "scatter-analyze": "The Analyze list, just opened, with Regression at number 6 and Residuals at number 7",
  "scatter-regression": "The Regression list, just opened",
  "scatter-line": "The scatterplot with its regression line, and the numbers in the equation replaced by question marks",
  "scatter-residuals": "The Residuals list, just opened",
  "residuals": "The residual plot under the scatterplot",
  "residual-point": "The residual plot with the pointer on the dot for 5 hours, and its residual replaced by a question mark",
};
export const GROUPS = [
  { name: "Proportions", hint: "Percents, yes or no answers, two-way tables" },
  { name: "Means", hint: "Averages of measurements" },
  { name: "Regression", hint: "Two number variables" },
];

// ---- Steps ----
const statMenu = (kind, first = {}) => [
  step("Press menu.", "The menu opens over the page.", ["menu"], "calc-menu", { stuck: "If the menu has no Statistics in it, you’re not on a Calculator page. Go back to step 1.", ...first }),
  step("Choose Statistics.", "It’s number 6 in the menu.", ["6"], "calc-stat-menu", { stuck: menuTip }),
  kind === "interval"
    ? step("Choose Confidence Intervals.", "It’s number 6 in this list too.", ["6"], "calc-intervals", { stuck: menuTip })
    : step("Choose Stat Tests.", "It’s number 7 in the list.", ["7"], "calc-tests", { stuck: menuTip }),
];
const open = (kind) => [...calcPage, ...statMenu(kind)];
const put = (field, say, why, value, screen) => ({ ...type(say, why, value, screen), field });
const level = (screen) => put("C Level", "Type the confidence level. Here it’s 0.95.", "Use a decimal, not 95.", "0.95", screen);

// ---- Checks ----
const lowerEnd = (i, fallback, more = []) => ({
  answer: i.lower, label: "What is the lower end of your interval?", fallback,
  mistakes: [{ value: i.upper, text: "That’s CUpper, the upper end. Look for CLower." }, { value: i.mid, text: "That’s the middle of the interval. Look for CLower." }, { value: i.margin, text: "That’s ME, the margin of error. Look for CLower." }, ...more],
});
const pValue = (test, tail, stat, sign, fallback, more = []) => ({
  answer: test[tail], label: "What is the p-value?", probability: true, fallback,
  mistakes: [
    { value: test.stat, text: `That’s ${stat}, the test statistic. Look for PVal.` },
    { value: test.two, text: `That’s for ≠. This question needs ${sign}, so change Ha.` },
    { value: test[tail === "left" ? "right" : "left"], text: `Ha points the wrong way. This question needs ${sign}.` },
    ...more,
  ],
});

const confident = (what) => [`We are 95% confident that the interval from (lower end) to (upper end) captures ${what}.`];
// Units 3 and 4: one box for each topic. `id` starts the names of its pictures: id-empty, id-ok and id-results.
const openBox = (kind, number, name, id, why) => [
  ...open(kind),
  step(`Choose ${name}.`, `It’s number ${number} in the list. ${why}`, [String(number)], `${id}-empty`, { note: "Yours may have old numbers in it. Type over them.", stuck: `If the box doesn’t say ${name} at the top, press esc and try again.` }),
];
// The t boxes ask for Data or Stats before they show their own box.
const openStats = (kind, number, name, id, why) => {
  const other = name === "t Interval" ? {} : { note: `This picture is from t Interval. Yours says ${name}.` };
  return [
    ...open(kind),
    step(`Choose ${name}.`, `It’s number ${number} in the list. ${why}`, [String(number)], "input-method", { ...other, stuck: `If the box doesn’t say ${name} at the top, press esc and try again.` }),
    step("Choose Stats.", "You have the mean and SD, not a list of data.", ["right", "down", "enter"], "input-stats", { ...other, press: "If it doesn’t say Stats, press <b>▶</b>, choose <b>Stats</b> and press <b>enter</b>.", stuck: "If you have the actual numbers instead, put them in a list first and choose Data." }),
    step("Go to the next box.", "This is where your numbers go.", ["tab", "enter"], `${id}-empty`, { press: "Press <b>tab</b> until <b>OK</b> is blue, then press <b>enter</b>.", note: "Yours may have old numbers in it. Type over them.", stuck: "If this box asks for a list, you chose Data. Press esc and start again from the menu." }),
  ];
};
const count = "Type a count here, not a percent. If you only have a percent, multiply it by the sample size and round to a whole number.";
const checkBox = (id) => step("Check your numbers.", "They should match your problem. The last tab moved you to OK.", [], `${id}-ok`, { press: "Look at each line before you go on.", stuck: "To fix a number, press tab until you’re back on its line, then type it again." });
const alternate = (id, ha, why, meaning, more = [], first = {}) => [
  step("Open the Alternate Hyp list.", "Alternate Hyp is the calculator’s name for Ha.", ["right"], `${id}-ha`, { stuck: "If the list doesn’t open, press tab until you’re on the Alternate Hyp line, then press ▶.", ...first }),
  step(`Choose Ha: ${ha}.`, `${why} ${meaning}`, ["down", "enter"], `${id}-ok`, { press: `Use <b>▲</b> and <b>▼</b> until <b>${ha.replace(">", "&gt;").replace("<", "&lt;")}</b> is highlighted, then press <b>enter</b>.`, stuck: "Read the question again: “greater” is >, “less” is <, “different” is ≠." }),
  ...more,
  { ...checkBox(id), why: "The numbers and Ha should match your problem.", keys: ["tab"], press: "Press <b>tab</b> until <b>OK</b> is blue. Look at each line before you go on." },
];
const propError = "If you see an error, check that the confidence level is a decimal, like 0.95, and that no count is bigger than its sample size.";
const pooled = (screen, press) => step("Leave Pooled at No.", "AP Statistics doesn’t pool for two means.", ["tab"], screen, { press, stuck: "If it says Yes, press ▶, choose No and press enter." });
const masked = "Your own numbers appear where the ? marks are.";
const getInterval = (id, stuck = "If you see an error, check that the confidence level is a decimal, like 0.95.") => step("Press enter, then find CLower and CUpper.", "They are the lower and upper ends of your interval.", ["enter"], `${id}-results`, { note: masked, stuck });
const getTest = (id, stat) => step("Press enter, then find PVal.", `PVal is the p-value. Write down ${stat} too, because you need ${stat === "z" ? "both" : "them all"} on the exam.`, ["enter"], `${id}-results`, { note: masked, stuck: "A p-value like 2E−5 means 0.00002, a very small number." });
// Both endings, so there's no finished conclusion to copy.
const endings = (claim) => [
  ["If your p-value is less than 0.05:", `Because the p-value is less than 0.05, we reject H₀. There is convincing evidence that ${claim}.`],
  ["If it’s greater than 0.05:", `Because the p-value is greater than 0.05, we fail to reject H₀. There is not convincing evidence that ${claim}.`],
];
const pickEnding = "Use the ending that matches your p-value. Never write “accept H₀”.";
const both = "Name the procedure, check its conditions, then write the interval in a sentence. The two numbers alone aren’t enough.";

const LUNCH = propInterval(124, 200, 0.95), APP = propTest(0.3, 57, 150);
const JOBS = twoPropInterval(84, 120, 65, 130, 0.95), CARE = twoPropTest(64, 100, 45, 90);
export const LUNCHES = [[28, 22, 10], [18, 24, 18]];
const CHI = chiSquare(LUNCHES);
const SLEEP = meanInterval(6.8, 1.2, 36, 0.95), WATER = meanTest(500, 497.5, 7.2, 40);
export const DIFFS = [5, 3, -1, 7, 4, 3];
const D = summary(DIFFS), PAIRS = meanTest(0, D.mean, D.sd, D.n);
const before = summary([70, 65, 80, 74, 68, 77]), after = summary([75, 68, 79, 81, 72, 80]);
const TRIP = [28.4, 6.1, 30, 24.9, 5.4, 35], COMMUTE = twoMeanInterval(...TRIP, 0.95);
const GROW = [21.5, 4.2, 40, 19.8, 3.9, 38], PLANTS = twoMeanTest(...GROW);
export const HOURS = [1, 2, 3, 5, 6, 7], SCORE = [61, 68, 70, 79, 82, 90];
const LINE = regression(HOURS, SCORE);
const study = "Six students wrote down how many hours they studied and their test score. Hours: 1, 2, 3, 5, 6, 7. Scores: 61, 68, 70, 79, 82, 90.";
const enterStudy = [...listPage, nameList("hours", "hours-named"), nameSecond("score", "study-named"),
  step("Type both lists, starting in row 1.", "Each student’s hours and score go in the same row.", ["left", "down", "enter"], "list-study", { press: "Use the arrows to go to row 1 under <b>hours</b>. Type each value and press <b>enter</b>. Then do the same under <b>score</b>.", note: "The sixth row is just below these.", stuck: "Leave the gray = row empty. If old numbers are in a column, delete them first." })];
const drawScatter = [
  ...enterStudy,
  ...dotplot("hours", "data-study", "variable-study", "dotplot-hours", 7).map((s) => (s.screen === "dotplot-hours" ? { ...s, why: "This is the explanatory variable, the one you predict from." } : s)),
  step("Click the left side of the graph.", "The same list of names opens.", ["click"], "variable-score", { press: "Move the pointer to “Click to add variable” at the left, then press <b>click</b>." }),
  step("Choose score.", "This is the response variable, the one you predict.", ["down", "enter"], "scatter", { press: "Press <b>▼</b> until <b>score</b> is highlighted, then press <b>enter</b>.", stuck: "Check the names on the graph. If hours is on the left, press ctrl, then esc to undo, and start the graph again." }),
];
const behind = { note: "The page behind the menu is from another example." };
const sheetMenu = [
  step("Press menu.", "Stay on the spreadsheet page.", ["menu"], "pets-menu", { ...behind, stuck: "If you don’t see Statistics, press esc, click on the table, and try again." }),
  step("Choose Statistics.", "It’s number 4 in the menu.", ["4"], "pets-stats", { ...behind, stuck: menuTip }),
];
const analyze = [
  step("Press menu.", "The menu opens over the graph.", ["menu"], "scatter-menu", { stuck: "If you don’t see Plot Type, press esc, click on the graph, and try again." }),
  step("Choose Analyze.", "It’s number 4 in the menu. It may be spelled Analyse.", ["4"], "scatter-analyze", { stuck: menuTip }),
];
const DATA = ["Enter your data", 6], GRAPH = ["Draw the scatterplot", 6];
const boxParts = (name, open, n) => [[`Open ${name}`, open], ["Type your numbers", n], ["Get the answer", 1]];

export const QUESTIONS = [
  {
    slug: "one-prop-interval", group: 5, unit: 3, name: "One proportion: interval",
    example: "What percent of all students bring lunch from home?",
    marks: { 124: "c", 200: "a", "95%": "b", "0.95": "b" }, parts: boxParts("1-Prop z Interval", 7, 4),
    intro: ["In a random sample of 200 students at a large school, 124 bring lunch from home. Use 95% confidence.", "Use this to estimate one percent or proportion. If the question gives you a claim to check, like “more than half”, use the test instead."],
    see: "one-prop-test",
    idea: { title: "Use a 1-Prop z Interval", interval: "p̂", text: "p̂ is the proportion in your sample. The interval goes the same distance on both sides of it." },
    steps: [
      ...openBox("interval", 5, "1-Prop z Interval", "prop-interval", "“1-Prop” means one proportion."),
      { ...put("Successes, x", "Type the number of successes. Here it’s 124.", "This is how many students bring lunch.", "124", "prop-interval-ok"), stuck: count },
      put("n", "Type the sample size. Here it’s 200.", "This is everyone you asked.", "200", "prop-interval-ok"),
      level("prop-interval-ok"), checkBox("prop-interval"), getInterval("prop-interval", propError),
    ],
    check: lowerEnd(LUNCH, "Compare your three numbers with these: 124, 200 and 0.95."),
    write: { let: "One-sample z interval for p, the proportion of all students at the school who bring lunch from home.", stack: true, line: ["Conditions: random sample; 200 is less than 10% of all students; 124 successes and 76 failures are both at least 10.", ...confident("the true proportion of all students at the school who bring lunch from home")], note: both },
  },
  {
    slug: "one-prop-test", group: 5, unit: 3, name: "One proportion: test",
    example: "Do more than 30% of customers use the app?",
    marks: { 150: "a", 57: "c", "30%": "b", "0.30": "b" }, parts: boxParts("1-Prop z Test", 7, 6),
    intro: ["In a random sample of 150 customers, 57 use the store’s app. Use α = 0.05.", "Use this to check a claim about one percent or proportion. If the question only asks you to estimate it, use the interval instead."],
    see: "one-prop-interval",
    idea: { title: "Use a 1-Prop z Test", tail: { side: "right", stat: "z" }, text: "The p-value is the shaded area: how likely a sample like yours is if H₀ is true. A small p-value is evidence for Ha." },
    steps: [
      ...openBox("test", 5, "1-Prop z Test", "prop-test", "“1-Prop” means one proportion."),
      put("p0", "Type the claimed proportion. Here it’s 0.30.", "This is p₀, the number in H₀. Use a decimal, not 30.", "0.30", "prop-test-ok"),
      { ...put("Successes, x", "Type the number of successes. Here it’s 57.", "This is how many customers use the app.", "57", "prop-test-ok"), stuck: count },
      put("n", "Type the sample size. Here it’s 150.", "This is everyone in the sample.", "150", "prop-test-ok"),
      ...alternate("prop-test", "prop > p0", "“More than 30%” means greater than.", "On this screen, prop means p."), getTest("prop-test", "z"),
    ],
    check: pValue(APP, "right", "z", ">", "Compare your numbers with these: 0.30, 57 and 150.", [{ value: 57 / 150, text: "That’s p̂, the proportion in the sample. Look for PVal." }]),
    write: { let: "One-sample z test for p, the proportion of all customers who use the app.", stack: true, line: ["H₀: p = 0.30, Ha: p > 0.30", "Conditions: random sample; 150 is less than 10% of all customers; 150(0.30) = 45 and 150(0.70) = 105 are both at least 10.", "z ≈ your number, p-value ≈ your number"], ends: endings("more than 30% of all customers use the app"), note: pickEnding },
  },
  {
    slug: "two-prop-interval", group: 5, unit: 3, name: "Two proportions: interval",
    example: "How much more common are jobs for juniors than for sophomores?",
    marks: { 84: "a", 120: "a", 65: "d", 130: "d", "95%": "b", "0.95": "b" }, parts: boxParts("2-Prop z Interval", 7, 6),
    intro: ["In separate random samples from a large district, 84 of 120 juniors and 65 of 130 sophomores have a job. Use 95% confidence.", "Use this to estimate the difference between two groups’ percents. If the question asks whether there is a difference, use the test instead."],
    see: "two-prop-test",
    idea: { title: "Use a 2-Prop z Interval", interval: "p̂₁ − p̂₂", text: "Pick which group is group 1 and keep that order everywhere. Here juniors are group 1. If the interval doesn’t contain 0, it’s evidence that the two groups differ." },
    steps: [
      ...openBox("interval", 6, "2-Prop z Interval", "two-prop-interval", "“2-Prop” means two proportions."),
      { ...put("Successes, x1", "Type group 1’s successes. Here it’s 84.", "These are the juniors with a job.", "84", "two-prop-interval-ok"), stuck: count },
      put("n1", "Type group 1’s size. Here it’s 120.", "This is all the juniors in the sample.", "120", "two-prop-interval-ok"),
      { ...put("Successes, x2", "Type group 2’s successes. Here it’s 65.", "These are the sophomores with a job.", "65", "two-prop-interval-ok"), stuck: count },
      put("n2", "Type group 2’s size. Here it’s 130.", "This is all the sophomores in the sample.", "130", "two-prop-interval-ok"),
      level("two-prop-interval-ok"), checkBox("two-prop-interval"), getInterval("two-prop-interval", propError),
    ],
    check: lowerEnd(JOBS, "Compare your numbers with these: 84, 120, 65, 130 and 0.95.", [{ value: -JOBS.upper, text: "Your groups are the other way around. Put the juniors first." }]),
    write: { let: "Two-sample z interval for p₁ − p₂, where p₁ is the proportion of all juniors with a job and p₂ is the proportion of all sophomores with a job.", stack: true, line: ["Conditions: two independent random samples; each is less than 10% of its group; 84, 36, 65 and 65 are all at least 10.", ...confident("the true difference (juniors − sophomores) in the proportions who have a job")], note: both },
  },
  {
    slug: "two-prop-test", group: 5, unit: 3, name: "Two proportions: test",
    example: "Does the new treatment help more people?",
    marks: { 64: "a", 100: "a", 45: "d", 90: "d" }, parts: boxParts("2-Prop z Test", 7, 7),
    intro: ["Volunteers were randomly assigned to two groups. 64 of 100 people on the new treatment improved, and 45 of 90 people on a placebo improved. Use α = 0.05.", "Use this to check whether two groups’ percents differ. If the question asks how big the difference is, use the interval instead."],
    see: "two-prop-interval",
    idea: { title: "Use a 2-Prop z Test", tail: { side: "right", stat: "z" }, text: "H₀ says the two proportions are equal. The p-value is how likely a gap like yours is if that’s true." },
    steps: [
      ...openBox("test", 6, "2-Prop z Test", "two-prop-test", "“2-Prop” means two proportions."),
      { ...put("Successes, x1", "Type group 1’s successes. Here it’s 64.", "These are the people who improved on the new treatment.", "64", "two-prop-test-ok"), stuck: count },
      put("n1", "Type group 1’s size. Here it’s 100.", "This is everyone on the new treatment.", "100", "two-prop-test-ok"),
      { ...put("Successes, x2", "Type group 2’s successes. Here it’s 45.", "These are the people who improved on the placebo.", "45", "two-prop-test-ok"), stuck: count },
      put("n2", "Type group 2’s size. Here it’s 90.", "This is everyone on the placebo.", "90", "two-prop-test-ok"),
      ...alternate("two-prop-test", "p1 > p2", "“Help more” means group 1 is greater.", "Group 1 is the new treatment."), getTest("two-prop-test", "z"),
    ],
    check: pValue(CARE, "right", "z", ">", "Compare your numbers with these: 64, 100, 45 and 90.", [{ value: 109 / 190, text: "That’s p̂, the two groups combined. Look for PVal." }]),
    write: { let: "Two-sample z test for p₁ − p₂, where p₁ and p₂ are the proportions who would improve with the new treatment and with a placebo.", stack: true, line: ["H₀: p₁ = p₂, Ha: p₁ > p₂", "Conditions: randomly assigned; combined proportion 109/190 ≈ 0.574, so the expected successes (57.4, 51.6) and failures (42.6, 38.4) are all at least 10.", "z ≈ your number, p-value ≈ your number"], ends: endings("the new treatment helps a greater proportion of people like these than a placebo"), note: `${pickEnding} In an experiment with random assignment, you don’t need the 10% condition.` },
  },
  {
    slug: "chi-square", group: 5, unit: 3, name: "Two-way table: chi-square test",
    example: "Is lunch choice related to grade level?",
    parts: [["Open a table", 7], ["Type your counts", 5], ["Open the chi-square test", 4], ["Choose your table", 2], ["Get the answer", 2]],
    intro: ["A random sample of 120 students was sorted by grade level and lunch choice. Is there an association between the two? Use α = 0.05.", "Use this when you have counts in a two-way table."],
    idea: { title: "Use a χ² 2-way Test", grid: { head: ["", "Home", "Cafeteria", "Off campus"], rows: [["Juniors", ...LUNCHES[0]], ["Seniors", ...LUNCHES[1]]] }, text: "Type only the counts, without the totals. The test compares your counts with the ones you’d expect if there were no association.", table: [["One sample, sorted two ways", "Test for independence"], ["Separate samples or groups, sorted one way", "Test for homogeneity"]], after: "This test has two names, depending on how the data was collected. The steps are the same, but the words you write change." },
    steps: [
      ...calcPage,
      step("Press menu.", "The menu opens over the page.", ["menu"], "calc-menu", { stuck: "If the menu has no Matrix & Vector in it, you’re not on a Calculator page. Go back to step 1." }),
      step("Choose Matrix & Vector.", "It’s number 7 in the menu. A matrix is a table of numbers.", ["7"], "matrix-menu", { stuck: menuTip }),
      step("Choose Create.", "It’s number 1 in the list.", ["1"], "matrix-create", { stuck: menuTip }),
      step("Choose Matrix.", "It’s number 1 in this list too.", ["1"], "matrix-size-empty", { stuck: "If you don’t see a box that asks for rows and columns, press esc and start again from the menu." }),
      put("Number of rows", "Type the number of rows. Here it’s 2.", "Juniors and seniors. Don’t count a row of totals.", "2", "matrix-size"),
      put("Number of columns", "Type the number of columns. Here it’s 3.", "The three lunch choices. Don’t count a column of totals.", "3", "matrix-size"),
      step("Press enter.", "An empty table appears.", ["enter"], "matrix-empty", { stuck: "If the table is the wrong size, press ctrl, then esc to undo, and start again from the menu." }),
      step("Type the six counts.", "Go across the first row, then the second. The last tab moves you out of the table.", ["tab"], "matrix-filled", { press: "Type <b>28</b>, <b>22</b>, <b>10</b>, <b>18</b>, <b>24</b> and <b>18</b>. Press <b>tab</b> after each one.", stuck: "Each count gets its own box. If you skipped one, use the arrows to go back." }),
      step("Store it as obs.", "This gives the table a name. “obs” is short for observed.", ["ctrl", "var", "enter"], "matrix-stored", { press: "Press <b>ctrl</b>, then <b>var</b>. An arrow appears. Type <b>obs</b>, then press <b>enter</b>.", stuck: "If the arrow is inside the table, press del to erase it. Press ▶ until you’re past the table, then try again." }),
      ...statMenu("test", { note: "Your table is still on the page, behind the menu." }),
      step("Choose χ² 2-way Test.", "It’s number 8 in the list. Not χ² GOF, which isn’t in the course.", ["8"], "chi-square-empty", { stuck: "If the box says χ² GOF, press esc and choose χ² 2-way Test instead." }),
      step("Choose obs as the Observed Matrix.", "That’s the table you stored.", ["right", "enter"], "chi-square-ok", { press: "Press <b>▶</b> to see your names. Choose <b>obs</b>, then press <b>enter</b>.", stuck: "If obs isn’t there, the table wasn’t stored. Press esc and go back to the step called “Store it as obs”." }),
      step("Check the name.", "Observed Matrix should be obs.", ["tab"], "chi-square-ok", { press: "Press <b>tab</b> until <b>OK</b> is blue." }),
      getTest("chi-square", "χ² and df"),
      step("Show the expected counts.", "They all have to be at least 5. You need to list them on the exam.", ["var", "down", "enter"], "chi-square-expected", { press: "Press <b>var</b>. Choose <b>stat.expmatrix</b> and press <b>enter</b>. Then press <b>enter</b> again.", note: masked, stuck: "If stat.expmatrix isn’t in the list, run the test first." }),
    ],
    check: {
      answer: CHI.p, label: "What is the p-value?", probability: true, fallback: "Check the six counts in your table, row by row.",
      mistakes: [{ value: CHI.stat, text: "That’s χ², the test statistic. Look for PVal." }, { value: CHI.df, text: "That’s df, the degrees of freedom. Look for PVal." }],
    },
    write: { let: "Chi-square test for independence, because this is one sample sorted two ways.", stack: true, line: ["H₀: There is no association between grade level and lunch choice. Ha: There is an association.", "Conditions: random sample; 120 is less than 10% of all students; all expected counts are at least 5. (List them.)", "χ² ≈ your number, df = your number, p-value ≈ your number"], ends: endings("there is an association between grade level and lunch choice"), note: `${pickEnding} For a test for homogeneity, H₀ says the distribution of lunch choice is the same for all juniors and all seniors, and Ha says it’s different.` },
  },
  {
    slug: "one-mean-interval", group: 6, unit: 4, name: "One mean: interval",
    example: "How long do students sleep, on average?",
    marks: { "6.8": "c", "1.2": "d", 36: "a", "95%": "b", "0.95": "b" }, parts: boxParts("t Interval", 9, 5),
    intro: ["A random sample of 36 students at a large school slept a mean of 6.8 hours, with a standard deviation of 1.2 hours. Use 95% confidence.", "Use this to estimate one average. If you have the actual numbers instead of the mean and SD, put them in a list and choose Data instead of Stats. For before-and-after data, follow the steps in Matched pairs."],
    see: "one-mean-test",
    idea: { title: "Use a t Interval", interval: "x̄", text: "Use t for means, not z, because you have the sample’s SD and not the whole population’s." },
    steps: [
      ...openStats("interval", 2, "t Interval", "mean-interval", "Not z Interval, which needs the population’s SD."),
      put("x̄", "Type the sample mean. Here it’s 6.8.", "This is x̄.", "6.8", "mean-interval-ok"),
      put("sx", "Type the sample SD. Here it’s 1.2.", "This is sx.", "1.2", "mean-interval-ok"),
      put("n", "Type the sample size. Here it’s 36.", "This is how many students were in the sample.", "36", "mean-interval-ok"),
      level("mean-interval-ok"), checkBox("mean-interval"), getInterval("mean-interval"),
    ],
    check: lowerEnd(SLEEP, "Compare your numbers with these: 6.8, 1.2, 36 and 0.95.", [{ value: 6.8 - 1.959964 * 0.2, text: "That’s from a z Interval. Choose t Interval." }]),
    write: { let: "One-sample t interval for μ, the mean sleep of all students at the school.", stack: true, line: ["Conditions: random sample; 36 is less than 10% of all students; 36 is at least 30.", ...confident("the true mean number of hours that all students at the school sleep")], note: `${both} If n is less than 30, graph the data and say it has no strong skew or outliers.` },
  },
  {
    slug: "one-mean-test", group: 6, unit: 4, name: "One mean: test",
    example: "Are the bottles underfilled, on average?",
    marks: { 500: "b", "497.5": "c", "7.2": "d", 40: "a" }, parts: boxParts("t Test", 9, 7),
    intro: ["The label says 500 mL. A random sample of 40 bottles has a mean of 497.5 mL and a standard deviation of 7.2 mL. Use α = 0.05.", "Use this to check a claim about one average. If the question only asks you to estimate it, use the interval instead. If you have the actual numbers, put them in a list and choose Data instead of Stats."],
    see: "one-mean-interval",
    idea: { title: "Use a t Test", tail: { side: "left", stat: "t" }, text: "The p-value is the shaded area: how likely a sample mean this low is if the true mean really is 500." },
    steps: [
      ...openStats("test", 2, "t Test", "mean-test", "Not z Test, which needs the population’s SD."),
      put("μ0", "Type the claimed mean. Here it’s 500.", "This is μ₀, the number in H₀.", "500", "mean-test-ok"),
      put("x̄", "Type the sample mean. Here it’s 497.5.", "This is x̄.", "497.5", "mean-test-ok"),
      put("sx", "Type the sample SD. Here it’s 7.2.", "This is sx.", "7.2", "mean-test-ok"),
      put("n", "Type the sample size. Here it’s 40.", "This is how many bottles were in the sample.", "40", "mean-test-ok"),
      ...alternate("mean-test", "μ < μ0", "“Underfilled” means less than.", "μ0 is the claimed mean."), getTest("mean-test", "t and df"),
    ],
    check: pValue(WATER, "left", "t", "<", "Compare your numbers with these: 500, 497.5, 7.2 and 40."),
    write: { let: "One-sample t test for μ, the mean amount in all bottles.", stack: true, line: ["H₀: μ = 500, Ha: μ < 500", "Conditions: random sample; 40 is less than 10% of all bottles; 40 is at least 30.", "t ≈ your number, df = 40 − 1 = 39, p-value ≈ your number"], ends: endings("the mean amount in all bottles is less than 500 mL"), note: `${pickEnding} If n is less than 30, graph the data and say whether you see strong skew or outliers.` },
  },
  {
    slug: "matched-pairs", group: 6, unit: 4, name: "Matched pairs: test",
    example: "Did the same students do better after the review?",
    parts: [["Enter the differences", 5], ["Open t Test", 6], ["Fill in the box", 6], ["Get the answer", 1]],
    intro: ["Six randomly chosen students took a quiz before and after a review. Did scores go up, on average? Use α = 0.05.", "Use this when each value has a partner, like before and after, or two treatments on the same person. If the two groups are different people, use Two means instead. For an interval, choose t Interval and use the same list of differences."],
    see: "two-mean-test",
    idea: { title: "Subtract first, then test one list", grid: { head: ["Student", "A", "B", "C", "D", "E", "F"], rows: [["Before", 70, 65, 80, 74, 68, 77], ["After", 75, 68, 79, 81, 72, 80], ["After − before", ...DIFFS.map((d) => String(d).replace("-", "−"))]] }, text: "Six pairs become six differences. That’s one list, so it’s a one-sample t test on the differences." },
    steps: [
      ...listPage,
      nameList("diff", "diff-named"),
      { ...typeData("list-diff"), why: "Type the six differences: 5, 3, −1, 7, 4 and 3. Go down past the gray = row first.", note: "The sixth value is just below these.", stuck: "For −1, use the (−) key next to enter, not the subtract key. Your first value goes in row 1." },
      ...sheetMenu,
      step("Choose Stat Tests.", "It’s number 4 in the list.", ["4"], "calc-tests", { ...behind, stuck: menuTip }),
      step("Choose t Test.", "It’s number 2 in the list. Not 2-Sample t Test, because the pairs are now one list.", ["2"], "input-data", { stuck: "If the box doesn’t say t Test at the top, press esc and try again." }),
      step("Choose Data.", "Data means you have a list.", ["right", "enter"], "input-data", { press: "If it doesn’t say Data, press <b>▶</b>, choose <b>Data</b> and press <b>enter</b>." }),
      step("Go to the next box.", "This is where your list goes.", ["tab", "enter"], "pairs-test-empty", { press: "Press <b>tab</b> until <b>OK</b> is blue, then press <b>enter</b>.", stuck: "If this box asks for x̄, you chose Stats. Press esc and start again from the menu." }),
      put("μ0", "Type the claimed mean. Here it’s 0.", "H₀ says the mean difference is 0.", "0", "pairs-test-ok"),
      step("Choose diff as the List.", "Check this line every time, because it may already have something else in it.", ["right", "enter"], "pairs-test-list", { press: "Press <b>▶</b> to see your lists. Choose <b>diff</b>, then press <b>enter</b>.", stuck: "If the names don’t open, type diff on that line instead." }),
      step("Leave the Frequency List at 1.", "Each difference counts once.", ["tab"], "pairs-test-ok", { press: "Press <b>tab</b> to reach the line. If it says 1, leave it." }),
      ...alternate("pairs-test", "μ > μ0", "“Go up” means after − before is greater than 0.", "μ0 is 0 here.", [], { keys: ["tab", "right"], press: "Press <b>tab</b> to go to the Alternate Hyp line, then press <b>▶</b>." }), getTest("pairs-test", "t and df"),
    ],
    check: pValue(PAIRS, "right", "t", ">", "Check your six differences: 5, 3, −1, 7, 4 and 3.", [{ value: twoMeanTest(after.mean, after.sd, 6, before.mean, before.sd, 6).right, text: "That’s from a 2-Sample t Test. These are the same students, so test the differences." }]),
    write: { let: "One-sample t test for μ_diff, the mean difference (after − before) in quiz scores for all students like these.", stack: true, line: ["H₀: μ_diff = 0, Ha: μ_diff > 0", "Conditions: random sample; 6 is less than 10% of all students. 6 is less than 30, so graph the differences: the graph shows (no strong skew or outliers, or what you see).", "t ≈ your number, df = 6 − 1 = 5, p-value ≈ your number"], ends: endings("scores go up after the review, on average"), note: `Say which way you subtracted. ${pickEnding} To graph the differences, follow the steps in Boxplot and outliers.` },
  },
  {
    slug: "two-mean-interval", group: 6, unit: 4, name: "Two means: interval",
    example: "How much longer is the trip in City A?",
    marks: { "28.4": "a", "6.1": "a", 30: "a", "24.9": "d", "5.4": "d", 35: "d", "95%": "b", "0.95": "b" }, parts: boxParts("2-Sample t Interval", 9, 9),
    intro: ["Two separate random samples of workers gave their trip to work in minutes. City A: 30 workers, mean 28.4, SD 6.1. City B: 35 workers, mean 24.9, SD 5.4. Use 95% confidence.", "Use this to estimate the difference between two separate groups. If the same people were measured twice, use Matched pairs instead."],
    see: "two-mean-test",
    idea: { title: "Use a 2-Sample t Interval", interval: "x̄₁ − x̄₂", text: "Pick which group is group 1 and keep that order everywhere. Here City A is group 1. If the interval doesn’t contain 0, it’s evidence that the two means differ." },
    steps: [
      ...openStats("interval", 4, "2-Sample t Interval", "two-mean-interval", "“2-Sample” means two separate groups."),
      put("x̄1", "Type group 1’s mean. Here it’s 28.4.", "This is City A.", "28.4", "two-mean-interval-ok"),
      put("sx1", "Type group 1’s SD. Here it’s 6.1.", "This is City A.", "6.1", "two-mean-interval-ok"),
      put("n1", "Type group 1’s size. Here it’s 30.", "This is City A.", "30", "two-mean-interval-ok"),
      put("x̄2", "Type group 2’s mean. Here it’s 24.9.", "This is City B.", "24.9", "two-mean-interval-ok"),
      put("sx2", "Type group 2’s SD. Here it’s 5.4.", "This is City B.", "5.4", "two-mean-interval-ok"),
      put("n2", "Type group 2’s size. Here it’s 35.", "This is City B.", "35", "two-mean-interval-ok"),
      level("two-mean-interval-ok"), pooled("two-mean-interval-ok", "If it says No, press <b>tab</b>."), checkBox("two-mean-interval"), getInterval("two-mean-interval"),
    ],
    check: lowerEnd(COMMUTE, "Check each group’s mean, SD and size, then the level, 0.95.", [{ value: -COMMUTE.upper, text: "Your groups are the other way around. Put City A first." }, { value: twoMeanInterval(...TRIP, 0.95, true).lower, text: "Pooled is set to Yes. Change it to No." }]),
    write: { let: "Two-sample t interval for μ₁ − μ₂, where μ₁ and μ₂ are the mean trip times of all workers in City A and City B.", stack: true, line: ["Conditions: two independent random samples; each is less than 10% of its city’s workers; 30 and 35 are both at least 30.", ...confident("the true difference (City A − City B) in mean trip time, in minutes")], note: both },
  },
  {
    slug: "two-mean-test", group: 6, unit: 4, name: "Two means: test",
    example: "Do plants grow taller with the fertilizer?",
    marks: { 40: "a", "21.5": "a", "4.2": "a", 38: "d", "19.8": "d", "3.9": "d" }, parts: boxParts("2-Sample t Test", 9, 10),
    intro: ["Plants were randomly assigned to two groups and measured in centimeters. Fertilizer: 40 plants, mean 21.5, SD 4.2. No fertilizer: 38 plants, mean 19.8, SD 3.9. Use α = 0.05.", "Use this to check whether the means of two separate groups differ. If the same people or things were measured twice, use Matched pairs instead."],
    see: "two-mean-interval",
    idea: { title: "Use a 2-Sample t Test", tail: { side: "right", stat: "t" }, text: "H₀ says the two means are equal. The p-value is how likely a gap like yours is if that’s true." },
    steps: [
      ...openStats("test", 4, "2-Sample t Test", "two-mean-test", "“2-Sample” means two separate groups."),
      put("x̄1", "Type group 1’s mean. Here it’s 21.5.", "This is the fertilizer group.", "21.5", "two-mean-test-ok"),
      put("sx1", "Type group 1’s SD. Here it’s 4.2.", "This is the fertilizer group.", "4.2", "two-mean-test-ok"),
      put("n1", "Type group 1’s size. Here it’s 40.", "This is the fertilizer group.", "40", "two-mean-test-ok"),
      put("x̄2", "Type group 2’s mean. Here it’s 19.8.", "This is the group with no fertilizer.", "19.8", "two-mean-test-ok"),
      put("sx2", "Type group 2’s SD. Here it’s 3.9.", "This is the group with no fertilizer.", "3.9", "two-mean-test-ok"),
      put("n2", "Type group 2’s size. Here it’s 38.", "This is the group with no fertilizer.", "38", "two-mean-test-ok"),
      ...alternate("two-mean-test", "μ1 > μ2", "“Taller” means group 1 is greater.", "Group 1 is the fertilizer group.", [pooled("two-mean-test-ok", "Press <b>tab</b> to go to the Pooled line. If it says No, leave it.")]), getTest("two-mean-test", "t and df"),
    ],
    check: pValue(PLANTS, "right", "t", ">", "Check each group’s mean, SD and size."),
    write: { let: "Two-sample t test for μ₁ − μ₂, where μ₁ and μ₂ are the mean heights of plants like these with and without the fertilizer.", stack: true, line: ["H₀: μ₁ = μ₂, Ha: μ₁ > μ₂", "Conditions: randomly assigned; 40 and 38 are both at least 30.", "t ≈ your number, df ≈ your number, p-value ≈ your number"], ends: endings("plants like these grow taller with the fertilizer, on average"), note: `${pickEnding} In an experiment with random assignment, you don’t need the 10% condition.` },
  },
  {
    slug: "scatterplot", group: 7, unit: 5, name: "Scatterplot",
    example: "Do scores go up with study time?",
    parts: [DATA, GRAPH, ["Read it", 1]],
    intro: [`${study} Do scores go up with study time?`, "Use this to show how two number variables go together. If you need an equation or a prediction, use the regression line."],
    see: "regression-line",
    idea: { title: "Put what you’re predicting on the left", plot: "points", text: "The explanatory variable (hours) goes on the bottom. The response variable (score) goes on the left." },
    steps: [
      ...drawScatter,
      step("Read a point.", "Two numbers appear: the hours, then the score.", ["left", "right"], "scatter-point", { press: "Move the pointer over the point above <b>5</b>.", note: "Your own number appears where the ? is.", stuck: "The numbers show one point at a time. Move the pointer slowly until they appear." }),
    ],
    check: { answer: 79, label: "What score goes with 5 hours?", fallback: "Move the pointer to the point above 5 on the bottom axis.", mistakes: [{ value: 5, text: "That’s the hours. Read the other value." }, { value: 82, text: "That’s the point for 6 hours." }, { value: 70, text: "That’s the point for 3 hours." }] },
    write: { stack: true, line: ["There is a (strong, moderate or weak), (positive or negative), (linear or nonlinear) association between hours studied and test score, with (no unusual points, or the point that doesn’t fit)."], note: "Choose the words that match your graph. You need all four: strength, direction, form and unusual points. Use the names of your variables." },
  },
  {
    slug: "regression-line", group: 7, unit: 5, name: "Regression line, r and r²",
    example: "What score do you predict from the hours studied?",
    parts: [DATA, ["Open Linear Regression (a+bx)", 4], ["Choose your lists", 3], ["Read the answers", 2]],
    intro: [`${study} What is the equation of the regression line?`, "Use this when you need an equation, a slope, r, r² or a prediction. If the question asks whether a line is a good model, use the residual plot."],
    see: "residual-plot",
    idea: { title: "Use Linear Regression (a+bx)", plot: "line", text: "One command gives you all four numbers.", table: [["a", "the y-intercept"], ["b", "the slope"], ["r", "strength and direction, from −1 to 1"], ["r²", "how much of the variation in y the line explains"]] },
    steps: [
      ...enterStudy, ...sheetMenu,
      step("Choose Stat Calculations.", "It’s number 1 in the list.", ["1"], "pets-stat-list", { ...behind, stuck: menuTip }),
      step("Choose Linear Regression (a+bx).", "It’s number 4 in the list.", ["4"], "regression-empty", { stuck: "If the box says (mx+b), press esc and choose (a+bx). The line is the same, but the letters are different." }),
      step("Choose hours as the X List.", "X is what you predict from.", ["right", "enter"], "regression-x", { press: "Press <b>▶</b> to see your lists. Choose <b>hours</b>, then press <b>enter</b>.", stuck: "If the names don’t open, type hours on that line instead." }),
      step("Choose score as the Y List.", "Y is what you predict.", ["tab", "right", "down", "enter"], "regression-y", { press: "Press <b>tab</b>, then <b>▶</b>. Choose <b>score</b>, then press <b>enter</b>.", stuck: "If the names don’t open, type score on that line instead." }),
      step("Check your two lists.", "X List should be hours, and Y List should be score.", ["tab"], "regression-ok", { press: "Leave the other lines alone. Press <b>tab</b> until <b>OK</b> is blue.", stuck: "If you swap X and Y, r stays the same but the line is wrong." }),
      step("Press enter, then find a and b.", "a is the y-intercept and b is the slope.", ["enter"], "regression-results", { note: masked, stuck: "If you can’t see the results, press ▶ to move across the table." }),
      step("Scroll down to r² and r.", "They’re just below b.", ["down"], "regression-more", { press: "Press <b>▼</b> until you reach them.", note: masked }),
    ],
    check: {
      answer: LINE.b, label: "What is the slope, b?", fallback: "Check both lists, and that hours is the X List.",
      mistakes: [{ value: LINE.a, text: "That’s a, the y-intercept. The slope is b." }, { value: LINE.r, text: "That’s r, the correlation. The slope is b." }, { value: LINE.r2, text: "That’s r². The slope is b." }, { value: regression(SCORE, HOURS).b, text: "Your lists are swapped. hours is the X List and score is the Y List." }],
    },
    write: { stack: true, line: ["predicted score = (your a) + (your b)(hours)", "Slope: For each additional hour studied, the predicted score (increases or decreases) by about (your b) points.", "y-intercept: For 0 hours studied, the predicted score is about (your a) points.", "r: The linear association between hours studied and test score is (strong, moderate or weak) and (positive or negative).", "r²: About (your r² as a percent) of the variation in test scores is explained by the linear relationship with hours studied."], note: "Write “predicted” and use the names of your variables, not x and y. To predict, put a value into your equation. Predictions outside the range of your data are less reliable, and that includes 0 hours here." },
  },
  {
    slug: "residual-plot", group: 7, unit: 5, name: "Residual plot",
    example: "Is a line a good model for this data?",
    parts: [DATA, GRAPH, ["Show the regression line", 4], ["Show the residual plot", 4], ["Read a residual", 1]],
    intro: [`${study} Is a line a good model?`, "Use this to check whether a line fits, or to find how far off one prediction is. If you need the slope, r or r², use the regression line."],
    see: "regression-line",
    idea: { title: "Look for no pattern", plot: "residuals", text: "A residual is the actual value minus the predicted value. If the dots look random, a line fits. If they make a curve, it doesn’t." },
    steps: [
      ...drawScatter, ...analyze,
      step("Choose Regression.", "It’s number 6 in the list.", ["6"], "scatter-regression", { stuck: menuTip }),
      step("Choose Show Linear (a+bx).", "The line and its equation appear. Write down the equation, because you need it to show your work.", ["2"], "scatter-line", { press: "Press <b>2</b>.", note: masked, stuck: "If the wrong line appears, press ctrl, then esc to undo, and try again." }),
      ...analyze.map((s, i) => (i ? s : { ...s, why: "Now you’ll add the residual plot.", note: "Your line is on the graph too." })),
      step("Choose Residuals.", "It’s number 7 in the list.", ["7"], "scatter-residuals", { stuck: "If Residuals is gray, the regression line isn’t showing. Press esc and go back to step 13." }),
      step("Choose Show Residual Plot.", "It opens under the scatterplot. Look for a pattern in the dots.", ["2"], "residuals", { press: "Press <b>2</b>.", stuck: "If you see squares on the graph instead, you chose Show Residual Squares. Press ctrl, then esc to undo." }),
      step("Read the residual for 5 hours.", "Two numbers appear: the hours, then the residual.", ["left", "right"], "residual-point", { press: "On the bottom graph, move the pointer over the dot for <b>5</b> hours.", note: "Your own number appears where the ? is.", stuck: "If the numbers don’t appear, work it out: put 5 into your equation, then subtract that from 79." }),
    ],
    check: {
      answer: 79 - LINE.at(5), label: "What is the residual for the student who studied 5 hours?", fallback: "Put 5 into the line’s equation. Then subtract: actual score minus predicted score.",
      mistakes: [{ value: LINE.at(5) - 79, text: "You subtracted the wrong way. It’s actual minus predicted." }, { value: LINE.at(5), text: "That’s the predicted score. Now subtract it from the actual score, 79." }],
    },
    write: { stack: true, line: ["Residual for 5 hours = actual − predicted = 79 − (your prediction) ≈ your answer points", "The line predicted (too high or too low) for this student."], ends: [["If the dots have no pattern:", "The residual plot shows no clear pattern, so a linear model is appropriate."], ["If the dots make a curve:", "The residual plot shows a curved pattern, so a linear model is not appropriate."]], note: "A negative residual means the line predicted too high. A positive one means it predicted too low. Use the ending that matches your plot." },
  },
];
