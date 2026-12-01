const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { createHash } = require('node:crypto');
const html = readFileSync(`${__dirname}/index.html`, 'utf8');
const original = readFileSync(`${__dirname}/comparacao.html`, 'utf8');

test('keeps the exact headline, subheadline, bonus names, covers and original anchors', () => {
  for (const pattern of [/<h1>.*?<\/h1>/s, /<p class="subtitle">.*?<\/p>/s]) {
    assert.equal(html.match(pattern)[0], original.match(pattern)[0]);
  }
  const titles = text => [...text.matchAll(/<div class="bonus-body"><h3>(.*?)<\/h3>/g)].map(m => m[1]);
  assert.deepEqual(titles(html), titles(original));
  assert.equal(titles(html).length, 6);
  for (let n = 20; n <= 25; n++) assert.ok(html.includes(`assets/optimized/${n}-480.webp`));
  for (const price of ['R$ 97,00','R$ 47,00','R$ 27,00','R$ 37,00','R$ 67,00','R$ 312,00']) assert.ok(html.includes(price));
});

test('only the offer CTA opens checkout; other CTAs anchor to the offer', () => {
  const links = [...html.matchAll(/<a class="cta"[^>]+>/g)].map(m => m[0]);
  assert.equal(links.length, 4);
  const checkout = links.filter(link => link.includes('data-tmt-checkout'));
  assert.equal(checkout.length, 1);
  assert.ok(checkout[0].includes('data-checkout="oferta-principal"'));
  assert.equal(links.filter(link => link.includes('href="#oferta"') && link.includes('data-scroll-offer')).length, 3);
  const hero = html.match(/<section class="hero".*?<\/section>/s)[0];
  assert.ok(hero.includes('R$ 10,00') && hero.includes('Total: R$ 10,99'));
  assert.match(html, /<a class="cta"[^>]*data-checkout="oferta-principal"[^>]*>.*?<\/a><div class="guarantee-inline">/s);
});

test('removes video, retired sections, expired date, and keeps six collapsed FAQs', () => {
  assert.doesNotMatch(html, /<video|video-frame|colecao-natal\.mp4|OFERTA DE NATAL ATÉ|data-tmt-page-block="(?:publico|historia|acesso|garantia)"/);
  assert.equal((html.match(/<details>/g) || []).length, 6);
  assert.doesNotMatch(html, /<details[^>]+open/);
  assert.equal((html.match(/data-tmt-pixel=/g) || []).length, 1);
  assert.ok(html.includes('003231df-1a87-4158-baf0-1d83b076f837'));
  assert.ok(original.includes('<video'));
});

test('reuses all product examples, only three existing testimonials, and does not fire Purchase', () => {
  for (let n = 1; n <= 14; n++) assert.ok(html.includes(`assets/optimized/${n}-480.webp`));
  for (const n of [15,16,19]) assert.ok(html.includes(`assets/optimized/${n}-480.webp`));
  for (const n of [17,18]) assert.ok(!html.includes(`assets/optimized/${n}-480.webp`));
  const js = readFileSync(`${__dirname}/adlow.js`, 'utf8');
  assert.doesNotMatch(js, /Purchase|\.lead\(|\.addToCart\(/);
  assert.equal(createHash('sha256').update(js).digest('hex'), 'e3449fcd648cee3e2d452c400f1b2c0f72c0116265ce34e7b606afc1fad441cf');
});
