import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { debugLog } from '../src/lib/debugLog';
import { scopedRateConditions } from '../src/data/rateConditions';
import type { DetailsPayload } from '../src/types';
import { bindVerifiedDetails } from '../src/data/detailsIdentity';
import { scopedOfferEvidence, type OfferProductDetail } from '../src/data/offerEvidence';
import { unpackSelectedOffer, type PackedOfferEvidence } from '../src/data/packedOfferEvidence';
import { rateConditionFixture } from '../testUtils/rateConditions';
import original from './fixtures/rateConditions/macquarie-digital-2026-09-15.offers.json';
import packed from './fixtures/rateConditions/macquarie-digital-2026-09-15.packed.json';

jest.mock('../src/lib/debugLog', () => ({ debugLog: { warn: jest.fn() } }));

function fixture(prepare?: (input: Record<string, unknown>) => void, bare = false) {
  const f = rateConditionFixture();
  const evidence = JSON.parse(JSON.stringify(packed)) as PackedOfferEvidence;
  prepare?.(evidence);
  const detail: OfferProductDetail = { ...f.details.products[f.productKey], offerEvidence: evidence };
  if (bare) {
    delete detail.rateConditions;
    delete detail.standardized;
  }
  const details: DetailsPayload = { ...f.details, products: { [f.productKey]: detail } };
  const sha = createHash('sha256').update(gzipSync(JSON.stringify(details))).digest('hex');
  f.manifest.files.details.sha256 = sha;
  const context = { ...f, details };
  const read = (i = 0) => scopedOfferEvidence(f.rows[i], 'TD', context);
  expect(read()).toBeNull();
  bindVerifiedDetails(details, sha);
  return { read, evidence, context };
}

test('all original ordinals, amounts, source pointers and tier references match the full encoding', () => {
  const f = fixture();
  original.entries.forEach((offer, i) => {
    expect(f.read(i)).toStrictEqual({ sourceSha256: original.sourceSha256, offer });
  });
  f.evidence.entries.reverse();
  expect(f.read()).toBeNull();
});

test('a packed digest must be well formed even without other provenance', () => {
  expect(fixture(undefined, true).read()?.sourceSha256).toBe(original.sourceSha256);
  for (const sourceSha256 of [undefined, null, 1, 'e'.repeat(63), 'g'.repeat(64), 'e'.repeat(65)]) {
    expect(fixture(e => { e.sourceSha256 = sourceSha256; }, true).read()).toBeNull();
  }
});

test('rejected packed evidence warns once per bound edition without suppressing legacy disclosures', () => {
  const warn = jest.mocked(debugLog.warn);
  warn.mockClear();
  const previous = rateConditionFixture();
  const f = fixture(e => { e.count = packed.count - 1; });
  expect(warn).not.toHaveBeenCalled();
  for (const [i, row] of f.context.rows.entries()) {
    expect(f.read(i)).toBeNull();
    const prior = scopedRateConditions(previous.rows[i], 'TD', previous);
    expect(prior.detailsSha256).toBe(previous.manifest.files.details.sha256);
    expect(scopedRateConditions(row, 'TD', f.context)).toStrictEqual({
      ...prior, detailsSha256: f.context.manifest.files.details.sha256,
    });
  }
  expect(warn).toHaveBeenCalledTimes(1);
  expect(warn).toHaveBeenCalledWith('offer-evidence', 'Rejected packed source evidence during validation.');
  warn.mockImplementationOnce(() => { throw new Error('offline'); });
  expect(fixture(e => { e.path = 'bad'; }).read()).toBeNull();
  expect(warn).toHaveBeenCalledTimes(2);
});

test('a different source, rate family, or mixed index contract cannot claim the disclosure', () => {
  for (const delta of [
    { sourceSha256: 'e'.repeat(64) }, { schemaVersion: 3 }, { path: '/data/lendingRates' },
    { path: '/depositRates' }, { path: '/data/depositRates/0' }, { invalidRatePointers: [] },
    { entries: [...packed.entries, null] },
  ]) expect(fixture(e => Object.assign(e, delta)).read()).toBeNull();
});

