import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync, mkdirSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { renderPage, renderSitemap, renderHome, renderFindByTask } from "../build/render.js";

const load = (name) => JSON.parse(readFileSync(new URL(`./fixtures/${name}`, import.meta.url)));
const site = (extra = {}) => ({
  name: "TI-Nspire Guide",
  baseUrl: "https://example.github.io/nspire-guide",
  units: [
    { n: 0, name: "Calculator basics", pages: [] },
    { n: 2, name: "Unit 2: Probability", pages: ["fixture-binomcdf", "fixture-draft"] },
  ],
  taskGroups: ["I need a probability", "Calculator setup"],
  ...extra,
});

test("page <title> is the searchTitle", () => {
  const html = renderPage(load("valid-page.json"), site());
  assert.match(html, /<title>binomCdf on TI-Nspire: at least, at most, between<\/title>/);
});

test("page has the description meta", () => {
  const p = load("valid-page.json");
  assert.ok(renderPage(p, site()).includes(`<meta name="description" content="${p.description}">`));
});

test("all tabs are in the HTML: every exam line, bad line, trap and step", () => {
  const p = load("valid-page.json");
  const html = renderPage(p, site());
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  for (const item of p.practice) {
    assert.ok(html.includes(esc(item.examLine)), item.examLine);
    assert.ok(html.includes(esc(item.badLine)), item.badLine);
    assert.ok(html.includes(esc(item.q)), item.q);
  }
  for (const t of p.traps) assert.ok(html.includes(esc(t)), t);
  for (const s of p.steps) assert.ok(html.includes(esc(s.say)), s.say);
  assert.equal((html.match(/role="tab"/g) || []).length, 3);
});

test("escapes < in a title", () => {
  const p = load("valid-page.json");
  p.title = "P(X <3) & more";
  const html = renderPage(p, site());
  assert.ok(html.includes("P(X &lt;3) &amp; more"));
  assert.ok(!html.includes("P(X <3)"));
});

test("page-data JSON parses back to the page", () => {
  const p = load("valid-page.json");
  p.title = "</script><b>x</b>";
  const html = renderPage(p, site());
  const m = html.match(/<script type="application\/json" id="page-data">([\s\S]*?)<\/script>/);
  assert.ok(m, "page-data script present");
  assert.deepEqual(JSON.parse(m[1]), p);
});

test("practice checks carry the computed value", () => {
  const html = renderPage(load("valid-page.json"), site());
  const m = html.match(/<script type="application\/json" id="practice-checks">([\s\S]*?)<\/script>/);
  const checks = JSON.parse(m[1]);
  assert.ok(Math.abs(checks[0].expected - 0.0725555) < 1e-6);
  assert.equal(checks[0].minDecimals, 3);
});

test("sidebar lists published pages only, current page marked", () => {
  const pages = [load("valid-page.json")];
  const html = renderPage(pages[0], site(), pages);
  assert.match(html, /aria-current="page"[^>]*>Binomial: at most/);
  assert.ok(!html.includes("fixture-draft"));
});

test("sitemap lists every non-draft page and no draft page", () => {
  const pages = [load("valid-page.json"), load("draft-page.json")];
  const xml = renderSitemap(site(), pages);
  assert.ok(xml.includes("<loc>https://example.github.io/nspire-guide/fixture-binomcdf/</loc>"));
  assert.ok(xml.includes("<loc>https://example.github.io/nspire-guide/</loc>"));
  assert.ok(xml.includes("<loc>https://example.github.io/nspire-guide/find/</loc>"));
  assert.ok(!xml.includes("fixture-draft"));
});

test("verification meta only when googleVerification is set", () => {
  const p = load("valid-page.json");
  assert.ok(!renderPage(p, site()).includes("google-site-verification"));
  assert.ok(!renderHome(site(), [p]).includes("google-site-verification"));
  const s = site({ googleVerification: "abc123" });
  assert.ok(renderPage(p, s).includes('<meta name="google-site-verification" content="abc123">'));
  assert.ok(renderHome(s, [p]).includes('<meta name="google-site-verification" content="abc123">'));
});

// ---- build CLI ----
function makeRoot({ broken = false } = {}) {
  const root = mkdtempSync(join(tmpdir(), "nspire-build-"));
  mkdirSync(join(root, "content/pages"), { recursive: true });
  writeFileSync(join(root, "content/site.json"), JSON.stringify(site()));
  const page = load("valid-page.json");
  if (broken) page.steps[0].key = "Enter";
  writeFileSync(join(root, "content/pages/fixture-binomcdf.json"), JSON.stringify(page));
  writeFileSync(join(root, "content/pages/fixture-draft.json"), JSON.stringify(load("draft-page.json")));
  mkdirSync(join(root, "static/screens/fixture-binomcdf"), { recursive: true });
  for (const n of ["00", "01", "02", "03"]) writeFileSync(join(root, `static/screens/fixture-binomcdf/${n}.png`), "");
  return root;
}
const build = (root) => spawnSync(process.execPath, [new URL("../build/build.mjs", import.meta.url).pathname, "--root", root], { encoding: "utf8" });

