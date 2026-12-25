// Every page. `name` is its title; `example` is a question like the ones it answers.
// **bold** marks the words that make an example different.
import { binomPdf, binomCdf, normCdf, invNorm } from "../../build/stats.js";

// A topic is a draft until every step and tip has been tried on a real calculator. Then add its slug here,
// like "exactly". Its Draft label on the home page goes away once all its screenshots are in too.
export const CHECKED = new Set([]);

const digits = (s) => [...String(s)].map((c) => ({ ".": "dot", "-": "neg" })[c] ?? c);
export const step = (say, why, keys, screen, more = {}) => ({ do: say, why, keys, screen, ...more });

// ---- Screens to capture. Pages that share a step share its screenshot. ----
export const SCREENS = {
  home: "The home screen",
  "add-page": "The list of page types after choosing New",
  "calc-empty": "An empty Calculator page",
  "calc-menu": "The menu on a Calculator page, just opened",
  "calc-probability": "The Probability list, just opened",
  "calc-dist": "The Distributions list, just opened",
  "calc-random": "The Random list, just opened",
  "binompdf-empty": "The Binomial Pdf box, just opened",
  "binompdf-n": "The Binomial Pdf box with 20 as the number of trials",
  "binompdf-p": "The Binomial Pdf box with 0.10 typed as the chance of success",
  "binompdf-x": "The Binomial Pdf box with 4 typed as the X Value",
  "binompdf-ok": "The Binomial Pdf box, all filled in, with OK highlighted",
  "binomcdf-empty": "The Binomial Cdf box, just opened",
  "binomcdf-n": "The Binomial Cdf box with 20 as the number of trials",
  "binomcdf-p": "The Binomial Cdf box with 0.10 typed as the chance of success",
  "binomcdf-at-least-lower": "The Binomial Cdf box with 4 typed as the lower bound",
  "binomcdf-at-least-upper": "The Binomial Cdf box with 20 typed as the upper bound",
  "binomcdf-at-least-ok": "The Binomial Cdf box, all filled in, with OK highlighted",
  "binomcdf-at-most-upper": "The Binomial Cdf box with 4 typed as the upper bound",
  "binomcdf-between-lower": "The Binomial Cdf box with 2 typed as the lower bound",
  "binomcdf-between-upper": "The Binomial Cdf box with 4 typed as the upper bound",
  "normcdf-empty": "The Normal Cdf box, just opened",
  "normcdf-above-lower": "The Normal Cdf box with 120 as the lower bound",
  "normcdf-above-upper": "The Normal Cdf box with 10000 as the upper bound",
  "normcdf-above-mean": "The Normal Cdf box with 100 typed as the mean",
  "normcdf-above-sd": "The Normal Cdf box with 15 typed as the standard deviation",
  "normcdf-below-lower": "The Normal Cdf box, after leaving −∞ as the lower bound",
  "normcdf-below-upper": "The Normal Cdf box with 85 typed as the upper bound",
  "normcdf-below-mean": "The Normal Cdf box with 100 typed as the mean",
  "normcdf-below-ok": "The Normal Cdf box all filled in, with OK highlighted",
  "normcdf-between-lower": "The Normal Cdf box with 85 typed as the lower bound",
  "normcdf-between-upper": "The Normal Cdf box with 120 typed as the upper bound",
  "normcdf-between-mean": "The Normal Cdf box with 100 typed as the mean",
  "normcdf-between-sd": "The Normal Cdf box with 15 typed as the standard deviation",
  "normcdf-between-ok": "The Normal Cdf box all filled in, with OK highlighted",
  "invnorm-empty": "The Inverse Normal box, just opened",
  "invnorm-area": "The Inverse Normal box with 0.90 typed as the area",
  "invnorm-mean": "The Inverse Normal box with 100 typed as the mean",
  "invnorm-sd": "The Inverse Normal box with 15 typed as the standard deviation",
  "invnorm-ok": "The Inverse Normal box all filled in, with OK highlighted",
  "list-empty": "An empty Lists & Spreadsheet page",
  "list-top": "The top cell of column A, selected",
  "hours-named": "The name hours at the top of column A",
  "list-hours": "The hours list with all five values typed in",
  "calc-second": "An empty Calculator page, as page 1.2",
  "sum-hours": "sum(hours) typed on a Calculator page, before pressing enter",
  "sum-result": "sum(hours) after pressing enter, with the answer replaced by a question mark",
  "list-named": "The name minutes at the top of column A",
  "list-minutes": "The minutes list with all five values typed in",
  "stats-menu": "The spreadsheet menu, open on Statistics",
  "stats-list": "The Stat Calculations list, on One-Variable Statistics",
  "onevar-lists": "The box that asks for the number of lists",
  "onevar-minutes": "The One-Variable Statistics box, with a[] as the X1 List",
  "onevar-results": "The results in columns B and C, with the values replaced by question marks",
  "onevar-more": "The rest of the results: the quartiles, the median and the maximum, with the values replaced by question marks",
  "sleep-named": "The name sleep at the top of column A",
  "list-sleep": "The sleep list with all five values typed in",
  "page-list": "The list of page types, opened with ctrl and doc",
  "data-empty": "A new Data & Statistics page with scattered dots and the pointer on Click to add variable at the bottom",
  "variable-list": "The list of names that opens at the bottom of the graph, showing sleep",
  "dotplot-sleep": "The dotplot of sleep",
  "graph-menu": "The menu on a graph page, just opened",
  "graph-menu-bars": "The menu, open over the histogram",
  "plot-type": "The Plot Type menu, just opened",
  "histogram-menu": "The Plot Properties menu, on Histogram Properties",
  "histogram-sleep": "The histogram of sleep",
  "histogram-properties": "The Histogram Properties list, just opened",
  "bin-settings": "The Bin Settings list, on Equal Bin Width",
  "bin-width": "The Equal Bin Width Settings box, before typing",
  "bin-width-2": "The Equal Bin Width Settings box with a width of 2 typed in",
  "histogram-cut-off": "The histogram with a bar width of 2, with the tallest bar cut off",
  "graph-menu-cut-off": "The menu, open over the cut-off histogram",
  "window-zoom": "The Window/Zoom list, just opened",
  "zoom-out": "The graph after choosing Zoom - Out, with a magnifying glass as the pointer",
  "histogram-zoomed": "The whole histogram after zooming out",
  "apps-named": "The name apps at the top of column A",
  "list-apps": "The apps list, showing the first five of its six values",
  "data-apps": "A new Data & Statistics page with the apps values as scattered dots",
  "variable-apps": "The list of names that opens at the bottom of the graph, showing apps",
  "dotplot-apps": "The dotplot of apps",
  "apps-menu": "The menu, open over the dotplot of apps",
  "apps-plot-type": "The Plot Type menu, open over the dotplot of apps",
  "boxplot-apps": "The boxplot of apps, with a separate dot at 25",
  "boxplot-q1": "The boxplot with the pointer on the left end of the box, showing Q1: 5",
  "boxplot-median": "The boxplot with the pointer on the line inside the box, showing Median: 6",
  "boxplot-q3": "The boxplot with the pointer on the right end of the box, showing Q3: 8",
  "boxplot-dot": "The boxplot with the pointer on the separate dot, showing 25",
  "lhand-named": "The name lhand at the top of column A",
  "rhand-named": "The names lhand and rhand at the top of columns A and B",
  "list-hands": "The lhand and rhand lists, both filled in",
  "data-hands": "A new Data & Statistics page with the lhand values as scattered dots",
  "variable-hands": "The list of names that opens at the bottom of the graph, showing lhand and rhand",
  "dotplot-lhand": "The dotplot of lhand",
  "lhand-menu": "The menu, open over the dotplot of lhand",
  "lhand-plot-type": "The Plot Type menu, open over the dotplot of lhand",
  "boxplot-left": "The boxplot of lhand",
  "boxplot-left-menu": "The menu, open over the boxplot of lhand",
  "boxplot-properties": "The Plot Properties list, with Add X Variable at number 5",
  "add-variable": "The small list that opens after Add X Variable, showing lhand and rhand",
  "boxplot-hands": "Both boxplots on one scale",
  "median-lhand": "Both boxplots, with the pointer on the line inside the lhand box, showing Median: 310",
  "median-rhand": "Both boxplots, with the pointer on the line inside the rhand box, showing Median: 280",
  "pets-named": "The name pets at the top of column A",
  "prob-named": "The name prob at the top of column B",
  "list-pets": "The pets list with 0, 1, 2 and 3",
  "list-prob": "The pets and prob lists, both filled in",
  "pets-menu": "The spreadsheet menu, just opened",
  "pets-stats": "The Statistics list, just opened",
  "pets-stat-list": "The Stat Calculations list, just opened",
  "pets-lists": "The box that asks for the number of lists, over the pets table",
  "onevar-pets": "The One-Variable Statistics box, with c[] as the X1 List",
  "onevar-pets-x1": "The X1 List names, open on pets",
  "onevar-pets-freq": "The Frequency List names, just opened",
  "onevar-pets-prob": "The Frequency List names, with prob highlighted",
  "onevar-pets-ok": "The One-Variable Statistics box with pets, prob and OK highlighted",
  "pets-results": "The results in columns C and D, with the answers replaced by question marks",
  "pets-more": "More results, starting with the standard deviation, which is replaced by a question mark",
  "randint-empty": "randInt() with nothing typed in it yet",
  "randint-class": "randInt(1,25,10) typed, before pressing enter",
  "randint-list": "A list of 10 random numbers from 1 to 25, with 6 in it twice",
  "randint-shots": "randInt(1,10,10) typed, before pressing enter",
  "randint-game": "One game: a list of 10 random numbers from 1 to 10",
  "randint-games": "Three games, one on each line",
  "settings-list": "The Settings list, just opened",
  "settings": "The Document Settings box, with Display Digits at Float 12",
  "settings-digits": "The Display Digits choices, just opened",
  "settings-fix-list": "The Display Digits choices, with Fix 4 highlighted",
  "settings-ok": "The Document Settings box with Fix 4 chosen and OK highlighted",
  "divide": "20.0÷3 typed on a Calculator page, before pressing enter",
  "divide-result": "20.0 divided by 3 after pressing enter, with the answer replaced by a question mark",
  "multiply": "0.35×120 typed on a Calculator page, before pressing enter",
  "multiply-result": "0.35 times 120 after pressing enter, with the answer replaced by a question mark",
};

