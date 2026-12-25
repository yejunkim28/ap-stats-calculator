// Inference and regression, as the TI-Nspire works them out. Used for the answer checks and practice.
import { normCdf, invNorm } from "../../build/stats.js";

function lnGamma(x) {
  const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
  let y = x, sum = 1.000000000190015;
  for (const k of c) sum += k / ++y;
  return -(x + 5.5 - (x + 0.5) * Math.log(x + 5.5)) + Math.log((2.5066282746310005 * sum) / x);
}
// Regularized incomplete beta function, by continued fraction.
function beta(x, a, b) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  if (x > (a + 1) / (a + b + 2)) return 1 - beta(1 - x, b, a);
  let c = 1, d = 1 / (1 - ((a + b) * x) / (a + 1)), h = d;
  for (let m = 1; m < 500; m++) {
    let k = (m * (b - m) * x) / ((a + 2 * m - 1) * (a + 2 * m));
    d = 1 / (1 + k * d); c = 1 + k / c; h *= d * c;
    k = (-(a + m) * (a + b + m) * x) / ((a + 2 * m) * (a + 2 * m + 1));
    d = 1 / (1 + k * d); c = 1 + k / c; h *= d * c;
    if (Math.abs(d * c - 1) < 1e-14) break;
  }
  return (h * Math.exp(lnGamma(a + b) - lnGamma(a) - lnGamma(b) + a * Math.log(x) + b * Math.log(1 - x))) / a;
}
export const tCdf = (t, df) => { const tail = beta(df / (df + t * t), df / 2, 0.5) / 2; return t > 0 ? 1 - tail : tail; };
export function invT(area, df) {
  let lo = -200, hi = 200;
  for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (tCdf(mid, df) < area) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}
// Area to the right of x under a chi-square curve.
export function chiTail(x, df) {
  const a = df / 2, h = x / 2;
  let term = 1 / a, sum = term;
  for (let n = 1; n < 2000; n++) { term *= h / (a + n); sum += term; if (term < sum * 1e-16) break; }
  return 1 - sum * Math.exp(-h + a * Math.log(h) - lnGamma(a));
}

const interval = (mid, margin, more) => ({ mid, margin, lower: mid - margin, upper: mid + margin, ...more });
const tails = (stat, cdf) => ({ stat, left: cdf(stat), right: cdf(-stat), two: 2 * cdf(-Math.abs(stat)) });
const zStar = (c) => invNorm((1 + c) / 2);
const z = (stat) => tails(stat, (x) => normCdf(-1e99, x));
const t = (stat, df) => ({ ...tails(stat, (x) => tCdf(x, df)), df });

export const propInterval = (x, n, c) => interval(x / n, zStar(c) * Math.sqrt((x / n) * (1 - x / n) / n));
export const propTest = (p0, x, n) => z((x / n - p0) / Math.sqrt((p0 * (1 - p0)) / n));
export function twoPropInterval(x1, n1, x2, n2, c) {
  const p = x1 / n1, q = x2 / n2;
  return interval(p - q, zStar(c) * Math.sqrt((p * (1 - p)) / n1 + (q * (1 - q)) / n2));
}
export function twoPropTest(x1, n1, x2, n2) {
  const p = (x1 + x2) / (n1 + n2);
  return z((x1 / n1 - x2 / n2) / Math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2)));
}
export const meanInterval = (m, s, n, c) => interval(m, (invT((1 + c) / 2, n - 1) * s) / Math.sqrt(n));
export const meanTest = (mu, m, s, n) => t((m - mu) / (s / Math.sqrt(n)), n - 1);
function welch(s1, n1, s2, n2, pooled) {
  if (pooled) return { se: Math.sqrt((((n1 - 1) * s1 ** 2 + (n2 - 1) * s2 ** 2) / (n1 + n2 - 2)) * (1 / n1 + 1 / n2)), df: n1 + n2 - 2 };
  const a = s1 ** 2 / n1, b = s2 ** 2 / n2;
  return { se: Math.sqrt(a + b), df: (a + b) ** 2 / (a ** 2 / (n1 - 1) + b ** 2 / (n2 - 1)) };
}
export function twoMeanInterval(m1, s1, n1, m2, s2, n2, c, pooled) {
  const { se, df } = welch(s1, n1, s2, n2, pooled);
  return interval(m1 - m2, invT((1 + c) / 2, df) * se, { df });
}
export function twoMeanTest(m1, s1, n1, m2, s2, n2, pooled) {
  const { se, df } = welch(s1, n1, s2, n2, pooled);
  return t((m1 - m2) / se, df);
}
export function chiSquare(rows) {
  const row = rows.map((r) => r.reduce((a, b) => a + b)), col = rows[0].map((_, j) => rows.reduce((a, r) => a + r[j], 0)), n = row.reduce((a, b) => a + b);
  const expected = rows.map((r, i) => r.map((_, j) => (row[i] * col[j]) / n));
  const stat = rows.reduce((s, r, i) => s + r.reduce((q, o, j) => q + (o - expected[i][j]) ** 2 / expected[i][j], 0), 0);
  const df = (rows.length - 1) * (rows[0].length - 1);
  return { stat, df, p: chiTail(stat, df), expected };
}
export function summary(list) {
  const n = list.length, mean = list.reduce((a, b) => a + b) / n;
  return { n, mean, sd: Math.sqrt(list.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1)) };
}
export function regression(x, y) {
  const X = summary(x), Y = summary(y);
  const r = x.reduce((s, v, i) => s + ((v - X.mean) / X.sd) * ((y[i] - Y.mean) / Y.sd), 0) / (X.n - 1);
  const b = (r * Y.sd) / X.sd, a = Y.mean - b * X.mean;
  return { a, b, r, r2: r * r, at: (v) => a + b * v };
}