test("build writes dist with published pages, not drafts", () => {
  const root = makeRoot();
  const r = build(root);
  assert.equal(r.status, 0, r.stderr);
  for (const f of ["index.html", "find/index.html", "sitemap.xml", "robots.txt", "404.html",
    "fixture-binomcdf/index.html", "assets/engine/walkthrough.js", "static/screens/fixture-binomcdf/00.png"]) {
    assert.ok(existsSync(join(root, "dist", f)), f);
  }
  assert.ok(!existsSync(join(root, "dist/fixture-draft")));
  rmSync(root, { recursive: true });
});

test("build with a broken page exits 1, prints the error, writes no dist", () => {
  const root = makeRoot({ broken: true });
  const r = build(root);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /fixture-binomcdf: step 1 has unknown key "Enter"/);
  assert.ok(!existsSync(join(root, "dist")));
  rmSync(root, { recursive: true });
});

test("practice item without exam lines shows its answer; badWhy labels the red box", () => {
  const p = load("valid-page.json");
  delete p.practice[0].examLine;
  delete p.practice[0].badLine;
  p.practice[1].badWhy = "no work shown";
  const html = renderPage(p, site());
  assert.match(html, /<p class="exam__label">Answer<\/p><p class="exam__line">0\.0726<\/p>/);
  assert.ok(html.includes("Not this (no work shown)"));
  assert.ok(!html.includes("Not this (arguments not labeled)"));
});

test("minDecimalsFor: 3 for probabilities, 4 significant figures for larger values", async () => {
  const { minDecimalsFor } = await import("../build/render.js");
  assert.equal(minDecimalsFor(0.13295332), 3);
  assert.equal(minDecimalsFor(0.29), 2);
  assert.equal(minDecimalsFor(664.4853627), 1);
  assert.equal(minDecimalsFor(119.2232735), 1);
  assert.equal(minDecimalsFor(32.75), 2);
  assert.equal(minDecimalsFor(4.8691444), 3);
  assert.equal(minDecimalsFor(22), 0);
  assert.equal(minDecimalsFor(1250.5), 0);
  assert.equal(minDecimalsFor(-2.0537489), 3);
});

const second = () => ({ ...load("valid-page.json"), slug: "fixture-second", title: "Second page", tasks: ["Calculator setup"] });

test("home links every published page in site.units order and no draft page", () => {
  const s = site({ units: [
    { n: 0, name: "Calculator basics", pages: ["fixture-second"] },
    { n: 2, name: "Unit 2: Probability", pages: ["fixture-binomcdf", "fixture-draft"] },
  ] });
  const html = renderHome(s, [load("valid-page.json"), load("draft-page.json"), second()]);
  const a = html.indexOf('href="./fixture-second/"');
  const b = html.indexOf('href="./fixture-binomcdf/"');
  assert.ok(a > -1 && b > -1 && a < b, "both published pages linked, in units order");
  assert.ok(!html.includes("fixture-draft/"));
});

test("find page lists every published page under its groups, no drafts", () => {
  const html = renderFindByTask(site(), [load("valid-page.json"), load("draft-page.json"), second()]);
  const prob = html.indexOf("<h2>I need a probability</h2>");
  const setup = html.indexOf("<h2>Calculator setup</h2>");
  assert.ok(prob > -1 && setup > prob, "groups in taskGroups order");
  // search after the first group heading: the sidebar also links every page
  const p1 = html.indexOf('href="../fixture-binomcdf/"', prob);
  const p2 = html.indexOf('href="../fixture-second/"', prob);
  assert.ok(p1 > prob && p1 < setup, "binomCdf under I need a probability");
  assert.ok(p2 > setup, "second page under Calculator setup");
  assert.ok(!html.includes("fixture-draft/"));
});

test("find page with nothing published says coming soon", () => {
  const html = renderFindByTask(site(), [load("draft-page.json")]);
  assert.match(html, /Coming soon/);
  assert.ok(!html.includes("<h2>I need a probability</h2>"));
});

const practiceOnly = () => ({ ...load("draft-page.json"), draft: undefined, practiceOnly: true });

test("practice-only page shows practice and says the walkthrough is coming, with no empty calculator", () => {
  const p = practiceOnly();
  const html = renderPage(p, site(), [p]);
  assert.match(html, /walkthrough for this page is coming/);
  assert.ok(html.includes('id="panel-practice"'));
  for (const s of ['id="panel-calc"', 'role="tab"', 'class="keystrip"', "static/screens/", "Step 1 of 0"]) {
    assert.ok(!html.includes(s), s);
  }
});

test("home doesn't promise key-by-key walkthroughs until a page has one", () => {
  const p = practiceOnly();
  const none = renderHome(site(), [p]);
  assert.ok(!none.includes("shows the keys one at a time"));
  assert.match(none, /walkthroughs are being added/);
  assert.ok(none.includes('href="./fixture-draft/"'));
  const some = renderHome(site(), [p, load("valid-page.json")]);
  assert.match(some, /shows the keys one at a time/);
  assert.equal(some.split("Practice only").length - 1, 1, "only the practice-only card is tagged");
});
