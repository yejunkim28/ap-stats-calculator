---
name: finish-unit
description: Use when working on Unit 3, 4 or 5 of the TI-Nspire guide, adding a topic page, bringing in new calculator screenshots, or opening a "Coming soon" unit.
---

# Finish a unit

Units 3 to 5 already have draft topics in `prototype/site/inference.mjs` and practice in `prototype/site/practice.mjs`. The boxplot and binomial topics in `prototype/site/data.mjs` are good examples of finished ones.

## 1. Agree on the scope

Say which topics are in the unit and which screenshots are missing (unchecked in `prototype/site/SCREENSHOTS.md`). Do one unit at a time unless Yejun asks for more.

## 2. Get the real screens

Give Yejun a short list: each screenshot's name, and exactly what to type before taking it. Screenshots go in `prototype/site/screens/<name>.png`.

Look at every new screenshot. Then:

- Fix any step that doesn't match the screen: menu numbers, box names, key order. The drafts were written without the calculator, so expect mistakes. The screen is right, not the draft.
- Check that the numbers match the page's example.
- Make sure the answer is covered with a question mark.

If a screen is missing, say so. Don't guess what it shows.

## 3. Write each topic

- **Steps:** one action each. `do` is the action, `why` is one short reason. Topics share steps and screenshots, so reuse the helpers in the file.
- **"Looks different?" tips (`stuck`):** only where a student could really go wrong. "Press enter" doesn't need one.
- **Answer check:** `label` asks a specific question, like "What is the p-value?". `mistakes` covers likely wrong answers. Hints never contain the answer.
- **Exam lines (`write`):** follow the exam rules in `CLAUDE.md`. The drafts often print one finished conclusion; show both endings with `ends`, as the boxplot topic does. Keep "fail to reject H₀", never "accept H₀".

## 4. Open the unit

1. Add its number to `READY` in `prototype/site/topics.mjs`. This also switches its pages to the newer wording.
2. The tests read `READY`, so they cover the new unit by themselves. The write-up test expects one conclusion that matches the p-value; once a topic shows both endings, change it to check that each ending goes with the right p-value. Never weaken a test just to make it pass.
3. Run `npm test` and `npm run build`.
4. Look at the new pages at phone and desktop sizes.

## 5. Hand over

Yejun follows each topic on the calculator from start to finish and says which ones pass. Suggest asking the teacher to check the exam lines. Publish only after Yejun says yes.
