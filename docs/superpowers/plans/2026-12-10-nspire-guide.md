# TI-Nspire Guide for AP Statistics — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A public static website on GitHub Pages that teaches each Units 1–2 AP Statistics TI-Nspire procedure with a drawn keypad, real calculator screenshots, and Guided / Your turn / Practice tabs.

**Architecture:** Each page is a JSON data file plus a folder of screenshots. A Node build script validates the data and renders one static HTML file per page (all tab content in the HTML, for search), plus a home page, a "Find by task" index and a sitemap. One small browser script per page drives tabs, the walkthrough and the practice checker, using two pure modules (walkthrough engine, answer checker) that are unit-tested in Node.

**Tech Stack:** Plain HTML, CSS, JavaScript (ES modules); Node 20+ for build and tests (`node --test`), no runtime framework, no npm dependencies; GitHub Pages via GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-10-nspire-guide-design.md` (approved Dec 10, 2026). It includes a written summary of the layout mockup.

## Global Constraints

- Calculator: TI-Nspire CX II CAS. Keypad drawn in code, plain shapes and labels, **no TI logo, wordmark or product photos**.
- Screens: computer screenshots captured by Yejun with TI-Nspire CX II Connect (Chrome, USB), one key press per capture, one folder per procedure under `captures/`, starting screen first. Shown at 2× with crisp pixels (`image-rendering: pixelated`).
- Every instruction line is one short sentence. No command syntax (e.g. `binomCdf(`) before the final screen or the exam lines.
- Page order: title → one-line "Use it when" → key strip → tabs **Guided / Your turn / Practice**. All three tabs' content present in the static HTML.
- Practice is worked on the student's own calculator; no screenshots for practice. Answer box accepts answers within rounding (0.133 or 0.1330 for 0.13295).
- Every practice number computed and checked by the build, not typed by hand.
- Unit name shown first; TPS 8e code as a small tag ("TPS 2F").
- Laptop first; must not break at phone width (columns stack).
- English only. No tracking, ads, accounts or logins.
- The repo is public: never commit course slides, textbook text or other copyrighted class material.
- Hosting: GitHub Pages. Sitemap generated; Google Search Console verification meta tag supported.
- Scope: the 14 pages listed in the spec (3 basics, 5 Unit 1, 6 Unit 2).

## Review Focus

1. **Odd answer-box input** (`13.3%`, `.133`, `0,133`, spaces, empty, `abc`): accepted when numerically right, otherwise a clear message, never a crash. → Task 2.
2. **Screenshot count doesn't match the steps** (a capture missed or doubled): the build fails naming the page and the counts. → Task 5.
3. **Typo in a key id** in page data (`"Enter"`, `"menu "`): the build fails naming the step. → Task 5.
4. **Presses after the walkthrough is done, and Back from done**: extra presses do nothing; Back returns to the last step. → Task 1.
5. **Browser storage unavailable** (private mode throws on `localStorage`): the page still works and opens on Guided. → Task 7.

## Order of Work

Screenshots are first needed at Task 9. Everything else can be done without a calculator, so work in this order:

1. **Part 1, no calculator:** Tasks 1–8, then 8b (page text for all 14 pages), 12 (home and Find by task), 10 (deploy). After this the site is live with the home and Find pages; task pages stay unpublished drafts until their screenshots are in.
2. **Part 2, calculator:** Task 9 (binomCdf: the first capture, and the check of image size and menu path), then Task 11 (the other 13 pages). Each page goes live as soon as its screenshots and steps are in.

Optional, any time before Task 7: a 2-minute test capture (connect, capture 2–3 screens into `captures/test/`) to confirm the connection works and see the real image size.

---

## File Structure

```
package.json                 scripts: test, build, serve
content/site.json            site name, baseUrl, units + page order, googleVerification
content/pages/<slug>.json    one per procedure (schema in Task 5)
static/screens/<slug>/NN.png screenshots, 00.png = starting screen
captures/<name>/             raw captures from Yejun (gitignored)
src/engine/walkthrough.js    pure step engine (Task 1)
src/engine/answer.js         pure answer checker (Task 2)
src/keypad/layout.js         key ids, labels, grid positions (Task 3)
src/keypad/keypad.js         renders keypad into a DOM node, glow, click (Task 3)
src/page/page.js             browser wiring for one page (Task 7)
src/page/storage.js          safe localStorage access (Task 7)
src/styles/site.css          all styles
build/stats.js               binomPdf, binomCdf, normCdf, invNorm for checking (Task 4)
build/validate.js            page-data validation (Task 5)
build/render.js              HTML rendering (Tasks 6, 12)
build/build.mjs              CLI: validate → render → dist/ (Task 6)
tools/ingest.mjs             capture folder → static/screens + step skeleton (Task 8)
.github/workflows/pages.yml  deploy (Task 10)
tests/*.test.mjs
```

---

### Task 1: Walkthrough engine

**Files:** Create `src/engine/walkthrough.js`, `tests/walkthrough.test.mjs`, `package.json` (`"type":"module"`, `"test":"node --test tests/"`), `.gitignore` (`dist/`, `node_modules/`, `captures/`, `.DS_Store`). Init git if the folder isn't a repo yet.

**Interfaces:**
- Produces: `createWalkthrough(steps, mode)` where `steps: Array<{key:string, say:string, goal:string}>`, `mode: "guided"|"turn"`. Returns an object with `press(keyId)`, `next()`, `back()`, `reset()`, `view()`. `view()` returns `{ index:number, total:number, done:boolean, glowKey:string|null, text:string, message:string }`. `glowKey` is the current step's key in guided mode, `null` in turn mode or when done. `text` is `say` (guided) or `goal` (turn); when done, `""`.
- Messages (exact): guided wrong key → `"Press the highlighted key, or use Next."`; turn right key → `"Correct."`; turn wrong key → `"Not that key. Hint: " + say`. Any successful move in guided clears the message.

- [ ] **Step 1: Write failing tests** — `guided: right key advances`, `guided: wrong key keeps index and sets message`, `guided: next() advances, glowKey follows`, `turn: glowKey is always null`, `turn: wrong key gives hint with say`, `done after last step: done true, glowKey null`, `press after done is a no-op`, `back from done returns to last step (index = total-1, done false)`, `back at 0 stays 0`, `reset returns to index 0 and clears message`. Use a 3-step fixture `[{key:"menu",say:"Press menu.",goal:"Open the menu."},{key:"6",…},{key:"enter",…}]`.
- [ ] **Step 2:** `npm test` → FAIL (module not found).
- [ ] **Step 3:** Implement `createWalkthrough` (closure over `index`, `message`).
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: walkthrough engine`.

### Task 2: Answer checker

**Files:** Create `src/engine/answer.js`, `tests/answer.test.mjs`.

**Interfaces:**
- Produces: `checkAnswer(input:string, expected:number) → { ok:boolean, message:string }`.
- Rules: trim; treat `,` as `.`; strip a trailing `%` and divide by 100; allow leading `.`. Not a number → `{ok:false, message:"Type a number, like 0.133."}`. Empty → `{ok:false, message:"Type your answer first."}`. Fewer than 3 decimal places (count decimals of the typed form; for `%` input count decimals + 2) → `{ok:false, message:"Round to at least 3 decimal places."}`. Otherwise ok when `|x − expected| ≤ 0.5·10^(−d)` with `d` = decimals counted → `{ok:true, message:"Correct."}`; else `{ok:false, message:"Not quite. Check your bounds and try again."}`.

- [ ] **Step 1: Write failing tests** with `expected = 0.13295332`: `"0.133"`→ok, `"0.1330"`→ok, `".133"`→ok, `"0,133"`→ok, `" 0.133 "`→ok, `"13.3%"`→ok, `"0.13"`→decimals message, `"0.134"`→not quite, `""`→empty message, `"abc"`→number message; and `expected = 0.0725555`: `"0.0726"`→ok, `"0.073"`→ok.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement `checkAnswer`.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: practice answer checker`.

### Task 3: Keypad

**Files:** Create `src/keypad/layout.js`, `src/keypad/keypad.js`, `tests/keypad-layout.test.mjs`, styles in `src/styles/site.css`.

**Interfaces:**
- Produces: `KEYS: Array<{id:string, label:string, area:"top"|"pad"|"main"|"letters", row:number, col:number, span?:number, ariaLabel?:string}>` and `KEY_IDS: Set<string>`.
- Key ids (exact, lower-case): `esc scratchpad tab on doc menu ctrl shift var del up down left right click equals trig templates catalog caret square exp tenpow lparen rparen 0 1 2 3 4 5 6 7 8 9 dot neg enter times divide plus minus ee a`…`z` `question pi comma flag space return`. Labels follow the CX II CAS key faces (e.g. `square` → "x²", `tenpow` → "10ˣ", `neg` → "(−)").
- Produces: `renderKeypad(container:HTMLElement, onPress:(id)=>void) → { setGlow(id:string|null): void }`. Each key is a `<button type="button" data-key="<id>" aria-label>`; glow = class `key--glow` (orange ring `#F59E0B`).

- [ ] **Step 1: Write failing tests** — `every id unique`, `KEY_IDS contains menu, enter, tab, dot, down, 0–9`, `no two keys share area+row+col`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement `layout.js` with positions matching the CX II CAS (top block, round touchpad, main grid, letter grid). Implement `keypad.js` and its CSS (no logo).
- [ ] **Step 4:** `npm test` → PASS. Open a scratch `keypad-demo.html` in a browser: all keys visible, clicking logs ids, `setGlow("menu")` rings menu. Ask Yejun to compare it with his calculator (or for a straight-on photo of it) and fix key positions; delete the demo file.
- [ ] **Step 5:** Commit `feat: drawn CX II CAS keypad`.

### Task 4: Stats helpers for checking practice answers

**Files:** Create `build/stats.js`, `tests/stats.test.mjs`.

**Interfaces:**
- Produces: `binomPdf(n,p,k)`, `binomCdf(n,p,lower,upper)`, `normCdf(lower,upper,mu,sigma)` (use ±1e99 for infinite bounds, as the calculator does), `invNorm(area,mu,sigma)` (left-tail area). All return numbers. `normCdf` via an erf approximation accurate to 1e-7; `invNorm` by bisection on `normCdf`.

- [ ] **Step 1: Write failing tests** — `binomCdf(20,0.1,4,20) ≈ 0.132953` (±1e-6), `binomCdf(12,0.8,0,7) ≈ 0.072555`, `binomCdf(15,0.3,3,6) ≈ 0.742030`, `binomPdf(10,0.5,5) ≈ 0.246094`, `normCdf(-1e99,1.96,0,1) ≈ 0.975002`, `invNorm(0.975,0,1) ≈ 1.959964`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: stats helpers for answer checking`.

### Task 5: Page data schema and validator

**Files:** Create `build/validate.js`, `tests/validate.test.mjs`, `tests/fixtures/` (one valid page JSON, one draft page JSON).

**Interfaces:**
- Consumes: `KEY_IDS` (Task 3), stats helpers (Task 4).
- Page JSON schema:
  `{ slug, draft?:boolean, title, searchTitle, description, unit:1|2|0 (0 = basics), tps?:string, useItWhen, keyStrip, problem:{line, story}, steps:[{key, say, goal}], doneText, practice:[{q, calc:{fn:"binomPdf"|"binomCdf"|"normCdf"|"invNorm"|"value", args:number[]}, answer:number, examLine, badLine}], traps:string[] }`
  Screens: `static/screens/<slug>/00.png … NN.png`, where `NN.png` is shown before step `NN+1`'s key and the last file is the final screen, so **file count = steps.length + 1**.
- Produces: `validatePage(page, {screenCount:number}) → string[]` (error messages; empty = valid). Errors (exact wording pattern): `"<slug>: step <i> has unknown key \"<key>\""`, `"<slug>: <n> screenshots but <m> steps (need m+1)"`, `"<slug>: practice <i> answer <a> doesn't match computed <c>"` (tolerance 1e-4), `"<slug>: missing field <name>"`, `"<slug>: useItWhen is more than one sentence"`, `"<slug>: step <i> line too long"` (say or goal > 80 chars).
- `draft:true` marks a page whose steps and screenshots aren't in yet: the validator skips the step, key, `keyStrip` and screenshot checks (all other checks still run), and the build leaves draft pages out of `dist/`, the sidebar, the home page, Find by task and the sitemap. A page without `draft` must pass every check.
- `calc.fn:"value"` (for pages like 1-Var Stats) means `args[0]` is the answer, computed by the author from the stated data; the validator compares only.

- [ ] **Step 1: Write failing tests** — valid fixture → `[]`; draft fixture with `steps: []`, `keyStrip: ""` and 0 screens → `[]`; draft fixture missing `useItWhen` → missing-field error; key `"Enter"` → unknown-key error; 15 screens for 15 steps → count error; practice answer 0.2 for `binomCdf(20,0.1,4,20)` → mismatch error; missing `useItWhen` → missing-field error.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement `validatePage`.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: page data validator`.

### Task 6: Renderer and build

**Files:** Create `build/render.js`, `build/build.mjs`, `content/site.json`, `tests/render.test.mjs`; add `"build": "node build/build.mjs"`, `"serve": "npx --yes serve dist"` to `package.json`.

**Interfaces:**
- Consumes: page JSON (Task 5), `validatePage`.
- Produces: `renderPage(page, site) → string` (full HTML document), `renderHome(site, pages) → string`, `renderFindByTask(site, pages) → string`, `renderSitemap(site, pages) → string`. Output paths: `dist/<slug>/index.html`, `dist/index.html`, `dist/find/index.html`, `dist/sitemap.xml`, `dist/robots.txt`, `dist/404.html`; copies `src/` → `dist/assets/` and `static/` → `dist/static/`.
- `site.json`: `{ name, baseUrl, googleVerification?:string, units:[{n, name, pages:[slug…]}] }`. `baseUrl` initially `https://<github-user>.github.io/nspire-guide`.
- Page HTML: `<title>` = `searchTitle`; `<meta name="description">`; sidebar from `site.units` (published pages only) with the current page marked; header, "Use it when", key strip, tab buttons (`role="tab"`), three panels each in the HTML (Guided/Your turn share one calculator panel with a mode attribute; Practice panel contains every problem, exam line, bad line and traps, collapsed by default); page data embedded as `<script type="application/json" id="page-data">`; `google-site-verification` meta only when set. Text is HTML-escaped. Look follows the spec's mockup summary.
- `build.mjs`: for each page, count screens, run `validatePage`; if any errors, print all and exit 1 without writing `dist/`. Draft pages are validated but not written.

- [ ] **Step 1: Write failing tests** — rendered fixture contains `searchTitle` in `<title>`, contains every practice `examLine` and every trap (all tabs in HTML), escapes `<` in a title, contains `page-data` JSON that parses back to the page; sitemap lists `baseUrl/<slug>/` for every non-draft page and no draft page; verification meta present only when `googleVerification` set.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement `render.js`, `build.mjs`, `site.json`.
- [ ] **Step 4:** `npm test` → PASS; `npm run build` with the fixture copied into `content/pages/` → writes `dist/`; with a broken fixture → exit 1 and error printed.
- [ ] **Step 5:** Commit `feat: static renderer and build`.

### Task 7: Page script (browser)

**Files:** Create `src/page/page.js`, `src/page/storage.js`, `tests/storage.test.mjs`; styles in `site.css`.

**Interfaces:**
- Consumes: `createWalkthrough` (Task 1), `checkAnswer` (Task 2), `renderKeypad` (Task 3), `#page-data` (Task 6).
- Produces: `safeGet(key, fallback)` / `safeSet(key, value)` in `storage.js` that wrap `localStorage` in try/catch. Last tab stored under `"nspire-guide:tab"`, values `"guided"|"turn"|"practice"`, default `"guided"`.
- Behavior: switching to Guided or Your turn creates a fresh walkthrough in that mode; screen `<img>` shows `static/screens/<slug>/<index padded 2>.png` (last file when done); Next shown only in Guided; Back and Start over in both; done shows `doneText` plus a link to the next tab; "Show full problem" toggles `problem.story`; Practice: each problem has an input + Check button showing `checkAnswer(...).message`, and a "Show answer" button revealing `examLine` (green) and `badLine` (red).

- [ ] **Step 1: Write failing tests** for `storage.js` with a fake `globalThis.localStorage` whose methods throw → `safeGet` returns fallback, `safeSet` doesn't throw.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement `storage.js` and `page.js`.
- [ ] **Step 4:** `npm test` → PASS. `npm run build && npm run serve`, open the fixture page (fixture screenshots: plain placeholder PNGs numbered 00–NN): click through Guided to done; Your turn with a wrong key shows the hint; Practice "0.133" → Correct; reload → same tab; at 390 px width the calculator stacks above the steps; with JavaScript disabled all three tabs' text is readable.
- [ ] **Step 5:** Commit `feat: page interactivity`.

### Task 8: Capture ingest tool

**Files:** Create `tools/ingest.mjs`, `tests/ingest.test.mjs`.

**Interfaces:**
- Produces: CLI `node tools/ingest.mjs <captureFolder> <slug>`. Exported `planIngest(files:Array<{name, mtimeMs}>) → Array<{from, to}>` sorts by `mtimeMs` (ties by name) and maps to `00.png, 01.png, …`. The CLI copies into `static/screens/<slug>/` (refuses if the folder already has files unless `--force`), converts non-PNG to PNG if needed, prints the image size, and if the page file has `steps: []`, fills it with `files − 1` steps of `{key:"?", say:"", goal:""}`.

- [ ] **Step 1: Write failing tests** for `planIngest`: three files out of name order sort by time; equal times sort by name; non-image files ignored.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: capture ingest tool`.

### Task 8b: Page text for all 14 pages (no calculator)

**Files:** Create `content/pages/<slug>.json` for all 14 pages with `draft:true`; update `content/site.json` units and page order.

Slugs (exact): `new-document`, `enter-data`, `decimal-places`, `one-var-stats`, `histogram-dotplot`, `boxplot`, `side-by-side`, `random-numbers`, `simulation`, `discrete-rv`, `binompdf`, `binomcdf`, `normcdf`, `invnorm`.

For each page write everything except `steps` and `keyStrip`: `title`, `searchTitle`, `description`, `unit`, `tps`, `useItWhen` (one sentence), `problem` (the walkthrough problem with small numbers; data pages use a 5-value data set, the discrete RV page uses values 0–3 with probabilities 0.1, 0.3, 0.4, 0.2), `doneText`, 2–3 `practice` items with `calc`, `examLine` and `badLine`, and `traps` (discrete RV: use σx, not sx). `steps: []`, `keyStrip: ""` until capture. Write original problems; don't copy textbook problems.

binomCdf text (from the mockup): useItWhen "X is binomial and you need the probability of a range of values, like P(X ≤ 3), P(X ≥ 4) or P(2 ≤ X ≤ 5)." Problem: n = 20, p = 0.10, find P(X ≥ 4); story: 10% of a factory's bulbs are defective; random sample of 20; probability at least 4 are defective (X = number of defective bulbs). Practice: free throws, 80% make rate, 12 shots, P(at most 7) = binomCdf(12, 0.80, 0, 7) ≈ 0.0726; coupons, 30% use one, 15 customers, P(3 ≤ X ≤ 6) = binomCdf(15, 0.30, 3, 6) ≈ 0.7420. Exam line form: `binomCdf(n = 12, p = 0.80, lower = 0, upper = 7) ≈ 0.0726`; bad line: `binomCdf(12, 0.80, 0, 7) ≈ 0.0726`. Traps: "At least 4" means lower = 4, "more than 4" means lower = 5; for "at most k", lower = 0 and upper = k; binomPdf gives only P(X = k); check the binomial conditions first.

- [ ] **Step 1:** Write the 14 files.
- [ ] **Step 2:** `npm test && npm run build` → PASS (drafts validated, nothing published).
- [ ] **Step 3:** Yejun reads the problems and practice items; adjust.
- [ ] **Step 4:** Commit `content: page text for all pages (drafts)`.

### Task 9: First real page — binomCdf (first calculator task)

**Files:** `content/pages/binomcdf.json`, `static/screens/binomcdf/*.png`.

- [ ] **Step 1 (Yejun):** Capture binomCdf with TI-Nspire CX II Connect: new Calculator page, then n = 20, p = 0.10, lower = 4, upper = 20, one capture per key press (about 17 images), into `captures/binomCdf/`. Note any wrong key.
- [ ] **Step 2:** `node tools/ingest.mjs captures/binomCdf binomcdf`. Expected: images listed in order with their size (TI's screen is 320×240; anything else, check before continuing).
- [ ] **Step 3:** Look at every image; fill each step's `key`, `say`, `goal` from what actually changed on screen; delete wrong-key shots and renumber. Check the real menu path against the mockup's guess ("6 Statistics → 5 Distributions → Binomial Cdf") and use the real one.
- [ ] **Step 4:** Write `keyStrip` from the real path, check the drafted text still matches the real screens, and remove `draft`.
- [ ] **Step 5:** `npm test && npm run build` → PASS; open the page and click through both modes.
- [ ] **Step 6:** Show Yejun the page; adjust from his feedback.
- [ ] **Step 7:** Commit `content: binomCdf page`; push (goes live).

### Task 10: Deploy to GitHub Pages

**Files:** Create `.github/workflows/pages.yml`, `README.md` (how to capture, ingest, build).

- [ ] **Step 1:** Workflow: on push to `main`, `actions/checkout`, `actions/setup-node` (Node 20), `npm test`, `npm run build`, `actions/upload-pages-artifact` (path `dist`), `actions/deploy-pages`.
- [ ] **Step 2 (Yejun):** Create a GitHub account if needed and a public repo `nspire-guide` (empty, no README); connect this folder to it as `origin`; in repo Settings → Pages, source = GitHub Actions.
- [ ] **Step 3:** Push. Expected: workflow green; `https://<user>.github.io/nspire-guide/` loads the home page and `/find/` loads (task pages appear as they leave draft).
- [ ] **Step 4 (Yejun):** Add the site to Google Search Console as a URL-prefix property; put the verification code in `site.json` `googleVerification`; push; verify. Submit `sitemap.xml` once the first task page is live (Task 9).
- [ ] **Step 5:** Commit `chore: deploy`.

### Task 11: Remaining 13 pages

One loop per page, in this order (data-entry pages last because they need the spreadsheet screens): binomPdf, normCdf, invNorm, simulation, random numbers, decimal places, new document, discrete random variable, enter data, 1-Var Stats, histogram & dotplot, boxplot, side-by-side plots.

For each page:
- [ ] **Step 1 (Yejun):** Capture into `captures/<name>/`, using the problem numbers from the page's draft file (Task 8b).
- [ ] **Step 2:** Ingest, fill steps and `keyStrip` from the images, check the drafted text against the real screens, remove `draft`.
- [ ] **Step 3:** `npm test && npm run build` → PASS; click through.
- [ ] **Step 4:** Commit `content: <slug> page`; push.

### Task 12: Home and "Find by task"

**Files:** Modify `build/render.js` (`renderHome`, `renderFindByTask`), `build/validate.js`, `tests/render.test.mjs`, `tests/validate.test.mjs`.

- Runs before any page leaves draft, so it is tested with fixtures; pages appear on it as they are published.
- Home: one line on what the site is, then units with their published pages. Find by task: groups "I need a probability", "I need a value from a percentile", "I need summary statistics", "I need a graph", "I need random numbers", "Calculator setup", each linking to pages (group membership as a `tasks: string[]` field added to page JSON and required by the validator).

- [ ] **Step 1: Write failing tests** — home links every published page in `site.units` order and no draft page; find page lists every published page under at least one group; validator errors on a page with no `tasks`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement; add `tasks` to every page file from Task 8b.
- [ ] **Step 4:** `npm test && npm run build` → PASS.
- [ ] **Step 5:** Commit `feat: home and find-by-task`.
