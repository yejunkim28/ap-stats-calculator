// Validates one page's data. Returns a list of error messages; [] = valid.
import { KEY_IDS } from "../src/keypad/layout.js";
import { binomPdf, binomCdf, normCdf, invNorm } from "./stats.js";

const FNS = {
  binomPdf: (a) => binomPdf(...a),
  binomCdf: (a) => binomCdf(...a),
  normCdf: (a) => normCdf(...a),
  invNorm: (a) => invNorm(...a),
  value: (a) => a[0],
};

const STEP_FIELDS = new Set(["keyStrip", "steps"]);
const FIELDS = [
  "slug", "title", "searchTitle", "description", "unit", "useItWhen", "tasks",
  "keyStrip", "problem", "steps", "doneText", "practice", "traps",
];
const MAX_LINE = 80;

function isMissing(v) {
  return v === undefined || v === null || v === "" || (Array.isArray(v) && v.length === 0);
}

function decimalsOf(text) {
  const dot = text.indexOf(".");
  return dot === -1 ? 0 : text.length - dot - 1;
}

// Fewest decimals a student must type for this answer: 3 for probabilities
// (|x| < 1), otherwise enough for 4 significant figures, never more than 3
// and never more than the exact value has.
export function minDecimalsFor(expected) {
  const s = String(Number(Math.abs(expected).toFixed(10)));
  const dot = s.indexOf(".");
  const exact = dot === -1 ? 0 : s.length - dot - 1;
  const intDigits = Math.abs(expected) < 1 ? 0 : String(Math.trunc(Math.abs(expected))).length;
  const wanted = intDigits === 0 ? 3 : Math.max(0, 4 - intDigits);
  return Math.min(3, wanted, exact);
}

const fmt = (x) => String(Number(x.toFixed(5)));

// Value computed for a practice item, or undefined if its calc can't run.
export function computePractice(item) {
  const fn = FNS[item?.calc?.fn];
  if (!fn || !Array.isArray(item.calc.args)) return undefined;
  return fn(item.calc.args);
}

// Number after the last "≈" in an exam line, as written.
function approxNumber(line) {
  const all = [...String(line ?? "").matchAll(/≈\s*([−-]?\d*\.?\d+)/g)];
  return all.length ? all[all.length - 1][1] : null;
}

export function validatePage(page, { screenCount, taskGroups } = {}) {
  const slug = page?.slug || "(no slug)";
  const errors = [];
  const err = (m) => errors.push(`${slug}: ${m}`);
  // Drafts are hidden; practice-only pages are live without a walkthrough.
  const noSteps = page.draft === true || page.practiceOnly === true;

  for (const f of FIELDS) {
    if (noSteps && STEP_FIELDS.has(f)) continue;
    if (isMissing(page[f])) err(`missing field ${f}`);
  }
  if (page.problem && typeof page.problem === "object") {
    for (const f of ["line", "story"]) if (isMissing(page.problem[f])) err(`missing field problem.${f}`);
  }
  if (!isMissing(page.unit) && ![0, 1, 2].includes(page.unit)) err(`unit must be 0, 1 or 2`);
  if (Array.isArray(taskGroups) && Array.isArray(page.tasks)) {
    for (const t of page.tasks) {
      if (!taskGroups.includes(t)) err(`task "${t}" is not a Find-by-task group`);
    }
  }

  if (typeof page.useItWhen === "string" && /[.!?]\s+\S/.test(page.useItWhen.trim())) {
    err("useItWhen is more than one sentence");
  }

  const steps = Array.isArray(page.steps) ? page.steps : [];
  if (page.practiceOnly === true && steps.length > 0) err("has steps, so remove practiceOnly");
  if (!noSteps) {
    steps.forEach((s, i) => {
      if (!KEY_IDS.has(s.key)) err(`step ${i + 1} has unknown key "${s.key}"`);
    });
    if (steps.length > 0 && screenCount !== steps.length + 1) {
      err(`${screenCount} screenshots but ${steps.length} steps (need ${steps.length + 1})`);
    }
  }
  steps.forEach((s, i) => {
    if ((s.say ?? "").length > MAX_LINE || (s.goal ?? "").length > MAX_LINE) err(`step ${i + 1} line too long`);
  });

  (Array.isArray(page.practice) ? page.practice : []).forEach((item, i) => {
    const n = i + 1;
    if (isMissing(item.q)) err(`practice ${n} missing field q`);
    const hasExam = !isMissing(item.examLine);
    const hasBad = !isMissing(item.badLine);
    if (hasExam && !hasBad) err(`practice ${n} has examLine without badLine`);
    if (hasBad && !hasExam) err(`practice ${n} has badLine without examLine`);
    if (!FNS[item?.calc?.fn]) {
      err(`practice ${n} has unknown calc fn "${item?.calc?.fn}"`);
      return;
    }
    const c = computePractice(item);
    // `answer` must be a correct rounding of the computed value, at least as
    // fine as a student is asked to type (see minDecimalsFor).
    const d = typeof item.answer === "number" ? decimalsOf(String(item.answer)) : 0;
    if (typeof item.answer !== "number" || !Number.isFinite(c) || d < minDecimalsFor(c) ||
        Math.abs(item.answer - c) > 0.5 * 10 ** -d + 1e-12) {
      err(`practice ${n} answer ${item.answer} doesn't match computed ${fmt(c)}`);
    }
    for (const field of ["examLine", "badLine"]) {
      const text = approxNumber(item[field]);
      if (text === null) continue;
      const x = Number(text.replace("−", "-"));
      if (Math.abs(x - c) > 0.5 * 10 ** -decimalsOf(text) + 1e-12) {
        err(`practice ${n} ${field} number ${text} doesn't match computed ${fmt(c)}`);
      }
    }
  });

  return errors;
}
