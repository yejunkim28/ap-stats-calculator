// Everything on the site: Units 1 and 2 and the basics (data.mjs), then Units 3 to 5 (inference.mjs).
import * as first from "./data.mjs";
import * as later from "./inference.mjs";

export const { CHECKED, PRACTICE_NAMES } = first;
export const GROUPS = [...first.GROUPS, ...later.GROUPS];
export const SCREENS = { ...first.SCREENS, ...later.SCREENS };
export const QUESTIONS = [...first.QUESTIONS, ...later.QUESTIONS];
