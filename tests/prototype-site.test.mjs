import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { checkNumber } from "../prototype/site/check.js";
import { GROUPS, QUESTIONS, SCREENS } from "../prototype/site/data.mjs";
import { minDecimalsFor } from "../build/validate.js";
import { build } from "../prototype/site/build.mjs";

const withCheck = QUESTIONS.filter((q) => q.check).map((q) => [q.slug, { ...q.check, minDecimals: minDecimalsFor(q.check.answer) }]);
const get = (slug) => withCheck.find(([s]) => s === slug)[1];

test("every topic on the live site has a question, and every group is used", () => {
  const topics = fs.readdirSync(new URL("../content/pages/", import.meta.url)).map((f) => f.replace(".json", "")).sort();
  assert.deepEqual([...new Set(QUESTIONS.map((q) => q.topic))].sort(), topics);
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
  assert.equal(checkNumber("0.67", get("decimal-places")).ok, false);
});

test("the example is never one of the practice problems", () => {
  for (const q of QUESTIONS.filter((x) => x.check)) {
    const { practice } = JSON.parse(fs.readFileSync(new URL(`../content/pages/${q.topic}.json`, import.meta.url)));
    for (const p of practice) assert.ok(Math.abs(p.answer - q.check.answer) > 1e-3, `${q.slug}: ${p.q}`);
  }
});

test("every page builds and every link goes somewhere", () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), "nspire-"));
  const r = build(out);
  assert.equal(r.pages, 1 + QUESTIONS.length * 2);
  const home = fs.readFileSync(path.join(out, "index.html"), "utf8");
  for (const id of ["unit-1", "unit-2", "basics"]) assert.ok(home.includes(`id="${id}"`), id);
  assert.equal(r.screens, Object.keys(SCREENS).length);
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
