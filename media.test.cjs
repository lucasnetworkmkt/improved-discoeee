const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, existsSync, statSync } = require('node:fs');
const { resolve } = require('node:path');

test('all HTML and CSS local resources exist at the paths used by the page', () => {
  const missing = new Set();
  function check(value) {
    if (!value || /^(?:https?:|data:|#|\/)/.test(value)) return;
    const path = decodeURIComponent(value.split(/[?#]/)[0]);
    if (!existsSync(resolve(__dirname, path))) missing.add(path);
  }
  for (const file of ['index.html', 'privacidade.html']) {
    const html = readFileSync(resolve(__dirname, file), 'utf8');
    for (const match of html.matchAll(/\b(?:src|href|poster|data-full-src)="([^"]+)"/g)) check(match[1]);
    for (const match of html.matchAll(/\bsrcset="([^"]+)"/g)) {
      for (const item of match[1].split(',')) check(item.trim().split(/\s+/)[0]);
    }
  }
  const css = readFileSync(resolve(__dirname, 'style.css'), 'utf8');
  for (const match of css.matchAll(/url\(['"]?([^'"\)]+)['"]?\)/g)) check(match[1]);
  assert.deepEqual([...missing], [], 'Missing published assets');
});

test('the VSL is a real MP4 file, not an error page', () => {
  const path = resolve(__dirname, 'assets/colecao-natal.mp4');
  assert.ok(existsSync(path), 'VSL missing');
  assert.ok(statSync(path).size > 1000000, 'Unexpected video size');
  assert.equal(readFileSync(path).subarray(4, 8).toString(), 'ftyp');
});
