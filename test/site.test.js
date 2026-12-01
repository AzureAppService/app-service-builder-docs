const assert = require("node:assert/strict");
const { readdir, readFile } = require("node:fs/promises");
const { test } = require("node:test");
const { pathToFileURL } = require("node:url");
const [latest] = require("../versions.json");

const output = new URL("../build/", pathToFileURL(__filename));
const read = (path) => readFile(new URL(path, output), "utf8");

test("publishes stable and Next pages with sidebar navigation", async () => {
  const [stable, next] = await Promise.all([
    read("docs/overview/index.html"),
    read("docs/next/overview/index.html"),
  ]);
  assert.ok(stable.includes(`Version: ${latest}`));
  assert.match(stable, /href="\/docs\/content\/"/);
  assert.match(next, /Version: Next/);
  assert.match(next, /href="\/docs\/next\/content\/"/);
});

test("links to docs and changelog and generates a local search index", async () => {
  const [home, changelog, files] = await Promise.all([
    read("index.html"),
    read("changelog/index.html"),
    readdir(output),
  ]);
  assert.match(home, /href="\/docs\/overview\/"/);
  assert.match(home, /href="\/changelog\/"/);
  assert.match(changelog, /A repeatable release workflow/);
  const index = files.find((file) => /^search-index.*\.json$/.test(file));
  assert.ok(index, "production build must include a local search index");
  assert.match(await read(index), /Content and navigation/);
});
