import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { checkNumber } from "../prototype/site/check.js";
import { GROUPS, QUESTIONS, READY, SCREENS } from "../prototype/site/topics.mjs";
import { PRACTICE } from "../prototype/site/practice.mjs";
import * as S from "../prototype/site/stats.mjs";
import { SCENES } from "../prototype/site/scenes.mjs";
import { minDecimalsFor } from "../build/validate.js";
import { build, formatHint, needsLetters } from "../prototype/site/build.mjs";

const withCheck = QUESTIONS.filter((q) => q.check).map((q) => [q.slug, { ...q.check, minDecimals: minDecimalsFor(q.check.answer) }]);
const get = (slug) => withCheck.find(([s]) => s === slug)[1];

test("every topic on the live site has a question, and every group is used", () => {
  const topics = fs.readdirSync(new URL("../content/pages/", import.meta.url)).map((f) => f.replace(".json", "")).sort();
  assert.deepEqual([...new Set(QUESTIONS.map((q) => q.topic).filter(Boolean))].sort(), topics);
  assert.deepEqual([...new Set(QUESTIONS.map((q) => q.group))].sort(), [...GROUPS.keys()]);
});

test("each right answer passes, rounded or in full", () => {
  for (const [slug, c] of withCheck) {
    const d = c.exact ?? Math.max(c.minDecimals, 4);
    assert.equal(checkNumber(c.answer.toFixed(d), c).ok, true, slug);
    if (c.exact === undefined) assert.equal(checkNumber(String(c.answer), c).ok, true, slug);
  }
});

test("each listed mistake gets its own hint", () => {
  for (const [slug, c] of withCheck) for (const m of c.mistakes) {
    const r = checkNumber(String(Number(m.value.toFixed(4))), c);
    assert.equal(r.ok, false, slug);
    assert.equal(r.text, m.text, `${slug} ${m.value}`);
  }
});

test("hints never contain the answer", () => {
  for (const [slug, c] of withCheck) for (const t of [c.fallback, ...c.mistakes.map((m) => m.text)]) {
    const numbers = (t.match(/\d+(\.\d+)?/g) ?? []).map(Number);
    assert.ok(!numbers.some((n) => Math.abs(n - c.answer) < 1e-3), `${slug}: ${t}`);
  }
});

test("probability answers: percents, short answers and bad input", () => {
  const c = get("at-least");
  assert.equal(checkNumber("13.3%", c).ok, true);
  assert.equal(checkNumber(".132953", c).ok, true);
  assert.match(checkNumber("0.13", c).text, /three decimal/);
  assert.match(checkNumber("13.3", c).text, /between 0 and 1/);
  assert.match(checkNumber("", c).text, /Copy just the number/);
  assert.match(checkNumber("0.5", c).text, /Compare/);
  assert.equal(checkNumber("6.6667", get("decimal-places")).ok, true);
  assert.match(checkNumber("6.667", get("decimal-places")).text, /not Float 4/); // what Float 4 shows
});

test("the example is never one of the practice problems", () => {
  for (const q of QUESTIONS.filter((x) => x.check)) {
    const practice = PRACTICE[q.slug] ?? JSON.parse(fs.readFileSync(new URL(`../content/pages/${q.topic}.json`, import.meta.url))).practice;
    for (const p of practice) assert.ok(Math.abs(p.answer - q.check.answer) > 1e-3, `${q.slug}: ${p.q}`);
  }
});

test("every page builds and every link goes somewhere", () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), "nspire-"));
  const r = build(out);
  assert.equal(r.pages, 1 + QUESTIONS.length * 2);
  const home = fs.readFileSync(path.join(out, "index.html"), "utf8");
  for (const id of ["unit-1", "unit-2", "unit-3", "unit-4", "unit-5", "basics"]) assert.ok(home.includes(`id="${id}"`), id);
  assert.equal(r.screens, Object.keys(SCREENS).length);
  assert.ok(home.includes('src="calculator.svg"') && fs.existsSync(path.join(out, "calculator.svg")));
  assert.ok(!fs.readFileSync(path.join(out, "preview.html"), "utf8").includes('src=\\"calculator.svg'));
  for (const f of fs.readdirSync(out, { recursive: true }).filter((x) => x.endsWith("index.html"))) {
    const html = fs.readFileSync(path.join(out, f), "utf8");
    assert.ok(!html.includes("undefined"), f);
    for (const [, href] of html.matchAll(/href="([^"]+)"/g)) assert.ok(fs.existsSync(path.join(out, path.dirname(f), href.split("#")[0])), `${f} -> ${href}`);
  }
  fs.rmSync(out, { recursive: true });
});

