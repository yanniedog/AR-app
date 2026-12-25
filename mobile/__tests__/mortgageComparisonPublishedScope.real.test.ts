import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import type { CorePayload, DetailsPayload, Manifest, RateRow } from '../src/types';
import { normalizeCoreWithIntegrity } from '../src/data/sectionIntegrity';
import { bindVerifiedDetails } from '../src/data/detailsIdentity';
import { leadingSortedRowsInInputOrder } from '../src/data/selectors';
import { mortgageComparisonRows, mortgageComparisonRowsCooperatively, type MortgageComparisonScope } from '../src/data/mortgageComparison';

const root = path.join(__dirname, '..');
const sha = (b: Buffer) => createHash('sha256').update(b).digest('hex');
const load = (relative: string) => fs.readFileSync(path.join(root, relative));
const json = <T>(b: Buffer) => JSON.parse(b.toString('utf8')) as T;
const hostYield = () => new Promise<void>(resolve => setImmediate(resolve));
function bundle(prefix: string, compressed: boolean, withDetails: boolean) {
  const rawManifest = load(prefix + '/manifest.json');
  const manifest = json<Manifest>(rawManifest);
  const raw = load(prefix + '/core.json' + (compressed ? '.gz' : ''));
  expect(sha(raw)).toBe(manifest.files.core.sha256);
  const { core, integrity: coreIntegrity } = normalizeCoreWithIntegrity(json<CorePayload>(compressed ? gunzipSync(raw) : raw), { coreSha256: manifest.files.core.sha256 });
  const detail = withDetails ? load(prefix + '/details.json') : null;
  if (detail) expect(sha(detail)).toBe(manifest.files.details.sha256);
  const details = detail ? bindVerifiedDetails(json<DetailsPayload>(detail), manifest.files.details.sha256) : null;
  return { core, coreIntegrity, manifest, details, rows: core.sections.Mortgage.rates };
}
function exact(actual: MortgageComparisonScope | null, expected: MortgageComparisonScope) {
  expect(actual).not.toBeNull();
  expect(actual!.invalid).toBe(expected.invalid);
  expect(actual!.unverified).toBe(expected.unverified);
  expect(actual!.rows.length).toBe(expected.rows.length);
  for (let i = 0; i < expected.rows.length; i++) {
    if (actual!.rows[i] !== expected.rows[i] || actual!.unverifiedRows.has(actual!.rows[i]) !== expected.unverifiedRows.has(expected.rows[i])) {
      throw new Error('Published row identity, order or verification differs at index ' + i);
    }
  }
}
function within(source: MortgageComparisonScope, ordered: RateRow[]): MortgageComparisonScope {
  const present = new Set(source.rows);
  const rows = ordered.filter(row => present.has(row));
  const unverifiedRows = new WeakSet<RateRow>();
  let unverified = 0;
  for (const row of rows) if (source.unverifiedRows.has(row)) { unverifiedRows.add(row); unverified++; }
  return { rows, unverified, unverifiedRows, invalid: source.invalid };
}
test('real published exact mortgage leading/full scopes and full-book fallback sibling tiers agree, before and after early publication', async () => {
  // Both are repository-retained genuine publication bytes, checked against their original manifest.
  // Dec11 is a full daily book without details; Aug5 is a real earlier sample with original details.
  const bundles = [bundle('__fixtures__/public-2026-12-11', true, false), bundle('assets/sample', false, true)];
  const cases = [
    { lvr: '20', loanAmount: '500000' }, { lvr: '60', loanAmount: '500000' },
    { lvr: '71', loanAmount: '500000' }, { lvr: '80', loanAmount: '500000' },
    { lvr: '90', loanAmount: '500000' }, { lvr: '100', loanAmount: '500000' },
    { lvr: '80', loanAmount: '' }, { lvr: '', loanAmount: '500000' }, { lvr: '', loanAmount: '' },
    { lvr: '-1', loanAmount: '500000' },
    { lvr: '', loanAmount: '500000', lvrMode: 'funds' as const, fundsType: 'deposit' as const, fundsAvailable: '125000' },
    { lvr: '', loanAmount: '500000', lvrMode: 'funds' as const, fundsType: 'offset' as const, fundsAvailable: '10000', propertyValue: '700000' },
  ];
  let genuineSiblingBooks = 0;
  for (const b of bundles) {
    expect(b.rows.length).toBeGreaterThan(100);
    const leading = leadingSortedRowsInInputOrder(b.rows, Math.min(300, Math.floor(b.rows.length / 3)), 'rate', 'Mortgage', 'base', 'comparison');
    const keys = new Set(leading.map(row => row.product_key));
    if (b.rows.some(row => keys.has(row.product_key) && !leading.includes(row))) genuineSiblingBooks++;
    for (const input of cases) {
      const expected = mortgageComparisonRows(b.rows, input, b);
      let observed: MortgageComparisonScope | null = null;
      const full = await mortgageComparisonRowsCooperatively(b.rows, input, b, {
        yieldControl: hostYield, leading: { rows: leading, onReady: v => { observed = v; return true; } },
      });
      exact(full, expected);
      if (!expected.invalid) exact(observed, within(expected, leading));
      // A ranked prefix can depend on a same-product tier outside it. Keep all
      // tierRows in scope even when the eventual output is only the prefix.
      const subset = await mortgageComparisonRowsCooperatively(leading, input, b, { tierRows: b.rows, yieldControl: hostYield });
      exact(subset, within(expected, leading));
    }
  }
  expect(genuineSiblingBooks).toBeGreaterThan(0);
}, 120_000);

