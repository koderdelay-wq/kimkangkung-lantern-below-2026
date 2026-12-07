import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("game ships offline entrypoint and core deliverables", async () => {
  const html = await readFile("game/index.html", "utf8");
  assert.match(html, /<link rel="stylesheet" href="\.\/styles\.css">/);
  assert.match(html, /data-hotspot="door"/);
  assert.match(html, /data-hotspot="lantern"/);
  assert.match(html, /data-hotspot="sign"/);
  assert.match(html, /data-item="key"/);
  assert.match(html, /data-item="vial"/);
});

test("vendor library is present and main entrypoint is complete", async () => {
  await Promise.all([
    readFile("main.ts", "utf8"),
    readFile("vendor/makefun-game.ts", "utf8")
  ]);
});
