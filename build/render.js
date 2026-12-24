// Renders static HTML for the site. Pure functions: data in, strings out.
import { computePractice, minDecimalsFor } from "./validate.js";

export { minDecimalsFor };

export function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// JSON safe to place inside <script type="application/json">.
function jsonForScript(value) {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

const published = (pages) => pages.filter((p) => !p.draft);

const anyWalkthrough = (pages) => published(pages).some((p) => !p.practiceOnly);

const trimSlash = (u) => String(u).replace(/\/+$/, "");

export function unitName(site, n) {
  return site.units.find((u) => u.n === n)?.name ?? "";
}


function head(site, { title, description, canonical, root }) {
  const verify = site.googleVerification
    ? `\n<meta name="google-site-verification" content="${esc(site.googleVerification)}">`
    : "";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">${verify}
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<link rel="icon" href="data:,">
<link rel="stylesheet" href="${root}assets/styles/site.css">
<script>document.documentElement.classList.add("js")</script>
</head>`;
}

function topbar(site, root) {
  return `<header class="topbar">
  <a class="topbar__brand" href="${root}">${esc(site.name)}<span class="topbar__sub">for AP Statistics</span></a>
  <nav class="topbar__nav"><a href="${root}find/">Find by task</a></nav>
</header>`;
}

function sidebar(site, pages, root, currentSlug) {
  const bySlug = new Map(published(pages).map((p) => [p.slug, p]));
  const groups = site.units
    .map((u) => {
      const items = u.pages
        .filter((s) => bySlug.has(s))
        .map((s) => {
          const p = bySlug.get(s);
          const cur = s === currentSlug ? ' aria-current="page" class="is-current"' : "";
          return `<li><a href="${root}${esc(s)}/"${cur}>${esc(p.title)}</a></li>`;
        })
        .join("\n");
      if (!items) return "";
      return `<div class="sidebar__unit"><h2 class="sidebar__head">${esc(u.name)}</h2><ul>\n${items}\n</ul></div>`;
    })
    .join("\n");
  return `<nav class="sidebar" aria-label="All pages">\n${groups || '<p class="sidebar__empty">Pages are on the way.</p>'}\n</nav>`;
}

function footer(root) {
  return `<footer class="footer">
  <p>A free student-made guide. Not affiliated with or endorsed by Texas Instruments or the College Board.</p>
  <p><a href="${root}">Home</a> · <a href="${root}find/">Find by task</a></p>
</footer>`;
}

function shell(site, pages, { title, description, path, root, currentSlug, body, scripts = "" }) {
  return `${head(site, { title, description, canonical: `${trimSlash(site.baseUrl)}/${path}`, root })}
<body>
${topbar(site, root)}
<div class="layout">
${sidebar(site, pages, root, currentSlug)}
<main class="main" id="main">
${body}
</main>
</div>
${footer(root)}
${scripts}
</body>
</html>
`;
}

function answerHtml(item) {
  if (!item.examLine) {
    return `    <div class="exam exam--good"><p class="exam__label">Answer</p><p class="exam__line">${esc(item.answer)}</p></div>`;
  }
  const why = item.badWhy || "arguments not labeled";
  return `    <div class="exam exam--good"><p class="exam__label">Write this (earns the point)</p><p class="exam__line">${esc(item.examLine)}</p></div>
    <div class="exam exam--bad"><p class="exam__label">Not this (${esc(why)})</p><p class="exam__line">${esc(item.badLine)}</p></div>`;
}

function practiceHtml(page) {
  const items = page.practice
    .map((item, i) => {
      const id = `p${i + 1}`;
      return `<article class="prob" data-index="${i}">
  <h3 class="prob__num">Problem ${i + 1}</h3>
  <p class="prob__q">${esc(item.q)}</p>
  <form class="prob__check" novalidate>
    <label for="${id}-in">Your answer</label>
    <input id="${id}-in" class="prob__input" type="text" inputmode="decimal" autocomplete="off" spellcheck="false">
    <button type="submit" class="btn">Check</button>
    <p class="prob__msg" aria-live="polite"></p>
  </form>
  <details class="prob__answer">
    <summary class="btn btn--ghost">Show answer</summary>
${answerHtml(item)}
  </details>
</article>`;
    })
    .join("\n");
  const traps = page.traps.map((t) => `<li>${esc(t)}</li>`).join("\n");
  return `<p class="practice__intro">Work these on your own calculator, then check your answer.</p>
${items}
<aside class="traps"><h3>Common traps</h3><ul>
${traps}
</ul></aside>`;
}

export function renderPage(page, site, pages = [page]) {
  const root = "../";
  const steps = page.steps;
  const total = steps.length;
  const first = steps[0];
  const unit = unitName(site, page.unit);
  const tag = page.tps ? `<span class="tag">TPS ${esc(page.tps)}</span>` : "";
  const allSteps = steps.map((s) => `<li>${esc(s.say)}</li>`).join("\n");
  const checks = page.practice.map((item) => {
    const expected = computePractice(item);
    return { expected, minDecimals: minDecimalsFor(expected) };
  });

  const walkthrough = page.practiceOnly
    ? `<p class="soon"><strong>Practice is ready.</strong> The key-by-key walkthrough for this page is coming.</p>\n`
    : `<p class="keystrip"><span class="keystrip__label">Keys</span> <span class="keystrip__keys">${esc(page.keyStrip)}</span></p>

<div class="tabs" role="tablist" aria-label="How do you want to learn it?">
  <button type="button" role="tab" id="tab-guided" class="tab" data-tab="guided" aria-controls="panel-calc" aria-selected="true">Guided</button>
  <button type="button" role="tab" id="tab-turn" class="tab" data-tab="turn" aria-controls="panel-calc" aria-selected="false">Your turn</button>
  <button type="button" role="tab" id="tab-practice" class="tab" data-tab="practice" aria-controls="panel-practice" aria-selected="false">Practice</button>
</div>

<section class="panel panel--calc" id="panel-calc" role="tabpanel" aria-labelledby="tab-guided" data-mode="guided">
  <h2 class="panel__title nojs-only">Guided walkthrough</h2>
  <div class="calcwrap">
    <div class="calc">
      <div class="calc__screen"><img id="screen" src="${root}static/screens/${esc(page.slug)}/00.png" width="320" height="240" alt="Calculator screen before step 1"></div>
      <div class="calc__keys" id="keypad"></div>
    </div>
    <div class="side">
      <div class="problem">
        <p class="problem__line">${esc(page.problem.line)}</p>
        <details class="problem__story"><summary>Show full problem</summary><p>${esc(page.problem.story)}</p></details>
      </div>
      <div class="stepcard" id="stepcard">
        <p class="stepcard__count" id="step-count">Step 1 of ${total}</p>
        <p class="stepcard__text" id="step-text">${esc(first?.say ?? "")}</p>
        <p class="stepcard__msg" id="step-msg" aria-live="polite"></p>
        <div class="stepcard__done" id="step-done" hidden>
          <p>${esc(page.doneText)}</p>
          <p><a href="#" id="next-tab-link"></a></p>
        </div>
        <div class="stepcard__nav">
          <button type="button" class="btn btn--ghost" id="btn-back">Back</button>
          <button type="button" class="btn" id="btn-next">Next</button>
          <button type="button" class="btn btn--link" id="btn-reset">Start over</button>
        </div>
      </div>
      <details class="allsteps"><summary>All steps as a list</summary><ol>
${allSteps}
</ol><p>${esc(page.doneText)}</p></details>
    </div>
  </div>
</section>\n`;

  const body = `<p class="crumbs"><a href="${root}">Home</a><span aria-hidden="true"> › </span>${esc(unit)} ${tag}</p>
<h1 class="title">${esc(page.title)}</h1>
<p class="useit"><strong>Use it when</strong> ${esc(page.useItWhen)}</p>
${walkthrough}
<section class="panel panel--practice" id="panel-practice" ${page.practiceOnly ? 'aria-label="Practice"' : 'role="tabpanel" aria-labelledby="tab-practice"'}>
  <h2 class="panel__title${page.practiceOnly ? "" : " nojs-only"}">Practice</h2>
${practiceHtml(page)}
</section>

<script type="application/json" id="page-data">${jsonForScript(page)}</script>
<script type="application/json" id="practice-checks">${jsonForScript(checks)}</script>`;

  return shell(site, pages, {
    title: page.searchTitle,
    description: page.description,
    path: `${page.slug}/`,
    root,
    currentSlug: page.slug,
    body,
    scripts: `<script type="module" src="${root}assets/page/page.js"></script>`,
  });
}

// tagPractice: mark practice-only pages, once some pages have a walkthrough.
function card(p, root, tagPractice) {
  const tag = (p.tps ? ` <span class="tag">TPS ${esc(p.tps)}</span>` : "") +
    (tagPractice && p.practiceOnly ? ` <span class="tag">Practice only</span>` : "");
  return `<li><a class="card" href="${root}${esc(p.slug)}/"><span class="card__title">${esc(p.title)}</span>${tag}<span class="card__use">${esc(p.useItWhen)}</span></a></li>`;
}

function unitLists(site, pages, root) {
  const bySlug = new Map(published(pages).map((p) => [p.slug, p]));
  return site.units
    .map((u) => {
      const items = u.pages.filter((s) => bySlug.has(s));
      const list = items.length
        ? `<ul class="cards">\n${items
            .map((s) => card(bySlug.get(s), root, anyWalkthrough(pages)))
            .join("\n")}\n</ul>`
        : `<p class="muted">Coming soon.</p>`;
      return `<section class="unit"><h2>${esc(u.name)}</h2>\n${list}\n</section>`;
    })
    .join("\n");
}

export function renderHome(site, pages) {
  const root = "./";
  const keys = anyWalkthrough(pages);
  const title = keys
    ? "The exact keys to press on your TI-Nspire, for AP Statistics."
    : "TI-Nspire calculator practice for AP Statistics.";
  const lede = keys
    ? "Pick a task. Each page shows the keys one at a time on a drawn calculator with the real screen, then lets you try it and practice."
    : "Pick a task. Each page has practice problems that check your answer, how to write it on the exam, and common traps. Key-by-key walkthroughs are being added.";
  const body = `<h1 class="title">${title}</h1>
<p class="lede">${lede}</p>
${unitLists(site, pages, root)}`;
  return shell(site, pages, {
    title: `${site.name}: TI-Nspire CX II ${keys ? "keystrokes" : "practice"} for AP Statistics`,
    description: keys
      ? "Step-by-step TI-Nspire CX II keystrokes for AP Statistics: 1-Var Stats, binomCdf, normCdf, invNorm and more, with the real calculator screens."
      : "TI-Nspire CX II practice for AP Statistics: 1-Var Stats, binomCdf, normCdf, invNorm and more, with answers and how to write them on the exam.",
    path: "",
    root,
    body,
  });
}

export function renderFindByTask(site, pages) {
  const root = "../";
  const pub = published(pages);
  const groups = (site.taskGroups ?? [])
    .map((g) => ({ g, items: pub.filter((p) => (p.tasks ?? []).includes(g)) }))
    .filter((x) => x.items.length);
  const list = groups.length
    ? groups
        .map(({ g, items }) => `<section class="unit"><h2>${esc(g)}</h2>\n<ul class="cards">\n${items
          .map((p) => card(p, root, anyWalkthrough(pages)))
          .join("\n")}\n</ul>\n</section>`)
        .join("\n")
    : `<p class="muted">Coming soon. Pages appear here as they're finished.</p>`;
  const body = `<h1 class="title">Find by task</h1>
<p class="lede">Not sure which page you need? Start from what you're trying to get.</p>
${list}`;
  return shell(site, pages, {
    title: `Find by task · ${site.name}`,
    description: "Find the TI-Nspire keystrokes you need for AP Statistics, grouped by task: probabilities, percentiles, summary statistics, graphs and random numbers.",
    path: "find/",
    root,
    body,
  });
}

export function render404(site, pages) {
  const root = new URL(`${trimSlash(site.baseUrl)}/`).pathname;
  const body = `<h1 class="title">Page not found</h1>
<p class="lede">That page doesn't exist. Try <a href="${root}">the home page</a> or <a href="${root}find/">Find by task</a>.</p>`;
  return shell(site, pages, { title: `Page not found · ${site.name}`, description: "Page not found.", path: "404.html", root, body });
}

export function renderSitemap(site, pages) {
  const base = trimSlash(site.baseUrl);
  const urls = [`${base}/`, `${base}/find/`, ...published(pages).map((p) => `${base}/${p.slug}/`)];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${esc(u)}</loc></url>`).join("\n")}
</urlset>
`;
}

export function renderRobots(site) {
  return `User-agent: *\nAllow: /\nSitemap: ${trimSlash(site.baseUrl)}/sitemap.xml\n`;
}

