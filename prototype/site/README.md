# New site, in draft

Home page, 18 question pages, 18 practice pages and a list by unit. `npm run build` puts it at `/draft/` on the live site; the main site doesn't link to it.

- Build: `node prototype/site/build.mjs`. Open `dist/preview.html` to try every page from one file.
- `data.mjs`: every question, its steps, its answer check and what to write on the exam.
- `SCREENSHOTS.md`: the screenshots still to take. Save them in `screens/`.
- Practice problems come from `content/pages/`.

## Before it goes live

- Try every step in `data.mjs` on a real calculator, including the "Screen looks different?" tips (`stuck`). Then set `CHECKED` to `true`.
- Ask the teacher to check the "Write it like this" lines.
