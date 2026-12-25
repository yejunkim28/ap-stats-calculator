# New site, in draft

Home page by unit, 31 topic pages and 31 practice pages. `npm run build` puts it at `/draft/` on the live site; the main site doesn't link to it.

- Build: `node prototype/site/build.mjs`. Open `dist/preview.html` to try every page from one file.
- `data.mjs` (Units 1, 2 and basics) and `inference.mjs` (Units 3 to 5): every topic, its steps, its answer check and what to write on the exam.
- `scenes.mjs`: the picture of the question on each topic page.
- `practice.mjs`: practice for Units 3 to 5. `stats.mjs` works out the answers.
- `SCREENSHOTS.md`: the screenshots still to take. Save them in `screens/`.
- Practice problems for Units 1 and 2 come from `content/pages/`.

## Before it goes live

- Try every step of a topic on a real calculator, including the "Looks different?" tips (`stuck`). Then add its slug to `CHECKED` in `data.mjs`. Its draft warning, and its Draft label on the home page, go away once its screenshots are all in too.
- Ask the teacher to check the "How to write it on the exam" lines.
