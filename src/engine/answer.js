// Practice answer checker. Pure: no DOM.
// Accepts any correct rounding of the expected value, to at least
// `minDecimals` decimal places (3 by default, for probabilities).

const NUMBER = /^[+-]?(\d+\.?\d*|\.\d+)$/;

function places(n) {
  return n === 1 ? "1 decimal place" : `${n} decimal places`;
}

export function checkAnswer(input, expected, { minDecimals = 3 } = {}) {
  let s = String(input ?? "").trim().replace(/,/g, ".").replace(/−/g, "-");
  if (s === "") return { ok: false, message: "Type your answer first." };

  let percent = false;
  if (s.endsWith("%")) {
    percent = true;
    s = s.slice(0, -1).trim();
  }
  if (!NUMBER.test(s)) return { ok: false, message: "Type a number, like 0.133." };

  const dot = s.indexOf(".");
  let decimals = dot === -1 ? 0 : s.length - dot - 1;
  let x = Number(s);
  if (percent) {
    x /= 100;
    decimals += 2;
  }

  if (decimals < minDecimals) {
    return { ok: false, message: `Round to at least ${places(minDecimals)}.` };
  }
  const tolerance = 0.5 * 10 ** -decimals + 1e-12;
  if (Math.abs(x - expected) <= tolerance) return { ok: true, message: "Correct." };
  return { ok: false, message: "Not quite. Check your bounds and try again." };
}
