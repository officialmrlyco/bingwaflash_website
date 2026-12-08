import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (relPath) => fs.readFileSync(new URL(`../${relPath}`, import.meta.url), 'utf8');

const css = read('christmas-theme.css');
const js = read('christmas-theme.js');

const themedPages = [
  'index.html',
  'order/index.html',
  'clients/index.html',
  'privacy.html',
  'terms.html',
  'auth.html',
];

const excludedPages = [
  'rechargescanner/index.html',
  'download/index.html',
  'downloads/index.html',
];

test('christmas-theme assets and themed HTML pages contain zero Mojibake', () => {
  for (const [name, content] of [
    ['christmas-theme.css', css],
    ['christmas-theme.js', js],
    ...themedPages.map((p) => [p, read(p)]),
  ]) {
    assert.doesNotMatch(content, /(?:â€|Ã|\uFFFD)/, `${name} must not contain Mojibake`);
  }
});

test('christmas-theme CSS and JS are linked on intended pages and excluded from scanner/stubs', () => {
  for (const page of themedPages) {
    const html = read(page);
    assert.match(html, /christmas-theme\.css\?v=20261208-xmas2/, `${page} must include christmas-theme.css`);
    assert.match(html, /christmas-theme\.js\?v=20261208-xmas2/, `${page} must include christmas-theme.js`);
  }

  for (const page of excludedPages) {
    const html = read(page);
    assert.doesNotMatch(html, /christmas-theme\.(css|js)/, `${page} must not load christmas-theme assets`);
  }
});

test('christmas-theme.js enforces kill switch, route levels, exclusions, and lifecycle safeguards', () => {
  assert.match(js, /var\s+SEASONAL_CHRISTMAS_ENABLED\s*=\s*true/);
  assert.match(js, /\/rechargescanner/);
  assert.match(js, /level\s*=\s*"rich"/);
  assert.match(js, /prefers-reduced-motion:\s*reduce/);
  assert.match(js, /visibilitychange/);
  assert.match(js, /data-theme/);
  assert.match(js, /bf-xmas-ribbon/);
});

test('christmas-theme.js decorates profile avatar stage, checkout form, and both checkout popups safely', () => {
  assert.match(js, /bf-xmas-avatar-stage/);
  assert.match(js, /bf-xmas-santa-hat/);
  assert.match(js, /bf-xmas-holly/);
  assert.match(js, /bf-xmas-swag/);
  assert.match(js, /bf-xmas-card-garland/);
  assert.match(js, /order-form/);
  assert.match(js, /#stk-screen \.stk-modal-card/);
  assert.match(js, /#result-dialog \.result-card/);
});

test('christmas-theme.css avoids body::before and keeps overlays non-interactive and bounded', () => {
  assert.doesNotMatch(css, /body::before\s*\{/);
  assert.match(css, /#bf-snow-canvas\s*\{[^}]*pointer-events:\s*none/);
  assert.match(css, /\.bf-xmas-garland\s*\{[^}]*pointer-events:\s*none/);
  assert.match(css, /\.bf-xmas-garland\s*\{[^}]*overflow:\s*hidden/);
  assert.match(css, /\.bf-xmas-santa-hat\s*\{[^}]*pointer-events:\s*none/);
  assert.match(css, /\.bf-xmas-card-garland\s*\{[^}]*pointer-events:\s*none/);
  assert.match(css, /\[data-theme="dark"\]/);
  assert.match(css, /\[data-theme="light"\]/);
});
