import test from "node:test";
import assert from "node:assert/strict";
import { checkAnswer } from "../prototype/at-least/check.js";

const sum = (lo, hi) => {
  let total = 0;
  for (let k = lo; k <= hi; k++) {
    let c = 1;
    for (let i = 1; i <= k; i++) c = (c * (20 - k + i)) / i;
    total += c * 0.1 ** k * 0.9 ** (20 - k);
  }
  return total;
};

test("accepts the right answer in the forms a student might type", () => {
  for (const a of [String(sum(4, 20)), "0.1330", "0.133", ".13295", "13.3%"]) assert.equal(checkAnswer(a).ok, true, a);
});

test("names the likely mistake", () => {
  const cases = [[sum(5, 20), /more than 4/], [sum(4, 4), /exactly 4/], [sum(0, 4), /at most 4/], [sum(0, 3), /3 or fewer/], ["0.13", /three decimal/], ["13.3", /between 0 and 1/], ["", /Copy the decimal/], ["0.5", /Compare/]];
  for (const [a, re] of cases) { const r = checkAnswer(String(a)); assert.equal(r.ok, false); assert.match(r.text, re); }
});

test("never gives the answer away in a hint", () => {
  for (const a of ["0.0432", "0.0898", "0.13", "0.5", "x", "7"]) { const r = checkAnswer(a); assert.doesNotMatch(r.title + r.text, /0\.13/); }
});

test("steps mark the student's own numbers first, and every key exists", async () => {
  const { KEY_IDS } = await import("../src/keypad/layout.js");
  const { readFileSync } = await import("node:fs");
  const { steps, screens } = JSON.parse(readFileSync(new URL("../prototype/at-least/steps.json", import.meta.url)));
  for (const s of steps) {
    for (const k of s.keys) assert.ok(KEY_IDS.has(k), k);
    assert.deepEqual(s.keys.slice(0, (s.yours ?? []).length), s.yours ?? []);
    if (s.screen) assert.ok(screens[s.screen], s.screen);
  }
  assert.deepEqual(steps.filter((s) => s.yours).map((s) => s.yours.join("")), ["20", "0dot10", "4", "20"]);
});
