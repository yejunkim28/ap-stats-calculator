import { test } from "node:test";
import assert from "node:assert/strict";
import { KEYS, KEY_IDS } from "../src/keypad/layout.js";

test("every id unique", () => {
  const ids = KEYS.map((k) => k.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(KEY_IDS.size, ids.length);
});

test("KEY_IDS contains menu, enter, tab, dot, down, 0–9", () => {
  for (const id of ["menu", "enter", "tab", "dot", "down", ..."0123456789"]) {
    assert.ok(KEY_IDS.has(id), `missing ${id}`);
  }
});

test("KEY_IDS contains every id named in the plan", () => {
  const named = ("esc scratchpad tab on doc menu ctrl shift var del up down left right click " +
    "equals trig templates catalog caret square exp tenpow lparen rparen 0 1 2 3 4 5 6 7 8 9 " +
    "dot neg enter times divide plus minus ee question pi comma flag space return").split(" ");
  for (const c of "abcdefghijklmnopqrstuvwxyz") named.push(c);
  for (const id of named) assert.ok(KEY_IDS.has(id), `missing ${id}`);
  assert.equal(KEY_IDS.size, named.length);
});

test("no two keys share area+row+col", () => {
  const seen = new Set();
  for (const k of KEYS) {
    const span = k.span ?? 1;
    for (let c = k.col; c < k.col + span; c++) {
      const cell = `${k.area}:${k.row}:${c}`;
      assert.ok(!seen.has(cell), `${k.id} overlaps at ${cell}`);
      seen.add(cell);
    }
  }
});

test("every key has a label and a valid area", () => {
  for (const k of KEYS) {
    assert.ok(k.label, `${k.id} has no label`);
    assert.ok(["top", "pad", "main", "letters"].includes(k.area), `${k.id} bad area`);
  }
});

test("keys sit where they are on a real TI-Nspire CX II CAS", () => {
  const rows = (area) => {
    const out = [];
    for (const k of KEYS.filter((k) => k.area === area)) (out[k.row] ??= []).push(k);
    return out.map((r) => r.sort((a, b) => a.col - b.col).map((k) => k.id).join(" "));
  };
  assert.deepEqual(rows("top"), ["esc on", "scratchpad doc", "tab menu", "ctrl shift var del"]);
  assert.deepEqual(rows("main"), [
    "equals trig 7 8 9 templates catalog",
    "caret square 4 5 6 times divide",
    "exp tenpow 1 2 3 plus minus",
    "lparen rparen 0 dot neg enter",
  ]);
  assert.deepEqual(rows("letters"), [
    "ee a b c d e f g question",
    "pi h i j k l m n flag",
    "comma o p q r s t u return",
    "v w x y z space",
  ]);
});
