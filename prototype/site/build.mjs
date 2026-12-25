// Builds the prototype. Run: node prototype/site/build.mjs
//   dist/            one folder per page, like the real site
//   dist/preview.html  every page in one file, for trying it out
// With a folder (npm run build uses dist/draft), it writes the pages there for the web, without the preview.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { KEYS, KEY_IDS } from "../../src/keypad/layout.js";
import { computePractice, minDecimalsFor } from "../../build/validate.js";
import { CHECKED, GROUPS, PRACTICE_NAMES, QUESTIONS, SCREENS, READY, ALL } from "./topics.mjs";
import { HOURS, SCORE } from "./inference.mjs";
import { PRACTICE } from "./practice.mjs";
import { SCENES } from "./scenes.mjs";
import { regression } from "./stats.mjs";

const dir = path.dirname(fileURLToPath(import.meta.url));
const read = (f) => fs.readFileSync(path.join(dir, f), "utf8");
// The live site's problems type 1E99 for "no bound"; this site types 10000, which gives the same answers.
const topic = (slug) => JSON.parse(fs.readFileSync(path.join(dir, "../../content/pages", `${slug}.json`), "utf8").replaceAll("1E99", "10000"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const json = (v) => JSON.stringify(v).replace(/</g, "\\u003c");

for (const q of QUESTIONS) for (const s of q.steps) {
  for (const k of [...s.keys, ...(s.yours ?? [])]) if (!KEY_IDS.has(k)) throw new Error(`${q.slug}: unknown key "${k}"`);
  if (s.screen && !SCREENS[s.screen]) throw new Error(`${q.slug}: unknown screen "${s.screen}"`);
}

// ---- Highlighters: each number in the problem keeps one color all the way down the page ----
const BULBS = { "10%": "b", "0.10": "b", 20: "a", 4: "c" }, SCORES = { 100: "a", 15: "b" };
const MARKS = {
  exactly: BULBS, "at-least": BULBS, "at-most": BULBS, between: { ...BULBS, 2: "d" },
  "normal-above": { ...SCORES, 120: "c" }, "normal-below": { ...SCORES, 85: "c" }, "normal-between": { ...SCORES, 85: "d", 120: "c" },
  "normal-cutoff": { ...SCORES, "0.90": "c", "top 10%": "c" },
  ...Object.fromEntries(QUESTIONS.filter((q) => q.marks).map((q) => [q.slug, q.marks])),
};
function hi(slug, text) {
  const marks = MARKS[slug];
  const safe = esc(text.replace(/\*\*/g, ""));
  if (!marks) return safe;
  const words = Object.keys(marks).sort((x, y) => y.length - x.length).map((w) => w.replace(".", "\\."));
  return safe.replace(new RegExp(`(?<![\\d.−])(${words.join("|")})(?!\\.?\\d|%)`, "g"), (w) => `<mark class="${marks[w]}">${w}</mark>`);
}

// ---- The steps come in parts: [heading, how many steps] ----
const data = ["Enter your data", 4];
const boxParts = (name, n) => [[`Open ${name}`, 7], ["Type your numbers", n + 1], ["Get the answer", 1]];
const PARTS = {
  exactly: boxParts("Binomial Pdf", 3), "at-least": boxParts("Binomial Cdf", 4), "at-most": boxParts("Binomial Cdf", 4), between: boxParts("Binomial Cdf", 4),
  "normal-above": boxParts("Normal Cdf", 4), "normal-below": boxParts("Normal Cdf", 4), "normal-between": boxParts("Normal Cdf", 4), "normal-cutoff": boxParts("Inverse Normal", 3),
  "mean-sd": [["Enter your data", 5], ["Open One-Variable Statistics", 3], ["Get the statistics", 3]], "probability-table": [["Enter your table", 7], ["Open One-Variable Statistics", 5], ["Choose your two lists", 4], ["Read the mean and SD", 2]],
  histogram: [["Enter your data", 5], ["Draw the dotplot", 4], ["Change it to a histogram", 3], ["Set the bar width, if you need to", 7], ["Zoom out, if a bar is cut off", 4]],
  boxplot: [["Enter your data", 5], ["Draw the dotplot", 4], ["Change it to a boxplot", 3], ["Read the boxplot", 4]],
  "compare-groups": [["Enter your data", 6], ["Draw the first boxplot", 7], ["Add the second one", 4], ["Read the medians", 2]],
  "random-sample": [["Open randInt", 7], ["Pick the numbers", 2]], simulation: [["Open randInt", 7], ["Play some games", 3]],
  "new-document": [["Open a page", 3], ["Do the math", 2]], "enter-data": [["Make the list", 6], ["Check your typing", 4]],
  "decimal-places": [["Change the setting", 7], ["Test it", 5]],
  ...Object.fromEntries(QUESTIONS.filter((q) => q.parts).map((q) => [q.slug, q.parts])),
};
for (const q of QUESTIONS) if (PARTS[q.slug].reduce((n, p) => n + p[1], 0) !== q.steps.length) throw new Error(`${q.slug}: the parts don't add up to ${q.steps.length} steps`);

// ---- What the calculator's screen shows until there is a screenshot: a plain sketch ----
const FIELDS = [[/number of tries/, "tries (n)"], [/chance of success/, "chance (p)"], [/number you want/, "exactly"], [/lower bound/, "lower"], [/upper bound/, "upper"], [/area to the left/, "area"], [/standard deviation/, "SD (σ)"], [/the mean/, "mean (μ)"]];
function sketches(q) {
  const field = (s) => s.field ?? (/^Type/.test(s.do) && FIELDS.find(([r]) => r.test(s.do))?.[1]);
  const typed = q.steps.filter(field).map((s) => {
    const value = s.value ?? (s.yours ?? s.keys.filter((k) => k !== "tab")).map((k) => ({ dot: ".", neg: "−", ee: "E" })[k] ?? k).join("");
    return { s, label: field(s), value, color: MARKS[q.slug]?.[value] };
  });
  return q.steps.map((s) => {
    const at = typed.findIndex((t) => t.s === s);
    if (at >= 0) return `<dl${typed.length > 4 ? ' class="many"' : ""}>${typed.map((t, i) => `<dt>${t.label}</dt><dd class="${i <= at ? t.color ?? "" : ""}${i === at ? " now" : ""}">${i <= at ? t.value : ""}</dd>`).join("")}</dl>`;
    const pick = /^(?:Choose|Open) ([A-Z0-9χ][\wχ² -]*?|t (?:Interval|Test))\.$/.exec(s.do)?.[1];
    if (pick) return `<p class="see">Look for</p><p class="pick">${esc(pick)}</p>`;
    return s.screen ? `<p class="see">You should see</p><p>${esc(SCREENS[s.screen])}</p>` : "<p>Read the answer on your own calculator.</p>";
  });
}

// ---- Pictures ----
// The calculator is static/images/calculator.svg with its screen taken out, so the page can put its own there.
// It goes in site.js once instead of in every page. Ids get a prefix so they can't clash with the page's.
const DRAWING = fs.readFileSync(path.join(dir, "../../static/images/calculator.svg"), "utf8");
const CALC_SVG = DRAWING
  .replace(/<title[\s\S]*?<\/title>\n?/, "").replace(/ role="img" aria-labelledby="[^"]*"/, "")
  .replace(/<g id="calculator-screen"[\s\S]*?<\/g>\n?/, "")
  .replace(/ id="/g, ' id="cx-').replace(/url\(#/g, "url(#cx-");
for (const id of KEY_IDS) if (!CALC_SVG.includes(`data-key="${id}"`)) throw new Error(`calculator.svg has no "${id}" key`);
const KEY_NAMES = Object.fromEntries(KEYS.map((k) => [k.id, k.label]));
const LETTER_KEYS = new Set(KEYS.filter((k) => k.area === "letters").map((k) => k.id));
// A step needs the letter keys if it presses one, or if you type a word: "a list named sleep", "Type <b>obs</b>".
export const needsLetters = (s) => [...s.keys, ...(s.yours ?? [])].some((k) => LETTER_KEYS.has(k)) || /\bnamed [a-z]/.test(s.do) || /\btype <b>[a-z]{2,}/i.test(s.press ?? "");
const CALC = `<div class="calc" aria-hidden="true"><div class="device"></div><p class="cap" id="cap"></p><div class="screen" id="screen"></div></div>`;

// Long number lines skip the middle: 0 to 6, then the last number.
function strip({ lo, hi, min, max }) {
  const all = Array.from({ length: max - min + 1 }, (_, i) => i + min);
  const cells = all.length > 11 ? [...all.slice(0, 7), null, max] : all;
  const on = (v) => v >= lo && v <= hi;
  return `<ol class="strip" aria-label="Numbers from ${min} to ${max}. ${lo === hi ? `Only ${lo} is` : `${lo} to ${hi} are`} included.">${cells.map((v) => v === null ? `<li class="gap${on(max) ? " in" : ""}">…</li>` : `<li${on(v) ? ' class="in"' : ""}>${v}</li>`).join("")}</ol>`;
}
const curve = (X, base, height, a, b) => Array.from({ length: 61 }, (_, i) => a + ((b - a) * i) / 60).map((v) => `${X(v).toFixed(1)},${(base - height * Math.exp(-(((v - 100) / 15) ** 2) / 2)).toFixed(1)}`).join(" ");
const INK = "#17202E", FILL = "#B2EFAE";
function bell({ lo = 50, hi = 150, marks, question }) {
  const X = (v) => 20 + ((v - 50) / 100) * 520;
  const label = (v, t) => `<line x1="${X(v)}" y1="150" x2="${X(v)}" y2="158" stroke="${INK}" stroke-width="3"/><text x="${X(v)}" y="180">${t}</text>`;
  const range = question ? "The lower 90% is shaded" : lo === 50 ? `Everything below ${hi} is shaded` : hi === 150 ? `Everything above ${lo} is shaded` : `The area from ${lo} to ${hi} is shaded`;
  return `<svg class="bell" viewBox="0 0 560 188" role="img" aria-label="A normal curve centered at 100. ${range}."><polygon points="${X(lo)},150 ${curve(X, 150, 130, lo, hi)} ${X(hi)},150" fill="${FILL}" stroke="${INK}" stroke-width="2"/><polyline points="${curve(X, 150, 130, 50, 150)}" fill="none" stroke="${INK}" stroke-width="3"/><path d="M10 150H550" stroke="${INK}" stroke-width="3"/>${marks.map((v) => label(v, v)).join("")}${question ? label(hi, "?") : ""}</svg>`;
}
const box = () => `<svg class="bell box" viewBox="0 0 560 142" role="img" aria-label="A boxplot with Q1 and Q3 at the ends of the box, a fence on each side, and an outlier past the upper fence."><g stroke="${INK}" stroke-width="3" fill="none"><path d="M110 62H190M330 62H400M110 48V76M400 48V76"/><rect x="190" y="32" width="140" height="60" fill="${FILL}"/><path d="M250 32V92"/><path d="M50 18V106M470 18V106" stroke-dasharray="7 6"/></g><circle cx="520" cy="62" r="8" fill="${INK}"/><text x="190" y="118">Q1</text><text x="330" y="118">Q3</text><text x="50" y="132">fence</text><text x="470" y="132">fence</text><text x="512" y="42">outlier</text></svg>`;
const dist = ({ x, p }) => `<table class="dist"><tr><th>Pets</th>${x.map((v) => `<td>${v}</td>`).join("")}</tr><tr><th>Chance</th>${p.map((v) => `<td>${v}</td>`).join("")}</tr></table>`;
// Units 3 to 5
const draw = (w, h, label, inside) => `<svg class="bell" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${inside}</svg>`;
const words = (t, x, y) => `<text x="${x}" y="${y}">${t}</text>`;
const ends = ({ mid }) => draw(560, 118, "An interval on a number line, with the sample value in the middle.", `<path d="M20 50H540" stroke="${INK}" stroke-width="3"/><rect x="120" y="36" width="320" height="28" fill="${FILL}" stroke="${INK}" stroke-width="3"/><circle cx="280" cy="50" r="8" fill="${INK}"/>${words("lower end", 120, 94) + words(mid, 280, 94) + words("upper end", 440, 94)}`);
function tail({ side, stat }) {
  const X = (v) => 20 + ((v - 50) / 100) * 520, cut = side === "right" ? 122 : 78, [a, b] = side === "right" ? [cut, 150] : [50, cut];
  return draw(560, 188, `A curve centered at 0. The area to the ${side} of ${stat} is shaded and labeled p-value.`, `<polygon points="${X(a)},150 ${curve(X, 150, 130, a, b)} ${X(b)},150" fill="${FILL}" stroke="${INK}" stroke-width="2"/><polyline points="${curve(X, 150, 130, 50, 150)}" fill="none" stroke="${INK}" stroke-width="3"/><path d="M10 150H550" stroke="${INK}" stroke-width="3"/>${words("0", 280, 180) + words(`your ${stat}`, X(cut), 180) + words("p-value", side === "right" ? 470 : 90, 104)}`);
}
const grid = ({ head, rows }) => `<div class="scroll"><table class="dist"><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map(([h, ...cells]) => `<tr><th>${h}</th>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
const LINE = regression(HOURS, SCORE);
function dots(mode, { w, h, left = 0, r = 7 }) {
  const X = (v) => left + ((w - left - 16) * v) / 8, res = mode === "residuals";
  const Y = res ? (v) => h / 2 - (v * h) / 9 : (v) => h - 6 - ((v - 55) * (h - 14)) / 40;
  return `<path d="M${left} 4V${h - 2}${res ? `M${left} ${h / 2}` : ""}H${w - 6}" stroke="${INK}" stroke-width="3" fill="none"/>${mode === "line" ? `<path d="M${X(0.5)} ${Y(LINE.at(0.5))}L${X(7.6)} ${Y(LINE.at(7.6))}" stroke="${INK}" stroke-width="3"/>` : ""}${HOURS.map((x, i) => `<circle cx="${X(x)}" cy="${Y(res ? SCORE[i] - LINE.at(x) : SCORE[i])}" r="${r}" fill="${FILL}" stroke="${INK}" stroke-width="2.5"/>`).join("")}`;
}
const PLOTS = { points: ["score", "hours", "A scatterplot. Score goes up as hours go up."], line: ["score", "hours", "A scatterplot with a straight line through the points."], residuals: ["residual", "hours", "A residual plot. The dots are scattered above and below zero with no pattern."] };
const plotted = (mode) => { const [y, x, label] = PLOTS[mode]; return draw(560, 250, label, `${dots(mode, { w: 540, h: 215, left: 110 })}${words(y, 52, 112) + words(x, 310, 242)}`); };
const pictures = (idea) => `${idea.interval ? ends({ mid: idea.interval }) : ""}${idea.tail ? tail(idea.tail) : ""}${idea.grid ? grid(idea.grid) : ""}${idea.plot ? plotted(idea.plot) : ""}`;

const scene = (slug, text) => {
  const s = SCENES[slug];
  return s ? `<div class="ask">${text}<figure><svg viewBox="0 0 542 ${s.h}" role="img" aria-label="${s.label}">${s.art}</svg><figcaption>${s.text}</figcaption></figure></div>` : text;
};

const FORMULA = `<section class="formula"><h2>What the calculator is doing</h2><p class="f"><sub>20</sub>C<sub>4</sub> × (0.10)<sup>4</sup> × (0.90)<sup>16</sup></p><ul><li><sub>20</sub>C<sub>4</sub> is the number of ways to choose which 4 bulbs are defective.</li><li>(0.10)<sup>4</sup> is the chance that those 4 are defective.</li><li>(0.90)<sup>16</sup> is the chance that the other 16 are fine.</li></ul></section>`;
// What to type in an answer box. It asks for no more than check.js does.
export function formatHint({ answer, exact, minDecimals }) {
  if (exact !== undefined) return "Type every decimal place you see.";
  if (Math.abs(answer - Number(answer.toFixed(minDecimals))) < 1e-9) return "Type just the number, with no units.";
  return `Type at least ${["", "one decimal place", "two decimal places", "three decimal places"][minDecimals]}.`;
}
const answerBox = (id, hint) => `<div class="ans"><input id="${id}" inputmode="text" autocomplete="off"${hint ? ` aria-describedby="${id}-hint"` : ""}><button>Check</button></div>${hint ? `<p class="hint" id="${id}-hint">${hint}</p>` : ""}`;
const table = (rows) => `<table class="words">${rows.map(([a, b]) => `<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join("")}</table>`;

// Small pictures for the home page
const svg = (inside) => `<svg viewBox="0 0 148 76" aria-hidden="true" stroke="${INK}" stroke-width="2.5" fill="none">${inside}</svg>`;
const miniBell = (lo, hi) => { const X = (v) => 4 + ((v - 50) / 100) * 140; return svg(`<polygon points="${X(lo)},70 ${curve(X, 70, 62, lo, hi)} ${X(hi)},70" fill="${FILL}"/><polyline points="${curve(X, 70, 62, 50, 150)}"/><path d="M2 70H146"/>`); };
const miniBars = (lo, hi) => svg([.12, .27, .285, .19, .09, .06, .045, .03].map((p, i) => `<rect x="${6 + i * 17}" y="${70 - p * 220}" width="17" height="${p * 220}" fill="${i >= lo && i <= hi ? FILL : "#fff"}"/>`).join("") + '<path d="M2 70H146"/>');
const plot = (y, h, a, q1, m, q3, b, fill) => `<path d="M${a} ${y + h / 2}H${q1}M${q3} ${y + h / 2}H${b}M${a} ${y + 4}V${y + h - 4}M${b} ${y + 4}V${y + h - 4}"/><rect x="${q1}" y="${y}" width="${q3 - q1}" height="${h}" fill="${fill}"/><path d="M${m} ${y}V${y + h}"/>`;
const say = (t, x, y, size = 24) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" fill="${INK}" stroke="none" text-anchor="middle">${t}</text>`;
const MINI = {
  exactly: miniBars(4, 4), "at-least": miniBars(4, 9), "at-most": miniBars(0, 4), between: miniBars(2, 4),
  "normal-above": miniBell(120, 150), "normal-below": miniBell(50, 85), "normal-between": miniBell(85, 120), "normal-cutoff": miniBell(50, 119).replace("</svg>", `${say("?", 116, 34)}</svg>`),
  "mean-sd": svg(say("x̄", 28, 46, 30) + say("sx", 74, 46, 30) + say("Q1", 120, 46, 30)),
  histogram: svg([20, 44, 60, 36, 14].map((h, i) => `<rect x="${14 + i * 24}" y="${70 - h}" width="24" height="${h}" fill="${FILL}"/>`).join("") + '<path d="M2 70H146"/>'),
  boxplot: svg(plot(20, 36, 8, 34, 54, 82, 104, FILL) + `<circle cx="134" cy="38" r="4.5" fill="${INK}"/>`),
  "compare-groups": svg(plot(8, 24, 40, 66, 88, 112, 140, FILL) + plot(44, 24, 8, 30, 50, 76, 104, "#FFE45C")),
  "probability-table": svg(`<path d="M6 14H142V62H6ZM6 38H142M51 14V62M97 14V62"/>${say("0", 28, 33, 18) + say("1", 74, 33, 18) + say("2", 120, 33, 18) + say("0.1", 28, 57, 18) + say("0.3", 74, 57, 18) + say("0.6", 120, 57, 18)}`),
  "random-sample": svg(Array.from({ length: 15 }, (_, i) => `<circle cx="${18 + (i % 5) * 28}" cy="${14 + Math.floor(i / 5) * 24}" r="8" fill="${[1, 8, 10, 14].includes(i) ? FILL : "#fff"}"/>`).join("")),
  simulation: svg(["7", "2", "9", "4"].map((n, i) => `<rect x="${6 + i * 35}" y="20" width="31" height="36" rx="4" fill="${n === "9" ? "#fff" : FILL}"/>${say(n, 21.5 + i * 35, 46, 22)}`).join("")),
};
// The home page: units, then the kinds of problem in each. A new unit is a new entry here.
const UNITS = [
  { id: "unit-1", unit: 1, nav: "Unit 1", title: "Unit 1: Exploring and collecting data", parts: [
    { slugs: ["mean-sd", "histogram", "boxplot", "compare-groups", "random-sample"] },
  ] },
  { id: "unit-2", unit: 2, nav: "Unit 2", title: "Unit 2: Probability, random variables and probability distributions", parts: [
    { name: "Binomial", stem: "10% of bulbs are defective. Out of 20 bulbs, what’s the chance that…", slugs: ["exactly", "at-least", "at-most", "between"] },
    { name: "Normal", stem: "Test scores have a mean of 100 and an SD of 15.", slugs: ["normal-above", "normal-below", "normal-between", "normal-cutoff"] },
    { name: "Random variables and simulation", slugs: ["probability-table", "simulation"] },
  ] },
  { id: "unit-3", unit: 3, nav: "Unit 3", title: "Unit 3: Inference for proportions", stem: "Estimating a percent? Use an interval. Checking a claim? Use a test.", parts: [{ slugs: ["one-prop-interval", "one-prop-test", "two-prop-interval", "two-prop-test", "chi-square"] }] },
  { id: "unit-4", unit: 4, nav: "Unit 4", title: "Unit 4: Inference for means", stem: "Estimating an average? Use an interval. Checking a claim? Use a test.", parts: [{ slugs: ["one-mean-interval", "one-mean-test", "two-mean-interval", "two-mean-test", "matched-pairs"] }] },
  { id: "unit-5", unit: 5, nav: "Unit 5", title: "Unit 5: Regression", parts: [{ slugs: ["scatterplot", "regression-line", "residual-plot"] }] },
  { id: "basics", unit: 0, nav: "Calculator basics", title: "Calculator basics", stem: "New to the TI-Nspire? Start here.", parts: [{ slugs: ["new-document", "enter-data", "decimal-places"] }] },
];
{
  const listed = UNITS.flatMap((u) => u.parts.flatMap((x) => x.slugs.map((slug) => `${u.unit} ${slug}`))).sort().join();
  if (listed !== QUESTIONS.map((q) => `${q.unit} ${q.slug}`).sort().join()) throw new Error("UNITS must list every topic once, in its own unit");
}
const miniEnds = (y, a, b) => `<path d="M${a} ${y}H${b}M${a} ${y - 9}V${y + 9}M${b} ${y - 9}V${y + 9}"/><circle cx="${(a + b) / 2}" cy="${y}" r="5.5" fill="${FILL}"/>`;
const miniTwo = (lo, hi) => { const at = (dx) => (v) => 4 + dx + ((v - 50) / 100) * 104; return svg(`<polygon points="${curve(at(0), 70, 56, 50, 150)}" fill="#FFE45C"/><polygon points="${curve(at(36), 70, 56, 50, 150)}" fill="${FILL}" fill-opacity=".85"/><path d="M2 70H146"/>`); };
Object.assign(MINI, {
  "one-prop-interval": svg(miniEnds(38, 18, 130)), "one-prop-test": miniBell(124, 150),
  "two-prop-interval": svg(miniEnds(24, 52, 138) + miniEnds(54, 10, 96)), "two-prop-test": miniTwo(),
  "chi-square": svg(`<path d="M6 10H142V66H6ZM6 38H142M51 10V66M97 10V66"/>${["28", "22", "10", "18", "24", "18"].map((v, i) => say(v, 28 + (i % 3) * 46, i < 3 ? 30 : 58, 18)).join("")}`),
  "one-mean-interval": svg(miniEnds(38, 18, 130)), "one-mean-test": miniBell(50, 76),
  "matched-pairs": svg([[56, 30], [44, 20], [62, 44], [34, 12]].map(([a, c]) => `<path d="M34 ${a}L114 ${c}"/><circle cx="34" cy="${a}" r="5.5" fill="#FFE45C"/><circle cx="114" cy="${c}" r="5.5" fill="${FILL}"/>`).join("")),
  "two-mean-interval": svg(miniEnds(24, 52, 138) + miniEnds(54, 10, 96)), "two-mean-test": miniTwo(),
  scatterplot: svg(dots("points", { w: 148, h: 74, left: 6, r: 4.5 })), "regression-line": svg(dots("line", { w: 148, h: 74, left: 6, r: 4.5 })), "residual-plot": svg(dots("residuals", { w: 148, h: 74, left: 6, r: 4.5 })),
});
// Each binomial link reads well as one line, the way a screen reader says it: "At least 4", then "4 or more are defective?"
const BINOMIAL = { exactly: "Exactly 4", "at-least": "At least 4", "at-most": "At most 4", between: "Between 2 and 4" };
const SHORT = { exactly: "only 4 are defective?", "at-least": "4 or more are defective?", "at-most": "4 or fewer are defective?", between: "2, 3 or 4 are defective?" };
const shortName = (q) => { if (BINOMIAL[q.slug]) return BINOMIAL[q.slug]; const n = q.name.replace(/^(Binomial|Normal): /, ""); return n[0].toUpperCase() + n.slice(1); };

// ---- Pages. link(id) turns a page id into an address, so both outputs share the markup. ----
// draftOf(q) is why a topic is still a draft, or "" once it's done.
function pages(link, draftOf, show) {
  const out = [];
  const add = (id, title, body, data = {}, unit, draft = "") => out.push({ id, title, body, data, unit, draft });

  const pick = (slug) => {
    const q = QUESTIONS.find((x) => x.slug === slug);
    const open = show.includes(q.unit);
    return `${open ? `<a class="pick2" href="${link(slug)}">` : '<div class="pick2">'}${MINI[slug] ?? ""}<span><b>${esc(shortName(q))}</b>${open && draftOf(q) ? '<i class="tag">Draft</i>' : ""}<span>${esc(SHORT[slug] ?? q.example.replace(/\*\*/g, ""))}</span></span>${open ? "</a>" : "</div>"}`;
  };
  add("", "TI-Nspire Guide for AP Statistics", `<div class="hero"><div><h1>TI-Nspire Guide for AP Statistics</h1><p class="problem">Find your unit, then pick the one that looks like your problem.</p>${QUESTIONS.some((q) => show.includes(q.unit) && draftOf(q)) ? "<p>Topics marked Draft haven’t been fully checked on a calculator yet.</p>" : ""}</div><img src="calculator.svg" width="908" height="1900" alt="A drawing of the calculator, with a shaded normal curve on its screen."></div>${UNITS.map((u) => `<section class="unit${u.unit ? "" : " plain"}${show.includes(u.unit) ? "" : " soon"}" id="${u.id}"><h2>${u.title}</h2>${show.includes(u.unit) ? "" : `<p class="wait">Coming soon</p>`}${u.stem ? `<p>${u.stem}</p>` : ""}${u.parts.map((x) => `<div class="part">${x.name ? `<h3>${x.name}</h3>` : ""}${x.stem ? `<p>${x.stem}</p>` : ""}<div class="group">${x.slugs.map(pick).join("")}</div></div>`).join("")}</section>`).join("")}`);

  for (const q of QUESTIONS.filter((x) => show.includes(x.unit))) {
    const { idea, check, write, result } = q, H = (t) => hi(q.slug, t);
    const intro = q.intro[0].replace(/ ?Your (problem|data|table|numbers) will[^.]*\./, "");
    const ask = q.example.replace(/\*\*/g, "");
    const problem = MARKS[q.slug] || (ask.endsWith("?") && !intro.includes("?")) ? `${intro} ${ask}` : intro;
    const ready = READY.includes(q.unit); // Units 3 to 5 keep their first wording until they are worked on
    const checking = check && { ...check, minDecimals: minDecimalsFor(check.answer) };
    const wording = idea.strip && idea.table;
    let n = 0;
    const steps = PARTS[q.slug].map(([name, count]) => `<li><h3>${name}</h3><ol style="padding:0;list-style:none">${q.steps.slice(n, n + count).map((s) => `<li class="s"><button type="button"><span>${++n}</span><span>${H(s.do)}</span></button></li>`).join("")}</ol></li>`).join("");
    const practice = `<a class="go" href="${link(`${q.slug}/practice`)}">Practice problems like this</a>`;
    add(q.slug, q.name, `<h1>${esc(q.name)}</h1>${scene(q.slug, `<p class="problem">${H(problem)}</p>`)}
<section class="idea"><h2>${esc(idea.title)}</h2>${idea.strip ? strip(idea.strip) : ""}${idea.bell ? bell(idea.bell) : ""}${idea.box ? box() : ""}${idea.dist ? dist(idea.dist) : ""}${pictures(idea)}<p>${esc(idea.text)}${idea.after ? ` ${esc(idea.after)}` : ""}</p>${idea.table && !wording ? table(idea.table) : ""}</section>
<section class="work" id="walk"><h2>Do this on your calculator</h2><p>${ready ? "Follow along with these numbers first. For your own problem, the steps stay the same." : "Use your own numbers. The steps stay the same."}</p><ol id="steps">${steps}</ol>${CALC}</section>
${check
    ? `<section><form id="check"><h2><label for="a">${esc(check.label ?? "What does your calculator show?")}</label></h2>${answerBox("a", ready && formatHint(checking))}<div class="res" role="status"></div></form></section>`
    : `<section id="check"><h2>${esc(result.title)}</h2>${result.text.map((t) => `<p>${esc(t)}</p>`).join("")}</section>`}
${write
    ? `<section><h2>${ready ? "How to write it on the exam" : "Write this on the exam"}</h2>${write.let ? `<p>${esc(write.let)}</p>` : ""}<p class="line${write.stack ? " stack" : ""}">${write.line.map((s) => `<span>${H(s)}</span>`).join(" ")}</p>${write.ends ? `<p class="line stack">${write.ends.map(([when, say]) => `<span><b>${esc(when)}</b> ${esc(say)}</span>`).join(" ")}</p>` : ""}<p>${esc(write.note)}</p>${practice}</section>`
    : `<section><h2>Try it again on your own</h2><p>Do the same steps with new numbers, without looking.</p>${practice}</section>`}
${wording ? `<section><h2>If your problem says something else</h2>${table(idea.table.map(([a, b]) => [`“${a}”`, `use ${b}`]))}</section>` : ""}${idea.formula ? FORMULA : ""}${q.intro[1] ? `<section><h2>Is this the right page?</h2><p>${esc(q.intro[1])}</p>${q.see ? `<p class="see"><a href="${link(q.see)}">Go to ${esc(QUESTIONS.find((o) => o.slug === q.see).name)}</a></p>` : ""}</section>` : ""}`, {
      steps: q.steps.map((s, i) => ({ ...s, letters: needsLetters(s), sketch: sketches(q)[i], color: s.yours && MARKS[q.slug]?.[s.yours.join("").replace("dot", ".")], help: s.help && link(s.help) })),
      check: checking,
      done: write ? "Now write the whole line, with the labels." : "You’re ready for the practice problems.",
    }, q.unit, draftOf(q));

    const list = PRACTICE[q.slug] ?? topic(q.topic).practice;
    const checks = list.map((p) => {
      const value = p.calc ? computePractice(p) : p.answer;
      return { answer: value, minDecimals: minDecimalsFor(value), probability: p.probability ?? /Pdf$|Cdf$/.test(p.calc?.fn), fallback: p.examLine ? "Check your numbers and try again, or open the answer below." : "Check what you typed and try again." };
    });
    const title = PRACTICE_NAMES[q.topic] ?? `Practice: ${q.name[0].toLowerCase()}${q.name.slice(1)}`;
    add(`${q.slug}/practice`, title, `<h1>${esc(title)}</h1><p class="problem">Use your own calculator, then check each answer. <a href="${link(q.slug)}">Go back to the steps</a></p>${list.map((p, i) => `<form class="p"><h2><label for="p${i}">${esc(p.q)}</label></h2>${answerBox(`p${i}`, ready && formatHint(checks[i]))}<div class="res" role="status"></div>${p.examLine ? `<details class="show" hidden><summary>Show the answer and how to write it</summary><p class="good">${esc(p.examLine)}</p>${p.badLine ? `<p><b>Loses credit:</b> ${esc(p.badLine)}${p.badWhy ? ` (${esc(p.badWhy)})` : " (numbers not labeled)"}</p>` : ""}</details>` : ""}</form>`).join("")}`, { practice: checks }, q.unit, draftOf(q));
  }
  return out;
}

// ---- Output ----
export function build(target = path.join(dir, "dist"), web = false, show = ALL, checked = CHECKED) {
  for (const slug of checked) if (!QUESTIONS.some((q) => q.slug === slug)) throw new Error(`CHECKED: unknown topic "${slug}"`);
  const images = {};
  for (const name of Object.keys(SCREENS)) {
    const file = path.join(dir, "screens", `${name}.png`);
    if (fs.existsSync(file)) images[name] = `data:image/png;base64,${fs.readFileSync(file).toString("base64")}`;
  }
  const missing = Object.keys(SCREENS).length - Object.keys(images).length;
  const css = [400, 600, 700].map((w) => `@font-face{font-family:guide;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(dir, "fonts", `lexend-latin-${w}-normal.woff2`)).toString("base64")})}`).join("") + read("style.css");
  const js = `${read("check.js").replace(/^export /gm, "")}\nconst SCREENS = ${json(SCREENS)}, IMAGES = ${json(images)}, CALC_SVG = ${json(CALC_SVG)}, KEY_NAMES = ${json(KEY_NAMES)};\n${read("page.js")}`;
  const draftOf = (q) => !checked.has(q.slug) ? "calculator steps not checked yet" : q.steps.some((s) => s.screen && !images[s.screen]) ? "some screenshots are missing" : "";
  const banner = (why) => why ? `<p class="draft">Draft: ${why}.</p>` : "";
  const nav = (link, unit) => `<a href="${link("")}">TI-Nspire Guide</a><nav aria-label="Units">${UNITS.map((u) => show.includes(u.unit) ? `<a href="${link("", u.id)}" data-unit="${u.unit}"${u.unit === unit ? ' aria-current="true"' : ""}>${u.nav}</a>` : `<span>${u.nav}</span>`).join("")}</nav>`;
  const shell = (title, link, style, main, script, unit, draft) => `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)}</title>${style}</head><body>${banner(draft)}<header>${nav(link, unit)}</header><main id="page">${main}</main><footer>Not affiliated with Texas Instruments or College Board.</footer>${script}</body></html>\n`;

  fs.rmSync(target, { recursive: true, force: true });
  fs.mkdirSync(target, { recursive: true });
  fs.writeFileSync(path.join(target, "site.css"), css);
  fs.writeFileSync(path.join(target, "site.js"), js);
  fs.writeFileSync(path.join(target, "calculator.svg"), DRAWING);
  const ids = pages(() => "", draftOf, show).map((p) => p.id);
  ids.forEach((id, i) => {
    const up = "../".repeat(id ? id.split("/").length : 0);
    const link = (to, part) => `${`${up}${to ? `${to}/` : ""}${web ? "" : "index.html"}` || "./"}${part ? `#${part}` : ""}`;
    const p = pages(link, draftOf, show)[i];
    const file = path.join(target, id, "index.html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, shell(p.title, link, `<link rel="stylesheet" href="${up}site.css">`, p.body, `<script src="${up}site.js"></script><script>start(document.getElementById("page"), ${json(p.data)})</script>`, p.unit, p.draft));
  });

  const hash = (id, part) => `#/${part ?? id}`;
  const all = Object.fromEntries(pages(hash, draftOf, show).map((p) => [p.id, p]));
  all[""].body = all[""].body.replace('src="calculator.svg"', `src="data:image/svg+xml;base64,${Buffer.from(DRAWING).toString("base64")}"`); // the preview is one file
  if (!web) fs.writeFileSync(path.join(target, "preview.html"), shell("TI-Nspire Guide", hash, `<style>${css}</style>`, "", `<script>${js}
const PAGES = ${json(all)};
function show(hash) {
  const p = PAGES[hash.replace(/^#\\/?/, "")] ?? PAGES[""], root = document.getElementById("page");
  document.querySelector(".draft")?.remove();
  if (p.draft) document.body.prepend(Object.assign(el("p", "Draft: " + p.draft + "."), { className: "draft" }));
  root.innerHTML = p.body; document.title = p.title; start(root, p.data);
  document.querySelectorAll("nav a").forEach((a) => a.dataset.unit === String(p.unit) ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  const part = p.id ? null : document.getElementById(hash.replace(/^#\\/?/, "") || "page");
  part && part !== root ? part.scrollIntoView() : scrollTo(0, 0);
}
const here = () => show(location.hash);
addEventListener("hashchange", here); here();
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  e.preventDefault(); show(a.getAttribute("href"));
  try { history.pushState(null, "", a.getAttribute("href")); } catch {}
});
addEventListener("popstate", here);</script>`));

  // The list of screenshots to take, in the order the steps reach them.
  const order = [];
  for (const g of GROUPS.keys()) for (const q of QUESTIONS.filter((x) => x.group === g)) for (const s of q.steps) if (s.screen && !order.some((o) => o.name === s.screen)) order.push({ name: s.screen, q });
  const sections = QUESTIONS.map((q) => ({ q, shots: order.filter((o) => o.q === q) })).filter((s) => s.shots.length);
  fs.writeFileSync(path.join(dir, "SCREENSHOTS.md"), `# Screenshots to take\n\n${order.length} in total. Pages share screenshots, so each one is listed only once, under the first page that needs it.\nSave each as \`screens/<name>.png\`, then run \`node prototype/site/build.mjs\`. This file is made by that command.\n${sections.map(({ q, shots }) => `\n## ${q.name}\n\n${shots.map((s) => `- [${images[s.name] ? "x" : " "}] \`${s.name}\`: ${SCREENS[s.name]}`).join("\n")}\n`).join("")}`);
  return { pages: ids.length, screens: order.length, missing };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const r = process.argv[2] ? build(path.resolve(process.argv[2]), true, READY) : build();
  console.log(`Built ${r.pages} pages. ${r.screens - r.missing} of ${r.screens} screenshots in.`);
}