// ---- Steps that many pages share ----
const save = "If it asks whether to save, choose No, unless you still need the old work.";
export const menuTip = "Press esc to close the menu, then press menu to start again.";
const typedTip = "If you typed a wrong number, press del to erase it. Press tab to move to the next line.";
export const filled = "When it’s all filled in, it looks like this.";

const homePage = step("Go to the home screen.", "It’s the key with the house on it.", ["on"], "home", { stuck: "If you see your old work, press on again." });
const newDoc = [homePage, step("Start a new document.", "A list of page types opens.", ["1"], "add-page", { press: "Press <b>1</b> (New).", stuck: save })];
export const calcPage = [...newDoc, step("Add a Calculator page.", "It’s number 1 in the list.", ["1"], "calc-empty", { stuck: "If you’re not sure what page you’re on, press on and start a new document again." })];
export const listPage = [...newDoc, step("Add a Lists & Spreadsheet page.", "It’s number 4 in the list.", ["4"], "list-empty")];

const openMenu = step("Press menu.", "The menu opens over the page.", ["menu"], "calc-menu", { stuck: "If the menu has no Probability in it, you’re not on a Calculator page. Go back to step 1." });
const openProbability = step("Choose Probability.", "It’s number 5 in the menu.", ["5"], "calc-probability", { stuck: menuTip });
const openRandInt = [
  ...calcPage, openMenu, openProbability,
  step("Choose Random.", "It’s number 4 in the list.", ["4"], "calc-random", { stuck: menuTip }),
  step("Choose Integer.", "This types randInt() for you. An integer is a whole number.", ["2"], "randint-empty", { stuck: "If you see something other than randInt, press del to erase it, then press menu to start again." }),
];
const openDistributions = [...calcPage, openMenu, openProbability, step("Choose Distributions.", "It’s number 5 in this list too.", ["5"], "calc-dist", { stuck: menuTip })];
const distribution = (name, id, number, not) => [
  ...openDistributions,
  step(`Choose ${name}.`, `It’s number ${number} in the list. ${not.why}`, [String(number)], `${id}-empty`, { stuck: not.stuck }),
];
// The two binomial commands are lettered, not numbered. Pressing the letter opens the box, even for B, which is below the bottom of the screen.
const binomialBox = (name, id, letter, where, not) => [
  ...openDistributions,
  step(`Choose ${name}.`, `${where} ${not.why}`, [letter], `${id}-empty`, { note: "Yours may have old numbers in it. Type over them.", stuck: not.stuck }),
  own("Type the number of tries. Here it’s 20.", "This is n, the size of your sample.", "20", `${id}-n`),
  own("Type the chance of success. Here it’s 0.10.", "Use a decimal, not 10.", "0.10", `${id}-p`),
];
// A typed number with its own picture, taken before tab is pressed.
const own = (say, why, value, screen) => ({ ...type(say, why, value, screen), note: undefined });
const pressOk = (screen) => step("Check your numbers.", "They should match your problem. The last tab moved you to OK.", [], screen, { press: "Look at each line before you go on.", stuck: "To fix a number, press tab until you’re back on its line, then type it again." });
// Without a picture of OK highlighted, the box from the last number still shows what to check.
const checkBox = (screen, last) => (`${screen}-ok` in SCREENS ? pressOk(`${screen}-ok`) : { ...pressOk(`${screen}-${last}`), note: "On your calculator, OK is blue now." });
export const type = (say, why, value, screen, last) => step(say, why, [...digits(value), ...(last ? [] : ["tab"])], screen, { yours: digits(value), stuck: typedTip, ...(last ? {} : { note: filled }) });
const enter = (why = "Your calculator shows the answer. Check it below.", stuck) => step("Press enter.", why, ["enter"], null, { stuck });

