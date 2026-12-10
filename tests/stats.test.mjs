import { test } from "node:test";
import assert from "node:assert/strict";
import { binomPdf, binomCdf, normCdf, invNorm } from "../build/stats.js";

const near = (a, b, tol, label) => assert.ok(Math.abs(a - b) <= tol, `${label}: ${a} vs ${b}`);

test("binomCdf", () => {
  near(binomCdf(20, 0.1, 4, 20), 0.132953, 1e-6, "binomCdf(20,.1,4,20)");
  near(binomCdf(12, 0.8, 0, 7), 0.072555, 1e-6, "binomCdf(12,.8,0,7)");
  near(binomCdf(15, 0.3, 3, 6), 0.742030, 1e-6, "binomCdf(15,.3,3,6)");
});

test("binomPdf", () => {
  near(binomPdf(10, 0.5, 5), 0.246094, 1e-6, "binomPdf(10,.5,5)");
});

test("normCdf with -1e99 lower bound", () => {
  near(normCdf(-1e99, 1.96, 0, 1), 0.975002, 1e-6, "normCdf(-inf,1.96)");
  near(normCdf(-1.96, 1.96, 0, 1), 0.950004, 1e-6, "normCdf(-1.96,1.96)");
  near(normCdf(110, 1e99, 100, 15), 0.252493, 1e-6, "normCdf(110,inf,100,15)");
});

test("invNorm", () => {
  near(invNorm(0.975, 0, 1), 1.959964, 1e-6, "invNorm(.975)");
  near(invNorm(0.1, 100, 15), 80.776726, 1e-5, "invNorm(.1,100,15)");
});
