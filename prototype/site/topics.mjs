// Everything on the site: Units 1 and 2 and the basics (data.mjs), then Units 3 to 5 (inference.mjs).
import * as first from "./data.mjs";
import * as later from "./inference.mjs";

export const { CHECKED, PRACTICE_NAMES } = first;
export const GROUPS = [...first.GROUPS, ...later.GROUPS];
export const SCREENS = { ...first.SCREENS, ...later.SCREENS };
export const QUESTIONS = [...first.QUESTIONS, ...later.QUESTIONS];

// The units people can open online. The others show as "Coming soon". Add 3, 4 and 5 here once their steps are checked on a real calculator.
export const READY = [0, 1, 2];
export const ALL = [...new Set(QUESTIONS.map((q) => q.unit))];
