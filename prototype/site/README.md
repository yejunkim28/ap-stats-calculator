# New site, in draft

Home page by unit, 31 topic pages and 31 practice pages. `npm run build` puts it at `/draft/` on the live site; the main site doesn't link to it.

- Build: `node prototype/site/build.mjs`. Open `dist/preview.html` to try every page from one file.
- `data.mjs` (Units 1, 2 and basics) and `inference.mjs` (Units 3 to 5): every topic, its steps, its answer check and what to write on the exam.
- `scenes.mjs`: the picture of the question on each topic page.
- `practice.mjs`: practice for Units 3 to 5. `stats.mjs` works out the answers.
- `SCREENSHOTS.md`: the screenshots still to take. Save them in `screens/`.
- Practice problems for Units 1 and 2 come from `content/pages/`.

## Before it goes live

- Try every step in `data.mjs` on a real calculator, including the "Screen looks different?" tips (`stuck`). Then set `CHECKED` to `true`.
- Ask the teacher to check the "Write it like this" lines.
