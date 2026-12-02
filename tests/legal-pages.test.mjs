import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const privacyHtml = fs.readFileSync(new URL('../privacy.html', import.meta.url), 'utf8');
const termsHtml = fs.readFileSync(new URL('../terms.html', import.meta.url), 'utf8');

function checkPageStructure(html, name) {
  // Keep UTF-8 clean without Mojibake or replacement characters.
  assert.doesNotMatch(html, /(?:â€|Ã|\uFFFD)/, `${name} must not contain Mojibake`);

  // Opening <script> tag must precede the TOC listener so raw JS never renders as body text.
  assert.match(
    html,
    /<script>\s*document\.querySelectorAll\(['"]\.toc-list a['"]\)/,
    `${name} must open <script> before the TOC listener`
  );

  // Every TOC anchor must point to an existing element ID on the page.
  const tocLinks = [...html.matchAll(/class="toc-list"[\s\S]*?<\/ul>/g)][0]?.[0] || '';
  const hrefs = [...tocLinks.matchAll(/href="#([a-zA-Z0-9_-]+)"/g)].map(m => m[1]);
  assert.ok(hrefs.length > 0, `${name} must have TOC links`);
  for (const id of hrefs) {
    assert.ok(
      html.includes(`id="${id}"`),
      `${name} TOC anchor #${id} must match an element id`
    );
  }

  assert.match(html, /Last updated December 2, 2026/, `${name} must show December 2, 2026 date`);
}

test('privacy.html preserves anchors, formatting, and includes December 2026 disclosures', () => {
  checkPageStructure(privacyHtml, 'privacy.html');

  assert.ok(privacyHtml.includes('id="account-deletion"'), 'privacy.html must preserve #account-deletion anchor');
  assert.ok(privacyHtml.includes('We do not sell or rent personal data.'), 'privacy.html must keep no-sale statement');

  const requiredTerms = [
    'Bingwa Flash Lite',
    'Resend',
    'https://resend.com/legal/privacy-policy',
    'Unsubscribe',
    'marketer@bingwaflash.co.ke',
    'express opt-in consent',
    'Offer Mixer',
    'Official Offer',
    'promo-code',
    'masked',
    'bot conversation'
  ];
  for (const phrase of requiredTerms) {
    assert.ok(privacyHtml.includes(phrase), `privacy.html missing expected disclosure: ${phrase}`);
  }
});

test('terms.html preserves anchors, formatting, and includes December 2026 disclosures', () => {
  checkPageStructure(termsHtml, 'terms.html');

  const requiredTerms = [
    'Bingwa Flash Lite',
    'Offer Mixer',
    'Official Offer',
    'Promo codes',
    'multi-device',
    'validation',
    'Unsubscribe',
    'opt-in'
  ];
  for (const phrase of requiredTerms) {
    assert.ok(termsHtml.includes(phrase), `terms.html missing expected disclosure: ${phrase}`);
  }
});
