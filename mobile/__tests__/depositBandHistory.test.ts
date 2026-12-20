import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import receipt from './fixtures/public_rates/sydney-bands-20261218.json';
import { rateTierSignature as reference } from '../src/data/bankRateOverview';
import { rateTierSignature as native } from '../src/data/deviceRateTierSignature';
import { upsertHistoricalCatalogueDay } from '../src/data/historicalBankRateCatalogueMerge';
import { validateHistoricalBankRateCatalogue } from '../src/data/historicalBankRateCatalogueWire';
import { portableRateTierId } from '../src/data/portableBankRateHistory';
import type { CorePayload, RateRow } from '../src/types';

// The matched pair is the producer's six-product replay of retained public
// responses. Its current core and history use separate wire projections.
function decode(asset: { gzip_base64: string; sha256: string }) {
  const raw = Buffer.from(asset.gzip_base64, 'base64');
  expect(createHash('sha256').update(raw).digest('hex')).toBe(asset.sha256);
  return JSON.parse(gunzipSync(raw).toString('utf8'));
}

test('each published Bank of Sydney band retains exactly one native and portable history identity', () => {
  const core: CorePayload = decode(receipt.core);
  const envelope = decode(receipt.history);
  expect(envelope.run_date).toBe(core.run_date);
  expect(envelope.core_sha256).toBe(receipt.core.sha256);
  const raw = gunzipSync(Buffer.from(envelope.catalogue.gzip_base64, 'base64'));
  expect(raw.length).toBe(envelope.catalogue.bytes);
  expect(createHash('sha256').update(raw).digest('hex')).toBe(envelope.catalogue.sha256);
  const history: unknown = JSON.parse(raw.toString('utf8'));
  if (!validateHistoricalBankRateCatalogue(history)) throw Error('Invalid retained history');
  const source = { kind: 'published_core' as const, ...receipt.source };
  expect(source.core_sha256).toBe(receipt.core.sha256);
  expect(history.sources[core.run_date].kind).toBe('retained_legacy_export');
  const merged = upsertHistoricalCatalogueDay(history, core, null, source);
  expect(merged.sources[core.run_date]).toEqual(source);
  expect(merged.run_dates).toEqual([core.run_date]);
  for (const section of ['Savings', 'TD'] as const) {
    const rows = core.sections[section].rates;
    const count = section === 'Savings' ? 12 : 64;
    expect(rows).toHaveLength(count);
    const extras = rows.filter(row => row.source_rate_index !== undefined);
    expect(extras).toHaveLength(section === 'Savings' ? 10 : 17);
    for (const band of extras) {
      const original = rows.filter(row => row.product_key === band.product_key && row.rate_index === band.source_rate_index);
      expect(original).toHaveLength(1);
      expect(original[0].rate).toBe(band.rate);
      expect(native(original[0])).not.toBe(native(band));
    }
    expect(merged.sections[section]).toHaveLength(count);
    const prices = new Map(rows.map(row => [native(row), Number(row.rate) * 100]));
    for (const tier of merged.sections[section]) {
      const key = native(tier.row as RateRow);
      expect(prices.has(key)).toBe(true);
      expect(tier.spans).toHaveLength(1);
      const [start, days, rates, evidenceId] = tier.spans[0];
      expect([start, days, rates]).toEqual([0, 1, [prices.get(key)]]);
      expect(merged.evidence[evidenceId].status).toBe('unknown');
      prices.delete(key);
    }
    expect(prices.size).toBe(0);
    for (const signature of [reference, native, (row: RateRow) => portableRateTierId(row)]) {
      const keys = rows.map(row => signature(row));
      expect(new Set(keys).size).toBe(count);
      expect(keys.sort()).toEqual(history.sections[section].map(tier => signature(tier.row as RateRow)).sort());
    }
  }
});
