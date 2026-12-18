#!/usr/bin/env node
// Build: validate every page, then render the site into dist/.
// Usage: node build/build.mjs [--root DIR]   (DIR holds content/ and static/; default: repo)
import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync, rmSync, cpSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { validatePage } from "./validate.js";
import { renderPage, renderHome, renderFindByTask, render404, renderSitemap, renderRobots } from "./render.js";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const rootArg = args.indexOf("--root");
const root = rootArg === -1 ? repo : args[rootArg + 1];

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

function countScreens(slug) {
  const dir = join(root, "static/screens", slug);
  if (!existsSync(dir)) return 0;
  return readdirSync(dir).filter((f) => /^\d{2}\.png$/.test(f)).length;
}

function loadPages() {
  const dir = join(root, "content/pages");
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => ({ file: f, page: readJson(join(dir, f)) }));
}

function validateSite(site, pages) {
  const errors = [];
  const slugs = new Set(pages.map((p) => p.slug));
  const listed = new Set();
  for (const u of site.units ?? []) {
    for (const s of u.pages ?? []) {
      if (!slugs.has(s)) errors.push(`site.json: unit ${u.n} lists "${s}" but content/pages/${s}.json doesn't exist`);
      if (listed.has(s)) errors.push(`site.json: "${s}" is listed twice`);
      listed.add(s);
    }
  }
  for (const p of pages) {
    if (!listed.has(p.slug)) errors.push(`${p.slug}: not listed in any unit in site.json`);
    const u = (site.units ?? []).find((x) => x.pages?.includes(p.slug));
    if (u && u.n !== p.unit) errors.push(`${p.slug}: unit is ${p.unit} but site.json lists it under unit ${u.n}`);
  }
  return errors;
}

const site = readJson(join(root, "content/site.json"));
const entries = loadPages();
const errors = [];
for (const { file, page } of entries) {
  if (file !== `${page.slug}.json`) errors.push(`${file}: slug "${page.slug}" doesn't match the file name`);
  errors.push(...validatePage(page, { screenCount: countScreens(page.slug), taskGroups: site.taskGroups }));
}
const pages = entries.map((e) => e.page);
errors.push(...validateSite(site, pages));

if (errors.length) {
  console.error(`Build failed with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  ${e}`);
  process.exit(1);
}

const dist = join(root, "dist");
rmSync(dist, { recursive: true, force: true });
const write = (rel, text) => {
  const path = join(dist, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
};

const live = pages.filter((p) => !p.draft);
for (const page of live) write(`${page.slug}/index.html`, renderPage(page, site, pages));
write("index.html", renderHome(site, pages));
write("find/index.html", renderFindByTask(site, pages));
write("404.html", render404(site, pages));
write("sitemap.xml", renderSitemap(site, pages));
write("robots.txt", renderRobots(site));
write(".nojekyll", "");
cpSync(join(repo, "src"), join(dist, "assets"), { recursive: true });
const staticDir = join(root, "static");
if (existsSync(staticDir)) cpSync(staticDir, join(dist, "static"), { recursive: true });

const drafts = pages.length - live.length;
console.log(`Built ${live.length} page(s) (${drafts} draft(s) skipped) into ${dist}`);
