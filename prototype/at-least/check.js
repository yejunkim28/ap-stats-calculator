// Decides what to say about the number a student read off their calculator.
// P(X >= 4) for n = 20, p = 0.10 is 0.13295.
const RIGHT = 0.13295;
const near = (x, y, tol = 0.0006) => Math.abs(x - y) <= tol;

export function checkAnswer(text) {
  const s = String(text).trim().replace("−", "-");
  const percent = s.endsWith("%");
  const t = s.replace(/%$/, "").trim();
  if (!/^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/i.test(t)) return { ok: false, title: "Type a number first.", text: "Copy the decimal your calculator shows." };
  const x = percent ? Number(t) / 100 : Number(t);
  if (near(x, RIGHT)) return { ok: true, title: "That’s it.", text: "Now write the whole line, with the labels." };
  if (near(x, 0.13, 0.0011)) return { ok: false, title: "Right so far.", text: "Keep at least three decimal places." };
  if (near(x, 0.0432)) return { ok: false, title: "Not yet.", text: "That’s the chance of more than 4. “At least 4” includes 4, so the lower bound is 4, not 5." };
  if (near(x, 0.0898)) return { ok: false, title: "Not yet.", text: "That’s the chance of exactly 4. Choose Binomial Cdf, not Binomial Pdf." };
  if (near(x, 0.9568)) return { ok: false, title: "Not yet.", text: "That’s the chance of at most 4. The lower bound is 4 and the upper bound is 20." };
  if (near(x, 0.867)) return { ok: false, title: "Not yet.", text: "That’s the chance of 3 or fewer. The lower bound is 4 and the upper bound is 20." };
  if (x < 0 || x > 1) return { ok: false, title: "Not yet.", text: "A chance is always between 0 and 1. Check that you typed 0.10, not 10." };
  return { ok: false, title: "Not yet.", text: "Compare your four numbers with these: 20, 0.10, 4 and 20." };
}
