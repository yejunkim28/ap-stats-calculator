#!/usr/bin/env node
// Builds a demo site from the test fixture into sample/ (gitignored), with
// plain placeholder screens, so the task-page layout can be tried before
// any real screenshots exist. Usage: npm run sample
import { mkdirSync, writeFileSync, copyFileSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { deflateSync, crc32 } from "node:zlib";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..");
const root = join(repo, "sample");
const slug = "fixture-binomcdf";

// A solid-color 320x240 PNG (the calculator's screen size).
function png(r, g, b) {
  const w = 320, h = 240;
  const row = Buffer.alloc(1 + w * 3);
  for (let x = 0; x < w; x++) row.set([r, g, b], 1 + x * 3);
  const raw = Buffer.concat(Array.from({ length: h }, () => row));
  const chunk = (type, data) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([Buffer.from(type), data])));
    return Buffer.concat([len, Buffer.from(type), data, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr.set([8, 2, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]);
}

rmSync(root, { recursive: true, force: true });
mkdirSync(join(root, "content/pages"), { recursive: true });
mkdirSync(join(root, "static/screens", slug), { recursive: true });
copyFileSync(join(repo, "tests/fixtures/valid-page.json"), join(root, "content/pages", `${slug}.json`));
writeFileSync(join(root, "content/site.json"), JSON.stringify({
  name: "TI-Nspire Guide (sample)",
  baseUrl: "http://localhost:4174",
  units: [{ n: 2, name: "Unit 2 (sample page, placeholder screens)", pages: [slug] }],
}, null, 2));
const shades = [[220, 230, 245], [190, 210, 240], [160, 190, 235], [130, 170, 230]];
shades.forEach(([r, g, b], i) => writeFileSync(join(root, "static/screens", slug, `${String(i).padStart(2, "0")}.png`), png(r, g, b)));

execFileSync(process.execPath, [join(repo, "build/build.mjs"), "--root", root], { stdio: "inherit" });
console.log(`Sample page: http://localhost:4174/${slug}/`);
