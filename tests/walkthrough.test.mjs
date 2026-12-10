import { test } from "node:test";
import assert from "node:assert/strict";
import { createWalkthrough } from "../src/engine/walkthrough.js";

const steps = [
  { key: "menu", say: "Press menu.", goal: "Open the menu." },
  { key: "6", say: "Press 6 for Statistics.", goal: "Choose Statistics." },
  { key: "enter", say: "Press enter.", goal: "Run the command." },
];

test("guided: right key advances", () => {
  const w = createWalkthrough(steps, "guided");
  w.press("menu");
  const v = w.view();
  assert.equal(v.index, 1);
  assert.equal(v.text, "Press 6 for Statistics.");
  assert.equal(v.message, "");
});

test("guided: wrong key keeps index and sets message", () => {
  const w = createWalkthrough(steps, "guided");
  w.press("enter");
  const v = w.view();
  assert.equal(v.index, 0);
  assert.equal(v.message, "Press the highlighted key, or use Next.");
  w.press("menu");
  assert.equal(w.view().message, "");
});

test("guided: next() advances, glowKey follows", () => {
  const w = createWalkthrough(steps, "guided");
  assert.equal(w.view().glowKey, "menu");
  w.next();
  assert.equal(w.view().index, 1);
  assert.equal(w.view().glowKey, "6");
});

test("turn: glowKey is always null", () => {
  const w = createWalkthrough(steps, "turn");
  assert.equal(w.view().glowKey, null);
  assert.equal(w.view().text, "Open the menu.");
  w.press("menu");
  assert.equal(w.view().glowKey, null);
  assert.equal(w.view().message, "Correct.");
  assert.equal(w.view().index, 1);
});

test("turn: wrong key gives hint with say", () => {
  const w = createWalkthrough(steps, "turn");
  w.press("tab");
  assert.equal(w.view().index, 0);
  assert.equal(w.view().message, "Not that key. Hint: Press menu.");
});

test("done after last step: done true, glowKey null", () => {
  const w = createWalkthrough(steps, "guided");
  w.press("menu"); w.press("6"); w.press("enter");
  const v = w.view();
  assert.equal(v.done, true);
  assert.equal(v.index, 3);
  assert.equal(v.total, 3);
  assert.equal(v.glowKey, null);
  assert.equal(v.text, "");
});

test("press after done is a no-op", () => {
  const w = createWalkthrough(steps, "turn");
  w.press("menu"); w.press("6"); w.press("enter");
  const before = w.view();
  w.press("enter");
  w.press("tab");
  w.next();
  assert.deepEqual(w.view(), before);
});

test("back from done returns to last step (index = total-1, done false)", () => {
  const w = createWalkthrough(steps, "guided");
  w.next(); w.next(); w.next();
  w.back();
  const v = w.view();
  assert.equal(v.index, 2);
  assert.equal(v.done, false);
  assert.equal(v.glowKey, "enter");
});

test("back at 0 stays 0", () => {
  const w = createWalkthrough(steps, "guided");
  w.back();
  assert.equal(w.view().index, 0);
});

test("reset returns to index 0 and clears message", () => {
  const w = createWalkthrough(steps, "turn");
  w.press("menu");
  w.press("tab");
  w.reset();
  const v = w.view();
  assert.equal(v.index, 0);
  assert.equal(v.message, "");
  assert.equal(v.done, false);
});
