import ts from 'typescript';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';

const configSource = readFileSync('src/config.ts', 'utf8');
function moduleUrl(source) {
  const code = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
  return `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`;
}
function configModule(env) {
  return moduleUrl(configSource.replace('import.meta.env', JSON.stringify(env)));
}

const fallbackCheckout = 'https://pay.kiwify.com/LVspzG6';
const checkoutCases = [
  ['', fallbackCheckout],
  ['INSERIR_LINK_REAL_DA_KIWIFY', fallbackCheckout],
  ['https://example.com/pay', fallbackCheckout],
  ['http://pay.kiwify.com.br/code', fallbackCheckout],
  ['https://kiwify.com.br.evil.test/pay', fallbackCheckout],
  ['https://kiwify.com.br@evil.test/pay', fallbackCheckout],
  ['https://user:secret@pay.kiwify.com.br/code', fallbackCheckout],
  ['https://pay.kiwify.com.br:8443/code', fallbackCheckout],
  ['https://pay.kiwify.com.br/approved', 'https://pay.kiwify.com.br/approved'],
];
for (const [url, expected] of checkoutCases) {
  const mod = await import(configModule({ VITE_KIWIFY_CHECKOUT_URL: url }));
  assert.equal(mod.config.checkout, expected, `Checkout allowlist failed for ${url}`);
  if (!expected) assert.equal(mod.getCheckoutUrl('?utm_source=test'), null);
}
const env = {
  VITE_KIWIFY_CHECKOUT_URL: 'https://pay.kiwify.com.br/approved?affiliate=kept&utm_source=checkout',
  VITE_META_PIXEL_ID: '1234567890',
  VITE_VSL_VIDEO_URL: '/videos/christmas.mp4',
  VITE_VSL_CAPTIONS_URL: 'https://media.example.com/christmas.en.vtt',
};
const configuredUrl = configModule(env);
const configured = await import(configuredUrl);
const destination = new URL(configured.getCheckoutUrl('?utm_source=visitor&utm_campaign=Christmas+fun&fbclid=click-id&secret=never-copy&redirect=https://evil.test'));
assert.equal(destination.searchParams.get('affiliate'), 'kept');
assert.equal(destination.searchParams.get('utm_source'), 'checkout');
assert.equal(destination.searchParams.get('utm_campaign'), 'Christmas fun');
assert.equal(destination.searchParams.get('fbclid'), 'click-id');
assert(!destination.searchParams.has('secret'));
assert(!destination.searchParams.has('redirect'));
assert.equal(configured.config.video, '/videos/christmas.mp4');
assert.equal(configured.config.captions, 'https://media.example.com/christmas.en.vtt');
for (const value of ['javascript:alert(1)', '//evil.test/video.mp4', '/\\evil.test/video.mp4', 'http://media.example.com/video.mp4']) {
  const mod = await import(configModule({ VITE_VSL_VIDEO_URL: value, VITE_VSL_CAPTIONS_URL: value }));
  assert.equal(mod.config.video, '/videos/family-christmas-coloring.mp4');
  assert.equal(mod.config.captions, null);
}
const { product } = configured;
assert.equal(product.price, 18);
assert.equal(product.currency, 'USD');
assert.equal(product.formattedPrice, 'US$18');
assert.equal(product.mainCount, 100);
assert.equal(product.bonusCount, 20);
assert.equal(product.totalCount, product.mainCount + product.bonusCount);

