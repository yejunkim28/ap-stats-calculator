import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validatePage } from "../build/validate.js";

const load = (name) => JSON.parse(readFileSync(new URL(`./fixtures/${name}`, import.meta.url)));
const valid = () => load("valid-page.json");
const draft = () => load("draft-page.json");

test("valid fixture → []", () => {
  assert.deepEqual(validatePage(valid(), { screenCount: 4 }), []);
});

test("draft fixture with no steps, no keyStrip, 0 screens → []", () => {
  assert.deepEqual(validatePage(draft(), { screenCount: 0 }), []);
});

test("draft fixture missing useItWhen → missing-field error", () => {
  const p = draft();
  delete p.useItWhen;
  assert.deepEqual(validatePage(p, { screenCount: 0 }), ["fixture-draft: missing field useItWhen"]);
});

test("missing useItWhen → missing-field error", () => {
  const p = valid();
  p.useItWhen = "";
  assert.deepEqual(validatePage(p, { screenCount: 4 }), ["fixture-binomcdf: missing field useItWhen"]);
});

test("key \"Enter\" → unknown-key error naming the step", () => {
  const p = valid();
  p.steps[2].key = "Enter";
  assert.deepEqual(validatePage(p, { screenCount: 4 }), ['fixture-binomcdf: step 3 has unknown key "Enter"']);
});

test("key with a trailing space → unknown-key error", () => {
  const p = valid();
  p.steps[0].key = "menu ";
  assert.deepEqual(validatePage(p, { screenCount: 4 }), ['fixture-binomcdf: step 1 has unknown key "menu "']);
});

test("screens equal to steps → count error", () => {
  assert.deepEqual(validatePage(valid(), { screenCount: 3 }), ["fixture-binomcdf: 3 screenshots but 3 steps (need 4)"]);
  assert.deepEqual(validatePage(valid(), { screenCount: 5 }), ["fixture-binomcdf: 5 screenshots but 3 steps (need 4)"]);
});

test("non-draft page with no steps or keyStrip → missing fields", () => {
  const p = valid();
  p.steps = [];
  p.keyStrip = "";
  assert.deepEqual(validatePage(p, { screenCount: 1 }), [
    "fixture-binomcdf: missing field keyStrip",
    "fixture-binomcdf: missing field steps",
  ]);
});

test("practice answer 0.2 for binomCdf(20,0.1,4,20) → mismatch error", () => {
  const p = valid();
  p.practice[0].calc = { fn: "binomCdf", args: [20, 0.1, 4, 20] };
  p.practice[0].answer = 0.2;
  p.practice[0].examLine = "binomCdf(n = 20, p = 0.10, lower = 4, upper = 20) ≈ 0.1330";
  p.practice[0].badLine = "binomCdf(20, 0.10, 4, 20) ≈ 0.1330";
  assert.deepEqual(validatePage(p, { screenCount: 4 }), [
    "fixture-binomcdf: practice 1 answer 0.2 doesn't match computed 0.13295",
  ]);
});

test("exam line number that doesn't match the computed value → error", () => {
  const p = valid();
  p.practice[1].examLine = "binomCdf(n = 15, p = 0.30, lower = 3, upper = 6) ≈ 0.7520";
  assert.deepEqual(validatePage(p, { screenCount: 4 }), [
    "fixture-binomcdf: practice 2 examLine number 0.7520 doesn't match computed 0.74203",
  ]);
});

test("unknown calc fn → error", () => {
  const p = valid();
  p.practice[0].calc.fn = "binomcdf";
  assert.deepEqual(validatePage(p, { screenCount: 4 }), ['fixture-binomcdf: practice 1 has unknown calc fn "binomcdf"']);
});

test("useItWhen with two sentences → error", () => {
  const p = valid();
  p.useItWhen = "X is binomial. You need a range of values.";
  assert.deepEqual(validatePage(p, { screenCount: 4 }), ["fixture-binomcdf: useItWhen is more than one sentence"]);
});

test("step line over 80 characters → error", () => {
  const p = valid();
  p.steps[1].goal = "x".repeat(81);
  assert.deepEqual(validatePage(p, { screenCount: 4 }), ["fixture-binomcdf: step 2 line too long"]);
});
