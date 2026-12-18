#!/usr/bin/env node
// Tiny static server for previewing dist/ locally. No dependencies.
// Usage: node tools/serve.mjs [dir=dist] [port=4173]
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, normalize, extname, resolve } from "node:path";

const dir = resolve(process.argv[2] ?? "dist");
const port = Number(process.argv[3] ?? 4173);
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".png": "image/png", ".svg": "image/svg+xml", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8",
};

createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let path = normalize(join(dir, url));
  if (!path.startsWith(dir)) { res.writeHead(403).end(); return; }
  try {
    if ((await stat(path)).isDirectory()) path = join(path, "index.html");
    const body = await readFile(path);
    res.writeHead(200, { "content-type": TYPES[extname(path)] ?? "application/octet-stream" }).end(body);
  } catch {
    // Read the 404 page before writing any header, so a missing 404.html
    // still gets a plain 404 instead of crashing the server.
    const page = await readFile(join(dir, "404.html")).catch(() => null);
    if (page) res.writeHead(404, { "content-type": TYPES[".html"] }).end(page);
    else res.writeHead(404, { "content-type": TYPES[".txt"] }).end("Not found");
  }
}).listen(port, "127.0.0.1", () => console.log(`Serving ${dir} at http://localhost:${port}/`));
