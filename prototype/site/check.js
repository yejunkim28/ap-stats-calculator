// Decides what to say about a number a student typed. Never gives the answer away.
const rounded = (v, d) => [Math.round(v * 10 ** d) / 10 ** d, Math.trunc(v * 10 ** d) / 10 ** d];

// True if x, typed with d decimals, is v rounded or cut off at d decimals.
function matches(x, d, v) {
  return Math.abs(x - v) < 1e-6 * Math.max(1, Math.abs(v)) || rounded(v, Math.min(d, 9)).some((r) => Math.abs(x - r) < 1e-9);
}

export function checkNumber(text, { answer, minDecimals = 0, probability = false, exact, mistakes = [], fallback = "" }) {
  const typed = String(text ?? "").trim().replace(/[−–]/g, "-");
  const percent = probability && typed.endsWith("%");
  const t = typed.replace(/%$/, "").trim().replace(/^(-?)\s+/, "$1");
  if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(t)) return { ok: false, title: "Type a number first.", text: "Copy just the number, with no units." };
  const x = percent ? Number(t) / 100 : Number(t);
  const [base, power = "0"] = t.toLowerCase().split("e");
  const d = Math.max(0, (base.split(".")[1] ?? "").length - Number(power) + (percent ? 2 : 0));
  const not = (message) => ({ ok: false, title: "Not yet.", text: message });

  if (exact !== undefined && matches(x, d, answer) && d !== exact) return { ok: false, title: "Nearly there.", text: `Your screen should show exactly ${exact} decimal places. If it doesn’t, check that you chose Fix ${exact}, not Float ${exact}.` };
  if (matches(x, d, answer)) {
    if (d < minDecimals && Math.abs(x - answer) > 1e-9) return { ok: false, title: "Right so far.", text: minDecimals === 1 ? "Keep at least one decimal place." : `Keep at least ${["", "", "two", "three"][minDecimals]} decimal places.` };
    return { ok: true, title: "That’s it.", text: "" };
  }
  const hit = mistakes.find((m) => matches(x, d, m.value) && (d >= Math.min(2, minDecimals) || Math.abs(x - m.value) < 1e-6));
  if (hit) return not(hit.text);
  if (probability && (x < 0 || x > 1)) return not("A chance is always between 0 and 1. Check your numbers, and type any percent as a decimal.");
  return not(fallback);
}