// Exercise real tracking code with browser stubs; no Meta script or network request runs.
const pixelSource = readFileSync('src/pixel.ts', 'utf8');
const originalGlobals = Object.fromEntries(['window', 'document', 'localStorage'].map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
let storedConsent = null;
let storageFails = false;
const scripts = [];
Object.defineProperties(globalThis, {
  window: { configurable: true, writable: true, value: { location: { search: '' } } },
  document: { configurable: true, writable: true, value: { createElement: () => ({}), head: { append: script => scripts.push(script) } } },
  localStorage: { configurable: true, writable: true, value: {
    getItem: () => { if (storageFails) throw new Error('Storage unavailable'); return storedConsent; },
    setItem: (_key, value) => { if (storageFails) throw new Error('Storage unavailable'); storedConsent = value; },
  } },
});
function resetBrowser(consent = null, failStorage = false) {
  storedConsent = consent;
  storageFails = failStorage;
  scripts.length = 0;
  delete window.fbq;
  delete window._fbq;
  delete window.__christmasPixelInitialized;
}
function importPixel(name, configUrl = configuredUrl) {
  return import(`${moduleUrl(pixelSource.replace("'./config'", JSON.stringify(configUrl)))}#${name}`);
}
const expectedParameters = {
  value: 18,
  currency: 'USD',
  content_ids: ['christmas-kids-bundle'],
  content_type: 'product',
};
try {
  resetBrowser();
  const pixelModule = await importPixel('new-visitor');
  pixelModule.enablePixel();
  pixelModule.enablePixel();
  assert.equal(scripts.length, 1, 'Only one Meta script per document');
  assert.equal(scripts[0].async, true, 'Meta script is asynchronous');
  assert.equal(window.fbq.queue.filter(args => args[0] === 'init').length, 1, 'Only one Pixel initialization');
  const initialEvents = window.fbq.queue.filter(args => args[0] === 'track');
  assert.equal(initialEvents.filter(args => args[1] === 'PageView').length, 1);
  assert.equal(initialEvents.filter(args => args[1] === 'ViewContent').length, 1);
  const pageView = initialEvents.find(args => args[1] === 'PageView');
  const viewContent = initialEvents.find(args => args[1] === 'ViewContent');
  assert.deepEqual(pageView[2], {});
  assert.deepEqual(viewContent[2], expectedParameters);
  assert(pageView[3].eventID && viewContent[3].eventID);
  assert.notEqual(pageView[3].eventID, viewContent[3].eventID);

  pixelModule.trackCheckout();
  pixelModule.trackCheckout();
  const checkoutEvents = window.fbq.queue.filter(args => args[0] === 'track' && args[1] === 'InitiateCheckout');
  assert.equal(checkoutEvents.length, 2, 'One InitiateCheckout per click');
  for (const event of checkoutEvents) {
    assert.deepEqual(event[2], expectedParameters);
    assert(event[3].eventID);
  }
  assert.equal(new Set(checkoutEvents.map(event => event[3].eventID)).size, 2, 'Unique ID per checkout click');
  assert(!window.fbq.queue.some(args => args[1] === 'Purchase'));

  pixelModule.revokePixel();
  assert.equal(storedConsent, 'no', 'Withdrawal persists the legacy opt-out value');
  assert.equal(window.fbq.queue.at(-1)[0], 'consent');
  assert.equal(window.fbq.queue.at(-1)[1], 'revoke');
  const queueLengthAfterRevoke = window.fbq.queue.length;
  pixelModule.trackCheckout();
  pixelModule.enablePixel();
  assert.equal(window.fbq.queue.length, queueLengthAfterRevoke, 'Withdrawal suppresses all subsequent events');

  resetBrowser('no');
  const declinedPixel = await importPixel('persisted-opt-out');
  declinedPixel.enablePixel();
  declinedPixel.trackCheckout();
  assert.equal(scripts.length, 0, 'Persisted opt-out prevents script loading on reload');
  assert.equal(window.fbq, undefined, 'Persisted opt-out prevents every Pixel call on reload');

  resetBrowser(null, true);
  const resilientPixel = await importPixel('storage-failure');
  resilientPixel.enablePixel();
  resilientPixel.trackCheckout();
  assert.equal(scripts.length, 1, 'Storage read failure does not break initialization');
  resilientPixel.revokePixel();
  const queueAfterFailedPersistence = window.fbq.queue.length;
  resilientPixel.trackCheckout();
  assert.equal(window.fbq.queue.length, queueAfterFailedPersistence, 'In-memory opt-out survives storage write failure');

} finally {
  for (const [key, descriptor] of Object.entries(originalGlobals)) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else delete globalThis[key];
  }
}

const html = readFileSync('dist/index.html', 'utf8');
for (const match of html.matchAll(/(?:src|href)="(\.\/[^"#]+)"/g)) {
  assert(existsSync(`dist/${match[1].slice(2)}`), `Missing ${match[1]}`);
}
assert(html.includes('lang="en-US"'));
assert(html.includes('name="description"'));
assert(html.includes('property="og:title"'));
for (const file of ['robots.txt', 'sitemap.xml', 'favicon.ico', 'favicon.svg']) assert(existsSync(`dist/${file}`));
assert(readdirSync('dist/assets').some(file => file.endsWith('.js')));
assert(readdirSync('dist/assets').some(file => file.endsWith('.css')));

function sources(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? sources(`${directory}/${entry.name}`) : /\.(tsx|css)$/.test(entry.name) ? [`${directory}/${entry.name}`] : []);
}
const uiSource = sources('src').map(file => readFileSync(file, 'utf8')).join('\n');
const ids = new Set([...uiSource.matchAll(/id="([^"\s]+)"/g)].map(match => match[1]));
for (const match of uiSource.matchAll(/href="#([^"\s]+)"/g)) assert(ids.has(match[1]), `Missing section ${match[1]}`);
for (const match of uiSource.matchAll(/["'](\/(?:images|previews)\/[^"']+\.(?:webp|avif|png|jpe?g|svg))["']/g)) {
  assert(existsSync(`dist${match[1]}`), `Missing image ${match[1]}`);
}
assert(!/fbq\??\.?(?:\(|\s*\()\s*['"]track['"]\s*,\s*['"]Purchase['"]/.test(uiSource));
console.log('PASS: checkout allowlist, safe attribution, VSL source validation, 100+20 offer, opt-out-aware Pixel tracking, unique event IDs, metadata, assets and internal links.');