export const listStep = (names, screen) => step(`Type your data into ${names}.`, "Name the list in the very top cell. Then go down past the gray = row and start in row 1.", ["enter"], screen, { press: "Press <b>enter</b> after the name and after each value.", help: "enter-data", stuck: "The name goes in the very top cell, above row 1. If old numbers are in the column, delete them first." });
const nameList = (name, screen) => step(`Name the list ${name}.`, "The name goes at the very top, beside the letter A.", ["up", "enter"], screen, { press: `Press <b>▲</b> until you reach the top. Type <b>${name}</b>, then press <b>enter</b>.`, help: "enter-data", stuck: "If you see an error, you typed the name one row too low. Press esc and go up one more." });
const typeData = (screen) => step("Type your data, starting in row 1.", "The box is now on the gray = row, so go down one first.", ["down", "enter"], screen, { press: "Press <b>▼</b> once. Then type each value and press <b>enter</b>.", stuck: "Leave the gray = row empty. Your first value goes in row 1. If old numbers are in the column, delete them first." });
export const graphPage = step("Add a Data & Statistics page.", "This is the page that draws graphs. It’s number 5 in the list.", ["ctrl", "doc", "5"], "data-empty", { note: "This picture uses a list named sleep. Yours shows your own list." });
export const pickVariable = (name, screen, more = {}) => step(`Choose ${name} for the bottom axis.`, "Move the pointer to “Click to add variable” at the bottom.", ["click"], screen, { press: `Press <b>click</b>, then choose <b>${name}</b>.`, stuck: "If your list isn’t there, it has no name. Go back to the spreadsheet and name it in the top cell.", ...more });
// `at` is the number of the first step here, for the "go back" tip.
const dotplot = (name, dots, names, plot, at = 6) => [
  step("Open the list of pages.", "You’ll add a second page for the graph.", ["ctrl", "doc"], "page-list", { press: "Press and let go of <b>ctrl</b>, then press <b>doc</b>.", stuck: "If the list doesn’t open, press esc and try both keys again." }),
  step("Choose Data & Statistics.", "This is the page that draws graphs.", ["5"], dots, { press: "Press <b>5</b> (Add Data & Statistics).", note: "The dots stay scattered until you choose a list.", stuck: `If a different page opens, press ctrl, then esc to undo, and go back to step ${at}.` }),
  step("Click the bottom of the graph.", "A list of names opens. Use the bottom one, not the one on the left side.", ["click"], names, { press: "Move the pointer to “Click to add variable” at the bottom, then press <b>click</b>.", stuck: "If your list isn’t there, it has no name. Go back to the spreadsheet and name it in the top cell." }),
  step(`Choose ${name}.`, "The dots line up into a dotplot.", ["enter"], plot, { stuck: "If the numbers run up the left side, you clicked the left one. Press ctrl, then esc to undo, and click the bottom one." }),
];

// ---- Binomial: one situation, four questions ----
const N = 20, P = 0.1;
const cdf = (lo, hi) => binomCdf(N, P, lo, hi);
const bulbs = "10% of the bulbs a factory makes are defective. Your problem will have different numbers, but the steps are the same.";
const binomialUse = "Use this when there’s a fixed number of tries, each one is a yes or a no, the chance stays the same, and the tries don’t affect each other.";
const said = {
  "4-20": "That’s the chance of at least 4.", "5-20": "That’s the chance of more than 4.", "4-4": "That’s the chance of exactly 4.",
  "0-4": "That’s the chance of at most 4.", "0-3": "That’s the chance of 3 or fewer.", "3-3": "That’s the chance of exactly 3.",
  "2-3": "That leaves out 4.", "3-4": "That leaves out 2.",
};
const binomialCheck = (lo, hi, fix) => ({
  answer: cdf(lo, hi), label: fix.label, probability: true, fallback: fix.fallback,
  mistakes: Object.entries(said).filter(([k]) => k !== `${lo}-${hi}` && (fix[k] || !["2-3", "3-4", "3-3"].includes(k)))
    .map(([k, text]) => ({ value: cdf(...k.split("-").map(Number)), text: `${text} ${fix[k] ?? fix.bounds}` })),
});
const cdfNot = { why: "Not Binomial Pdf, which finds the chance of one exact number.", stuck: "If the box says Binomial Pdf, press esc and choose Binomial Cdf instead." };
const binomial = (lo, hi, screen, lowWhy, highWhy) => [
  ...binomialBox("Binomial Cdf", "binomcdf", "b", "It’s letter B, just below the bottom of the list. You don’t have to scroll to it.", cdfNot),
  // The box fills in 0 by itself, so the picture from the step before already shows it.
  lo === 0
    ? { ...own("Type your lower bound. Here it’s 0.", lowWhy, 0, "binomcdf-p"), note: "The 0 may already be there, like it is here." }
    : own(`Type your lower bound. Here it’s ${lo}.`, lowWhy, lo, `${screen}-lower`),
  own(`Type your upper bound. Here it’s ${hi}.`, highWhy, hi, `${screen}-upper`),
  checkBox(screen, "upper"),
  enter(undefined, "If you see an error, go back and check your four numbers. The chance has to be a decimal, like 0.10."),
];
const strip = (lo, hi, max = 20, min = 0) => ({ strip: { lo, hi, min, max } });
const wording = (first) => {
  const rows = [["at least 4", "4 to 20"], ["more than 4", "5 to 20"], ["at most 4", "0 to 4"], ["fewer than 4", "0 to 3"]];
  return [...rows.filter((r) => r[0] === first), ...rows.filter((r) => r[0] !== first)];
};
const LET_BULBS = "Let X = the number of defective bulbs in the sample.";
const labels = "Keep the labels. Without them, you can lose credit.";

// ---- Normal: one situation, four questions ----
const scores = "Test scores are normal with a mean of 100 and a standard deviation of 15. Your problem will have different numbers, but the steps are the same.";
const normalUse = "Use this when the problem says the values are normal, or approximately normal, and gives you the mean and the standard deviation.";
const area = (lo, hi) => normCdf(lo, hi, 100, 15);
// The box opens with −∞ as the lower bound and nothing as the upper bound.
const LOW = step("Leave the lower bound as −∞.", "There’s no lowest score. −∞ means the shading goes left forever.", ["tab"], "normcdf-below-lower", { field: "lower", value: "−∞", stuck: "If there’s a number on that line instead, type −10000 over it. Use the (−) key next to enter." });
const HIGH = step("Type 10000 as the upper bound.", "There’s no highest score, so use a number far bigger than any in your problem.", ["1", "0", "0", "0", "0", "tab"], "normcdf-above-upper", { press: "Press <b>10000</b>, then <b>tab</b>.", stuck: "If your problem has big numbers, like salaries or house prices, add more zeros." });
const meanSd = (screen) => [
  own("Type the mean. Here it’s 100.", "This is μ. Type over the 0.", "100", `${screen}-mean`),
  own("Type the standard deviation. Here it’s 15.", "This is σ. Type over the 1. If you’re given the variance, take its square root first.", "15", `${screen}-sd` in SCREENS ? `${screen}-sd` : `${screen}-ok`), // or the picture after tab
  checkBox(screen, "sd"),
];
const normal = (screen, ...bounds) => [
  ...distribution("Normal Cdf", "normcdf", 2, { why: "Not Normal Pdf, which gives the height of the curve, not an area.", stuck: "If the box says Normal Pdf, press esc and choose Normal Cdf instead." }),
  ...bounds, ...meanSd(screen),
  enter(undefined, "If you get 0 or 1, check that the mean and SD aren’t still 0 and 1."),
];
const normalCheck = (label, answer, mistakes) => ({ answer, label, probability: true, mistakes, fallback: "Check your two bounds, then the mean (100) and the SD (15)." });
const LET_SCORE = "Let X = the score of a randomly chosen student.";

const oneVar = (listName) => [
  step("Open Statistics.", "It’s number 4 in the menu.", ["menu", "4"], "stats-menu", { stuck: "If Statistics isn’t number 4, you’re not on the spreadsheet page." }),
  step("Open Stat Calculations.", "It’s number 1 in the list.", ["1"], "stats-list", { stuck: menuTip }),
  step("Choose One-Variable Statistics.", "It’s number 1 in the list.", ["1"], "onevar-lists", { stuck: "If a different box opens, press esc and try again." }),
  step("Keep the number of lists at 1.", "You have one list of data.", ["enter"], "onevar-minutes", { stuck: "The box may call it “Num of Lists”. If it doesn’t say 1, type 1." }),
  step("Check the X1 List, then press enter.", "a[] means column A. That’s your data, so leave it.", ["enter"], "onevar-results", { note: "Your own numbers appear where the ? marks are.", stuck: `If X1 List shows something else, type ${listName} in it before you press enter.` }),
  step("Scroll down for the rest.", "n, the median and the quartiles are below sx.", ["down"], "onevar-more", { press: "Press <b>▼</b> until you reach them.", note: "Your own numbers appear where the ? marks are." }),
];

