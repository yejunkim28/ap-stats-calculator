#!/usr/bin/env node
// Copy one procedure's captures into static/screens/<slug>/ as 00.png, 01.png, …
// Usage: node tools/ingest.mjs <captureFolder> <slug> [--force] [--root DIR]
import { readdirSync, statSync, mkdirSync, copyFileSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { join, extname, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const IMAGE = /\.(png|jpe?g|gif|bmp|webp|tiff?|heic)$/i;
const byName = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

// Captures in the order they were taken: by modification time, ties by name.
export function planIngest(files) {
  return files
    .filter((f) => IMAGE.test(f.name) && !f.name.startsWith("."))
    .sort((a, b) => a.mtimeMs - b.mtimeMs || byName.compare(a.name, b.name))
    .map((f, i) => ({ from: f.name, to: `${String(i).padStart(2, "0")}.png` }));
}

function pngSize(path) {
  const b = readFileSync(path);
  if (b.length < 24 || b.toString("latin1", 1, 4) !== "PNG") return null;
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}

function main(argv) {
  const args = [];
  let force = false;
  let root = process.cwd();
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--force") force = true;
    else if (argv[i] === "--root") root = resolve(argv[++i]);
    else args.push(argv[i]);
  }
  const [captureDir, slug] = args;
  if (!captureDir || !slug) {
    console.error("Usage: node tools/ingest.mjs <captureFolder> <slug> [--force]");
    process.exit(2);
  }

  const src = resolve(captureDir);
  const files = readdirSync(src).map((name) => ({ name, mtimeMs: statSync(join(src, name)).mtimeMs }));
  const plan = planIngest(files);
  if (plan.length === 0) {
    console.error(`No images found in ${src}`);
    process.exit(1);
  }

  const dest = join(root, "static/screens", slug);
  mkdirSync(dest, { recursive: true });
  const existing = readdirSync(dest).filter((f) => !f.startsWith("."));
  if (existing.length && !force) {
    console.error(`${dest} already has ${existing.length} file(s). Re-run with --force to replace them.`);
    process.exit(1);
  }
  for (const f of existing) rmSync(join(dest, f));

  const sizes = new Set();
  for (const { from, to } of plan) {
    const out = join(dest, to);
    if (extname(from).toLowerCase() === ".png") {
      copyFileSync(join(src, from), out);
    } else {
      // macOS `sips` converts other formats to PNG without extra installs.
      execFileSync("sips", ["-s", "format", "png", join(src, from), "--out", out], { stdio: "ignore" });
    }
    const size = pngSize(out);
    const label = size ? `${size.width}×${size.height}` : "unknown size";
    sizes.add(label);
    console.log(`${to}  ←  ${from}  (${label})`);
  }
  console.log(`\n${plan.length} screens into ${dest}`);
  if (sizes.size > 1) console.log(`Warning: images have different sizes: ${[...sizes].join(", ")}`);
  if (![...sizes].every((s) => s === "320×240")) console.log("Note: the TI-Nspire screen is 320×240. Check the images before continuing.");

  const pageFile = join(root, "content/pages", `${slug}.json`);
  if (existsSync(pageFile)) {
    const page = JSON.parse(readFileSync(pageFile, "utf8"));
    if (Array.isArray(page.steps) && page.steps.length === 0) {
      page.steps = Array.from({ length: plan.length - 1 }, () => ({ key: "?", say: "", goal: "" }));
      writeFileSync(pageFile, `${JSON.stringify(page, null, 2)}\n`);
      console.log(`Filled ${pageFile} with ${plan.length - 1} empty steps.`);
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