test("the web build has clean links that all work, no preview, and asks not to be indexed", () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), "nspire-"));
  build(out, true);
  assert.ok(!fs.existsSync(path.join(out, "preview.html")));
  for (const f of fs.readdirSync(out, { recursive: true }).filter((x) => x.endsWith("index.html"))) {
    const html = fs.readFileSync(path.join(out, f), "utf8");
    assert.match(html, /name="robots" content="noindex"/);
    for (const [, full] of html.matchAll(/href="([^"]*)"/g)) {
      const href = full.split("#")[0];
      assert.ok(href && !href.includes("index.html"), `${f} -> ${href}`);
      const to = path.join(out, path.dirname(f), href);
      assert.ok(fs.existsSync(href.endsWith("/") ? path.join(to, "index.html") : to), `${f} -> ${href}`);
    }
  }
  fs.rmSync(out, { recursive: true });
});

test("the online draft shows every topic, but only the units that are ready can be opened", () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), "nspire-"));
  build(out, true, READY);
  const ready = QUESTIONS.filter((q) => READY.includes(q.unit)).map((q) => q.slug), hidden = QUESTIONS.filter((q) => !READY.includes(q.unit));
  const home = fs.readFileSync(path.join(out, "index.html"), "utf8");
  assert.equal((home.match(/<a class="pick2"/g) ?? []).length, ready.length);
  assert.equal((home.match(/<div class="pick2"/g) ?? []).length, hidden.length);
  assert.equal((home.match(/Coming soon/g) ?? []).length, new Set(hidden.map((q) => q.unit)).size);
  assert.deepEqual(fs.readdirSync(out, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort(), ready.sort());
  for (const f of fs.readdirSync(out, { recursive: true }).filter((x) => x.endsWith("index.html"))) {
    const html = fs.readFileSync(path.join(out, f), "utf8");
    for (const q of hidden) assert.ok(!html.includes(`${q.slug}/`) && !html.includes(`#unit-${q.unit}`), `${f} leads to ${q.slug}`);
    for (const [, full] of html.matchAll(/href="([^"]*)"/g)) {
      const [href, part] = full.split("#"), to = path.join(out, path.dirname(f), href), file = href.endsWith("/") ? path.join(to, "index.html") : to;
      assert.ok(fs.existsSync(file), `${f} -> ${full}`);
      if (part) assert.ok(fs.readFileSync(file, "utf8").includes(`id="${part}"`), `${f} -> ${full}`);
    }
  }
  fs.rmSync(out, { recursive: true });
});

test("the numbers keep their highlighter colors from the problem to the exam line", () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), "nspire-"));
  build(out);
  const marks = (html) => new Set([...html.matchAll(/<mark class="(\w)">([^<]+)</g)].map((m) => m[1]));
  for (const q of QUESTIONS.filter((x) => x.group < 2)) {
    const html = fs.readFileSync(path.join(out, q.slug, "index.html"), "utf8");
    const problem = marks(html.split('class="problem"')[1].split("</p>")[0]);
    const line = marks(html.split('class="line')[1].split("</p>")[0]);
    assert.ok(problem.size >= 3, q.slug);
    assert.deepEqual([...line].sort(), [...problem].sort(), q.slug);
  }
  fs.rmSync(out, { recursive: true });
});

const near = (a, b, d = 1e-4) => assert.ok(Math.abs(a - b) < d, `${a} is not ${b}`);

test("inference math matches published table values", () => {
  near(S.invT(0.975, 5), 2.571, 1e-3); near(S.invT(0.95, 10), 1.812, 1e-3); near(S.invT(0.995, 40), 2.704, 1e-3);
  near(S.tCdf(-2.086, 20), 0.025); near(S.tCdf(0, 7), 0.5);
  near(S.chiTail(3.841, 1), 0.05); near(S.chiTail(5.991, 2), 0.05); near(S.chiTail(9.488, 4), 0.05); near(S.chiTail(23.209, 10), 0.01);
});

