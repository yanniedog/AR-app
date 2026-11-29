// Verify the selected offer against an immutable publication capture. Candidate
// builds also pin the app to that publication; release audits require the live
// ANZ disclosure to match the same selected term and payment frequency.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = 'explorer-out/anz-selected-rate';
fs.mkdirSync(out, { recursive: true });
const fixturePath = path.resolve(here, '../../test-support/selected-rate/28.json');
const fixture = JSON.parse(fs.readFileSync(fixturePath, 'utf8'));
const matches = fixture.core.sections.TD.rates.filter(row =>
  row.provider === 'ANZ' && row.term === 'P2M' && row.interest_payment === 'monthly');
assert.equal(matches.length, 1, 'Pinned ANZ two-month monthly offer must be uniquely identified');
const row = matches[0];
const expected = (Number(row.rate) * 100).toFixed(2) + '%';
const key = row.product_key;
const productName = row.product_name;
const rateIndex = row.rate_index;
const pinnedPublication = process.env.PINNED_SELECTED_RATE_PUBLICATION === '1';
assert.equal(expected, '1.75%', 'Pinned ANZ selected offer changed unexpectedly');

let live = { status: 'not-requested' };
if (process.env.CHECK_LIVE_ANZ_DISCLOSURE === '1') try {
  const id = '2d41a5d3-0c8d-d5e9-cadc-195410627e08';
  const disclosure = execFileSync('curl', ['--fail', '--silent', '--show-error', '--retry', '2',
    '--max-time', '30', '--header', 'x-v: 7', '--header', 'Accept: application/json',
    'https://api.anz/cds-au/v1/banking/products/' + id], { encoding: 'utf8' });
  const { data } = JSON.parse(disclosure);
  const liveMatches = data.depositRates.filter(item =>
    item.additionalInfo === '2-3 Months, Monthly Interest' &&
    item.additionalValue === 'P2M' && item.applicationFrequency === 'P1M' &&
    item.applicationType === 'PERIODIC' && item.depositRateType === 'FIXED' &&
    item.tiers?.length === 1 && item.tiers[0].name === 'Term' &&
    item.tiers[0].minimumValue === '2' && item.tiers[0].maximumValue === '3' &&
    item.tiers[0].unitOfMeasure === 'MONTH');
  assert.equal(liveMatches.length, 1, 'Live ANZ two-month monthly offer must be uniquely identified');
  live = { status: 'available', product: data.name,
    expected: (Number(liveMatches[0].rate) * 100).toFixed(2) + '%', offer: liveMatches[0] };
  if (!pinnedPublication) {
    assert.equal(live.product, productName, 'Live ANZ product name does not match the selected product');
    assert.equal(live.expected, expected, 'Selected offer rate does not match ANZ disclosure');
  }
} catch (error) {
  live = { status: 'unavailable', error: String(error?.message ?? error) };
  if (process.env.REQUIRE_LIVE_ANZ_DISCLOSURE === '1') throw error;
}
const termSteps = ['terms-upper', 'terms-middle', 'terms-lower'];
const script = [{ launch: true }, { open: '/product/' + encodeURIComponent(key) + '?ri=' + rateIndex },
  { waitFor: { text: expected }, timeout: 20000, name: 'offer' },
  // Keep adjacent captures overlapping. A full swipe can skip the details panel.
  ...termSteps.map(name => ({ scroll: 'down', scrollFraction: 0.18, name }))];
const file = path.join(out, 'journey.json');
fs.writeFileSync(file, JSON.stringify(script));
execFileSync('node', [path.join(here, 'driver.mjs'), '--mode', 'script', '--script', file, '--out', out], { stdio: 'inherit' });
const report = JSON.parse(fs.readFileSync(path.join(out, 'report.json')));
if (pinnedPublication) {
  assert.equal(report.freshness?.shown, fixture.core.run_date,
    'Candidate APK did not load the pinned selected-rate publication');
} else {
  assert.match(report.freshness?.shown ?? '', /^\d{4}-\d{2}-\d{2}$/,
    'Released APK did not show a loaded publication date');
}
const { steps } = report;
const capture = name => {
  const step = steps.find(s => s.name === name);
  assert.ok(step?.alive && !step.error, name + ' was not captured');
  const { nodes } = JSON.parse(fs.readFileSync(path.join(out, 'ui', step.slug + '.nodes.json')));
  return nodes.filter(n => n.pkg === 'com.eyex.australianrates' && n.bounds[2] > n.bounds[0] && n.bounds[3] > n.bounds[1]);
};
const labels = nodes => nodes.flatMap(n => [n.text, n.desc]).filter(Boolean);
const offerNodes = capture('offer');
const offer = labels(offerNodes);
const captures = [offerNodes, ...termSteps.map(capture)];
const hasFact = (label, value) => captures.some(nodes => nodes.some(left => left.text === label &&
  nodes.some(right => right.text === value && right.bounds[0] > left.bounds[0] &&
    Math.min(left.bounds[3], right.bounds[3]) > Math.max(left.bounds[1], right.bounds[1]))));
const evidenceSuffix = JSON.stringify(['TD', key, rateIndex]).slice(1);
assert.ok(offer.includes(productName), 'Missing selected product ' + productName);
assert.ok(offerNodes.some(n => n.text === expected && (n.id === 'selected-offer-rate' ||
  (n.id.startsWith('["rate-evidence",') && n.id.endsWith(',' + evidenceSuffix)))), 'Missing selected offer rate ' + expected);
assert.ok(hasFact('Term', '2 mo'), 'Missing two-month term');
assert.ok(hasFact('Interest paid', 'Monthly'), 'Missing monthly interest payment');
assert.ok(!offer.some(label => /[↑↓].*bps/i.test(label)),
  'ANZ selected offer has no verified balance tier but the app shows a change badge');
for (const label of offer.filter(s => /[↑↓].*bps/i.test(s))) {
  assert.ok(!/Best advertised/i.test(label) && label.endsWith('→ ' + expected), 'Unmatched rate change: ' + label);
}
fs.writeFileSync(path.join(out, 'verified.json'), JSON.stringify({
  publication: report.freshness?.shown, fixturePublication: fixture.core.run_date,
  product: productName, offer: row, expected,
  labels: offer, facts: captures.flatMap(labels), live,
}));