export const GROUPS = [
  { name: "Binomial: counting successes", hint: "Defective bulbs, correct guesses, made free throws" },
  { name: "Normal curves", hint: "Test scores, heights, battery life" },
  { name: "A list of data", hint: "You have the actual numbers" },
  { name: "Random variables and chance", hint: "Probability tables, random picks" },
  { name: "Using the calculator", hint: "New to the TI-Nspire? Start here" },
];

export const PRACTICE_NAMES = {
  binompdf: "Practice: binomial, exactly",
  binomcdf: "Practice: binomial, at least, at most and between",
  normcdf: "Practice: normal areas",
  invnorm: "Practice: normal, value from a percent",
};

export const QUESTIONS = [
  {
    slug: "exactly", topic: "binompdf", group: 0, unit: 2,
    name: "Binomial: exactly",
    example: "What’s the chance that **exactly 4** out of 20 bulbs are defective?",
    intro: [bulbs, binomialUse],
    idea: { title: "Use binomPdf at 4", ...strip(4, 4), text: "binomPdf finds the chance of one exact number.", formula: true },
    steps: [
      ...binomialBox("Binomial Pdf", "binompdf", "a", "It’s letter A, at the bottom of the list.", { why: "Not Binomial Cdf, which adds up a range of numbers.", stuck: "If the box says Binomial Cdf, press esc and choose Binomial Pdf instead." }),
      own("Type the number you want. Here it’s 4.", "This line is called X Value.", "4", "binompdf-x"),
      pressOk("binompdf-ok"),
      enter(undefined, "If you see a long list of numbers, the X Value line was empty. Go back and type 4."),
    ],
    check: binomialCheck(4, 4, { label: "What is the chance of exactly 4, P(X = 4)?", bounds: "Choose Binomial Pdf and type 4 as the X Value.", fallback: "Compare your three numbers with these: 20, 0.10 and 4." }),
    write: { let: LET_BULBS, line: ["P(X = 4) =", "binomPdf(n = 20,", "p = 0.10,", "x = 4)", "≈ your answer"], note: labels },
  },
  {
    slug: "at-least", topic: "binomcdf", group: 0, unit: 2,
    name: "Binomial: at least",
    example: "What’s the chance that **at least 4** out of 20 bulbs are defective?",
    intro: [bulbs, binomialUse],
    idea: { title: "Use binomCdf from 4 to 20", ...strip(4, 20), text: "binomCdf adds the chances of 4, 5, 6 and so on, up to 20.", table: wording("at least 4"), after: "Did you learn this as 1 − P(X ≤ 3)? That gives the same answer. This calculator lets you start at 4, so you don’t have to subtract." },
    steps: binomial(4, 20, "binomcdf-at-least", "“At least 4” includes 4, so start at 4.", "All 20 bulbs could be defective, so go up to 20."),
    check: binomialCheck(4, 20, {
      label: "What is the chance of at least 4, P(X ≥ 4)?",
      "5-20": "“At least 4” includes 4, so the lower bound is 4, not 5.", "4-4": "Choose Binomial Cdf, not Binomial Pdf.",
      bounds: "The lower bound is 4 and the upper bound is 20.", fallback: "Compare your four numbers with these: 20, 0.10, 4 and 20.",
    }),
    write: { let: LET_BULBS, line: ["P(X ≥ 4) =", "binomCdf(n = 20,", "p = 0.10,", "lower = 4,", "upper = 20)", "≈ your answer"], note: labels },
  },
  {
    slug: "at-most", topic: "binomcdf", group: 0, unit: 2,
    name: "Binomial: at most",
    example: "What’s the chance that **at most 4** out of 20 bulbs are defective?",
    intro: [bulbs, binomialUse],
    idea: { title: "Use binomCdf from 0 to 4", ...strip(0, 4), text: "binomCdf adds the chances of 0, 1, 2, 3 and 4.", table: wording("at most 4") },
    steps: binomial(0, 4, "binomcdf-at-most", "There could be no defective bulbs, so start at 0, not 1.", "“At most 4” includes 4, so stop at 4."),
    check: binomialCheck(0, 4, {
      label: "What is the chance of at most 4, P(X ≤ 4)?",
      "0-3": "“At most 4” includes 4, so the upper bound is 4, not 3.", "4-4": "Choose Binomial Cdf, not Binomial Pdf.",
      bounds: "The lower bound is 0 and the upper bound is 4.", fallback: "Compare your four numbers with these: 20, 0.10, 0 and 4.",
    }),
    write: { let: LET_BULBS, line: ["P(X ≤ 4) =", "binomCdf(n = 20,", "p = 0.10,", "lower = 0,", "upper = 4)", "≈ your answer"], note: labels },
  },
  {
    slug: "between", topic: "binomcdf", group: 0, unit: 2,
    name: "Binomial: between",
    example: "What’s the chance that **between 2 and 4** out of 20 bulbs are defective?",
    intro: [bulbs + " Here, 2 and 4 both count.", binomialUse],
    idea: { title: "Use binomCdf from 2 to 4", ...strip(2, 4), text: "binomCdf adds the chances of 2, 3 and 4.", table: [["from 2 to 4", "2 to 4"], ["more than 2, at most 4", "3 to 4"], ["at least 2, fewer than 4", "2 to 3"]] },
    steps: binomial(2, 4, "binomcdf-between", "2 counts, so start at 2.", "4 counts too, so stop at 4."),
    check: binomialCheck(2, 4, {
      label: "What is the chance of 2 to 4, P(2 ≤ X ≤ 4)?",
      "2-3": "4 counts too, so the upper bound is 4.", "3-4": "2 counts too, so the lower bound is 2.", "3-3": "2 and 4 count too, so go from 2 to 4.",
      bounds: "The lower bound is 2 and the upper bound is 4.", fallback: "Compare your four numbers with these: 20, 0.10, 2 and 4.",
    }),
    write: { let: LET_BULBS, line: ["P(2 ≤ X ≤ 4) =", "binomCdf(n = 20,", "p = 0.10,", "lower = 2,", "upper = 4)", "≈ your answer"], note: labels },
  },
  {
    slug: "normal-above", topic: "normcdf", group: 1, unit: 2,
    name: "Normal: area above a value",
    example: "What proportion of scores is **above 120**?",
    intro: [scores, normalUse],
    idea: { title: "Use normCdf from 120 up", bell: { lo: 120, marks: [100, 120] }, text: "normCdf finds the shaded area. There’s no highest score, so the upper bound is a huge number, like 10000." },
    steps: normal("normcdf-above", own("Type your lower bound. Here it’s 120.", "The shading starts at 120. Type over the −∞.", "120", "normcdf-above-lower"), HIGH),
    check: normalCheck("What proportion is above 120, P(X > 120)?", area(120, 1e99), [{ value: area(-1e99, 120), text: "That’s the proportion below 120. Make 120 the lower bound and 10000 the upper bound." }]),
    write: { let: LET_SCORE, line: ["P(X > 120) =", "normCdf(lower = 120,", "upper = ∞,", "μ = 100,", "σ = 15)", "≈ your answer"], note: "Write ∞, not 10000. If you can’t type a symbol, use the word: infinity, mean, SD." },
  },
  {
    slug: "normal-below", topic: "normcdf", group: 1, unit: 2,
    name: "Normal: area below a value",
    example: "What proportion of scores is **below 85**?",
    intro: [scores, normalUse],
    idea: { title: "Use normCdf up to 85", bell: { hi: 85, marks: [85, 100] }, text: "normCdf finds the shaded area. There’s no lowest score, so the lower bound is −∞." },
    steps: normal("normcdf-below", LOW, own("Type your upper bound. Here it’s 85.", "The shading stops at 85.", "85", "normcdf-below-upper")),
    check: normalCheck("What proportion is below 85, P(X < 85)?", area(-1e99, 85), [{ value: area(85, 1e99), text: "That’s the proportion above 85. Leave −∞ as the lower bound and make 85 the upper bound." }]),
    write: { let: LET_SCORE, line: ["P(X < 85) =", "normCdf(lower = −∞,", "upper = 85,", "μ = 100,", "σ = 15)", "≈ your answer"], note: "If you can’t type a symbol, use the word: infinity, mean, SD." },
  },
  {
    slug: "normal-between", topic: "normcdf", group: 1, unit: 2,
    name: "Normal: area between two values",
    example: "What proportion of scores is **between 85 and 120**?",
    intro: [scores, normalUse],
    idea: { title: "Use normCdf from 85 to 120", bell: { lo: 85, hi: 120, marks: [85, 100, 120] }, text: "normCdf finds the shaded area between the two scores." },
    steps: normal("normcdf-between", own("Type your lower bound. Here it’s 85.", "This is the smaller score. Type over the −∞.", "85", "normcdf-between-lower"), own("Type your upper bound. Here it’s 120.", "This is the larger score.", "120", "normcdf-between-upper")),
    check: normalCheck("What proportion is between 85 and 120, P(85 < X < 120)?", area(85, 120), [
      { value: area(-1e99, 120), text: "That’s everything below 120. The lower bound should be 85." },
      { value: area(85, 1e99), text: "That’s everything above 85. The upper bound should be 120." },
      { value: -area(85, 120), text: "Your bounds are the wrong way around. The smaller score goes first." },
    ]),
    write: { let: LET_SCORE, line: ["P(85 < X < 120) =", "normCdf(lower = 85,", "upper = 120,", "μ = 100,", "σ = 15)", "≈ your answer"], note: labels },
  },
  {
    slug: "normal-cutoff", topic: "invnorm", group: 1, unit: 2,
    name: "Normal: value from a percent",
    example: "What score cuts off the **top 10%**?",
    intro: [scores, "Use this when you know a percent or a percentile and need the value. If you have the value and need the percent, use one of the other normal pages."],
    idea: { title: "Use invNorm with area 0.90", bell: { hi: invNorm(0.9, 100, 15), marks: [100], question: true }, text: "invNorm always wants the area to the left. If 10% is above, 90% is below, so type 0.90.", table: [["top 10%", "0.90"], ["bottom 10%", "0.10"], ["75th percentile", "0.75"]] },
    steps: [
      ...distribution("Inverse Normal", "invnorm", 3, { why: "It goes from an area back to a value.", stuck: "If the box asks for two bounds, you chose Normal Cdf. Press esc and try again." }),
      own("Type the area to the left. Here it’s 0.90.", "The top 10% leaves 90% below it.", "0.90", "invnorm-area"),
      ...meanSd("invnorm"),
      enter(undefined, "If you get a small number like 1.28, the mean and SD are still 0 and 1."),
    ],
    check: {
      answer: invNorm(0.9, 100, 15), label: "What score cuts off the top 10%?", fallback: "Compare your three numbers with these: 0.90, 100 and 15.",
      mistakes: [
        { value: invNorm(0.1, 100, 15), text: "That’s the bottom 10%. The area to the left is 0.90, not 0.10." },
        { value: invNorm(0.9, 0, 1), text: "That’s a z-score. Type 100 for the mean and 15 for the SD." },
      ],
    },
    write: { let: "Let x = the score that cuts off the top 10%.", line: ["x =", "invNorm(area = 0.90,", "μ = 100,", "σ = 15)", "≈ your answer"], note: labels },
  },
  {
    slug: "mean-sd", topic: "one-var-stats", group: 2, unit: 1,
    name: "Mean, SD and quartiles",
    example: "What’s the average, and how spread out is the data?",
    intro: ["Five friends wrote down their homework minutes: 12, 15, 11, 18 and 14. Your data will be different, but the steps are the same."],
    idea: { title: "Use One-Variable Statistics", text: "It works out everything at once. Copy only what the question asks for.", table: [["mean", "x̄"], ["standard deviation", "sx"], ["how many values", "n"], ["quartiles", "Q₁X and Q₃X"], ["median", "MedianX"]], after: "Use sx, not σx, when your data is a sample. It almost always is." },
    steps: [
      ...listPage,
      nameList("minutes", "list-named"), typeData("list-minutes"),
      ...oneVar("minutes"),
    ],
    check: {
      answer: Math.sqrt(7.5), label: "What is the standard deviation, sx?", fallback: "Check that n is 5. If it isn’t, a value is missing or there’s an extra one.",
      mistakes: [{ value: Math.sqrt(6), text: "That’s σx. Your data is a sample, so use sx." }, { value: 14, text: "That’s the mean. Scroll down to sx." }, { value: 7.5, text: "That’s the variance. The standard deviation is its square root." }],
    },
    write: { line: ["Mean homework time: x̄ = your answer minutes", "Standard deviation: sx ≈ your answer minutes"], stack: true, note: "Say what you measured, and include the units." },
  },
  {
    slug: "histogram", topic: "histogram-dotplot", group: 2, unit: 1,
    name: "Histogram and dotplot",
    example: "What shape does the data have?",
    intro: ["Five students slept 6, 7, 7, 8 and 9 hours. Your data will be different, but the steps are the same."],
    idea: { title: "Make the dotplot first", text: "The calculator always starts with a dotplot. If that’s what you need, stop at step 9. For a histogram, change the plot type.", table: [["dotplot", "shows every value"], ["histogram", "groups values into bars"]], after: "If the question gives a bar width, use it. A different width can change the shape." },
    steps: [
      ...listPage,
      nameList("sleep", "sleep-named"), typeData("list-sleep"),
      ...dotplot("sleep", "data-empty", "variable-list", "dotplot-sleep"),
      step("Press menu.", "The menu opens over the graph.", ["menu"], "graph-menu", { stuck: "If you don’t see Plot Type, press esc, click on the graph, and try again." }),
      step("Choose Plot Type.", "It’s number 1 in the menu.", ["1"], "plot-type", { stuck: menuTip }),
      step("Choose Histogram.", "It’s number 3 in the list.", ["3"], "histogram-sleep"),
      step("Open the menu again to set a bar width.", "Skip this step and the rest if the question doesn’t give a width.", ["menu"], "graph-menu-bars"),
      step("Choose Plot Properties.", "It’s number 2 in the menu.", ["2"], "histogram-menu", { stuck: menuTip }),
      step("Choose Histogram Properties.", "It’s number 2 again.", ["2"], "histogram-properties", { stuck: "If it’s gray, your graph isn’t a histogram yet. Press esc and go back to step 10." }),
      step("Choose Bin Settings.", "A bin is one bar. This is number 2 in the small list on the left.", ["2"], "bin-settings", { stuck: menuTip }),
      step("Choose Equal Bin Width.", "Every bar will have the same width.", ["1"], "bin-width", { stuck: menuTip }),
      step("Type your bar width.", "Leave Alignment alone unless the question says where the bars start.", ["2"], "bin-width-2", { press: "Type the width, such as <b>2</b>.", yours: ["2"], stuck: "If you typed a wrong number, press del to erase it." }),
      step("Press enter.", "The bars change. If you can see the top of every bar, you’re done.", ["enter"], "histogram-cut-off", { note: "Here, the tallest bar is cut off." }),
      step("Open the menu to zoom out.", "Skip this step and the rest if no bar is cut off.", ["menu"], "graph-menu-cut-off"),
      step("Choose Window/Zoom.", "It’s number 5 in the menu.", ["5"], "window-zoom", { stuck: menuTip }),
      step("Choose Zoom - Out.", "The pointer turns into a magnifying glass.", ["4"], "zoom-out", { press: "Press <b>4</b>.", stuck: menuTip }),
      step("Click on the graph.", "Now you can see the top of every bar.", ["click"], "histogram-zoomed", { press: "Move the pointer to an empty part of the graph, then press <b>click</b>.", stuck: "If a bar is still cut off, click again. To put the magnifying glass away, press esc." }),
    ],
    result: { title: "Does your graph match?", text: ["Compare your dotplot with the picture in step 9, and your histogram with the picture in step 12. If you set the bar width to 2, use the picture in step 23.", "If one looks different, go back to the spreadsheet and check that you typed 6, 7, 7, 8 and 9."] },
    write: { line: ["Label the bottom axis: Hours of sleep", "Label the side axis: Number of students", "Show the numbers along both axes"], stack: true, note: "The calculator’s labels are too short to copy. Say what you measured and the units. A graph with no labels or scale loses credit." },
  },
  {
    slug: "boxplot", topic: "boxplot", group: 2, unit: 1,
    name: "Boxplot and outliers",
    example: "Is 25 an outlier?",
    intro: ["Six students counted the apps on their home screen: 6, 25, 3, 8, 5 and 6. Is 25 an outlier? Your data will be different, but the steps are the same."],
    idea: { title: "Find the fences yourself", box: true, text: "This boxplot is an example, not your data. A value is an outlier if it’s past a fence. IQR means Q3 − Q1.", table: [["lower fence", "Q1 − 1.5 × IQR"], ["upper fence", "Q3 + 1.5 × IQR"]] },
    steps: [
      ...listPage,
      nameList("apps", "apps-named"), { ...typeData("list-apps"), note: "The sixth value is just below these." },
      ...dotplot("apps", "data-apps", "variable-apps", "dotplot-apps"),
      step("Press menu.", "The menu opens over the graph.", ["menu"], "apps-menu", { stuck: "If you don’t see Plot Type, press esc, click on the graph, and try again." }),
      step("Choose Plot Type.", "It’s number 1 in the menu.", ["1"], "apps-plot-type", { stuck: menuTip }),
      step("Choose Box Plot.", "It’s number 2 in the list.", ["2"], "boxplot-apps", { note: "The 3 shows because the pointer is on the lowest value." }),
      step("Read Q1.", "It’s the left end of the box. Write it down for the fences.", ["left", "right"], "boxplot-q1", { press: "Move the pointer to the <b>left end</b> of the box.", stuck: "The numbers show one at a time. Move the pointer slowly until you see Q1." }),
      step("Read the median.", "It’s the line inside the box. You don’t need it for the fences.", ["left", "right"], "boxplot-median", { press: "Move the pointer to the <b>line inside</b> the box." }),
      step("Read Q3.", "It’s the right end of the box. Write it down too.", ["left", "right"], "boxplot-q3", { press: "Move the pointer to the <b>right end</b> of the box." }),
      step("Check the separate dot.", "The calculator draws an outlier as its own dot. On the exam, you still have to show the fences.", ["left", "right"], "boxplot-dot", { press: "Move the pointer to the <b>dot</b>.", stuck: "If there’s no separate dot, your data has no outliers." }),
    ],
    check: {
      answer: 12.5, label: "What is the upper fence, Q3 + 1.5 × IQR?", fallback: "Subtract to get the IQR, multiply it by 1.5, then add Q3.",
      mistakes: [{ value: 3, text: "That’s the IQR. Multiply it by 1.5, then add Q3." }, { value: 4.5, text: "That’s 1.5 × IQR. Now add Q3." }, { value: 0.5, text: "That’s the lower fence. For the upper one, add to Q3." }, { value: 9.5, text: "That adds to Q1. Add to Q3 instead." }, { value: 10.5, text: "That adds to the median. Add to Q3 instead." }],
    },
    write: { line: ["IQR = Q3 − Q1 = your numbers", "Upper fence = Q3 + 1.5 × IQR = your answer"], stack: true, ends: [["If the value is greater than the upper fence:", "25 is greater than the fence, so 25 is an outlier."], ["If it isn’t:", "25 is not greater than the fence, so 25 is not an outlier."]], note: "Show the fence calculation. A dot on the graph isn’t enough for credit. Check a very low value against the lower fence, Q1 − 1.5 × IQR." },
  },
  {
    slug: "compare-groups", topic: "side-by-side", group: 2, unit: 1,
    name: "Comparing two groups",
    example: "Which hand reacts faster?",
    intro: ["A student timed their reactions in milliseconds, five times with each hand. Left: 310, 290, 335, 300, 325. Right: 280, 270, 300, 265, 290. Your data will be different, but the steps are the same."],
    idea: { title: "Put both boxplots on one scale", text: "Then compare four things, using words like “greater than”.", table: [["center", "the medians"], ["spread", "the IQRs or ranges"], ["shape", "skewed or symmetric"], ["outliers", "which group has any"]] },
    steps: [
      ...listPage,
      { ...nameList("lhand", "lhand-named"), stuck: "Don’t use left or right as a name. Those are calculator commands, so you’ll get an error." },
      step("Name the second list rhand.", "It goes at the very top too, beside the letter B.", ["right", "up", "enter"], "rhand-named", { press: "Press <b>▶</b> to go to column B, then <b>▲</b> until you reach the top. Type <b>rhand</b>, then press <b>enter</b>.", stuck: "If you see an error, you typed the name one row too low. Press esc and go up one more." }),
      step("Type each group’s data, starting in row 1.", "Leave the gray = row empty.", ["left", "down", "enter"], "list-hands", { press: "Use the arrows to go to row 1 under <b>lhand</b>. Type each value and press <b>enter</b>. Then do the same under <b>rhand</b>.", stuck: "If old numbers are in a column, delete them first." }),
      ...dotplot("lhand", "data-hands", "variable-hands", "dotplot-lhand", 7).map((s) => (s.screen === "data-hands" ? { ...s, note: "Your caption and dots may look different." } : s)),
      step("Press menu.", "The menu opens over the graph.", ["menu"], "lhand-menu", { stuck: "If you don’t see Plot Type, press esc, click on the graph, and try again." }),
      step("Choose Plot Type.", "It’s number 1 in the menu.", ["1"], "lhand-plot-type", { stuck: menuTip }),
      step("Choose Box Plot.", "It’s number 2 in the list. This is the first group.", ["2"], "boxplot-left"),
      step("Open the menu again.", "Now you’ll add the second group to the same graph.", ["menu"], "boxplot-left-menu"),
      step("Choose Plot Properties.", "It’s number 2 in the menu.", ["2"], "boxplot-properties", { stuck: menuTip }),
      step("Choose Add X Variable.", "A small list of names opens at the top left.", ["5"], "add-variable", { stuck: "Choose Add X Variable, not Add Y Variable or Add X Summary List. If you picked the wrong one, press esc and start again from step 14." }),
      step("Choose rhand.", "Both boxplots now share one scale.", ["down", "enter"], "boxplot-hands"),
      step("Read the median of lhand.", "Write it down. If you need the spread, read Q1 and Q3 at the ends of the box too.", ["left", "right"], "median-lhand", { press: "Move the pointer to the <b>line inside</b> the lhand box.", stuck: "The numbers show one at a time. Move the pointer slowly until you see the word Median." }),
      step("Read the median of rhand.", "Write it down too. Now you can compare the two groups.", ["left", "right"], "median-rhand", { press: "Move the pointer to the <b>line inside</b> the rhand box." }),
    ],
    check: { answer: 30, label: "How much greater is the left hand’s median, in milliseconds?", fallback: "Read the median of each box, then subtract.", mistakes: [{ value: 31, text: "That’s the difference between the means. Use the medians, the lines inside the boxes." }] },
    write: { line: ["The left hand’s median reaction time (your number ms) is (greater than or less than) the right hand’s (your number ms)."], stack: true, note: "Choose the words that match your medians. Compare in one sentence, with numbers and what they measure. Do the same for spread, shape and outliers." },
  },
  {
    slug: "probability-table", topic: "discrete-rv", group: 3, unit: 2,
    name: "Mean and SD of a probability table",
    example: "What’s the average number of pets, given the chances?",
    intro: ["X is the number of pets in a randomly chosen household. The table gives the chance of 0, 1, 2 or 3 pets. Your table will be different, but the steps are the same."],
    idea: { title: "Multiply each value by its chance, then add", dist: { x: [0, 1, 2, 3], p: ["0.1", "0.3", "0.4", "0.2"] }, text: "That gives the mean. The calculator does it if you put the chances in the Frequency List.", table: [["mean", "x̄ on the calculator, μ in your answer"], ["standard deviation", "σx"]], after: "Use σx, not sx. This table is the whole distribution, not a sample." },
    steps: [
      ...listPage,
      nameList("pets", "pets-named"),
      step("Name the second list prob.", "It goes at the very top too, beside the letter B.", ["right", "up", "enter"], "prob-named", { press: "Press <b>▶</b> to go to column B, then <b>▲</b> until you reach the top. Type <b>prob</b>, then press <b>enter</b>.", stuck: "If you see an error, you typed the name one row too low. Press esc and go up one more." }),
      step("Type the values under pets.", "Start in row 1. Leave the gray = row empty.", ["left", "down", "enter"], "list-pets", { press: "Use the arrows to go to row 1 under <b>pets</b>. Type each value and press <b>enter</b>.", stuck: "If old numbers are in the column, delete them first." }),
      step("Type the chances under prob.", "Each chance goes beside its own value.", ["right", "up", "enter"], "list-prob", { press: "Go to row 1 under <b>prob</b>. Type each chance and press <b>enter</b>.", stuck: "Use decimals, like 0.1. The chances should add to 1." }),
      step("Press menu.", "The menu opens over your table.", ["menu"], "pets-menu", { stuck: "If you don’t see Statistics, press esc, click on the table, and try again." }),
      step("Choose Statistics.", "It’s number 4 in the menu.", ["4"], "pets-stats", { stuck: menuTip }),
      step("Choose Stat Calculations.", "It’s number 1 in the list.", ["1"], "pets-stat-list", { stuck: menuTip }),
      step("Choose One-Variable Statistics.", "It’s number 1 in the list.", ["1"], "pets-lists", { stuck: "If a different box opens, press esc and try again." }),
      step("Keep the number of lists at 1.", "The chances don’t count as a second list.", ["enter"], "onevar-pets", { note: "X1 List is wrong here. You’ll fix it next.", stuck: "If the first box doesn’t say 1, type 1." }),
      step("Choose pets as the X1 List.", "The calculator fills in the column you were in, like c[], so check it every time.", ["right", "enter"], "onevar-pets-x1", { press: "Press <b>▶</b> to see your lists. Choose <b>pets</b>, then press <b>enter</b>.", stuck: "If the names don’t open, type pets on that line instead." }),
      step("Open the Frequency List names.", "This line says 1 at first, which counts every value equally.", ["tab", "right"], "onevar-pets-freq", { stuck: "If the names don’t open, type prob on that line instead." }),
      step("Choose prob as the Frequency List.", "This tells the calculator how likely each value is.", ["down", "enter"], "onevar-pets-prob", { press: "Press <b>▼</b> until <b>prob</b> is highlighted, then press <b>enter</b>." }),
      step("Check your two lists.", "X1 List should be pets, and Frequency List should be prob.", ["tab"], "onevar-pets-ok", { press: "Press <b>tab</b> until <b>OK</b> is blue.", stuck: "The mark in front of each name is fine. The calculator adds it." }),
      step("Press enter, then find x̄.", "x̄ is the mean. sx may say #UNDEF. That’s fine, because you need σx.", ["enter"], "pets-results", { note: "Your own numbers appear where the ? marks are.", stuck: "If you can’t see the results, press ▶ to move across the table." }),
      step("Scroll down to σx.", "σx is the standard deviation. It’s just below sx.", ["down"], "pets-more", { press: "Press <b>▼</b> until you reach it.", note: "Your own number appears where the ? is.", stuck: "If n isn’t 1, the Frequency List isn’t prob, or the chances don’t add to 1." }),
    ],
    check: {
      answer: 0.9, label: "What is the standard deviation, σx?", fallback: "Check that prob is the Frequency List and that the chances add to 1.",
      mistakes: [{ value: 0.81, text: "That’s the variance. The standard deviation is its square root." }, { value: 1.7, text: "That’s the mean. Scroll down to σx." }, { value: 1.5, text: "That’s the mean with every value counted equally. Set the Frequency List to prob." }, { value: Math.sqrt(1.25), text: "Every value was counted equally. Set the Frequency List to prob." }, { value: Math.sqrt(5 / 3), text: "That’s sx, with every value counted equally. Set the Frequency List to prob, then use σx." }],
    },
    write: { line: ["μ = 0(0.1) + 1(0.3) + 2(0.4) + 3(0.2) = your answer pets", "σ = √[(0 − μ)²(0.1) + (1 − μ)²(0.3) + (2 − μ)²(0.4) + (3 − μ)²(0.2)] ≈ your answer pets"], stack: true, note: "Show the calculation with your numbers. The answer alone can lose credit." },
  },
  {
    slug: "random-sample", topic: "random-numbers", group: 3, unit: 1,
    name: "Random sample and random groups",
    example: "Which 4 of 25 students should I survey?",
    intro: ["Your class has 25 students and you need 4 at random. Your numbers will be different, but the steps are the same.", "Use this to choose people for a survey or split them into groups. If you’re estimating how likely something is, use the other page."],
    see: "simulation",
    idea: { title: "Label everyone, then use randInt", ...strip(1, 25, 25, 1), text: "Give each student a number from 1 to 25. randInt gives you a whole list of random numbers at once.", after: "The same number can come up twice, like the 6 in the last step’s picture. Ask for more numbers than you need, so you can skip repeats." },
    steps: [
      ...openRandInt,
      step("Type 1, 25 and 10, with commas.", "These are your first label, your last label, and how many numbers you want.", ["1", "comma", "2", "5", "0"], "randint-class", { press: "Press <b>1</b>, <b>comma</b>, <b>25</b>, <b>comma</b>, <b>10</b>. Put your own last label in place of 25.", yours: ["2", "5"], stuck: "The comma key is to the left of the O key." }),
      step("Press enter to get the list.", "Read from the left, skip repeats, and stop at 4 different numbers. If you run out, press enter again for more.", ["enter"], "randint-list", { note: "Here, you’d survey students 19, 2, 9 and 25.", stuck: "If your numbers match a friend’s exactly, type RandSeed, a space and any number you like, then press enter. Then try again." }),
    ],
    result: { title: "Your numbers will be different", text: ["Everyone gets different random numbers, so there’s no answer to check. You’re done when you have 4 different labels from 1 to 25.", "For two groups, ask for more numbers and keep going until the first group is full. Everyone left goes in the second group."] },
    write: { line: ["Label the students 1 to 25.", "Use randInt(lower = 1, upper = 25, n = 10) to get 10 random labels.", "Read from the left and skip repeats. Stop at 4 different labels, and survey those 4 students."], stack: true, note: "Describe the whole process. The command alone isn’t enough." },
  },
  {
    slug: "simulation", topic: "simulation", group: 3, unit: 2,
    name: "Simulation",
    example: "How many of 10 free throws might go in?",
    intro: ["A player makes 70% of her free throws. You want to simulate a game of 10 shots. Your numbers will be different, but the steps are the same.", "Use this to estimate how likely something is. If you’re choosing people for a survey or splitting them into groups, use the other page."],
    see: "random-sample",
    idea: { title: "Let 1 to 7 mean a make", ...strip(1, 7, 10, 1), text: "7 of the 10 numbers are makes, which matches 70%. 8, 9 and 10 are misses.", after: "One trial is a whole game of 10 shots, not one shot." },
    steps: [
      ...openRandInt,
      step("Type 1, 10 and 10, with commas.", "Numbers from 1 to 10, and 10 of them for 10 shots.", ["1", "0", "comma"], "randint-shots", { press: "Press <b>1</b>, <b>comma</b>, <b>10</b>, <b>comma</b>, <b>10</b>. The last number is how many you want.", stuck: "The comma key is to the left of the O key." }),
      step("Press enter to play one game.", "Count the numbers from 1 to 7. Those are the makes. This game has 7 makes and 3 misses.", ["enter"], "randint-game", { note: "Your numbers will be different.", stuck: "If your numbers match a friend’s exactly, type RandSeed, a space and any number you like, then press enter. Then try again." }),
      step("Press enter again for each new game.", "Every line is another game. These three have 7, 6 and 6 makes. Repeats are fine here, so count them all.", ["enter"], "randint-games", { note: "Your numbers will be different." }),
    ],
    result: { title: "Your numbers will be different", text: ["Write down the makes in each game. After many games, count how many had the result you want, then divide by the number of games.", "More games give a better estimate."] },
    write: { line: ["Let 1 to 7 = make and 8 to 10 = miss.", "One trial: randInt(lower = 1, upper = 10, n = 10). Count the makes.", "Repeat many times. Estimate = games with your result ÷ total games."], stack: true, note: "Say what the numbers stand for before you give the command." },
  },
  {
    slug: "new-document", topic: "new-document", group: 4, unit: 0,
    name: "New document",
    example: "Start here for almost every problem.",
    intro: ["Start here for almost every problem. You’ll open an empty page and use it to find 35% of 120."],
    idea: { title: "Keys that are easy to mix up", text: "These two look alike but do different jobs.", table: [["negative number", "(−), next to enter"], ["subtract", "−, on the right side"], ["power", "^, then the number"]] },
    steps: [
      ...calcPage,
      step("Type 0.35 × 120.", "35% as a decimal is 0.35. The calculator shows × as a dot.", ["0", "dot", "3", "5", "times", "1", "2"], "multiply", { press: "Press <b>0.35</b>, <b>×</b>, <b>120</b>." }),
      { ...enter(), screen: "multiply-result", note: "Your answer appears where the ? is." },
    ],
    check: { answer: 42, label: "What is 0.35 × 120?", fallback: "Check that you typed 0.35, not 35 or 3.5.", mistakes: [{ value: 4200, text: "35% is 0.35 as a decimal, not 35." }, { value: 420, text: "35% is 0.35 as a decimal, not 3.5." }] },
  },
  {
    slug: "enter-data", topic: "enter-data", group: 4, unit: 0,
    name: "Entering data",
    example: "Type your numbers into a list.",
    intro: ["Five students slept 3, 7, 4, 6 and 5 hours before a test. You’ll put the numbers in a list named hours, then check your typing."],
    idea: { title: "One list for each variable", text: "Each column is a list. Give it a short name with no spaces, so you can find it later.", after: "Old numbers left in a column get counted too. Start a new document if you’re not sure." },
    steps: [
      ...listPage,
      step("Move to the top of column A.", "Go up until the cell beside the letter A is selected.", ["up"], "list-top", { press: "Press <b>▲</b> until you reach the top." }),
      step("Type the name hours.", "Use the letter keys.", ["h", "o", "u", "r", "s", "enter"], "hours-named", { press: "Type <b>hours</b>, then press <b>enter</b>.", stuck: "If you see an error, the name may have a space in it, or you typed it one row too low. Some words, like left and mean, are calculator commands and can’t be names." }),
      step("Type your numbers, starting in row 1.", "The box is now on the gray = row, so go down one first.", ["3", "7", "4", "6", "5", "enter"], "list-hours", { press: "Press <b>▼</b> once. Then type each number and press <b>enter</b>.", yours: ["3", "7", "4", "6", "5"], stuck: "The gray row under the name is for formulas. Your first number goes in row 1, below it." }),
      step("Open the list of pages.", "You’ll add a second page to check your typing.", ["ctrl", "doc"], "page-list", { press: "Press and let go of <b>ctrl</b>, then press <b>doc</b>.", stuck: "If the list doesn’t open, press esc and try both keys again." }),
      step("Add a Calculator page.", "It’s number 1 in the list. This is page 1.2, next to your list.", ["1"], "calc-second"),
      step("Type sum(hours).", "This adds up your list.", ["s", "u", "m", "lparen", "h", "o", "r", "rparen"], "sum-hours", { press: "Type <b>sum(hours)</b>." }),
      { ...enter("If the sum is right, your numbers are too. Check it below."), screen: "sum-result", note: "Your answer appears where the ? is." },
    ],
    check: { answer: 25, label: "What is sum(hours)?", fallback: "Go back to the spreadsheet page and compare each row with 3, 7, 4, 6 and 5.", mistakes: [] },
  },
  {
    slug: "decimal-places", topic: "decimal-places", group: 4, unit: 0,
    name: "Decimal places",
    example: "Show 4 decimal places in every answer.",
    intro: ["You want every answer to show 4 decimal places. You’ll change the setting, then test it with 20.0 ÷ 3."],
    idea: { title: "Set Display Digits to Fix 4", text: "“Fix 4” always shows 4 decimal places. “Float 4” is different: it shows 4 digits in total.", after: "This only changes what you see. The calculator still uses the full number, so round just once, at the end." },
    steps: [
      homePage,
      step("Open Settings.", "It’s number 5 on the home screen.", ["5"], "settings-list", { stuck: "If you’re on a page, not the home screen, press on again." }),
      step("Choose Document Settings.", "It’s number 2 in the list.", ["2"], "settings", { note: "Yours may show a different Display Digits.", stuck: "If a different box opens, press esc and start again from step 1." }),
      step("Open the Display Digits choices.", "It’s the first line in the box.", ["right"], "settings-digits", { stuck: "If a different line is selected, press tab until you’re on Display Digits." }),
      step("Move down to Fix 4.", "The Fix choices are below all the Float choices, so keep going past Float 12.", ["down"], "settings-fix-list", { press: "Press <b>▼</b> until <b>Fix 4</b> is highlighted.", stuck: "Float 4 is not the same. It shows 4 digits in total, not 4 decimal places." }),
      step("Press enter to choose it.", "Display Digits should now say Fix 4.", ["enter"], "settings-ok", { note: "OK turns blue in the next step.", stuck: "If it says Float 4, press ▶ and choose again." }),
      step("Go to OK and press enter.", "This saves the setting.", ["tab", "enter"], "settings-ok", { press: "Press <b>tab</b> until <b>OK</b> is blue, then press <b>enter</b>." }),
      ...calcPage.map((s) => ({ ...s })),
      step("Type 20.0 ÷ 3.", "The decimal point tells it you want a decimal, not a fraction. The calculator shows ÷ as a slash.", ["2", "0", "dot", "divide", "3"], "divide", { press: "Press <b>20.0</b>, <b>÷</b>, <b>3</b>.", stuck: "If you get 20/3, press ctrl, then enter, to see a decimal." }),
      { ...enter(), screen: "divide-result", note: "Your answer appears where the ? is." },
    ],
    check: { answer: 6.6667, exact: 4, label: "What does 20.0 ÷ 3 show?", fallback: "Check that you chose Fix 4, then type 20.0 ÷ 3 again.", mistakes: [] },
  },
];
