// localStorage that never throws (private mode, blocked storage, quota).

export function safeGet(key, fallback) {
  try {
    const v = globalThis.localStorage.getItem(key);
    return v === null || v === undefined ? fallback : v;
  } catch {
    return fallback;
  }
}

export function safeSet(key, value) {
  try {
    globalThis.localStorage.setItem(key, value);
  } catch {
    // Storage unavailable: the page still works, it just won't remember.
  }
}
