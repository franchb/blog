// Run after the static build. Exercise the actual links readers will follow.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const read = path => readFileSync(`dist${path}index.html`, "utf8");
const series = read("/advent-of-code-2026/");
const urls = readdirSync("dist/posts")
  .filter(slug => /^advent-of-code-2026-lean-day-\d+-/.test(slug))
  .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
  .map(slug => `/posts/${slug}/`);

function links(html, match) {
  return Array.from(html.matchAll(/<a\s[^>]*>/g), m => m[0])
    .filter(tag => tag.includes(match))
    .map(tag => tag.match(/\bhref="([^"]+)"/)?.[1]);
}

test("The index and every picker follow the published puzzle order", () => {
  assert.ok(urls.length > 0);
  assert.deepEqual(links(series, "data-visit-key"), urls);
  const rows = links(series, 'class="entry ');
  assert.deepEqual(rows, urls);
  for (const url of urls) {
    const article = read(url);
    assert.deepEqual(links(article, "data-visit-key"), urls, url);
    assert.deepEqual(links(article, 'aria-current="page"'), [url], url);
  }
});

test("Previous and next links stay in the series and stop at its ends", () => {
  for (const [i, url] of urls.entries()) {
    const article = read(url);
    assert.deepEqual(
      links(article, 'rel="prev"'),
      urls.slice(Math.max(i - 1, 0), i),
      url
    );
    assert.deepEqual(
      links(article, 'rel="next"'),
      urls.slice(i + 1, i + 2),
      url
    );
  }
});

test("Each example link lands on the illustration in its article", () => {
  const targets = urls.flatMap(url => {
    const figure = read(url).match(/<figure\b[^>]*class="proof [^>]*>/)?.[0];
    if (!figure) return [];
    const id = figure.match(/\bid="([^"]+)"/)?.[1];
    assert.ok(id, `Missing illustration ID in ${url}`);
    return [url + "#" + id];
  });
  assert.ok(targets.length > 0);
  assert.deepEqual(links(series, 'class="example '), targets);
});
