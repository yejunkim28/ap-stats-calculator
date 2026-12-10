import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import { safeGet, safeSet } from "../src/page/storage.js";

const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
afterEach(() => {
  if (original) Object.defineProperty(globalThis, "localStorage", original);
  else delete globalThis.localStorage;
});

function install(value) {
  Object.defineProperty(globalThis, "localStorage", { value, configurable: true, writable: true });
}

test("localStorage whose methods throw: safeGet returns fallback, safeSet doesn't throw", () => {
  install({
    getItem() { throw new Error("SecurityError"); },
    setItem() { throw new Error("QuotaExceededError"); },
  });
  assert.equal(safeGet("nspire-guide:tab", "guided"), "guided");
  assert.doesNotThrow(() => safeSet("nspire-guide:tab", "practice"));
});

test("reading localStorage itself throws: still safe", () => {
  Object.defineProperty(globalThis, "localStorage", {
    get() { throw new Error("SecurityError"); },
    configurable: true,
  });
  assert.equal(safeGet("k", "fallback"), "fallback");
  assert.doesNotThrow(() => safeSet("k", "v"));
});

test("working storage round-trips; missing key gives fallback", () => {
  const map = new Map();
  install({ getItem: (k) => (map.has(k) ? map.get(k) : null), setItem: (k, v) => map.set(k, String(v)) });
  assert.equal(safeGet("nspire-guide:tab", "guided"), "guided");
  safeSet("nspire-guide:tab", "turn");
  assert.equal(safeGet("nspire-guide:tab", "guided"), "turn");
});
