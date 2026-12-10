import { test } from "node:test";
import assert from "node:assert/strict";
import { planIngest } from "../tools/ingest.mjs";

test("three files out of name order sort by time", () => {
  const plan = planIngest([
    { name: "c.png", mtimeMs: 100 },
    { name: "a.png", mtimeMs: 300 },
    { name: "b.png", mtimeMs: 200 },
  ]);
  assert.deepEqual(plan, [
    { from: "c.png", to: "00.png" },
    { from: "b.png", to: "01.png" },
    { from: "a.png", to: "02.png" },
  ]);
});

test("equal times sort by name, numerically aware", () => {
  const plan = planIngest([
    { name: "Screen 10.png", mtimeMs: 5 },
    { name: "Screen 2.png", mtimeMs: 5 },
    { name: "Screen 1.png", mtimeMs: 5 },
  ]);
  assert.deepEqual(plan.map((p) => p.from), ["Screen 1.png", "Screen 2.png", "Screen 10.png"]);
});

test("non-image files and hidden files are ignored", () => {
  const plan = planIngest([
    { name: "notes.txt", mtimeMs: 1 },
    { name: ".DS_Store", mtimeMs: 2 },
    { name: "shot.JPG", mtimeMs: 3 },
    { name: "shot2.png", mtimeMs: 4 },
    { name: "._shot3.png", mtimeMs: 5 },
  ]);
  assert.deepEqual(plan, [
    { from: "shot.JPG", to: "00.png" },
    { from: "shot2.png", to: "01.png" },
  ]);
});