test("inference and regression match results worked by hand", () => {
  const p = S.propInterval(50, 100, 0.95); near(p.lower, 0.402); near(p.upper, 0.598);
  near(S.propTest(0.5, 60, 100).stat, 2); near(S.propTest(0.5, 60, 100).right, 0.02275);
  near(S.twoPropTest(60, 100, 40, 100).stat, 2.8284); near(S.meanTest(10, 12, 4, 16).stat, 2);
  const w = S.twoMeanTest(10, 2, 10, 8, 2, 10); near(w.stat, 2.23607); near(w.df, 18);
  near(S.twoMeanTest(10, 2, 10, 8, 2, 10, true).stat, w.stat);
  const c = S.chiSquare([[10, 20], [20, 10]]); near(c.stat, 6.66667); assert.equal(c.df, 1); near(c.p, 0.0098);
  const line = S.regression([1, 2, 3], [2, 4, 5]); near(line.b, 1.5); near(line.a, 0.66667); near(line.r, 0.98198);
});

test("every test shows both endings, each with the p-value it goes with", () => {
  for (const q of QUESTIONS.filter((x) => x.check?.label === "What is the p-value?")) {
    const text = q.write.line.join(" ");
    assert.equal(q.write.ends?.length, 2, q.slug); // both endings are there, each under the p-value it goes with
    assert.ok(!/reject|convincing/.test(text), q.slug);
    const [[small, yes], [big, no]] = q.write.ends;
    for (const t of [small, yes]) assert.ok(/less than 0\.05/.test(t) && !/greater than 0\.05/.test(t), q.slug);
    for (const t of [big, no]) assert.ok(/greater than 0\.05/.test(t) && !/less than 0\.05/.test(t), q.slug);
    assert.ok(/we reject H₀\. There is convincing evidence/.test(yes) && !/\bnot\b|fail/.test(yes), q.slug);
    assert.ok(/we fail to reject H₀\. There is not convincing evidence/.test(no), q.slug);
  }
});

test("new practice answers pass their own check", () => {
  for (const [slug, list] of Object.entries(PRACTICE)) for (const p of list) {
    assert.ok(QUESTIONS.some((q) => q.slug === slug), slug);
    assert.ok(checkNumber(p.answer.toFixed(4), { ...p, minDecimals: minDecimalsFor(p.answer) }).ok, `${slug}: ${p.q}`);
  }
});

test("every topic with a question has a picture of it, and the picture never shows the answer", () => {
  assert.deepEqual(Object.keys(SCENES).sort(), QUESTIONS.filter((q) => q.unit > 0).map((q) => q.slug).sort());
  for (const q of QUESTIONS.filter((x) => x.unit > 0)) {
    const { art, label, text, h } = SCENES[q.slug];
    assert.ok(h > 0 && label && text, q.slug);
    assert.ok(!/NaN|undefined/.test(art), q.slug);
    if (!q.check || q.check.answer === Math.round(q.check.answer)) continue;
    const shown = [...art.matchAll(/<text[^>]*>([^<]*)/g)].map((m) => m[1]).join(" ") + label + text;
    for (const digits of [1, 2, 3, 4]) assert.ok(!shown.includes(q.check.answer.toFixed(digits)), `${q.slug} shows its answer`);
  }
});

test("the steps show the real calculator drawing, with its own screen taken out", () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), "nspire-"));
  build(out, true);
  const js = fs.readFileSync(path.join(out, "site.js"), "utf8");
  const svg = JSON.parse(/CALC_SVG = ("(?:[^"\\]|\\.)*")/.exec(js)[1]);
  assert.ok(!svg.includes("calculator-screen") && !svg.includes("<title"));
  assert.equal((svg.match(/<g[ >]/g) ?? []).length, (svg.match(/<\/g>/g) ?? []).length);
  for (const q of QUESTIONS) for (const s of q.steps) for (const k of [...s.keys, ...(s.yours ?? [])]) assert.ok(svg.includes(`data-key="${k}"`), `${q.slug}: ${k}`);
  fs.rmSync(out, { recursive: true });
});

