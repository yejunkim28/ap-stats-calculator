import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawn } from "node:child_process";

const serve = new URL("../tools/serve.mjs", import.meta.url).pathname;

function start(dir, port) {
  const child = spawn(process.execPath, [serve, dir, String(port)], { stdio: ["ignore", "pipe", "pipe"] });
  return new Promise((resolve, reject) => {
    child.stdout.once("data", () => resolve(child));
    child.once("exit", (code) => reject(new Error(`server exited ${code}`)));
  });
}

test("missing file with no 404.html: answers 404 and keeps running", async () => {
  const dir = mkdtempSync(join(tmpdir(), "nspire-serve-"));
  writeFileSync(join(dir, "index.html"), "<p>home</p>");
  const port = 4300 + Math.floor(Math.random() * 500);
  const child = await start(dir, port);
  try {
    const miss = await fetch(`http://127.0.0.1:${port}/nope/`);
    assert.equal(miss.status, 404);
    const home = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(home.status, 200);
    assert.equal(await home.text(), "<p>home</p>");
  } finally {
    child.kill();
    rmSync(dir, { recursive: true });
  }
});
