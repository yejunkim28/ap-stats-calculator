// Distribution functions used by the build to check practice answers.
// Arguments follow the TI-Nspire commands; ±1e99 stands for ±infinity.

function choose(n, k) {
  if (k < 0 || k > n) return 0;
  k = Math.min(k, n - k);
  let c = 1;
  for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i;
  return c;
}

export function binomPdf(n, p, k) {
  if (!Number.isInteger(k) || k < 0 || k > n) return 0;
  return choose(n, k) * p ** k * (1 - p) ** (n - k);
}

export function binomCdf(n, p, lower, upper) {
  const lo = Math.max(0, Math.ceil(lower));
  const hi = Math.min(n, Math.floor(upper));
  let sum = 0;
  for (let k = lo; k <= hi; k++) sum += binomPdf(n, p, k);
  return sum;
}

// Standard normal CDF (Hart's double-precision approximation, as given by
// G. West, "Better approximations to cumulative normal functions", 2005).
// Absolute error is far below the 1e-7 the checks need.
function phi(x) {
  const a = Math.abs(x);
  let c;
  if (a > 37) {
    c = 0;
  } else {
    const e = Math.exp((-a * a) / 2);
    if (a < 7.07106781186547) {
      let b = 3.52624965998911e-2 * a + 0.700383064443688;
      b = b * a + 6.37396220353165;
      b = b * a + 33.912866078383;
      b = b * a + 112.079291497871;
      b = b * a + 221.213596169931;
      b = b * a + 220.206867912376;
      c = e * b;
      b = 8.83883476483184e-2 * a + 1.75566716318264;
      b = b * a + 16.064177579207;
      b = b * a + 86.7807322029461;
      b = b * a + 296.564248779674;
      b = b * a + 637.333633378831;
      b = b * a + 793.826512519948;
      b = b * a + 440.413735824752;
      c /= b;
    } else {
      let b = a + 0.65;
      b = a + 4 / b;
      b = a + 3 / b;
      b = a + 2 / b;
      b = a + 1 / b;
      c = e / b / 2.506628274631;
    }
  }
  return x > 0 ? 1 - c : c;
}

export function normCdf(lower, upper, mu = 0, sigma = 1) {
  return phi((upper - mu) / sigma) - phi((lower - mu) / sigma);
}

// Value with the given area to its left.
export function invNorm(area, mu = 0, sigma = 1) {
  let lo = -40;
  let hi = 40;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (phi(mid) < area) lo = mid;
    else hi = mid;
  }
  return mu + sigma * ((lo + hi) / 2);
}
