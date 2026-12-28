# TI-Nspire Guide for AP Statistics

A free site that shows AP Statistics students which keys to press on a TI-Nspire CX II, step by step. Yejun owns it and has the calculator; Claude doesn't.

## Where things are

- `prototype/site/`: the site being worked on, live at https://yejunkim28.github.io/ap-stats-calculator/draft/. Read its `README.md` first; it says what each file does.
- `content/`, `src/`, `build/`: the older main site. Units 1 and 2 practice problems still come from `content/pages/`.
- `docs/research/notes/exam-2027.md`: what earns credit on the exam.
- `dist/` and `prototype/site/SCREENSHOTS.md` are made by the build. Don't edit them by hand.

Units 1 and 2 and Calculator basics are open. Units 3 to 5 are drafts that show "Coming soon"; `READY` in `prototype/site/topics.mjs` controls this. To work on them, use the `finish-unit` skill.

## Commands

Node 22 or newer, no packages to install.

- `npm test`: all checks
- `npm run build`: builds both sites into `dist/`
- `npm run serve`: preview at http://localhost:4173/draft/

Run the tests and the build before saying something is done. For changes people can see, look at the page at phone and desktop sizes too.

## Working with Yejun

- Use short, plain sentences, in chat and on the site.
- When asked for a plan or an opinion, don't edit code yet.
- Pushing to `main` publishes the live site. Ask first, every time.
- Do only the units asked for.
- Never say a calculator step is checked unless Yejun tried it on the calculator.

## Rules for the site

- Never show the answer in a step, hint, picture or screenshot. The student reads it off their own calculator.
- Exam lines must not give a conclusion students could copy with different data. Show both outcomes or leave a choice.
- Label every calculator input on exam lines, like `binomPdf(n = 20, p = 0.10, x = 4)`.
- No TI logo, wordmark or product photos. No tracking, ads or accounts.
- This repo is public: no class materials, private details or names of teachers and students.
