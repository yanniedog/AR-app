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
  const merged = upsertHistoricalCatalogueDay(history, core, null, { kind: 'published_core', ...receipt.source });
  for (const section of ['Savings', 'TD'] as const) {
    const rows = core.sections[section].rates;
    const count = section === 'Savings' ? 12 : 64;
    expect(rows).toHaveLength(count);
    expect(rows.filter(row => 'source_rate_index' in row)).toHaveLength(section === 'Savings' ? 10 : 17);
    expect(merged.sections[section]).toHaveLength(count);
    for (const signature of [reference, native, (row: RateRow) => portableRateTierId(row)]) {
      const keys = rows.map(row => signature(row));
      expect(new Set(keys).size).toBe(count);
      expect(keys.sort()).toEqual(history.sections[section].map(tier => signature(tier.row as RateRow)).sort());
    }
  }
});
