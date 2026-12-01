const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');

function run(search, gpc = false) {
  const links = [{ href: 'https://pay.lowify.com.br/checkout.php?product_id=Gz41NQ' }];
  let ready;
  const calls = [];
  const window = { addEventListener(name, fn) { assert.equal(name, 'tmtconversionready'); ready = fn; } };
  runInNewContext(readFileSync(`${__dirname}/adlow.js`, 'utf8'), {
    URL, URLSearchParams, location: { search }, navigator: { globalPrivacyControl: gpc },
    document: { querySelectorAll: () => links }, window
  });
  window.TMTConversion = { setAnalytics: value => calls.push(value) };
  ready();
  return { url: new URL(links[0].href), calls };
}

test('passes campaign values to the original checkout without forwarding personal query fields', () => {
  const { url, calls } = run('?utm_source=ig&utm_medium=paid_social&tmt_campaign=123&tmt_adset=456&tmt_ad=789&email=private%40example.com&resposta=texto');
  assert.equal(url.origin + url.pathname, 'https://pay.lowify.com.br/checkout.php');
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    product_id: 'Gz41NQ', utm_source: 'ig', utm_medium: 'paid_social',
    tmt_campaign: '123', tmt_adset: '456', tmt_ad: '789'
  });
  assert.deepEqual(calls, [true]);
});

test('ignores unexpanded templates and obvious personal values; honors GPC', () => {
  const { url, calls } = run('?utm_source={{site_source_name}}&utm_campaign=private%40example.com&tmt_campaign={{campaign.id}}&utm_content=123.456.789-00', true);
  assert.deepEqual(Object.fromEntries(url.searchParams), { product_id: 'Gz41NQ' });
  assert.deepEqual(calls, [false]);
});

test('installs one main pixel and marks seven TSL sections in order', () => {
  const html = readFileSync(`${__dirname}/index.html`, 'utf8');
  assert.equal((html.match(/data-tmt-pixel=/g) || []).length, 1);
  assert.ok(html.includes('data-tmt-page="0a4cead690d04a81bec5ee5235c89e77"'));
  assert.deepEqual([...html.matchAll(/<section[^>]*data-tmt-page-block="([^"]+)"/g)].map(m => m[1]),
    ['hero','moldes','montagem','prova_social','bonus','oferta','proposito']);
  assert.equal((html.match(/data-tmt-checkout /g) || []).length, 4);
});

test('checkout links remain usable if the AdLow SDK never loads', () => {
  const link = { href: 'https://pay.lowify.com.br/checkout.php?product_id=Gz41NQ' };
  runInNewContext(readFileSync(`${__dirname}/adlow.js`, 'utf8'), {
    URL, URLSearchParams, location: { search: '?utm_source=ig&tmt_ad=123' },
    navigator: {}, document: { querySelectorAll: () => [link] },
    window: { addEventListener() {} }
  });
  assert.equal(new URL(link.href).searchParams.get('product_id'), 'Gz41NQ');
  assert.equal(new URL(link.href).searchParams.get('tmt_ad'), '123');
});
