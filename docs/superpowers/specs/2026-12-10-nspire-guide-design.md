# TI-Nspire Guide for AP Statistics — Design

Status: approved by Yejun · Dec 10, 2026

## Why
In AP Stats, many students understood the statistics but couldn't run the TI-Nspire. The help that exists is either long text full of command syntax (including the guide Yejun's high school recommended) or YouTube videos that take too long to get to the point. This site shows, step by step, exactly which keys to press, fast.

Success: a student who has forgotten how to do a procedure gets the right keys in under a minute, and a student doing it for the first time can learn it from the page alone.

## Audience and how they find it
- AP Statistics students using a TI-Nspire CX II (CAS), course framework effective 2026-27 (5 units; Yejun's class uses TPS 8e).
- Yejun emails his former high school teachers about it. Beyond that, students find it by searching, often the night before a test.
- Laptop first. The page must not break on a phone, but it is designed for a laptop screen.

## Goals
- One page per calculator task, reachable by search, with a title phrased the way a student would search ("binomCdf on TI-Nspire").
- Showing beats explaining: the glowing key and the real screen do the teaching; every instruction is one short line.
- Every step matches a real calculator.
- How to write each result on the AP exam (labeled arguments), since that is where calculator users lose points.

## Non-goals
- Not a study guide. No lessons on what a binomial distribution is (a page may link out to an outside explanation).
- Not every unit at launch: Units 1 and 2 only. Units 3–5 come later.
- Not a calculator emulator.
- No accounts, logins or grades.

## Anti-goals (failure even if it works)
- Pages that feel like a wall of text.
- Command syntax shown before the student needs it.
- Any step that doesn't match the real calculator.
- Looking like an official TI product (no TI logo or product photos).
- The site going offline when traffic spikes before tests.
- Publishing copyrighted course material (TPS 8e slides, textbook text or figures). This repo is public.

## Scope at launch: 14 pages
Calculator basics
1. Open a new document and add a Calculator page
2. Enter data in Lists & Spreadsheet
3. Change the number of decimal places shown

Unit 1
4. 1-Var Stats: mean, SD, five-number summary (TPS 1D)
5. Histogram and dotplot (1C)
6. Boxplot, including checking for outliers (1D)
7. Compare two groups with side-by-side plots (1E)
8. Random numbers for picking a sample or assigning treatments (1G, 1H)

Unit 2
9. Simulation with random numbers (2B)
10. Mean and SD of a discrete random variable: values in one list, probabilities as the frequency list, then 1-Var Stats; use σx, not sx (2E)
11. Binomial: exactly k, binomPdf (2F)
12. Binomial: at most / at least / between, binomCdf (2F)
13. Normal: area from a value, normCdf (2G)
14. Normal: value from an area, invNorm, including finding μ or σ (2G)

(2A, 2C, 2D, 2H get no pages: no calculator procedure of their own.)

Site-level: a sidebar organized by unit, a "Find by task" index, and a basics section.

## Every task page
- Title and a one-line **Use it when**, and the key strip, always visible above the tabs.
- **Key strip**: the whole key sequence on one line, for students who only need a reminder (e.g. menu → 6 → 5 → ▼ to Binomial Cdf → enter → n, p, lower, upper → enter).
- Three tabs, not one long page (the page remembers the last one used). All tab content is in the page's HTML, so search engines still read it.
  - **Guided**: the problem as one line of numbers (full word problem behind a "Show full problem" link); the next key glows; the screen shows the real calculator screen for that step; Next / Back / Start over.
  - **Your turn**: same problem and same screenshots, no glow, only the goal for each step ("Enter n = 20"); a wrong key shows a hint; the right key moves on.
  - **Practice**: 2–3 word problems with new numbers, worked on the student's **own physical calculator**, not the on-screen one, so Practice needs no screenshots. The student can type their answer into a box to check it, then reveal the labeled line to write on the exam and the unlabeled version that loses the point. A short box of common traps.
- Screenshots: one set per page, for the single Guided / Your turn problem.
- Section code from TPS 8e shown as a small tag (e.g. "TPS 2F"); the unit name comes first because other schools use other books.

Layout reference (mockup of the binomCdf page, viewable by Yejun): https://claude.ai/artifact/Dw2MMsVDqinJUmgk8tMTHU
Summary of the mockup for builders who can't open it: a top bar with the site name; a left sidebar listing units, with Unit 2's pages open and the current page highlighted; main column with breadcrumb + TPS tag, the title, a "Use it when" box, then the tabs. Calculator tabs show the calculator (screen above, keypad below, dark body, orange ring on the glowing key) on the left and, on the right, the one-line problem with "Show full problem", a step card ("Step 3 of 16", the instruction, any message) and Back / Next / Start over. Practice shows problem cards with Show answer, a green "Write this (earns the point)" box and a red "Not this (bounds not labeled)" box, then a small "Common traps" box. Fonts: Inter for text, JetBrains Mono for numbers and calculator syntax. Accent blue #1F4FC4; glow orange #F59E0B; page background #F6F6F3.

## Approaches considered
- **A. Draw every screen in code.** Sharp and fully controllable, but every screen is hand-made (spreadsheets and graphs are slow to draw) and can silently differ from the real calculator.
- **B. Real screenshots for the screen, drawn keypad.** ← chosen. Exact screens, graphs included; adding a page is "capture, then write the lines." Needs the calculator connected to a computer while capturing.
- **C. A working calculator in the browser.** Dropped: a huge project, and TI's emulator can't be put on a website.

Within B, Yejun captures the screens himself with his physical calculator (TI's emulator software was considered and declined).

## Capture process (Yejun)
Tool: **TI-Nspire CX II Connect**, TI's free web app (nspireconnect.ti.com), in Chrome, with the calculator plugged in by USB (data cable). TI's older Computer Link software does not support the CX II.
1. One folder per procedure, named after it (e.g. "binomCdf"), inside this repo's `captures/` folder (not committed; see .gitignore).
2. Capture the starting screen first.
3. Press one key, capture once; repeat until the final answer shows (about 10–17 captures per page).
4. Wrong key pressed? Keep going and say which; those shots get skipped.

## Decided
- Keypad drawn in code once and reused on every page: the full CX II CAS layout, plain shapes and labels, no TI branding. Keys glow (Guided) and respond to clicks (Your turn).
- Screens are computer screenshots from Yejun's real calculator (not phone photos), one set per page.
- Tabs (Guided / Your turn / Practice) rather than one long page.
- Practice is done on the student's own calculator; no screenshots for practice numbers.
- **Hosting: GitHub Pages**, free address to start. (Netlify considered and dropped: its free plan meters deploys and traffic with monthly credits and suspends the site for the rest of the month when they run out, a real risk the week before a test.)
- Register the site with Google Search Console and submit a sitemap, since free shared addresses aren't found automatically.
- Claude matches screenshots to keys, writes every instruction line, the practice problems and the pages.
- Calculator only; Units 1–2 at launch; laptop first.

## Claude's calls (correct any of these)
- **Build:** a plain static website (HTML, CSS, JavaScript), no framework. One page template; each task page is defined by a small data file listing its steps (key, instruction line, screenshot) plus its practice problems, so new pages need no new code.
- **Search:** each page gets its own address and a search-friendly title and description; a sitemap is generated with the site.
- **Screens:** shown at 2× size with crisp pixels so the calculator's small screen stays readable.
- **Data pages:** walkthroughs use tiny data sets (about 5 values) so typing data doesn't take over the steps.
- **Practice answers:** every number computed and checked, not estimated; the answer box accepts answers within rounding (e.g. 0.133 or 0.1330).
- **Optional later:** a "Print" layout that puts a page's content on one sheet.
- **Language:** English only. **No tracking or ads.**
- **Optional early check:** a 2-minute test capture with CX II Connect to confirm the connection works and see the real image size.

## Left to the builder
Visual styling, exact wording within the one-line rule, which practice problems to use, and the "Find by task" index wording.

## Open (Yejun's decisions)
- Own domain (about $10–15 a year, still hosted free on GitHub Pages) or keep the free address? Decide before emailing teachers, so shared links don't break.
