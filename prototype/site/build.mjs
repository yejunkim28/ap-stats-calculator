// Builds the prototype. Run: node prototype/site/build.mjs
//   dist/            one folder per page, like the real site
//   dist/preview.html  every page in one file, for trying it out
// With a folder (npm run build uses dist/draft), it writes the pages there for the web, without the preview.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { KEYS, KEY_IDS } from "../../src/keypad/layout.js";
import { computePractice, minDecimalsFor } from "../../build/validate.js";
import { CHECKED, GROUPS, PRACTICE_NAMES, QUESTIONS, SCREENS } from "./data.mjs";

const dir = path.dirname(fileURLToPath(import.meta.url));
const read = (f) => fs.readFileSync(path.join(dir, f), "utf8");
const topic = (slug) => JSON.parse(fs.readFileSync(path.join(dir, "../../content/pages", `${slug}.json`), "utf8"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const json = (v) => JSON.stringify(v).replace(/</g, "\\u003c");

for (const q of QUESTIONS) for (const s of q.steps) {
  for (const k of [...s.keys, ...(s.yours ?? [])]) if (!KEY_IDS.has(k)) throw new Error(`${q.slug}: unknown key "${k}"`);
  if (s.screen && !SCREENS[s.screen]) throw new Error(`${q.slug}: unknown screen "${s.screen}"`);
}

// ---- Pictures on the page ----
const digit = (id) => /^\d$/.test(id) || id === "dot" || id === "neg";
const keys = (area) => KEYS.filter((k) => k.area === area).map((k) => `<span class="key${digit(k.id) ? " dig" : ""}" data-key="${k.id}" style="grid-row:${k.row + 1};grid-column:${k.col + 1}/span ${k.span ?? 1}">${k.label}</span>`).join("");
const CALC = `<div class="calc"><div class="screen" id="screen"></div><p class="note" id="note"></p><div aria-hidden="true"><div class="top">${keys("top")}<div class="pad">${keys("pad")}</div></div><div class="main">${keys("main")}</div><div class="let">${keys("letters")}</div></div></div>`;

function strip({ lo, hi, min, max }) {
  const n = max - min + 1, inside = lo === hi ? `Only ${lo} is` : `${lo} to ${hi} are`;
  return `<ol class="strip" style="--n:${n};--m:${n === 10 || n === 25 ? 5 : 7}" aria-label="Numbers from ${min} to ${max}. ${inside} included.">${Array.from({ length: n }, (_, i) => i + min).map((v) => `<li${v >= lo && v <= hi ? ' class="in"' : ""}>${v}</li>`).join("")}</ol>`;
}
function bell({ lo = 50, hi = 150, marks, question }) {
  const X = (v) => 20 + ((v - 50) / 100) * 520, Y = (v) => 150 - 130 * Math.exp(-(((v - 100) / 15) ** 2) / 2);
  const curve = (a, b) => Array.from({ length: 61 }, (_, i) => a + ((b - a) * i) / 60).map((v) => `${X(v).toFixed(1)},${Y(v).toFixed(1)}`).join(" ");
  const label = (v, t) => `<line x1="${X(v)}" y1="150" x2="${X(v)}" y2="157" stroke="#1B2333" stroke-width="2"/><text x="${X(v)}" y="177">${t}</text>`;
  const range = question ? "The lower 90% is shaded" : lo === 50 ? `Everything below ${hi} is shaded` : hi === 150 ? `Everything above ${lo} is shaded` : `The area from ${lo} to ${hi} is shaded`;
  return `<svg class="bell" viewBox="0 0 560 184" role="img" aria-label="A normal curve centered at 100. ${range}."><polygon points="${X(lo)},150 ${curve(lo, hi)} ${X(hi)},150" fill="#1747B5"/><polyline points="${curve(50, 150)}" fill="none" stroke="#1B2333" stroke-width="3"/><line x1="10" y1="150" x2="550" y2="150" stroke="#1B2333" stroke-width="2"/>${marks.map((v) => label(v, v)).join("")}${question ? label(hi, "?") : ""}</svg>`;
}
const box = () => `<svg class="bell" viewBox="0 0 560 150" role="img" aria-label="A boxplot with Q1 and Q3 at the ends of the box, a fence on each side, and an outlier past the upper fence."><g stroke="#1B2333" stroke-width="3" fill="none"><path d="M110 62H190M330 62H400M110 48V76M400 48V76"/><rect x="190" y="32" width="140" height="60" fill="#E3ECFC"/><path d="M250 32V92"/></g><path d="M50 18V106M470 18V106" stroke="#1747B5" stroke-width="3" stroke-dasharray="7 6"/><circle cx="520" cy="62" r="7" fill="#1747B5"/><text x="190" y="116">Q1</text><text x="330" y="116">Q3</text><text x="50" y="130">fence</text><text x="470" y="130">fence</text><text x="520" y="42">outlier</text></svg>`;
const dist = ({ x, p }) => `<table class="dist"><tr><th>Pets</th>${x.map((v) => `<td>${v}</td>`).join("")}</tr><tr><th>Chance</th>${p.map((v) => `<td>${v}</td>`).join("")}</tr></table>`;
const FORMULA = `<div class="formula"><h3>What the calculator is doing</h3><p class="f"><sub>20</sub>C<sub>4</sub> × (0.10)<sup>4</sup> × (0.90)<sup>16</sup></p><ul><li><sub>20</sub>C<sub>4</sub> is the number of ways to choose which 4 bulbs are defective.</li><li>(0.10)<sup>4</sup> is the chance that those 4 are defective.</li><li>(0.90)<sup>16</sup> is the chance that the other 16 are fine.</li></ul></div>`;
const table = (rows, first) => `<table class="words${first ? " first" : ""}">${rows.map(([a, b]) => `<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join("")}</table>`;

// ---- Pages. link(id) turns a page id into an address, so both outputs share the markup. ----
function pages(link) {
  const out = [];
  const add = (id, title, body, data = {}) => out.push({ id, title, body, data });

  add("", "TI-Nspire Guide for AP Statistics", `<div class="wide"><h1>What do you need to do?</h1><p>Find the example closest to your problem. The numbers don’t have to match.</p>${GROUPS.map((g, i) => `<section class="g2"><div><h2>${g.name}</h2><p>${g.hint}</p></div><ul>${QUESTIONS.filter((q) => q.group === i).map((q) => `<li><a href="${link(q.slug)}">${esc(q.name)}</a><p>${rich(q.example)}</p></li>`).join("")}</ul></section>`).join("")}</div>`);

  const units = [[1, "Unit 1", "Exploring and collecting data"], [2, "Unit 2", "Probability, random variables and normal distributions"], [0, "Any unit", "Using the calculator"]];
  add("units", "All topics by unit", `<div class="wide"><h1>All topics by unit</h1><p>Every page has its own link, so you can share just the one you need.</p>${units.map(([n, name, about]) => `<section class="g2 units"><div><h2>${name}</h2><p>${about}</p></div><ul>${QUESTIONS.filter((q) => q.unit === n).map((q) => `<li><a href="${link(q.slug)}">${esc(q.name)}</a><a href="${link(`${q.slug}/practice`)}">Practice</a></li>`).join("")}</ul></section>`).join("")}</div>`);

  for (const q of QUESTIONS) {
    const { idea, check, write, result } = q;
    const right = `<div class="right"><section class="idea"><h2>${esc(idea.title)}</h2>${idea.strip ? strip(idea.strip) : ""}${idea.bell ? bell(idea.bell) : ""}${idea.box ? box() : ""}${idea.dist ? dist(idea.dist) : ""}<p>${esc(idea.text)}</p>${idea.table ? table(idea.table, idea.strip || idea.bell) : ""}${idea.after ? `<p class="gap">${esc(idea.after)}</p>` : ""}${idea.formula ? FORMULA : ""}</section><section class="steps"><h2>All the steps</h2><ol id="list"></ol></section></div>`;
    const left = check
      ? `<form id="check"><h2><label for="a">${esc(check.label ?? "What does your calculator show?")}</label></h2><div class="ans"><input id="a" inputmode="text" autocomplete="off"><button>Check</button></div><div class="res" role="status"></div></form>`
      : `<section><h2>${esc(result.title)}</h2>${result.text.map((t) => `<p class="gap">${esc(t)}</p>`).join("")}</section>`;
    const more = `<p class="more"><a href="${link(`${q.slug}/practice`)}">Practice problems like this</a></p>`;
    const exam = write
      ? `<section><h2>Write it like this, with your numbers</h2>${write.let ? `<p>${esc(write.let)}</p>` : ""}<p class="line${write.stack ? " stack" : ""}">${write.line.map((s) => `<span>${esc(s)}</span>`).join(" ")}</p><p>${esc(write.note)}</p>${more}</section>`
      : `<section><h2>Try it again on your own</h2><p>Do the same steps with new numbers, without looking.</p>${more}</section>`;
    add(q.slug, q.name, `<section class="q"><h1>${esc(q.name)}</h1><p class="eg">${esc(q.example.replace(/\*\*/g, ""))}</p>${q.intro.map((t) => `<p>${esc(t)}</p>`).join("")}</section>
<div class="steps-area"><section class="left"><p class="own">Press these on your own calculator. The picture shows you where each key is.</p><div id="walk"><div class="say"><div aria-live="polite"><p class="count" id="count"></p><p id="do"></p><p id="why"></p><p id="keys"></p></div><p id="help"><a href="${link("enter-data")}">Show me how to enter data</a></p></div><div class="nav"><button class="g" id="back">Back</button><button id="next">Next</button></div><details id="stuck"><summary>Screen looks different?</summary><p id="tip"></p></details>${CALC}</div></section>${right}</div>
<div class="after">${left}${exam}</div>`, {
      steps: q.steps,
      check: check && { ...check, minDecimals: minDecimalsFor(check.answer) },
      done: write ? "Now write the whole line, with the labels." : "You’re ready for the practice problems.",
    });

    const practice = topic(q.topic).practice;
    const title = PRACTICE_NAMES[q.topic] ?? `Practice: ${q.name[0].toLowerCase()}${q.name.slice(1)}`;
    add(`${q.slug}/practice`, title, `<div class="wide"><h1>${esc(title)}</h1><p>Use your own calculator, then check each answer. <a href="${link(q.slug)}">Stuck? Go back to the steps</a></p>${practice.map((p, i) => `<form class="p"><h2><label for="p${i}">${esc(p.q)}</label></h2><div><div class="ans"><input id="p${i}" inputmode="text" autocomplete="off"><button>Check</button></div><div class="res" role="status"></div></div>${p.examLine ? `<details class="show" hidden><summary>Show the answer and how to write it</summary><p class="good">${esc(p.examLine)}</p>${p.badLine ? `<p class="gap"><b>Loses credit:</b> ${esc(p.badLine)}${p.badWhy ? ` (${esc(p.badWhy)})` : " (numbers not labeled)"}</p>` : ""}</details>` : ""}</form>`).join("")}</div>`, {
      practice: practice.map((p) => {
        const value = computePractice(p);
        return { answer: value, minDecimals: minDecimalsFor(value), probability: /Pdf$|Cdf$/.test(p.calc.fn), fallback: p.examLine ? "Check your numbers and try again, or open the answer below." : "Check what you typed and try again." };
      }),
    });
  }
  return out;
}

// ---- Output ----
export function build(target = path.join(dir, "dist"), web = false) {
  const images = {};
  for (const name of Object.keys(SCREENS)) {
    const file = path.join(dir, "screens", `${name}.png`);
    if (fs.existsSync(file)) images[name] = `data:image/png;base64,${fs.readFileSync(file).toString("base64")}`;
  }
  const missing = Object.keys(SCREENS).length - Object.keys(images).length;
  const css = [400, 500, 700].map((w) => `@font-face{font-family:archivo;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(dir, "fonts", `archivo-latin-${w}-normal.woff2`)).toString("base64")})}`).join("") + read("style.css");
  const js = `${read("check.js").replace(/^export /gm, "")}\nconst SCREENS = ${json(SCREENS)}, IMAGES = ${json(images)};\n${read("page.js")}`;
  const draft = CHECKED && !missing ? "" : `<p class="draft">Draft: ${[!CHECKED && "the calculator steps haven’t been checked on a real calculator", missing && "screenshots are missing"].filter(Boolean).join(", and ")}.</p>`;
  const shell = (title, link, style, main, script) => `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)}</title>${style}</head><body>${draft}<header><a href="${link("")}">TI-Nspire Guide</a><a href="${link("")}">All topics</a><a href="${link("units")}">By unit</a></header><main id="page">${main}</main><footer>Not affiliated with Texas Instruments or College Board.</footer>${script}</body></html>\n`;

  fs.rmSync(target, { recursive: true, force: true });
  fs.mkdirSync(target, { recursive: true });
  fs.writeFileSync(path.join(target, "site.css"), css);
  fs.writeFileSync(path.join(target, "site.js"), js);
  const ids = pages(() => "").map((p) => p.id);
  ids.forEach((id, i) => {
    const up = "../".repeat(id ? id.split("/").length : 0);
    const link = (to) => `${up}${to ? `${to}/` : ""}${web ? "" : "index.html"}` || "./";
    const p = pages(link)[i];
    const file = path.join(target, id, "index.html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, shell(p.title, link, `<link rel="stylesheet" href="${up}site.css">`, p.body, `<script src="${up}site.js"></script><script>start(document.getElementById("page"), ${json(p.data)})</script>`));
  });

  const hash = (id) => `#/${id}`;
  const all = Object.fromEntries(pages(hash).map((p) => [p.id, p]));
  if (!web) fs.writeFileSync(path.join(target, "preview.html"), shell("TI-Nspire Guide", hash, `<style>${css}</style>`, "", `<script>${js}
const PAGES = ${json(all)};
function show(hash) {
  const p = PAGES[hash.replace(/^#\\/?/, "")] ?? PAGES[""], root = document.getElementById("page");
  root.innerHTML = p.body; document.title = p.title; start(root, p.data); scrollTo(0, 0);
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
  const r = process.argv[2] ? build(path.resolve(process.argv[2]), true) : build();
  console.log(`Built ${r.pages} pages. ${r.screens - r.missing} of ${r.screens} screenshots in.`);
}
