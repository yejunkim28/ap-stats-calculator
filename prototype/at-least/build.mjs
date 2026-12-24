// Makes at-least.html: one self-contained page. Run: node prototype/at-least/build.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { KEYS, KEY_IDS } from "../../src/keypad/layout.js";

const dir = path.dirname(fileURLToPath(import.meta.url));
const read = (f) => fs.readFileSync(path.join(dir, f), "utf8");
const b64 = (f) => fs.readFileSync(path.join(dir, f)).toString("base64");
const data = JSON.parse(read("steps.json"));

for (const s of data.steps) {
  for (const k of s.keys) if (!KEY_IDS.has(k)) throw new Error(`Unknown key "${k}" in step "${s.do}"`);
  for (const k of s.yours ?? []) if (!s.keys.includes(k)) throw new Error(`"${k}" is marked as the student's number but isn't a key in "${s.do}"`);
  if (s.screen && !data.screens[s.screen]) throw new Error(`Unknown screen "${s.screen}"`);
}
const images = {};
for (const name of Object.keys(data.screens)) if (fs.existsSync(path.join(dir, "screens", `${name}.png`))) images[name] = `data:image/png;base64,${b64(`screens/${name}.png`)}`;

const digit = (id) => /^\d$/.test(id) || id === "dot" || id === "neg";
const keys = (area) => KEYS.filter((k) => k.area === area).map((k) => `<span class="key${digit(k.id) ? " dig" : ""}" data-key="${k.id}" style="grid-row:${k.row + 1};grid-column:${k.col + 1}/span ${k.span ?? 1}">${k.label}</span>`).join("");
const json = (v) => JSON.stringify(v).replace(/</g, "\\u003c");
const live = "https://yejunkim28.github.io/ap-stats-calculator/";
const missing = Object.keys(data.screens).length - Object.keys(images).length;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Binomial: at least | TI-Nspire Guide</title>
<style>${[400, 500, 700].map((w) => `@font-face{font-family:archivo;font-weight:${w};src:url(data:font/woff2;base64,${b64(`fonts/archivo-latin-${w}-normal.woff2`)})}`).join("")}${read("style.css")}</style></head><body>
${data.checked && !missing ? "" : `<p class="draft">Draft: ${[!data.checked && "these keys haven’t been checked on a real calculator", missing && `${missing} screenshot${missing > 1 ? "s are" : " is"} missing`].filter(Boolean).join(", and ")}.</p>`}
<header>TI-Nspire Guide</header>
<section class="q"><h1>What’s the chance that at least 4 bulbs in a sample of 20 are defective?</h1><p>10% of the bulbs a factory makes are defective. Your problem will have different numbers, but the steps are the same.</p><p>Use this when there’s a fixed number of tries, each one is a yes or a no, the chance stays the same, and the tries don’t affect each other.</p></section>
<main><section class="left"><p class="own">Press these on your own calculator. The picture shows you where each key is.</p><div id="walk"><div class="say" aria-live="polite"><p class="count" id="count"></p><p id="do"></p><p id="why"></p><p id="keys"></p></div><div class="nav"><button class="g" id="back">Back</button><button id="next">Next</button></div><details id="stuck"><summary>Screen looks different?</summary><p id="tip"></p></details>
<div class="calc"><div class="screen" id="screen"></div><p class="note" id="note"></p><div aria-hidden="true"><div class="top">${keys("top")}<div class="pad">${keys("pad")}</div></div><div class="main">${keys("main")}</div><div class="let">${keys("letters")}</div></div></div></div></section>
<div class="right"><section class="idea"><h2>Use binomCdf from 4 to 20</h2><ol class="strip" aria-label="Counts from 0 to 20. 4 to 20 are included.">${Array.from({ length: 21 }, (_, i) => `<li${i >= 4 ? ' class="in"' : ""}>${i}</li>`).join("")}</ol><p>binomCdf adds the chances of 4, 5, 6 and so on, up to 20.</p>
<table class="words"><tr><th>at least 4</th><td>4 to 20</td></tr><tr><th>more than 4</th><td>5 to 20</td></tr><tr><th>at most 4</th><td>0 to 4</td></tr><tr><th>fewer than 4</th><td>0 to 3</td></tr></table></section>
<section class="steps"><h2>All the steps</h2><ol id="list"></ol></section></div></main>
<div class="after"><form id="check"><h2><label for="a">What does your calculator show?</label></h2><div class="ans"><input id="a" inputmode="decimal" autocomplete="off"><button>Check</button></div><div id="res" role="status"></div></form>
<section><h2>Write it like this, with your numbers</h2><p>Let X = the number of defective bulbs in the sample.</p><p class="line"><span>P(X ≥ 4) =</span> <span>binomCdf(n = 20,</span> <span>p = 0.10,</span> <span>lower = 4,</span> <span>upper = 20)</span> <span>≈ your answer</span></p><p>Keep the labels. Without them, you can lose credit.</p><p class="more"><a href="${live}binomcdf/">Practice problems like this</a></p></section></div>
<footer>Not affiliated with Texas Instruments or College Board.</footer>
<script>${read("check.js").replace(/^export /gm, "")}
const DATA = ${json(data)}, IMAGES = ${json(images)};
${read("page.js")}</script></body></html>`;
fs.writeFileSync(path.join(dir, "at-least.html"), html);
console.log(`Built at-least.html (${Object.keys(images).length} of ${Object.keys(data.screens).length} screenshots in)`);
