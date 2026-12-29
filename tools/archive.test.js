const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { spawnSync } = require("node:child_process");
const { resolve } = require("node:path");

const root = resolve(__dirname, "..");

test("the retired generator stops without directing edits to an old site", () => {
  const result = spawnSync(process.execPath, ["tools/build-showcase.js"], {
    cwd: root,
    encoding: "utf8",
  });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /https:\/\/alfin\.ai\.id\//);
  assert.doesNotMatch(result.stderr, /porto-alfindigital-com/);
});

test("the page and sync script contain no direct phone or email link", () => {
  for (const file of ["index.html", "tools/sync-porto.js"]) {
    const source = readFileSync(resolve(root, file), "utf8");
    assert.ok(!/(?:wa\.me\/\+?\d|whatsapp\.com\/send\?phone=|mailto:|tel:\+?\d)/i.test(source), file);
  }
});