test('real published mortgage early-page callback refusal or cancellation cannot publish a full result', async () => {
  const b = bundle('__fixtures__/public-2026-12-11', true, false);
  const leading = leadingSortedRowsInInputOrder(b.rows, 300, 'rate', 'Mortgage', 'base', 'comparison');
  let invoked = false;
  const refused = await mortgageComparisonRowsCooperatively(b.rows, { lvr: '71', loanAmount: '500000' }, b, {
    yieldControl: hostYield, leading: { rows: leading, onReady: () => { invoked = true; return false; } },
  });
  expect(invoked).toBe(true); expect(refused).toBeNull();
  let cancelled = false;
  const stopped = await mortgageComparisonRowsCooperatively(b.rows, { lvr: '71', loanAmount: '500000' }, b, {
    yieldControl: hostYield, cancelled: () => cancelled, leading: { rows: leading, onReady: () => { cancelled = true; return true; } },
  });
  expect(cancelled).toBe(true); expect(stopped).toBeNull();
}, 30_000);

test('real unrelated mortgage LVR work happens after leading publication, but sibling tier work does not', async () => {
  const prefix = '__fixtures__/public-2026-12-11';
  const manifest = json<Manifest>(load(prefix + '/manifest.json'));
  const raw = load(prefix + '/core.json.gz');
  expect(sha(raw)).toBe(manifest.files.core.sha256);
  // Parse the genuine wire rows separately from the sealed normalized bundle.
  // A read observer on an existing data property keeps every value and row
  // identity unchanged; it observes work, not elapsed time or a mocked result.
  const rows = json<CorePayload>(gunzipSync(raw)).sections.Mortgage.rates;
  const leading = leadingSortedRowsInInputOrder(rows, 300, 'rate', 'Mortgage', 'base', 'comparison');
  const products = new Set(leading.map(row => row.product_key));
  const hasOwnTier = (row: RateRow) => {
    const descriptor = Object.getOwnPropertyDescriptor(row, 'lvr_tier');
    return descriptor?.configurable === true && typeof descriptor.value === 'string' && descriptor.value.length > 0;
  };
  const sibling = rows.find(row => products.has(row.product_key) && !leading.includes(row) && hasOwnTier(row));
  const unrelated = rows.find(row => !products.has(row.product_key) && hasOwnTier(row));
  expect(sibling).toBeDefined();
  expect(unrelated).toBeDefined();
  const watched = { sibling: sibling!, unrelated: unrelated! };
  const input = { lvr: '71', loanAmount: '500000' };
  const expected = mortgageComparisonRows(rows, input);
  const original = JSON.stringify(rows);
  const reads = { sibling: { before: 0, after: 0 }, unrelated: { before: 0, after: 0 } };
  let published = false;
  const reinstatements: (() => void)[] = [];
  let observed: MortgageComparisonScope | null = null;
  let full: MortgageComparisonScope | null;
  try {
    for (const name of ['sibling', 'unrelated'] as const) {
      const row = watched[name];
      const originalDescriptor = Object.getOwnPropertyDescriptor(row, 'lvr_tier')!;
      reinstatements.push(() => Object.defineProperty(row, 'lvr_tier', originalDescriptor));
      Object.defineProperty(row, 'lvr_tier', {
        configurable: true, enumerable: originalDescriptor.enumerable,
        get() { reads[name][published ? 'after' : 'before']++; return originalDescriptor.value; },
      });
    }
    full = await mortgageComparisonRowsCooperatively(rows, input, undefined, {
      yieldControl: hostYield,
      leading: { rows: leading, onReady: value => { observed = value; published = true; return true; } },
    });
  } finally {
    for (const restore of reinstatements) restore();
  }
  expect(JSON.stringify(rows)).toBe(original);
  expect(published).toBe(true);
  exact(observed, within(expected, leading));
  exact(full!, expected);
  expect(reads.sibling.before).toBeGreaterThan(0);
  expect(reads.unrelated.before).toBe(0);
  expect(reads.unrelated.after).toBeGreaterThan(0);
}, 30_000);