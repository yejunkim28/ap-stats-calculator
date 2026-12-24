# TI-Nspire Guide for AP Statistics

A website that shows AP Statistics students exactly which keys to press on a TI-Nspire CX II, one key at a time, with the real calculator screen at each step.

Each page has three tabs: **Guided** (the next key glows), **Your turn** (no hints until you press a wrong key) and **Practice** (word problems done on your own calculator, with the line to write on the AP exam).

Design: `docs/superpowers/specs/2026-12-10-nspire-guide-design.md` · Plan: `docs/superpowers/plans/2026-12-10-nspire-guide.md`

## Run it

Needs Node 22 or newer. No packages to install.

```
npm test         # all checks
npm run build    # builds the site into dist/
npm run serve    # preview at http://localhost:4173/
npm run sample   # demo task page with placeholder screens, at http://localhost:4174/
```

`npm run build` stops with a list of errors if any page has a problem (a typo in a key name, a missing screenshot, a practice answer that doesn't match the computed value).

## How a page is made

A page is `content/pages/<slug>.json` plus its screenshots in `static/screens/<slug>/`.

A page without its screenshots and steps yet is marked `"practiceOnly": true`: it is live with its practice problems, exam lines and traps, and says the walkthrough is coming. `"draft": true` hides a page completely.

### 1. Capture the screens

1. Open **TI-Nspire CX II Connect** (nspireconnect.ti.com) in Chrome and plug the calculator in by USB.
2. Make a folder `captures/<name>/` in this repo (it's never committed).
3. Capture the starting screen first.
4. Press **one** key, capture once. Repeat until the final answer shows.
5. Pressed a wrong key? Keep going and note which one.

Use the numbers from the page's `problem` in its JSON file.

### 2. Bring the screens in

```
node tools/ingest.mjs captures/<name> <slug>
```

This copies the captures, in the order they were taken, to `static/screens/<slug>/00.png, 01.png, …` and prints their size. On a page with no steps yet, it adds one empty step per key press.

Converting non-PNG captures only works on a Mac; TI's capture app saves PNG by default.

### 3. Write the steps

For each step fill in `key` (the key's id from `src/keypad/layout.js`, e.g. `menu`, `enter`, `tab`, `5`, `dot`, `down`), `say` (Guided: "Press 6 for Statistics.") and `goal` (Your turn: "Choose Statistics."). Each line is one short sentence. Screenshot `NN.png` is what the student sees before pressing step `NN+1`; the last screenshot is the final answer, so there is one more screenshot than steps.

Then write `keyStrip` (the whole sequence on one line), check the page text still matches the real screens, and remove `"practiceOnly": true`.

### 4. Check and publish

```
npm test && npm run build && npm run serve
```

Click through Guided and Your turn. Pushing to `main` publishes the site (see below).

## Practice answers

Every practice answer is computed by the build from its `calc` field (`binomPdf`, `binomCdf`, `normCdf`, `invNorm`, or `value` for a number worked out by hand). The build fails if `answer` or the number in `examLine` / `badLine` doesn't match.

## Find by task

Each page lists its groups in `tasks`. The groups are fixed in `content/site.json` (`taskGroups`); the build rejects a group that isn't on that list.

## Deploy

`.github/workflows/pages.yml` runs the tests, builds and publishes `dist/` to GitHub Pages on every push to `main`. Only published (non-draft) pages appear on the site.

One-time setup on GitHub:
1. Make the repo **public** (free GitHub Pages needs a public repo).
2. Settings → Pages → Source: **GitHub Actions**.

The site's address is `baseUrl` in `content/site.json` (`https://yejunkim28.github.io/ap-stats-calculator`). Renaming the repo changes the address and breaks old links, so change it there too only if you must.

Google Search Console: add the site as a URL-prefix property, put the verification code in `googleVerification` in `content/site.json`, push, then verify. Submit `sitemap.xml` once the first task page is live.

## Rules

- No TI logo, wordmark or product photos; the keypad is drawn.
- This repo is public: never add course slides, textbook pages or other copyrighted class material.
- No tracking, ads or accounts.
