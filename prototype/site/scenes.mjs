// The question as a picture: the people or things in it, before any statistics.
// A scene never shows the method or the answer. Drawn 542 wide; colors match the highlighters in style.css.
const INK = "#17202E", A = "#FFE45C", B = "#FFC4DE", C = "#B2EFAE", D = "#BDE3FF", WHITE = "#fff";
const list = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const T = (t, x, y, at = "middle") => `<text x="${x}" y="${y}" text-anchor="${at}">${t}</text>`;
const circle = (x, y, r, fill = WHITE, w = 1.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="${w}"/>`;
const rect = (x, y, w, h, fill = WHITE, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${INK}" stroke-width="2" ${more}/>`;
const path = (d, fill = "none", w = 2.2, more = "") => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${more}/>`;
// n dots, filled column by column; the first `on` are colored.
const crowd = (n, on, x, y, { rows = 5, step = 18, r = 7, fill = C } = {}) => list(n, (i) => circle(x + r + 1 + Math.floor(i / rows) * step, y + r + 1 + (i % rows) * step, r, i < on ? fill : WHITE));

const bulbs = (bad, text) => ({
  h: 126, label: `A box of 20 bulbs. ${bad.length} of them are green with an X because they are defective.`, text,
  art: list(20, (i) => `<g transform="translate(${28 + (i % 10) * 54} ${28 + Math.floor(i / 10) * 66})">${path("M-7 20V14C-7 9-16 6-16-5A16 16 0 0 1 16-5C16 6 7 9 7 14V20Z", bad.includes(i) ? C : WHITE)}${path(`M-6 25H6${bad.includes(i) ? "M-6-11L6 1M6-11L-6 1" : ""}`, "none", 3)}</g>`),
});
function scores(from, to, cuts, where) {
  const X = (v) => 271 + (v - 100) * 5.2, lo = Math.max(from, 50), hi = Math.min(to, 150);
  return {
    h: 104, label: `A line of test scores with the mean, 100, in the middle. The scores ${where} are green.`,
    art: `<rect x="${X(lo)}" y="26" width="${X(hi) - X(lo)}" height="34" fill="${C}"/>${path(`M8 60H534${cuts.map((v) => `M${X(v)} 26V68`).join("")}M${X(100)} 52V68`, "none", 3)}${[...new Set([100, ...cuts])].map((v) => T(v, X(v), 96)).join("")}`,
    text: "Every score sits somewhere on this line, and most are near 100. What share of them lands in the green part?",
  };
}
const person = (x, y, size, fill = WHITE) => `<g transform="translate(${x} ${y}) scale(${size})">${path("M-12 40V27A12 12 0 0 1 12 27V40Z", fill)}${circle(0, 5, 8, fill, 2.2)}</g>`;
const twoGroups = (one, two, text) => ({
  h: 254, text, label: `Two groups of dots. ${one[0]}: ${one[1]} of ${one[2]} are colored. ${two[0]}: ${two[1]} of ${two[2]} are colored.`,
  art: T(`${one[0]}: ${one[1]} of ${one[2]}`, 0, 22, "start") + crowd(one[2], one[1], 0, 32, { fill: A }) + T(`${two[0]}: ${two[1]} of ${two[2]}`, 0, 154, "start") + crowd(two[2], two[1], 0, 164, { fill: D }),
});
const students = (rows, text, label) => ({
  h: rows.length * 46 - 4, text, label,
  art: rows.map(([hours, score], i) => list(hours, (k) => rect(1 + k * 38, i * 46 + 5, 32, 32, score === "?" ? B : C)) + path(`M${hours * 38 + 8} ${i * 46 + 21}H312m-9-7 9 7-9 7`) + T(`score: ${score}`, 332, i * 46 + 29, "start")).join(""),
});
const plant = (x, cm, fill) => { const top = 166 - cm * 6; return path(`M${x} 166V${top}`, "none", 4) + [0.3, 0.55, 0.8].map((k) => { const y = 166 - cm * 6 * k; return path(`M${x} ${y}q14-24 36-20q-6 22-36 20ZM${x} ${y}q-14-24-36-20q6 22 36 20Z`, fill); }).join("") + circle(x, top, 9, fill, 2.2) + path(`M${x - 60} 166H${x + 60}`, "none", 3); };
const bottle = (x, level) => `${path(`M${x - 34} ${level}H${x + 34}V142a8 8 0 0 1-8 8H${x - 26}a-8 8 0 0 1-8-8Z`, D, 0)}${path(`M${x - 12} 6H${x + 12}V26C${x + 12} 38 ${x + 34} 40 ${x + 34} 58V142a8 8 0 0 1-8 8H${x - 26}a8 8 0 0 1-8-8V58C${x - 34} 40 ${x - 12} 38 ${x - 12} 26Z`, "none", 3)}${path(`M${x - 34} ${level}H${x + 34}`, "none", 2)}`;

export const SCENES = {
  "mean-sd": { h: 176, label: "Five bars, one for each friend: 12, 15, 11, 18 and 14 minutes.", text: "One bar for each friend. How long is a typical bar, and how different are the bars from each other?",
    art: [12, 15, 11, 18, 14].map((v, i) => rect(1, i * 35 + 3, v * 24, 27, C) + T(v, v * 24 + 12, i * 35 + 25, "start")).join("") },
  histogram: { h: 176, label: "Five rows of blocks, one row for each student: 6, 7, 7, 8 and 9 hours of sleep.", text: "One row for each student and one block for each hour of sleep. Are most rows about the same, or is one very different?",
    art: [6, 7, 7, 8, 9].map((v, i) => list(v, (k) => rect(1 + k * 50, i * 35 + 3, 44, 27, C))).join("") },
  boxplot: { h: 132, label: "Six phones with 6, 25, 3, 8, 5 and 6 apps on them.", text: "Six phones, with a square for each app. One has far more than the rest. Is it far enough to be an outlier?",
    art: [6, 25, 3, 8, 5, 6].map((v, i) => rect(4 + i * 92, 3, 74, 126, WHITE, 'rx="11"') + list(v, (k) => `<rect x="${11 + i * 92 + (k % 5) * 12.5}" y="${22 + Math.floor(k / 5) * 17}" width="9.5" height="13" rx="2" fill="${C}" stroke="${INK}" stroke-width="1.4"/>`)).join("") },
  "compare-groups": { h: 158, label: "Reaction times as dots on one line from 260 to 340 milliseconds, with the left hand above the right hand.", text: "Each dot is one try, in milliseconds. Farther left is faster. Which hand is usually faster?",
    art: [["Left", [310, 290, 335, 300, 325], A, 30], ["Right", [280, 270, 300, 265, 290], D, 78]].map(([name, tries, fill, y]) => T(name, 0, y + 8, "start") + path(`M88 ${y}H520`, "none", 1) + tries.map((v) => circle(96 + (v - 260) * 5.1, y, 11, fill, 2.2)).join("")).join("") + path(`M88 112H520${[260, 280, 300, 320, 340].map((v) => `M${96 + (v - 260) * 5.1} 112v8`).join("")}`, "none", 2.5) + [260, 300, 340].map((v) => T(v, 96 + (v - 260) * 5.1, 148)).join("") },
  "random-sample": { h: 116, label: "25 students in two rows. None has been picked yet.", text: "Your 25 students. You need 4, and everyone should have the same chance of being picked.",
    art: list(25, (i) => person(24 + (i % 13) * 41 + (i > 12 ? 20 : 0), 6 + Math.floor(i / 13) * 58, 1.15)) },

  exactly: bulbs([2, 7, 11, 18], "One possible box of 20. The green bulbs are defective. How often would a box have exactly 4, like this one?"),
  "at-least": bulbs([2, 7, 11, 18], "One possible box of 20. The green bulbs are defective: 4 here. How often would a box have 4 or more?"),
  "at-most": bulbs([4, 13], "One possible box of 20. The green bulbs are defective: 2 here, so this box counts. How often would a box have 4 or fewer?"),
  between: bulbs([2, 9, 15], "One possible box of 20. The green bulbs are defective: 3 here, so this box counts. How often would a box have 2, 3 or 4?"),
  "normal-above": scores(120, 200, [120], "above 120"), "normal-below": scores(0, 85, [85], "below 85"), "normal-between": scores(85, 120, [85, 120], "between 85 and 120"),
  "normal-cutoff": { h: 92, label: "Ten people in order from the lowest score to the highest. The last one is green.", text: "Put the scores in order, lowest to highest. The top 10% is the last 1 out of every 10. What score do you need to get there?",
    art: list(10, (i) => { const k = 0.95 + i * 0.11; return person(26 + i * 53, 90 - k * 40, k, i === 9 ? C : WHITE); }) },
  "probability-table": { h: 74, label: "Ten households. One has no pets, three have 1, four have 2 and two have 3.", text: "Ten households that match the chances exactly. Each dot is a pet. How many pets does a household have, on average?",
    art: [0, 1, 1, 1, 2, 2, 2, 2, 3, 3].map((v, i) => path(`M${4 + i * 54} 30L${27 + i * 54} 5L${50 + i * 54} 30V70H${4 + i * 54}Z`) + list(v, (k) => circle(27 + i * 54 + (k - (v - 1) / 2) * 14, 50, 5.5, C))).join("") },
  simulation: { h: 56, label: "Ten basketball shots, each with a question mark.", text: "Ten shots, each with a 70% chance of going in. One game could have 7 makes, but it could also have 5 or 9.",
    art: list(10, (i) => circle(27 + i * 54, 28, 23, A, 2.4) + T("?", 27 + i * 54, 36)) },

  "one-prop-interval": { h: 146, label: "200 dots, one for each student in the sample. 124 are green because they bring lunch.", text: "Each dot is a student you asked. The green ones bring lunch from home. What does this tell you about the whole school?",
    art: crowd(200, 124, 0, 0, { rows: 8 }) },
  "one-prop-test": { h: 122, label: "150 dots, one for each customer. 57 are green because they use the app. A pink line marks 30%, which is 45 customers.", text: "Each dot is a customer. The green ones use the app. If exactly 30% did, the green would stop at the pink line.",
    art: crowd(150, 57, 2, 26) + `<path d="M163 4V118" stroke="${INK}" stroke-width="9"/><path d="M163 5.5V116.5" stroke="${B}" stroke-width="5"/>` },
  "two-prop-interval": twoGroups(["Juniors", 84, 120], ["Sophomores", 65, 130], "Each dot is a student. The colored ones have a job. How big is the gap between all juniors and all sophomores?"),
  "two-prop-test": twoGroups(["New treatment", 64, 100], ["Placebo", 45, 90], "Each dot is a person. The colored ones improved. Is the gap big enough to say the treatment helps, or could it be luck?"),
  "chi-square": { h: 172, label: "120 students as dots, sorted into juniors and seniors, and into home, cafeteria and off campus lunches.", text: "Each dot is a student. Do juniors and seniors split up in different ways, or is this just luck?",
    art: [["Home", 118, C, 28, 18], ["Cafeteria", 250, A, 22, 24], ["Off campus", 386, D, 10, 18]].map(([name, x, fill, j, s]) => T(name, x, 22, "start") + crowd(j, j, x, 38, { rows: 4, step: 14, r: 5.5, fill }) + crowd(s, s, x, 114, { rows: 4, step: 14, r: 5.5, fill })).join("") + T("Juniors", 0, 73, "start") + T("Seniors", 0, 149, "start") },

  "one-mean-interval": { h: 172, label: "A small group of 36 students with a mean of 6.8 hours, next to the whole school, whose mean is unknown.", text: "You only asked 36 students. What could the mean be for everyone?",
    art: crowd(36, 36, 48, 6, { rows: 6 }) + path("M190 60H256m-11-9 11 9-11 9", "none", 3) + list(198, (i) => circle(290 + Math.floor(i / 9) * 11.2, 14 + (i % 9) * 11.2, 3.6, WHITE, 1.1)) + T("36 students", 102, 142) + T("mean 6.8 h", 102, 168) + T("whole school", 407, 142) + T("mean ?", 407, 168) },
  "one-mean-test": { h: 186, label: "Two bottles. One is filled to 500 mL, as the label says. The other is a little lower, at 497.5 mL.", text: "The gap is drawn bigger than it really is. Is 2.5 mL low enough to say the bottles are underfilled, or could it be luck?",
    art: bottle(130, 64) + bottle(400, 82) + path("M60 64H480", "none", 2.5, 'stroke-dasharray="8 8"') + T("label: 500 mL", 130, 180) + T("your 40: 497.5 mL", 400, 180) },
  "two-mean-interval": { h: 122, label: "Two bars. City A is 28.4 minutes and City B is 24.9 minutes, with a question mark on the gap.", text: "The mean trip in each sample. How big is the gap for all workers in the two cities?",
    art: rect(1, 4, 28.4 * 18.8, 50, A) + T("City A: 28.4 minutes", 18, 37, "start") + rect(1, 66, 24.9 * 18.8, 50, D) + T("City B: 24.9 minutes", 18, 99, "start") + `<rect x="${1 + 24.9 * 18.8}" y="66" width="${3.5 * 18.8}" height="50" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="6 6"/>` + T("?", 1 + 26.65 * 18.8, 99) },
  "two-mean-test": { h: 226, label: "Two plants. The one with fertilizer is 21.5 cm tall and the one without is 19.8 cm.", text: "The mean plant in each group. Is the gap big enough to say the fertilizer works, or could it be luck?",
    art: plant(130, 21.5, A) + plant(400, 19.8, D) + T("fertilizer", 130, 194) + T("21.5 cm", 130, 221) + T("no fertilizer", 400, 194) + T("19.8 cm", 400, 221) },
  "matched-pairs": { h: 186, label: "Six lines, one for each student, from their score before the review to their score after it.", text: "Each line is one student. If the line goes up, that student did better. Do scores go up overall?",
    art: [[70, 75], [65, 68], [80, 79], [74, 81], [68, 72], [77, 80]].map(([a, b]) => { const Y = (v) => 142 - (v - 65) * 8; return path(`M130 ${Y(a)}L410 ${Y(b)}`) + circle(130, Y(a), 7, A, 2.2) + circle(410, Y(b), 7, C, 2.2); }).join("") + T("before", 130, 180) + T("after", 410, 180) },

  scatterplot: students([[1, 61], [3, 70], [7, 90]], "Three of the six students, with one block for each hour they studied. Do more blocks go with a higher score?", "Three students: 1 hour and a score of 61, 3 hours and 70, 7 hours and 90."),
  "regression-line": students([[1, 61], [3, 70], [7, 90], [4, "?"]], "Three of the six students, with one block for each hour. What score would you expect from someone who studied 4 hours?", "Three students with their hours and scores, and a fourth who studied 4 hours and whose score is unknown."),
  "residual-plot": { h: 170, label: "Two small examples. In one, the points follow a line. In the other, they follow a curve.", text: "Two examples, not your data. Which one is your data more like?",
    art: [[20, "follows a line", (k) => 112 - k * 13, [4, -5, 3, -3, 5, -4, 2, 0]], [300, "bends", (k) => 114 - (k * k) * 1.9, [0, 1, -2, 1, 0, 2, -1, 0]]].map(([x, name, f, off]) => path(`M${x} 6V126H${x + 222}`, "none", 2.5) + off.map((o, k) => circle(x + 20 + k * 27, f(k) + o, 7, C, 2.2)).join("") + T(name, x + 111, 160)).join("") },
};
