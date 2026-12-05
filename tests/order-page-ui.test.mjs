import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const page = fs.readFileSync(new URL('../order/index.html', import.meta.url), 'utf8');

// Public checkout must use the public mirror. A private Firestore read here is
// denied to customers and can regress into the old endless loading screen.
test('order page has a public-only data path and a boot escape hatch', () => {
  assert.match(page, /doc\(db, "publicAgents", username\)/);
  assert.doesNotMatch(page, /doc\(db, "agents",/);
  assert.match(page, /agentProfile\?\.phoneNumber/);
  assert.doesNotMatch(page, /agentProfile\?\.siteLinkContactPhone/);
  assert.match(page, /__orderBootTimer = setTimeout/);
  assert.match(page, /window\.retryOrderPage/);
  assert.match(page, /withTimeout\(getDoc/);
});

// These labels are customer-facing contract text: they explain the handoff
// without claiming that a payment confirmation means product execution.
test('order page uses centered popup overlays with stage progress and details', () => {
  assert.match(page, /id="stk-order-details"/);
  assert.match(page, /data-stage="initiating"/);
  assert.match(page, /border-radius: 22px/);
  assert.match(page, /class="toast-region"/);
  assert.doesNotMatch(page, /window\.alert\(/);
});

// Offer cards must balance in a rigid 50/50 two-column grid on desktop,
// branching long titles into 2 lines rather than blowing out column width.
test('offer cards enforce 50/50 column grid and branch long titles across lines', () => {
  assert.match(page, /grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(page, /-webkit-line-clamp:\s*2/);
  assert.match(page, /line-clamp:\s*2/);
  assert.match(page, /overflow-wrap:\s*break-word/);
});

test('a previous subscription pause clears when Online Mode becomes free', () => {
  // Execute the real order gate without booting Firebase or sending an order.
  const gateSource = page.slice(page.indexOf('function siteLinkMode('), page.indexOf('function resumeOrderPage('));
  const gate = vm.runInNewContext(`${gateSource}\nsiteLinkGate`, { tsMillis: (value) => value || 0 });
  const agent = {
    webOrdersOn: true, phoneNumber: '0712345678', siteLinkMode: 'SERVER',
    siteLinkHealth: 'PAUSED', siteLinkPauseReason: 'SERVER_SUBSCRIPTION_EXPIRED',
  };
  const free = { configured: true, server: { price: 0 }, maxPending: 5 };
  assert.equal(gate(agent, free).ok, true);
  assert.equal(gate({ ...agent, adminWebOrdersDisabled: true }, free).ok, false);
  assert.equal(gate({ ...agent, webOrdersOn: false }, free).ok, false);
  assert.equal(gate({ ...agent, siteLinkServerPending: 5 }, free).ok, false);
  assert.equal(gate({ ...agent, siteLinkPauseReason: '' }, free).ok, false);
  assert.equal(gate(agent, { ...free, server: { price: 70 } }).ok, false);
});
