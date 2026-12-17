import { normalizePublishedCore } from '../src/data/publishedLoadingCorrections';
import { rows, sha256 } from './fixtures/publishedMortgageRows.json';
import { books } from '../src/data/publishedLoadingCorrections.registry.json';
import {
  bankHistoryPairKey, rebuildSectionRibbon, verifiedCoreContents,
} from '../src/data/sectionIntegrity';
import type { CorePayload, RateRow } from '../src/types';

const day = '2026-12-17';
const identity = { coreSha256: sha256 };
const section = (rates: RateRow[]) => ({ rates, ribbon: rebuildSectionRibbon(rates) });
function edition(rates: RateRow[] = rows as RateRow[]): CorePayload {
  return { schema_version: 1, run_date: day, brands: {}, rba: [],
    sections: { Mortgage: section(rates), Savings: section([]), TD: section([]) } };
}

it('drops only proven adjustments, with complete ribbon and provenance accounting on offline reload', () => {
  const input = edition();
  const raw = JSON.stringify(input);
  for (const payload of [input, JSON.parse(raw)]) {
    const { core, integrity } = normalizePublishedCore(payload, identity);
    const retained = core.sections.Mortgage;
    expect(retained.rates).toEqual([rows[0], rows[2]]);
    expect(retained.ribbon.counts).toEqual({ products: 2, providers: 1, rates: 2 });
    expect(retained.ribbon.range.min).toBe(0.0729);
    expect(retained.ribbon.providers[0].min).toBe(0.0729);
    expect(integrity.quarantines.rowsByReason.lending_loading_as_price).toBe(2);
    expect(integrity.quarantines.countImpacts).toEqual({ rates: 2, products: 0, providers: 0,
      bySection: { Mortgage: { rates: 2, products: 0, providers: 0 } } });
    expect([...integrity.quarantines.bankHistoryPairs]).toEqual([bankHistoryPairKey(rows[0].provider, 'Mortgage')]);
    expect(verifiedCoreContents(integrity)).toBe(true);
    expect(normalizePublishedCore(core, identity).core).toBe(core);
    const offline = normalizePublishedCore(JSON.parse(JSON.stringify(core)), identity);
    expect(offline.integrity.quarantines).toEqual(integrity.quarantines);
    expect(verifiedCoreContents(offline.integrity)).toBe(true);
    expect(JSON.stringify(payload)).toBe(raw);
  }
});

it('does not transfer a correction to a new revision, an unbound core or another day', () => {
  const core = edition();
  for (const sha of [null, '', 'a'.repeat(64)]) {
    expect(normalizePublishedCore(core, { coreSha256: sha }).core).toBe(core);
  }
  const other = { ...core, run_date: '2026-12-16' };
  expect(normalizePublishedCore(other, identity).core).toBe(other);
});

it('retains genuine low, zero, same-price and different-term siblings even for a matching product', () => {
  const baseline = rows[1] as RateRow;
  const variants = [{ rate: '0' }, { rate: '0.004' }, { rate_index: 3 }, { term: 'P6M' },
    { repayment_type: 'PRINCIPAL_AND_INTEREST' }, { product_key: rows[2].product_key }];
  const actual = variants.map(patch => ({ ...baseline, ...patch }));
  const core = edition([baseline, ...actual]);
  expect(normalizePublishedCore(core, identity).core.sections.Mortgage.rates).toEqual(actual);
});

it('rejects duplicate exact matches instead of guessing an ordinal', () => {
  const original = rows[1] as RateRow;
  expect(() => normalizePublishedCore(edition([original, { ...original }]), identity))
    .toThrow('Ambiguous published mortgage adjustment');
});

it('does not infer a previous removal from missing or changed siblings', () => {
  const altered = edition([{ ...rows[0], rate: '0.04' } as RateRow]);
  for (const payload of [altered, edition([])]) {
    const { integrity } = normalizePublishedCore(payload, identity);
    expect(integrity.quarantines.bankHistoryPairs.size).toBe(0);
    expect(integrity.quarantines.countImpacts.rates).toBe(0);
  }
});

it('preserves a simultaneous Savings quarantine and the bank tier IDs of surviving rows', () => {
  const input = edition();
  input.sections.Savings = section([{ ...rows[0], product_name: 'Term Deposit' } as RateRow]);
  input.bank_rate_history = { schema_version: 1, run_dates: [day],
    sections: { Mortgage: [[], [], [], []], Savings: [[]], TD: [] },
    row_tiers: { Mortgage: [0, 1, 2, 3], Savings: [0], TD: [] } };
  const { core, integrity } = normalizePublishedCore(input, identity);
  expect(core.sections.Mortgage.rates.map(row => row.bank_rate_tier)).toEqual([0, 2]);
  expect(core.sections.Savings.rates).toEqual([]);
  expect(integrity.quarantines.countImpacts.bySection).toMatchObject({ Savings: { rates: 1 }, Mortgage: { rates: 2 } });
  expect(integrity.quarantines.bankHistoryPairs).toEqual(new Set([
    bankHistoryPairKey(rows[0].provider, 'Mortgage'), bankHistoryPairKey(rows[0].provider, 'Savings'),
  ]));
});

it('binds one source per affected product in each reviewed core', () => {
  const days = books.flatMap(book => Object.keys(book.editions));
  expect(days.sort()).toEqual(Array.from({ length: 32 }, (_, i) =>
    new Date(Date.UTC(2026, 10, 16 + i)).toISOString().slice(0, 10)));
  for (const { charges, editions } of books) {
    expect(new Set(charges.map(c => c.productKey)).size).toBe(charges.length);
    for (const sha of [...Object.values(editions), ...charges.flatMap(c => [c.sourceSha256, c.rowSha256, c.payableRowSha256])]) {
      expect(sha).toMatch(/^[a-f0-9]{64}$/);
    }
  }
});
