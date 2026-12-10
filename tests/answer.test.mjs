import { test } from "node:test";
import assert from "node:assert/strict";
import { checkAnswer } from "../src/engine/answer.js";

const E = 0.13295332;
const ok = { ok: true, message: "Correct." };

for (const input of ["0.133", "0.1330", ".133", "0,133", " 0.133 ", "13.3%"]) {
  test(`accepts ${JSON.stringify(input)} for 0.13295`, () => {
    assert.deepEqual(checkAnswer(input, E), ok);
  });
}

test("too few decimals asks for 3", () => {
  assert.deepEqual(checkAnswer("0.13", E), { ok: false, message: "Round to at least 3 decimal places." });
});

test("wrong value: not quite", () => {
  assert.deepEqual(checkAnswer("0.134", E), { ok: false, message: "Not quite. Check your bounds and try again." });
});

test("empty input", () => {
  assert.deepEqual(checkAnswer("", E), { ok: false, message: "Type your answer first." });
  assert.deepEqual(checkAnswer("   ", E), { ok: false, message: "Type your answer first." });
});

test("not a number", () => {
  assert.deepEqual(checkAnswer("abc", E), { ok: false, message: "Type a number, like 0.133." });
  assert.deepEqual(checkAnswer("0.1.3", E), { ok: false, message: "Type a number, like 0.133." });
  assert.deepEqual(checkAnswer("%", E), { ok: false, message: "Type a number, like 0.133." });
});

test("0.0725555: 0.0726 and 0.073 both ok", () => {
  assert.deepEqual(checkAnswer("0.0726", 0.0725555), ok);
  assert.deepEqual(checkAnswer("0.073", 0.0725555), ok);
});

test("negative values, including a typed unicode minus", () => {
  assert.deepEqual(checkAnswer("-1.645", -1.6448536), ok);
  assert.deepEqual(checkAnswer("−1.645", -1.6448536), ok);
});

test("minDecimals option allows exact answers like 12.4 or 28", () => {
  assert.deepEqual(checkAnswer("12.4", 12.4, { minDecimals: 1 }), ok);
  assert.deepEqual(checkAnswer("28", 28, { minDecimals: 0 }), ok);
  assert.deepEqual(checkAnswer("12", 12.4, { minDecimals: 1 }), { ok: false, message: "Round to at least 1 decimal place." });
  assert.deepEqual(checkAnswer("12.43", 12.4, { minDecimals: 1 }).ok, false);
});