test('a fresh transport identity cannot excuse a shifted ordinal, duplicate or missing tail', () => {
  const rows = packed.entries;
  for (const entries of [rows.slice(1), rows.slice(0, -1), [rows[1], rows[0], ...rows.slice(2)],
    [rows[0], rows[0], ...rows.slice(2)], [rows[0], ...rows.slice(2)]]) {
    expect(fixture(input => { input.entries = entries; }).read()).toBeNull();
  }
});

test('column masks require an exact count, known bits and original scalar types', () => {
  const [, , count, tiers] = packed.entries[0];
  for (const rate of [[1], [1, 0], [1, ''], [1, '0', ''], [1, false], [1, '0'.repeat(257)],
    [-1], [1.1, '0'], ['1', '0'], [513, '0'], [2 ** 32 + 1, '0'], [0], null]) {
    expect(fixture(e => { e.entries = [[0, rate, count, tiers], ...packed.entries.slice(1)]; }).read()).toBeNull();
  }
  for (const bands of [null, [null], [[0, 32]], [[0, 1, {}]], [[0, 2]], [[0, 0, '']]]) {
    expect(fixture(e => { e.entries = [[0, packed.entries[0][1], bands?.length, bands], ...packed.entries.slice(1)]; }).read()).toBeNull();
  }
});

test('preserve nulls, blank strings, exact zero, all currencies and multiple bands', () => {
  const input = {
    ...packed, path: '/lendingRates', count: 1, entries: [
      [0, [511, '0', null, 'USD', 'PERIODIC', 'P1M', 'P1D', '', null, 'FIXED'],
        3, [[0, 31, '0', '', 'USD', 'DOLLAR', 'WHOLE_BALANCE'], [1, 5, null, 'AUD'], [2, 0]]],
    ],
  };
  expect(unpackSelectedOffer(input, 1, 'lending')).toStrictEqual({
    rateFamily: 'lending', rateIndex: 1, rateSourcePointer: '/lendingRates/0',
    rate: '0', comparisonRate: null, currency: 'USD', applicationType: 'PERIODIC',
    applicationFrequency: 'P1M', calculationFrequency: 'P1D', additionalValue: '',
    depositRateType: null, lendingRateType: 'FIXED',
    tiers: [
      { tierSourcePointer: '/lendingRates/0/tiers/0', minimumValue: '0', maximumValue: '',
        currency: 'USD', unitOfMeasure: 'DOLLAR', rateApplicationMethod: 'WHOLE_BALANCE' },
      { tierSourcePointer: '/lendingRates/0/tiers/1', minimumValue: null, currency: 'AUD' },
      { tierSourcePointer: '/lendingRates/0/tiers/2' },
    ],
  });
  const bands = input.entries[0][3] as unknown[][];
  for (const moved of [bands.slice(1), bands.slice(0, -1), [...bands].reverse(), [bands[0], bands[0], bands[2]]]) {
    const invalid = { ...input, entries: [[0, input.entries[0][1], 3, moved]] };
    expect(unpackSelectedOffer(invalid, 1, 'lending')).toBeNull();
  }
  for (const index of [0, 1.5, 2]) expect(unpackSelectedOffer(input, index, 'lending')).toBeNull();
});

test.each([2048, 2049])('rate and band limits are independent with valid positions at %i', count => {
  const rate = packed.entries[0][1];
  const entries = Array.from({ length: count }, (_, i) => [i, rate, 0, []]);
  const tiers = Array.from({ length: count }, (_, i) => [i, 0]);
  const manyRates = { ...packed, count, entries };
  const manyBands = { ...packed, count: 1, entries: [[0, rate, count, tiers]] };
  expect(Boolean(unpackSelectedOffer(manyRates, 1, 'deposit'))).toBe(count === 2048);
  expect(Boolean(unpackSelectedOffer(manyBands, 1, 'deposit'))).toBe(count === 2048);
});