test("the letter keys show on a phone whenever a step uses them", () => {
  const shown = (slug) => QUESTIONS.find((q) => q.slug === slug).steps.filter(needsLetters).map((s) => s.do);
  assert.deepEqual(shown("mean-sd"), ["Name the list minutes."]);
  assert.deepEqual(shown("histogram"), ["Name the list sleep."]);
  assert.deepEqual(shown("boxplot"), ["Name the list apps."]);
  assert.deepEqual(shown("compare-groups"), ["Name the list lhand.", "Name the second list rhand."]);
  assert.deepEqual(shown("chi-square"), ["Store it as obs."]);
  assert.deepEqual(shown("probability-table"), ["Name the list pets.", "Name the second list prob."]);
  assert.deepEqual(shown("matched-pairs"), ["Name the list diff."]);
  for (const slug of ["scatterplot", "regression-line", "residual-plot"]) assert.deepEqual(shown(slug), ["Name the list hours.", "Name the second list score."], slug);
  assert.deepEqual(shown("exactly"), ["Choose Binomial Pdf."]);
  assert.deepEqual(shown("at-least"), ["Choose Binomial Cdf."]);
  assert.deepEqual(shown("normal-below").filter((t) => /Choose/.test(t)), []);
});

function built() {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), "nspire-"));
  build(out, true);
  const pages = Object.fromEntries(["", ...QUESTIONS.flatMap((q) => [q.slug, `${q.slug}/practice`])].map((id) => [id, fs.readFileSync(path.join(out, id, "index.html"), "utf8")]));
  fs.rmSync(out, { recursive: true });
  return pages;
}

test("every answer box in Units 1 and 2 and the basics says what to type and how", () => {
  const pages = built();
  for (const q of QUESTIONS.filter((x) => READY.includes(x.unit))) {
    if (q.check) assert.ok(q.check.label?.endsWith("?"), q.slug);
    for (const id of [q.slug, `${q.slug}/practice`]) {
      const inputs = [...pages[id].matchAll(/<input id="(\w+)"[^>]*>/g)];
      for (const [tag, name] of inputs) {
        assert.ok(tag.includes(`aria-describedby="${name}-hint"`), id);
        assert.match(pages[id], new RegExp(`id="${name}-hint">Type [^<]+\\.<`), id);
      }
    }
    assert.ok(!pages[q.slug].includes("Use your own numbers"), q.slug);
  }
});

test("the format hint asks for what the checker accepts", () => {
  assert.equal(formatHint({ answer: 0.08977, minDecimals: 3 }), "Type at least three decimal places.");
  assert.equal(formatHint({ answer: 119.223, minDecimals: 1 }), "Type at least one decimal place.");
  assert.equal(formatHint({ answer: 12.5, minDecimals: 1 }), "Type just the number, with no units.");
  assert.equal(formatHint({ answer: 42, minDecimals: 0 }), "Type just the number, with no units.");
  assert.equal(formatHint({ answer: 6.6667, exact: 4, minDecimals: 3 }), "Type every decimal place you see.");
});

test("boxplot and comparing groups don't give a conclusion to copy", () => {
  const pages = built();
  assert.match(pages.boxplot, /so 25 is an outlier/);
  assert.match(pages.boxplot, /so 25 is not an outlier/);
  assert.match(pages["compare-groups"], /\(greater than or less than\)/);
});

test("every inference test asks for a p-value", () => {
  assert.deepEqual(QUESTIONS.filter((q) => q.check?.label === "What is the p-value?").map((q) => q.slug), ["one-prop-test", "two-prop-test", "chi-square", "one-mean-test", "matched-pairs", "two-mean-test"]);
});

test("Unit 5 exam lines leave the conclusion to the student", () => {
  const line = (slug) => { const w = QUESTIONS.find((q) => q.slug === slug).write; return [...w.line, ...(w.ends ?? []).flat()].join(" "); };
  assert.match(line("scatterplot"), /\(positive or negative\), \(linear or nonlinear\)/);
  assert.match(line("regression-line"), /\(increases or decreases\)/);
  assert.match(line("residual-plot"), /so a linear model is appropriate.*so a linear model is not appropriate/);
});

test("no page has a draft warning or label", () => {
  for (const [id, html] of Object.entries(built())) assert.ok(!/\bDraft\b|not checked yet/.test(html), id);
});

test("the binomial links on the home page don't repeat themselves", () => {
  const text = built()[""].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  for (const t of ["Exactly 4 only 4 are", "At least 4 4 or more", "At most 4 4 or fewer", "Between 2 and 4 2, 3 or 4"]) assert.ok(text.includes(t), t);
  assert.ok(!/exactly exactly/i.test(text));
});
